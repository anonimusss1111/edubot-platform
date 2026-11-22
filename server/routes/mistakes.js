const express  = require('express');
const mongoose = require('mongoose');
const router   = express.Router();
const Mistake  = require('../models/Mistake');
const auth     = require('../middleware/auth');
const fallbackStore = require('../utils/fallbackStore');

// Foydalanuvchi xatolarini olish
router.get('/', auth, async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1 && req.user._id && String(req.user._id).length === 24) {
      try {
        const mistakes = await Mistake.find({ user: req.user._id }).sort({ createdAt: -1 });
        return res.json({ mistakes });
      } catch (e) {}
    }
    const mistakes = fallbackStore.getMistakesByUser(req.user._id || req.user.id);
    res.json({ mistakes });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Yangi xato saqlash
router.post('/', auth, async (req, res) => {
  try {
    const { courseId, courseName, lessonId, lessonName, question, options, correctAns, userAns, explanation } = req.body;
    if (!question || courseId === undefined) return res.status(400).json({ message: 'Majburiy maydonlar yetishmayapti' });

    if (mongoose.connection.readyState === 1 && req.user._id && String(req.user._id).length === 24) {
      try {
        const mistake = new Mistake({
          user: req.user._id, courseId, courseName, lessonId, lessonName,
          question, options: options || [], correctAns, userAns, explanation: explanation || ''
        });
        await mistake.save();
        return res.status(201).json({ mistake });
      } catch (e) {}
    }

    const mistake = fallbackStore.createMistake(req.user._id || req.user.id, {
      courseId, courseName, lessonId, lessonName,
      question, options, correctAns, userAns, explanation
    });
    res.status(201).json({ mistake });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Bitta xatoni o'chirish
router.delete('/:id', auth, async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1 && req.user._id && String(req.user._id).length === 24) {
      try {
        await Mistake.findOneAndDelete({ _id: req.params.id, user: req.user._id });
        return res.json({ message: "Xato o'chirildi" });
      } catch (e) {}
    }
    fallbackStore.deleteMistake(req.params.id, req.user._id || req.user.id);
    res.json({ message: "Xato o'chirildi" });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Barcha xatolarni tozalash
router.delete('/', auth, async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1 && req.user._id && String(req.user._id).length === 24) {
      try {
        await Mistake.deleteMany({ user: req.user._id });
        return res.json({ message: "Barcha xatolar tozalandi" });
      } catch (e) {}
    }
    fallbackStore.clearMistakes(req.user._id || req.user.id);
    res.json({ message: "Barcha xatolar tozalandi" });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
