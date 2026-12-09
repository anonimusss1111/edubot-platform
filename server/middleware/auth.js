const jwt  = require('jsonwebtoken');
const mongoose = require('mongoose');
const User = require('../models/User');
const GuestSession = require('../models/GuestSession');
const { findUserById, findGuestSession } = require('../utils/fallbackStore');

const JWT_SECRET = require('../utils/jwtSecret');

module.exports = async (req, res, next) => {
  try {
    const header = req.headers.authorization;
    if (!header || !header.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Token kerak' });
    }
    const token = header.split(' ')[1];
    const decoded = jwt.verify(token, JWT_SECRET);

    if (decoded.guest) {
      const guestSessionId = decoded.guestSessionId;
      if (!guestSessionId) {
        return res.status(401).json({ message: 'Mehmon sessiyasi yaroqsiz. Qayta tasdiqlang.' });
      }

      if (mongoose.connection.readyState === 1 && !String(guestSessionId).startsWith('guestfb_')) {
        try {
          const guestSession = await GuestSession.findById(guestSessionId).maxTimeMS(2000);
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
        } catch (err) {
          // Fallback guest path below
        }
      }

      // Mongo yo'q yoki fallback guest sessiyasi
      const guestFallback = findGuestSession(guestSessionId);
      const expiresAt = guestFallback?.expiresAt || (decoded.exp ? new Date(decoded.exp * 1000) : null);
      if (expiresAt && expiresAt <= new Date()) {
        return res.status(401).json({ message: '24 soatlik mehmon muddati tugadi. Email bilan hisob yarating yoki tizimga kiring.' });
      }
      req.user = {
        _id: `guest_${guestSessionId}`,
        id: `guest_${guestSessionId}`,
        name: decoded.name || "O'quvchi (Mehmon)",
        email: (guestFallback && guestFallback.email) || decoded.email || '',
        role: 'student',
        guest: true,
        guestExpiresAt: expiresAt ? expiresAt.toISOString() : null,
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

    // Fallback store — token ichidagi role'ga ishonilmaydi (admin escalate blok)
    const stored = findUserById(decoded.id);
    if (stored) {
      req.user = stored;
      return next();
    }

    req.user = {
      _id: decoded.id,
      id: decoded.id,
      name: decoded.name || "O'quvchi",
      email: decoded.email || '',
      role: 'student',
      xp: 0,
      streak: 0,
      subscription: { plan: 'FREE' },
      xpHistory: []
    };
    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Token muddati tugagan. Qayta kiring.' });
    }
    res.status(401).json({ message: "Token noto'g'ri" });
  }
};
