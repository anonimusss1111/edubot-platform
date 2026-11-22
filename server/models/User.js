const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name:     { type: String, required: true, trim: true, maxlength: 100 },
  email:    { type: String, required: true, unique: true, lowercase: true, trim: true },
  username: {
    type: String,
    unique: true,
    sparse: true,
    trim: true,
    lowercase: true,
    minlength: 3,
    maxlength: 30,
    match: /^[a-z0-9._]+$/
  },
  password: {
    type: String,
    required: function() { return !this.googleId; },
    select: false
  },
  role:     { type: String, enum: ['student', 'teacher', 'admin'], default: 'student' },
  avatar:   { type: String, default: '', maxlength: 750000 },
  bio:      { type: String, default: '', trim: true, maxlength: 500 },
  dateOfBirth: { type: Date, default: null, select: false },
  educationInstitution: { type: String, default: '', trim: true, maxlength: 160 },
  interests: [{ type: String, trim: true, maxlength: 40 }],
  identityVerification: {
    status: {
      type: String,
      enum: ['unverified', 'pending', 'verified', 'rejected'],
      default: 'unverified'
    },
    verifiedAt: { type: Date, default: null }
  },
  settings: {
    language: { type: String, enum: ['uz', 'ru', 'en'], default: 'uz' },
    theme: { type: String, enum: ['system', 'light', 'dark'], default: 'system' },
    emailNotifications: { type: Boolean, default: true },
    studyReminders: { type: Boolean, default: true },
    reminderTime: { type: String, default: '19:00', match: /^([01]\d|2[0-3]):[0-5]\d$/ },
    profileVisibility: { type: String, enum: ['private'], default: 'private' }
  },
  googleId: { type: String, unique: true, sparse: true, select: false },
  authProviders: {
    password: { type: Boolean, default: true },
    google: { type: Boolean, default: false }
  },
  xp:       { type: Number, default: 0, min: 0 },
  streak:   { type: Number, default: 0, min: 0 },
  subscription: {
    plan: { type: String, enum: ['FREE', 'PRO', 'VIP'], default: 'FREE' },
    expiresAt: { type: Date, default: null },
    badgeGranted: { type: Boolean, default: false }
  },
  aiUsage: {
    dateKey: { type: String, default: '' },
    chatCount: { type: Number, default: 0, min: 0 },
    quizCount: { type: Number, default: 0, min: 0 }
  },
  xpHistory: [{
    amount: { type: Number, required: true },
    source: { type: String, required: true },
    label: { type: String, default: '' },
    createdAt: { type: Date, default: Date.now }
  }],
  lastLogin:{ type: Date, default: Date.now },
  createdAt:{ type: Date, default: Date.now },
  completedQuests: [{
    questId: { type: mongoose.Schema.Types.ObjectId, ref: 'Quest' },
    dateKey: { type: String, default: '' },
    completedAt: { type: Date, default: Date.now }
  }],

  // Brute force himoya
  loginAttempts: { type: Number, default: 0, select: false },
  lockUntil:     { type: Date, default: null, select: false },
  sessionUnlockedAt: { type: Date, default: null, select: false },
  authVersion: { type: Number, default: 0, select: false },
  passwordChangedAt: { type: Date, default: null, select: false },

  // Ban tizimi
  isBanned:  { type: Boolean, default: false },
  banReason: { type: String, default: null }
});

// Parol saqlashda bcrypt 12 rounds
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  this.passwordChangedAt = new Date();
  if (!this.isNew) this.authVersion += 1;
  next();
});

userSchema.methods.comparePassword = async function(password) {
  if (!this.password) return false;
  return bcrypt.compare(password, this.password);
};

// Hisob qulflangan mi?
userSchema.methods.isLocked = function() {
  return this.lockUntil && this.lockUntil > Date.now();
};

// Login urinishlarini oshirish
userSchema.methods.incLoginAttempts = async function() {
  if (this.lockUntil && this.lockUntil < Date.now()) {
    this.loginAttempts = 1;
    this.lockUntil = null;
  } else {
    this.loginAttempts += 1;
    if (this.loginAttempts >= 5) {
      this.lockUntil = new Date(Date.now() + 30 * 60 * 1000); // 30 daqiqa
    }
  }
  return this.save({ validateBeforeSave: false });
};

// Muvaffaqiyatli kirishda reset
userSchema.methods.resetLoginAttempts = function() {
  this.loginAttempts = 0;
  this.lockUntil = null;
  return this.save({ validateBeforeSave: false });
};

userSchema.index({ xp: -1 });

module.exports = mongoose.model('User', userSchema);
