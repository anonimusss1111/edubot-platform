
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
    <button class="back-btn" onclick="backToCourses()">← Barcha Kurslar</button>

    <!-- HERO HEADER -->
    <div class="deutsch-hub-hero">
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:20px">
        <div style="flex:1;min-width:280px">
          <div style="display:inline-flex;align-items:center;gap:8px;padding:4px 12px;background:rgba(192,132,252,0.15);border:1px solid rgba(192,132,252,0.35);border-radius:12px;font-size:0.75rem;font-weight:800;color:#c084fc;margin-bottom:12px">
            <span>🇩🇪 DEUTSCH AKADEMIE</span> • <span>AI LEHRER PRO</span>
          </div>
          <h1 style="font-size:2.2rem;font-weight:950;color:#f8fafc;margin-bottom:10px;line-height:1.2;letter-spacing:-0.5px">
            Deutsch AI Lehrer
          </h1>
          <p style="color:#94a3b8;font-size:0.95rem;line-height:1.6;max-width:650px">
            A1 dan B2 gacha to'liq 85 ta grammatik mavzu! Katak doskada darslik, jonli ovozli AI ustoz, so'zlarni audio bilan yodlash va testlar orqali nemis tilini chuqur o'rganing.
          </p>
        </div>

        <div style="background:rgba(0,0,0,0.5);border:1px solid rgba(255,255,255,0.1);border-radius:18px;padding:16px 22px;min-width:220px;text-align:center">
          <div style="font-size:0.75rem;color:#94a3b8;font-weight:700">Umumiy O'zlashtirish</div>
          <div style="font-size:2rem;font-weight:950;color:#00f59b;margin:4px 0">${overallPct}%</div>
          <div style="font-size:0.78rem;color:#cbd5e1">${totalDoneAll} / ${totalTopicsAll} mavzu yakunlangan</div>
          <div style="width:100%;height:5px;background:rgba(255,255,255,0.08);border-radius:10px;margin-top:10px;overflow:hidden">
            <div style="width:${overallPct}%;height:100%;background:linear-gradient(90deg, #00d2ff, #00f59b);box-shadow:0 0 10px rgba(0,245,155,0.5)"></div>
          </div>
        </div>
      </div>

      <!-- 4 HIGHLIGHT METRICS -->
      <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(170px, 1fr));gap:12px;margin-top:24px;padding-top:20px;border-top:1px solid rgba(255,255,255,0.08)">
        <div style="display:flex;align-items:center;gap:10px">
          <div style="width:36px;height:36px;border-radius:10px;background:rgba(0,210,255,0.15);display:flex;align-items:center;justify-content:center;font-size:1.1rem">📐</div>
          <div>
            <div style="font-size:0.7rem;color:#94a3b8">Katak Doska</div>
            <div style="font-size:0.88rem;color:#f8fafc;font-weight:800">Video Uslubida</div>
          </div>
        </div>

        <div style="display:flex;align-items:center;gap:10px">
          <div style="width:36px;height:36px;border-radius:10px;background:rgba(0,245,155,0.15);display:flex;align-items:center;justify-content:center;font-size:1.1rem">🎙️</div>
          <div>
            <div style="font-size:0.7rem;color:#94a3b8">Ovozli AI Ustoz</div>
            <div style="font-size:0.88rem;color:#f8fafc;font-weight:800">Dona-dona nutq</div>
          </div>
        </div>

        <div style="display:flex;align-items:center;gap:10px">
          <div style="width:36px;height:36px;border-radius:10px;background:rgba(245,158,11,0.15);display:flex;align-items:center;justify-content:center;font-size:1.1rem">🧠</div>
          <div>
            <div style="font-size:0.7rem;color:#94a3b8">Lug'at Trenajyor</div>
            <div style="font-size:0.88rem;color:#f8fafc;font-weight:800">Audio talaffuz</div>
          </div>
        </div>

        <div style="display:flex;align-items:center;gap:10px">
          <div style="width:36px;height:36px;border-radius:10px;background:rgba(192,132,252,0.15);display:flex;align-items:center;justify-content:center;font-size:1.1rem">💡</div>
          <div>
            <div style="font-size:0.7rem;color:#94a3b8">C1/C2 Konsultatsiya</div>
            <div style="font-size:0.88rem;color:#f8fafc;font-weight:800">Chuqur tushuntirish</div>
          </div>
        </div>
      </div>
    </div>

    <!-- LEVEL SELECTION CARDS -->
    <div style="margin-bottom:16px">
      <h2 style="font-size:1.25rem;font-weight:900;color:#f8fafc;display:flex;align-items:center;gap:8px">
        <span>📚</span> O'rganish Bosqichini Tanlang:
      </h2>
    </div>

    <div class="deutsch-level-grid">
      ${levels.map(lvl => {
        const lData = DEUTSCH_LEVELS[lvl];
        const stat = levelStats[lvl];
        return `
          <div class="deutsch-level-card" onclick="renderDeutschTopics('${lvl}')" style="border-top:3px solid ${lData.color}">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
                <span style="font-size:1.8rem">${lData.icon}</span>
                <span style="padding:3px 9px;border-radius:8px;font-size:0.7rem;font-weight:800;background:rgba(255,255,255,0.06);color:${lData.color}">
                  ${lData.badge}
                </span>
              </div>
              <h3 style="font-size:1.3rem;font-weight:900;color:#f8fafc;margin-bottom:6px">${lData.title}</h3>
              <p style="font-size:0.82rem;color:#94a3b8;line-height:1.5">${lData.desc}</p>
            </div>

            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.78rem;font-weight:700;margin-bottom:6px">
                <span style="color:#cbd5e1">${stat.done} / ${stat.total} mavzu</span>
                <span style="color:${lData.color}">${stat.pct}%</span>
              </div>
              <div style="width:100%;height:6px;background:rgba(255,255,255,0.08);border-radius:10px;overflow:hidden">
                <div style="width:${stat.pct}%;height:100%;background:${lData.color};border-radius:10px;box-shadow:0 0 10px ${lData.color}"></div>
              </div>

              <button class="dash-course-chip-btn" style="width:100%;margin-top:14px;padding:8px 12px;justify-content:center;font-size:0.8rem" onclick="event.stopPropagation();renderDeutschTopics('${lvl}')">
                Mavzularni ko'rish (${stat.total} ta) ➔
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

  const lData = DEUTSCH_LEVELS[curDeutschLevel];
  if (!lData) return;
  const dp = typeof getDeutschProgress === 'function' ? getDeutschProgress() : {};

  const topics = lData.topics || [];
  const doneCnt = topics.filter(t => dp[`${curDeutschLevel}_${t.id}`] && dp[`${curDeutschLevel}_${t.id}`].passed).length;
  const pct = topics.length > 0 ? Math.round((doneCnt / topics.length) * 100) : 0;

  det.innerHTML = `
    <button class="back-btn" onclick="renderDeutschHub(document.getElementById('courseDetail'))">← Darajalar tanloviga qaytish</button>

    <!-- LEVEL HEADER -->
    <div style="background:rgba(15,23,42,0.85);border:1px solid rgba(255,255,255,0.09);border-radius:20px;padding:24px;margin-bottom:24px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px">
      <div style="display:flex;align-items:center;gap:14px">
        <div style="width:52px;height:52px;border-radius:14px;background:rgba(255,255,255,0.06);display:flex;align-items:center;justify-content:center;font-size:1.8rem;border:1.5px solid ${lData.color}40">
          ${lData.icon}
        </div>
        <div>
          <h2 style="font-size:1.5rem;font-weight:950;color:#f8fafc;margin-bottom:4px">${lData.title}</h2>
          <div style="color:#94a3b8;font-size:0.82rem">${topics.length} ta dars • O'zlashtirilgan: <strong style="color:${lData.color}">${doneCnt} ta (${pct}%)</strong></div>
        </div>
      </div>

      <div style="min-width:240px;flex:1;max-width:320px">
        <input type="text" id="deutschTopicSearch" placeholder="🔍 Mavzuni qidirish (masalan: Dativ, Präsens)..." 
               oninput="filterDeutschTopics(this.value)"
               style="width:100%;padding:10px 14px;background:rgba(0,0,0,0.45);border:1px solid rgba(255,255,255,0.12);border-radius:12px;color:#fff;font-size:0.84rem;outline:none" />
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
               onclick="openDeutschTopic('${curDeutschLevel}', ${t.id}, 'board')">
            
            <div style="display:flex;align-items:center;gap:14px;flex:1;min-width:0">
              <div style="width:36px;height:36px;border-radius:10px;background:rgba(255,255,255,0.05);display:flex;align-items:center;justify-content:center;font-size:1.1rem;font-weight:900;color:${t.color};flex-shrink:0">
                ${t.id}
              </div>
              <div style="min-width:0">
                <div style="font-weight:800;font-size:0.95rem;color:${isDone ? '#00f59b' : '#f8fafc'};display:flex;align-items:center;gap:8px">
                  <span>${t.title}</span>
                  ${isDone ? '<span style="font-size:0.75rem;color:#00f59b;background:rgba(0,245,155,0.12);padding:2px 6px;border-radius:6px">✓ O\'zlashtirildi</span>' : ''}
                </div>
                <div style="font-size:0.78rem;color:#94a3b8;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">
                  ${t.titleUz}
                </div>
              </div>
            </div>

            <div style="display:flex;align-items:center;gap:8px;flex-shrink:0">
              <span style="font-size:0.75rem;font-weight:800;color:#f59e0b;padding:3px 8px;background:rgba(245,158,11,0.1);border-radius:8px">
                +${t.xp} XP
              </span>
              <button class="dash-course-chip-btn" onclick="event.stopPropagation();openDeutschTopic('${curDeutschLevel}', ${t.id}, 'board')">
                Darsni ochish ➔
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
  curDeutschStage = initialStage || 1;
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
    <!-- TOP NAVIGATION & BREADCRUMBS -->
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:18px">
      <button class="back-btn" style="margin:0" onclick="renderDeutschTopics('${curDeutschLevel}')">
        ← ${curDeutschLevel} Mavzulariga qaytish
      </button>

      <div style="display:flex;align-items:center;gap:8px;font-size:0.82rem;color:#94a3b8">
        <span>${lData.title}</span> ➔ <strong style="color:#f8fafc">${topic.id}. ${topic.title}</strong>
      </div>
    </div>

    <!-- LESSON HERO STRIP -->
    <div style="background:rgba(15,23,42,0.85);border:1px solid rgba(255,255,255,0.08);border-radius:18px;padding:18px 22px;margin-bottom:18px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px">
      <div>
        <div style="display:inline-flex;align-items:center;gap:6px;font-size:0.74rem;font-weight:800;color:${topic.color};margin-bottom:4px">
          <span>${topic.icon}</span> <span>${curDeutschLevel} • ${topic.id}-MAVZU</span>
        </div>
        <h1 style="font-size:1.6rem;font-weight:950;color:#f8fafc;margin-bottom:4px;letter-spacing:-0.3px">${topic.title}</h1>
        <div style="font-size:0.88rem;color:#94a3b8">${topic.titleUz}</div>
      </div>

      <div style="display:flex;align-items:center;gap:10px">
        <span style="padding:6px 12px;background:rgba(245,158,11,0.12);border:1px solid rgba(245,158,11,0.3);border-radius:10px;font-size:0.78rem;font-weight:800;color:#f59e0b">
          🏆 +${topic.xp} XP
        </span>
        <span id="deutschLessonStatusBadge" style="padding:6px 12px;background:${isDone ? 'rgba(0,245,155,0.15)' : 'rgba(255,255,255,0.05)'};border:1px solid ${isDone ? 'rgba(0,245,155,0.4)' : 'rgba(255,255,255,0.1)'};border-radius:10px;font-size:0.78rem;font-weight:800;color:${isDone ? '#00f59b' : '#94a3b8'}">
          ${isDone ? '✅ O\'zlashtirildi' : '⚡ O\'rganilmoqda'}
        </span>
      </div>
    </div>

    <!-- COMPACT RESPONSIVE AUDIO BANNER (Frau Schmidt) -->
    <div class="deutsch-audio-banner">
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
        <button id="deutschAudioPlayBtn" class="deutsch-audio-btn" onclick="DeutschAudioTutor.togglePlay()" title="Ovozli darsni tinglash">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z"/></svg>
          <span id="deutschAudioPlayLabel">▶ Ovozli Darsni Eshitish</span>
        </button>

        <div id="deutschAudioWave" class="voice-wave-anim" style="display:none">
          <span class="voice-wave-bar"></span>
          <span class="voice-wave-bar"></span>
          <span class="voice-wave-bar"></span>
          <span class="voice-wave-bar"></span>
        </div>
      </div>

      <!-- Live Subtitle Display -->
      <div id="deutschAudioSubtitle" class="deutsch-audio-subtitle">
        🗣️ <strong>Frau Schmidt:</strong> Darsni tinglash uchun chapdagi «▶ Ovozli Dars» tugmasini bosing.
      </div>

      <div style="display:flex;align-items:center;gap:8px">
        <button id="deutschSpeedBtn" class="deutsch-speed-pill" onclick="DeutschAudioTutor.cycleSpeed()" title="Ovoz tezligi">1x</button>
        <span id="deutschAudioStepCounter" style="font-size:0.75rem;font-weight:800;color:#94a3b8;font-family:monospace">1 / 1</span>
      </div>
    </div>

    <!-- ======================================================== -->
    <!-- 3 TA BOSQICHLI OYNA BOSHQARUVI (STAGE STEPPER)           -->
    <!-- ======================================================== -->
    <div class="deutsch-stages-nav">
      <button id="stageBtn_1" class="deutsch-stage-tab ${curDeutschStage === 1 ? 'active' : ''}" onclick="switchDeutschStage(1)">
        <span class="stage-num">1</span>
        <div class="stage-text">
          <div class="stage-title">1-Oyna: Nazariya & Qoidalar</div>
          <div class="stage-sub">Kitobiy darslik • ⏱️ <span id="deutschLessonTimer">10:00</span></div>
        </div>
      </button>

      <div class="stage-divider-arrow">➔</div>

      <button id="stageBtn_2" class="deutsch-stage-tab ${curDeutschStage === 2 ? 'active' : ''}" onclick="switchDeutschStage(2)">
        <span class="stage-num">2</span>
        <div class="stage-text">
          <div class="stage-title">2-Oyna: Jadval & Lug'at</div>
          <div class="stage-sub">Gap bo'laklari & Yangi so'zlar</div>
        </div>
      </button>

      <div class="stage-divider-arrow">➔</div>

      <button id="stageBtn_3" class="deutsch-stage-tab ${curDeutschStage === 3 ? 'active' : ''}" onclick="switchDeutschStage(3)">
        <span class="stage-num">3</span>
        <div class="stage-text">
          <div class="stage-title">3-Oyna: Interaktiv Mashqlar</div>
          <div class="stage-sub">Puzzle, Gap-fill & 5 Test</div>
        </div>
      </button>
    </div>

    <!-- ======================================================== -->
    <!-- 📖 1-OYNA: ANIQ KITOBOY GRAMMATIKA NAZARIYASI (STAGE 1)   -->
    <!-- ======================================================== -->
    <div id="deutschStage_1" style="display:${curDeutschStage === 1 ? 'block' : 'none'}">
      <!-- 10-Minute Study Timer Strip -->
      <div class="deutsch-timer-strip">
        <div class="timer-display">
          <span class="timer-icon">⏱️</span>
          <div>
            <div class="timer-label">Darsni o'rganish vaqti (10 daqiqa):</div>
            <div class="timer-digits" id="deutschStage1Timer">10:00</div>
          </div>
        </div>

        <div style="flex:1;min-width:240px;font-size:0.86rem;color:#94a3b8;line-height:1.45">
          📖 Darslik qoidalarini diqqat bilan o'qib chiqing. Har bir qoida, formula va namunalar aniq berilgan.
        </div>

        <button id="stage1NextBtn" class="deutsch-next-stage-btn" onclick="switchDeutschStage(2)">
          2-Oyna: Jadval & Lug'atga o'tish ➔
        </button>
      </div>

      <!-- Compact High-Grade Textbook Page -->
      <div class="deutsch-textbook-page">
        <!-- Textbook Header -->
        <div style="border-bottom:1.5px solid rgba(255,255,255,0.1);padding-bottom:14px;margin-bottom:18px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">
          <div>
            <span style="font-size:0.75rem;font-weight:900;color:#38bdf8;letter-spacing:1px;text-transform:uppercase">
              🇩🇪 DEUTSCH ${curDeutschLevel} • SYNTAX (GAP TUZILISHI METODIKASI)
            </span>
            <h2 style="font-size:1.45rem;font-weight:950;color:#f8fafc;margin-top:2px">
              ${topic.id}. ${topic.title} — ${topic.titleUz}
            </h2>
          </div>
          <span style="padding:4px 10px;background:rgba(56,189,248,0.15);border:1px solid rgba(56,189,248,0.3);border-radius:8px;font-size:0.75rem;font-weight:800;color:#38bdf8">
            Darslik bobi №${topic.id}
          </span>
        </div>

        <!-- Section 1: Definition -->
        <div class="deutsch-book-sec">
          <div class="deutsch-sec-header">
            <span style="color:#38bdf8">①</span> Oddiy gap (Der einfache Satz) nima?
          </div>
          <p style="font-size:0.94rem;line-height:1.6;color:#cbd5e1;margin-bottom:8px">
            Nemis tilida <strong>oddiy gap</strong> (Der einfache Satz) bitta tugal fikrni ifodalaydi va tarkibida faqat <strong>bitta tuslangan fe'l (kesim - Prädikat)</strong> hamda unga bog'langan <strong>ega (Subjekt)</strong> va ikkinchi darajali bo'laklardan (to'ldiruvchi, hol) tashkil topadi.
          </p>
          <div class="deutsch-rule-pill">
            Oltin qolip: [ Ega (Subjekt) ] + [ Tuslangan Fe'l (Prädikat) ] + [ Ikkinchi darajali bo'laklar ]
          </div>
        </div>

        <!-- Section 2: Darak gapda so'z tartibi -->
        <div class="deutsch-book-sec">
          <div class="deutsch-sec-header">
            <span style="color:#fbbf24">②</span> 1-Qoida: Darak gapda so'z tartibi (Aussagesatz — Fe'lning II-o'rni!)
          </div>
          <p style="font-size:0.93rem;line-height:1.6;color:#cbd5e1;margin-bottom:10px">
            Nemis tilining eng qat'iy va buzilmas qonuni: <strong>Darak gapda tuslangan fe'l HAR DOIM 2-o'rinda (Position II)</strong> turishi shart!
          </p>

          <div style="margin-bottom:12px">
            <div style="font-size:0.88rem;font-weight:800;color:#38bdf8;margin-bottom:6px">A) To'g'ri tartib (Gerade Wortfolge):</div>
            <div class="deutsch-rule-pill">
              Formula: Subjekt (Position I) + FE'L (Position II) + Hol / To'ldiruvchi (Position III...)
            </div>
            <div class="deutsch-example-row">
              <span class="de-text">Ich lerne heute fleißig Deutsch.</span>
              <span class="uz-text">— Men bugun tirishqoqlik bilan nemis tilini o'rganyapman.</span>
              <button class="sound-btn" onclick="speakGermanWord('Ich lerne heute fleißig Deutsch.')" title="Talaffuz">🔊</button>
            </div>
          </div>

          <div>
            <div style="font-size:0.88rem;font-weight:800;color:#fbbf24;margin-bottom:6px">B) Teskari tartib (Inversion / Umgekehrte Wortfolge):</div>
            <div class="deutsch-rule-pill gold">
              Formula: Vaqt / O'rin holi (Position I) + FE'L (Position II) + Subjekt (Position III) + ...
            </div>
            <p style="font-size:0.88rem;line-height:1.55;color:#94a3b8;margin-bottom:8px">
              Nemis tilida gap boshiga vaqt (<em>Heute, Morgen, Jetzt</em>) yoki o'rin holi chiqsa ham, <strong>fe'l hech qachon 2-o'rnini o'zgartirmaydi</strong>! Ega esa darhol fe'ldan keyinga (3-o'ringa) suriladi:
            </p>
            <div class="deutsch-example-row">
              <span class="de-text">Heute lerne ich fleißig Deutsch.</span>
              <span class="uz-text">— Bugun men tirishqoqlik bilan nemis tilini o'rganyapman (fe'l yana 2-o'rinda!).</span>
              <button class="sound-btn" onclick="speakGermanWord('Heute lerne ich fleißig Deutsch.')" title="Talaffuz">🔊</button>
            </div>
            <div class="deutsch-example-row">
              <span class="de-text">Morgen fahren wir nach Berlin.</span>
              <span class="uz-text">— Ertaga biz Berlinga boramiz (fe'l: fahren doim 2-o'rinda).</span>
              <button class="sound-btn" onclick="speakGermanWord('Morgen fahren wir nach Berlin.')" title="Talaffuz">🔊</button>
            </div>
          </div>
        </div>

        <!-- Section 3: So'roq gaplarda so'z tartibi -->
        <div class="deutsch-book-sec">
          <div class="deutsch-sec-header">
            <span style="color:#00f59b">③</span> 2-Qoida: So'roq gaplarda so'z tartibi (Fragesätze)
          </div>
          
          <div style="margin-bottom:12px">
            <div style="font-size:0.88rem;font-weight:800;color:#38bdf8;margin-bottom:6px">A) Maxsus so'roq gap (W-Frage):</div>
            <div class="deutsch-rule-pill">
              Formula: W-So'z (Wer, Was, Wo, Wann, Wie...) + FE'L (Pos II) + Subjekt (Pos III) + ...?
            </div>
            <div class="deutsch-example-row">
              <span class="de-text">Was lernst du heute?</span>
              <span class="uz-text">— Bugun nima o'rganyapsan?</span>
              <button class="sound-btn" onclick="speakGermanWord('Was lernst du heute?')" title="Talaffuz">🔊</button>
            </div>
          </div>

          <div>
            <div style="font-size:0.88rem;font-weight:800;color:#00f59b;margin-bottom:6px">B) Umumiy so'roq gap (Ja/Nein-Frage — Qaror savoli):</div>
            <div class="deutsch-rule-pill emerald">
              Formula: FE'L (Position I) + Subjekt (Position II) + ...?
            </div>
            <p style="font-size:0.88rem;color:#94a3b8;margin-bottom:8px">
              So'roq olmoshi bo'lmaganda, <strong>fe'l birinchi o'ringa (Position I)</strong> chiqadi:
            </p>
            <div class="deutsch-example-row">
              <span class="de-text">Lernst du heute Deutsch?</span>
              <span class="uz-text">— Bugun nemis tili o'rganyapsanmi?</span>
              <button class="sound-btn" onclick="speakGermanWord('Lernst du heute Deutsch?')" title="Talaffuz">🔊</button>
            </div>
          </div>
        </div>

        <!-- Section 4: Buyruq gap -->
        <div class="deutsch-book-sec">
          <div class="deutsch-sec-header">
            <span style="color:#f43f5e">④</span> 3-Qoida: Buyruq gaplarda so'z tartibi (Imperativsatz)
          </div>
          <div class="deutsch-rule-pill" style="border-left-color:#f43f5e;color:#f43f5e">
            Formula: FE'L (Position I) + ... !
          </div>
          <p style="font-size:0.88rem;color:#94a3b8;margin-bottom:8px">
            Buyruq yoki iltimos gaplarida fe'l har doim gap boshida (Position I) turadi:
          </p>
          <div class="deutsch-example-row">
            <span class="de-text">Lerne fleißig Deutsch!</span>
            <span class="uz-text">— Nemis tilini qunt bilan o'rgan!</span>
            <button class="sound-btn" onclick="speakGermanWord('Lerne fleißig Deutsch!')" title="Talaffuz">🔊</button>
          </div>
        </div>

        <!-- Section 5: Golden Rule Comparison -->
        <div style="background:rgba(245,158,11,0.08);border:1.5px solid rgba(245,158,11,0.3);border-radius:14px;padding:16px 20px;margin-bottom:20px">
          <div style="font-size:1.05rem;font-weight:900;color:#fbbf24;display:flex;align-items:center;gap:8px;margin-bottom:6px">
            <span>⚡</span> Oltin Qoida: O'zbek tili va Nemis tili farqi!
          </div>
          <p style="font-size:0.92rem;line-height:1.6;color:#e2e8f0;margin:0">
            O'zbek tilida fe'l odatda gapning oxirida keladi (<em>«Men bugun nemis tilini <strong>o'rganyapman</strong>»</em>). Nemis tilida esa darak gapda tuslangan fe'l hech qachon oxiriga surilmaydi — <strong>HAR DOIM 2-O'RINDA (Position 2)</strong> turishi shart! Ushbu qoida nemis tili sintaksisining asosiy poydevoridir.
          </p>
        </div>

        <!-- Bottom Action Button for Stage 1 -->
        <div style="text-align:center;padding-top:10px">
          <button class="deutsch-next-stage-btn" style="padding:14px 32px;font-size:1rem" onclick="switchDeutschStage(2)">
            <span>👉 1-Oynani o'qib bo'ldim, 2-Oynaga o'tish (Jadval & Lug'at) ➔</span>
          </button>
        </div>
      </div>
    </div>

    <!-- ======================================================== -->
    <!-- 📊 2-OYNA: SINTAKTIK MATRITSA VA LUG'AT (STAGE 2)        -->
    <!-- ======================================================== -->
    <div id="deutschStage_2" style="display:${curDeutschStage === 2 ? 'block' : 'none'}">
      <div class="deutsch-matrix-stage">
        <!-- Section Header -->
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:16px;border-bottom:1px solid rgba(255,255,255,0.1);padding-bottom:14px">
          <div>
            <span style="font-size:0.75rem;font-weight:900;color:#38bdf8;letter-spacing:1px;text-transform:uppercase">
              📊 2-OYNA: SINTAKTIK JOYLAShUV LABORATORIYASI
            </span>
            <h2 style="font-size:1.45rem;font-weight:950;color:#f8fafc;margin-top:2px">
              Nemis Tili Gap Bo'laklari Matritsasi (Satzbau-Matrix)
            </h2>
          </div>

          <div style="display:flex;gap:10px">
            <button class="deutsch-prev-stage-btn" onclick="switchDeutschStage(1)">
              ← 1-Oynaga qaytish
            </button>
            <button class="deutsch-next-stage-btn" onclick="switchDeutschStage(3)">
              3-Oynaga o'tish (Mashqlar) ➔
            </button>
          </div>
        </div>

        <p style="font-size:0.92rem;color:#94a3b8;line-height:1.55;margin-bottom:16px">
          Quyidagi matritsada darak va so'roq gaplarda fe'lning <strong>Position 2 (Oltin ustun)</strong> dagi o'zgarmas o'rnini taqqoslang:
        </p>

        <!-- Satzbau Matrix Table -->
        <div class="deutsch-matrix-table-wrap">
          <table class="deutsch-matrix-table">
            <thead>
              <tr>
                <th class="col-pos1">Position I (Vorfeld / Ega yoki Hol)</th>
                <th class="col-pos2">Position II (Linke Satzklammer / FE'L ⭐)</th>
                <th class="col-pos3">Position III (Mittelfeld / Dativ yoki Ega)</th>
                <th class="col-pos4">Position IV (Nachfeld / Akkusativ yoki Hol)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style="font-weight:800;color:#38bdf8">
                  Der Lehrer <button onclick="speakGermanWord('Der Lehrer')" style="background:transparent;border:none;cursor:pointer;font-size:0.85rem">🔊</button>
                  <div style="font-size:0.75rem;color:#64748b;font-weight:500">Subjekt (Ega)</div>
                </td>
                <td class="col-pos2">
                  erklärt <button onclick="speakGermanWord('erklärt')" style="background:transparent;border:none;cursor:pointer;font-size:0.85rem">🔊</button>
                  <div style="font-size:0.75rem;color:#fbbf24;font-weight:700">Prädikat (Fe'l)</div>
                </td>
                <td style="color:#c084fc">
                  den Schülern <button onclick="speakGermanWord('den Schülern')" style="background:transparent;border:none;cursor:pointer;font-size:0.85rem">🔊</button>
                  <div style="font-size:0.75rem;color:#64748b">Dativ-Objekt</div>
                </td>
                <td style="color:#f472b6">
                  die Grammatik. <button onclick="speakGermanWord('die Grammatik')" style="background:transparent;border:none;cursor:pointer;font-size:0.85rem">🔊</button>
                  <div style="font-size:0.75rem;color:#64748b">Akkusativ-Objekt</div>
                </td>
              </tr>

              <tr>
                <td style="font-weight:800;color:#38bdf8">
                  Heute <button onclick="speakGermanWord('Heute')" style="background:transparent;border:none;cursor:pointer;font-size:0.85rem">🔊</button>
                  <div style="font-size:0.75rem;color:#64748b;font-weight:500">Temporal (Vaqt holi)</div>
                </td>
                <td class="col-pos2">
                  lerne <button onclick="speakGermanWord('lerne')" style="background:transparent;border:none;cursor:pointer;font-size:0.85rem">🔊</button>
                  <div style="font-size:0.75rem;color:#fbbf24;font-weight:700">Prädikat (Fe'l)</div>
                </td>
                <td style="color:#c084fc">
                  ich <button onclick="speakGermanWord('ich')" style="background:transparent;border:none;cursor:pointer;font-size:0.85rem">🔊</button>
                  <div style="font-size:0.75rem;color:#64748b">Subjekt (Ega)</div>
                </td>
                <td style="color:#f472b6">
                  fleißig Deutsch. <button onclick="speakGermanWord('fleißig Deutsch')" style="background:transparent;border:none;cursor:pointer;font-size:0.85rem">🔊</button>
                  <div style="font-size:0.75rem;color:#64748b">Modal / Objekt</div>
                </td>
              </tr>

              <tr>
                <td style="font-weight:800;color:#38bdf8">
                  Wir <button onclick="speakGermanWord('Wir')" style="background:transparent;border:none;cursor:pointer;font-size:0.85rem">🔊</button>
                  <div style="font-size:0.75rem;color:#64748b;font-weight:500">Subjekt (Ega)</div>
                </td>
                <td class="col-pos2">
                  schreiben <button onclick="speakGermanWord('schreiben')" style="background:transparent;border:none;cursor:pointer;font-size:0.85rem">🔊</button>
                  <div style="font-size:0.75rem;color:#fbbf24;font-weight:700">Prädikat (Fe'l)</div>
                </td>
                <td style="color:#c084fc">
                  heute <button onclick="speakGermanWord('heute')" style="background:transparent;border:none;cursor:pointer;font-size:0.85rem">🔊</button>
                  <div style="font-size:0.75rem;color:#64748b">Temporal (Vaqt)</div>
                </td>
                <td style="color:#f472b6">
                  einen Text. <button onclick="speakGermanWord('einen Text')" style="background:transparent;border:none;cursor:pointer;font-size:0.85rem">🔊</button>
                  <div style="font-size:0.75rem;color:#64748b">Akkusativ-Objekt</div>
                </td>
              </tr>

              <tr>
                <td style="font-weight:800;color:#38bdf8">
                  Was <button onclick="speakGermanWord('Was')" style="background:transparent;border:none;cursor:pointer;font-size:0.85rem">🔊</button>
                  <div style="font-size:0.75rem;color:#64748b;font-weight:500">W-Fragewort</div>
                </td>
                <td class="col-pos2">
                  lernst <button onclick="speakGermanWord('lernst')" style="background:transparent;border:none;cursor:pointer;font-size:0.85rem">🔊</button>
                  <div style="font-size:0.75rem;color:#fbbf24;font-weight:700">Prädikat (Fe'l)</div>
                </td>
                <td style="color:#c084fc">
                  du <button onclick="speakGermanWord('du')" style="background:transparent;border:none;cursor:pointer;font-size:0.85rem">🔊</button>
                  <div style="font-size:0.75rem;color:#64748b">Subjekt (Ega)</div>
                </td>
                <td style="color:#f472b6">
                  am Abend? <button onclick="speakGermanWord('am Abend')" style="background:transparent;border:none;cursor:pointer;font-size:0.85rem">🔊</button>
                  <div style="font-size:0.75rem;color:#64748b">Temporal (Vaqt)</div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Part B: Wortschatz (Yangi Lug'at) -->
        <div style="margin-top:28px">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px">
            <span style="font-size:1.3rem">🧠</span>
            <h3 style="font-size:1.25rem;font-weight:950;color:#f8fafc;margin:0">
              Mavzuning Yangi Lug'ati (Wortschatz-Karten)
            </h3>
            <span style="font-size:0.78rem;color:#94a3b8">Nemischa artikllari va talaffuzi bilan:</span>
          </div>

          <div class="deutsch-vokabel-neon-grid">
            ${(topic.vocabulary || []).map(v => {
              const art = (v.article || '').toLowerCase();
              const tagClass = art === 'der' ? 'der' : (art === 'die' ? 'die' : (art === 'das' ? 'das' : 'verb'));
              return `
                <div class="deutsch-vokabel-neon-card ${tagClass}">
                  <div style="display:flex;justify-content:space-between;align-items:center">
                    <span class="vokabel-article-tag ${tagClass}">${art.toUpperCase() || 'FE\'L'}</span>
                    <button onclick="speakGermanWord('${(v.word || '').replace(/'/g, "\\'")}')" style="background:transparent;border:none;cursor:pointer;font-size:1.1rem" title="Talaffuzni eshitish">🔊</button>
                  </div>
                  <div>
                    <div style="font-size:1.15rem;font-weight:950;color:#ffffff;letter-spacing:-0.2px">${v.word}</div>
                    <div style="font-size:0.76rem;color:#94a3b8;font-family:monospace;margin-top:2px">Ko'pligi: ${v.plural || '-'}</div>
                  </div>
                  <div style="font-size:0.92rem;color:#00f59b;font-weight:800">➔ ${v.uz}</div>
                  ${v.example ? `
                    <div style="font-size:0.78rem;color:#64748b;border-top:1px dashed rgba(255,255,255,0.08);padding-top:6px;font-style:italic">
                      «${v.example}»
                    </div>
                  ` : ''}
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Bottom Navigation for Stage 2 -->
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;margin-top:30px;padding-top:18px;border-top:1px solid rgba(255,255,255,0.08)">
          <button class="deutsch-prev-stage-btn" onclick="switchDeutschStage(1)">
            ← 1-Oyna: Nazariyaga qaytish
          </button>
          <button class="deutsch-next-stage-btn" style="padding:14px 28px;font-size:1rem" onclick="switchDeutschStage(3)">
            👉 3-Oyna: Interaktiv Mashqlarga o'tish (10/10 Amaliyot) ➔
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
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:20px;background:rgba(15,23,42,0.85);border:1px solid rgba(255,255,255,0.08);border-radius:18px;padding:18px 22px">
          <div>
            <span style="font-size:0.75rem;font-weight:900;color:#00f59b;letter-spacing:1px;text-transform:uppercase">
              🎯 3-OYNA: AMALIYOT VA BILIMNI SINASH (10/10 DARAJASI)
            </span>
            <h2 style="font-size:1.45rem;font-weight:950;color:#f8fafc;margin-top:2px">
              Interaktiv Mashqlar va Goethe Testlari
            </h2>
            <div style="font-size:0.86rem;color:#94a3b8">Barcha mashqlarni shu joyning o'zida yechib, ball to'plang!</div>
          </div>

          <div style="display:flex;gap:10px">
            <button class="deutsch-prev-stage-btn" onclick="switchDeutschStage(2)">
              ← 2-Oynaga (Jadvalga) qaytish
            </button>
          </div>
        </div>

        <!-- 🧩 1-MASHQ: SATZBAU-ARENA (SO'Z TARTIBI BOShQOTIRMASI) -->
        ${exData.puzzle ? `
          <div class="deutsch-exercise-card" id="deutschPuzzleCard">
            <div class="deutsch-exercise-title">
              <span>🧩</span> 1-Mashq: Satzbau-Arena — So'zlardan to'g'ri gap tuzing
            </div>
            <div class="deutsch-exercise-desc">
              Quyidagi so'zlarni bosib, <em>«${exData.puzzle.uz}»</em> ma'nosidagi to'g'ri nemischa gapni 4 ta pozitsiyaga joylashtiring. (Darak gapda tuslangan fe'l <strong>2-o'rinda</strong> bo'lishi shart!).
            </div>

            <!-- Numbered Satzbau Target Position Slots -->
            <div style="font-size:0.78rem;font-weight:800;color:#38bdf8;margin-bottom:8px">Gap bo'laklari pozitsiyalari:</div>
            <div class="deutsch-arena-slots" id="deutschPuzzleArenaSlots">
              <!-- Rendered dynamically -->
            </div>

            <!-- Available Words Pool -->
            <div style="font-size:0.78rem;font-weight:800;color:#94a3b8;margin-bottom:8px">Mavjud so'zlar (bosib tanlang):</div>
            <div style="display:flex;flex-wrap:wrap;gap:10px;margin-bottom:18px" id="deutschPuzzlePool">
              ${exData.puzzle.words.map((w, wIdx) => `
                <button class="deutsch-word-chip" id="puzzleWordBtn_${wIdx}" onclick="handlePuzzleWordClick('${w.replace(/'/g, "\\'")}', ${wIdx})">
                  ${w}
                </button>
              `).join('')}
            </div>

            <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">
              <button class="deutsch-complete-btn" style="padding:11px 24px;font-size:0.92rem" onclick="checkPuzzleAnswer()">
                Tekshirish ✓
              </button>
              <button class="dash-mode-pill" style="padding:11px 18px;border-radius:12px;font-size:0.86rem" onclick="resetPuzzle()">
                Tozalash ↺
              </button>
              <div id="deutschPuzzleFeedback" style="font-size:0.92rem;font-weight:800"></div>
            </div>
          </div>
        ` : ''}

        <!-- 📝 2-MASHQ: BO'SH JOYNI TO'LDIRISH (LÜCKENTEXT-MASTER) -->
        ${exData.gapFill ? `
          <div class="deutsch-exercise-card" id="deutschGapCard">
            <div class="deutsch-exercise-title">
              <span>📝</span> 2-Mashq: Lückentext-Master — Bo'sh joyni to'ldiring
            </div>
            <div class="deutsch-exercise-desc">
              Quyidagi gapdagi fe'l o'rniga mos keluvchi to'g'ri grammatik shaklni tanlang:
            </div>

            <div style="font-size:1.25rem;font-weight:950;color:#f8fafc;background:rgba(0,0,0,0.5);padding:18px 22px;border-radius:14px;border:1.5px solid rgba(56,189,248,0.25);margin-bottom:16px;letter-spacing:0.3px">
              ${exData.gapFill.sentence.replace('______', '<span id="deutschGapPlaceholder" style="display:inline-block;min-width:85px;border-bottom:3px dashed #38bdf8;color:#38bdf8;text-align:center;padding:0 6px">______</span>')}
            </div>

            <div class="deutsch-gap-grid">
              ${exData.gapFill.options.map((opt, oIdx) => `
                <button class="deutsch-gap-pill" id="gapOpt_${oIdx}" onclick="handleGapOptionClick(${oIdx}, ${exData.gapFill.correct})">
                  ${opt}
                </button>
              `).join('')}
            </div>

            <div id="deutschGapFeedback" style="font-size:0.94rem;font-weight:800;margin-top:10px"></div>
          </div>
        ` : ''}

        <!-- 🎯 3-MASHQ: 5 TA GOETHE-ZERTIFIKAT SAVOLLARI -->
        ${topic.questions && topic.questions.length > 0 ? `
          <div class="deutsch-exercise-card">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:10px">
              <div class="deutsch-exercise-title" style="margin:0">
                <span>🎯</span> 3-Mashq: Goethe-Zertifikat A1 Test Savollari (${topic.questions.length} ta savol)
              </div>
              <span id="deutschQuizScoreBadge" style="padding:4px 12px;background:rgba(56,189,248,0.15);border:1px solid rgba(56,189,248,0.3);border-radius:10px;font-size:0.8rem;font-weight:800;color:#38bdf8">
                To'g'ri javoblar: 0 / ${topic.questions.length}
              </span>
            </div>

            <div class="deutsch-exercise-desc">
              Har bir savolning to'g'ri javobini bosing. Natija va tushuntirish shu zahoti ko'rsatiladi:
            </div>

            <div style="display:flex;flex-direction:column;gap:16px">
              ${topic.questions.map((q, qIdx) => `
                <div class="deutsch-test-card" id="inlineQ_${qIdx}">
                  <div class="deutsch-test-question">
                    <span style="color:#38bdf8;font-weight:900">${qIdx + 1}-Savol:</span>
                    <span>${q.q}</span>
                  </div>

                  <div class="deutsch-test-answers">
                    ${(q.opts || []).map((opt, oIdx) => `
                      <div class="deutsch-test-opt" id="inlineOpt_${qIdx}_${oIdx}" onclick="selectInlineQuizAnswer(${qIdx}, ${oIdx}, ${q.ans})">
                        <span style="width:24px;height:24px;border-radius:50%;background:rgba(255,255,255,0.08);display:inline-flex;align-items:center;justify-content:center;font-weight:900;color:#94a3b8;font-size:0.8rem">
                          ${String.fromCharCode(65 + oIdx)}
                        </span>
                        <span>${opt}</span>
                      </div>
                    `).join('')}
                  </div>

                  <div id="inlineExpl_${qIdx}" style="display:none;margin-top:10px;padding:10px 14px;border-radius:10px;font-size:0.88rem;line-height:1.5"></div>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <!-- 💬 4-BO'LIM: AI LEHRER (FRAU SCHMIDT) BILAN KONSULTATSIYA -->
        <div class="deutsch-exercise-card">
          <div class="deutsch-exercise-title">
            <span>💬</span> 4-Bo'lim: Frau Schmidt dan Tushunmagan Joyingizni So'rang
          </div>
          <div class="deutsch-exercise-desc">
            Ushbu dars yoki mashqlar yuzasidan istalgan savolingizni bering, AI Lehrer sizga aniq va sodda qilib tushuntirib beradi:
          </div>

          <div style="display:flex;gap:10px;margin-bottom:12px;flex-wrap:wrap">
            <input type="text" id="deutschLessonAskInput" 
                   placeholder="Savolingizni yozing (masalan: «Nega nemis tilida fe'l 2-o'rinda turadi?»)..."
                   style="flex:1;min-width:250px;padding:12px 16px;background:rgba(0,0,0,0.5);border:1px solid rgba(255,255,255,0.12);border-radius:12px;color:#fff;font-size:0.9rem;outline:none"
                   onkeydown="if(event.key==='Enter') submitLessonAsk()" />
            <button class="deutsch-complete-btn" style="padding:10px 22px;font-size:0.9rem" onclick="submitLessonAsk()">
              So'rash 🚀
            </button>
          </div>

          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:12px">
            <span style="font-size:0.75rem;color:#64748b;font-weight:700">Tezkor savollar:</span>
            <button class="deutsch-dock-chip" onclick="quickAskLesson('Mavzu bo\\'yicha yana 3 ta yangi nemischa misol keltirib, o\\'zbekcha tarjimasi bilan tushuntir.')">💡 Yana misol bering</button>
            <button class="deutsch-dock-chip" onclick="quickAskLesson('Fe\\'lning darak gapda 2-o\\'rinda kelishini sodda misolda tushuntirib ber.')">🗣️ Fe'l o'rni qoidasi</button>
            <button class="deutsch-dock-chip" onclick="quickAskLesson('Menga ushbu mavzu yuzasidan 1 ta qiziqarli sinov savoli ber.')">❓ Mendan so'ra</button>
          </div>

          <div id="deutschLessonAskReply" style="display:none;background:rgba(0,0,0,0.4);border:1px solid rgba(56,189,248,0.3);border-radius:12px;padding:14px 16px;font-size:0.92rem;line-height:1.6;color:#f8fafc"></div>
        </div>

        <!-- 🏆 5-BO'LIM: MAVZUNI MUVAFFAQIYATLI YAKUNLASH -->
        <div class="deutsch-complete-card">
          <div style="font-size:2.2rem;margin-bottom:6px">🏆</div>
          <h3 style="font-size:1.4rem;font-weight:950;color:#f8fafc;margin-bottom:6px">Mavzuni to'liq o'rganib bo'ldingizmi?</h3>
          <p style="color:#94a3b8;font-size:0.92rem;max-width:520px;margin:0 auto 20px auto">
            Nazariya, sintaktik jadval va mashqlarni yakunlagan bo'lsangiz, tugmani bosib <strong>+${topic.xp} XP</strong> oling va natijangizni saqlang!
          </p>

          <button class="deutsch-complete-btn" onclick="completeDeutschLesson(${topic.id}, ${topic.xp})">
            <span>🏆 MAVZUNI TUGATISH VA +${topic.xp} XP OLISH</span>
          </button>

          <div id="deutschCompleteSuccessBanner" style="display:none;margin-top:16px;color:#00f59b;font-weight:800;font-size:1.15rem">
            ✅ Tabriklaymiz! Ushbu mavzu muvaffaqiyatli o'zlashtirildi!
            <div style="margin-top:14px">
              <button class="dash-course-chip-btn" style="padding:11px 22px;font-size:0.92rem" onclick="goToNextDeutschTopic(${topic.id})">
                Keyingi mavzuga o'tish ➔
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

  // Handcrafted for Topic 1
  if (topic.id === 1 && topic.level === 'A1') {
    return {
      puzzle: {
        uz: "Men bugun nemis tilini o'rganaman",
        target: "Ich lerne heute Deutsch.",
        altTarget: "Heute lerne ich Deutsch.",
        words: ["lerne", "Deutsch.", "Ich", "heute"],
        explanation: "To'g'ri! Nemis tilida darak gapda tuslangan fe'l (lerne) har doim 2-o'rinda (Position 2) turadi!"
      },
      gapFill: {
        sentence: "Heute ______ ich fleißig Deutsch.",
        options: ["lerne", "lernst", "lernen", "gelernt"],
        correct: 0,
        explanation: "To'g'ri! 'Heute' gap boshida kelsa ham fe'l 2-o'rinda qoladi va 'ich' egasiga mos ravishda 'lerne' qo'yiladi."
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

  const positions = [
    { num: 'Pos I', label: 'Ega / Hol', badge: '' },
    { num: 'Pos II', label: "Fe'l (2-o'rin)", badge: '⭐', isPos2: true },
    { num: 'Pos III', label: 'Qo\'shimcha', badge: '' },
    { num: 'Pos IV', label: 'To\'ldiruvchi', badge: '' }
  ];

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
    fb.innerHTML = `⚠️ Qayta urinib ko'ring: darak gapda fe'l 2-o'rinda (Position II) bo'lishi shart! «Tozalash ↺» tugmasini bosing.`;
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
    
    // Topic 1 ("Der einfache Satz") custom handcrafted rich timeline
    if (topic.id === 1 && topic.level === 'A1') {
      return [
        {
          id: 'intro',
          lang: 'uz',
          text: "Assalomu alaykum! Nemis tilida eng muhim qoidani o'rganamiz: darak gapda tuslanuvchi fe'l har doim ikkinchi o'rinda turadi.",
          targetId: 'deutsch-rule-0'
        },
        {
          id: 'ex-1',
          lang: 'de',
          text: "Ich lerne heute Deutsch.",
          subtitleUz: "Men bugun nemis tilini o'rganyapman.",
          targetId: 'deutsch-ex-0-0'
        },
        {
          id: 'rule-alt',
          lang: 'uz',
          text: "Ehtiyot bo'ling: gap boshiga 'heute' so'zi kelsa ham, fe'l yana ikkinchi o'rinda saqlanadi:",
          targetId: 'deutsch-ex-0-1'
        },
        {
          id: 'ex-2',
          lang: 'de',
          text: "Heute lerne ich Deutsch.",
          subtitleUz: "Bugun men nemis tilini o'rganyapman (teskari tartib).",
          targetId: 'deutsch-ex-0-1'
        },
        {
          id: 'table-intro',
          lang: 'uz',
          text: "Endi qiyosiy jadvaldagi to'liq gap bo'laklari tartibiga qaraymiz:",
          targetId: 'deutsch-table-sec'
        },
        {
          id: 'table-sent',
          lang: 'de',
          text: "Der Lehrer erklärt den Schülern die Grammatik.",
          subtitleUz: "O'qituvchi o'quvchilarga grammatikani tushuntiradi.",
          targetId: 'deutsch-table-row-0'
        },
        {
          id: 'question-rule',
          lang: 'uz',
          text: "So'roq gapda esa fe'l birinchi o'ringa chiqadi. Masalan:",
          targetId: 'deutsch-rule-1'
        },
        {
          id: 'question-ex',
          lang: 'de',
          text: "Lernst du jeden Tag? Ja, ich lerne jeden Tag.",
          subtitleUz: "Sen har kuni o'qiysanmi? Ha, men har kuni o'qiyman.",
          targetId: 'deutsch-rule-1'
        },
        {
          id: 'note',
          lang: 'uz',
          text: "Daftaringizga ushbu oltin qoidani va jadvalni ko'chirib yozib boring!",
          targetId: 'deutsch-note-box'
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
    const voice = seg.lang === 'de' ? 'de-DE-ConradNeural' : 'uz-UZ-SardorNeural';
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
      const nextVoice = nextSeg.lang === 'de' ? 'de-DE-ConradNeural' : 'uz-UZ-SardorNeural';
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
        avatar.innerHTML = '🤖 Frau Schmidt';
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
    // 1. Compact Audio Banner UI
    const audioBtn = document.getElementById('deutschAudioPlayBtn');
    if (audioBtn) {
      audioBtn.innerHTML = this.isPlaying
        ? `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1.5"/><rect x="14" y="5" width="4" height="14" rx="1.5"/></svg> <span>⏸ To'xtatish</span>`
        : `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z"/></svg> <span>▶ Ovozli Darsni Eshitish</span>`;
      audioBtn.title = this.isPlaying ? "Pauza" : "Darsni eshitish";
    }

    const wave = document.getElementById('deutschAudioWave');
    if (wave) {
      wave.style.display = this.isPlaying ? 'inline-flex' : 'none';
    }

    const subEl = document.getElementById('deutschAudioSubtitle');
    if (subEl) {
      if (currentSeg) {
        if (currentSeg.lang === 'de') {
          subEl.innerHTML = `
            🇩🇪 <strong>DE:</strong> <span style="color:#ffffff;font-weight:700">${currentSeg.text}</span>
            ${currentSeg.subtitleUz ? `<span style="color:#94a3b8;font-size:0.84rem;margin-left:6px">— ${currentSeg.subtitleUz}</span>` : ''}
          `;
        } else {
          subEl.innerHTML = `
            🗣️ <strong>Frau Schmidt:</strong> <span style="color:#f1f5f9">${currentSeg.text}</span>
          `;
        }
      } else {
        subEl.innerHTML = `
          🗣️ <strong>Frau Schmidt:</strong> Darsni tinglash uchun chapdagi «▶ Ovozli Dars» tugmasini bosing.
        `;
      }
    }

    const stepCounter = document.getElementById('deutschAudioStepCounter');
    if (stepCounter && this.segments.length > 0) {
      stepCounter.textContent = `${this.currentIndex + 1} / ${this.segments.length}`;
    }

    // 2. Backward compatibility with older dock controls if present
    const playBtn = document.getElementById('deutschPlayMasterBtn');
    if (playBtn) {
      playBtn.innerHTML = this.isPlaying
        ? `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1.5"/><rect x="14" y="5" width="4" height="14" rx="1.5"/></svg>`
        : `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z"/></svg>`;
    }
    const fill = document.getElementById('deutschScrubberFill');
    if (fill && this.segments.length > 0) {
      const pct = Math.round((this.currentIndex / Math.max(1, this.segments.length - 1)) * 100);
      fill.style.width = `${pct}%`;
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
  const isDark = board.classList.toggle('deutsch-board-dark');
  localStorage.setItem('edubot_deutsch_dark', isDark ? '1' : '0');
  const icon = document.getElementById('deutschThemeIcon');
  const label = document.getElementById('deutschThemeLabel');
  if (icon) icon.textContent = isDark ? '☀️' : '🌙';
  if (label) label.textContent = isDark ? 'Oq daftar rejimi' : 'Tungi rejim';
}

function submitDockQuestion() {
  const inp = document.getElementById('deutschDockQuestionInput');
  if (!inp) return;
  const q = inp.value.trim();
  if (!q) return;
  inp.value = '';
  quickAskDeutsch(q);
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
