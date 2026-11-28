
const DEUTSCH_LEVEL_ICONS = {
  A1: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>`,
  A2: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/><path d="M9 10h6"/><path d="M9 14h4"/></svg>`,
  B1: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/><path d="m9 8 2 2 4-4"/></svg>`,
  B2: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12l4 6-10 12L2 9l4-6z"/><path d="M11 3 8 9l4 12 4-12-3-6"/><path d="M2 9h20"/></svg>`
};


// ==========================================================================
// DEUTSCH AI LEHRER — TO'LIQ NEMIS TILI AKADEMIYASI (A1, A2, B1, B2)
// 85 ta mavzu, Interaktiv Katak Doska, Ovozli AI Ustoz, Lug'at va Testlar!
// ==========================================================================

let curDeutschLevel = 'A1';
let curDeutschTopicId = 1;
let curDeutschTab = 'board';
let isDeutschSpeaking = false;
let curDeutschQuiz = null;

// 1. ASOSIY HUB (A1, A2, B1, B2 Darajalar tanlovi)
function renderDeutschHub(container) {
  if (!container) container = document.getElementById('courseDetail');
  if (!container) return;
  stopDeutschSpeech();

  // Reset scroll to top immediately
  container.scrollTop = 0;
  const mainScroll = document.querySelector('.main');
  if (mainScroll) mainScroll.scrollTop = 0;
  window.scrollTo({ top: 0, behavior: 'instant' });

  const dp = typeof getDeutschProgress === 'function' ? getDeutschProgress() : {};
  const levels = ['A1', 'A2', 'B1', 'B2'];
  const levelStats = {};
  let totalDoneAll = 0;
  let totalTopicsAll = 0;

  levels.forEach(lvl => {
    const lData = DEUTSCH_LEVELS[lvl];
    const topics = lData ? lData.topics || [] : [];
    let done = 0;
    topics.forEach(t => {
      if (dp[`${lvl}_${t.id}`] && dp[`${lvl}_${t.id}`].passed) done++;
    });
    totalDoneAll += done;
    totalTopicsAll += topics.length;
    levelStats[lvl] = {
      done,
      total: topics.length,
      pct: topics.length > 0 ? Math.round((done / topics.length) * 100) : 0
    };
  });

  const overallPct = totalTopicsAll > 0 ? Math.round((totalDoneAll / totalTopicsAll) * 100) : 0;

  container.innerHTML = `
    <!-- 1. COMPACT TOPBAR (Replaces huge bulky banner) -->
    <div class="deutsch-hub-topbar">
      <div class="deutsch-hub-topbar-left">
        <button class="daxshat-back-btn" onclick="backToCourses()" title="Kurslar ro'yxatiga qaytish">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          <span>Barcha Kurslar</span>
        </button>
        <div class="deutsch-hub-title-box">
          <h1 class="deutsch-hub-title">Deutsch AI Lehrer</h1>
          <span class="deutsch-hub-pill">
            <span class="deutsch-flag-dot"></span> 85 ta dars • A1 — B2
          </span>
        </div>
      </div>

      <div class="deutsch-hub-topbar-right">
        <div class="deutsch-hub-prog-meta">
          <span class="deutsch-hub-prog-label">Umumiy o'zlashtirish</span>
          <span class="deutsch-hub-prog-pct">${overallPct}%</span>
        </div>
        <div class="deutsch-hub-prog-sub">${totalDoneAll} / ${totalTopicsAll} dars yakunlandi</div>
        <div class="deutsch-hub-prog-bar">
          <div class="deutsch-hub-prog-fill" style="width:${overallPct}%"></div>
        </div>
      </div>
    </div>

    <!-- 2. SECTION SUBHEAD -->
    <div class="deutsch-hub-subhead">
      <div class="deutsch-hub-subhead-title">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#6366f1" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
        </svg>
        <span>O'rganish Bosqichini Tanlang:</span>
      </div>
      <span class="deutsch-hub-subhead-hint">O'zingizga mos darajani tanlab darslarni boshlang</span>
    </div>

    <!-- 3. COMPACT 4-CARDS GRID (Fits completely in 1 screen) -->
    <div class="deutsch-level-grid">
      ${levels.map(lvl => {
        const lData = DEUTSCH_LEVELS[lvl];
        const stat = levelStats[lvl];
        const iconSvg = DEUTSCH_LEVEL_ICONS[lvl] || lData.icon;
        return `
          <div class="deutsch-level-card" onclick="renderDeutschTopics('${lvl}')" style="--level-color:${lData.color}">
            <div class="deutsch-card-top">
              <div class="deutsch-card-icon-box" style="color:${lData.color};background:${lData.color}15;border-color:${lData.color}40">
                ${iconSvg}
              </div>
              <span class="deutsch-card-badge" style="color:${lData.color};background:${lData.color}15;border-color:${lData.color}35">
                ${lData.badge}
              </span>
            </div>

            <div class="deutsch-card-middle">
              <h3 class="deutsch-card-title">${lData.title}</h3>
              <p class="deutsch-card-desc">${lData.desc}</p>
            </div>

            <div class="deutsch-card-bottom">
              <div class="deutsch-card-stat-row">
                <span class="deutsch-card-stat-text">${stat.done} / ${stat.total} mavzu</span>
                <span class="deutsch-card-stat-pct" style="color:${lData.color}">${stat.pct}%</span>
              </div>
              <div class="deutsch-card-prog-track">
                <div class="deutsch-card-prog-fill" style="width:${stat.pct}%;background:${lData.color};box-shadow:0 0 10px ${lData.color}"></div>
              </div>
              <button class="deutsch-card-btn" style="--level-color:${lData.color}" onclick="event.stopPropagation();renderDeutschTopics('${lvl}')">
                <span>Mavzularni ko'rish (${stat.total} ta)</span>
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </button>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

// 2. MAVZULAR RO'YXATI (Tanlangan bosqichdagi barcha mavzular)
function renderDeutschTopics(level) {
  curDeutschLevel = level || 'A1';
  stopDeutschSpeech();
  const det = document.getElementById('courseDetail');
  if (!det) return;

  det.scrollTop = 0;
  const mainScroll = document.querySelector('.main');
  if (mainScroll) mainScroll.scrollTop = 0;
  window.scrollTo({ top: 0, behavior: 'instant' });

  const lData = DEUTSCH_LEVELS[curDeutschLevel];
  if (!lData) return;
  const dp = typeof getDeutschProgress === 'function' ? getDeutschProgress() : {};

  const topics = lData.topics || [];
  const doneCnt = topics.filter(t => dp[`${curDeutschLevel}_${t.id}`] && dp[`${curDeutschLevel}_${t.id}`].passed).length;
  const pct = topics.length > 0 ? Math.round((doneCnt / topics.length) * 100) : 0;
  const levelIconSvg = DEUTSCH_LEVEL_ICONS[curDeutschLevel] || lData.icon;

  det.innerHTML = `
    <!-- BACK BUTTON -->
    <button class="daxshat-back-btn" onclick="renderDeutschHub(document.getElementById('courseDetail'))" style="margin-bottom:16px">
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M19 12H5M12 19l-7-7 7-7"/>
      </svg>
      <span>Darajalar tanloviga qaytish</span>
    </button>

    <!-- LEVEL HEADER -->
    <div style="background:rgba(15,23,42,0.85);border:1px solid rgba(255,255,255,0.09);border-radius:20px;padding:20px 24px;margin-bottom:20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px;box-shadow:0 8px 30px rgba(0,0,0,0.3)">
      <div style="display:flex;align-items:center;gap:14px">
        <div style="width:48px;height:48px;border-radius:14px;background:${lData.color}15;display:flex;align-items:center;justify-content:center;color:${lData.color};border:1.5px solid ${lData.color}40;box-shadow:0 0 15px ${lData.color}25">
          ${levelIconSvg}
        </div>
        <div>
          <h2 style="font-size:1.35rem;font-weight:950;color:#f8fafc;margin:0 0 4px 0">${lData.title}</h2>
          <div style="color:#94a3b8;font-size:0.82rem">${topics.length} ta dars • O'zlashtirilgan: <strong style="color:${lData.color}">${doneCnt} ta (${pct}%)</strong></div>
        </div>
      </div>

      <div style="min-width:240px;flex:1;max-width:320px;position:relative">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#64748b" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="position:absolute;left:12px;top:50%;transform:translateY(-50%);pointer-events:none">
          <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <input type="text" id="deutschTopicSearch" placeholder="Mavzuni qidirish (masalan: Dativ, fe'llar)..." 
               oninput="filterDeutschTopics(this.value)"
               style="width:100%;padding:10px 14px 10px 38px;background:rgba(0,0,0,0.45);border:1px solid rgba(255,255,255,0.12);border-radius:12px;color:#fff;font-size:0.84rem;outline:none" />
      </div>
    </div>

    <!-- TOPIC LIST -->
    <div id="deutschTopicListWrap" style="display:grid;grid-template-columns:1fr;gap:10px">
      ${topics.map((t, i) => {
        const isDone = dp[`${curDeutschLevel}_${t.id}`] && dp[`${curDeutschLevel}_${t.id}`].passed;
        return `
          <div class="deutsch-topic-row" data-title="${t.title.toLowerCase()} ${t.titleUz.toLowerCase()}" 
               style="background:rgba(13,19,35,0.75);border:1px solid ${isDone ? 'rgba(0,255,136,0.35)' : 'rgba(255,255,255,0.07)'};border-radius:16px;padding:16px 20px;display:flex;justify-content:space-between;align-items:center;gap:16px;transition:all .22s ease;cursor:pointer"
               onmouseenter="this.style.background='rgba(20,28,52,0.9)';this.style.borderColor='${t.color}60'"
               onmouseleave="this.style.background='rgba(13,19,35,0.75)';this.style.borderColor='${isDone ? 'rgba(0,255,136,0.35)' : 'rgba(255,255,255,0.07)'}'"
               onclick="openDeutschTopic('${curDeutschLevel}', ${t.id}, 1)">
            
            <div style="display:flex;align-items:center;gap:14px;flex:1;min-width:0">
              <div style="width:36px;height:36px;border-radius:10px;background:rgba(255,255,255,0.05);display:flex;align-items:center;justify-content:center;font-size:0.95rem;font-weight:900;color:${t.color};flex-shrink:0">
                ${t.id}
              </div>
              <div style="min-width:0">
                <div style="font-weight:800;font-size:0.95rem;color:${isDone ? '#00f59b' : '#f8fafc'};display:flex;align-items:center;gap:8px">
                  <span>${t.title}</span>
                  ${isDone ? '<span style="font-size:0.75rem;color:#00f59b;background:rgba(0,245,155,0.12);padding:2px 8px;border-radius:6px;display:inline-flex;align-items:center;gap:4px"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg> O\'zlashtirildi</span>' : ''}
                </div>
                <div style="font-size:0.78rem;color:#94a3b8;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">
                  ${t.titleUz}
                </div>
              </div>
            </div>

            <div style="display:flex;align-items:center;gap:10px;flex-shrink:0">
              <span style="font-size:0.75rem;font-weight:800;color:#f59e0b;padding:4px 10px;background:rgba(245,158,11,0.12);border:1px solid rgba(245,158,11,0.25);border-radius:8px">
                +${t.xp} XP
              </span>
              <button class="dash-course-chip-btn" style="display:inline-flex;align-items:center;gap:6px" onclick="event.stopPropagation();openDeutschTopic('${curDeutschLevel}', ${t.id}, 1)">
                <span>Darsni ochish</span>
                <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </button>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function filterDeutschTopics(query) {
  const q = (query || '').toLowerCase().trim();
  const rows = document.querySelectorAll('.deutsch-topic-row');
  rows.forEach(r => {
    const text = r.getAttribute('data-title') || '';
    if (!q || text.includes(q)) {
      r.style.display = 'flex';
    } else {
      r.style.display = 'none';
    }
  });
}

// =========================================================================
// 3. MAVZU DARSLIGI VA 3 BOSQICHLI TIZIM (1-OYNA, 2-OYNA, 3-OYNA)
// =========================================================================

// State variables for 3-stage flow
let curDeutschStage = 1;
let deutschTimerInterval = null;
let deutschTimerSeconds = 600; // 10 minutes default

// In-place interactive exercise state
let curPuzzleSelected = [];
let curPuzzleChecked = false;
let curGapAnswered = false;
let curInlineQuizState = {};

function switchDeutschStage(stageNum) {
  curDeutschStage = stageNum;

  // Update Stepper buttons
  for (let i = 1; i <= 3; i++) {
    const btn = document.getElementById(`stageBtn_${i}`);
    const stageEl = document.getElementById(`deutschStage_${i}`);
    if (btn) {
      if (i === stageNum) btn.classList.add('active');
      else btn.classList.remove('active');
    }
    if (stageEl) {
      if (i === stageNum) {
        stageEl.style.display = 'block';
        stageEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        stageEl.style.display = 'none';
      }
    }
  }
}

function startDeutschTimer() {
  if (deutschTimerInterval) {
    clearInterval(deutschTimerInterval);
    deutschTimerInterval = null;
  }
  deutschTimerSeconds = 600; // 10 minutes
  updateDeutschTimerUI();

  deutschTimerInterval = setInterval(() => {
    if (deutschTimerSeconds > 0) {
      deutschTimerSeconds--;
      updateDeutschTimerUI();
    } else {
      clearInterval(deutschTimerInterval);
      deutschTimerInterval = null;
      onDeutschTimerComplete();
    }
  }, 1000);
}

function updateDeutschTimerUI() {
  const m = Math.floor(deutschTimerSeconds / 60);
  const s = deutschTimerSeconds % 60;
  const str = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;

  const elTop = document.getElementById('deutschLessonTimer');
  if (elTop) elTop.textContent = str;
  const elCard = document.getElementById('deutschStage1Timer');
  if (elCard) elCard.textContent = str;
}

function onDeutschTimerComplete() {
  const elCard = document.getElementById('deutschStage1Timer');
  if (elCard) {
    elCard.innerHTML = `<span style="color:#00f59b">⏰ 10 daqiqa yakunlandi!</span>`;
  }
  const nextBtn = document.getElementById('stage1NextBtn');
  if (nextBtn) {
    nextBtn.style.boxShadow = '0 0 25px rgba(0, 245, 155, 0.8)';
  }
}

function openDeutschTopic(level, topicId, initialStage = 1) {
  curDeutschLevel = level || 'A1';
  curDeutschTopicId = topicId || 1;
  let parsedStage = parseInt(initialStage, 10);
  if (isNaN(parsedStage) || parsedStage < 1 || parsedStage > 3) {
    parsedStage = 1;
  }
  curDeutschStage = parsedStage;
  stopDeutschSpeech();

  // Reset exercise states
  curPuzzleSelected = [];
  curPuzzleChecked = false;
  curGapAnswered = false;
  curInlineQuizState = {};

  // Start 10-minute timer for this lesson
  startDeutschTimer();

  const lData = DEUTSCH_LEVELS[curDeutschLevel];
  if (!lData) return;
  const topic = (lData.topics || []).find(t => t.id === curDeutschTopicId);
  if (!topic) return;

  const det = document.getElementById('courseDetail');
  if (!det) return;

  const dp = typeof getDeutschProgress === 'function' ? getDeutschProgress() : {};
  const isDone = dp[`${curDeutschLevel}_${topic.id}`] && dp[`${curDeutschLevel}_${topic.id}`].passed;
  const b = topic.boardData || {};

  // Exercises data
  const exData = getTopicExercises(topic);

  det.innerHTML = `
    <!-- ULTRA-COMPACT UNIFIED TOP BAR (Under 60px - Zero clutter!) -->
    <div class="deutsch-compact-topbar">
      <!-- Left: Back button + Title -->
      <div style="display:flex;align-items:center;gap:10px">
        <button class="deutsch-mini-back-btn" onclick="renderDeutschTopics('${curDeutschLevel}')" title="Mavzularga qaytish">
          ← ${curDeutschLevel}
        </button>
        <div>
          <div style="font-size:0.7rem;font-weight:800;color:#38bdf8;text-transform:uppercase;letter-spacing:0.5px">
            ${curDeutschLevel} • ${topic.id}-MAVZU
          </div>
          <h1 style="font-size:1.05rem;font-weight:950;color:#f8fafc;margin:0;line-height:1.2">
            ${topic.id}. ${topic.title}
          </h1>
        </div>
      </div>

      <!-- Center: 3 Compact Stage Tabs -->
      <div class="deutsch-mini-stepper">
        <button id="stageBtn_1" class="deutsch-mini-tab ${curDeutschStage === 1 ? 'active' : ''}" onclick="switchDeutschStage(1)">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:4px"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg> 1-Oyna: Qoidalar
        </button>
        <button id="stageBtn_2" class="deutsch-mini-tab ${curDeutschStage === 2 ? 'active' : ''}" onclick="switchDeutschStage(2)">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:4px"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18"/></svg> 2-Oyna: Jadval & Lug'at
        </button>
        <button id="stageBtn_3" class="deutsch-mini-tab ${curDeutschStage === 3 ? 'active' : ''}" onclick="switchDeutschStage(3)">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:4px"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg> 3-Oyna: Mashqlar
        </button>
      </div>

      <!-- Right: Audio + Timer + XP Badge -->
      <div style="display:flex;align-items:center;gap:8px">
        <button id="deutschAudioPlayBtn" class="deutsch-mini-audio-btn" onclick="window.whiteboardOriginPage='courses';window.openWhiteboardWithTopic('${topic.title}')" title="AI Doskada ko'rish" style="background:linear-gradient(135deg,rgba(0,210,255,0.2),rgba(99,102,241,0.25));border-color:rgba(0,210,255,0.4);color:#38bdf8">
          <span id="deutschAudioPlayLabel">🚀 AI Doska</span>
        </button>
        <div class="deutsch-mini-timer-pill" title="10 daqiqalik dars vaqti">
          ⏱️ <span id="deutschLessonTimer">10:00</span>
        </div>
        <span class="deutsch-mini-xp-pill">
          🏆 +${topic.xp} XP
        </span>
      </div>
    </div>

    <!-- ======================================================== -->
    <!-- 📖 1-OYNA: VIDEO USLUBIDAGI KATAKLI DOSKA (STAGE 1)       -->
    <!-- ======================================================== -->
    <div id="deutschStage_1" style="display:${curDeutschStage === 1 ? 'block' : 'none'}">
      <!-- 🌟 AI INTERAKTIV DOSKA HERO SECTION (DAXSHAT PRO DIZAYN) -->
      <div style="background:linear-gradient(135deg,rgba(15,23,42,0.95) 0%,rgba(30,27,75,0.85) 50%,rgba(15,23,42,0.95) 100%);border:1.5px solid rgba(0,210,255,0.35);border-radius:24px;padding:32px 26px;margin-bottom:22px;text-align:center;box-shadow:0 18px 45px rgba(0,0,0,0.5);position:relative;overflow:hidden">
        <div style="position:absolute;top:-40px;left:50%;transform:translateX(-50%);width:320px;height:120px;background:radial-gradient(ellipse,rgba(0,210,255,0.25),transparent 70%);pointer-events:none"></div>
        
        <div style="display:inline-flex;align-items:center;gap:8px;padding:6px 16px;background:rgba(0,245,155,0.12);border:1px solid rgba(0,245,155,0.35);border-radius:30px;font-size:0.75rem;font-weight:900;color:#00f59b;margin-bottom:14px;letter-spacing:0.5px">
          <span style="width:8px;height:8px;border-radius:50%;background:#00f59b;box-shadow:0 0 10px #00f59b;animation:pulse 1.5s infinite"></span>
          INTERAKTIV AI DOSKA & OVOZLI AI USTOZ
        </div>

        <h2 style="font-size:1.75rem;font-weight:950;color:#ffffff;margin:0 0 10px 0;letter-spacing:-0.4px">
          Nemis tili: ${topic.title} (${topic.titleUz})
        </h2>

        <p style="color:#94a3b8;font-size:0.95rem;max-width:620px;margin:0 auto 22px;line-height:1.6">
          Lampo AI ustoz darslikdagi «${topic.title}» qoidalarini jonli doskaga bosqichma-bosqich chizib, dona-dona o'zbek tilida tushuntirib beradi. Ortiqcha begona mavzulardan holi, faqat darslik qoidalari va misollari!
        </p>

        <div style="display:flex;align-items:center;justify-content:center;gap:14px;flex-wrap:wrap">
          <button class="daxshat-btn" onclick="window.whiteboardOriginPage='courses';window.openWhiteboardWithTopic('${topic.title}')" style="padding:15px 32px;font-size:1rem;font-weight:900;display:inline-flex;align-items:center;gap:10px;box-shadow:0 0 30px rgba(0,255,136,0.45);cursor:pointer;border-radius:16px">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
            <span>AI Doskani Boshlash (Ovozli AI Ustoz)</span>
          </button>
          <button class="deutsch-next-stage-btn" onclick="switchDeutschStage(2)" style="padding:14px 24px;border-radius:16px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.15);color:#cbd5e1;font-weight:700">
            2-Oyna: Jadval & Lug'at ➔
          </button>
        </div>
      </div>

      <!-- 📚 DARSLIK QOIDALARI KARTALARI (HAR BIR MAVZU UCHUN FAQAT O'ZINING DARSLIK QOIDALARI) -->
      <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(300px, 1fr));gap:18px;margin-bottom:22px">
        ${(b.ruleSections && b.ruleSections.length > 0)
          ? b.ruleSections.map((r, i) => {
              const colors = ['#38bdf8', '#00f59b', '#fbbf24', '#c084fc'];
              const c = colors[i % colors.length];
              const exHtml = (r.examples || []).map(ex => `
                <div style="background:rgba(0,0,0,0.35);border-radius:12px;padding:12px;border:1px solid rgba(255,255,255,0.06);margin-top:8px">
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
                    <span style="font-weight:800;color:${c};font-size:0.92rem">«${ex.de}»</span>
                    <button class="sound-btn" onclick="speakGermanWord('${ex.de.replace(/'/g, "\\'")}')" title="Talaffuz" style="background:none;border:none;color:#38bdf8;cursor:pointer">🔊</button>
                  </div>
                  <div style="font-size:0.8rem;color:#94a3b8">${ex.uz}</div>
                </div>
              `).join('');

              return `
                <div style="background:rgba(15,23,42,0.85);border:1.5px solid ${c}40;border-radius:20px;padding:22px;box-shadow:0 8px 25px rgba(0,0,0,0.3)">
                  <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px">
                    <span style="font-size:1.3rem">${i === 0 ? '🟢' : i === 1 ? '⚡' : '📘'}</span>
                    <h3 style="font-size:1.05rem;font-weight:900;color:${c};margin:0">${r.title}</h3>
                  </div>
                  ${r.explanation ? `<p style="font-size:0.88rem;color:#cbd5e1;line-height:1.55;margin-bottom:12px">${r.explanation}</p>` : ''}
                  ${r.formula ? `<div style="background:${c}15;border:1px dashed ${c}50;padding:10px 14px;border-radius:12px;font-size:0.86rem;color:#f8fafc;font-weight:800;margin-bottom:14px;text-align:center">{ ${r.formula} }</div>` : ''}
                  ${exHtml}
                </div>
              `;
            }).join('')
          : (b.tableRows && b.tableRows.length > 0)
            ? `<div style="background:rgba(15,23,42,0.85);border:1.5px solid rgba(56,189,248,0.3);border-radius:20px;padding:22px;box-shadow:0 8px 25px rgba(0,0,0,0.3)">
                <h3 style="font-size:1.05rem;font-weight:900;color:#38bdf8;margin:0 0 14px 0">${topic.titleUz || topic.title}</h3>
                <div style="display:flex;flex-direction:column;gap:10px">
                  ${b.tableRows.slice(0, 4).map(row => `
                    <div style="background:rgba(0,0,0,0.35);border-radius:12px;padding:12px;border:1px solid rgba(255,255,255,0.06);display:flex;justify-content:space-between;align-items:center">
                      <div>
                        <span style="font-weight:800;color:#00f59b;font-size:0.92rem">${row[1] || row[0]}</span>
                        <div style="font-size:0.8rem;color:#94a3b8">${row[row.length - 1]}</div>
                      </div>
                      <button class="sound-btn" onclick="speakGermanWord('${(row[1] || row[0]).replace(/'/g, "\\'")}')" style="background:none;border:none;color:#38bdf8;cursor:pointer">🔊</button>
                    </div>
                  `).join('')}
                </div>
              </div>`
            : ''
        }
      </div>

      <!-- 💡 INTERAKTIV TEZ TAVSIYA VA AI DOCK -->
      <div style="background:rgba(0,210,255,0.06);border:1px solid rgba(0,210,255,0.25);border-radius:18px;padding:16px 20px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:14px">
        <div style="display:flex;align-items:center;gap:12px">
          <span style="font-size:1.6rem">💡</span>
          <div>
            <div style="font-weight:800;color:#f8fafc;font-size:0.92rem">AI doskada «${topic.title}» darsini Lampo bilan chizib ko'rishni xohlaysizmi?</div>
            <div style="font-size:0.8rem;color:#94a3b8">Ovozli AI ustoz har bir harakatni doskada bosqichma-bosqich tushuntiradi.</div>
          </div>
        </div>
        <button class="daxshat-btn" onclick="window.whiteboardOriginPage='courses';window.openWhiteboardWithTopic('${topic.title}')" style="padding:10px 22px;font-size:0.88rem;cursor:pointer">
          Doskaga o'tish ➔
        </button>
      </div>

    </div>

    <!-- ======================================================== -->
    <!-- 📊 2-OYNA: GAP BO'LAKLARI JADVALI VA LUG'AT (STAGE 2)     -->
    <!-- ======================================================== -->
    <div id="deutschStage_2" style="display:${curDeutschStage === 2 ? 'block' : 'none'}">
      <div class="deutsch-matrix-stage" style="padding:20px 24px">
        <!-- Section Header -->
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;border-bottom:1px solid rgba(255,255,255,0.08);padding-bottom:10px">
          <div>
            <span style="font-size:0.72rem;font-weight:900;color:#38bdf8;letter-spacing:0.8px;text-transform:uppercase">
              📊 2-OYNA: ODDIY GAP BO'LAKLARI TAHLILI
            </span>
            <h2 style="font-size:1.25rem;font-weight:950;color:#f8fafc;margin-top:2px">
              Yoyiqsiz va Yoyiq Gaplar Qiyosiy Jadvali (Satzglieder-Tabelle)
            </h2>
          </div>

          <div style="display:flex;gap:8px">
            <button class="deutsch-prev-stage-btn" onclick="switchDeutschStage(1)">
              ← 1-Oynaga qaytish
            </button>
            <button class="deutsch-next-stage-btn" onclick="switchDeutschStage(3)">
              3-Oynaga o'tish (Mashqlar) ➔
            </button>
          </div>
        </div>

        <p style="font-size:0.88rem;color:#94a3b8;line-height:1.5;margin-bottom:12px">
          Quyidagi jadvalda oddiy gapning bosh bo'laklari (Ega va Kesim) hamda ikkinchi darajali bo'laklarning sintaktik joylashuvini qiyoslang:
        </p>

        <!-- Satzglieder Table -->
        <div class="deutsch-matrix-table-wrap">
          <table class="deutsch-matrix-table">
            <thead>
              <tr>
                <th class="col-pos1" style="width:20%">Gap turi (Satzart)</th>
                <th class="col-pos2" style="width:22%">Ega (Subjekt - Wer/Was?)</th>
                <th class="col-pos3" style="width:22%">Kesim (Prädikat - Was tut?)</th>
                <th class="col-pos4" style="width:36%">Ikkinchi darajali bo'laklar</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style="font-weight:800;color:#38bdf8">
                  Yoyiqsiz gap
                  <div style="font-size:0.72rem;color:#64748b">Un-erweiterter Satz</div>
                </td>
                <td style="color:#ffffff;font-weight:700">
                  Das Kind <button onclick="speakGermanWord('Das Kind')" style="background:transparent;border:none;cursor:pointer;font-size:0.85rem"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg></button>
                </td>
                <td class="col-pos2">
                  schläft <button onclick="speakGermanWord('schläft')" style="background:transparent;border:none;cursor:pointer;font-size:0.85rem"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg></button>
                </td>
                <td style="color:#64748b;font-style:italic">
                  — (Faqat ega va kesim)
                </td>
              </tr>

              <tr>
                <td style="font-weight:800;color:#38bdf8">
                  Yoyiqsiz gap
                  <div style="font-size:0.72rem;color:#64748b">Un-erweiterter Satz</div>
                </td>
                <td style="color:#ffffff;font-weight:700">
                  Die Sonne <button onclick="speakGermanWord('Die Sonne')" style="background:transparent;border:none;cursor:pointer;font-size:0.85rem"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg></button>
                </td>
                <td class="col-pos2">
                  scheint <button onclick="speakGermanWord('scheint')" style="background:transparent;border:none;cursor:pointer;font-size:0.85rem"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg></button>
                </td>
                <td style="color:#64748b;font-style:italic">
                  — (Faqat ega va kesim)
                </td>
              </tr>

              <tr>
                <td style="font-weight:800;color:#00f59b">
                  Yoyiq gap
                  <div style="font-size:0.72rem;color:#64748b">Erweiterter Satz</div>
                </td>
                <td style="color:#ffffff;font-weight:700">
                  Der Schüler <button onclick="speakGermanWord('Der Schüler')" style="background:transparent;border:none;cursor:pointer;font-size:0.85rem"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg></button>
                </td>
                <td class="col-pos2">
                  lernt <button onclick="speakGermanWord('lernt')" style="background:transparent;border:none;cursor:pointer;font-size:0.85rem"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg></button>
                </td>
                <td style="color:#f472b6">
                  fleißig <button onclick="speakGermanWord('fleißig')" style="background:transparent;border:none;cursor:pointer;font-size:0.85rem"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg></button>
                  <span style="font-size:0.75rem;color:#64748b">(Ravish holi - Wie?)</span>
                </td>
              </tr>

              <tr>
                <td style="font-weight:800;color:#00f59b">
                  Yoyiq gap
                  <div style="font-size:0.72rem;color:#64748b">Erweiterter Satz</div>
                </td>
                <td style="color:#ffffff;font-weight:700">
                  Der Lehrer <button onclick="speakGermanWord('Der Lehrer')" style="background:transparent;border:none;cursor:pointer;font-size:0.85rem"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg></button>
                </td>
                <td class="col-pos2">
                  erklärt <button onclick="speakGermanWord('erklärt')" style="background:transparent;border:none;cursor:pointer;font-size:0.85rem"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg></button>
                </td>
                <td style="color:#f472b6">
                  die Grammatik <button onclick="speakGermanWord('die Grammatik')" style="background:transparent;border:none;cursor:pointer;font-size:0.85rem"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg></button>
                  <span style="font-size:0.75rem;color:#64748b">(To'ldiruvchi - Was?)</span>
                </td>
              </tr>

              <tr>
                <td style="font-weight:800;color:#00f59b">
                  Yoyiq gap
                  <div style="font-size:0.72rem;color:#64748b">Erweiterter Satz</div>
                </td>
                <td style="color:#ffffff;font-weight:700">
                  Wir <button onclick="speakGermanWord('Wir')" style="background:transparent;border:none;cursor:pointer;font-size:0.85rem"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg></button>
                </td>
                <td class="col-pos2">
                  lesen <button onclick="speakGermanWord('lesen')" style="background:transparent;border:none;cursor:pointer;font-size:0.85rem"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg></button>
                </td>
                <td style="color:#f472b6">
                  heute ein Buch <button onclick="speakGermanWord('heute ein Buch')" style="background:transparent;border:none;cursor:pointer;font-size:0.85rem"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg></button>
                  <span style="font-size:0.75rem;color:#64748b">(Vaqt holi + To'ldiruvchi)</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Part B: Wortschatz (Mavzuning Yangi Lug'ati) -->
        <div style="margin-top:20px">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">
            <span style="font-size:1.15rem">🧠</span>
            <h3 style="font-size:1.1rem;font-weight:950;color:#f8fafc;margin:0">
              Oddiy Gap Mavzusining Muhim So'zlari (Wortschatz)
            </h3>
            <span style="font-size:0.76rem;color:#94a3b8">— Nemischa artikllari va talaffuzi bilan:</span>
          </div>

          <div class="deutsch-vokabel-neon-grid">
            ${(topic.vocabulary || []).map(v => {
              const art = (v.article || '').toLowerCase();
              const tagClass = art === 'der' ? 'der' : (art === 'die' ? 'die' : (art === 'das' ? 'das' : 'verb'));
              return `
                <div class="deutsch-vokabel-neon-card ${tagClass}">
                  <div style="display:flex;justify-content:space-between;align-items:center">
                    <span class="vokabel-article-tag ${tagClass}">${art.toUpperCase() || 'FE\'L'}</span>
                    <button onclick="speakGermanWord('${(v.word || '').replace(/'/g, "\\'")}')" style="background:transparent;border:none;cursor:pointer;font-size:1.05rem" title="Talaffuz"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg></button>
                  </div>
                  <div>
                    <div style="font-size:1.05rem;font-weight:950;color:#ffffff">${v.word}</div>
                    <div style="font-size:0.74rem;color:#94a3b8;font-family:monospace">Ko'pligi: ${v.plural || '-'}</div>
                  </div>
                  <div style="font-size:0.88rem;color:#00f59b;font-weight:800">➔ ${v.uz}</div>
                  ${v.example ? `
                    <div style="font-size:0.76rem;color:#64748b;border-top:1px dashed rgba(255,255,255,0.08);padding-top:4px;font-style:italic">
                      «${v.example}»
                    </div>
                  ` : ''}
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Bottom Navigation for Stage 2 -->
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-top:24px;padding-top:14px;border-top:1px solid rgba(255,255,255,0.08)">
          <button class="deutsch-prev-stage-btn" onclick="switchDeutschStage(1)">
            ← 1-Oyna: Qoidalarga qaytish
          </button>
          <button class="deutsch-next-stage-btn" onclick="switchDeutschStage(3)">
            👉 3-Oyna: Interaktiv Mashqlarga o'tish ➔
          </button>
        </div>
      </div>
    </div>

    <!-- ======================================================== -->
    <!-- ✍️ 3-OYNA: PROFESSIONAL INTERAKTIV AMALIYOT (STAGE 3)     -->
    <!-- ======================================================== -->
    <div id="deutschStage_3" style="display:${curDeutschStage === 3 ? 'block' : 'none'}">
      <div class="deutsch-arena-stage">
        <!-- Section Header -->
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:16px;background:rgba(15,23,42,0.85);border:1px solid rgba(255,255,255,0.08);border-radius:14px;padding:14px 18px">
          <div>
            <span style="font-size:0.72rem;font-weight:900;color:#00f59b;letter-spacing:0.8px;text-transform:uppercase">
              🎯 3-OYNA: ODDIY GAP BO'YICHA AMALIYOT (10/10)
            </span>
            <h2 style="font-size:1.25rem;font-weight:950;color:#f8fafc;margin-top:2px">
              Interaktiv Mashqlar va Goethe Testlari
            </h2>
            <div style="font-size:0.84rem;color:#94a3b8">Barcha mashqlarni shu joyning o'zida yechib, ball to'plang!</div>
          </div>

          <button class="deutsch-prev-stage-btn" onclick="switchDeutschStage(2)">
            ← 2-Oynaga (Jadvalga) qaytish
          </button>
        </div>

        <!-- 🧩 1-MASHQ: SATZBAU-ARENA (YOYIQSIZ GAP TUZISH) -->
        ${exData.puzzle ? `
          <div class="deutsch-exercise-card" id="deutschPuzzleCard">
            <div class="deutsch-exercise-title">
              <span>🧩</span> 1-Mashq: Satzbau-Arena — So'zlardan oddiy gap tuzing
            </div>
            <div class="deutsch-exercise-desc">
              Quyidagi so'zlarni bosib, <em>«${exData.puzzle.uz}»</em> ma'nosidagi to'g'ri yoyiqsiz oddiy gapni tuzing (Ega + Kesim):
            </div>

            <!-- Numbered Satzbau Target Position Slots -->
            <div style="font-size:0.78rem;font-weight:800;color:#38bdf8;margin-bottom:6px">Gap bo'laklari pozitsiyalari:</div>
            <div class="deutsch-arena-slots" id="deutschPuzzleArenaSlots">
              <!-- Rendered dynamically -->
            </div>

            <!-- Available Words Pool -->
            <div style="font-size:0.78rem;font-weight:800;color:#94a3b8;margin-bottom:6px">Mavjud so'zlar:</div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px" id="deutschPuzzlePool">
              ${exData.puzzle.words.map((w, wIdx) => `
                <button class="deutsch-word-chip" id="puzzleWordBtn_${wIdx}" onclick="handlePuzzleWordClick('${w.replace(/'/g, "\\'")}', ${wIdx})">
                  ${w}
                </button>
              `).join('')}
            </div>

            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
              <button class="deutsch-complete-btn" style="padding:10px 20px;font-size:0.88rem" onclick="checkPuzzleAnswer()">
                Tekshirish ✓
              </button>
              <button class="dash-mode-pill" style="padding:10px 16px;border-radius:10px;font-size:0.84rem" onclick="resetPuzzle()">
                Tozalash ↺
              </button>
              <div id="deutschPuzzleFeedback" style="font-size:0.9rem;font-weight:800"></div>
            </div>
          </div>
        ` : ''}

        <!-- 📝 2-MASHQ: BO'SH JOYNI TO'LDIRISH (LÜCKENTEXT-MASTER) -->
        ${exData.gapFill ? `
          <div class="deutsch-exercise-card" id="deutschGapCard">
            <div class="deutsch-exercise-title">
              <span>📝</span> 2-Mashq: Lückentext — Oddiy gapning egani aniqlang
            </div>
            <div class="deutsch-exercise-desc">
              Oddiy gapda harakat bajaruvchi Ega (Subjekt) doimo Bosh kelishikda (Nominativ) turadi. To'g'ri variantni tanlang:
            </div>

            <div style="font-size:1.15rem;font-weight:950;color:#f8fafc;background:rgba(0,0,0,0.5);padding:14px 18px;border-radius:12px;border:1.5px solid rgba(56,189,248,0.25);margin-bottom:14px">
              ${exData.gapFill.sentence.replace('______', '<span id="deutschGapPlaceholder" style="display:inline-block;min-width:85px;border-bottom:2px dashed #38bdf8;color:#38bdf8;text-align:center;padding:0 6px">______</span>')}
            </div>

            <div class="deutsch-gap-grid">
              ${exData.gapFill.options.map((opt, oIdx) => `
                <button class="deutsch-gap-pill" id="gapOpt_${oIdx}" onclick="handleGapOptionClick(${oIdx}, ${exData.gapFill.correct})">
                  ${opt}
                </button>
              `).join('')}
            </div>

            <div id="deutschGapFeedback" style="font-size:0.92rem;font-weight:800;margin-top:8px"></div>
          </div>
        ` : ''}

        <!-- 🎯 3-MASHQ: 5 TA TEST SAVOLLARI -->
        ${topic.questions && topic.questions.length > 0 ? `
          <div class="deutsch-exercise-card">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px">
              <div class="deutsch-exercise-title" style="margin:0">
                <span>🎯</span> 3-Mashq: Der einfache Satz Test Savollari (${topic.questions.length} ta savol)
              </div>
              <span id="deutschQuizScoreBadge" style="padding:4px 10px;background:rgba(56,189,248,0.15);border:1px solid rgba(56,189,248,0.3);border-radius:8px;font-size:0.78rem;font-weight:800;color:#38bdf8">
                To'g'ri javoblar: 0 / ${topic.questions.length}
              </span>
            </div>

            <div class="deutsch-exercise-desc">
              Har bir savolning to'g'ri javobini tanlang. Izoh shu zahoti ko'rsatiladi:
            </div>

            <div style="display:flex;flex-direction:column;gap:12px">
              ${topic.questions.map((q, qIdx) => `
                <div class="deutsch-test-card" id="inlineQ_${qIdx}">
                  <div class="deutsch-test-question">
                    <span style="color:#38bdf8;font-weight:900">${qIdx + 1}-Savol:</span>
                    <span>${q.q}</span>
                  </div>

                  <div class="deutsch-test-answers">
                    ${(q.opts || []).map((opt, oIdx) => `
                      <div class="deutsch-test-opt" id="inlineOpt_${qIdx}_${oIdx}" onclick="selectInlineQuizAnswer(${qIdx}, ${oIdx}, ${q.ans})">
                        <span style="width:22px;height:22px;border-radius:50%;background:rgba(255,255,255,0.08);display:inline-flex;align-items:center;justify-content:center;font-weight:900;color:#94a3b8;font-size:0.76rem">
                          ${String.fromCharCode(65 + oIdx)}
                        </span>
                        <span>${opt}</span>
                      </div>
                    `).join('')}
                  </div>

                  <div id="inlineExpl_${qIdx}" style="display:none;margin-top:8px;padding:8px 12px;border-radius:8px;font-size:0.86rem;line-height:1.45"></div>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <!-- 💬 4-BO'LIM: AI LEHRER KONSULTATSIYASI -->
        <div class="deutsch-exercise-card">
          <div class="deutsch-exercise-title">
            <span>💬</span> 4-Bo'lim: Frau Schmidt dan Tushunmagan Joyingizni So'rang
          </div>
          <div class="deutsch-exercise-desc">
            Oddiy gap (Der einfache Satz) mavzusida istalgan savolingizni bering:
          </div>

          <div style="display:flex;gap:8px;margin-bottom:10px;flex-wrap:wrap">
            <input type="text" id="deutschLessonAskInput" 
                   placeholder="Savolingizni yozing (masalan: «Yoyiqsiz va yoyiq gap farqi nimada?»)..."
                   style="flex:1;min-width:220px;padding:10px 14px;background:rgba(0,0,0,0.5);border:1px solid rgba(255,255,255,0.12);border-radius:10px;color:#fff;font-size:0.88rem;outline:none"
                   onkeydown="if(event.key==='Enter') submitLessonAsk()" />
            <button class="deutsch-complete-btn" style="padding:10px 18px;font-size:0.88rem" onclick="submitLessonAsk()">
              So'rash 🚀
            </button>
          </div>

          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:10px">
            <span style="font-size:0.74rem;color:#64748b;font-weight:700">Tezkor savollar:</span>
            <button class="deutsch-dock-chip" onclick="quickAskLesson('Oddiy gapning minimal grammatik o\\'zagi haqida tushuntir.')">💡 Minimal o'zak nima?</button>
            <button class="deutsch-dock-chip" onclick="quickAskLesson('Yoyiqsiz oddiy gapga 3 ta nemischa misol keltir.')">🗣️ Yoyiqsiz gap misollari</button>
            <button class="deutsch-dock-chip" onclick="quickAskLesson('Menga Der einfache Satz bo\\'yicha 1 ta sinov savoli ber.')">❓ Sinov savoli</button>
          </div>

          <div id="deutschLessonAskReply" style="display:none;background:rgba(0,0,0,0.4);border:1px solid rgba(56,189,248,0.3);border-radius:10px;padding:12px 14px;font-size:0.88rem;line-height:1.5;color:#f8fafc"></div>
        </div>

        <!-- 🏆 5-BO'LIM: MAVZUNI YAKUNLASH -->
        <div class="deutsch-complete-card" style="padding:20px;margin-top:20px">
          <div style="font-size:1.8rem;margin-bottom:4px">🏆</div>
          <h3 style="font-size:1.25rem;font-weight:950;color:#f8fafc;margin-bottom:4px">Mavzuni to'liq o'rganib bo'ldingizmi?</h3>
          <p style="color:#94a3b8;font-size:0.86rem;max-width:500px;margin:0 auto 16px auto">
            Oddiy gap qoidalari, jadval va mashqlarni yakunlagan bo'lsangiz, tugmani bosib <strong>+${topic.xp} XP</strong> oling!
          </p>

          <button class="deutsch-complete-btn" onclick="completeDeutschLesson(${topic.id}, ${topic.xp})">
            <span>🏆 MAVZUNI TUGATISH VA +${topic.xp} XP OLISH</span>
          </button>

          <div id="deutschCompleteSuccessBanner" style="display:none;margin-top:14px;color:#00f59b;font-weight:800;font-size:1.05rem">
            ✅ Tabriklaymiz! 1-Mavzu (Der einfache Satz) muvaffaqiyatli o'zlashtirildi!
            <div style="margin-top:10px">
              <button class="dash-course-chip-btn" style="padding:10px 20px;font-size:0.88rem" onclick="goToNextDeutschTopic(${topic.id})">
                Keyingi mavzuga o'tish (2. Die Wortfolge) ➔
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  // Initialize Puzzle slots in Stage 3
  setTimeout(() => {
    renderPuzzleSlot();
  }, 30);

  // Initialize audio timeline for this topic
  setTimeout(() => {
    if (typeof DeutschAudioTutor !== 'undefined') {
      DeutschAudioTutor.initForTopic(topic);
    }
  }, 60);
}

