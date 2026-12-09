// ==========================================================================
// DEUTSCH AI LEHRER PRO — TOZA INTERAKTIV AI DOSKA + S. SAIDOV DARSLIGI
// Mavzu ochilishi bilan to'g'ridan-to'g'ri shu yerda jonli AI Doska ishga tushadi!
// ==========================================================================

const DEUTSCH_LEVEL_ICONS = {
  A1: `<svg viewBox="0 0 32 32" width="28" height="28" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="deProA1" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#38bdf8"/>
        <stop offset="100%" stop-color="#2563eb"/>
      </linearGradient>
    </defs>
    <circle cx="16" cy="16" r="12" fill="url(#deProA1)" fill-opacity="0.16" stroke="url(#deProA1)" stroke-width="1.6"/>
    <path d="M16 6l2.9 6.6L26 13.6l-5.2 4.8 1.3 6.8L16 21.8l-6.1 3.4 1.3-6.8L6 13.6l7.1-1L16 6z" fill="url(#deProA1)" fill-opacity="0.34" stroke="url(#deProA1)" stroke-width="1.8" stroke-linejoin="round"/>
    <circle cx="16" cy="15.5" r="2.6" fill="#e0f2fe"/>
  </svg>`,
  A2: `<svg viewBox="0 0 32 32" width="28" height="28" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="deProA2" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#34d399"/>
        <stop offset="100%" stop-color="#059669"/>
      </linearGradient>
    </defs>
    <path d="M5.5 9A4.5 4.5 0 0 1 10 4.5h12A4.5 4.5 0 0 1 26.5 9v9A4.5 4.5 0 0 1 22 22.5H12.5l-5 4.5v-4.5A4.5 4.5 0 0 1 5.5 18V9z" fill="url(#deProA2)" fill-opacity="0.28" stroke="url(#deProA2)" stroke-width="1.9" stroke-linejoin="round"/>
    <path d="M10.5 11.5v4M14 9v9M17.5 10.5v6M21 12v3" stroke="#d1fae5" stroke-width="2.2" stroke-linecap="round"/>
  </svg>`,
  B1: `<svg viewBox="0 0 32 32" width="28" height="28" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="deProB1" x1="5" y1="3" x2="27" y2="29" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#a78bfa"/>
        <stop offset="100%" stop-color="#6d28d9"/>
      </linearGradient>
    </defs>
    <path d="M16 3.5l9.5 4.1v7c0 6.2-4 11.3-9.5 13.4-5.5-2.1-9.5-7.2-9.5-13.4v-7L16 3.5z" fill="url(#deProB1)" fill-opacity="0.28" stroke="url(#deProB1)" stroke-width="1.9" stroke-linejoin="round"/>
    <path d="M16 7.5l6.2 2.7v4.5c0 4.1-2.5 7.4-6.2 8.9-3.7-1.5-6.2-4.8-6.2-8.9v-4.5L16 7.5z" fill="url(#deProB1)" fill-opacity="0.24"/>
    <path d="M12.2 15.6l2.6 2.6 5.4-5.6" stroke="#ede9fe" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
  B2: `<svg viewBox="0 0 32 32" width="28" height="28" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="deProB2" x1="4" y1="5" x2="28" y2="27" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#fbbf24"/>
        <stop offset="100%" stop-color="#ea580c"/>
      </linearGradient>
    </defs>
    <path d="M8.5 5.5h15L28 11.8 16 26.5 4 11.8 8.5 5.5z" fill="url(#deProB2)" fill-opacity="0.3" stroke="url(#deProB2)" stroke-width="1.9" stroke-linejoin="round"/>
    <path d="M4 11.8h24M12 5.5L16 26.5l4-21" stroke="url(#deProB2)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M9.5 11.8L16 24l6.5-12.2H9.5z" fill="#fef3c7" fill-opacity="0.24"/>
  </svg>`
};

const DEUTSCH_LEVEL_COPY = {
  uz: {
    A1: { title: "Boshlang‘ich daraja", badge: "A1", desc: "Gap tuzilishi • V2 tartibi" },
    A2: { title: "Asosiy grammatika", badge: "A2", desc: "Kelishiklar • Zamonlar" },
    B1: { title: "O‘rta daraja", badge: "B1", desc: "Passiv • Konjunktiv" },
    B2: { title: "Yuqori akademik", badge: "B2", desc: "Akademik uslub • Sifatdosh" }
  },
  en: {
    A1: { title: "Foundation", badge: "A1", desc: "Sentence basics • V2 order" },
    A2: { title: "Core Grammar", badge: "A2", desc: "Cases • Tenses • Verbs" },
    B1: { title: "Intermediate", badge: "B1", desc: "Passive • Konjunktiv" },
    B2: { title: "Upper Academic", badge: "B2", desc: "Academic style • Syntax" }
  },
  de: {
    A1: { title: "Grundstufe", badge: "A1", desc: "Satzbau • V2-Stellung" },
    A2: { title: "Basisgrammatik", badge: "A2", desc: "Kasus • Zeitformen" },
    B1: { title: "Mittelstufe", badge: "B1", desc: "Passiv • Konjunktiv" },
    B2: { title: "Oberstufe", badge: "B2", desc: "Akademischer Stil" }
  }
};

let curDeutschLevel = 'A1';
let curDeutschTopicId = 1;
let curDeutschStage = 1;
let curPuzzleSelected = [];
let curPuzzleChecked = false;
let curGapAnswered = false;
let curTrainerState = {};
let curInlineQuizState = {};
let curWritingAwarded = false;
let curFlashIndex = 0;
let curFlashFlipped = false;
let curDialogHistory = [];
let currentDeAudioEl = null;

function escDe(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getCurrentDeutschTopic() {
  const lData = typeof DEUTSCH_LEVELS !== 'undefined' ? DEUTSCH_LEVELS[curDeutschLevel] : null;
  if (!lData || !Array.isArray(lData.topics)) return null;
  return lData.topics.find((t) => t.id === curDeutschTopicId) || lData.topics[0] || null;
}

function getSavedDeutschWords() {
  try {
    return JSON.parse(localStorage.getItem('edubot_deutsch_saved_words') || '[]');
  } catch (e) {
    return [];
  }
}

function saveDeutschWordList(list) {
  try {
    localStorage.setItem('edubot_deutsch_saved_words', JSON.stringify(list));
  } catch (e) {}
}

function getArticleClass(art) {
  const a = String(art || '').toLowerCase().trim();
  if (a.startsWith('der')) return 'de-art-der';
  if (a.startsWith('die')) return 'de-art-die';
  if (a.startsWith('das')) return 'de-art-das';
  return 'de-art-verb';
}

function colorizeGermanArticles(htmlText) {
  return escDe(htmlText).replace(
    /\b(der|die|das|den|dem|des)\s+([A-ZÄÖÜ][a-zäöüß]+)/g,
    (_, art, noun) => {
      const cls = getArticleClass(art === 'den' || art === 'dem' || art === 'des' ? 'der' : art);
      return `<span class="de-art-pill ${cls}" style="padding:1px 5px;font-size:0.78em;text-transform:none;">${art}</span><strong>${noun}</strong>`;
    }
  );
}

// ===== GERMAN AUDIO =====
function stopDeutschSpeech() {
  if (typeof window !== 'undefined' && window.stopWhiteboardSpeech) {
    try { window.stopWhiteboardSpeech(); } catch (e) {}
  }
  if (typeof stopTelcAudio === 'function') {
    try { stopTelcAudio(); } catch (e) {}
  }
  if (typeof stopTelcMic === 'function') {
    try { stopTelcMic(true); } catch (e) {}
  }
  if (currentDeAudioEl) {
    try {
      currentDeAudioEl.pause();
      currentDeAudioEl.src = '';
    } catch (e) {}
    currentDeAudioEl = null;
  }
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    try { window.speechSynthesis.cancel(); } catch (e) {}
  }
}

function speakGermanWord(word, isSlow = false) {
  if (!word) return;
  if (currentDeAudioEl) {
    try { currentDeAudioEl.pause(); } catch (e) {}
  }
  const clean = String(word).replace(/[«»"'`#*]/g, '').trim();
  if (!clean) return;
  const r = isSlow ? '-25%' : '+0%';
  const voice = /\[\[DE\]\]/i.test(clean) ? 'uz-UZ-MadinaNeural' : 'de-DE-KatjaNeural';
  fetch('/api/ai/tts?v=5', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: clean, voice, rate: r })
  })
    .then((res) => {
      if (!res.ok) throw new Error('TTS HTTP ' + res.status);
      return res.blob();
    })
    .then((blob) => {
      const objUrl = URL.createObjectURL(blob);
      const audio = new Audio(objUrl);
      currentDeAudioEl = audio;
      audio.onended = () => { try { URL.revokeObjectURL(objUrl); } catch (e) {} };
      audio.play().catch(() => {});
    })
    .catch(() => {
      if (window.speechSynthesis) {
        const utt = new SpeechSynthesisUtterance(clean.replace(/\[\[\/?DE\]\]/g, ''));
        utt.lang = 'de-DE';
        if (isSlow) utt.rate = 0.75;
        window.speechSynthesis.speak(utt);
      }
    });
}

