// ==========================================================================
// DEUTSCH AI LEHRER PRO — S. SAIDOV DARSLIGI ASOSIDA (A1, A2, B1, B2)
// Bitta mavzu — qat'iy izolyatsiya, Oq Daftar Doska, Artikl ranglari, Flashcard,
// Tezkor trenajyor, Yozma AI tekshiruv, Alltagsdialog va Frau Schmidt!
// ==========================================================================

const DEUTSCH_LEVEL_ICONS = {
  A1: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>`,
  A2: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/><path d="M9 10h6"/><path d="M9 14h4"/></svg>`,
  B1: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/><path d="m9 8 2 2 4-4"/></svg>`,
  B2: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12l4 6-10 12L2 9l4-6z"/><path d="M11 3 8 9l4 12 4-12-3-6"/><path d="M2 9h20"/></svg>`
};

let curDeutschLevel = 'A1';
let curDeutschTopicId = 1;
let curDeutschStage = 1;
let curPuzzleSelected = [];
let curPuzzleChecked = false;
let curGapAnswered = false;
let curTrainerState = {};
let curInlineQuizState = {};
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

// ===== GERMAN + UZBEK VOICE ENGINE =====
function stopDeutschSpeech() {
  if (typeof DeutschAudioTutor !== 'undefined' && DeutschAudioTutor.stop) {
    DeutschAudioTutor.stop();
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

function speakTtsClip(text, voice, rate, onEnd) {
  if (!text) return;
  if (currentDeAudioEl) {
    try { currentDeAudioEl.pause(); } catch (e) {}
  }
  const clean = String(text).replace(/[«»"'`#*]/g, '').trim();
  if (!clean) return;
  const r = rate || '+0%';
  const url = `/api/ai/tts?text=${encodeURIComponent(clean)}&voice=${encodeURIComponent(voice)}&rate=${encodeURIComponent(r)}`;
  const audio = new Audio(url);
  currentDeAudioEl = audio;
  if (onEnd) {
    audio.onended = () => onEnd();
    audio.onerror = () => onEnd();
  }
  audio.play().catch(() => {
    if (window.speechSynthesis) {
      const utt = new SpeechSynthesisUtterance(clean);
      utt.lang = voice.startsWith('de-') ? 'de-DE' : 'uz-UZ';
      if (r === '-25%') utt.rate = 0.75;
      if (onEnd) utt.onend = onEnd;
      window.speechSynthesis.speak(utt);
    } else if (onEnd) {
      onEnd();
    }
  });
}

function speakGermanWord(word, isSlow = false) {
  if (!word) return;
  const rate = isSlow ? '-25%' : '+0%';
  speakTtsClip(word, 'de-DE-KatjaNeural', rate);
}

const DeutschAudioTutor = {
  topicKey: '',
  segments: [],
  idx: 0,
  isPlaying: false,
  rate: '+0%',

  buildSegments(topic) {
    if (!topic) return [];
    const b = topic.boardData || {};
    const segs = [];
    if (topic.saidovRef && topic.saidovRef.summary) {
      segs.push({
        lang: 'uz',
        cardIdx: -1,
        text: `${topic.title} mavzusi. ${topic.saidovRef.summary}`,
        label: `📖 ${topic.title} — Asosiy qoida`
      });
    }
    (b.ruleSections || []).forEach((r, i) => {
      segs.push({
        lang: 'uz',
        cardIdx: i,
        text: `${r.title}. ${r.explanation || ''}`,
        label: `📘 ${r.title}`
      });
      if (r.examples && r.examples[0]) {
        segs.push({
          lang: 'de',
          cardIdx: i,
          text: r.examples[0].de,
          label: `🇩🇪 Misol: ${r.examples[0].de} (${r.examples[0].uz})`
        });
      }
    });
    return segs;
  },

  setRate(isSlow) {
    this.rate = isSlow ? '-25%' : '+0%';
    const btn1 = document.getElementById('deTutorRate1');
    const btnSlow = document.getElementById('deTutorRateSlow');
    if (btn1) btn1.style.fontWeight = isSlow ? '600' : '900';
    if (btnSlow) btnSlow.style.fontWeight = isSlow ? '900' : '600';
  },

  togglePlay(level, topicId) {
    if (this.isPlaying) {
      this.stop();
      return;
    }
    const topic = getCurrentDeutschTopic();
    if (!topic) return;
    const key = `${curDeutschLevel}_${topic.id}`;
    if (this.topicKey !== key || !this.segments.length) {
      this.topicKey = key;
      this.segments = this.buildSegments(topic);
      this.idx = 0;
    }
    this.isPlaying = true;
    this.updateBtn();
    this.playCurrent();
  },

  playCurrent() {
    if (!this.isPlaying) return;
    if (this.idx >= this.segments.length) {
      this.idx = 0;
      this.stop();
      return;
    }
    const seg = this.segments[this.idx];
    document.querySelectorAll('.deutsch-rule-paper-card').forEach((el, i) => {
      el.classList.toggle('speaking-now', i === seg.cardIdx);
    });
    const subEl = document.getElementById('deAudioSubText');
    if (subEl) subEl.textContent = seg.label;

    const voice = seg.lang === 'de' ? 'de-DE-KatjaNeural' : 'uz-UZ-MadinaNeural';
    const rate = seg.lang === 'de' ? this.rate : '-10%';
    const myIdx = this.idx;
    speakTtsClip(seg.text, voice, rate, () => {
      if (this.isPlaying && this.idx === myIdx) {
        this.idx += 1;
        setTimeout(() => this.playCurrent(), 450);
      }
    });
  },

  stop() {
    this.isPlaying = false;
    document.querySelectorAll('.deutsch-rule-paper-card').forEach((el) => el.classList.remove('speaking-now'));
    this.updateBtn();
  },

  updateBtn() {
    const btn = document.getElementById('deTutorPlayBtn');
    if (btn) btn.innerHTML = this.isPlaying ? '⏸ To\'xtatish' : '▶ AI Ustoz tushuntirsin';
  }
};

function playDeutschSpeech() {
  DeutschAudioTutor.togglePlay();
}

// ===== 1. HUB VIEW (A1–B2 + SAQLANGAN QIYIN SO'ZLAR) =====
function renderDeutschHub(container) {
  if (!container) container = document.getElementById('courseDetail');
  if (!container) return;
  stopDeutschSpeech();
  container.scrollTop = 0;

  const dp = typeof getDeutschProgress === 'function' ? getDeutschProgress() : {};
  const levels = ['A1', 'A2', 'B1', 'B2'];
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

  container.innerHTML = `
    <div style="margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
      <button class="daxshat-back-btn" onclick="backToCourses()">← Barcha Kurslar</button>
      <div style="display:flex;gap:8px;align-items:center;">
        <button class="deutsch-back-board-btn deutsch-pro-tab" onclick="toggleSavedWordsModal()" style="background:#fffbeb;border-color:#fcd34d;color:#b45309;">
          ⭐ Qiyin so'zlar (${savedWords.length})
        </button>
      </div>
    </div>

    <div class="deutsch-pro-hub-head">
      <div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
          <h1 class="deutsch-pro-hub-title">Deutsch AI Lehrer</h1>
          <span class="deutsch-pro-badge" style="background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;">
            📚 S. Saidov darsligi asosida • ${totalTopicsAll} ta dars
          </span>
        </div>
        <div class="deutsch-pro-hub-sub">
          «Deutsche Grammatik in Übungen» kitobidagi har bir mavzu — sodda o'zbekcha tushuntirish, artikl ranglari, mashqlar va hayotiy dialog bilan.
        </div>
      </div>

      <div style="min-width:210px;">
        <div style="display:flex;justify-content:space-between;font-size:0.8rem;font-weight:800;margin-bottom:4px;">
          <span>Umumiy natija</span>
          <span style="color:#0284c7;">${totalDoneAll} / ${totalTopicsAll} (${overallPct}%)</span>
        </div>
        <div style="height:8px;background:#e2e8f0;border-radius:999px;overflow:hidden;">
          <div style="width:${overallPct}%;height:100%;background:linear-gradient(90deg,#0284c7,#10b981);"></div>
        </div>
      </div>
    </div>

    <div id="deutschSavedWordsBox" style="display:none;background:#ffffff;border:1.5px solid #fcd34d;border-radius:14px;padding:14px 16px;margin-bottom:16px;color:#0f172a;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong style="color:#b45309;">⭐ Takrorlash uchun saqlangan so'zlar</strong>
        <button onclick="document.getElementById('deutschSavedWordsBox').style.display='none'" style="background:none;border:none;font-weight:800;cursor:pointer;">✕</button>
      </div>
      <div id="deutschSavedWordsList"></div>
    </div>

    <div class="deutsch-pro-lvl-grid">
      ${levels.map((lvl) => {
        const lData = DEUTSCH_LEVELS[lvl];
        const stat = levelStats[lvl];
        const iconSvg = DEUTSCH_LEVEL_ICONS[lvl] || lData.icon;
        return `
          <div class="deutsch-pro-lvl-card" style="--lvl-color:${lData.color}" onclick="renderDeutschTopics('${lvl}')">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <div style="width:42px;height:42px;border-radius:12px;background:${lData.color}18;color:${lData.color};display:flex;align-items:center;justify-content:center;border:1px solid ${lData.color}40;">
                ${iconSvg}
              </div>
              <span class="deutsch-pro-badge" style="background:${lData.color}15;color:${lData.color};border:1px solid ${lData.color}40;">
                ${escDe(lData.badge)}
              </span>
            </div>
            <div>
              <h3 style="margin:0 0 6px;font-size:1.05rem;font-weight:900;color:#0f172a;">${escDe(lData.title)}</h3>
              <p style="margin:0;font-size:0.82rem;color:#475569;line-height:1.45;">${escDe(lData.desc)}</p>
            </div>
            <div>
              <div style="display:flex;justify-content:space-between;font-size:0.78rem;font-weight:700;margin-bottom:5px;color:#334155;">
                <span>${stat.done} / ${stat.total} dars</span>
                <span style="color:${lData.color};font-weight:900;">${stat.pct}%</span>
              </div>
              <div style="height:6px;background:#e2e8f0;border-radius:999px;overflow:hidden;margin-bottom:10px;">
                <div style="width:${stat.pct}%;height:100%;background:${lData.color};"></div>
              </div>
              <button style="width:100%;padding:9px;border:none;border-radius:10px;background:${lData.color};color:#fff;font-weight:800;font-size:0.84rem;cursor:pointer;" onclick="event.stopPropagation();renderDeutschTopics('${lvl}')">
                Mavzularni ochish (${stat.total} ta) →
              </button>
            </div>
          </div>
        `;
      }).join('')}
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
  if (!list.length) {
    listEl.innerHTML = `<div style="font-size:0.84rem;color:#64748b;">Hali qiyin so'z saqlanmagan. Har bir darsning «2. Jadval & Flashcard» bo'limida ⭐ tugmasini bosing.</div>`;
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
  const det = document.getElementById('courseDetail');
  if (!det) return;
  det.scrollTop = 0;

  const lData = DEUTSCH_LEVELS[curDeutschLevel];
  if (!lData) return;
  const dp = typeof getDeutschProgress === 'function' ? getDeutschProgress() : {};
  const topics = lData.topics || [];
  const doneCnt = topics.filter((t) => dp[`${curDeutschLevel}_${t.id}`] && dp[`${curDeutschLevel}_${t.id}`].passed).length;

  det.innerHTML = `
    <div style="margin-bottom:14px;">
      <button class="daxshat-back-btn" onclick="renderDeutschHub(document.getElementById('courseDetail'))">← Darajalar ro'yxati</button>
    </div>

    <div class="deutsch-pro-hub-head" style="padding:14px 18px;">
      <div>
        <h2 style="margin:0 0 3px;font-size:1.2rem;font-weight:900;color:#0f172a;">${escDe(lData.title)}</h2>
        <div style="font-size:0.82rem;color:#475569;font-weight:600;">${topics.length} ta mavzu (S. Saidov darsligi) • O'zlashtirildi: <strong style="color:${lData.color};">${doneCnt} ta</strong></div>
      </div>
      <input type="text" id="deutschTopicSearch" placeholder="Mavzuni qidirish (masalan: Passiv, Präteritum, Dativ)..."
             oninput="filterDeutschTopics(this.value)"
             style="min-width:240px;flex:1;max-width:340px;padding:9px 13px;border:1.5px solid #cbd5e1;border-radius:10px;background:#f8fafc;color:#0f172a;font-size:0.84rem;outline:none;" />
    </div>

    <div id="deutschTopicListWrap" style="display:grid;grid-template-columns:1fr;gap:9px;">
      ${topics.map((t) => {
        const isDone = dp[`${curDeutschLevel}_${t.id}`] && dp[`${curDeutschLevel}_${t.id}`].passed;
        const secLabel = (t.saidovRef && t.saidovRef.section) ? t.saidovRef.section.split('.')[0] : `§${t.id}`;
        return `
          <div class="deutsch-topic-row" data-title="${escDe((t.title + ' ' + t.titleUz).toLowerCase())}"
               onclick="openDeutschTopic('${curDeutschLevel}', ${t.id}, 1)"
               style="background:#ffffff;border:1.5px solid ${isDone ? '#10b981' : '#cbd5e1'};border-radius:13px;padding:12px 16px;display:flex;justify-content:space-between;align-items:center;gap:12px;cursor:pointer;color:#0f172a;box-shadow:0 3px 10px rgba(15,23,42,0.04);">
            <div style="display:flex;align-items:center;gap:12px;min-width:0;flex:1;">
              <span style="min-width:38px;height:34px;border-radius:9px;background:${t.color}18;color:${t.color};font-weight:900;font-size:0.82rem;display:inline-flex;align-items:center;justify-content:center;padding:0 6px;">${escDe(secLabel)}</span>
              <div style="min-width:0;">
                <div style="font-weight:900;font-size:0.94rem;color:#0f172a;display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                  <span>${t.id}. ${escDe(t.title)}</span>
                  ${isDone ? '<span style="font-size:0.7rem;background:#dcfce7;color:#047857;padding:2px 7px;border-radius:999px;font-weight:800;">✓ Tugallangan</span>' : ''}
                </div>
                <div style="font-size:0.8rem;color:#475569;margin-top:2px;">${escDe(t.titleUz)}</div>
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
              <span style="font-size:0.74rem;font-weight:800;color:#b45309;background:#fef3c7;border:1px solid #fcd34d;padding:3px 8px;border-radius:8px;">+${t.xp} XP</span>
              <button style="padding:7px 12px;border-radius:9px;border:none;background:#0284c7;color:#fff;font-weight:800;font-size:0.8rem;cursor:pointer;" onclick="event.stopPropagation();openDeutschTopic('${curDeutschLevel}', ${t.id}, 1)">Ochish →</button>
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

// ===== 3. MAVZUNI OCHISH: TOZA SPLIT-WORKSPACE =====
function switchDeutschStage(stageNum) {
  curDeutschStage = stageNum;
  for (let i = 1; i <= 4; i++) {
    const btn = document.getElementById(`stageBtn_${i}`);
    const stageEl = document.getElementById(`deutschStage_${i}`);
    if (btn) btn.classList.toggle('active', i === stageNum);
    if (stageEl) stageEl.style.display = i === stageNum ? 'block' : 'none';
  }
}

function openDeutschInWhiteboard(level, topicId) {
  window.whiteboardOriginPage = 'courses';
  if (typeof window.openWhiteboardWithTopic === 'function') {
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
  curFlashIndex = 0;
  curFlashFlipped = false;

  const topic = getCurrentDeutschTopic();
  const det = document.getElementById('courseDetail');
  if (!topic || !det) return;
  det.scrollTop = 0;

  const dp = typeof getDeutschProgress === 'function' ? getDeutschProgress() : {};
  const isDone = dp[`${curDeutschLevel}_${topic.id}`] && dp[`${curDeutschLevel}_${topic.id}`].passed;
  const b = topic.boardData || {};
  const ex = topic.exercises || {};
  const vocab = topic.vocabulary || [];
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
    <!-- TOP NAV & TABS -->
    <div class="deutsch-pro-topic-bar">
      <div style="display:flex;align-items:center;gap:10px;min-width:0;">
        <button class="daxshat-back-btn" style="padding:6px 11px;font-size:0.8rem;" onclick="renderDeutschTopics('${curDeutschLevel}')">← ${curDeutschLevel}</button>
        <div style="min-width:0;">
          <div style="font-size:0.72rem;font-weight:800;color:#0284c7;">
            ${curDeutschLevel} • ${escDe((topic.saidovRef && topic.saidovRef.section) || `${topic.id}-mavzu`)}
          </div>
          <h1 style="font-size:1.05rem;font-weight:950;color:#0f172a;margin:0;">${topic.id}. ${escDe(topic.title)}</h1>
          <div style="font-size:0.76rem;color:#475569;">${escDe(topic.titleUz)}</div>
        </div>
      </div>

      <div class="deutsch-pro-tabs">
        <button id="stageBtn_1" class="deutsch-pro-tab ${curDeutschStage === 1 ? 'active' : ''}" onclick="switchDeutschStage(1)">📖 1. S. Saidov Qoidasi</button>
        <button id="stageBtn_2" class="deutsch-pro-tab ${curDeutschStage === 2 ? 'active' : ''}" onclick="switchDeutschStage(2)">📊 2. Jadval & Lug'at</button>
        <button id="stageBtn_3" class="deutsch-pro-tab ${curDeutschStage === 3 ? 'active' : ''}" onclick="switchDeutschStage(3)">✍️ 3. Mashqlar</button>
        <button id="stageBtn_4" class="deutsch-pro-tab ${curDeutschStage === 4 ? 'active' : ''}" onclick="switchDeutschStage(4)">🗣️ 4. Dialog</button>
      </div>

      <div style="display:flex;align-items:center;gap:6px;">
        <button onclick="openDeutschInWhiteboard('${curDeutschLevel}', ${topic.id})" style="background:#eff6ff;border:1.5px solid #93c5fd;color:#1d4ed8;border-radius:9px;padding:6px 10px;font-size:0.76rem;font-weight:800;cursor:pointer;">
          🎨 AI Doska
        </button>
        <span id="deutschLessonStatusBadge" style="font-size:0.74rem;font-weight:800;padding:5px 9px;border-radius:9px;background:${isDone ? '#dcfce7' : '#fef3c7'};color:${isDone ? '#047857' : '#b45309'};">
          ${isDone ? '✓ +'+topic.xp+' XP' : '🏆 +'+topic.xp+' XP'}
        </span>
      </div>
    </div>

    <!-- SPLIT WORKSPACE: LEFT CONTENT + RIGHT PERSISTENT AI LEHRER -->
    <div class="deutsch-workspace">
      <div>
        <!-- STAGE 1: OQ DAFTAR DOSKADAGI S. SAIDOV QOIDALARI -->
        <div id="deutschStage_1" style="display:${curDeutschStage === 1 ? 'block' : 'none'}">
          <div class="deutsch-saidov-board">
            <div class="deutsch-saidov-ref-banner">
              <strong style="color:#1d4ed8;display:block;margin-bottom:2px;">📚 S. Saidov («Deutsche Grammatik in Übungen») — ${escDe((topic.saidovRef && topic.saidovRef.section) || topic.title)}:</strong>
              ${escDe((topic.saidovRef && topic.saidovRef.summary) || topic.titleUz)}
            </div>

            <div class="deutsch-audio-bar">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <button id="deTutorPlayBtn" onclick="DeutschAudioTutor.togglePlay()" style="background:linear-gradient(135deg,#0284c7,#059669);border:none;border-radius:9px;padding:7px 13px;color:#fff;font-weight:800;font-size:0.8rem;cursor:pointer;">
                  ▶ AI Ustoz tushuntirsin
                </button>
                <button id="deTutorRate1" class="deutsch-tts-mini" style="font-weight:900;" onclick="DeutschAudioTutor.setRate(false)">1.0x</button>
                <button id="deTutorRateSlow" class="deutsch-tts-mini slow" onclick="DeutschAudioTutor.setRate(true)">🐢 0.75x Sekin</button>
              </div>
              <div id="deAudioSubText" style="font-size:0.76rem;color:#475569;font-weight:600;flex:1;min-width:160px;">
                Faqat «${escDe(topic.title)}» bo'yicha sodda tushuntirish
              </div>
            </div>

            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;font-size:0.74rem;font-weight:700;">
              <span>Artikl ranglari:</span>
              <span class="de-art-pill de-art-der">der (Erkak)</span>
              <span class="de-art-pill de-art-die">die (Ayol)</span>
              <span class="de-art-pill de-art-das">das (O'rta)</span>
            </div>

            ${(b.ruleSections || []).map((r, i) => `
              <div class="deutsch-rule-paper-card" style="border-left-color:${i % 2 === 0 ? '#0284c7' : '#10b981'};">
                <h3 style="margin:0 0 6px;font-size:0.98rem;font-weight:900;color:#0f172a;">${escDe(r.title)}</h3>
                ${r.formula ? `<div class="deutsch-paper-formula">🔑 Formula: ${escDe(r.formula)}</div>` : ''}
                ${r.explanation ? `<p style="margin:0 0 8px;font-size:0.86rem;line-height:1.55;color:#1e293b;">${escDe(r.explanation).replace(/\n/g, '<br/>')}</p>` : ''}
                ${(r.examples || []).map((e) => {
                  const safeDe = escDe(e.de).replace(/'/g, "\\'");
                  return `
                    <div class="deutsch-ex-strip">
                      <div>
                        <div style="font-size:0.92rem;font-weight:800;color:#0f172a;">${colorizeGermanArticles(e.de)}</div>
                        <div style="font-size:0.79rem;color:#475569;margin-top:2px;">→ ${escDe(e.uz)}</div>
                      </div>
                      <div style="display:flex;gap:4px;flex-shrink:0;">
                        <button class="deutsch-tts-mini" onclick="speakGermanWord('${safeDe}', false)" title="Normal talaffuz">🔊</button>
                        <button class="deutsch-tts-mini slow" onclick="speakGermanWord('${safeDe}', true)" title="Sekin talaffuz">🐢</button>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            `).join('')}

            <div style="display:flex;justify-content:flex-end;margin-top:8px;">
              <button onclick="switchDeutschStage(2)" style="padding:9px 16px;border:none;border-radius:10px;background:#0284c7;color:#fff;font-weight:800;font-size:0.84rem;cursor:pointer;">
                2. Jadval va Flashcard lug'atga o'tish →
              </button>
            </div>
          </div>
        </div>

        <!-- STAGE 2: HAQIQIY MAVZU JADVALI + FLASHCARD LUG'AT -->
        <div id="deutschStage_2" style="display:${curDeutschStage === 2 ? 'block' : 'none'}">
          <div class="deutsch-paper-ex-card">
            <h3 style="margin:0 0 4px;font-size:1rem;font-weight:900;">📊 «${escDe(topic.title)}» — S. Saidov Qiyosiy Jadvali</h3>
            <p style="margin:0 0 12px;font-size:0.82rem;color:#475569;">${escDe(topic.titleUz)}</p>

            <div class="deutsch-light-table-wrap">
              <table class="deutsch-light-table">
                <thead>
                  <tr>${(b.tableHeaders || []).map((h) => `<th>${escDe(h)}</th>`).join('')}</tr>
                </thead>
                <tbody>
                  ${(b.tableRows || []).map((row) => `
                    <tr>${row.map((cell, ci) => `
                      <td>${ci > 0 && /[A-Za-zÄÖÜäöüß]{3,}/.test(cell) ? `${colorizeGermanArticles(cell)}` : escDe(cell)}</td>
                    `).join('')}</tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>

          ${vocab.length ? `
            <div class="deutsch-flashcard-stage">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
                <div>
                  <h3 style="margin:0;font-size:0.98rem;font-weight:900;">🃏 Flashcard Lug'at (Aylantirish uchun bosing!)</h3>
                  <div style="font-size:0.78rem;color:#475569;">Artikl ranglari bilan eslab qoling va ⭐ bilan saqlang</div>
                </div>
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
                  <button class="deutsch-tts-mini" style="background:#fffbeb;border-color:#fcd34d;color:#b45309;" onclick="saveCurrentFlashWord()">⭐ Qiyin so'z</button>
                </div>
              </div>

              <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px;margin-top:14px;">
                ${vocab.map((v) => {
                  const full = (v.article ? v.article + ' ' : '') + v.word;
                  const safe = escDe(full).replace(/'/g, "\\'");
                  return `
                    <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:9px 11px;">
                      <div style="display:flex;justify-content:space-between;align-items:center;">
                        <span class="de-art-pill ${getArticleClass(v.article)}">${escDe(v.article || "fe'l/so'z")}</span>
                        <button class="deutsch-tts-mini" onclick="speakGermanWord('${safe}', false)">🔊</button>
                      </div>
                      <div style="font-weight:900;font-size:0.92rem;color:#0f172a;margin-top:3px;">${escDe(v.word)}</div>
                      <div style="font-size:0.73rem;color:#64748b;">${escDe(v.plural || '—')}</div>
                      <div style="font-size:0.8rem;font-weight:800;color:#047857;margin-top:2px;">→ ${escDe(v.uz)}</div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          ` : ''}

          <div style="display:flex;justify-content:space-between;margin-top:12px;">
            <button class="deutsch-pro-tab" onclick="switchDeutschStage(1)">← 1. Qoida</button>
            <button onclick="switchDeutschStage(3)" style="padding:9px 16px;border:none;border-radius:10px;background:#059669;color:#fff;font-weight:800;font-size:0.84rem;cursor:pointer;">3. S. Saidov Mashqlariga →</button>
          </div>
        </div>

        <!-- STAGE 3: INTERAKTIV MASHQLAR + YOZMA TEKSHIRISH + TEST -->
        <div id="deutschStage_3" style="display:${curDeutschStage === 3 ? 'block' : 'none'}">
          ${ex.trainer && ex.trainer.length ? `
            <div class="deutsch-paper-ex-card">
              <h3 style="margin:0 0 4px;font-size:0.98rem;font-weight:900;">⚡ 1-Mashq: «${escDe(topic.title)}» Tezkor Trenajyor</h3>
              <p style="margin:0 0 10px;font-size:0.8rem;color:#475569;">To'g'ri artikl, kelishik yoki fe'l shaklini tez tanlang:</p>
              <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:10px;">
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
              <h3 style="margin:0 0 4px;font-size:0.98rem;font-weight:900;">🧩 2-Mashq: Satzbau — So'zlardan to'g'ri gap tuzing</h3>
              <p style="margin:0 0 8px;font-size:0.82rem;color:#475569;">Ma'nosi: <strong>«${escDe(ex.puzzle.uz)}»</strong></p>
              <div id="deutschPuzzleSlot" style="min-height:46px;background:#f0f9ff;border:1.5px dashed #38bdf8;border-radius:10px;padding:8px 10px;display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:10px;"></div>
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
              <h3 style="margin:0 0 6px;font-size:0.98rem;font-weight:900;">📝 3-Mashq: Lückentext (S. Saidov bo'sh o'rin mashqi)</h3>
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
              <h3 style="margin:0 0 4px;font-size:0.98rem;font-weight:900;">✍️ 4-Mashq: O'zingiz nemischa gap yozing (AI Tekshiruvchi)</h3>
              <p style="margin:0 0 8px;font-size:0.82rem;color:#475569;">Topshiriq: <strong>${escDe(ex.writingPrompt.uz)}</strong></p>
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
                <input id="deutschWriteInput" type="text" placeholder="Nemischa gap yozing..."
                       onkeydown="if(event.key==='Enter') checkDeutschWriting()"
                       style="flex:1;min-width:210px;padding:9px 12px;border:1.5px solid #94a3b8;border-radius:10px;font-size:0.9rem;font-weight:700;color:#0f172a;outline:none;" />
                <button onclick="checkDeutschWriting()" style="padding:9px 16px;border:none;border-radius:10px;background:#4f46e5;color:#fff;font-weight:800;font-size:0.84rem;cursor:pointer;">AI Tekshirsin ✓</button>
                <button class="deutsch-pro-tab" onclick="showWritingSample()">Namuna</button>
              </div>
              <div id="deutschWriteFeedback" style="display:none;padding:9px 12px;border-radius:10px;font-size:0.82rem;line-height:1.45;"></div>
            </div>
          ` : ''}

          ${topic.questions && topic.questions.length ? `
            <div class="deutsch-paper-ex-card">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:6px;">
                <h3 style="margin:0;font-size:0.98rem;font-weight:900;">🎯 5-Mashq: Mavzu Testi (${topic.questions.length} ta savol)</h3>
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
                  🏆 Mavzuni Yakunlash va +${topic.xp} XP Olish
                </button>
                <div id="deutschCompleteSuccessBanner" style="display:none;margin-top:10px;color:#047857;font-weight:800;">
                  ✅ «${escDe(topic.title)}» muvaffaqiyatli tugatildi!
                  ${nextTopic ? `<button class="deutsch-pro-tab" style="margin-left:8px;background:#0284c7;color:#fff;" onclick="goToNextDeutschTopic(${topic.id})">Keyingi: ${escDe(nextTopic.title)} →</button>` : ''}
                </div>
              </div>
            </div>
          ` : ''}
        </div>

        <!-- STAGE 4: HAYOTIY DIALOG (ALLTAGSDIALOG + OVOZ) -->
        <div id="deutschStage_4" style="display:${curDeutschStage === 4 ? 'block' : 'none'}">
          <div class="deutsch-paper-ex-card">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
              <div>
                <h3 style="margin:0;font-size:1rem;font-weight:900;">🗣️ Hayotiy Dialog: ${escDe(dialog.titleUz)}</h3>
                <div style="font-size:0.8rem;color:#475569;">Topshiriq: ${escDe(dialog.taskUz)}</div>
              </div>
              <button class="deutsch-tts-mini slow" onclick="speakCurrentDialogLast(true)">🐢 Oxirgi gapni sekin eshitish</button>
            </div>

            <div id="deutschDialogChatLog" style="max-height:310px;overflow-y:auto;padding:8px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;margin-bottom:10px;"></div>

            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <input id="deutschDialogInput" type="text" placeholder="Nemis tilida javob yozing..."
                     onkeydown="if(event.key==='Enter') sendDeutschDialogReply()"
                     style="flex:1;min-width:200px;padding:9px 12px;border:1.5px solid #94a3b8;border-radius:10px;font-size:0.9rem;color:#0f172a;outline:none;" />
              <button onclick="startGermanMicForDialog()" title="Nemischa gapirish" style="padding:9px 12px;border:1.5px solid #cbd5e1;border-radius:10px;background:#f8fafc;cursor:pointer;font-weight:800;">🎙️</button>
              <button onclick="sendDeutschDialogReply()" style="padding:9px 16px;border:none;border-radius:10px;background:#0284c7;color:#fff;font-weight:800;cursor:pointer;">Yuborish →</button>
              ${dialog.sampleDe ? `<button class="deutsch-pro-tab" onclick="fillDialogSample()">Namuna</button>` : ''}
            </div>
          </div>
        </div>
      </div>

      <!-- RIGHT PERSISTENT PANEL: FRAU SCHMIDT STRICTLY SCOPED TO THIS TOPIC -->
      <aside class="deutsch-side-tutor">
        <div style="display:flex;align-items:center;gap:10px;">
          <div style="width:40px;height:40px;border-radius:12px;background:#eef2ff;display:flex;align-items:center;justify-content:center;font-size:1.35rem;">👩‍🏫</div>
          <div>
            <div style="font-weight:900;font-size:0.95rem;color:#0f172a;">Frau Schmidt (AI Lehrer)</div>
            <div style="font-size:0.73rem;color:#4f46e5;font-weight:800;">Faqat: «${escDe(topic.title)}»</div>
          </div>
        </div>

        <div style="font-size:0.79rem;color:#475569;line-height:1.4;">
          Boshqa mavzularga o'tmasdan, faqat shu dars bo'yicha sodda va aniq yordam beraman:
        </div>

        <div style="display:flex;flex-direction:column;gap:5px;">
          <button class="deutsch-side-chip" onclick="quickAskLesson('Shu mavzuning eng asosiy 1 ta qoidasini juda sodda tushuntir.')">💡 Eng asosiy 1 ta qoida nima?</button>
          <button class="deutsch-side-chip" onclick="quickAskLesson('Talabalar aynan shu mavzuda qayerda eng ko\\'p xato qilishadi?')">⚠️ Ko'p qilinadigan xato qayerda?</button>
          <button class="deutsch-side-chip" onclick="quickAskLesson('S. Saidov uslubida yana 3 ta juda sodda misol keltir.')">📝 Yana 3 ta sodda misol</button>
        </div>

        <div style="display:flex;gap:6px;">
          <input id="deutschLessonAskInput" type="text" placeholder="Shu mavzudan so'rang..."
                 onkeydown="if(event.key==='Enter') submitLessonAsk()"
                 style="flex:1;min-width:0;padding:8px 10px;border:1.5px solid #cbd5e1;border-radius:9px;font-size:0.82rem;color:#0f172a;outline:none;" />
          <button onclick="submitLessonAsk()" style="padding:8px 12px;border:none;border-radius:9px;background:#4f46e5;color:#fff;font-weight:800;font-size:0.8rem;cursor:pointer;">So'rash</button>
        </div>

        <div id="deutschLessonAskReply" style="display:none;background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;padding:10px;font-size:0.81rem;line-height:1.5;color:#1e293b;max-height:260px;overflow-y:auto;"></div>
      </aside>
    </div>
  `;

  setTimeout(() => {
    renderPuzzleSlot();
    renderDeutschFlashcard();
    renderDeutschDialogLog();
  }, 20);
}

// ===== 4. INTERAKTIV FLASHCARD, TRENAJYOR, PUZZLE, DIALOG VA AI =====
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
      <div style="font-size:0.74rem;color:#0284c7;font-weight:700;margin-top:4px;">👆 Tarjimasini ko'rish uchun bosing</div>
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
  if (!v) return;
  speakGermanWord((v.article ? v.article + ' ' : '') + v.word, isSlow);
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
    slot.innerHTML = `<span style="color:#64748b;font-size:0.82rem;">Yuqoridagi so'zlarni tartib bilan bosing...</span>`;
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
    fb.textContent = `🎉 To'g'ri! ${p.explanation || ''} (+10 XP)`;
    speakGermanWord(p.target, false);
    if (typeof recordServerXP === 'function') recordServerXP(10, 'exercise', 'Deutsch Puzzle');
  } else {
    fb.style.color = '#b91c1c';
    fb.textContent = `❌ Noto'g'ri! «${p.explanation || p.target}» — Tozalash ↺ tugmasini bosib qayta tuzing.`;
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
}

function showWritingSample() {
  const topic = getCurrentDeutschTopic();
  const wp = topic && topic.exercises && topic.exercises.writingPrompt;
  const inp = document.getElementById('deutschWriteInput');
  if (wp && wp.sampleDe && inp) inp.value = wp.sampleDe;
}

async function callTopicAiHelper(systemPrompt, userPrompt) {
  const token = localStorage.getItem('edubot_token') || '';
  const res = await fetch('/api/ai/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': token ? `Bearer ${token}` : '' },
    body: JSON.stringify({ messages: [{ role: 'system', content: systemPrompt }, { role: 'user', content: userPrompt }] })
  });
  if (!res.ok) throw new Error('Server xatoligi');
  const data = await res.json();
  return data.reply || data.response || data.message || '';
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
  fb.textContent = '⏳ Frau Schmidt gapingizni tekshirmoqda...';

  const wp = (topic.exercises && topic.exercises.writingPrompt) || {};
  const sys = `Sen S. Saidov darsligi asosida o'qituvchi «Frau Schmidt»san. FAQAT «${topic.title} (${topic.titleUz})» mavzusi qoidasi bo'yicha o'quvchining yozgan nemischa gapini tekshir (boshqa mavzularga o'tma!). Topshiriq: «${wp.uz || ''}». Javobni O'ZBEK TILIDA qisqa (2-3 gap), aniq qilib ber: 1) ✅ To'g'ri yoki ❌ Xato (qaysi so'z/artikl/fe'l o'rni xatoligini ko'rsat), 2) To'g'rilangan namuna gapni yoz.`;
  try {
    const reply = await callTopicAiHelper(sys, txt);
    const bad = /xato|noto'g'ri|❌/i.test(reply) && !/✅\s*to'g'ri/i.test(reply);
    fb.style.background = bad ? '#fef2f2' : '#ecfdf5';
    fb.style.color = bad ? '#b91c1c' : '#047857';
    fb.innerHTML = escDe(reply).replace(/\n/g, '<br/>');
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
}

// ===== DIALOG SIMULYATORI =====
function renderDeutschDialogLog() {
  const logEl = document.getElementById('deutschDialogChatLog');
  if (!logEl) return;
  logEl.innerHTML = curDialogHistory.map((m, idx) => {
    const safe = escDe(m.text).replace(/'/g, "\\'");
    if (m.role === 'ai') {
      return `
        <div class="deutsch-dialog-bubble ai">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:3px;">
            <strong style="color:#1d4ed8;">👩‍🏫 Frau Schmidt:</strong>
            <div style="display:flex;gap:4px;">
              <button class="deutsch-tts-mini" onclick="speakGermanWord('${safe}', false)">🔊</button>
              <button class="deutsch-tts-mini slow" onclick="speakGermanWord('${safe}', true)">🐢</button>
            </div>
          </div>
          <div style="font-weight:700;">${escDe(m.text)}</div>
          ${m.uz ? `<div style="font-size:0.77rem;color:#475569;margin-top:4px;border-top:1px dashed #cbd5e1;padding-top:3px;">💬 ${escDe(m.uz)}</div>` : ''}
        </div>
      `;
    }
    return `<div class="deutsch-dialog-bubble user"><strong>Siz:</strong> ${escDe(m.text)}</div>`;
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
  if (s && inp) inp.value = s;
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
    if (inp) inp.value = txt;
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
  curDialogHistory.push({ role: 'user', text: userText });
  renderDeutschDialogLog();

  const sys = `Sen «Frau Schmidt» — S. Saidov darsligi asosida nemis tili dialog o'qituvchisisan. Hozirgi mavzu FAQAT: «${topic.title} (${topic.titleUz})» (boshqa grammatik mavzularga o'tma!). O'quvchi nemischa javob yozdi. Javobingni AYNAN shu JSON formatda emas, 2 aniq qismda ber:\nDE: <1 ta tabiiy nemischa davom ettiruvchi gap (shu mavzu darajasida)>\nUZ: <O'zbek tilida: o'quvchi gapidagi xato/artikl/fe'l o'rni bormi, to'g'ri bo'lsa maqtov va 1 qisqa maslahat>`;
  try {
    const reply = await callTopicAiHelper(sys, userText);
    const deM = reply.match(/DE:\s*([^\n]+)/i);
    const uzM = reply.match(/UZ:\s*([\s\S]+)/i);
    const deLine = deM ? deM[1].trim() : reply.split('\n')[0];
    const uzLine = uzM ? uzM[1].trim() : '';
    curDialogHistory.push({ role: 'ai', text: deLine, uz: uzLine });
    renderDeutschDialogLog();
    speakGermanWord(deLine, false);
  } catch (e) {
    curDialogHistory.push({ role: 'ai', text: 'Sehr gut! Kannst du noch ein Beispiel sagen?', uz: "Serverga ulanib bo'lmadi, qaytadan urinib ko'ring." });
    renderDeutschDialogLog();
  }
}

// ===== YON PANEL: FRAU SCHMIDT QAT'IY MAVZU MASLAHATCHISI =====
function submitLessonAsk() {
  const inp = document.getElementById('deutschLessonAskInput');
  if (!inp) return;
  const q = inp.value.trim();
  if (!q) return;
  inp.value = '';
  quickAskLesson(q);
}

async function quickAskLesson(question) {
  const topic = getCurrentDeutschTopic();
  const box = document.getElementById('deutschLessonAskReply');
  if (!topic || !box) return;
  box.style.display = 'block';
  box.innerHTML = `<span style="color:#0284c7;font-weight:700;">⏳ «${escDe(topic.title)}» bo'yicha javob tayyorlanmoqda...</span>`;

  const sSummary = (topic.saidovRef && topic.saidovRef.summary) || topic.titleUz;
  const sys = `Sen «Frau Schmidt» — S. Saidovning «Deutsche Grammatik in Übungen» darsligi bo'yicha nemis tili o'qituvchisisisan. QAT'IY QOIDA: FAQAT «${topic.title} (${topic.titleUz})» mavzusini tushuntir! Aslo boshqa mavzularga o'tma. S. Saidov qoidasi: «${sSummary}». O'zbek tilida juda sodda, qisqa (3-4 gap) va aniq misollar bilan tushuntir.`;
  try {
    const reply = await callTopicAiHelper(sys, question);
    box.innerHTML = `<strong style="color:#4f46e5;">👩‍🏫 Frau Schmidt:</strong><div style="margin-top:4px;">${escDe(reply).replace(/\n/g, '<br/>')}</div>`;
    speakTtsClip(reply, 'uz-UZ-MadinaNeural', '-10%');
  } catch (e) {
    box.innerHTML = `<span style="color:#b91c1c;">Javob olishda xatolik yuz berdi.</span>`;
  }
}

// ===== MAVZUNI TUGATISH VA KEYINGI MAVZU =====
function completeDeutschLesson(topicId, xpReward) {
  const dp = typeof getDeutschProgress === 'function' ? getDeutschProgress() : {};
  const key = `${curDeutschLevel}_${topicId}`;
  dp[key] = { passed: true, score: 5, total: 5, at: new Date().toISOString() };
  if (typeof saveDeutschProgress === 'function') saveDeutschProgress(dp);
  if (typeof recordServerXP === 'function') {
    recordServerXP(xpReward || 50, 'course', `Deutsch S. Saidov: ${curDeutschLevel} #${topicId}`);
  }
  const badge = document.getElementById('deutschLessonStatusBadge');
  if (badge) {
    badge.textContent = `✓ +${xpReward || 50} XP`;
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
