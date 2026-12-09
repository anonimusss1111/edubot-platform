const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();
const User = require('../models/User');
const auth = require('../middleware/auth');
const fallbackStore = require('../utils/fallbackStore');

router.get('/leaderboard', auth, async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      try {
        const users = await User.find({ role: 'student' }).select('name email role xp streak').sort({ xp: -1 });
        if (users && users.length) return res.json({ users });
      } catch (e) {}
    }
    // Fallback leaderboard
    res.json({ users: fallbackStore.getLeaderboard() });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.put('/xp', auth, async (req, res) => {
  try {
    const { xp, source, label } = req.body;
    // Client tomonidan cheksiz XP berib bo'lmasin
    const amount = Math.min(50, Math.max(0, parseInt(xp, 10) || 0));
    const allowedSources = new Set(['course', 'math', 'quest', 'test', 'battle', 'other']);
    const safeSource = allowedSources.has(source) ? source : 'other';

    // Seed/boshlang'ich mock ma'lumotlarni tozalab faqat real yechilgan ballarni saqlash
    const cleanExistingHistory = (req.user.xpHistory || []).filter(h => h && h.source !== 'seed' && h.label !== "Boshlang'ich XP" && h.label !== "Admin XP" && Number(h.amount) > 0);
    const baseXP = cleanExistingHistory.reduce((s, h) => s + (Number(h.amount) || 0), 0);
    const newXP = baseXP + amount;
    const newHistory = [...cleanExistingHistory, { amount, source: safeSource, label: String(label || '').slice(0, 80), createdAt: new Date() }].slice(-100);

    if (mongoose.connection.readyState === 1 && req.user._id && String(req.user._id).length === 24) {
      try {
        const user = await User.findByIdAndUpdate(
          req.user._id,
          {
            $set: { xp: newXP, xpHistory: newHistory }
          },
          { new: true }
        ).select('-password');
        if (user) {
          user.xp = newXP;
          user.xpHistory = newHistory;
          return res.json({ user });
        }
      } catch (e) {}
    }

    // Fallback store
    const updated = fallbackStore.saveUser({
      ...req.user,
      xp: newXP,
      xpHistory: newHistory
    });
    res.json({ user: updated });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.get('/progress', auth, async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1 && req.user._id && String(req.user._id).length === 24) {
      try {
        const user = await User.findById(req.user._id).select('xp xpHistory subscription aiUsage');
        if (user) {
          const cleanHistory = (user.xpHistory || []).filter(h => h && h.source !== 'seed' && h.label !== "Boshlang'ich XP" && h.label !== "Admin XP" && Number(h.amount) > 0);
          const realXP = cleanHistory.reduce((s, h) => s + (Number(h.amount) || 0), 0);
          return res.json({ xp: realXP, history: cleanHistory, subscription: user.subscription, aiUsage: user.aiUsage });
        }
      } catch (e) {}
    }
    let cleanHistory = (req.user.xpHistory || []).filter(h => h && h.source !== 'seed' && h.label !== "Boshlang'ich XP" && h.label !== "Admin XP" && Number(h.amount) > 0);
    const realXP = cleanHistory.reduce((s, h) => s + (Number(h.amount) || 0), 0);
    res.json({
      xp: realXP,
      history: cleanHistory,
      subscription: req.user.subscription || { plan: 'FREE' },
      aiUsage: req.user.aiUsage || { chatCount: 0, quizCount: 0 }
    });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.post('/subscription', auth, async (req, res) => {
  // O'zini PRO/VIP qilish taqiqlanadi — to'lov yoki admin orqali
  return res.status(403).json({
    message: "Obuna o'zingizga berib bo'lmaydi. To'lov yoki admin orqali faollashtiriladi."
  });
});

router.put('/profile', auth, async (req, res) => {
  try {
    const { name, username, dateOfBirth, educationInstitution, bio, avatar, interests } = req.body;
    if (!name || name.trim().length < 2) return res.status(400).json({ message: "Ism kamida 2 ta belgidan iborat bo'lishi kerak" });
    if (username && !/^[a-zA-Z0-9_]{3,30}$/.test(username)) return res.status(400).json({ message: 'Username 3-30 ta harf, raqam yoki _ dan iborat bo\'lsin' });

    if (mongoose.connection.readyState === 1 && req.user._id && String(req.user._id).length === 24) {
      try {
        const user = await User.findByIdAndUpdate(req.user._id, {
          name: name.trim(), username: username?.toLowerCase() || undefined,
          dateOfBirth: dateOfBirth || null, educationInstitution: educationInstitution || '',
          bio: bio || '', avatar: avatar || '', interests: Array.isArray(interests) ? interests.slice(0, 12) : []
        }, { new: true, runValidators: true }).select('-password');
        if (user) return res.json({ user });
      } catch (e) {}
    }

    const updated = fallbackStore.saveUser({
      ...req.user,
      name: name.trim(),
      username: username?.toLowerCase() || undefined,
      educationInstitution: educationInstitution || '',
      bio: bio || '',
      avatar: avatar || '',
      interests: Array.isArray(interests) ? interests.slice(0, 12) : []
    });
    res.json({ user: updated });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