function deLangCode() {
  const l = (typeof currentLang !== 'undefined' ? currentLang : localStorage.getItem('edubot_lang')) || 'uz';
  return ['uz', 'en', 'de'].includes(l) ? l : 'uz';
}

function deUi() {
  const l = deLangCode();
  const dict = {
    uz: {
      backCourses: '← Kurslar', backLevels: '← Darajalar', savedWords: "Saqlangan",
      result: 'Natija', hubBadge: 'CEFR A1–C1', voiceBadge: 'JONLI AI',
      savedHeader: "Saqlangan so'zlar", noSaved: "Hali saqlangan so'z yo'q.",
      liveVoiceTitle: 'Nemischa AI Suhbat', freeChat: 'Erkin suhbat',
      lessonsWord: 'dars', openTopics: 'Ochish', liveTopicBtn: 'Sprechen →',
      topicsDone: 'mavzu •', searchTopic: 'Qidirish...', donePill: '✓ Tayyor',
      openBtn: 'Ochish →'
    },
    en: {
      backCourses: '← Courses', backLevels: '← Levels', savedWords: 'Saved',
      result: 'Progress', hubBadge: 'CEFR A1–C1', voiceBadge: 'LIVE AI',
      savedHeader: 'Saved Words', noSaved: 'No saved words yet.',
      liveVoiceTitle: 'German Voice AI', freeChat: 'Free Talk',
      lessonsWord: 'lessons', openTopics: 'Open', liveTopicBtn: 'Speaking →',
      topicsDone: 'topics •', searchTopic: 'Search...', donePill: '✓ Done',
      openBtn: 'Open →'
    },
    de: {
      backCourses: '← Kurse', backLevels: '← Stufen', savedWords: 'Merkliste',
      result: 'Fortschritt', hubBadge: 'GER A1–C1', voiceBadge: 'LIVE-KI',
      savedHeader: 'Gespeicherte Wörter', noSaved: 'Noch keine Wörter gespeichert.',
      liveVoiceTitle: 'Deutsch KI-Chat', freeChat: 'Freies Gespräch',
      lessonsWord: 'Lektionen', openTopics: 'Themen öffnen',
      liveTopicBtn: 'telc Sprechen & Live-Chat →',
      topicsDone: 'Themen • Abgeschlossen:', searchTopic: 'Thema suchen...',
      donePill: '✓ Erledigt', openBtn: 'Öffnen →'
    }
  };
  return dict[l] || dict.uz;
}

// ===== 1. HUB (A1–C1 + SAQLANGAN SO'ZLAR) =====
function renderDeutschHub(container) {
  if (!container) container = document.getElementById('courseDetail');
  if (!container) return;
  stopDeutschSpeech();
  if (typeof window !== 'undefined' && window.restoreWhiteboardHome) {
    try { window.restoreWhiteboardHome(); } catch (e) {}
  }
  container.scrollTop = 0;
  if (typeof scrollToWorkspaceTop === 'function') scrollToWorkspaceTop();

  const dp = typeof getDeutschProgress === 'function' ? getDeutschProgress() : {};
  const levels = ['A1', 'A2', 'B1', 'B2', 'C1'];
  let totalDoneAll = 0;
  let totalTopicsAll = 0;
  const levelStats = {};

  levels.forEach((lvl) => {
    const lData = DEUTSCH_LEVELS[lvl] || { topics: [] };
    const topics = lData.topics || [];
    const done = topics.filter((t) => dp[`${lvl}_${t.id}`] && dp[`${lvl}_${t.id}`].passed).length;
    totalDoneAll += done;
    totalTopicsAll += topics.length;
    levelStats[lvl] = {
      done,
      total: topics.length,
      pct: topics.length ? Math.round((done / topics.length) * 100) : 0
    };
  });

  const overallPct = totalTopicsAll ? Math.round((totalDoneAll / totalTopicsAll) * 100) : 0;
  const savedWords = getSavedDeutschWords();
  const ui = deUi();
  const copyMap = DEUTSCH_LEVEL_COPY[deLangCode()] || DEUTSCH_LEVEL_COPY.uz;
  const waveSvg = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" aria-hidden="true"><path d="M4 10v4M8.5 7v10M13 4v16M17.5 7v10M21 10v4"/></svg>`;

  container.innerHTML = `
    <div class="deutsch-hub-wrap" data-hub="deutsch" style="animation:fadeIn .25s ease;">
      <div class="hub-top-bar">
        <button class="daxshat-back-btn hub-back-pill" onclick="backToCourses()">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
          <span>${ui.backCourses.replace(/^←\s*/, '')}</span>
        </button>
        <button class="deutsch-pro-tab hub-saved-btn" onclick="toggleSavedWordsModal()">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" fill-opacity="0.25" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
          <span>${ui.savedWords} (${savedWords.length})</span>
        </button>
      </div>

      <div class="deutsch-pro-hub-head hub-head-de hub-head-compact">
        <div class="hub-accent-ribbon hub-ribbon-de"></div>
        <div class="hub-head-left">
          <div class="hub-head-title-row" style="margin-bottom:0;">
            <span class="hub-lang-emblem hub-emblem-de" aria-hidden="true">
              <svg viewBox="0 0 28 28" width="22" height="22">
                <clipPath id="deFlagClip"><rect x="2" y="4" width="24" height="20" rx="5"/></clipPath>
                <g clip-path="url(#deFlagClip)">
                  <rect x="2" y="4" width="24" height="6.8" fill="#1e293b"/>
                  <rect x="2" y="10.8" width="24" height="6.6" fill="#ef4444"/>
                  <rect x="2" y="17.4" width="24" height="6.6" fill="#f59e0b"/>
                </g>
                <rect x="2" y="4" width="24" height="20" rx="5" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="1.2"/>
              </svg>
            </span>
            <h1 class="deutsch-pro-hub-title">Deutsch AI Lehrer</h1>
            <span class="deutsch-hub-pill">${ui.hubBadge}</span>
          </div>
        </div>
        <div class="deutsch-hub-progress-box hub-progress-card">
          <div class="hub-progress-top">
            <span>${ui.result}</span>
            <strong class="hub-progress-pct">${totalDoneAll} / ${totalTopicsAll} (${overallPct}%)</strong>
          </div>
          <div class="deutsch-hub-track">
            <div class="hub-progress-fill" style="width:${overallPct}%;"></div>
          </div>
        </div>
      </div>

      <div id="deutschSavedWordsBox" class="hub-saved-drawer" style="display:none;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <strong style="color:#f59e0b;">${ui.savedHeader}</strong>
          <button onclick="document.getElementById('deutschSavedWordsBox').style.display='none'" style="background:none;border:none;color:var(--de-muted);font-weight:800;cursor:pointer;">✕</button>
        </div>
        <div id="deutschSavedWordsList"></div>
      </div>

      <div class="telc-hub-hero hub-voice-banner hub-voice-compact">
        <div class="hub-voice-copy hub-voice-inline">
          <span class="deutsch-badge-blue"><span class="hub-live-dot"></span>${ui.voiceBadge}</span>
          <h2 class="hub-voice-title">${ui.liveVoiceTitle}</h2>
        </div>
        <div class="hub-voice-actions">
          <button onclick="openDeutschTelcStudio('A1','teil1')" class="telc-lvl-pill" style="--lvl-tint:#0284c7;">
            ${waveSvg}<span>A1</span>
          </button>
          <button onclick="openDeutschTelcStudio('A2','teil1')" class="telc-lvl-pill" style="--lvl-tint:#10b981;">
            ${waveSvg}<span>A2</span>
          </button>
          <button onclick="openDeutschTelcStudio('B1','teil1')" class="telc-lvl-pill" style="--lvl-tint:#8b5cf6;">
            ${waveSvg}<span>B1</span>
          </button>
          <button onclick="openDeutschTelcStudio('B2','teil1')" class="telc-lvl-pill" style="--lvl-tint:#ef4444;">
            ${waveSvg}<span>B2</span>
          </button>
          <button onclick="openDeutschTelcStudio('C1','teil1')" class="telc-lvl-pill" style="--lvl-tint:#d97706;">
            ${waveSvg}<span>C1</span>
          </button>
          <button onclick="openDeutschTelcStudio('A2','free')" class="telc-free-pill">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.7 4.3L18 9l-4.3 1.7L12 15l-1.7-4.3L6 9l4.3-1.7L12 3z"/><path d="M19 16l.8 2 .8.8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2z"/></svg>
            <span>${ui.freeChat}</span>
          </button>
        </div>
      </div>

      <div class="deutsch-pro-lvl-grid">
        ${levels.map((lvl) => {
          const lData = DEUTSCH_LEVELS[lvl];
          const stat = levelStats[lvl];
          const iconSvg = DEUTSCH_LEVEL_ICONS[lvl] || lData.icon;
          const cp = copyMap[lvl] || {};
          const badgeTxt = cp.badge || lvl;
          const titleTxt = cp.title || lData.title;
          const descTxt = cp.desc || '';
          return `
            <div class="deutsch-pro-lvl-card hub-level-card" style="--lvl-color:${lData.color}" onclick="renderDeutschTopics('${lvl}')">
              <div class="hub-card-top">
                <div class="hub-card-icon-wrap">${iconSvg}</div>
                <span class="hub-card-badge">${escDe(badgeTxt)}</span>
              </div>
              <div class="hub-card-body">
                <h3 class="hub-card-title">${escDe(titleTxt)}</h3>
                <p class="hub-card-desc hub-card-desc-short">${escDe(descTxt)}</p>
              </div>
              <div class="hub-card-foot">
                <div class="hub-card-meta">
                  <span>${stat.done} / ${stat.total} ${ui.lessonsWord}</span>
                  <strong class="hub-card-pct">${stat.pct}%</strong>
                </div>
                <div class="deutsch-hub-track hub-card-track">
                  <div class="hub-card-fill" style="width:${stat.pct}%;"></div>
                </div>
                <button class="hub-card-cta" onclick="event.stopPropagation();renderDeutschTopics('${lvl}')">
                  <span>${ui.openTopics} (${stat.total})</span>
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

function toggleSavedWordsModal() {
  const box = document.getElementById('deutschSavedWordsBox');
  const listEl = document.getElementById('deutschSavedWordsList');
  if (!box || !listEl) return;
  const open = box.style.display === 'none';
  box.style.display = open ? 'block' : 'none';
  if (!open) return;

  const list = getSavedDeutschWords();
  const ui = deUi();
  if (!list.length) {
    listEl.innerHTML = `<div style="font-size:0.84rem;color:#64748b;">${ui.noSaved}</div>`;
    return;
  }
  listEl.innerHTML = `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:8px;">
    ${list.map((item, idx) => `
      <div style="background:#fffbeb;border:1px solid #fde68a;border-radius:10px;padding:9px 11px;display:flex;justify-content:space-between;align-items:center;gap:6px;">
        <div>
          <div style="font-weight:800;font-size:0.88rem;"><span class="de-art-pill ${getArticleClass(item.article)}">${escDe(item.article || '•')}</span>${escDe(item.word)}</div>
          <div style="font-size:0.78rem;color:#475569;">${escDe(item.uz)}</div>
        </div>
        <div style="display:flex;gap:4px;">
          <button class="deutsch-tts-mini" onclick="speakGermanWord('${escDe((item.article ? item.article + ' ' : '') + item.word).replace(/'/g, "\\'")}')">🔊</button>
          <button onclick="removeSavedWord(${idx})" style="background:#fee2e2;border:none;border-radius:6px;padding:3px 6px;color:#b91c1c;cursor:pointer;font-weight:800;">✕</button>
        </div>
      </div>
    `).join('')}
  </div>`;
}

