const crypto = require('crypto');

// Hech qachon kodga fixed secret yozilmasin. Env bo'lmasa — process umri uchun random.
let secret = (process.env.JWT_SECRET || '').trim();
if (!secret) {
  secret = crypto.randomBytes(48).toString('hex');
  console.warn('⚠️ JWT_SECRET sozlanmagan — vaqtinchalik random secret ishlatilmoqda (restart’da tokenlar yangilanadi).');
}

module.exports = secret;
