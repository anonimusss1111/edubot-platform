const express = require('express');
const router = express.Router();
const https = require('https');
const { spawn } = require('child_process');
const path = require('path');
const crypto = require('crypto');
const auth = require('../middleware/auth');

const ttsCache = new Map();

function getDateKey(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

async function consumeAIUsage(userId, kind) {
  if (require('mongoose').connection.readyState !== 1) return;
  try {
    const user = await require('../models/User').findById(userId);
    if (!user) return;
    const activePlan = user.subscription?.expiresAt && user.subscription.expiresAt > new Date() ? user.subscription.plan : 'FREE';
    const dateKey = getDateKey();
    if (user.aiUsage?.dateKey !== dateKey) {
      user.aiUsage = { dateKey, chatCount: 0, quizCount: 0 };
    }
    const field = kind === 'quiz' ? 'quizCount' : 'chatCount';
    const limit = kind === 'quiz' ? 20 : 100;
    if (activePlan === 'FREE' && user.aiUsage[field] >= limit) {
      throw new Error(`Bepul reja limiti tugadi: kuniga ${limit} ta ${kind === 'quiz' ? 'AI Quiz' : 'AI Chat'}.`);
    }
    user.aiUsage[field] += 1;
    await user.save({ validateBeforeSave: false });
  } catch (e) {
    if (e.message && e.message.includes('Bepul reja limiti')) throw e;
  }
}

async function callGroq(messages, maxTokens = 800, temperature = 0.7, preferredModel = null) {
  const apiKey = process.env.GROQ_API_KEY || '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';
  const candidateModels = preferredModel
    ? [preferredModel, 'openai/gpt-oss-120b', 'openai/gpt-oss-20b', 'qwen/qwen3.8-27b']
    : ['openai/gpt-oss-120b', 'openai/gpt-oss-20b', 'qwen/qwen3.8-27b'];

  let lastError = null;
  for (const model of candidateModels) {
    try {
      const result = await new Promise((resolve, reject) => {
        const requestBody = JSON.stringify({ model, messages, max_tokens: maxTokens, temperature });
        const options = {
          hostname: 'api.groq.com',
          path: '/openai/v1/chat/completions',
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`,
            'Content-Length': Buffer.byteLength(requestBody)
          }
        };
        const req = https.request(options, (res) => {
          let data = '';
          res.on('data', c => data += c);
          res.on('end', () => {
            try {
              const p = JSON.parse(data);
              if (res.statusCode < 200 || res.statusCode >= 300) {
                return reject(new Error(p.error?.message || `Groq HTTP ${res.statusCode}`));
              }
              if (p.error) return reject(new Error(p.error.message));
              const content = p.choices?.[0]?.message?.content;
              if (!content) return reject(new Error('AI bo\'sh javob qaytardi'));
              resolve(content);
            } catch(e) { reject(e); }
          });
        });
        req.setTimeout(25000, () => req.destroy(new Error('AI server javobi kechikdi')));
        req.on('error', reject);
        req.write(requestBody);
        req.end();
      });
      return result;
    } catch (err) {
      lastError = err;
      console.warn(`[AI Groq] Model '${model}' ogohlantirish: ${err.message}. Keyingi modelga o'tilmoqda...`);
    }
  }
  throw lastError || new Error('Barcha AI modellari band');
}

function sanitizeAiResponse(text) {
  if (!text) return '';
  return String(text)
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*(.*?)\*/g, '$1')
    .replace(/\*/g, '')
    .replace(/__(.*?)__/g, '$1')
    .replace(/_([^_]+)_/g, '$1')
    .replace(/^\s*#{1,6}\s*/gm, '')
    .replace(/^\s*[-*+]\s+/gm, '• ')
    .trim();
}

router.post('/chat', auth, async (req, res) => {
  try {
    await consumeAIUsage(req.user._id, 'chat');
    const { message, history = [] } = req.body;
    if (!message) return res.status(400).json({ message: 'Xabar kiriting' });
    const sys = `Sen EduBot AI - O'zbekistonning eng yaxshi, eng aqlli va samimiy AI o'qituvchisisan!
Foydalanuvchi: ${req.user.name || "O'quvchi"} (${req.user.xp||0} XP).
QAT'IY QOIDALAR:
1. Yulduzcha (* yoki **) belgilarini UMUMAN ISHLATMA! Matnni qalin qilish uchun ham yulduzcha qo'yma.
2. Har qanday markdown (#, *, _, ~) ishlatma. Faqat toza, chiroyli, o'qishga oson o'zbek tilida yoz.
3. Agar foydalanuvchi biror savol, masala, misol, tenglama yoki dars mavzusini bersa:
   - Uni juda yaxshilab, batafsil va bosqichma-bosqich tushuntir!
   - Masala bo'lsa: Berilgan ma'lumotlar, Formula, Hisoblash jarayoni va Aniq Yakuniy Javobni ko'rsat.
   - Tushuntirish o'quvchiga o'ta tushunarli, samimiy va ilhomlantiruvchi bo'lsin.
4. Javoblaring juda aniq, mukammal, qiziqarli va tushunarli bo'lsin.
5. Agar ro'yxat bo'lsa: 1), 2) yoki • belgisidan foydalan.`;
    const msgs = [{ role: 'system', content: sys }, ...history.slice(-14), { role: 'user', content: message }];
    const rawReply = await callGroq(msgs, 900, 0.5, 'openai/gpt-oss-120b');
    const reply = sanitizeAiResponse(rawReply);
    res.json({ reply });
  } catch(err) { res.status(500).json({ message: 'AI xato: ' + err.message }); }
});

router.post('/explain', auth, async (req, res) => {
  try {
    const { topic, level = "o'rta" } = req.body;
    if (!topic) return res.status(400).json({ message: 'Mavzu kiriting' });
    const reply = await callGroq([
      { role: 'system', content: `Sen O'zbekiston maktabi uchun AI o'qituvchisan. ${level} darajada tushuntir. Faqat oddiy toza matn yoz. Yulduzcha (* va **) belgilarini umuman ishlatma. Sarlavhalarni oddiy alohida qatorda, ro'yxatlarni esa 1., 2. ko'rinishida yoz.` },
      { role: 'user', content: `"${topic}" mavzusini tushuntir` }
    ], 600, 0.6);
    res.json({ reply: sanitizeAiResponse(reply) });
  } catch(err) { res.status(500).json({ message: 'Explain xato: ' + err.message }); }
});

router.post('/quiz', auth, async (req, res) => {
  try {
    const { subject = 'matematika', difficulty = "o'rta" } = req.body;
    const raw = await callGroq([
      { role: 'system', content: 'Faqat JSON: {"question":"savol","options":["A","B","C","D"],"correct":0,"explanation":"izoh"}' },
      { role: 'user', content: `O'zbek tilida ${subject} fanidan ${difficulty} darajada test savol yarat` }
    ], 400, 0.8);
    const s = raw.indexOf('{'), e = raw.lastIndexOf('}') + 1;
    res.json({ quiz: JSON.parse(raw.slice(s, e)) });
  } catch(err) { res.status(500).json({ message: 'Quiz xato: ' + err.message }); }
});

router.get('/challenge', auth, async (req, res) => {
  try {
    const raw = await callGroq([
      { role: 'system', content: 'Faqat JSON: {"subject":"fan","challenge":"masala","hint":"maslahat","answer":"javob"}' },
      { role: 'user', content: "O'zbek tilida qiziqarli bir kunlik o'quv masalasi yarat" }
    ], 300, 0.9);
    const s = raw.indexOf('{'), e = raw.lastIndexOf('}') + 1;
    res.json({ challenge: JSON.parse(raw.slice(s, e)) });
  } catch(err) { res.status(500).json({ message: 'Challenge xato: ' + err.message }); }
});

router.post('/feedback', auth, async (req, res) => {
  try {
    const { xp, level, coursesCompleted, testsCompleted } = req.body;
    const feedback = await callGroq([
      { role: 'system', content: "EduBot motivatsion murabbiysan. Yulduzcha (* yoki **) ishlatma. Max 120 so'z, O'zbek tilida, emoji bilan." },
      { role: 'user', content: `${req.user.name}: XP=${xp}, Level=${level}, Kurslar=${coursesCompleted}/6, Testlar=${testsCompleted}. Motivatsion fikr ber.` }
    ], 250, 0.8);
    res.json({ feedback: sanitizeAiResponse(feedback) });
  } catch(err) { res.status(500).json({ message: 'Feedback xato: ' + err.message }); }
});

router.post('/enhance-note', auth, async (req, res) => {
  try {
    const { title, content } = req.body;
    if (!content) return res.status(400).json({ message: 'Matn kiriting' });
    const enhanced = await callGroq([
      { role: 'system', content: "O'quv eslatmalarini takomillashtiruvchi AI assistantsan. Yulduzcha (* yoki **) ishlatma. O'zbek tilida chiroyli yoz." },
      { role: 'user', content: `Bu eslatmani takomillashtir:\nSarlavha: ${title}\n\n${content}` }
    ], 600, 0.6);
    res.json({ enhanced: sanitizeAiResponse(enhanced) });
  } catch(err) { res.status(500).json({ message: 'Enhance xato: ' + err.message }); }
});

router.post('/generate-quiz', auth, async (req, res) => {
  try {
    await consumeAIUsage(req.user._id, 'quiz');
    const { topic, difficulty = "o'rtacha", count = 5 } = req.body;
    if (!topic) return res.status(400).json({ message: 'Mavzu kiriting' });

    const raw = await callGroq([
      { role: 'system', content: 'Faqat JSON massiv qaytar. Hech qanday izoh yoki markdown ishlatma.' },
      { role: 'user', content: `"${topic}" mavzusida ${count} ta test yarat. Qiyinlik: ${difficulty}. Format: [{"q":"savol?","opts":["A","B","C","D"],"ans":0,"explanation":"izoh"}]. O\'zbek tilida.` }
    ], 1500, 0.4);

    const jsonText = raw.replace(/```(?:json)?/gi, '').replace(/```/g, '').trim();
    const s = jsonText.indexOf('['), e = jsonText.lastIndexOf(']') + 1;
    if (s === -1 || e <= s) throw new Error('AI test formatini qaytarmadi');
    const questions = JSON.parse(jsonText.slice(s, e));
    if (!Array.isArray(questions) || !questions.length) throw new Error('AI test savollari bo\'sh');
    questions.forEach((question, index) => {
      if (!question.q || !Array.isArray(question.opts) || question.opts.length < 2 || typeof question.ans !== 'number') {
        throw new Error(`${index + 1}-savol formati noto\'g\'ri`);
      }
      question.opts = question.opts.slice(0, 4);
      question.ans = Math.max(0, Math.min(question.opts.length - 1, question.ans));
    });
    res.json({ questions, topic, count: questions.length });
  } catch(err) { res.status(500).json({ message: 'Quiz yaratishda xato: ' + err.message }); }
});

function normalizeWhiteboardPlan(plan, topic) {
  let bType = plan.boardType || plan.type || 'equation';
  const hasGridContent = (plan.points && plan.points.length) || (plan.curves && plan.curves.length) ||
    (Array.isArray(plan.steps) && plan.steps.some(s => (s.points && s.points.length) || (s.curves && s.curves.length)));
  if (bType === 'coordinate_grid' && !hasGridContent) {
    bType = 'equation';
  }

  const norm = {
    topic: topic,
    title: plan.title || topic,
    subject: plan.subject || plan.badge || 'Ta\'lim',
    boardType: bType,
    steps: []
  };

  const rawSteps = Array.isArray(plan.steps) ? plan.steps : [];
  norm.steps = rawSteps.map((st, i) => {
    let lines = [];
    if (Array.isArray(st.lines)) {
      lines = st.lines.map(line => {
        if (typeof line === 'string') {
          const colonIdx = line.indexOf(':');
          let label = '';
          let text = line;
          if (colonIdx > 0 && colonIdx < 30) {
            label = line.slice(0, colonIdx + 1).trim();
            text = line.slice(colonIdx + 1).trim();
          }
          const isRes = /natija|javob|xulosa|ildiz/i.test(line);
          const isHi = /formula|shart|hisob|diqqat|1-qadam|2-qadam|3-qadam/i.test(line);
          return { label, text, highlight: isHi, type: isRes ? 'result' : 'normal' };
        }
        return line;
      });
    }

    let stepBType = st.boardType || norm.boardType;
    if (stepBType === 'coordinate_grid' && !((st.points && st.points.length) || (st.curves && st.curves.length))) {
      stepBType = 'equation';
    }

    return {
      step: st.step || (i + 1),
      totalSteps: rawSteps.length,
      stepTitle: st.stepTitle || st.title || `${i + 1}-qadam: Tahlil`,
      speech: st.speech || st.subtitle || st.stepTitle || '',
      subtitle: st.subtitle || st.speech || st.stepTitle || '',
      boardType: stepBType,
      lines: lines,
      resultBox: st.resultBox || '',
      grid: st.grid || plan.grid,
      points: st.points || plan.points,
      curves: st.curves || plan.curves,
      conceptCards: st.conceptCards || plan.conceptCards,
      diagram: st.diagram || plan.diagram
    };
  });
  return norm;
}

router.post('/whiteboard', async (req, res) => {
  try {
    const { topic } = req.body;
    if (!topic || !topic.trim()) return res.status(400).json({ message: 'Mavzu yoki savol kiritilmadi' });
    const cleanTopic = topic.trim();

    const systemPrompt = `Sen O'zbekistonning eng professional, aqlli va samimiy AI o'qituvchisisan (EduBot Doska Ustoz).
Talaba senga savol, masala, misol yoki dars mavzusini berdi: "${cleanTopic}".
Sening vazifang: Ushbu mavzuni yoki masalani xuddi tajribali ustoz doskada o'quvchiga tushuntirayotgandek, juda real, dona-dona hisob-kitoblar bilan, 2 yoki 3 bosqichda to'liq yechib beruvchi doska rejasini tuzish.
Agar savol oddiy arifmetika (masalan 1+1, 2+3, 5-2) yoki yosh bolalar darajasida bo'lsa, xuddi kichkintoy bolaga mehr bilan tushuntirgandek, hayotiy misollar (shirin qizil olmalar 🍎, konfetlar, barmoqlarda sanash) bilan juda sodda, qiziqarli va quvnoq qilib tushuntir.

Javob FAQAT toza JSON bo'lishi SHART (hech qanday \`\`\`json tegisiz, toza JSON obyekti):
{
  "title": "Masala yoki mavzuning qisqa nomi",
  "subject": "Matematika",
  "boardType": "equation", // Tenglama yoki hisoblash bo'lsa "equation", faqat funksiya grafigi chizish kerak bo'lsa "coordinate_grid", shakllar bo'lsa "geometry", nazariya bo'lsa "concept"
  "steps": [
    {
      "step": 1,
      "stepTitle": "1-qadam: Shart va formulani belgilash",
      "speech": "Assalomu alaykum, aziz o'quvchim! Keling, bu masalani birgalikda dona-dona qilib tahlil qilamiz. Avvalo berilgan kattaliklarni va kerakli formulani aniqlaymiz.",
      "subtitle": "Berilgan kattaliklar va asosiy qoida",
      "lines": [
        "Berilgan: ...",
        "Formula: ...",
        "Hisoblash: ..."
      ]
    },
    {
      "step": 2,
      "stepTitle": "2-qadam: Bosqichma-bosqich hisoblash va yechim",
      "speech": "Endi formulaga qiymatlarni qo'yib, hisoblashni bajaramiz. Diqqat qiling: har bir bosqich qoidaga asoslanadi.",
      "subtitle": "Hisoblash va yakuniy natija",
      "lines": [
        "Jarayon: ...",
        "Natija: ...",
        "Tekshirish: ..."
      ],
      "resultBox": "🎯 Javob: ..."
    }
  ]
}

Qat'iy talablar:
1. speech matni xuddi tirik o'qituvchi o'quvchiga mehr bilan gapirayotgandek samimiy, jozibali va ravon o'zbek tilida bo'lsin.
2. lines ichida barcha hisob-kitoblar aniq qadamlar bilan ko'rsatilsin (+, -, ·, /, =, √, ², ³, π, °, %, km/soat, m/s).
3. Oddiy arifmetika va hisob-kitoblarda boardType har doim "equation" bo'lsin ("coordinate_grid" bo'lmasin!).
4. Yakuniy qadamda albatta natija va resultBox bo'lsin.
5. Faqat toza JSON formatida javob ber!`;

    const raw = await callGroq([
      { role: 'system', content: systemPrompt },
      { role: 'user', content: `"${cleanTopic}" savolini doskada qadam-baqadam yechib tushuntirib beradigan toza JSON rejasini yarat.` }
    ], 1400, 0.2, 'openai/gpt-oss-120b');

    const jsonText = raw.replace(/```(?:json)?/gi, '').replace(/```/g, '').trim();
    const s = jsonText.indexOf('{');
    const e = jsonText.lastIndexOf('}') + 1;
    if (s === -1 || e <= s) throw new Error('AI doska rejasini qaytarmadi');
    const parsedPlan = JSON.parse(jsonText.slice(s, e));
    const plan = normalizeWhiteboardPlan(parsedPlan, cleanTopic);
    res.json({ success: true, plan });
  } catch (err) {
    console.error('Whiteboard generation error:', err.message);
    res.status(500).json({ message: 'Doska rejasini yaratishda xato: ' + err.message });
  }
});

// ===== SOLVE MISTAKE ON WHITEBOARD WITH DEEP MATHEMATICAL PROOF =====
router.post('/solve-mistake', async (req, res) => {
  try {
    const { question, userAns, correctAns, options, explanation, courseName, lessonName } = req.body;
    if (!question || !question.trim()) return res.status(400).json({ message: 'Savol matni kiritilmadi' });

    const systemPrompt = `Sen O'zbekistonning eng kuchli, tajribali va nufuzli matematika/fan ustozi (EduBot Whiteboard Ustoz)san.
O'quvchi test yechishda quyidagi savolda xato qildi:
Savol: "${question}"
Variantlar: ${(options || []).join(', ')}
Talaba tanlagan xato javob: "${userAns || ''}"
Haqiqiy to'g'ri javob: "${correctAns || ''}"
Mavzu: "${courseName || ''} — ${lessonName || ''}"
Mavjud izoh: "${explanation || ''}"

O'quvchining talabi: "Hisoblab bersin, isbotlab bersin, qanaqa qilib ishlanadi, qaysi savol va qaysi javob — hammasini aytib juda daxshat qilib tushuntirsin!"

Sening qat'iy vazifang: Katta o'quvchilarga dars o'tgandek, hech qanday quruq yoki umumiy gaplarsiz, masalani DOSKADA BOSQICHMA-BOSQICH TO'LIQ HISOB-KITOBLARI, ANIQ FORMULALARI VA MATEMATIK ISBOTLARI BILAN YECHIB BERISH!

Doska rejasida aynan 3 ta qadam bo'lishi SHART:

1-qadam (Masala sharti va matematik modellashtirish):
- lines ichida:
  1-qator: { label: 'Masala sharti:', text: '...', highlight: true }
  2-qator: { label: 'Berilgan qiymatlar:', text: '...' }
  3-qator: { label: 'Asosiy formula / qoida:', text: '...' }
- speech: Masalaning shartini, qaysi kattaliklar berilganini va qaysi qoida qo'llanishini kattalardek aniq, lo'nda va ravon tushuntir.

2-qadam (Aniq hisoblash, formula va isbot):
- lines ichida:
  1-qator: { label: 'Hisoblash formulasi:', text: '...', highlight: true }
  2-qator: { label: 'Matematik yechim:', text: '... (aniq sonlar, amallar: +, -, *, /, tenglik)' }
  3-qator: { label: 'Ilmiy isbot:', text: '... (nega aynan shu natija to\\'g\\'ri ekanining isboti)' }
  4-qator: { label: 'To\\'g\\'ri natija:', text: '${correctAns || ''} ✅', type: 'result' }
- speech: Barcha hisoblash bosqichlarini og'zaki, dona-dona, formulaga sonlarni qo'yib hisoblagandek ravon tushuntir.

3-qadam (Xato tahlili va yakuniy xulosa):
- lines ichida:
  1-qator: { label: 'Sizning javobingiz:', text: '❌ ' + '${userAns || ''}' + ' (Noto\\'g\\'ri tanlov)', type: 'wrong' }
  2-qator: { label: 'Xato sababi:', text: 'Talaba nega bu variantni belgilab xato qilgani aniq sababi' }
  3-qator: { label: 'To\\'g\\'ri yechim:', text: '✅ ' + '${correctAns || ''}' + ' (To\\'liq isbotlandi)', type: 'result' }
- resultBox: 'Javob: ' + '${correctAns || ''}' + ' ✅'
- speech: Talaba nega adashganini (masalan koordinata bilan masofani adashtirish, xona birliklarini noto'g'ri o'qish, hisoblashdagi xato) va to'g'ri javob nega aynan ${correctAns || ''} ekanini qat'iy isbotlab ber.

Javob FAQAT toza JSON bo'lishi SHART (hech qanday markdown \`\`\`json tegisiz):
{
  "title": "${lessonName || 'Masala'}: Aniq hisob va isbot",
  "subject": "${courseName || 'Matematika'}",
  "boardType": "equation",
  "steps": [ ... ]
}`;

    const raw = await callGroq([
      { role: 'system', content: systemPrompt },
      { role: 'user', content: `"${question}" savolini doskada to'liq hisoblab, formulasi va isboti bilan yechib beradigan JSON rejasini tuz.` }
    ], 1600, 0.2, 'openai/gpt-oss-120b');

    const jsonText = raw.replace(/```(?:json)?/gi, '').replace(/```/g, '').trim();
    const s = jsonText.indexOf('{');
    const e = jsonText.lastIndexOf('}') + 1;
    if (s === -1 || e <= s) throw new Error('AI doska rejasini qaytarmadi');
    const parsedPlan = JSON.parse(jsonText.slice(s, e));
    const plan = normalizeWhiteboardPlan(parsedPlan, question);
    res.json({ success: true, plan });
  } catch (err) {
    console.error('Solve mistake AI error:', err.message);
    res.status(500).json({ message: 'Xato tahlilini yaratishda xatolik: ' + err.message });
  }
});

// ===== HIGH-QUALITY UZBEK NEURAL TTS (MadinaNeural & SardorNeural) =====
function generateTTSBuffer(text, voice = 'uz-UZ-MadinaNeural') {
  return new Promise((resolve, reject) => {
    const cleanText = String(text || '').trim();
    if (!cleanText) return reject(new Error('Matn kiritilmadi'));

    const cacheKey = `${voice}_${crypto.createHash('md5').update(cleanText).digest('hex')}`;
    if (ttsCache.has(cacheKey)) {
      return resolve(ttsCache.get(cacheKey));
    }

    const pyScript = path.join(__dirname, '../services/tts.py');
    // Cloud/Linux muhitlarida `python` bo'lmasligi mumkin, shuning uchun python3 ga fallback qilamiz.
    const py = spawn(process.env.PYTHON_BIN || 'python3', [pyScript]);
    const chunks = [];
    let errOutput = '';

    py.stdout.on('data', chunk => chunks.push(chunk));
    py.stderr.on('data', d => errOutput += d.toString());

    py.on('close', code => {
      if (code === 0 && chunks.length > 0) {
        const audioBuf = Buffer.concat(chunks);
        if (ttsCache.size > 500) {
          const firstKey = ttsCache.keys().next().value;
          ttsCache.delete(firstKey);
        }
        ttsCache.set(cacheKey, audioBuf);
        resolve(audioBuf);
      } else {
        const isNetworkErr = /getaddrinfo|Cannot connect|ETIMEDOUT|ENOTFOUND/i.test(errOutput);
        if (isNetworkErr) {
          console.warn('[TTS Warning] Microsoft Edge TTS ga ulanishda vaqtinchalik uzilish (Internet/DNS):', errOutput.trim());
        } else {
          console.error('[TTS Execution Error]', errOutput);
        }
        reject(new Error(errOutput || 'TTS audio generatsiya qilib bo\'lmadi'));
      }
    });

    py.stdin.write(JSON.stringify({ text: cleanText, voice }));
    py.stdin.end();
  });
}

// Prewarm preset lessons audio cache in background (with gentle delay and retry)
setTimeout(async () => {
  const commonTexts = [
    "Assalomu alaykum! Bugun y teng x kvadrat funksiyasining grafigini birgalikda chizamiz.",
    "Bu nuqtalarni silliq egri chiziq bilan tutashtirsak, grafik hosil bo'ladi. U parabola deb ataladi.",
    "Pifagor teoremasi to'g'ri burchakli uchburchakning katetlari va gipotenuzasi orasidagi bog'lanishni ifodalaydi.",
    "Formula: c kvadrat teng a kvadrat qo'shuv b kvadrat. Masalan, katetlar 3 va 4 bo'lsa, gipotenuza 5 ga teng bo'ladi.",
    "Nega osmon moviy? Chunki quyoshdan kelayotgan oq yorug'lik atmosfera zarralari bilan to'qnashadi.",
    "Moviy to'lqin uzunligi eng qisqa bo'lgani uchun barcha yo'nalishlarda kuchli sochiladi va ko'zimizga yetib keladi.",
    "Fotosintez bu o'simliklarning quyosh nuri yordamida o'ziga ozuqa tayyorlash mo'jizakor jarayonidir.",
    "O'simlik ildizidan suvni, barglaridan karbonat angidridni olib, glyukoza va toza kislorod ishlab chiqaradi."
  ];
  for (const t of commonTexts) {
    try {
      await generateTTSBuffer(t, 'uz-UZ-MadinaNeural');
    } catch(e) {}
  }
}, 3000);

router.get('/tts', async (req, res) => {
  const text = (req.query.text || '').trim();
  const voice = req.query.voice || 'uz-UZ-MadinaNeural';
  if (!text) return res.status(400).send('Matn kiritilmadi');

  try {
    const audioBuf = await generateTTSBuffer(text, voice);
    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.send(audioBuf);
  } catch (err) {
    const isNetworkErr = /getaddrinfo|Cannot connect|ETIMEDOUT|ENOTFOUND/i.test(err.message);
    if (isNetworkErr) {
      console.warn('[TTS Route Notice] Ovoz vaqtincha yuklanmadi (Internet/DNS uzilishi):', err.message);
    } else {
      console.error('[TTS Route Error]', err.message);
    }
    res.status(503).json({ error: 'TTS ovoz xizmatiga ulanib bo\'lmadi (Internet yoki DNS uzilishi)' });
  }
});

router.post('/tts', async (req, res) => {
  const text = (req.body.text || '').trim();
  const voice = req.body.voice || 'uz-UZ-MadinaNeural';
  if (!text) return res.status(400).json({ message: 'Matn kiritilmadi' });

  try {
    const audioBuf = await generateTTSBuffer(text, voice);
    res.setHeader('Content-Type', 'audio/mpeg');
    res.send(audioBuf);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