function removeSavedWord(idx) {
  const list = getSavedDeutschWords();
  list.splice(idx, 1);
  saveDeutschWordList(list);
  const box = document.getElementById('deutschSavedWordsBox');
  if (box) {
    box.style.display = 'none';
    toggleSavedWordsModal();
  }
}

// ===== 2. MAVZULAR RO'YXATI =====
function renderDeutschTopics(level) {
  curDeutschLevel = level || 'A1';
  stopDeutschSpeech();
  if (typeof window !== 'undefined' && window.restoreWhiteboardHome) {
    try { window.restoreWhiteboardHome(); } catch (e) {}
  }
  const det = document.getElementById('courseDetail');
  if (!det) return;
  det.scrollTop = 0;
  if (typeof scrollToWorkspaceTop === 'function') scrollToWorkspaceTop();

  const lData = DEUTSCH_LEVELS[curDeutschLevel];
  if (!lData) return;
  const ui = deUi();
  const dp = typeof getDeutschProgress === 'function' ? getDeutschProgress() : {};
  const topics = lData.topics || [];
  const doneCnt = topics.filter((t) => dp[`${curDeutschLevel}_${t.id}`] && dp[`${curDeutschLevel}_${t.id}`].passed).length;

  det.innerHTML = `
    <div class="hub-top-bar">
      <button class="daxshat-back-btn" onclick="renderDeutschHub(document.getElementById('courseDetail'))">${ui.backLevels}</button>
      <button onclick="openDeutschTelcStudio('${curDeutschLevel}','teil1')" class="telc-free-pill">
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2"/></svg>
        <span>${curDeutschLevel} ${ui.liveTopicBtn}</span>
      </button>
    </div>

    <div class="deutsch-pro-hub-head hub-head-de" style="padding:16px 20px;">
      <div class="hub-accent-ribbon hub-ribbon-de"></div>
      <div>
        <h2 style="margin:0 0 4px;font-size:1.2rem;font-weight:900;color:var(--de-text);">${escDe(lData.title)}</h2>
        <div style="font-size:0.82rem;color:var(--de-muted);font-weight:600;">${topics.length} ${ui.topicsDone} <strong style="color:${lData.color};">${doneCnt}</strong></div>
      </div>
      <input type="text" id="deutschTopicSearch" class="hub-topic-search" placeholder="${ui.searchTopic}"
             oninput="filterDeutschTopics(this.value)" />
    </div>

    <div id="deutschTopicListWrap" style="display:grid;grid-template-columns:1fr;gap:10px;">
      ${topics.map((t) => {
        const isDone = dp[`${curDeutschLevel}_${t.id}`] && dp[`${curDeutschLevel}_${t.id}`].passed;
        const secLabel = (t.saidovRef && t.saidovRef.section) ? t.saidovRef.section.split('.')[0] : `§${t.id}`;
        return `
          <div class="deutsch-topic-row hub-topic-row ${isDone ? 'is-done' : ''}" data-title="${escDe((t.title + ' ' + t.titleUz).toLowerCase())}"
               onclick="openDeutschTopic('${curDeutschLevel}', ${t.id}, 1)">
            <div style="display:flex;align-items:center;gap:12px;min-width:0;flex:1;">
              <span style="min-width:40px;height:36px;border-radius:10px;background:${t.color}20;border:1px solid ${t.color}38;color:${t.color};font-weight:900;font-size:0.82rem;display:inline-flex;align-items:center;justify-content:center;padding:0 6px;">${escDe(secLabel)}</span>
              <div style="min-width:0;">
                <div style="font-weight:900;font-size:0.95rem;color:var(--de-text);display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                  <span>${t.id}. ${escDe(t.title)}</span>
                  ${isDone ? `<span class="hub-done-pill">${ui.donePill}</span>` : ''}
                </div>
                <div style="font-size:0.8rem;color:var(--de-muted);margin-top:2px;">${escDe(t.titleUz)}</div>
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
              <span class="hub-xp-pill">+${t.xp} Ball</span>
              <button style="padding:7px 13px;border-radius:10px;border:none;background:linear-gradient(135deg,#0284c7,#2563eb);color:#fff;font-weight:800;font-size:0.8rem;cursor:pointer;" onclick="event.stopPropagation();openDeutschTopic('${curDeutschLevel}', ${t.id}, 1)">${ui.openBtn}</button>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function filterDeutschTopics(query) {
  const q = (query || '').toLowerCase().trim();
  document.querySelectorAll('.deutsch-topic-row').forEach((r) => {
    const text = r.getAttribute('data-title') || '';
    r.style.display = (!q || text.includes(q)) ? 'flex' : 'none';
  });
}

// ===== 3. TOZA INTERAKTIV MAVZU OYNASI (AI DOSKA BIRINCHI O'RINDA!) =====
function switchDeutschStage(stageNum) {
  curDeutschStage = stageNum;
  for (let i = 1; i <= 4; i++) {
    const btn = document.getElementById(`stageBtn_${i}`);
    const stageEl = document.getElementById(`deutschStage_${i}`);
    if (btn) btn.classList.toggle('active', i === stageNum);
    if (stageEl) stageEl.style.display = i === stageNum ? 'block' : 'none';
  }
  if (stageNum === 1) {
    setTimeout(() => { window.dispatchEvent(new Event('resize')); }, 60);
  } else {
    stopDeutschSpeech();
  }
}

function openDeutschInWhiteboard(level, topicId) {
  const host = document.getElementById('deutschWhiteboardHost');
  if (host && typeof window.mountWhiteboardInto === 'function') {
    switchDeutschStage(1);
    window.mountWhiteboardInto(host, `DEUTSCH::${level}::${topicId}`);
  } else if (typeof window.openWhiteboardWithTopic === 'function') {
    window.whiteboardOriginPage = 'courses';
    window.openWhiteboardWithTopic(`DEUTSCH::${level}::${topicId}`);
  }
}

function openDeutschTopic(level, topicId, initialStage = 1) {
  curDeutschLevel = level || 'A1';
  curDeutschTopicId = topicId || 1;
  curDeutschStage = (initialStage >= 1 && initialStage <= 4) ? initialStage : 1;
  stopDeutschSpeech();

  curPuzzleSelected = [];
  curPuzzleChecked = false;
  curGapAnswered = false;
  curTrainerState = {};
  curInlineQuizState = {};
  curWritingAwarded = false;
  curFlashIndex = 0;
  curFlashFlipped = false;

  const topic = getCurrentDeutschTopic();
  const det = document.getElementById('courseDetail');
  if (!topic || !det) return;
  det.scrollTop = 0;
  if (typeof scrollToWorkspaceTop === 'function') scrollToWorkspaceTop();

  const dp = typeof getDeutschProgress === 'function' ? getDeutschProgress() : {};
  const isDone = dp[`${curDeutschLevel}_${topic.id}`] && dp[`${curDeutschLevel}_${topic.id}`].passed;
  const b = topic.boardData || {};
  const ex = topic.exercises || {};
  const vocab = topic.vocabulary || [];
  if (typeof saveLessonVocabulary === 'function') saveLessonVocabulary('de', vocab, topic.title);
  const dialog = ex.dialog || {
    titleUz: `${topic.title} bo'yicha suhbat`,
    speakerDe: (b.ruleSections && b.ruleSections[0] && b.ruleSections[0].examples && b.ruleSections[0].examples[0])
      ? b.ruleSections[0].examples[0].de
      : 'Wie geht es dir heute?',
    speakerUz: topic.titleUz,
    taskUz: `«${topic.title}» qoidasini qo'llab nemischa javob bering.`,
    sampleDe: ''
  };
  curDialogHistory = [{ role: 'ai', text: dialog.speakerDe, uz: dialog.speakerUz }];

  const nextTopic = ((DEUTSCH_LEVELS[curDeutschLevel] || {}).topics || []).find((t) => t.id === topic.id + 1);

  det.innerHTML = `
    <!-- IXCHAM BOSH PANEL — KERAKSIZ ELEMENTLARSIZ -->
    <div class="deutsch-pro-topic-bar">
      <div style="display:flex;align-items:center;gap:10px;min-width:0;">
        <button class="daxshat-back-btn" style="padding:6px 11px;font-size:0.8rem;" onclick="renderDeutschTopics('${curDeutschLevel}')">← ${curDeutschLevel}</button>
        <div style="min-width:0;">
          <h1 style="font-size:1.02rem;font-weight:950;color:#0f172a;margin:0;">${topic.id}. ${escDe(topic.title)}</h1>
          <div style="font-size:0.75rem;color:#475569;">${escDe((topic.saidovRef && topic.saidovRef.section) || curDeutschLevel)}</div>
        </div>
      </div>

      <div class="deutsch-pro-tabs">
        <button id="stageBtn_1" class="deutsch-pro-tab ${curDeutschStage === 1 ? 'active' : ''}" onclick="switchDeutschStage(1)">🎨 AI Doska</button>
        <button id="stageBtn_2" class="deutsch-pro-tab ${curDeutschStage === 2 ? 'active' : ''}" onclick="switchDeutschStage(2)">📊 Jadval & Lug'at</button>
        <button id="stageBtn_3" class="deutsch-pro-tab ${curDeutschStage === 3 ? 'active' : ''}" onclick="switchDeutschStage(3)">✍️ Mashqlar</button>
        <button id="stageBtn_4" class="deutsch-pro-tab ${curDeutschStage === 4 ? 'active' : ''}" onclick="switchDeutschStage(4)">🗣️ Dialog</button>
      </div>
      <button class="deutsch-pro-tab" type="button" onclick="openMyVocabulary()">📚 Mening lug‘atim</button>

      <span id="deutschLessonStatusBadge" style="font-size:0.74rem;font-weight:800;padding:5px 9px;border-radius:9px;background:${isDone ? '#dcfce7' : '#fef3c7'};color:${isDone ? '#047857' : '#b45309'};">
        ${isDone ? '✓ +' + topic.xp + ' Ball' : '🏆 +' + topic.xp + ' Ball'}
      </span>
    </div>

    <!-- 1-OYNA: HAQIQIY ANIMATSIYALI AI DOSKA TO'G'RIDAN-TO'G'RI SHU YERDA -->
    <div id="deutschStage_1" style="display:${curDeutschStage === 1 ? 'block' : 'none'}">
      <div id="deutschWhiteboardHost"></div>
    </div>

    <!-- 2-OYNA: S. SAIDOV JADVALI VA FLASHCARD LUG'AT -->
    <div id="deutschStage_2" style="display:${curDeutschStage === 2 ? 'block' : 'none'}">
      <div class="deutsch-paper-ex-card">
        <h3 style="margin:0 0 4px;font-size:1rem;font-weight:900;">📊 «${escDe(topic.title)}» — S. Saidov Jadvali</h3>
        <p style="margin:0 0 10px;font-size:0.82rem;color:#475569;">${escDe(topic.titleUz)}</p>

        <div class="deutsch-light-table-wrap">
          <table class="deutsch-light-table">
            <thead>
              <tr>${(b.tableHeaders || []).map((h) => `<th>${escDe(h)}</th>`).join('')}</tr>
            </thead>
            <tbody>
              ${(b.tableRows || []).map((row) => `
                <tr>${row.map((cell, ci) => `
                  <td>${ci > 0 && /[A-Za-zÄÖÜäöüß]{3,}/.test(cell) ? colorizeGermanArticles(cell) : escDe(cell)}</td>
                `).join('')}</tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>

      ${vocab.length ? `
        <div class="deutsch-flashcard-stage">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
            <h3 style="margin:0;font-size:0.96rem;font-weight:900;">🃏 Lug'at (Aylantirish uchun bosing)</h3>
            <span id="deFlashCounter" style="font-size:0.78rem;font-weight:800;color:#0284c7;background:#e0f2fe;padding:4px 10px;border-radius:999px;">1 / ${vocab.length}</span>
          </div>

          <div class="deutsch-flashcard" id="deutschFlashcardEl" onclick="flipDeutschFlashcard()"></div>

          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-top:10px;">
            <div style="display:flex;gap:6px;">
              <button class="deutsch-pro-tab" onclick="stepDeutschFlashcard(-1)">← Oldingi</button>
              <button class="deutsch-pro-tab" onclick="stepDeutschFlashcard(1)">Keyingi →</button>
            </div>
            <div style="display:flex;gap:6px;">
              <button class="deutsch-tts-mini" onclick="speakCurrentFlash(false)">🔊 1.0x</button>
              <button class="deutsch-tts-mini slow" onclick="speakCurrentFlash(true)">🐢 0.75x</button>
              <button class="deutsch-tts-mini" onclick="checkCurrentDeutschFlashPronunciation()">🎙️ Talaffuz</button>
              <button class="deutsch-tts-mini" style="background:#fffbeb;border-color:#fcd34d;color:#b45309;" onclick="saveCurrentFlashWord()">⭐ Saqlash</button>
            </div>
          </div>
        </div>
      ` : ''}
    </div>

    <!-- 3-OYNA: S. SAIDOV MASHQLARI VA TEST -->
    <div id="deutschStage_3" style="display:${curDeutschStage === 3 ? 'block' : 'none'}">
      ${ex.trainer && ex.trainer.length ? `
        <div class="deutsch-paper-ex-card">
          <h3 style="margin:0 0 8px;font-size:0.98rem;font-weight:900;">⚡ Tezkor Trenajyor</h3>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px;">
            ${ex.trainer.map((tr, tIdx) => `
              <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:11px;padding:11px;">
                <div style="font-size:0.85rem;font-weight:800;color:#0f172a;margin-bottom:8px;">${tIdx + 1}. ${escDe(tr.prompt)}</div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                  ${tr.options.map((opt, oIdx) => `
                    <button class="deutsch-pro-opt" id="trOpt_${tIdx}_${oIdx}" style="padding:5px 10px;font-size:0.78rem;" onclick="selectTrainerOpt(${tIdx}, ${oIdx}, ${tr.ans})">${escDe(opt)}</button>
                  `).join('')}
                </div>
                <div id="trFb_${tIdx}" style="display:none;margin-top:6px;font-size:0.77rem;font-weight:700;"></div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      ${ex.puzzle ? `
        <div class="deutsch-paper-ex-card">
          <h3 style="margin:0 0 4px;font-size:0.98rem;font-weight:900;">🧩 Gap tuzish: «${escDe(ex.puzzle.uz)}»</h3>
          <div id="deutschPuzzleSlot" style="min-height:44px;background:#f0f9ff;border:1.5px dashed #38bdf8;border-radius:10px;padding:8px 10px;display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:8px 0;"></div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">
            ${ex.puzzle.words.map((w, wIdx) => `
              <button class="deutsch-pro-opt" id="puzzleWordBtn_${wIdx}" style="padding:6px 11px;" onclick="handlePuzzleWordClick('${escDe(w).replace(/'/g, "\\'")}', ${wIdx})">${escDe(w)}</button>
            `).join('')}
          </div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <button onclick="checkPuzzleAnswer()" style="padding:8px 15px;border:none;border-radius:9px;background:#059669;color:#fff;font-weight:800;font-size:0.82rem;cursor:pointer;">Tekshirish ✓</button>
            <button class="deutsch-pro-tab" onclick="resetPuzzle()">Tozalash ↺</button>
            <span id="deutschPuzzleFeedback" style="font-size:0.82rem;font-weight:800;"></span>
          </div>
        </div>
      ` : ''}

      ${ex.gapFill ? `
        <div class="deutsch-paper-ex-card">
          <h3 style="margin:0 0 8px;font-size:0.98rem;font-weight:900;">📝 Bo'sh o'rinni to'ldiring</h3>
          <div style="font-size:1rem;font-weight:900;background:#eff6ff;border:1px solid #bfdbfe;border-radius:10px;padding:11px 14px;margin-bottom:10px;color:#0f172a;">
            ${escDe(ex.gapFill.sentence).replace('______', '<span style="color:#0284c7;border-bottom:2px dashed #0284c7;padding:0 10px;">______</span>')}
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;">
            ${ex.gapFill.options.map((opt, oIdx) => `
              <button class="deutsch-pro-opt" id="gapOpt_${oIdx}" onclick="handleGapOptionClick(${oIdx}, ${ex.gapFill.correct})">${escDe(opt)}</button>
            `).join('')}
          </div>
          <div id="deutschGapFeedback" style="font-size:0.83rem;font-weight:800;margin-top:8px;"></div>
        </div>
      ` : ''}

      ${ex.writingPrompt ? `
        <div class="deutsch-paper-ex-card">
          <h3 style="margin:0 0 4px;font-size:0.98rem;font-weight:900;">✍️ Gap yozing: ${escDe(ex.writingPrompt.uz)}</h3>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin:8px 0;">
            <input id="deutschWriteInput" type="text" placeholder="Nemischa gap yozing..."
                   onkeydown="if(event.key==='Enter') checkDeutschWriting()"
                   style="flex:1;min-width:210px;padding:9px 12px;border:1.5px solid #94a3b8;border-radius:10px;font-size:0.9rem;font-weight:700;color:#0f172a;outline:none;" />
            <button onclick="checkDeutschWriting()" style="padding:9px 16px;border:none;border-radius:10px;background:#4f46e5;color:#fff;font-weight:800;font-size:0.84rem;cursor:pointer;">Tekshirish ✓</button>
            <button class="deutsch-pro-tab" onclick="showWritingSample()">Namuna</button>
          </div>
          <div id="deutschWriteFeedback" style="display:none;padding:9px 12px;border-radius:10px;font-size:0.82rem;line-height:1.45;"></div>
        </div>
      ` : ''}

      ${topic.questions && topic.questions.length ? `
        <button class="lesson-test-launch" type="button" onclick="openLessonQuizModal('deutschTopicQuizModal')">
          🎯 Mikro-testni boshlash
          <small>${topic.questions.length} ta savol • har to‘g‘ri javobga 1 Ball</small>
        </button>
        <div id="deutschTopicQuizModal" class="lesson-quiz-overlay" onclick="if(event.target===this)closeLessonQuizModal('deutschTopicQuizModal')">
          <section class="lesson-quiz-dialog" role="dialog" aria-modal="true" aria-labelledby="deutschTopicQuizTitle" onclick="event.stopPropagation()">
            <button type="button" class="lesson-quiz-close" onclick="closeLessonQuizModal('deutschTopicQuizModal')" aria-label="Testni yopish">×</button>
            <h2 id="deutschTopicQuizTitle">Mavzu bo‘yicha mikro-test</h2>
            <p class="lesson-quiz-subtitle">Har bir to‘g‘ri javob uchun 1 Ball. Kamida 60% to‘g‘ri javob bilan darsni yakunlang.</p>
        <div class="deutsch-paper-ex-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:6px;">
            <h3 style="margin:0;font-size:0.98rem;font-weight:900;">Mavzu Testi (${topic.questions.length} ta savol)</h3>
            <span id="deutschQuizScoreBadge" style="font-size:0.78rem;font-weight:800;background:#e0f2fe;color:#0369a1;padding:4px 10px;border-radius:999px;">0 / ${topic.questions.length}</span>
          </div>
          ${topic.questions.map((q, qIdx) => `
            <div style="margin-bottom:12px;padding-bottom:10px;border-bottom:1px solid #e2e8f0;">
              <div style="font-weight:800;font-size:0.88rem;margin-bottom:7px;"><span style="color:#0284c7;">${qIdx + 1}.</span> ${escDe(q.q)}</div>
              <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:6px;">
                ${(q.opts || []).map((opt, oIdx) => `
                  <div class="deutsch-pro-opt" id="inlineOpt_${qIdx}_${oIdx}" onclick="selectInlineQuizAnswer(${qIdx}, ${oIdx}, ${q.ans})">
                    <span style="width:20px;height:20px;border-radius:50%;background:#e2e8f0;color:#334155;font-size:0.72rem;display:inline-flex;align-items:center;justify-content:center;font-weight:900;">${String.fromCharCode(65 + oIdx)}</span>
                    <span>${escDe(opt)}</span>
                  </div>
                `).join('')}
              </div>
              <div id="inlineExpl_${qIdx}" style="display:none;margin-top:6px;padding:6px 10px;border-radius:8px;font-size:0.79rem;font-weight:700;"></div>
            </div>
          `).join('')}

          <div style="text-align:center;margin-top:14px;">
            <button onclick="completeDeutschLesson(${topic.id}, ${topic.xp})" style="padding:11px 22px;border:none;border-radius:12px;background:linear-gradient(135deg,#059669,#0284c7);color:#fff;font-weight:900;font-size:0.9rem;cursor:pointer;">
              Mavzuni yakunlash va +${topic.xp} Ball olish
            </button>
            <div id="deutschCompleteSuccessBanner" style="display:none;margin-top:10px;color:#047857;font-weight:800;">
              ✅ «${escDe(topic.title)}» tugatildi!
              ${nextTopic ? `<button class="deutsch-pro-tab" style="margin-left:8px;background:#0284c7;color:#fff;" onclick="goToNextDeutschTopic(${topic.id})">Keyingi: ${escDe(nextTopic.title)} →</button>` : ''}
            </div>
          </div>
        </div>
          </section>
        </div>
      ` : ''}
    </div>

    <!-- 4-OYNA: HAYOTIY DIALOG -->
    <div id="deutschStage_4" style="display:${curDeutschStage === 4 ? 'block' : 'none'}">
      <div class="deutsch-paper-ex-card">
        <div class="deutsch-ai-coach-head">
          <div class="deutsch-ai-coach-avatar" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5v3M9 5h6"/><rect x="4" y="8" width="16" height="12" rx="4"/><path d="M8 13h.01M16 13h.01M9 16c1.7 1.3 4.3 1.3 6 0"/></svg>
            <span></span>
          </div>
          <div class="deutsch-ai-coach-copy">
            <div class="deutsch-ai-coach-kicker"><span></span> JONLI AI USTOZ · ${curDeutschLevel}</div>
            <h3>Frau Katja bilan gaplashing</h3>
            <p>${escDe(dialog.taskUz || topic.titleUz)}</p>
          </div>
          <div class="deutsch-ai-coach-actions">
            <button class="deutsch-tts-mini" onclick="speakCurrentDialogLast(false)">🔊 1.0x</button>
            <button class="deutsch-tts-mini slow" onclick="speakCurrentDialogLast(true)">🐢 0.75x</button>
            <button onclick="openDeutschTelcStudio('${curDeutschLevel}','teil1')" class="deutsch-ai-coach-telc">telc Studio →</button>
          </div>
        </div>

        <div id="deutschDialogChatLog" style="max-height:310px;overflow-y:auto;padding:8px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;margin-bottom:10px;"></div>

        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <button onclick="startGermanMicForDialog()" title="Nemischa gapiring" style="padding:9px 13px;border:none;border-radius:10px;background:linear-gradient(135deg,#ef4444,#e11d48);color:#fff;cursor:pointer;font-weight:900;font-size:0.84rem;">🎙️ Gapiring</button>
          <input id="deutschDialogInput" type="text" placeholder="Nemis tilida gapiring yoki yozing..."
                 onkeydown="if(event.key==='Enter') sendDeutschDialogReply()"
                 style="flex:1;min-width:200px;padding:9px 12px;border:1.5px solid #94a3b8;border-radius:10px;font-size:0.9rem;color:#0f172a;outline:none;" />
          <button onclick="sendDeutschDialogReply()" style="padding:9px 16px;border:none;border-radius:10px;background:#0284c7;color:#fff;font-weight:800;cursor:pointer;">Yuborish →</button>
          ${dialog.sampleDe ? `<button class="deutsch-pro-tab" onclick="fillDialogSample()">Namuna</button>` : ''}
        </div>
      </div>
    </div>
  `;

  setTimeout(() => {
    renderPuzzleSlot();
    renderDeutschFlashcard();
    renderDeutschDialogLog();
    if (curDeutschStage === 1) {
      const host = document.getElementById('deutschWhiteboardHost');
      if (host && typeof window.mountWhiteboardInto === 'function') {
        window.mountWhiteboardInto(host, `DEUTSCH::${curDeutschLevel}::${topic.id}`);
      }
    }
  }, 20);
}

// ===== 4. FLASHCARD, TRENAJYOR, PUZZLE, DIALOG VA TEST FUNKSIYALARI =====
function renderDeutschFlashcard() {
  const topic = getCurrentDeutschTopic();
  const card = document.getElementById('deutschFlashcardEl');
  const cnt = document.getElementById('deFlashCounter');
  if (!topic || !card || !topic.vocabulary || !topic.vocabulary.length) return;
  const v = topic.vocabulary[curFlashIndex] || topic.vocabulary[0];
  if (cnt) cnt.textContent = `${curFlashIndex + 1} / ${topic.vocabulary.length}`;

  card.classList.toggle('flipped', curFlashFlipped);
  if (!curFlashFlipped) {
    card.innerHTML = `
      <span class="de-art-pill ${getArticleClass(v.article)}">${escDe(v.article || "fe'l/so'z")}</span>
      <div style="font-size:1.45rem;font-weight:950;color:#0f172a;">${escDe(v.word)}</div>
      <div style="font-size:0.78rem;color:#64748b;">Ko'pligi/shakli: ${escDe(v.plural || '—')}</div>
      <div style="font-size:0.74rem;color:#0284c7;font-weight:700;margin-top:4px;">👆 Tarjima uchun bosing</div>
    `;
  } else {
    card.innerHTML = `
      <div style="font-size:1.25rem;font-weight:950;color:#047857;">${escDe(v.uz)}</div>
      <div style="font-size:0.86rem;color:#1e293b;font-weight:700;margin-top:4px;">«${escDe(v.example || '')}»</div>
      <div style="font-size:0.74rem;color:#475569;">(${escDe((v.article ? v.article + ' ' : '') + v.word)})</div>
    `;
  }
}

function flipDeutschFlashcard() {
  curFlashFlipped = !curFlashFlipped;
  renderDeutschFlashcard();
}

function stepDeutschFlashcard(delta) {
  const topic = getCurrentDeutschTopic();
  if (!topic || !topic.vocabulary || !topic.vocabulary.length) return;
  const n = topic.vocabulary.length;
  curFlashIndex = (curFlashIndex + delta + n) % n;
  curFlashFlipped = false;
  renderDeutschFlashcard();
}

function speakCurrentFlash(isSlow) {
  const topic = getCurrentDeutschTopic();
  if (!topic || !topic.vocabulary) return;
  const v = topic.vocabulary[curFlashIndex];
  if (v) speakGermanWord((v.article ? v.article + ' ' : '') + v.word, isSlow);
}

function checkCurrentDeutschFlashPronunciation() {
  const topic = getCurrentDeutschTopic();
  const word = topic?.vocabulary?.[curFlashIndex];
  if (word && typeof checkLessonWordPronunciation === 'function') {
    checkLessonWordPronunciation('de', word.word, word.article || '');
  }
}

function saveCurrentFlashWord() {
  const topic = getCurrentDeutschTopic();
  if (!topic || !topic.vocabulary) return;
  const v = topic.vocabulary[curFlashIndex];
  if (!v) return;
  const list = getSavedDeutschWords();
  if (!list.some((x) => x.word === v.word)) {
    list.push({ word: v.word, article: v.article || '', uz: v.uz });
    saveDeutschWordList(list);
  }
  const cnt = document.getElementById('deFlashCounter');
  if (cnt) cnt.textContent = `⭐ Saqlandi! (${curFlashIndex + 1} / ${topic.vocabulary.length})`;
}

function selectTrainerOpt(tIdx, oIdx, ansIdx) {
  if (curTrainerState[tIdx] !== undefined) return;
  curTrainerState[tIdx] = oIdx;
  const topic = getCurrentDeutschTopic();
  const tr = topic && topic.exercises && topic.exercises.trainer && topic.exercises.trainer[tIdx];
  const chosen = document.getElementById(`trOpt_${tIdx}_${oIdx}`);
  const right = document.getElementById(`trOpt_${tIdx}_${ansIdx}`);
  const fb = document.getElementById(`trFb_${tIdx}`);
  const isOk = oIdx === ansIdx;
  if (chosen) chosen.classList.add(isOk ? 'correct' : 'wrong');
  if (!isOk && right) right.classList.add('correct');
  if (fb) {
    fb.style.display = 'block';
    fb.style.color = isOk ? '#047857' : '#b91c1c';
    fb.textContent = `${isOk ? "✅ To'g'ri!" : "❌ Noto'g'ri."} ${(tr && tr.explain) || ''}`;
  }
  if (isOk && typeof recordServerXP === 'function') recordServerXP(1, 'exercise', 'Deutsch: mashq');
}

function handlePuzzleWordClick(word, wIdx) {
  if (curPuzzleChecked) return;
  const btn = document.getElementById(`puzzleWordBtn_${wIdx}`);
  if (btn && btn.disabled) return;
  curPuzzleSelected.push({ word, wIdx });
  if (btn) {
    btn.disabled = true;
    btn.style.opacity = '0.4';
  }
  renderPuzzleSlot();
}

function removePuzzleWord(idx) {
  if (curPuzzleChecked) return;
  const removed = curPuzzleSelected.splice(idx, 1)[0];
  if (removed) {
    const btn = document.getElementById(`puzzleWordBtn_${removed.wIdx}`);
    if (btn) {
      btn.disabled = false;
      btn.style.opacity = '1';
    }
  }
  renderPuzzleSlot();
}

function renderPuzzleSlot() {
  const slot = document.getElementById('deutschPuzzleSlot');
  if (!slot) return;
  if (!curPuzzleSelected.length) {
    slot.innerHTML = `<span style="color:#64748b;font-size:0.82rem;">So'zlarni tartib bilan bosing...</span>`;
    return;
  }
  slot.innerHTML = curPuzzleSelected.map((it, i) => `
    <button onclick="removePuzzleWord(${i})" style="background:#0284c7;color:#fff;border:none;border-radius:8px;padding:5px 10px;font-weight:800;font-size:0.84rem;cursor:pointer;">
      ${escDe(it.word)} ✕
    </button>
  `).join('');
}

