const mongoose = require('mongoose');

const questSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  rewardXP: { type: Number, default: 25, min: 0 },
  requirement: {
    type: {
      type: String,
      enum: ['course', 'test', 'ai', 'login'],
      default: 'course'
    },
    count: { type: Number, default: 1, min: 1 }
  },
  dateKey: { type: String, required: true, index: true },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

questSchema.index({ dateKey: 1, title: 1 }, { unique: true });

module.exports = mongoose.model('Quest', questSchema);