// Helper to provide or generate in-place exercises for any topic
function getTopicExercises(topic) {
  if (!topic) return {};
  const b = topic.boardData || {};

  // Handcrafted for Topic 1: Der einfache Satz
  if (topic.id === 1 && topic.level === 'A1') {
    return {
      puzzle: {
        uz: "Quyosh charoqlamoqda (Yoyiqsiz oddiy gap: Ega + Kesim)",
        target: "Die Sonne scheint.",
        words: ["scheint.", "Die", "Sonne"],
        explanation: "To'g'ri! «Die Sonne» — Ega (Subjekt), «scheint» — Kesim (Prädikat). Bu yoyiqsiz oddiy gapdir!"
      },
      gapFill: {
        sentence: "______ liest ein Buch.",
        options: ["Der Schüler", "Den Schüler", "Dem Schüler", "Des Schülers"],
        correct: 0,
        explanation: "To'g'ri! Oddiy gapda harakat bajaruvchi Ega (Subjekt) doimo Bosh kelishikda (Nominativ: Der Schüler) turishi shart."
      }
    };
  }

  // Dynamic generator for all other 84 topics!
  let puzzleSentence = "";
  let puzzleUz = "";
  let gapSentence = "";
  let gapOptions = ["ist", "sind", "hat", "haben"];
  let gapCorrect = 0;

  if (b.ruleSections && b.ruleSections[0] && b.ruleSections[0].examples && b.ruleSections[0].examples[0]) {
    const ex1 = b.ruleSections[0].examples[0];
    puzzleSentence = ex1.de || "";
    puzzleUz = ex1.uz || "";
  } else if (b.tableRows && b.tableRows[0] && b.tableRows[0][2]) {
    puzzleSentence = b.tableRows[0][2];
    puzzleUz = b.tableRows[0][3] || "";
  }

  if (b.ruleSections && b.ruleSections[0] && b.ruleSections[0].examples && b.ruleSections[0].examples[1]) {
    const ex2 = b.ruleSections[0].examples[1];
    const words = ex2.de.split(' ');
    if (words.length > 2) {
      const verb = words[1];
      gapSentence = ex2.de.replace(verb, '______');
      gapOptions = [verb, verb + "st", verb + "t", verb + "en"].sort(() => Math.random() - 0.5);
      gapCorrect = gapOptions.indexOf(verb);
    }
  }

  if (!puzzleSentence) puzzleSentence = "Ich lerne Deutsch.";
  const puzzleTokens = puzzleSentence.replace(/[.,!?]/g, '').split(/\s+/).filter(Boolean);
  // Add punctuation back to last token
  if (puzzleTokens.length > 0) {
    puzzleTokens[puzzleTokens.length - 1] += '.';
  }
  const scrambled = [...puzzleTokens].sort(() => Math.random() - 0.5);

  return {
    puzzle: {
      uz: puzzleUz || "Berilgan namunaviy nemischa gap",
      target: puzzleTokens.join(' '),
      words: scrambled,
      explanation: "To'g'ri tuzdingiz! Nemis tili qoidalariga to'liq mos keldi."
    },
    gapFill: gapSentence ? {
      sentence: gapSentence,
      options: gapOptions,
      correct: gapCorrect,
      explanation: "Ajoyib! To'g'ri grammatik shakl tanlandi."
    } : null
  };
}