function checkPuzzleAnswer() {
  const topic = getCurrentDeutschTopic();
  const p = topic && topic.exercises && topic.exercises.puzzle;
  const fb = document.getElementById('deutschPuzzleFeedback');
  if (!p || !fb) return;
  const userStr = curPuzzleSelected.map((x) => x.word.replace(/[.,!?]/g, '').trim()).join(' ').toLowerCase();
  const normTarget = p.target.replace(/[.,!?]/g, '').trim().toLowerCase();
  curPuzzleChecked = true;
  if (userStr === normTarget) {
    fb.style.color = '#047857';
    fb.textContent = `🎉 To'g'ri! ${p.explanation || ''} (+1 Ball)`;
    speakGermanWord(p.target, false);
    if (typeof recordServerXP === 'function') recordServerXP(1, 'exercise', 'Deutsch gap tuzish');
  } else {
    fb.style.color = '#b91c1c';
    fb.textContent = `❌ Noto'g'ri! «${p.explanation || p.target}» — Tozalash ↺ tugmasini bosing.`;
  }
}

function resetPuzzle() {
  curPuzzleChecked = false;
  curPuzzleSelected = [];
  document.querySelectorAll('[id^="puzzleWordBtn_"]').forEach((b) => {
    b.disabled = false;
    b.style.opacity = '1';
  });
  const fb = document.getElementById('deutschPuzzleFeedback');
  if (fb) fb.textContent = '';
  renderPuzzleSlot();
}

