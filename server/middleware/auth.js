const jwt  = require('jsonwebtoken');
const mongoose = require('mongoose');
const User = require('../models/User');
const GuestSession = require('../models/GuestSession');
const { findUserById } = require('../utils/fallbackStore');

module.exports = async (req, res, next) => {
  try {
    const header = req.headers.authorization;
    if (!header || !header.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Token kerak' });
    }
    const token = header.split(' ')[1];
    const secret = process.env.JWT_SECRET;
    if (!secret) return res.status(503).json({ message: 'Kirish xizmati sozlanmagan.' });
    const decoded = jwt.verify(token, secret);

    if (decoded.guest) {
      if (mongoose.connection.readyState !== 1 || !decoded.guestSessionId) {
        return res.status(401).json({ message: 'Mehmon sessiyasi yaroqsiz. Qayta tasdiqlang.' });
      }
      const guestSession = await GuestSession.findById(decoded.guestSessionId);
      if (!guestSession || guestSession.expiresAt <= new Date()) {
        return res.status(401).json({ message: '24 soatlik mehmon muddati tugadi. Email bilan hisob yarating yoki tizimga kiring.' });
      }
      req.user = {
        _id: `guest_${guestSession._id}`,
        id: `guest_${guestSession._id}`,
        name: "O'quvchi (Mehmon)",
        email: guestSession.email || '',
        role: 'student',
        guest: true,
        guestExpiresAt: guestSession.expiresAt.toISOString(),
        xp: 0,
        streak: 0,
        subscription: { plan: 'FREE' },
        xpHistory: []
      };
      return next();
    }

    if (mongoose.connection.readyState === 1) {
      try {
        const user = await User.findById(decoded.id).select('-password');
        if (user) {
          if (user.isBanned) return res.status(403).json({ message: 'Hisobingiz bloklangan.' });
          req.user = user;
          return next();
        }
      } catch (err) {
        // Fallback
      }
    }

    // Fallback store
    const fallbackUser = findUserById(decoded.id) || {
      _id: decoded.id,
      id: decoded.id,
      name: decoded.name || "O'quvchi",
      email: decoded.email || 'user@edubot.uz',
      role: decoded.role || 'student',
      xp: 0,
      streak: 0,
      subscription: { plan: 'FREE' },
      xpHistory: []
    };

    req.user = fallbackUser;
    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Token muddati tugagan. Qayta kiring.' });
    }
    res.status(401).json({ message: "Token noto'g'ri" });
  }
};
