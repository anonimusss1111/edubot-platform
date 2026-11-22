const express  = require('express');
const router   = express.Router();
const mongoose = require('mongoose');
const User     = require('../models/User');
const ActivityLog = require('../models/ActivityLog');
const auth     = require('../middleware/auth');
const fallbackStore = require('../utils/fallbackStore');

const adminOnly = (req, res, next) => {
  if (req.user?.role !== 'admin')
    return res.status(403).json({ message: 'Admin huquqi kerak' });
  next();
};

router.get('/users', auth, adminOnly, async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      try {
        const users = await User.find({}).select('-password').sort({ createdAt: -1 });
        if (users && users.length) return res.json({ users });
      } catch (e) {}
    }
    res.json({ users: fallbackStore.getAllUsers() });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.put('/users/:id/role', auth, adminOnly, async (req, res) => {
  try {
    const { role } = req.body;
    if (!['student','teacher','admin'].includes(role))
      return res.status(400).json({ message: "Noto'g'ri rol" });

    if (mongoose.connection.readyState === 1 && String(req.params.id).length === 24) {
      try {
        const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true }).select('-password');
        if (user) return res.json({ user });
      } catch (e) {}
    }
    const user = fallbackStore.updateUserById(req.params.id, { role });
    if (!user) return res.status(404).json({ message: 'Topilmadi' });
    res.json({ user });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.put('/users/:id/xp', auth, adminOnly, async (req, res) => {
  try {
    const xp = Math.max(0, parseInt(req.body.xp) || 0);
    if (mongoose.connection.readyState === 1 && String(req.params.id).length === 24) {
      try {
        const user = await User.findByIdAndUpdate(req.params.id, { xp }, { new: true }).select('-password');
        if (user) return res.json({ user });
      } catch (e) {}
    }
    const user = fallbackStore.updateUserById(req.params.id, { xp });
    res.json({ user });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// ── Ban / Unban ────────────────────────────────────────────────────
router.put('/users/:id/ban', auth, adminOnly, async (req, res) => {
  try {
    const myId = String(req.user._id || req.user.id);
    if (req.params.id === myId)
      return res.status(400).json({ message: "O'zingizni bana olmaysiz" });

    if (mongoose.connection.readyState === 1 && String(req.params.id).length === 24) {
      try {
        const user = await User.findByIdAndUpdate(
          req.params.id,
          { isBanned: true, banReason: req.body.banReason || 'Admin tomonidan bloklandi' },
          { new: true }
        ).select('-password');
        if (user) return res.json({ message: 'Foydalanuvchi bloklandi', user });
      } catch (e) {}
    }
    const user = fallbackStore.updateUserById(req.params.id, { isBanned: true, banReason: req.body.banReason || 'Admin tomonidan bloklandi' });
    if (!user) return res.status(404).json({ message: 'Topilmadi' });
    res.json({ message: 'Foydalanuvchi bloklandi', user });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.put('/users/:id/unban', auth, adminOnly, async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1 && String(req.params.id).length === 24) {
      try {
        const user = await User.findByIdAndUpdate(
          req.params.id,
          { isBanned: false, banReason: null },
          { new: true }
        ).select('-password');
        if (user) return res.json({ message: 'Blok olib tashlandi', user });
      } catch (e) {}
    }
    const user = fallbackStore.updateUserById(req.params.id, { isBanned: false, banReason: null });
    if (!user) return res.status(404).json({ message: 'Topilmadi' });
    res.json({ message: 'Blok olib tashlandi', user });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.delete('/users/:id', auth, adminOnly, async (req, res) => {
  try {
    const myId = String(req.user._id || req.user.id);
    if (req.params.id === myId)
      return res.status(400).json({ message: "O'zingizni o'chira olmaysiz!" });

    if (mongoose.connection.readyState === 1 && String(req.params.id).length === 24) {
      try {
        await User.findByIdAndDelete(req.params.id);
      } catch (e) {}
    }
    res.json({ message: "O'chirildi" });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.get('/stats', auth, adminOnly, async (req, res) => {
  try {
    let usersList = [];
    if (mongoose.connection.readyState === 1) {
      try {
        usersList = await User.find({}).select('role xp createdAt lastLogin isBanned');
      } catch (e) {}
    }
    if (!usersList.length) {
      usersList = fallbackStore.getAllUsers();
    }
    const today   = new Date(); today.setHours(0,0,0,0);
    const thisWeek = new Date(); thisWeek.setDate(thisWeek.getDate()-7);
    res.json({
      totalUsers:  usersList.length,
      totalXP:     usersList.reduce((s,u) => s + (u.xp || 0), 0),
      admins:      usersList.filter(u => u.role==='admin').length,
      teachers:    usersList.filter(u => u.role==='teacher').length,
      students:    usersList.filter(u => u.role==='student').length,
      banned:      usersList.filter(u => u.isBanned).length,
      activeToday: usersList.filter(u => u.lastLogin && new Date(u.lastLogin) >= today).length,
      newThisWeek: usersList.filter(u => new Date(u.createdAt) >= thisWeek).length
    });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.get('/health', auth, adminOnly, (req, res) => {
  res.json({
    status: 'OK',
    uptime: Math.floor(process.uptime()),
    mongodb: mongoose.connection.readyState === 1 ? 'Ulangan ✅' : 'Standalone rejim (MongoDB shart emas) 🚀',
    nodeVersion: process.version,
    time: new Date().toLocaleString(),
    memory: process.memoryUsage()
  });
});

router.get('/activity', auth, adminOnly, async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      try {
        const logs = await ActivityLog.find({}).sort({ createdAt: -1 }).limit(100);
        return res.json({ logs });
      } catch (e) {}
    }
    res.json({ logs: [] });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