function handleGapOptionClick(selectedIdx, correctIdx) {
  if (curGapAnswered) return;
  curGapAnswered = true;
  const topic = getCurrentDeutschTopic();
  const gf = topic && topic.exercises && topic.exercises.gapFill;
  const chosen = document.getElementById(`gapOpt_${selectedIdx}`);
  const right = document.getElementById(`gapOpt_${correctIdx}`);
  const fb = document.getElementById('deutschGapFeedback');
  const isOk = selectedIdx === correctIdx;
  if (chosen) chosen.classList.add(isOk ? 'correct' : 'wrong');
  if (!isOk && right) right.classList.add('correct');
  if (fb) {
    fb.style.color = isOk ? '#047857' : '#b91c1c';
    fb.textContent = `${isOk ? "✅ To'g'ri!" : "❌ Noto'g'ri (to'g'risi: «" + gf.options[correctIdx] + "»)."} ${gf.explanation || ''}`;
  }
  if (isOk && typeof recordServerXP === 'function') recordServerXP(1, 'exercise', 'Deutsch: bo‘sh joy');
}

function showWritingSample() {
  const topic = getCurrentDeutschTopic();
  const wp = topic && topic.exercises && topic.exercises.writingPrompt;
  const inp = document.getElementById('deutschWriteInput');
  if (wp && wp.sampleDe && inp) inp.value = wp.sampleDe;
}

