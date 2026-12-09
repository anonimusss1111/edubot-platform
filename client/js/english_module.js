// ==========================================================================
// ENGLISH AI TEACHER PRO — CEFR A1–B2 + IELTS SPEAKING & LIVE VOICE AI
// ==========================================================================

const ENGLISH_LEVEL_ICONS = {
  A1: `<svg viewBox="0 0 32 32" width="28" height="28" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="enProA1" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#38bdf8"/>
        <stop offset="100%" stop-color="#2563eb"/>
      </linearGradient>
    </defs>
    <path d="M16 4.5L5 10l11 5.5L27 10 16 4.5z" fill="url(#enProA1)" fill-opacity="0.34" stroke="url(#enProA1)" stroke-width="1.9" stroke-linejoin="round"/>
    <path d="M6 16l10 5 10-5M6 21.5l10 5 10-5" stroke="#bae6fd" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
  A2: `<svg viewBox="0 0 32 32" width="28" height="28" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="enProA2" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#34d399"/>
        <stop offset="100%" stop-color="#059669"/>
      </linearGradient>
    </defs>
    <path d="M5.5 9A4.5 4.5 0 0 1 10 4.5h12A4.5 4.5 0 0 1 26.5 9v9A4.5 4.5 0 0 1 22 22.5H12.5l-5 4.5v-4.5A4.5 4.5 0 0 1 5.5 18V9z" fill="url(#enProA2)" fill-opacity="0.28" stroke="url(#enProA2)" stroke-width="1.9" stroke-linejoin="round"/>
    <path d="M10.5 11.5v4M14 9v9M17.5 10.5v6M21 12v3" stroke="#d1fae5" stroke-width="2.2" stroke-linecap="round"/>
  </svg>`,
  B1: `<svg viewBox="0 0 32 32" width="28" height="28" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="enProB1" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#a78bfa"/>
        <stop offset="100%" stop-color="#6d28d9"/>
      </linearGradient>
    </defs>
    <circle cx="16" cy="16" r="11" fill="url(#enProB1)" fill-opacity="0.26" stroke="url(#enProB1)" stroke-width="1.9"/>
    <path d="M5 16h22M16 5a15.5 15.5 0 0 1 4.2 11A15.5 15.5 0 0 1 16 27a15.5 15.5 0 0 1-4.2-11A15.5 15.5 0 0 1 16 5z" stroke="#ede9fe" stroke-width="1.75"/>
  </svg>`,
  B2: `<svg viewBox="0 0 32 32" width="28" height="28" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="enProB2" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#fbbf24"/>
        <stop offset="100%" stop-color="#ea580c"/>
      </linearGradient>
    </defs>
    <path d="M8.5 5.5h15L28 11.8 16 26.5 4 11.8 8.5 5.5z" fill="url(#enProB2)" fill-opacity="0.3" stroke="url(#enProB2)" stroke-width="1.9" stroke-linejoin="round"/>
    <path d="M4 11.8h24M12 5.5L16 26.5l4-21" stroke="url(#enProB2)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M9.5 11.8L16 24l6.5-12.2H9.5z" fill="#fef3c7" fill-opacity="0.24"/>
  </svg>`
};

const ENGLISH_LEVEL_COPY = {
  uz: {
    A1: { title: "Boshlang‘ich daraja", desc: "To be • Oddiy zamonlar" },
    A2: { title: "Kundalik ingliz tili", desc: "Modal fe’llar • Muloqot" },
    B1: { title: "Ravon nutq", desc: "Shart gaplar • Passiv" },
    B2: { title: "IELTS & Akademik", desc: "Band 7+ • Speaking Part 1–3" }
  },
  en: {
    A1: { title: "Foundation", desc: "To be • Present tenses" },
    A2: { title: "Elementary", desc: "Modals • Everyday speech" },
    B1: { title: "Intermediate", desc: "Conditionals • Passive" },
    B2: { title: "IELTS Pro", desc: "Academic • Part 1–3" }
  },
  de: {
    A1: { title: "Einstieg", desc: "To be • Gegenwart" },
    A2: { title: "Alltags-Englisch", desc: "Modalverben • Dialog" },
    B1: { title: "Mittelstufe", desc: "Konditional • Passiv" },
    B2: { title: "IELTS Fokus", desc: "Akademisch • Part 1–3" }
  }
};

let curEnglishLevel = 'A1';
let curEnglishTopicId = 1;
let curEnglishStage = 1;
let curEnFlashIdx = 0;
let curEnFlashFlipped = false;
let curEnQuizState = {};
let curEnAudioEl = null;

function enLangCode() {
  const l = (typeof currentLang !== 'undefined' ? currentLang : localStorage.getItem('edubot_lang')) || 'uz';
  return ['uz', 'en', 'de'].includes(l) ? l : 'uz';
}

function enUi() {
  const l = enLangCode();
  const dict = {
    uz: {
      backCourses: '← Kurslar',
      backLevels: '← Darajalar',
      backTopics: '← Mavzular',
      badgeLessons: 'CEFR A1–B2',
      overall: 'Natija',
      topicsWord: 'dars',
      doneWord: 'Tayyor',
      donePill: '✓ Tayyor',
      openLevel: 'Ochish',
      openBtn: 'Ochish →',
      searchPlaceholder: 'Qidirish...',
      stageLabel: 'bosqich',
      voiceBadge: 'JONLI AI',
      voiceTitle: 'Inglizcha AI Suhbat',
      freeChat: 'Erkin suhbat',
      ieltsBtn: 'IELTS',
      s1: '1. Qoida & AI Doska',
      s2: '2. Lug‘at (Flashcard)',
      s3: '3. Mavzu Testi',
      s4: '4. Jonli Speaking →',
      formulaLabel: 'Oltin Formula',
      ruleLabel: 'Qoida va tushuntirish',
      aiDoskaBtn: 'AI Doskada tushuntir',
      tableLabel: 'Misollar va Taqqoslash',
      listen: 'Tinglash',
      slow: 'Sekin',
      cardTap: 'Tarjima va misolni ko‘rish uchun kartani bosing',
      prev: '← Oldingi',
      next: 'Keyingi →',
      nextStage: 'Keyingi bosqich →',
      quizTitle: 'Mavzu bo‘yicha qisqa test',
      quizCorrect: 'To‘g‘ri!',
      quizWrong: 'Noto‘g‘ri — maslahatga qarang:',
      completeBtn: 'Darsni yakunlash (+Ball)',
      completedMsg: 'Ajoyib! Mavzu muvaffaqiyatli yakunlandi va Ball qo‘shildi!',
      nextTopicBtn: 'Keyingi mavzu →'
    },
    en: {
      backCourses: '← Courses',
      backLevels: '← Levels',
      backTopics: '← Topics',
      badgeLessons: 'CEFR A1–B2',
      overall: 'Progress',
      topicsWord: 'lessons',
      doneWord: 'Completed',
      donePill: '✓ Done',
      openLevel: 'Open',
      openBtn: 'Open →',
      searchPlaceholder: 'Search...',
      stageLabel: 'Level',
      voiceBadge: 'LIVE AI',
      voiceTitle: 'English Voice AI',
      freeChat: 'Free Talk',
      ieltsBtn: 'IELTS',
      s1: '1. Rule & AI Board',
      s2: '2. Flashcards',
      s3: '3. Quick Quiz',
      s4: '4. Live Speaking →',
      formulaLabel: 'Key Structure',
      ruleLabel: 'Grammar Explanation',
      aiDoskaBtn: 'Explain on AI Board',
      tableLabel: 'Examples & Comparison',
      listen: 'Listen',
      slow: 'Slow',
      cardTap: 'Tap card to flip for meaning & example',
      prev: '← Previous',
      next: 'Next →',
      nextStage: 'Next stage →',
      quizTitle: 'Topic Check Quiz',
      quizCorrect: 'Correct!',
      quizWrong: 'Not quite — check the hint:',
      completeBtn: 'Complete Lesson (+Balls)',
      completedMsg: 'Awesome! Lesson completed and points awarded!',
      nextTopicBtn: 'Next Topic →'
    },
    de: {
      backCourses: '← Kurse',
      backLevels: '← Stufen',
      backTopics: '← Themen',
      badgeLessons: 'GER A1–B2',
      overall: 'Fortschritt',
      topicsWord: 'Lektionen',
      doneWord: 'Abgeschlossen',
      donePill: '✓ Erledigt',
      openLevel: 'Öffnen',
      openBtn: 'Öffnen →',
      searchPlaceholder: 'Suchen...',
      stageLabel: 'Stufe',
      voiceBadge: 'LIVE-KI',
      voiceTitle: 'Englisch KI-Chat',
      freeChat: 'Freies Gespräch',
      ieltsBtn: 'IELTS',
      s1: '1. Regel & KI-Tafel',
      s2: '2. Lernkarten',
      s3: '3. Kurztest',
      s4: '4. Live-Gespräch →',
      formulaLabel: 'Schlüsselstruktur',
      ruleLabel: 'Grammatik-Erklärung',
      aiDoskaBtn: 'Auf KI-Tafel erklären',
      tableLabel: 'Beispiele & Vergleich',
      listen: 'Anhören',
      slow: 'Langsam',
      cardTap: 'Karte antippen für Bedeutung & Beispiel',
      prev: '← Zurück',
      next: 'Weiter →',
      nextStage: 'Nächster Schritt →',
      quizTitle: 'Kurzer Thementest',
      quizCorrect: 'Richtig!',
      quizWrong: 'Nicht ganz — siehe Tipp:',
      completeBtn: 'Lektion abschließen (+Ball)',
      completedMsg: 'Super! Lektion abgeschlossen und Ball gutgeschrieben!',
      nextTopicBtn: 'Nächstes Thema →'
    }
  };
  return dict[l] || dict.uz;
}

function escEn(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getEnglishProgress() {
  try {
    return JSON.parse(localStorage.getItem('edubot_english_progress') || '{}');
  } catch (e) {
    return {};
  }
}

function saveEnglishProgress(dp) {
  try {
    localStorage.setItem('edubot_english_progress', JSON.stringify(dp));
  } catch (e) {}
}

function getCurrentEnglishTopic() {
  const lData = typeof ENGLISH_LEVELS !== 'undefined' ? ENGLISH_LEVELS[curEnglishLevel] : null;
  if (!lData || !Array.isArray(lData.topics)) return null;
  return lData.topics.find((t) => t.id === curEnglishTopicId) || lData.topics[0] || null;
}

function stopEnglishSpeech() {
  if (typeof window !== 'undefined' && window.stopWhiteboardSpeech) {
    try { window.stopWhiteboardSpeech(); } catch (e) {}
  }
  if (typeof stopTelcAudio === 'function') {
    try { stopTelcAudio(); } catch (e) {}
  }
  if (typeof stopTelcMic === 'function') {
    try { stopTelcMic(true); } catch (e) {}
  }
  if (curEnAudioEl) {
    try {
      curEnAudioEl.pause();
      curEnAudioEl.src = '';
    } catch (e) {}
    curEnAudioEl = null;
  }
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    try { window.speechSynthesis.cancel(); } catch (e) {}
  }
}

function speakEnglishWord(text, isSlow = false) {
  const clean = String(text || '').trim();
  if (!clean) return;
  if (curEnAudioEl) {
    try { curEnAudioEl.pause(); curEnAudioEl.src = ''; } catch (e) {}
    curEnAudioEl = null;
  }
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    try { window.speechSynthesis.cancel(); } catch (e) {}
  }

  const rate = isSlow ? '-25%' : '+0%';
  fetch(`/api/ai/tts?voice=en-GB-SoniaNeural&rate=${encodeURIComponent(rate)}&text=${encodeURIComponent(clean)}`)
    .then(r => {
      if (!r.ok) throw new Error('TTS HTTP ' + r.status);
      return r.blob();
    })
    .then(blob => {
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      curEnAudioEl = audio;
      audio.onended = () => { try { URL.revokeObjectURL(url); } catch (e) {} };
      audio.play().catch(() => {});
    })
    .catch(() => {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        const u = new SpeechSynthesisUtterance(clean);
        u.lang = 'en-GB';
        u.rate = isSlow ? 0.78 : 0.96;
        window.speechSynthesis.speak(u);
      }
    });
}

function openEnglishVoiceStudio(level = 'A1', partId = 'teil1') {
  if (typeof openLanguageVoiceStudio === 'function') {
    openLanguageVoiceStudio('en', level, partId);
  }
}

// ===== 1. ENGLISH HUB =====
function renderEnglishHub(container) {
  const det = container || document.getElementById('courseDetail');
  if (!det || typeof ENGLISH_LEVELS === 'undefined') return;
  stopEnglishSpeech();
  det.scrollTop = 0;
  if (typeof scrollToWorkspaceTop === 'function') scrollToWorkspaceTop();

  const ui = enUi();
  const dp = getEnglishProgress();
  const levels = ['A1', 'A2', 'B1', 'B2'];
  let totalTopics = 0;
  let totalDone = 0;
  levels.forEach((lv) => {
    const arr = (ENGLISH_LEVELS[lv] && ENGLISH_LEVELS[lv].topics) || [];
    totalTopics += arr.length;
    arr.forEach((t) => {
      if (dp[`${lv}_${t.id}`] && dp[`${lv}_${t.id}`].passed) totalDone++;
    });
  });
  const totalPct = totalTopics ? Math.round((totalDone / totalTopics) * 100) : 0;
  const enCopy = ENGLISH_LEVEL_COPY[enLangCode()] || ENGLISH_LEVEL_COPY.uz;
  const enWaveSvg = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" aria-hidden="true"><path d="M4 10v4M8.5 7v10M13 4v16M17.5 7v10M21 10v4"/></svg>`;

  det.innerHTML = `
    <div class="deutsch-hub-wrap" data-hub="english" style="animation:fadeIn .25s ease;">
      <div class="hub-top-bar">
        <button class="daxshat-back-btn hub-back-pill" onclick="backToCourses()">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
          <span>${ui.backCourses.replace(/^←\s*/, '')}</span>
        </button>
      </div>

      <div class="deutsch-pro-hub-head hub-head-de hub-head-compact">
        <div class="hub-accent-ribbon hub-ribbon-en"></div>
        <div class="hub-head-left">
          <div class="hub-head-title-row" style="margin-bottom:0;">
            <span class="hub-lang-emblem hub-emblem-en" aria-hidden="true">
              <svg viewBox="0 0 28 28" width="22" height="22">
                <rect x="2" y="4" width="24" height="20" rx="5" fill="#1e3a8a"/>
                <path d="M2 4l24 20M26 4L2 24" stroke="#ffffff" stroke-width="3.2" opacity="0.9"/>
                <path d="M2 4l24 20M26 4L2 24" stroke="#ef4444" stroke-width="1.4"/>
                <path d="M14 4v20M2 14h24" stroke="#ffffff" stroke-width="4.4"/>
                <path d="M14 4v20M2 14h24" stroke="#ef4444" stroke-width="2.4"/>
                <rect x="2" y="4" width="24" height="20" rx="5" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="1.2"/>
              </svg>
            </span>
            <h1 class="deutsch-pro-hub-title">English AI Teacher</h1>
            <span class="deutsch-hub-pill">${ui.badgeLessons}</span>
          </div>
        </div>
        <div class="deutsch-hub-progress-box hub-progress-card">
          <div class="hub-progress-top">
            <span>${ui.overall}</span>
            <strong class="hub-progress-pct">${totalDone} / ${totalTopics} (${totalPct}%)</strong>
          </div>
          <div class="deutsch-hub-track">
            <div class="hub-progress-fill" style="width:${totalPct}%;"></div>
          </div>
        </div>
      </div>

      <div class="deutsch-telc-banner hub-voice-banner hub-voice-compact">
        <div class="hub-voice-copy hub-voice-inline">
          <span class="deutsch-badge-blue"><span class="hub-live-dot"></span>${ui.voiceBadge}</span>
          <h2 class="hub-voice-title">${ui.voiceTitle}</h2>
        </div>
        <div class="hub-voice-actions">
          <button onclick="openEnglishVoiceStudio('A1','teil1')" class="telc-lvl-pill" style="--lvl-tint:#0284c7;">
            ${enWaveSvg}<span>A1</span>
          </button>
          <button onclick="openEnglishVoiceStudio('A2','teil1')" class="telc-lvl-pill" style="--lvl-tint:#10b981;">
            ${enWaveSvg}<span>A2</span>
          </button>
          <button onclick="openEnglishVoiceStudio('B1','teil1')" class="telc-lvl-pill" style="--lvl-tint:#8b5cf6;">
            ${enWaveSvg}<span>B1</span>
          </button>
          <button onclick="openEnglishVoiceStudio('B2','teil1')" class="telc-lvl-pill" style="--lvl-tint:#ef4444;">
            ${enWaveSvg}<span>${ui.ieltsBtn}</span>
          </button>
          <button class="telc-free-pill" onclick="openEnglishVoiceStudio('B1','teil2')">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.7 4.3L18 9l-4.3 1.7L12 15l-1.7-4.3L6 9l4.3-1.7L12 3z"/><path d="M19 16l.8 2 .8.8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2z"/></svg>
            <span>${ui.freeChat}</span>
          </button>
        </div>
      </div>

      <div class="deutsch-pro-lvl-grid">
        ${levels.map((lv) => {
          const info = ENGLISH_LEVELS[lv];
          const tList = info.topics || [];
          const done = tList.filter((t) => dp[`${lv}_${t.id}`] && dp[`${lv}_${t.id}`].passed).length;
          const pct = tList.length ? Math.round((done / tList.length) * 100) : 0;
          const cp = enCopy[lv] || {};
          return `
            <div class="deutsch-pro-lvl-card hub-level-card" style="--lvl-color:${info.color}" onclick="renderEnglishTopics('${lv}')">
              <div class="hub-card-top">
                <div class="hub-card-icon-wrap">${ENGLISH_LEVEL_ICONS[lv]}</div>
                <span class="hub-card-badge">${lv}</span>
              </div>
              <div class="hub-card-body">
                <h3 class="hub-card-title">${escEn(cp.title || info.title)}</h3>
                <p class="hub-card-desc hub-card-desc-short">${escEn(cp.desc || '')}</p>
              </div>
              <div class="hub-card-foot">
                <div class="hub-card-meta">
                  <span>${done} / ${tList.length} ${ui.topicsWord}</span>
                  <strong class="hub-card-pct">${pct}%</strong>
                </div>
                <div class="deutsch-hub-track hub-card-track">
                  <div class="hub-card-fill" style="width:${pct}%;"></div>
                </div>
                <button class="hub-card-cta" onclick="event.stopPropagation();renderEnglishTopics('${lv}')">
                  <span>${ui.openLevel} (${tList.length})</span>
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                </button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

// ===== 2. TOPICS LIST =====
function renderEnglishTopics(level) {
  curEnglishLevel = level || 'A1';
  stopEnglishSpeech();
  const det = document.getElementById('courseDetail');
  if (!det || typeof ENGLISH_LEVELS === 'undefined') return;
  det.scrollTop = 0;

  const ui = enUi();
  const lData = ENGLISH_LEVELS[curEnglishLevel];
  if (!lData) return;
  const dp = getEnglishProgress();
  const topics = lData.topics || [];
  const doneCnt = topics.filter((t) => dp[`${curEnglishLevel}_${t.id}`] && dp[`${curEnglishLevel}_${t.id}`].passed).length;

  det.innerHTML = `
    <div style="animation:fadeIn .25s ease;">
      <div style="margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
        <button class="daxshat-back-btn" onclick="renderEnglishHub(document.getElementById('courseDetail'))">${ui.backLevels}</button>
        <button onclick="openEnglishVoiceStudio('${curEnglishLevel}','teil1')" style="padding:8px 14px;border:none;border-radius:10px;background:linear-gradient(135deg,#0284c7,#4f46e5);color:#fff;font-weight:900;font-size:0.82rem;cursor:pointer;display:inline-flex;align-items:center;gap:6px;">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2"/></svg>
          ${curEnglishLevel} ${ui.voiceTitle} →
        </button>
      </div>

      <div class="deutsch-pro-hub-head" style="padding:14px 18px;">
        <div>
          <h2 style="margin:0 0 3px;font-size:1.2rem;font-weight:900;">${escEn(lData.title)}</h2>
          <div style="font-size:0.82rem;opacity:0.8;font-weight:600;">${topics.length} ${ui.topicsWord} • ${ui.doneWord}: <strong style="color:${lData.color};">${doneCnt}</strong></div>
        </div>
        <input type="text" id="englishTopicSearch" placeholder="${ui.searchPlaceholder}"
               oninput="filterEnglishTopics(this.value)"
               style="min-width:210px;flex:1;max-width:320px;padding:9px 13px;border:1.5px solid var(--de-border,#cbd5e1);border-radius:10px;background:var(--de-surface-soft,#f8fafc);color:var(--de-text,#0f172a);font-size:0.84rem;outline:none;" />
      </div>

      <div id="englishTopicListWrap" style="display:grid;grid-template-columns:1fr;gap:9px;">
        ${topics.map((t) => {
          const isDone = dp[`${curEnglishLevel}_${t.id}`] && dp[`${curEnglishLevel}_${t.id}`].passed;
          return `
            <div class="english-topic-row" data-title="${escEn((t.title + ' ' + (t.titleUz || '')).toLowerCase())}"
                 onclick="openEnglishTopic('${curEnglishLevel}', ${t.id}, 1)"
                 style="background:var(--de-surface,#fff);border:1.5px solid ${isDone ? '#10b981' : 'var(--de-border,#cbd5e1)'};border-radius:13px;padding:12px 16px;display:flex;justify-content:space-between;align-items:center;gap:12px;cursor:pointer;color:var(--de-text,#0f172a);">
              <div style="display:flex;align-items:center;gap:12px;min-width:0;flex:1;">
                <span style="min-width:36px;height:34px;border-radius:9px;background:${t.color}18;color:${t.color};font-weight:900;font-size:0.84rem;display:inline-flex;align-items:center;justify-content:center;">#${t.id}</span>
                <div style="min-width:0;">
                  <div style="font-weight:900;font-size:0.94rem;display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                    <span>${t.id}. ${escEn(t.title)}</span>
                    ${isDone ? `<span style="font-size:0.7rem;background:#dcfce7;color:#047857;padding:2px 7px;border-radius:999px;font-weight:800;">${ui.donePill}</span>` : ''}
                  </div>
                  <div style="font-size:0.8rem;opacity:0.76;margin-top:2px;">${escEn(t.titleUz || '')}</div>
                </div>
              </div>
              <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
                <span style="font-size:0.74rem;font-weight:800;color:#b45309;background:#fef3c7;border:1px solid #fcd34d;padding:3px 8px;border-radius:8px;">+${t.xp} Ball</span>
                <button style="padding:7px 12px;border-radius:9px;border:none;background:#0284c7;color:#fff;font-weight:800;font-size:0.8rem;cursor:pointer;" onclick="event.stopPropagation();openEnglishTopic('${curEnglishLevel}', ${t.id}, 1)">${ui.openBtn}</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function filterEnglishTopics(query) {
  const q = (query || '').toLowerCase().trim();
  document.querySelectorAll('.english-topic-row').forEach((r) => {
    const text = r.getAttribute('data-title') || '';
    r.style.display = (!q || text.includes(q)) ? 'flex' : 'none';
  });
}

// ===== 3. INTERACTIVE LESSON VIEW =====
function openEnglishTopic(level, topicId, stage = 1) {
  curEnglishLevel = level || 'A1';
  curEnglishTopicId = Number(topicId) || 1;
  curEnglishStage = Number(stage) || 1;
  curEnFlashIdx = 0;
  curEnFlashFlipped = false;
  curEnQuizState = {};
  stopEnglishSpeech();

  const det = document.getElementById('courseDetail');
  const topic = getCurrentEnglishTopic();
  if (!det || !topic) return;
  det.scrollTop = 0;

  const ui = enUi();
  const dp = getEnglishProgress();
  const isDone = dp[`${curEnglishLevel}_${topic.id}`] && dp[`${curEnglishLevel}_${topic.id}`].passed;
  if (typeof saveLessonVocabulary === 'function') {
    saveLessonVocabulary('en', topic.vocabulary || [], topic.title);
  }

  det.innerHTML = `
    <div style="animation:fadeIn .22s ease;">
      <div class="deutsch-lesson-topbar" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
        <button class="daxshat-back-btn" onclick="renderEnglishTopics('${curEnglishLevel}')">${ui.backTopics} (${curEnglishLevel})</button>
        <div style="display:flex;align-items:center;gap:8px;">
          <span style="padding:5px 10px;border-radius:8px;background:${isDone ? '#dcfce7' : 'rgba(2,132,199,0.12)'};color:${isDone ? '#047857' : '#0284c7'};font-weight:800;font-size:0.78rem;">
            ${isDone ? ui.donePill : `+${topic.xp} Ball`}
          </span>
        </div>
      </div>

      <div class="deutsch-inline-card">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
          <div>
            <div style="font-size:0.76rem;font-weight:800;color:${topic.color};text-transform:uppercase;">English ${curEnglishLevel} • #${topic.id}</div>
            <h2 style="margin:2px 0;font-size:1.25rem;font-weight:900;">${escEn(topic.title)}</h2>
            <div style="font-size:0.84rem;opacity:0.8;">${escEn(topic.titleUz || '')}</div>
          </div>
          <button onclick="openEnglishVoiceStudio('${curEnglishLevel}','teil1')" style="padding:9px 14px;border:none;border-radius:10px;background:linear-gradient(135deg,#0284c7,#4f46e5);color:#fff;font-weight:900;font-size:0.82rem;cursor:pointer;">
            🎙️ ${ui.s4}
          </button>
          <button class="deutsch-stage-tab" type="button" onclick="openMyVocabulary()">📚 Mening lug‘atim</button>
        </div>

        <div class="deutsch-stage-tabs">
          <button class="deutsch-stage-tab ${curEnglishStage === 1 ? 'active' : ''}" onclick="switchEnglishStage(1)">${ui.s1}</button>
          <button class="deutsch-stage-tab ${curEnglishStage === 2 ? 'active' : ''}" onclick="switchEnglishStage(2)">${ui.s2}</button>
          <button class="deutsch-stage-tab ${curEnglishStage === 3 ? 'active' : ''}" onclick="switchEnglishStage(3)">${ui.s3}</button>
        </div>

        <div id="englishStageBody"></div>
      </div>
    </div>
  `;

  renderEnglishStageBody();
}

function switchEnglishStage(stage) {
  curEnglishStage = stage;
  document.querySelectorAll('.deutsch-stage-tab').forEach((btn, i) => {
    btn.classList.toggle('active', i + 1 === stage);
  });
  renderEnglishStageBody();
}

function launchEnglishWhiteboard() {
  const topic = getCurrentEnglishTopic();
  if (!topic) return;
  if (typeof window.startInlineWhiteboardTopic === 'function') {
    window.startInlineWhiteboardTopic('deutschInlineBoard', `English ${curEnglishLevel}: ${topic.title}`, topic.ruleUz || topic.formula || topic.title);
  }
}

function renderEnglishStageBody() {
  const body = document.getElementById('englishStageBody');
  const topic = getCurrentEnglishTopic();
  if (!body || !topic) return;
  const ui = enUi();

  if (curEnglishStage === 1) {
    const headers = topic.tableHeaders || [];
    const rows = topic.tableRows || [];
    body.innerHTML = `
      <div style="display:grid;gap:14px;">
        <div style="background:linear-gradient(135deg,rgba(2,132,199,0.08),rgba(99,102,241,0.06));border:1.5px solid rgba(2,132,199,0.22);border-radius:14px;padding:14px 16px;">
          <div style="font-size:0.75rem;font-weight:900;color:#0284c7;text-transform:uppercase;margin-bottom:4px;">${ui.formulaLabel}</div>
          <div style="font-family:ui-monospace,monospace;font-weight:800;font-size:0.94rem;">${escEn(topic.formula || '')}</div>
        </div>

        <div style="background:var(--de-surface-soft,#f8fafc);border:1.5px solid var(--de-border,#e2e8f0);border-radius:14px;padding:14px 16px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:6px;">
            <strong style="font-size:0.9rem;">${ui.ruleLabel}</strong>
            ${typeof window.startInlineWhiteboardTopic === 'function'
              ? `<button onclick="launchEnglishWhiteboard()" style="padding:6px 12px;border:none;border-radius:8px;background:#0f172a;color:#fff;font-weight:800;font-size:0.76rem;cursor:pointer;">🧑‍🏫 ${ui.aiDoskaBtn}</button>`
              : ''}
          </div>
          <p style="margin:0;font-size:0.88rem;line-height:1.55;">${escEn(topic.ruleUz || '')}</p>
          <div id="deutschInlineBoard" style="margin-top:10px;"></div>
        </div>

        ${rows.length ? `
          <div style="overflow-x:auto;border:1.5px solid var(--de-border,#cbd5e1);border-radius:14px;">
            <div style="padding:10px 14px;font-weight:900;font-size:0.88rem;border-bottom:1px solid var(--de-border,#cbd5e1);">${ui.tableLabel}</div>
            <table style="width:100%;border-collapse:collapse;font-size:0.84rem;">
              <thead>
                <tr style="background:rgba(2,132,199,0.08);">
                  ${headers.map(h => `<th style="text-align:left;padding:9px 12px;font-weight:800;">${escEn(h)}</th>`).join('')}
                  <th style="padding:9px 12px;width:54px;">🔊</th>
                </tr>
              </thead>
              <tbody>
                ${rows.map(r => {
                  const speakStr = r[2] || r[0] || '';
                  return `
                    <tr style="border-top:1px solid var(--de-border,#e2e8f0);">
                      ${r.map(cell => `<td style="padding:9px 12px;">${escEn(cell)}</td>`).join('')}
                      <td style="padding:9px 12px;text-align:center;">
                        <button class="deutsch-tts-mini" onclick="speakEnglishWord('${escEn(speakStr).replace(/'/g, "\\'")}', false)">🔊</button>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        ` : ''}

        <div style="display:flex;justify-content:flex-end;">
          <button onclick="switchEnglishStage(2)" style="padding:10px 18px;border:none;border-radius:10px;background:#0284c7;color:#fff;font-weight:900;cursor:pointer;">${ui.nextStage}</button>
        </div>
      </div>
    `;
    return;
  }

  if (curEnglishStage === 2) {
    const vocab = topic.vocabulary || [];
    if (!vocab.length) {
      switchEnglishStage(3);
      return;
    }
    const card = vocab[curEnFlashIdx % vocab.length];
    body.innerHTML = `
      <div style="max-width:540px;margin:0 auto;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;font-size:0.8rem;font-weight:800;opacity:0.75;">
          <span>Word ${(curEnFlashIdx % vocab.length) + 1} / ${vocab.length}</span>
          <span>${escEn(card.pos || 'word')}</span>
        </div>

        <div onclick="curEnFlashFlipped=!curEnFlashFlipped;renderEnglishStageBody()" style="min-height:190px;border-radius:18px;border:2px solid #0284c7;background:var(--de-surface-soft,#f8fafc);padding:24px 18px;text-align:center;cursor:pointer;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:10px;">
          <div style="font-size:1.75rem;font-weight:900;color:#0284c7;">${escEn(card.word)}</div>
          ${curEnFlashFlipped ? `
            <div style="font-size:1.1rem;font-weight:800;color:#059669;">${escEn(card.uz || '')}</div>
            <div style="font-size:0.88rem;opacity:0.85;">“${escEn(card.example || '')}”</div>
          ` : `<div style="font-size:0.82rem;opacity:0.65;">${ui.cardTap}</div>`}
        </div>

        <div style="display:flex;justify-content:center;gap:10px;margin-top:12px;flex-wrap:wrap;">
          <button onclick="speakEnglishWord('${escEn(card.example || card.word).replace(/'/g, "\\'")}', false)" style="padding:8px 14px;border:none;border-radius:10px;background:#0284c7;color:#fff;font-weight:800;cursor:pointer;">🔊 ${ui.listen}</button>
          <button onclick="speakEnglishWord('${escEn(card.example || card.word).replace(/'/g, "\\'")}', true)" style="padding:8px 14px;border:1px solid #f59e0b;border-radius:10px;background:#fef3c7;color:#b45309;font-weight:800;cursor:pointer;">🐢 ${ui.slow}</button>
          <button class="deutsch-tts-mini" onclick="checkCurrentEnglishFlashPronunciation()">🎙️ Talaffuzni tekshirish</button>
        </div>

        <div style="display:flex;justify-content:space-between;margin-top:16px;">
          <button onclick="curEnFlashIdx=(curEnFlashIdx-1+${vocab.length})%${vocab.length};curEnFlashFlipped=false;renderEnglishStageBody()" style="padding:9px 15px;border:1px solid var(--de-border,#cbd5e1);border-radius:10px;background:var(--de-surface,#fff);color:var(--de-text,#0f172a);font-weight:800;cursor:pointer;">${ui.prev}</button>
          <button onclick="curEnFlashIdx=(curEnFlashIdx+1)%${vocab.length};curEnFlashFlipped=false;renderEnglishStageBody()" style="padding:9px 15px;border:none;border-radius:10px;background:#0f172a;color:#fff;font-weight:800;cursor:pointer;">${ui.next}</button>
          <button onclick="switchEnglishStage(3)" style="padding:9px 15px;border:none;border-radius:10px;background:#059669;color:#fff;font-weight:800;cursor:pointer;">${ui.nextStage}</button>
        </div>
      </div>
    `;
    return;
  }

  // Stage 3: Quiz & Completion
  const qs = topic.questions || [];
  const quizWasOpen = Boolean(document.getElementById('englishTopicQuizModal')?.classList.contains('open'));
  body.innerHTML = `
    <button class="lesson-test-launch" type="button" onclick="openLessonQuizModal('englishTopicQuizModal')">
      ${ui.quizTitle}
      <small>${qs.length} ta savol • har to‘g‘ri javobga 1 Ball</small>
    </button>
    <div id="englishTopicQuizModal" class="lesson-quiz-overlay" onclick="if(event.target===this)closeLessonQuizModal('englishTopicQuizModal')">
      <section class="lesson-quiz-dialog" role="dialog" aria-modal="true" aria-labelledby="englishTopicQuizTitle" onclick="event.stopPropagation()">
        <button type="button" class="lesson-quiz-close" onclick="closeLessonQuizModal('englishTopicQuizModal')" aria-label="Testni yopish">×</button>
        <h2 id="englishTopicQuizTitle">${ui.quizTitle}</h2>
        <p class="lesson-quiz-subtitle">Har bir to‘g‘ri javob uchun 1 Ball. Darsni yakunlash uchun kamida 60% to‘g‘ri javob bering.</p>
    <div style="display:grid;gap:12px;">
      ${qs.map((item, qIdx) => {
        const chosen = curEnQuizState[qIdx];
        const answered = chosen !== undefined;
        const ok = chosen === item.ans;
        return `
          <div style="background:var(--de-surface-soft,#f8fafc);border:1.5px solid var(--de-border,#cbd5e1);border-radius:13px;padding:13px 15px;">
            <div style="font-weight:800;font-size:0.9rem;margin-bottom:9px;">${qIdx + 1}. ${escEn(item.q)}</div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:8px;">
              ${item.opts.map((opt, oIdx) => {
                let cls = 'deutsch-quiz-opt';
                if (answered) {
                  if (oIdx === item.ans) cls += ' correct';
                  else if (oIdx === chosen) cls += ' wrong';
                }
                return `<button class="${cls}" style="text-align:left;padding:9px 12px;border-radius:9px;border:1.5px solid var(--de-border,#cbd5e1);background:var(--de-surface,#fff);color:var(--de-text,#0f172a);font-weight:700;cursor:pointer;" onclick="answerEnglishQuiz(${qIdx},${oIdx})">${escEn(opt)}</button>`;
              }).join('')}
            </div>
            ${answered ? `
              <div style="margin-top:8px;font-size:0.8rem;font-weight:700;color:${ok ? '#047857' : '#b91c1c'};">
                ${ok ? `✅ ${ui.quizCorrect}` : `❌ ${ui.quizWrong}`} ${escEn(item.hint || '')}
              </div>
            ` : ''}
          </div>
        `;
      }).join('')}

      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-top:6px;">
        <button onclick="completeEnglishLesson(${topic.id}, ${topic.xp || 50})" style="padding:11px 18px;border:none;border-radius:11px;background:linear-gradient(135deg,#059669,#10b981);color:#fff;font-weight:900;font-size:0.88rem;cursor:pointer;">
          ✅ ${ui.completeBtn}
        </button>
        <button onclick="goToNextEnglishTopic(${topic.id})" style="padding:10px 16px;border:none;border-radius:11px;background:#0284c7;color:#fff;font-weight:800;font-size:0.84rem;cursor:pointer;">
          ${ui.nextTopicBtn}
        </button>
      </div>
      <div id="englishCompleteBanner" style="display:none;padding:12px 15px;border-radius:12px;background:#dcfce7;border:1px solid #86efac;color:#047857;font-weight:800;font-size:0.86rem;">
        🎉 ${ui.completedMsg}
      </div>
    </div>
      </section>
    </div>
  `;
  if (quizWasOpen) openLessonQuizModal('englishTopicQuizModal');
}

function checkCurrentEnglishFlashPronunciation() {
  const topic = getCurrentEnglishTopic();
  const vocab = topic?.vocabulary || [];
  const word = vocab[curEnFlashIdx % Math.max(vocab.length, 1)];
  if (word && typeof checkLessonWordPronunciation === 'function') {
    checkLessonWordPronunciation('en', word.word);
  }
}

function answerEnglishQuiz(qIdx, oIdx) {
  if (curEnQuizState[qIdx] !== undefined) return;
  curEnQuizState[qIdx] = oIdx;
  const topic = getCurrentEnglishTopic();
  if (topic?.questions?.[qIdx]?.ans === oIdx && typeof recordServerXP === 'function') {
    recordServerXP(1, 'quiz', 'English: mikro-test');
  }
  renderEnglishStageBody();
}

function completeEnglishLesson(topicId, xpReward) {
  const dp = getEnglishProgress();
  const topic = getCurrentEnglishTopic();
  const questions = topic?.questions || [];
  const answered = questions.filter((_, index) => curEnQuizState[index] !== undefined).length;
  const correct = questions.filter((question, index) => curEnQuizState[index] === question.ans).length;
  if (questions.length && (answered !== questions.length || correct < Math.ceil(questions.length * 0.6))) {
    alert('Darsni yakunlash uchun mikro-testning barcha savollariga javob bering va kamida 60% to‘g‘ri ishlang.');
    return;
  }
  const key = `${curEnglishLevel}_${topicId}`;
  const wasDone = Boolean(dp[key]?.passed);
  if (wasDone) {
    const existingBanner = document.getElementById('englishCompleteBanner');
    if (existingBanner) existingBanner.style.display = 'block';
    return;
  }
  dp[key] = { passed: true, score: correct, total: questions.length, at: new Date().toISOString() };
  saveEnglishProgress(dp);

  // Sync with main COURSES progress bar (Course #8)
  if (typeof getCP === 'function' && typeof saveCP === 'function') {
    const cp = getCP(8);
    const key = `${curEnglishLevel}_${topicId}`;
    if (Array.isArray(cp.done) && !cp.done.includes(key)) {
      cp.done.push(key);
      saveCP(8, cp);
    }
  }
  if (typeof recordServerXP === 'function') {
    recordServerXP(xpReward || 50, 'course', `English AI: ${curEnglishLevel} #${topicId}`);
  }
  const banner = document.getElementById('englishCompleteBanner');
  if (banner) banner.style.display = 'block';
  if (typeof playSuccessSound === 'function') playSuccessSound();
}

function goToNextEnglishTopic(currentId) {
  const lData = typeof ENGLISH_LEVELS !== 'undefined' ? ENGLISH_LEVELS[curEnglishLevel] : null;
  if (!lData) return;
  const idx = (lData.topics || []).findIndex(t => t.id === currentId);
  const next = idx >= 0 && lData.topics[idx + 1] ? lData.topics[idx + 1] : null;
  if (next) openEnglishTopic(curEnglishLevel, next.id, 1);
  else renderEnglishTopics(curEnglishLevel);
}