// -------------------------------------------------------------
// Interactive Exercise Handlers
// -------------------------------------------------------------
function handlePuzzleWordClick(word, wIdx) {
  if (curPuzzleChecked) return;
  curPuzzleSelected.push({ word, wIdx });
  const btn = document.getElementById(`puzzleWordBtn_${wIdx}`);
  if (btn) btn.classList.add('used');

  renderPuzzleSlot();
}

function renderPuzzleSlot() {
  const arenaEl = document.getElementById('deutschPuzzleArenaSlots');
  const oldSlot = document.getElementById('deutschPuzzleSlot');
  const lData = DEUTSCH_LEVELS[curDeutschLevel];
  const topic = (lData && lData.topics || []).find(t => t.id === curDeutschTopicId);
  const exData = getTopicExercises(topic);
  const wordsCount = (exData && exData.puzzle && exData.puzzle.words) ? exData.puzzle.words.length : 3;

  const allPositions = [
    { num: '1-Bo\'lak', label: 'Ega (Subjekt)', badge: '' },
    { num: '2-Bo\'lak', label: 'Kesim (Prädikat)', badge: '⭐', isPos2: true },
    { num: '3-Bo\'lak', label: 'Qo\'shimcha', badge: '' },
    { num: '4-Bo\'lak', label: 'To\'ldiruvchi', badge: '' }
  ];
  const positions = allPositions.slice(0, wordsCount);

  if (arenaEl) {
    arenaEl.innerHTML = positions.map((pos, pIdx) => {
      const item = curPuzzleSelected[pIdx];
      const isFilled = Boolean(item);
      return `
        <div class="deutsch-arena-slot ${pos.isPos2 ? 'slot-pos2' : ''} ${isFilled ? 'filled' : ''}" 
             id="arenaSlot_${pIdx}"
             onclick="${isFilled ? `removePuzzleWord(${pIdx})` : ''}"
             title="${isFilled ? 'O\'chirish uchun bosing' : pos.label}">
          <div class="slot-pos-badge">${pos.badge} ${pos.num} • ${pos.label}</div>
          ${isFilled ? `
            <div class="deutsch-slot-word">
              ${item.word} <span style="font-size:0.75rem;opacity:0.6">✕</span>
            </div>
          ` : `
            <div style="font-size:0.78rem;color:#64748b;font-style:italic">Bo'sh</div>
          `}
        </div>
      `;
    }).join('');
  }

  if (oldSlot) {
    if (curPuzzleSelected.length === 0) {
      oldSlot.innerHTML = `<span style="color:#64748b;font-size:0.86rem">So'zlarni bosib, bu yerga joylashtiring...</span>`;
    } else {
      oldSlot.innerHTML = curPuzzleSelected.map((item, idx) => `
        <span class="deutsch-puzzle-word-btn" style="background:#0284c7;border-color:#38bdf8;cursor:pointer" onclick="removePuzzleWord(${idx})" title="O'chirish uchun bosing">
          ${item.word} ✕
        </span>
      `).join('');
    }
  }
}

