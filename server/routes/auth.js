const express = require('express');
const mongoose = require('mongoose');
const router  = express.Router();
const jwt     = require('jsonwebtoken');
const bcrypt  = require('bcryptjs');
const User    = require('../models/User');
const GuestSession = require('../models/GuestSession');
const ActivityLog = require('../models/ActivityLog');
const auth    = require('../middleware/auth');
const fallbackStore = require('../utils/fallbackStore');

const JWT_SECRET = process.env.JWT_SECRET;
const GUEST_SESSION_MS = 24 * 60 * 60 * 1000;

async function sendResendEmail(payload) {
  if (!process.env.RESEND_API_KEY || !process.env.EMAIL_FROM) {
    const error = new Error('Email yuborish sozlanmagan. .env yoki Vercel sozlamalariga RESEND_API_KEY va EMAIL_FROM kiriting.');
    error.status = 503;
    throw error;
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ from: process.env.EMAIL_FROM, ...payload })
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    console.error('Resend email xatosi:', result.message || response.status);
    const error = new Error('Email yuborilmadi. Email xizmati sozlamalarini tekshiring.');
    error.status = 502;
    throw error;
  }
  return result;
}

async function ensureMongoConnection() {
  if (mongoose.connection.readyState === 1) return;
  if (!process.env.MONGO_URI) {
    const error = new Error('Ma’lumotlar bazasi sozlanmagan. MONGO_URI kiriting.');
    error.status = 503;
    throw error;
  }

  try {
    if (mongoose.connection.readyState === 2) {
      await mongoose.connection.asPromise();
    } else {
      await mongoose.connect(process.env.MONGO_URI, {
        serverSelectionTimeoutMS: 5000,
        connectTimeoutMS: 5000
      });
    }
  } catch (cause) {
    console.warn('Auth uchun MongoDB ulanmagan:', cause.message);
    const error = new Error('Ma’lumotlar bazasiga ulanib bo‘lmadi. MONGO_URI va MongoDB tarmoq ruxsatlarini tekshiring.');
    error.status = 503;
    throw error;
  }

  if (mongoose.connection.readyState !== 1) {
    const error = new Error('Ma’lumotlar bazasi hali ulanmagan. Qayta urinib ko‘ring.');
    error.status = 503;
    throw error;
  }
}

function createToken(user) {
  if (!JWT_SECRET) {
    const error = new Error('JWT_SECRET sozlanmagan.');
    error.status = 503;
    throw error;
  }
  const isGuest = Boolean(user.guestSessionId);
  return jwt.sign(
    {
      id: user._id || user.id,
      email: user.email,
      name: user.name,
      role: user.role || 'student',
      xp: user.xp || 0,
      ...(isGuest ? { guest: true, guestSessionId: String(user.guestSessionId) } : {})
    },
    JWT_SECRET,
    { expiresIn: isGuest ? '24h' : '7d' }
  );
}

function formatUserResponse(user) {
  const cleanHistory = (user.xpHistory || []).filter(h => h && h.source !== 'seed' && h.label !== "Boshlang'ich XP" && h.label !== "Admin XP" && Number(h.amount) > 0);
  const realXP = cleanHistory.reduce((s, h) => s + (Number(h.amount) || 0), 0);
  return {
    id: user._id || user.id,
    _id: user._id || user.id,
    name: user.name,
    email: user.email,
    guest: Boolean(user.guest),
    guestExpiresAt: user.guestExpiresAt || null,
    role: user.role || 'student',
    xp: realXP,
    streak: user.streak || 0,
    subscription: user.subscription || { plan: 'FREE' },
    xpHistory: cleanHistory
  };
}

// ── Ro'yxatdan o'tish ───────────────────────────────────────────────
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password)
      return res.status(400).json({ message: "Barcha maydonlarni to'ldiring" });

    if (typeof name !== 'string' || name.trim().length < 2)
      return res.status(400).json({ message: "Ism kamida 2 ta harf bo'lishi kerak" });

    const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (typeof email !== 'string' || !emailRx.test(email.trim()))
      return res.status(400).json({ message: "Email formati noto'g'ri" });

    if (typeof password !== 'string' || password.length < 6)
      return res.status(400).json({ message: "Parol kamida 6 ta belgidan iborat bo'lishi kerak" });

    const cleanEmail = email.toLowerCase().trim();
    await ensureMongoConnection();

    const existing = await User.findOne({ email: cleanEmail }).select('+password');
    if (existing) return res.status(400).json({ message: "Bu email allaqachon ro'yxatdan o'tgan" });

    const user = await User.create({
      name: name.trim(),
      email: cleanEmail,
      password
    });

    const token = createToken(user);
    return res.status(201).json({ token, user: formatUserResponse(user) });
  } catch (err) {
    console.error('Register xato:', err.message);
    res.status(err.status || 500).json({ message: err.message || "Ro'yxatdan o'tishda server xatosi." });
  }
});