async function checkDeutschWriting() {
  const topic = getCurrentDeutschTopic();
  const inp = document.getElementById('deutschWriteInput');
  const fb = document.getElementById('deutschWriteFeedback');
  if (!topic || !inp || !fb) return;
  const txt = (inp.value || '').trim();
  if (!txt) return;

  fb.style.display = 'block';
  fb.style.background = '#eff6ff';
  fb.style.color = '#1e40af';
  fb.textContent = '⏳ Tekshirilmoqda...';

  const wp = (topic.exercises && topic.exercises.writingPrompt) || {};
  try {
    const res = await fetch('/api/ai/deutsch-sprechen', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        level: curDeutschLevel,
        mode: 'writing_check',
        partName: topic.title,
        scenario: {
          title: `${topic.title} (${topic.titleUz})`,
          situationDe: wp.uz || topic.titleUz,
          points: [topic.title]
        },
        userMessage: txt
      })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Server xatosi');
    const c = data.correction || {};
    const bad = Boolean(c.hasError);
    fb.style.background = bad ? '#fef2f2' : '#ecfdf5';
    fb.style.color = bad ? '#b91c1c' : '#047857';
    const htmlParts = [];
    if (bad && c.correctedDe) {
      htmlParts.push(`<strong>🛠️ To'g'ri shakli:</strong> «${escDe(c.correctedDe)}» <button class="deutsch-tts-mini" onclick="speakGermanWord('${escDe(c.correctedDe).replace(/'/g, "\\'")}', false)">🔊</button>`);
    } else {
      htmlParts.push(`<strong>✅ Ajoyib!</strong> <button class="deutsch-tts-mini" onclick="speakGermanWord('${escDe(txt).replace(/'/g, "\\'")}', false)">🔊</button>`);
      if (!curWritingAwarded && typeof recordServerXP === 'function') {
        curWritingAwarded = true;
        recordServerXP(1, 'exercise', 'Deutsch: yozma mashq');
      }
    }
    if (c.explanationUz) htmlParts.push(`<div>${escDe(c.explanationUz)}</div>`);
    if (c.ruleTipUz) htmlParts.push(`<div style="opacity:0.85;">💡 ${escDe(c.ruleTipUz)}</div>`);
    fb.innerHTML = htmlParts.join('');
  } catch (e) {
    fb.style.background = '#fef2f2';
    fb.style.color = '#b91c1c';
    fb.textContent = "Server bilan bog'lanib bo'lmadi.";
  }
}

