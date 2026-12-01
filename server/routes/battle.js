const express = require('express');
const router  = express.Router();
const auth    = require('../middleware/auth');
const https   = require('https');

// Xotirada saqlanadigan o'yinlar (production da Redis ishlatish kerak)
const battles = new Map();

function genCode() {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
}

async function callGeminiBattleFallback(messages) {
  const gemKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!gemKey) throw new Error('GEMINI_API_KEY mavjud emas');
  const promptText = (messages || []).map(m => `${m.role === 'system' ? 'SYSTEM' : 'USER'}: ${m.content}`).join('\n\n');
  const body = JSON.stringify({
    contents: [{ role: 'user', parts: [{ text: promptText }] }],
    generationConfig: { temperature: 0.7, maxOutputTokens: 1000, responseMimeType: 'application/json' }
  });
  for (const m of ['gemini-flash-lite-latest', 'gemini-3.5-flash-lite']) {
    try {
      return await new Promise((resolve, reject) => {
        const req = https.request({
          hostname: 'generativelanguage.googleapis.com',
          path: `/v1beta/models/${m}:generateContent?key=${encodeURIComponent(gemKey)}`,
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body) }
        }, r => {
          let d = '';
          r.on('data', c => d += c);
          r.on('end', () => {
            try {
              const p = JSON.parse(d);
              if (r.statusCode < 200 || r.statusCode >= 300) return reject(new Error(p.error?.message || `Gemini HTTP ${r.statusCode}`));
              const txt = p.candidates?.[0]?.content?.parts?.map(pt => pt.text || '').join('') || '';
              if (!txt) return reject(new Error('Gemini bo\'sh javob qaytardi'));
              resolve(txt);
            } catch (e) { reject(e); }
          });
        });
        req.setTimeout(15000, () => req.destroy(new Error('Gemini vaqti tugadi')));
        req.on('error', reject);
        req.write(body);
        req.end();
      });
    } catch (_) {}
  }
  throw new Error('AI savol yaratib bo\'lmadi');
}

async function callGroq(messages) {
  const apiKey = (process.env.GROQ_API_KEY || '').trim();
  if (!apiKey) return callGeminiBattleFallback(messages);
  const model = process.env.GROQ_MODEL || 'qwen/qwen3.8-27b';
  const body = JSON.stringify({
    model,
    messages,
    max_tokens: 800,
    temperature: 0.8
  });
  const opts = {
    hostname: 'api.groq.com', path: '/openai/v1/chat/completions', method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiKey}`, 'Content-Length': Buffer.byteLength(body) }
  };
  try {
    return await new Promise((resolve, reject) => {
      const req = https.request(opts, r => {
        let d = '';
        r.on('data', c => d += c);
        r.on('end', () => {
          try {
            const p = JSON.parse(d);
            if (r.statusCode < 200 || r.statusCode >= 300 || p.error) return reject(new Error(p.error?.message || `Groq HTTP ${r.statusCode}`));
            resolve(p.choices?.[0]?.message?.content || '');
          } catch (e) { reject(e); }
        });
      });
      req.setTimeout(12000, () => req.destroy(new Error('Groq vaqti tugadi')));
      req.on('error', reject);
      req.write(body);
      req.end();
    });
  } catch (_) {
    return callGeminiBattleFallback(messages);
  }
}

async function generateBattleQuestions(subject) {
  const raw = await callGroq([
    { role: 'system', content: "Faqat JSON massiv qaytar. Hech qanday izoh yoki markdown ishlatma." },
    { role: 'user', content: `"${subject}" fanidan 10 ta test yarat. Format: [{"q":"savol?","opts":["A","B","C","D"],"ans":0,"explanation":"izoh"}]. O'zbek tilida.` }
  ]);
  const s = raw.indexOf('['), e = raw.lastIndexOf(']') + 1;
  if (s === -1) throw new Error('Savollar topilmadi');
  return JSON.parse(raw.slice(s, e));
}

// O'yin yaratish
router.post('/create', auth, async (req, res) => {
  try {
    const { subject = 'Matematika' } = req.body;
    const code = genCode();
    const questions = await generateBattleQuestions(subject);
    const battle = {
      code, subject, questions,
      host: { id: String(req.user._id || req.user.id), name: req.user.name, score: 0, answers: [], done: false },
      guest: null,
      status: 'waiting', // waiting | playing | finished
      createdAt: Date.now()
    };
    battles.set(code, battle);
    // 30 daqiqadan keyin o'chiriladi
    setTimeout(() => battles.delete(code), 30 * 60 * 1000);
    res.json({ code, subject, questionCount: questions.length });
  } catch (err) { res.status(500).json({ message: 'O\'yin yaratishda xato: ' + err.message }); }
});

