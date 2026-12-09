const mongoose = require('mongoose');

const guestSessionSchema = new mongoose.Schema({
  email: { type: String, default: null, lowercase: true, trim: true },
  expiresAt: { type: Date, required: true, index: { expires: 0 } },
  reminderEmailId: { type: String, default: null }
}, { timestamps: true });

module.exports = mongoose.model('GuestSession', guestSessionSchema);