// ── Tizimga kirish (Login) ─────────────────────────────────────────
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (typeof email !== 'string' || typeof password !== 'string' || !email.trim() || !password)
      return res.status(400).json({ message: 'Email va parol kiriting' });

    const cleanEmail = email.toLowerCase().trim();
    await ensureMongoConnection();

    const user = await User.findOne({ email: cleanEmail })
      .select('+password +loginAttempts +lockUntil');
    if (!user || !(await user.comparePassword(password)))
      return res.status(401).json({ message: "Email yoki parol noto'g'ri" });
    if (user.isBanned)
      return res.status(403).json({ message: 'Hisobingiz bloklangan.' });

    user.lastLogin = new Date();
    await user.save({ validateBeforeSave: false });
    const token = createToken(user);
    return res.json({ token, user: formatUserResponse(user) });
  } catch (err) {
    console.error('Login xato:', err.message);
    res.status(err.status || 500).json({ message: err.message || 'Kirishda server xatosi.' });
  }
});

router.post('/guest/start', async (req, res) => {
  const rawEmail = typeof req.body.email === 'string' ? req.body.email.trim() : '';
  const email = rawEmail ? rawEmail.toLowerCase() : null;
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
    return res.status(400).json({ message: 'Email formatini tekshiring yoki maydonni bo‘sh qoldiring.' });

  try {
    await ensureMongoConnection();
    const expiresAt = new Date(Date.now() + GUEST_SESSION_MS);
    const guest = await GuestSession.create({ email, expiresAt });
    let notice = 'Mehmon sessiyasi 24 soat davom etadi. Muddati tugagach, saytda xabar ko‘rasiz.';
    let emailReminderScheduled = false;

    if (email) {
      if (process.env.RESEND_API_KEY && process.env.EMAIL_FROM) {
        try {
          const reminder = await sendResendEmail({
            to: [email],
            subject: 'EduBot AI — 24 soatlik mehmon muddati tugadi',
            scheduled_at: expiresAt.toISOString(),
            html: '<p>EduBot AI mehmon sifatida foydalanish muddati tugadi.</p><p>Davom etish uchun saytga qaytib, emailingiz va parolingiz bilan kiring.</p>'
          });
          if (reminder && reminder.id) {
            guest.reminderEmailId = reminder.id;
            await guest.save();
            emailReminderScheduled = true;
            notice = '24 soatdan keyin emailingizga eslatma yuboramiz.';
          }
        } catch (error) {
          console.warn('Mehmon email eslatmasi rejalashtirilmadi:', error.message);
          notice = 'Mehmon sessiyasi 24 soatga ochildi. Email eslatmasi sozlanmagan; muddati tugagach, saytda xabar ko‘rasiz.';
        }
      } else {
        notice = 'Mehmon sessiyasi 24 soatga ochildi. Email eslatmasi sozlanmagan; muddati tugagach, saytda xabar ko‘rasiz.';
      }
    }

    const user = {
      id: `guest_${guest._id}`,
      _id: `guest_${guest._id}`,
      guestSessionId: guest._id,
      guest: true,
      guestExpiresAt: expiresAt.toISOString(),
      name: "O'quvchi (Mehmon)",
      email: email || '',
      role: 'student',
      xp: 0,
      streak: 0,
      subscription: { plan: 'FREE' },
      xpHistory: []
    };
    return res.json({
      token: createToken(user),
      user: formatUserResponse(user),
      notice,
      emailReminderScheduled
    });
  } catch (err) {
    console.error('Mehmon sessiyasi xatosi:', err.message);
    res.status(err.status || 500).json({ message: err.message || 'Mehmon sessiyasini boshlashda xato.' });
  }
});

// ── Joriy foydalanuvchi (Me) ───────────────────────────────────────
router.get('/me', auth, (req, res) => {
  res.json({ user: formatUserResponse(req.user) });
});

// ── Parol o'zgartirish ─────────────────────────────────────────────
router.patch('/change-password', auth, async (req, res) => {
  try {
    if (req.user.guest)
      return res.status(403).json({ message: 'Mehmon hisobida parol o‘zgartirib bo‘lmaydi. Avval doimiy hisob yarating.' });
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword)
      return res.status(400).json({ message: 'Joriy va yangi parolni kiriting' });
    if (newPassword.length < 6)
      return res.status(400).json({ message: 'Yangi parol kamida 6 ta belgi bo\'lsin' });

    if (mongoose.connection.readyState === 1 && req.user._id) {
      try {
        const user = await User.findById(req.user._id).select('+password');
        if (user) {
          const match = await user.comparePassword(currentPassword);
          if (!match) return res.status(400).json({ message: "Joriy parol noto'g'ri" });
          user.password = newPassword;
          await user.save();
          return res.json({ message: 'Parol muvaffaqiyatli almashtirildi' });
        }
      } catch (e) {}
    }

    // Fallback rejimda parolni yangilash
    fallbackStore.saveUser({
      ...req.user,
      passwordHash: bcrypt.hashSync(newPassword, 10)
    });

    res.json({ message: 'Parol muvaffaqiyatli almashtirildi' });
  } catch (err) {
    res.status(500).json({ message: 'Xato: ' + err.message });
  }
});

module.exports = router;