function removePuzzleWord(idx) {
  if (curPuzzleChecked) return;
  const removed = curPuzzleSelected.splice(idx, 1)[0];
  if (removed) {
    const btn = document.getElementById(`puzzleWordBtn_${removed.wIdx}`);
    if (btn) btn.classList.remove('used');
  }
  renderPuzzleSlot();
}

function checkPuzzleAnswer() {
  const lData = DEUTSCH_LEVELS[curDeutschLevel];
  const topic = (lData.topics || []).find(t => t.id === curDeutschTopicId);
  const exData = getTopicExercises(topic);
  const fb = document.getElementById('deutschPuzzleFeedback');
  const slot = document.getElementById('deutschPuzzleSlot');
  const arenaEl = document.getElementById('deutschPuzzleArenaSlots');
  if (!exData.puzzle || !fb) return;

  const userSentence = curPuzzleSelected.map(x => x.word.replace(/[.,!?]/g, '').trim()).join(' ').toLowerCase();
  const target1 = exData.puzzle.target.replace(/[.,!?]/g, '').trim().toLowerCase();
  const target2 = (exData.puzzle.altTarget || '').replace(/[.,!?]/g, '').trim().toLowerCase();

  curPuzzleChecked = true;
  if (userSentence === target1 || (target2 && userSentence === target2)) {
    if (slot) {
      slot.style.borderColor = '#00f59b';
      slot.style.background = 'rgba(0, 245, 155, 0.15)';
    }
    if (arenaEl) {
      arenaEl.querySelectorAll('.deutsch-arena-slot').forEach(el => {
        el.style.borderColor = '#00f59b';
        el.style.boxShadow = '0 0 15px rgba(0, 245, 155, 0.35)';
      });
    }
    fb.style.color = '#00f59b';
    fb.innerHTML = `🎉 To'g'ri! ${exData.puzzle.explanation || ''} (+10 XP)`;
    if (typeof recordServerXP === 'function') {
      recordServerXP(10, 'exercise', 'Deutsch Puzzle: ' + topic.title);
    }
  } else {
    if (slot) {
      slot.style.borderColor = '#ef4444';
      slot.style.background = 'rgba(239, 68, 68, 0.15)';
    }
    if (arenaEl) {
      arenaEl.querySelectorAll('.deutsch-arena-slot').forEach(el => {
        el.style.borderColor = '#ef4444';
      });
    }
    fb.style.color = '#f87171';
    fb.innerHTML = `⚠️ Qayta urinib ko'ring: gapda fe'l 2-o'rinda (Position II) bo'lishi shart! «Tozalash ↺» tugmasini bosing.`;
  }
}