function selectInlineQuizAnswer(qIdx, selectedOpt, correctAns) {
  if (curInlineQuizState[qIdx] !== undefined) return;
  curInlineQuizState[qIdx] = selectedOpt;
  const topic = getCurrentDeutschTopic();
  const qObj = (topic && topic.questions || [])[qIdx];
  const chosen = document.getElementById(`inlineOpt_${qIdx}_${selectedOpt}`);
  const right = document.getElementById(`inlineOpt_${qIdx}_${correctAns}`);
  const expl = document.getElementById(`inlineExpl_${qIdx}`);
  const isOk = selectedOpt === correctAns;
  if (chosen) chosen.classList.add(isOk ? 'correct' : 'wrong');
  if (!isOk && right) right.classList.add('correct');
  if (expl) {
    expl.style.display = 'block';
    expl.style.background = isOk ? '#dcfce7' : '#fee2e2';
    expl.style.color = isOk ? '#047857' : '#b91c1c';
    expl.textContent = `${isOk ? "✅ To'g'ri!" : "❌ Noto'g'ri (" + String.fromCharCode(65 + correctAns) + ")."} ${(qObj && qObj.hint) || ''}`;
  }
  const badge = document.getElementById('deutschQuizScoreBadge');
  if (badge && topic && topic.questions) {
    const okCnt = topic.questions.filter((q, i) => curInlineQuizState[i] === q.ans).length;
    badge.textContent = `${okCnt} / ${topic.questions.length}`;
  }
  if (isOk && typeof recordServerXP === 'function') recordServerXP(1, 'quiz', 'Deutsch: mikro-test');
}