// O'yinga qo'shilish
router.post('/join/:code', auth, async (req, res) => {
  try {
    const battle = battles.get(req.params.code.toUpperCase());
    if (!battle) return res.status(404).json({ message: 'Bunday kod bilan o\'yin topilmadi' });
    if (battle.status !== 'waiting') return res.status(400).json({ message: 'O\'yin allaqachon boshlangan' });
    if (battle.host.id === String(req.user._id || req.user.id)) return res.status(400).json({ message: 'O\'zingizning o\'yiningizga qo\'shila olmaysiz' });
    battle.guest = { id: String(req.user._id || req.user.id), name: req.user.name, score: 0, answers: [], done: false };
    battle.status = 'playing';
    res.json({ code: battle.code, subject: battle.subject, questionCount: battle.questions.length, hostName: battle.host.name });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// O'yin holati va savollarni olish
router.get('/state/:code', auth, async (req, res) => {
  try {
    const battle = battles.get(req.params.code.toUpperCase());
    if (!battle) return res.status(404).json({ message: 'O\'yin topilmadi' });
    const uid = String(req.user._id || req.user.id);
    const isHost = battle.host.id === uid;
    const isGuest = battle.guest?.id === uid;
    if (!isHost && !isGuest) return res.status(403).json({ message: 'Bu o\'yinga ruxsat yo\'q' });
    res.json({
      code: battle.code, subject: battle.subject, status: battle.status,
      questions: battle.questions.map(q => ({ q: q.q, opts: q.opts })), // explanation va ans yubormaymiz
      host: { name: battle.host.name, score: battle.host.score, done: battle.host.done },
      guest: battle.guest ? { name: battle.guest.name, score: battle.guest.score, done: battle.guest.done } : null,
      yourRole: isHost ? 'host' : 'guest'
    });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Javob yuborish
router.post('/answer/:code', auth, async (req, res) => {
  try {
    const battle = battles.get(req.params.code.toUpperCase());
    if (!battle) return res.status(404).json({ message: 'O\'yin topilmadi' });
    if (battle.status !== 'playing') return res.status(400).json({ message: 'O\'yin aktiv emas' });
    const uid = String(req.user._id || req.user.id);
    const isHost = battle.host.id === uid;
    const player = isHost ? battle.host : (battle.guest?.id === uid ? battle.guest : null);
    if (!player) return res.status(403).json({ message: 'Ruxsat yo\'q' });
    const { answers } = req.body; // [{ qIndex, answer }]
    if (!Array.isArray(answers)) return res.status(400).json({ message: 'Javoblar noto\'g\'ri' });
    let score = 0;
    const results = answers.map(({ qIndex, answer }) => {
      const q = battle.questions[qIndex];
      const correct = q && answer === q.ans;
      if (correct) score++;
      return { qIndex, correct, correctAns: q?.ans, explanation: q?.explanation };
    });
    player.score = score;
    player.answers = results;
    player.done = true;
    // Ikkalasi ham tugaldimi?
    if (battle.host.done && battle.guest?.done) battle.status = 'finished';
    res.json({
      score, results,
      finished: battle.status === 'finished',
      host: { name: battle.host.name, score: battle.host.score, done: battle.host.done },
      guest: battle.guest ? { name: battle.guest.name, score: battle.guest.score, done: battle.guest.done } : null
    });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// O'yin natijasini olish
router.get('/result/:code', auth, async (req, res) => {
  try {
    const battle = battles.get(req.params.code.toUpperCase());
    if (!battle) return res.status(404).json({ message: 'O\'yin topilmadi' });
    const uid = String(req.user._id || req.user.id);
    const isHost = battle.host.id === uid;
    const isGuest = battle.guest?.id === uid;
    if (!isHost && !isGuest) return res.status(403).json({ message: 'Ruxsat yo\'q' });
    let winner = null;
    if (battle.status === 'finished') {
      if (battle.host.score > battle.guest.score) winner = battle.host.name;
      else if (battle.guest.score > battle.host.score) winner = battle.guest.name;
      else winner = 'draw';
    }
    res.json({
      status: battle.status, subject: battle.subject,
      host: { name: battle.host.name, score: battle.host.score, done: battle.host.done },
      guest: battle.guest ? { name: battle.guest.name, score: battle.guest.score, done: battle.guest.done } : null,
      winner, totalQuestions: battle.questions.length
    });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