function resetPuzzle() {
  curPuzzleChecked = false;
  curPuzzleSelected = [];
  document.querySelectorAll('.deutsch-word-chip, .deutsch-puzzle-word-btn').forEach(btn => btn.classList.remove('used'));
  const slot = document.getElementById('deutschPuzzleSlot');
  if (slot) {
    slot.style.borderColor = 'rgba(56, 189, 248, 0.35)';
    slot.style.background = 'rgba(0, 0, 0, 0.5)';
  }
  const arenaEl = document.getElementById('deutschPuzzleArenaSlots');
  if (arenaEl) {
    arenaEl.querySelectorAll('.deutsch-arena-slot').forEach(el => {
      el.style.boxShadow = 'none';
      el.style.borderColor = '';
    });
  }
  const fb = document.getElementById('deutschPuzzleFeedback');
  if (fb) fb.innerHTML = '';
  renderPuzzleSlot();
}

function handleGapOptionClick(selectedIdx, correctIdx) {
  if (curGapAnswered) return;
  curGapAnswered = true;

  const lData = DEUTSCH_LEVELS[curDeutschLevel];
  const topic = (lData.topics || []).find(t => t.id === curDeutschTopicId);
  const exData = getTopicExercises(topic);
  const chosenBtn = document.getElementById(`gapOpt_${selectedIdx}`);
  const fb = document.getElementById('deutschGapFeedback');

  if (selectedIdx === correctIdx) {
    if (chosenBtn) chosenBtn.classList.add('correct');
    if (fb) {
      fb.style.color = '#00f59b';
      fb.innerHTML = `🎉 To'g'ri! ${(exData.gapFill && exData.gapFill.explanation) || ''} (+10 XP)`;
    }
    if (typeof recordServerXP === 'function') {
      recordServerXP(10, 'exercise', 'Deutsch Gap Fill: ' + topic.title);
    }
  } else {
    if (chosenBtn) chosenBtn.classList.add('wrong');
    const correctBtn = document.getElementById(`gapOpt_${correctIdx}`);
    if (correctBtn) correctBtn.classList.add('correct');
    if (fb) {
      fb.style.color = '#f87171';
      fb.innerHTML = `⚠️ Noto'g'ri. To'g'ri javob: «${exData.gapFill.options[correctIdx]}». ${(exData.gapFill && exData.gapFill.explanation) || ''}`;
    }
  }
}

function selectInlineQuizAnswer(qIdx, selectedOpt, correctAns) {
  if (curInlineQuizState[qIdx]) return;
  curInlineQuizState[qIdx] = selectedOpt;

  const lData = DEUTSCH_LEVELS[curDeutschLevel];
  const topic = (lData.topics || []).find(t => t.id === curDeutschTopicId);
  const qObj = (topic.questions || [])[qIdx];

  const chosenEl = document.getElementById(`inlineOpt_${qIdx}_${selectedOpt}`);
  const explEl = document.getElementById(`inlineExpl_${qIdx}`);

  if (selectedOpt === correctAns) {
    if (chosenEl) chosenEl.classList.add('correct');
    if (explEl) {
      explEl.style.display = 'block';
      explEl.style.background = 'rgba(0, 245, 155, 0.15)';
      explEl.style.color = '#00f59b';
      explEl.innerHTML = `✅ To'g'ri javob! ${qObj.hint || 'Ajoyib natija!'}`;
    }
    if (typeof recordServerXP === 'function') {
      recordServerXP(10, 'quiz', 'Deutsch Test Q' + (qIdx + 1));
    }
  } else {
    if (chosenEl) chosenEl.classList.add('wrong');
    const correctEl = document.getElementById(`inlineOpt_${qIdx}_${correctAns}`);
    if (correctEl) correctEl.classList.add('correct');
    if (explEl) {
      explEl.style.display = 'block';
      explEl.style.background = 'rgba(239, 68, 68, 0.15)';
      explEl.style.color = '#fca5a5';
      explEl.innerHTML = `❌ Noto'g'ri. To'g'ri javob: ${String.fromCharCode(65 + correctAns)}. ${qObj.hint || ''}`;
    }
  }

  // Update quiz score badge
  const scoreBadge = document.getElementById('deutschQuizScoreBadge');
  if (scoreBadge && topic && topic.questions) {
    let correctCount = 0;
    topic.questions.forEach((q, idx) => {
      if (curInlineQuizState[idx] === q.ans) correctCount++;
    });
    scoreBadge.textContent = `To'g'ri javoblar: ${correctCount} / ${topic.questions.length}`;
    if (correctCount === topic.questions.length) {
      scoreBadge.style.background = 'rgba(0, 245, 155, 0.2)';
      scoreBadge.style.color = '#00f59b';
      scoreBadge.style.borderColor = '#00f59b';
    }
  }
}

function submitLessonAsk() {
  const inp = document.getElementById('deutschLessonAskInput');
  if (!inp) return;
  const q = inp.value.trim();
  if (!q) return;
  inp.value = '';
  quickAskLesson(q);
}

