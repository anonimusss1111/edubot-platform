const mongoose = require('mongoose');

const mistakeSchema = new mongoose.Schema({
  user:       { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  courseId:   { type: Number, required: true },
  courseName: { type: String, required: true },
  lessonId:   { type: Number, required: true },
  lessonName: { type: String, required: true },
  question:   { type: String, required: true },
  options:    [String],
  correctAns: { type: Number, required: true },
  userAns:    { type: Number, required: true },
  explanation:{ type: String, default: '' },
  createdAt:  { type: Date, default: Date.now }
});

mistakeSchema.index({ user: 1, createdAt: -1 });

module.exports = mongoose.model('Mistake', mistakeSchema);
