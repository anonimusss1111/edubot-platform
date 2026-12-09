const crypto = require('crypto');

const fromEnv = (process.env.JWT_SECRET || '').trim();
const isProd = process.env.NODE_ENV === 'production' || !!process.env.VERCEL || !!process.env.CURSOR_APP;

if (!fromEnv && isProd) {
  // Production/publish da barqaror secret majburiy — ephemeral random taqiqlanadi
  throw new Error('JWT_SECRET muhit o‘zgaruvchisi majburiy (production).');
}

const secret = fromEnv || crypto.randomBytes(48).toString('hex');
if (!fromEnv) {
  console.warn('⚠️ JWT_SECRET yo‘q — faqat local development uchun vaqtinchalik secret.');
}

module.exports = secret;