function quickAskLesson(question) {
  const box = document.getElementById('deutschLessonAskReply');
  if (box) {
    box.style.display = 'block';
    box.innerHTML = `<span style="color:#38bdf8">🤖 Frau Schmidt javob tayyorlamoqda: «${question}»...</span>`;
  }

  const lData = DEUTSCH_LEVELS[curDeutschLevel];
  const topic = lData ? (lData.topics || []).find(t => t.id === curDeutschTopicId) : null;
  const topicContext = topic ? `${topic.title} (${topic.titleUz})` : 'Nemis tili';

  fetch('/api/ai/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      messages: [
        {
          role: 'system',
          content: `Siz tajribali, mehrli va nufuzli nemis tili o'qituvchisisiz (Frau Schmidt). Hozirgi dars mavzusi: ${topicContext}. O'quvchining savoliga qisqa (2-3 jumla), aniq, misollar bilan va miyaga muhrlanadigan darajada ravon o'zbek tilida tushuntiring. Nemischa gaplarni alohida qilib yozing.`
        },
        { role: 'user', content: question }
      ]
    })
  })
  .then(res => res.json())
  .then(data => {
    const reply = data.reply || data.message || "Tushunarli qoida!";
    if (box) {
      box.innerHTML = `
        <div style="font-weight:800;color:#00f59b;margin-bottom:4px">🤖 Frau Schmidt:</div>
        <div>${reply}</div>
      `;
    }
    const cleanVoiceText = reply.replace(/[#*`_]/g, '');
    const audio = new Audio(`/api/ai/tts?text=${encodeURIComponent(cleanVoiceText)}&voice=uz-UZ-SardorNeural`);
    audio.play().catch(e => console.warn(e));
  })
  .catch(err => {
    console.error(err);
    if (box) {
      box.innerHTML = `<span style="color:#ef4444">⚠️ Xatolik yuz berdi. Iltimos qaytadan urinib ko'ring.</span>`;
    }
  });
}

function completeDeutschLesson(topicId, xpReward) {
  const dp = typeof getDeutschProgress === 'function' ? getDeutschProgress() : {};
  const key = `${curDeutschLevel}_${topicId}`;
  dp[key] = { passed: true, score: 5, total: 5, at: new Date().toISOString() };
  if (typeof saveDeutschProgress === 'function') {
    saveDeutschProgress(dp);
  } else {
    localStorage.setItem('edubot_deutsch_prog', JSON.stringify(dp));
  }

  if (typeof recordServerXP === 'function') {
    recordServerXP(xpReward || 50, 'course', `Deutsch AI Lehrer: ${curDeutschLevel} Mavzu ${topicId}`);
  }

  const badge = document.getElementById('deutschLessonStatusBadge');
  if (badge) {
    badge.innerHTML = '✅ O\'zlashtirildi';
    badge.style.color = '#00f59b';
    badge.style.background = 'rgba(0,245,155,0.15)';
    badge.style.borderColor = 'rgba(0,245,155,0.4)';
  }

  const successBanner = document.getElementById('deutschCompleteSuccessBanner');
  if (successBanner) {
    successBanner.style.display = 'block';
  }

  if (typeof playSuccessSound === 'function') playSuccessSound();
}

function goToNextDeutschTopic(currentTopicId) {
  const lData = DEUTSCH_LEVELS[curDeutschLevel];
  if (!lData) return;
  const next = (lData.topics || []).find(t => t.id === currentTopicId + 1);
  if (next) {
    openDeutschTopic(curDeutschLevel, next.id);
  } else {
    renderDeutschTopics(curDeutschLevel);
  }
}

// =========================================================================
// 2. STUDIO QUALITY AI VOICE ENGINE (DEUTSCH AUDIO TUTOR)
// =========================================================================
const DeutschAudioTutor = {
  currentTopic: null,
  segments: [],
  currentIndex: 0,
  isPlaying: false,
  audio: null,
  playbackRate: 1.0,
  preloadedAudio: new Map(),

  // Generate or retrieve timeline segments for any topic
  getTimeline: function(topic) {
    if (!topic) return [];
    const b = topic.boardData || {};
    
    // Topic 1 ("Der einfache Satz") custom handcrafted rich pedagogical timeline
    if (topic.id === 1 && topic.level === 'A1') {
      return [
        {
          id: 'intro',
          lang: 'uz',
          text: "Assalomu alaykum! Bugungi darsimizda nemis tilining poydevori bo'lgan «Der einfache Satz» — oddiy gap tuzilishini o'rganamiz.",
          targetId: 'deutsch_board_sec_1'
        },
        {
          id: 'formula',
          lang: 'uz',
          text: "Oddiy gapning minimal grammatik o'zagi ikkita bosh bo'lakdan iborat: Subjekt ya'ni Ega, va Prädikat ya'ni Kesim.",
          targetId: 'deutsch_board_formula_box'
        },
        {
          id: 'subjekt-uz',
          lang: 'uz',
          text: "Ega harakatni bajaruvchi shaxs yoki narsadir. U «Wer?» kim yoki «Was?» nima so'rog'iga javob beradi va doimo Bosh kelishikda — Nominativda turadi.",
          targetId: 'deutsch_board_subjekt_sec'
        },
        {
          id: 'ex-schueler',
          lang: 'de',
          text: "Der Schüler lernt.",
          subtitleUz: "O'quvchi o'rganmoqda. Ega: der Schüler.",
          targetId: 'deutsch_board_ex_schueler'
        },
        {
          id: 'praedikat-uz',
          lang: 'uz',
          text: "Kesim esa eganing harakati yoki holatini ifodalaydi. U shaxs va sonda ega bilan to'liq moslashadi.",
          targetId: 'deutsch_board_praedikat_sec'
        },
        {
          id: 'ex-lehrer',
          lang: 'de',
          text: "Der Lehrer erklärt.",
          subtitleUz: "O'qituvchi tushuntirmoqda. Kesim: erklärt.",
          targetId: 'deutsch_board_ex_lehrer'
        },
        {
          id: 'unerweitert-uz',
          lang: 'uz',
          text: "Endi gap turlariga qaraymiz. Agar gapda faqat ega va kesim bo'lsa, bu yoyiqsiz oddiy gap — Der un-erweiterte Satz deyiladi.",
          targetId: 'deutsch_board_unerweitert_sec'
        },
        {
          id: 'ex-sonne',
          lang: 'de',
          text: "Die Sonne scheint. Das Kind schläft.",
          subtitleUz: "Quyosh charoqlamoqda. Bola uxlamoqda.",
          targetId: 'deutsch_board_ex_sonne'
        },
        {
          id: 'erweitert-uz',
          lang: 'uz',
          text: "Agar gapga to'ldiruvchi, hol yoki aniqlovchi kabi ikkinchi darajali bo'laklar qo'shilsa, bu yoyiq oddiy gap — Der erweiterte Satz bo'ladi.",
          targetId: 'deutsch_board_erweitert_sec'
        },
        {
          id: 'ex-student',
          lang: 'de',
          text: "Der Student liest ein interessantes Buch.",
          subtitleUz: "Talaba qiziqarli kitob o'qiyapti.",
          targetId: 'deutsch_board_ex_student'
        },
        {
          id: 'table-uz',
          lang: 'uz',
          text: "Doskadagi qiyosiy jadvalga qarang: Ega, kesim va ikkinchi darajali bo'laklarning pozitsiyalari aniq ko'rsatilgan.",
          targetId: 'deutsch_board_table_sec'
        },
        {
          id: 'note-uz',
          lang: 'uz',
          text: "Barakalla! Ushbu qoidalarni daftaringizga ko'chirib yozing va keyingi oynadagi mashqlarni yechishga o'ting!",
          targetId: 'deutsch_board_note'
        }
      ];
    }

    // Topic 27 ("Die Präpositionen mit dem Dativ") - Exact words from the user's video!
    if ((topic.id === 27 && topic.level === 'A1') || (topic.title && topic.title.includes('Dativ'))) {
      return [
        {
          id: 'dativ-intro',
          lang: 'uz',
          text: "Endi die otlari. Ular Dativda der bo'ladi. Ehtiyot bo'ling: bu o'sha erkak der emas. Bu ayol otlarining Dativ shakli, ma'nosi boshqa. Die Mutter — ona. Dativda: der Mutter. Men onaga gullar sovg'a qilaman.",
          targetId: 'deutsch-rule-0'
        },
        {
          id: 'dativ-ex-1',
          lang: 'de',
          text: "Ich schenke der Mutter Blumen.",
          subtitleUz: "Men onaga gullar sovg'a qilaman.",
          targetId: 'deutsch-table-row-0'
        },
        {
          id: 'dativ-frau',
          lang: 'uz',
          text: "Yana: die Frau — ayol. Men ayolga yordam beraman:",
          targetId: 'deutsch-table-row-1'
        },
        {
          id: 'dativ-ex-2',
          lang: 'de',
          text: "Ich helfe der Frau.",
          subtitleUz: "Men ayolga yordam beraman.",
          targetId: 'deutsch-table-row-1'
        },
        {
          id: 'dativ-zeigen',
          lang: 'uz',
          text: "Va jadvaldagi: zeigen — ko'rsatmoq. Men do'stimga uyni ko'rsataman:",
          targetId: 'deutsch-table-sec'
        },
        {
          id: 'dativ-ex-3',
          lang: 'de',
          text: "Ich zeige der Freundin das Haus.",
          subtitleUz: "Men do'stimga uyni ko'rsataman.",
          targetId: 'deutsch-table-sec'
        },
        {
          id: 'dativ-note',
          lang: 'uz',
          text: "Daftaringizga jadvalni ko'chirib oling: Dativda der va das ikkalasi dem ga, die esa der ga aylanadi!",
          targetId: 'deutsch-note-box'
        }
      ];
    }

    // Dynamic builder for all other 83 topics!
    const segs = [];
    // 1. Intro in Uzbek
    segs.push({
      id: 'intro',
      lang: 'uz',
      text: b.voiceScriptUz || `${topic.titleUz || topic.title} mavzusini tahlil qilamiz. Asosiy qoidalarga diqqat bering.`,
      targetId: 'deutsch-headline-sec'
    });

    // 2. Rules & Examples
    if (b.ruleSections && b.ruleSections.length > 0) {
      b.ruleSections.forEach((sec, sIdx) => {
        segs.push({
          id: `rule-${sIdx}`,
          lang: 'uz',
          text: `${sec.title}. ${sec.explanation || ''} ${sec.formula ? `Formulasi: ${sec.formula}` : ''}`.trim(),
          targetId: `deutsch-rule-${sIdx}`
        });

        if (sec.examples && sec.examples.length > 0) {
          sec.examples.forEach((ex, eIdx) => {
            segs.push({
              id: `ex-${sIdx}-${eIdx}`,
              lang: 'de',
              text: ex.de,
              subtitleUz: ex.uz || '',
              targetId: `deutsch-ex-${sIdx}-${eIdx}`
            });
          });
        }
      });
    }

    // 3. Table rows
    if (b.tableRows && b.tableRows.length > 0) {
      segs.push({
        id: 'table-intro',
        lang: 'uz',
        text: "Qiyosiy jadvaldagi asosiy o'zgarishlarga qaraymiz:",
        targetId: 'deutsch-table-sec'
      });
      b.tableRows.slice(0, 3).forEach((row, rIdx) => {
        const nemischa = row[2] || row[1] || '';
        const uzbekcha = row[3] || row[2] || '';
        if (nemischa) {
          segs.push({
            id: `row-${rIdx}`,
            lang: 'de',
            text: nemischa,
            subtitleUz: uzbekcha,
            targetId: `deutsch-table-row-${rIdx}`
          });
        }
      });
    }

    // 4. Concluding German sentence
    if (b.voiceScriptDe) {
      segs.push({
        id: 'concl-de',
        lang: 'de',
        text: b.voiceScriptDe,
        subtitleUz: "Namunaviy nemischa gap",
        targetId: 'deutsch-table-sec'
      });
    }

    // 5. Note
    if (b.notebookNote) {
      segs.push({
        id: 'note',
        lang: 'uz',
        text: b.notebookNote.replace(/^[📖📝\s]+/, ''),
        targetId: 'deutsch-note-box'
      });
    }

    return segs;
  },

  initForTopic: function(topic) {
    this.stop();
    this.currentTopic = topic;
    this.segments = this.getTimeline(topic);
    this.currentIndex = 0;
    this.updateUI();
  },

  togglePlay: function() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  },

  play: function() {
    if (!this.segments || this.segments.length === 0) {
      if (this.currentTopic) this.segments = this.getTimeline(this.currentTopic);
      if (!this.segments || this.segments.length === 0) return;
    }
    this.isPlaying = true;
    this.playSegment(this.currentIndex);
  },

  pause: function() {
    this.isPlaying = false;
    if (this.audio) {
      this.audio.pause();
    }
    this.updateUI();
  },

  stop: function() {
    this.isPlaying = false;
    if (this.audio) {
      this.audio.pause();
      this.audio = null;
    }
    this.clearHighlights();
    this.updateUI();
  },

  prev: function() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
      if (this.isPlaying) this.playSegment(this.currentIndex);
      else this.updateUI();
    }
  },

  next: function() {
    if (this.currentIndex < this.segments.length - 1) {
      this.currentIndex++;
      if (this.isPlaying) this.playSegment(this.currentIndex);
      else this.updateUI();
    } else {
      this.stop();
    }
  },

  seek: function(idx) {
    if (idx >= 0 && idx < this.segments.length) {
      this.currentIndex = idx;
      if (this.isPlaying) this.playSegment(this.currentIndex);
      else this.updateUI();
    }
  },

  cycleSpeed: function() {
    const speeds = [0.8, 1.0, 1.25];
    const curIdx = speeds.indexOf(this.playbackRate);
    this.playbackRate = speeds[(curIdx + 1) % speeds.length];
    if (this.audio) this.audio.playbackRate = this.playbackRate;
    const btn = document.getElementById('deutschSpeedBtn');
    if (btn) btn.textContent = `${this.playbackRate}x`;
  },

  playSegment: function(idx) {
    if (idx < 0 || idx >= this.segments.length) {
      this.stop();
      return;
    }
    this.currentIndex = idx;
    const seg = this.segments[idx];
    const voice = seg.lang === 'de' ? 'de-DE-KatjaNeural' : 'uz-UZ-MadinaNeural';
    const audioUrl = `/api/ai/tts?text=${encodeURIComponent(seg.text)}&voice=${encodeURIComponent(voice)}`;

    if (this.audio) {
      this.audio.pause();
      this.audio = null;
    }

    this.audio = new Audio(audioUrl);
    this.audio.playbackRate = this.playbackRate;

    this.highlightTarget(seg.targetId);
    this.updateUI(seg);

    // Preload next segment
    if (idx + 1 < this.segments.length) {
      const nextSeg = this.segments[idx + 1];
      const nextVoice = nextSeg.lang === 'de' ? 'de-DE-KatjaNeural' : 'uz-UZ-MadinaNeural';
      const nextUrl = `/api/ai/tts?text=${encodeURIComponent(nextSeg.text)}&voice=${encodeURIComponent(nextVoice)}`;
      const pre = new Audio();
      pre.preload = 'auto';
      pre.src = nextUrl;
      this.preloadedAudio.set(idx + 1, pre);
    }

    this.audio.onended = () => {
      if (this.isPlaying) {
        this.next();
      }
    };

    this.audio.onerror = (e) => {
      console.warn('[Deutsch TTS Error, fallback to speech synthesis]', e);
      if (window.speechSynthesis) {
        const utt = new SpeechSynthesisUtterance(seg.text);
        utt.lang = seg.lang === 'de' ? 'de-DE' : 'ru-RU';
        utt.rate = this.playbackRate;
        utt.onend = () => {
          if (this.isPlaying) this.next();
        };
        window.speechSynthesis.speak(utt);
      } else {
        setTimeout(() => { if (this.isPlaying) this.next(); }, 2500);
      }
    };

    const p = this.audio.play();
    if (p && p.catch) {
      p.catch(err => {
        console.warn('Audio play prevented or interrupted:', err);
      });
    }
  },

  highlightTarget: function(targetId) {
    this.clearHighlights();
    if (!targetId) return;
    const el = document.getElementById(targetId);
    if (el) {
      el.classList.add('deutsch-active-step');
      
      // Move floating avatar pointer
      let avatar = document.getElementById('deutschActiveAvatar');
      if (!avatar) {
        avatar = document.createElement('span');
        avatar.id = 'deutschActiveAvatar';
        avatar.className = 'deutsch-ai-pointer-avatar';
        avatar.innerHTML = '🖊️🤖 Frau Schmidt';
      }
      el.appendChild(avatar);

      // Smooth scroll if needed
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  },

  clearHighlights: function() {
    document.querySelectorAll('.deutsch-active-step').forEach(el => {
      el.classList.remove('deutsch-active-step');
    });
    const avatar = document.getElementById('deutschActiveAvatar');
    if (avatar && avatar.parentNode) {
      avatar.parentNode.removeChild(avatar);
    }
  },

  updateUI: function(currentSeg) {
    // 1. Compact Top Bar UI
    const audioBtn = document.getElementById('deutschAudioPlayBtn');
    if (audioBtn) {
      audioBtn.innerHTML = this.isPlaying
        ? `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1.5"/><rect x="14" y="5" width="4" height="14" rx="1.5"/></svg> <span>⏸ To'xtatish</span>`
        : `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z"/></svg> <span>▶ Ovozli Dars</span>`;
      audioBtn.title = this.isPlaying ? "Pauza" : "Darsni eshitish";
    }

    const wave = document.getElementById('deutschAudioWave');
    if (wave) {
      wave.style.display = this.isPlaying ? 'inline-flex' : 'none';
    }

    // 2. Video Dock UI
    const dockIcon = document.getElementById('deutschDockPlayIcon');
    const dockLabel = document.getElementById('deutschDockPlayLabel');
    if (dockIcon) dockIcon.textContent = this.isPlaying ? '⏸' : '▶';
    if (dockLabel) dockLabel.textContent = this.isPlaying ? 'Pauza' : 'Ovozli Dars';

    const dockWave = document.getElementById('deutschDockSoundWave');
    if (dockWave) {
      dockWave.style.display = this.isPlaying ? 'inline-flex' : 'none';
    }

    const dockSub = document.getElementById('deutschDockSubtitle');
    if (dockSub) {
      if (currentSeg) {
        if (currentSeg.lang === 'de') {
          dockSub.innerHTML = `
            🇩🇪 <strong style="color:#38bdf8">DE:</strong> <span style="color:#ffffff;font-weight:700">${currentSeg.text}</span>
            ${currentSeg.subtitleUz ? `<span style="color:#94a3b8;font-size:0.84rem;margin-left:8px">— ${currentSeg.subtitleUz}</span>` : ''}
          `;
        } else {
          dockSub.innerHTML = `
            🗣️ <strong style="color:#00f59b">Frau Schmidt:</strong> <span style="color:#f1f5f9">${currentSeg.text}</span>
          `;
        }
      } else {
        dockSub.innerHTML = `
          🗣️ <strong style="color:#00f59b">Frau Schmidt:</strong> Darsni tinglash uchun «▶ Ovozli Dars» tugmasini bosing yoki istalgan gap ustiga bosing.
        `;
      }
    }

    const dockStepCounter = document.getElementById('deutschDockStepCounter');
    if (dockStepCounter && this.segments.length > 0) {
      dockStepCounter.textContent = `${this.currentIndex + 1} / ${this.segments.length}`;
    }

    const scrubberFill = document.getElementById('deutschScrubberFill');
    if (scrubberFill && this.segments.length > 0) {
      const pct = Math.round(((this.currentIndex + 1) / this.segments.length) * 100);
      scrubberFill.style.width = `${pct}%`;
    }

    // Backward compatibility with older dock controls if present
    const playBtn = document.getElementById('deutschPlayMasterBtn');
    if (playBtn) {
      playBtn.innerHTML = this.isPlaying
        ? `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1.5"/><rect x="14" y="5" width="4" height="14" rx="1.5"/></svg>`
        : `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z"/></svg>`;
    }
  }
};

