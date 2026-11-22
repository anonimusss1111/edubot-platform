const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();
const Goal = require('../models/Goal');
const auth = require('../middleware/auth');
const fallbackStore = require('../utils/fallbackStore');

router.get('/', auth, async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1 && req.user._id && String(req.user._id).length === 24) {
      try {
        const goals = await Goal.find({ user: req.user._id }).sort({ createdAt: -1 });
        return res.json({ goals });
      } catch (e) {}
    }
    const goals = fallbackStore.getGoalsByUser(req.user._id || req.user.id);
    res.json({ goals });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.post('/', auth, async (req, res) => {
  try {
    const { title, subject, emoji, targetXP, deadline, notes } = req.body;
    if (!title) return res.status(400).json({ message: 'Maqsad sarlavhasini kiriting' });

    if (mongoose.connection.readyState === 1 && req.user._id && String(req.user._id).length === 24) {
      try {
        const goal = new Goal({ user: req.user._id, title, subject: subject || 'Umumiy', emoji: emoji || '🎯', targetXP: targetXP || 100, deadline: deadline ? new Date(deadline) : undefined, notes: notes || '' });
        await goal.save();
        return res.status(201).json({ goal });
      } catch (e) {}
    }
    const goal = fallbackStore.createGoal(req.user._id || req.user.id, { title, subject, emoji, targetXP, deadline, notes });
    res.status(201).json({ goal });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.put('/:id', auth, async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1 && req.user._id && String(req.user._id).length === 24) {
      try {
        const goal = await Goal.findOneAndUpdate({ _id: req.params.id, user: req.user._id }, req.body, { new: true });
        if (goal) return res.json({ goal });
      } catch (e) {}
    }
    const goal = fallbackStore.updateGoal(req.params.id, req.user._id || req.user.id, req.body);
    if (!goal) return res.status(404).json({ message: 'Maqsad topilmadi' });
    res.json({ goal });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1 && req.user._id && String(req.user._id).length === 24) {
      try {
        await Goal.findOneAndDelete({ _id: req.params.id, user: req.user._id });
        return res.json({ message: "O'chirildi" });
      } catch (e) {}
    }
    fallbackStore.deleteGoal(req.params.id, req.user._id || req.user.id);
    res.json({ message: "O'chirildi" });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