function renderDeutschDialogLog() {
  const logEl = document.getElementById('deutschDialogChatLog');
  if (!logEl) return;
  logEl.innerHTML = curDialogHistory.map((m, idx) => {
    const safe = escDe(m.text).replace(/'/g, "\\'");
    if (m.role === 'error') {
      return `<div class="deutsch-dialog-bubble error" role="alert">${escDe(m.text)}</div>`;
    }
    if (m.role === 'ai') {
      return `
        <div class="deutsch-dialog-bubble ai">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:3px;">
            <strong style="color:#1d4ed8;">👩‍🏫 Frau Katja (Deutsch AI):</strong>
            <div style="display:flex;gap:4px;">
              <button class="deutsch-tts-mini" onclick="speakGermanWord('${safe}', false)">🔊 1.0x</button>
              <button class="deutsch-tts-mini slow" onclick="speakGermanWord('${safe}', true)">🐢 0.75x</button>
            </div>
          </div>
          <div style="font-weight:700;">${escDe(m.text)}</div>
          ${m.uz ? `<div style="font-size:0.77rem;color:#475569;margin-top:4px;border-top:1px dashed #cbd5e1;padding-top:3px;">🇺🇿 ${escDe(m.uz)}</div>` : ''}
        </div>
      `;
    }
    let corrHtml = '';
    if (m.correction) {
      const c = m.correction;
      if (c.hasError && c.correctedDe) {
        corrHtml = `<div class="telc-correction bad" style="margin-top:5px;"><strong>🛠️ To'g'risi: «${escDe(c.correctedDe)}»</strong><br/>${escDe(c.explanationUz || '')}</div>`;
      } else if (c.explanationUz) {
        corrHtml = `<div class="telc-correction ok" style="margin-top:5px;">✅ ${escDe(c.explanationUz)}</div>`;
      }
    }
    return `<div class="deutsch-dialog-bubble user" data-msg="${idx}"><strong>Siz:</strong> ${escDe(m.text)}${corrHtml}</div>`;
  }).join('');
  logEl.scrollTop = logEl.scrollHeight;
}

function speakCurrentDialogLast(isSlow) {
  const lastAi = [...curDialogHistory].reverse().find((m) => m.role === 'ai');
  if (lastAi) speakGermanWord(lastAi.text, isSlow);
}

function fillDialogSample() {
  const topic = getCurrentDeutschTopic();
  const s = topic && topic.exercises && topic.exercises.dialog && topic.exercises.dialog.sampleDe;
  const inp = document.getElementById('deutschDialogInput');
  if (s && inp) {
    inp.value = s;
    speakGermanWord(s, false);
  }
}

function startGermanMicForDialog() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    alert("Brauzer mikrofonni qo'llab-quvvatlamaydi.");
    return;
  }
  const recog = new SR();
  recog.lang = 'de-DE';
  recog.onresult = (e) => {
    const txt = e.results[0][0].transcript;
    const inp = document.getElementById('deutschDialogInput');
    if (inp) {
      inp.value = txt;
      sendDeutschDialogReply();
    }
  };
  recog.start();
}

async function sendDeutschDialogReply() {
  const topic = getCurrentDeutschTopic();
  const inp = document.getElementById('deutschDialogInput');
  if (!topic || !inp) return;
  const userText = (inp.value || '').trim();
  if (!userText) return;
  inp.value = '';
  const userObj = { role: 'user', text: userText, correction: null };
  curDialogHistory.push(userObj);
  renderDeutschDialogLog();

  try {
    const dialog = (topic.exercises && topic.exercises.dialog) || {};
    const rulePoints = (topic.boardData && topic.boardData.ruleSections || [])
      .slice(0, 3)
      .flatMap((section) => [
        section.title,
        section.formula,
        section.explanation,
        ...(section.examples || []).slice(0, 2).map((example) => `${example.de} — ${example.uz}`)
      ]);
    const vocabularyPoints = (topic.vocabulary || []).slice(0, 4)
      .map((word) => `${word.article || ''} ${word.word}: ${word.uz}; ${word.example || ''}`.trim());
    const grammarFocus = [
      topic.title,
      topic.titleUz,
      topic.saidovRef && topic.saidovRef.summary,
      ...rulePoints,
      ...vocabularyPoints
    ].filter(Boolean).slice(0, 14);
    const res = await fetch('/api/ai/deutsch-sprechen', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        level: curDeutschLevel,
        mode: 'topic_dialog',
        partName: `${topic.title} (S. Saidov)`,
        scenario: {
          title: topic.title,
          situationDe: dialog.taskUz || `Üben Sie das Thema «${topic.title}».`,
          points: grammarFocus
        },
        voiceName: 'Katja',
        history: curDialogHistory.slice(-8).map((m) => ({
          role: m.role === 'ai' ? 'assistant' : 'user',
          text: m.text
        })),
        userMessage: userText,
        action: 'reply'
      })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Server xatosi');
    userObj.correction = data.correction || null;
    if (!userObj.correction?.hasError && typeof recordServerXP === 'function') {
      recordServerXP(1, 'speaking', 'Deutsch: gapirish mashqi');
    }
    const deLine = data.replyDe || 'Sehr gut! Kannst du noch einen Satz sagen?';
    const uzLine = data.replyUz || '';
    curDialogHistory.push({ role: 'ai', text: deLine, uz: uzLine });
    renderDeutschDialogLog();
    speakGermanWord(deLine, false);
  } catch (e) {
    console.error('[Deutsch topic dialog]', e);
    curDialogHistory.push({
      role: 'error',
      text: "AI ustozga ulanib bo'lmadi. Internetni tekshirib, javobingizni qayta yuboring."
    });
    renderDeutschDialogLog();
  }
}

function completeDeutschLesson(topicId, xpReward) {
  const dp = typeof getDeutschProgress === 'function' ? getDeutschProgress() : {};
  const topic = getCurrentDeutschTopic();
  const questions = topic?.questions || [];
  const answered = questions.filter((_, index) => curInlineQuizState[index] !== undefined).length;
  const correct = questions.filter((question, index) => curInlineQuizState[index] === question.ans).length;
  if (questions.length && (answered !== questions.length || correct < Math.ceil(questions.length * 0.6))) {
    alert('Darsni yakunlash uchun mikro-testning barcha savollariga javob bering va kamida 60% to‘g‘ri ishlang.');
    return;
  }
  const key = `${curDeutschLevel}_${topicId}`;
  const wasDone = Boolean(dp[key]?.passed);
  if (wasDone) {
    const banner = document.getElementById('deutschCompleteSuccessBanner');
    if (banner) banner.style.display = 'block';
    return;
  }
  dp[key] = { passed: true, score: correct, total: questions.length, at: new Date().toISOString() };
  if (typeof saveDeutschProgress === 'function') saveDeutschProgress(dp);
  if (typeof recordServerXP === 'function') {
    recordServerXP(xpReward || 50, 'course', `Deutsch S. Saidov: ${curDeutschLevel} #${topicId}`);
  }
  const badge = document.getElementById('deutschLessonStatusBadge');
  if (badge) {
    badge.textContent = `✓ +${xpReward || 50} Ball`;
    badge.style.background = '#dcfce7';
    badge.style.color = '#047857';
  }
  const banner = document.getElementById('deutschCompleteSuccessBanner');
  if (banner) banner.style.display = 'block';
  if (typeof playSuccessSound === 'function') playSuccessSound();
}

function goToNextDeutschTopic(currentTopicId) {
  const lData = DEUTSCH_LEVELS[curDeutschLevel];
  if (!lData) return;
  const next = (lData.topics || []).find((t) => t.id === currentTopicId + 1);
  if (next) openDeutschTopic(curDeutschLevel, next.id, 1);
  else renderDeutschTopics(curDeutschLevel);
}