function handleScrubberClick(e) {
  const bar = e.currentTarget;
  const rect = bar.getBoundingClientRect();
  const clickX = e.clientX - rect.left;
  const ratio = Math.max(0, Math.min(1, clickX / rect.width));
  const total = DeutschAudioTutor.segments.length;
  if (total > 0) {
    const targetIdx = Math.round(ratio * (total - 1));
    DeutschAudioTutor.seek(targetIdx);
  }
}

function toggleDeutschBoardTheme() {
  const board = document.getElementById('deutschNotebookBoard');
  if (!board) return;
  const isLight = board.classList.toggle('light-mode');
  localStorage.setItem('edubot_deutsch_light', isLight ? '1' : '0');
  const icon = document.getElementById('deutschThemeIcon');
  const label = document.getElementById('deutschThemeLabel');
  if (icon) icon.textContent = isLight ? '☀️' : '🌙';
  if (label) label.textContent = isLight ? 'Kunduzgi daftar' : 'Tungi doska';
}

function submitDockAsk() {
  const inp = document.getElementById('deutschDockAskInput');
  if (!inp) return;
  const q = inp.value.trim();
  if (!q) return;
  inp.value = '';
  quickAskLesson(q);
}

function quickAskDeutsch(question) {
  const subEl = document.getElementById('deutschFloatingSubtitle');
  if (subEl) {
    subEl.innerHTML = `
      <span class="deutsch-sub-badge uz">🤖 Frau Schmidt</span>
      <span style="color:#38bdf8">Javob tayyorlanmoqda: «${question}»...</span>
    `;
  }
  
  const lData = DEUTSCH_LEVELS[curDeutschLevel];
  const topic = lData ? (lData.topics || []).find(t => t.id === curDeutschTopicId) : null;
  const topicContext = topic ? `${topic.title} (${topic.titleUz})` : 'Nemis tili';

  fetch('/api/ai/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      messages: [
        {
          role: 'system',
          content: `Siz tajribali, mehrli va nufuzli nemis tili o'qituvchisisiz (Frau Schmidt). Hozirgi dars mavzusi: ${topicContext}. O'quvchining savoliga qisqa (2-3 jumla), aniq, misollar bilan va miyaga muhrlanadigan darajada ravon o'zbek tilida tushuntiring. Nemischa gaplarni alohida qilib yozing.`
        },
        { role: 'user', content: question }
      ]
    })
  })
  .then(res => res.json())
  .then(data => {
    const reply = data.reply || data.message || "Tushunarli qoida!";
    if (subEl) {
      subEl.innerHTML = `
        <span class="deutsch-sub-badge uz">🤖 AI Ustoz</span>
        <span style="color:#f8fafc">${reply}</span>
      `;
    }
    const cleanVoiceText = reply.replace(/[#*`_]/g, '');
    const audio = new Audio(`/api/ai/tts?text=${encodeURIComponent(cleanVoiceText)}&voice=uz-UZ-SardorNeural`);
    audio.play().catch(e => console.warn(e));
  })
  .catch(err => {
    console.error(err);
    if (subEl) {
      subEl.innerHTML = `
        <span class="deutsch-sub-badge uz">⚠️ Xatolik</span>
        <span style="color:#ef4444">Savolga javob olishda xatolik yuz berdi.</span>
      `;
    }
  });
}

// Backward compatibility & word speaker
function playDeutschSpeech() {
  DeutschAudioTutor.togglePlay();
}

function stopDeutschSpeech() {
  DeutschAudioTutor.stop();
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
}

function speakGermanWord(word) {
  if (!word) return;
  const clean = word.split(',')[0].replace(/^(der|die|das)\s+/i, '').trim();
  const voice = 'de-DE-ConradNeural';
  const audio = new Audio(`/api/ai/tts?text=${encodeURIComponent(clean || word)}&voice=${voice}`);
  audio.play().catch(e => {
    console.warn('Fallback to speech synthesis:', e);
    if (window.speechSynthesis) {
      const utt = new SpeechSynthesisUtterance(word);
      utt.lang = 'de-DE';
      window.speechSynthesis.speak(utt);
    }
  });
}

// TAB 2: TESTLAR VA MASHQLAR
function initDeutschQuiz(topic) {
  const container = document.getElementById('deutschQuizContainer');
  if (!container) return;

  curDeutschQuiz = {
    level: curDeutschLevel,
    topicId: topic.id,
    qIdx: 0,
    score: 0,
    questions: topic.questions || [],
    answered: false
  };

  renderCurrentDeutschQuizQuestion();
}

function renderCurrentDeutschQuizQuestion() {
  const container = document.getElementById('deutschQuizContainer');
  if (!container || !curDeutschQuiz) return;

  const { qIdx, questions, score } = curDeutschQuiz;
  if (qIdx >= questions.length) {
    finishDeutschQuiz();
    return;
  }

  const q = questions[qIdx];
  const total = questions.length;

  container.innerHTML = `
    <div style="background:rgba(15,23,42,0.85);border:1px solid rgba(255,255,255,0.09);border-radius:20px;padding:28px;max-width:750px;margin:0 auto;box-shadow:0 15px 40px rgba(0,0,0,0.4)">
      <!-- QUIZ HEADER -->
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
        <span style="font-size:0.8rem;font-weight:800;color:#38bdf8">SAVOL ${qIdx + 1} / ${total}</span>
        <span style="font-size:0.8rem;font-weight:800;color:#00f59b">To'g'ri: ${score}</span>
      </div>

      <!-- PROGRESS BAR -->
      <div style="width:100%;height:6px;background:rgba(255,255,255,0.08);border-radius:10px;margin-bottom:24px;overflow:hidden">
        <div style="width:${Math.round(((qIdx) / total) * 100)}%;height:100%;background:#38bdf8;transition:width .3s ease"></div>
      </div>

      <!-- QUESTION TEXT -->
      <h3 style="font-size:1.25rem;font-weight:900;color:#f8fafc;margin-bottom:24px;line-height:1.45">
        ${q.q}
      </h3>

      <!-- OPTIONS -->
      <div id="deutschQuizOpts" style="display:grid;grid-template-columns:1fr;gap:12px;margin-bottom:20px">
        ${q.opts.map((opt, oIdx) => `
          <button class="pro-mistake-opt neutral" onclick="selectDeutschQuizAnswer(${oIdx})" 
                  style="cursor:pointer;width:100%;text-align:left;font-size:0.92rem;font-weight:700">
            <span class="pro-opt-indicator" style="background:rgba(255,255,255,0.08);color:#cbd5e1">${String.fromCharCode(65 + oIdx)}</span>
            <span>${opt}</span>
          </button>
        `).join('')}
      </div>

      <!-- FEEDBACK & NEXT BUTTON -->
      <div id="deutschQuizFeedback" style="display:none;margin-top:16px"></div>
    </div>
  `;
}

function selectDeutschQuizAnswer(selectedIdx) {
  if (!curDeutschQuiz || curDeutschQuiz.answered) return;
  curDeutschQuiz.answered = true;

  const { qIdx, questions } = curDeutschQuiz;
  const q = questions[qIdx];
  const isCorrect = selectedIdx === q.ans;
  if (isCorrect) curDeutschQuiz.score++;

  const optBtns = document.querySelectorAll('#deutschQuizOpts button');
  optBtns.forEach((btn, idx) => {
    btn.style.cursor = 'default';
    if (idx === q.ans) {
      btn.className = 'pro-mistake-opt correct';
    } else if (idx === selectedIdx && !isCorrect) {
      btn.className = 'pro-mistake-opt wrong';
    }
  });

  const fb = document.getElementById('deutschQuizFeedback');
  if (fb) {
    fb.style.display = 'block';
    fb.innerHTML = `
      <div style="background:${isCorrect ? 'rgba(0,245,155,0.1)' : 'rgba(239,68,68,0.1)'};border:1px solid ${isCorrect ? 'rgba(0,245,155,0.3)' : 'rgba(239,68,68,0.3)'};border-radius:12px;padding:12px 16px;margin-bottom:14px;color:${isCorrect ? '#00f59b' : '#fca5a5'};font-size:0.88rem;display:flex;align-items:center;gap:10px">
        <span>${isCorrect ? '🎉 To\'g\'ri javob!' : '❌ Noto\'g\'ri!'}</span>
        <span style="color:#e2e8f0;font-size:0.82rem">${q.hint || ''}</span>
      </div>
      <button class="deutsch-voice-btn" style="width:100%;justify-content:center" onclick="nextDeutschQuizQuestion()">
        ${qIdx + 1 < questions.length ? 'Keyingi Savol ➔' : 'Natijani Ko\'rish 🏆'}
      </button>
    `;
  }
}

function nextDeutschQuizQuestion() {
  if (!curDeutschQuiz) return;
  curDeutschQuiz.qIdx++;
  curDeutschQuiz.answered = false;
  renderCurrentDeutschQuizQuestion();
}

function finishDeutschQuiz() {
  const container = document.getElementById('deutschQuizContainer');
  if (!container || !curDeutschQuiz) return;

  const { level, topicId, score, questions } = curDeutschQuiz;
  const total = questions.length;
  const passed = score >= Math.ceil(total * 0.7);

  const dp = typeof getDeutschProgress === 'function' ? getDeutschProgress() : {};
  const prevProg = dp[`${level}_${topicId}`];
  let xpAwarded = 0;

  if (passed && (!prevProg || !prevProg.passed)) {
    xpAwarded = 50;
    if (typeof recordServerXP === 'function') {
      recordServerXP(50, 'deutsch', `Deutsch: ${level} Mavzu ${topicId}`);
    }
  }

  if (typeof saveDeutschProgress === 'function') {
    dp[`${level}_${topicId}`] = {
      passed: passed || (prevProg ? prevProg.passed : false),
      score,
      total,
      updatedAt: new Date().toISOString()
    };
    saveDeutschProgress(dp);
  }

  container.innerHTML = `
    <div style="background:rgba(15,23,42,0.9);border:1.5px solid ${passed ? 'rgba(0,245,155,0.4)' : 'rgba(239,68,68,0.3)'};border-radius:24px;padding:36px;max-width:650px;margin:0 auto;text-align:center;box-shadow:0 15px 45px rgba(0,0,0,0.5)">
      <div style="font-size:3.5rem;margin-bottom:12px">${passed ? '🏆' : '📚'}</div>
      <h2 style="font-size:1.8rem;font-weight:950;color:#f8fafc;margin-bottom:6px">
        ${passed ? 'Mavzu Muvaffaqiyatli O\'zlashtirildi!' : 'Yana Bir Bor Mashq Qiling!'}
      </h2>
      <div style="font-size:0.92rem;color:#94a3b8;margin-bottom:18px">
        Siz ${total} ta savoldan <strong style="color:${passed ? '#00f59b' : '#ef4444'}">${score} tasiga</strong> to'g'ri javob berdingiz.
      </div>

      ${xpAwarded > 0 ? `
        <div style="display:inline-flex;align-items:center;gap:8px;padding:8px 18px;background:rgba(0,245,155,0.15);border:1px solid rgba(0,245,155,0.4);border-radius:14px;color:#00f59b;font-weight:900;font-size:1.1rem;margin-bottom:20px">
          ⚡ +${xpAwarded} XP Hisobingizga Qo'shildi!
        </div>
      ` : ''}

      <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;margin-top:20px">
        <button class="deutsch-voice-btn" onclick="initDeutschQuiz(DEUTSCH_LEVELS['${level}'].topics.find(t=>t.id===${topicId}))">
          🔄 Qayta Yechish
        </button>
        <button class="dash-course-chip-btn" style="padding:10px 18px;font-size:0.88rem" onclick="switchDeutschTab('vocab')">
          🧠 Lug'atlarga O'tish ➔
        </button>
      </div>
    </div>
  `;

  if (typeof updateUI === 'function') updateUI();
}

// TAB 3: LUG'AT & AI BILAN YODLASH
function renderDeutschVocabTab(topic) {
  const vocab = topic.vocabulary || [];
  return `
    <div style="margin-bottom:20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px">
      <div>
        <h3 style="font-size:1.2rem;font-weight:900;color:#f8fafc;margin-bottom:2px">Mavzu Lug'ati va Talaffuz:</h3>
        <p style="font-size:0.82rem;color:#94a3b8">Har bir so'zning artikli, ko'pligi va jonli talaffuzi (de-DE) bilan yodlang.</p>
      </div>
      <button class="dash-course-chip-btn" onclick="speakGermanWord('${encodeURIComponent(vocab.map(v=>v.word).join('. '))}')">
        🔊 Barcha so'zlarni eshitish
      </button>
    </div>

    <div class="deutsch-vokabel-grid">
      ${vocab.map(v => {
        const art = (v.article || '').toLowerCase();
        const artClass = art === 'der' ? 'der' : (art === 'die' ? 'die' : (art === 'das' ? 'das' : ''));
        return `
          <div class="deutsch-vokabel-card">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
                ${artClass ? `<span class="vokabel-article-tag ${artClass}">${v.article.toUpperCase()}</span>` : '<span></span>'}
                <button onclick="speakGermanWord('${v.word}')" style="background:none;border:none;color:#38bdf8;cursor:pointer;font-size:1.1rem" title="Talaffuzni tinglash">
                  🔊
                </button>
              </div>

              <div style="font-size:1.2rem;font-weight:900;color:#f8fafc;margin-bottom:2px">
                ${v.word}
              </div>

              ${v.plural ? `<div style="font-size:0.75rem;color:#94a3b8;font-family:monospace;margin-bottom:6px">Ko'pligi: ${v.plural}</div>` : ''}

              <div style="font-size:0.92rem;color:#00f59b;font-weight:700">
                ${v.uz}
              </div>
            </div>

            ${v.example ? `
              <div style="background:rgba(255,255,255,0.03);border-radius:10px;padding:8px 12px;font-size:0.78rem;color:#cbd5e1;margin-top:6px;border-left:2px solid #38bdf8">
                <div><em>"${v.example}"</em></div>
              </div>
            ` : ''}
          </div>
        `;
      }).join('')}
    </div>
  `;
}

// TAB 4: AI LEHRER SAVOL-JAVOB
function renderDeutschAITab(topic) {
  return `
    <div style="background:rgba(15,23,42,0.85);border:1px solid rgba(192,132,252,0.3);border-radius:22px;padding:26px;max-width:850px;margin:0 auto">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px">
        <div style="width:46px;height:46px;border-radius:12px;background:rgba(192,132,252,0.18);display:flex;align-items:center;justify-content:center;font-size:1.5rem">
          👩‍🏫
        </div>
        <div>
          <h3 style="font-size:1.2rem;font-weight:900;color:#f8fafc;margin-bottom:2px">AI Lehrer dan So'rang (C1/C2 Konsultatsiya)</h3>
          <p style="font-size:0.8rem;color:#94a3b8">«${topic.title}» mavzusi bo'yicha tushunmagan savolingizni yozing, AI mukammal tushuntirib beradi.</p>
        </div>
      </div>

      <!-- PROMPT CHIPS -->
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px">
        <button class="dash-course-chip-btn" onclick="askDeutschAIQuick('Dativ va Akkusativ farqini sodda tushuntiring')">
          💡 Dativ va Akkusativ farqi
        </button>
        <button class="dash-course-chip-btn" onclick="askDeutschAIQuick('Ushbu mavzuga oid yana 3 ta hayotiy misol keltiring')">
          📝 3 ta yangi misol
        </button>
        <button class="dash-course-chip-btn" onclick="askDeutschAIQuick('Eng ko\\'p qilinadigan xatolar nimalardan iborat?')">
          ⚠️ Keng tarqalgan xatolar
        </button>
      </div>

      <div style="display:flex;gap:10px;margin-bottom:18px">
        <input type="text" id="deutschAIQuestionInput" placeholder="Savolingizni yozing (masalan: Nega bu yerda 'dem' ishlatildi?)..."
               style="flex:1;padding:12px 16px;background:rgba(0,0,0,0.5);border:1px solid rgba(255,255,255,0.12);border-radius:14px;color:#fff;font-size:0.9rem;outline:none"
               onkeydown="if(event.key==='Enter')askDeutschAICustom()" />
        <button class="deutsch-voice-btn" onclick="askDeutschAICustom()">
          So'rash 🚀
        </button>
      </div>

      <div id="deutschAIResponseBox" style="display:none;background:rgba(0,0,0,0.55);border:1px solid rgba(0,245,155,0.3);border-radius:16px;padding:20px;color:#e2e8f0;font-size:0.92rem;line-height:1.65">
      </div>
    </div>
  `;
}

function askDeutschAIQuick(promptText) {
  const input = document.getElementById('deutschAIQuestionInput');
  if (input) input.value = promptText;
  askDeutschAICustom();
}

async function askDeutschAICustom() {
  const input = document.getElementById('deutschAIQuestionInput');
  const box = document.getElementById('deutschAIResponseBox');
  if (!input || !box) return;

  const q = (input.value || '').trim();
  if (!q) return;

  box.style.display = 'block';
  box.innerHTML = `<div style="display:flex;align-items:center;gap:10px;color:#00d2ff"><span>⏳</span> AI Lehrer javob tayyorlamoqda...</div>`;

  try {
    const lData = DEUTSCH_LEVELS[curDeutschLevel];
    const topic = lData ? lData.topics.find(t => t.id === curDeutschTopicId) : null;
    const topicContext = topic ? `Mavzu: ${topic.title} (${curDeutschLevel} - ${topic.titleUz})` : '';

    const token = localStorage.getItem('edubot_token') || '';
    const res = await fetch('/api/ai/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token ? `Bearer ${token}` : ''
      },
      body: JSON.stringify({
        message: `Sen EduBot AI platformasining oliy toifali, C1/C2 darajasidagi nemis tili o'qituvchisisan (Deutsch AI Lehrer). Hozirgi ${topicContext}. O'quvchining savoli: "${q}". O'quvchiga o'zbek tilida juda aniq, sodda, professional, rang-barang misollar bilan va miyyasida muhrlanib qoladigan qilib tushuntirib ber!`
      })
    });

    if (res.ok) {
      const data = await res.json();
      const reply = data.reply || data.response || data.message || "Tushuntirish olindi.";
      box.innerHTML = `
        <div style="display:flex;align-items:center;gap:8px;font-weight:900;color:#00f59b;margin-bottom:10px">
          <span>👩‍🏫</span> Frau Schmidt (AI Lehrer):
        </div>
        <div style="line-height:1.7">${reply.replace(/\n/g, '<br/>')}</div>
      `;
    } else {
      box.innerHTML = `<div style="color:#ef4444">Javob olishda xatolik yuz berdi. Iltimos qaytadan urinib ko'ring.</div>`;
    }
  } catch (err) {
    box.innerHTML = `<div style="color:#ef4444">Serverga ulanishda xatolik yuz berdi.</div>`;
  }
}
