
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

// 3. MAVZU STUDIYASI (Katak Doska, Test, Lug'at, AI Savol-Javob)
function openDeutschTopic(level, topicId, activeTab) {
  curDeutschLevel = level || 'A1';
  curDeutschTopicId = topicId || 1;
  curDeutschTab = activeTab || 'board';
  stopDeutschSpeech();

  const lData = DEUTSCH_LEVELS[curDeutschLevel];
  if (!lData) return;
  const topic = (lData.topics || []).find(t => t.id === curDeutschTopicId);
  if (!topic) return;

  const det = document.getElementById('courseDetail');
  if (!det) return;

  const dp = typeof getDeutschProgress === 'function' ? getDeutschProgress() : {};
  const isDone = dp[`${curDeutschLevel}_${topic.id}`] && dp[`${curDeutschLevel}_${topic.id}`].passed;

  det.innerHTML = `
    <!-- BREADCRUMBS & TOP BAR -->
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:18px">
      <button class="back-btn" style="margin:0" onclick="renderDeutschTopics('${curDeutschLevel}')">
        ← ${curDeutschLevel} Mavzulariga qaytish
      </button>

      <div style="display:flex;align-items:center;gap:8px;font-size:0.8rem;color:#94a3b8">
        <span>${lData.title}</span> ➔ <strong style="color:#f8fafc">${topic.id}. ${topic.title}</strong>
      </div>
    </div>

    <!-- TOPIC HERO STRIP -->
    <div style="background:rgba(15,23,42,0.85);border:1px solid rgba(255,255,255,0.08);border-radius:18px;padding:18px 22px;margin-bottom:20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px">
      <div>
        <div style="display:inline-flex;align-items:center;gap:6px;font-size:0.72rem;font-weight:800;color:${topic.color};margin-bottom:4px">
          <span>${topic.icon}</span> <span>${curDeutschLevel} MAVZU ${topic.id}</span>
        </div>
        <h2 style="font-size:1.45rem;font-weight:900;color:#f8fafc;margin-bottom:3px">${topic.title}</h2>
        <div style="font-size:0.84rem;color:#94a3b8">${topic.titleUz}</div>
      </div>

      <div style="display:flex;align-items:center;gap:10px">
        <span style="padding:6px 12px;background:rgba(245,158,11,0.12);border:1px solid rgba(245,158,11,0.3);border-radius:10px;font-size:0.78rem;font-weight:800;color:#f59e0b">
          🏆 +${topic.xp} XP
        </span>
        <span style="padding:6px 12px;background:${isDone ? 'rgba(0,245,155,0.15)' : 'rgba(255,255,255,0.05)'};border:1px solid ${isDone ? 'rgba(0,245,155,0.4)' : 'rgba(255,255,255,0.1)'};border-radius:10px;font-size:0.78rem;font-weight:800;color:${isDone ? '#00f59b' : '#94a3b8'}">
          ${isDone ? '✅ O\'zlashtirildi' : '⚡ O\'rganilmoqda'}
        </span>
      </div>
    </div>

    <!-- 4-TAB NAVIGATION BAR -->
    <div style="display:inline-flex;gap:6px;background:rgba(0,0,0,0.55);padding:4px;border-radius:14px;border:1px solid rgba(255,255,255,0.08);margin-bottom:22px;flex-wrap:wrap">
      <button class="dash-mode-pill ${curDeutschTab === 'board' ? 'active' : ''}" onclick="switchDeutschTab('board')">
        📋 Katak Doska & Ovozli AI
      </button>
      <button class="dash-mode-pill ${curDeutschTab === 'test' ? 'active' : ''}" onclick="switchDeutschTab('test')">
        📝 Bilimni Sinash (${(topic.questions || []).length} ta test)
      </button>
      <button class="dash-mode-pill ${curDeutschTab === 'vocab' ? 'active' : ''}" onclick="switchDeutschTab('vocab')">
        🧠 Lug'at & Yodlash (${(topic.vocabulary || []).length} ta so'z)
      </button>
      <button class="dash-mode-pill ${curDeutschTab === 'ai' ? 'active' : ''}" onclick="switchDeutschTab('ai')">
        💬 AI Lehrer dan So'rash
      </button>
    </div>

    <!-- TAB CONTENT WRAPPER -->
    <div id="deutschTabContent">
      ${renderDeutschTabContent(topic, curDeutschTab)}
    </div>
  `;

  if (curDeutschTab === 'board') {
    setTimeout(() => {
      if (typeof DeutschAudioTutor !== 'undefined') {
        DeutschAudioTutor.initForTopic(topic);
      }
    }, 60);
  }
}

function switchDeutschTab(tabName) {
  curDeutschTab = tabName;
  if (typeof DeutschAudioTutor !== 'undefined') {
    DeutschAudioTutor.stop();
  }
  const lData = DEUTSCH_LEVELS[curDeutschLevel];
  if (!lData) return;
  const topic = (lData.topics || []).find(t => t.id === curDeutschTopicId);
  if (!topic) return;

  const wrap = document.getElementById('deutschTabContent');
  if (wrap) wrap.innerHTML = renderDeutschTabContent(topic, tabName);

  // Update active pill button
  const pills = document.querySelectorAll('.dash-mode-pill');
  pills.forEach((p, idx) => {
    p.classList.remove('active');
    if (tabName === 'board' && idx === 0) p.classList.add('active');
    if (tabName === 'test' && idx === 1) p.classList.add('active');
    if (tabName === 'vocab' && idx === 2) p.classList.add('active');
    if (tabName === 'ai' && idx === 3) p.classList.add('active');
  });

  if (tabName === 'test') {
    initDeutschQuiz(topic);
  } else if (tabName === 'board') {
    setTimeout(() => {
      if (typeof DeutschAudioTutor !== 'undefined') {
        DeutschAudioTutor.initForTopic(topic);
      }
    }, 60);
  }
}

function renderDeutschTabContent(topic, tabName) {
  if (tabName === 'board') {
    return renderDeutschBoardTab(topic);
  } else if (tabName === 'test') {
    return `<div id="deutschQuizContainer"></div>`;
  } else if (tabName === 'vocab') {
    return renderDeutschVocabTab(topic);
  } else if (tabName === 'ai') {
    return renderDeutschAITab(topic);
  }
  return '';
}

// =========================================================================
// 1. KATAK DOSKA (NOTEBOOK GRAPH PAPER & DIGITAL BLACKBOARD)
// =========================================================================
function renderDeutschBoardTab(topic) {
  const b = topic.boardData || {};
  const isDark = localStorage.getItem('edubot_deutsch_dark') === '1';

  return `
    <!-- DIGITAL NOTEBOOK / KATAKLI DAFTAR -->
    <div class="deutsch-notebook-board ${isDark ? 'deutsch-board-dark' : ''}" id="deutschNotebookBoard">
      <!-- Top Bar: Katakli Daftar & Theme Toggle -->
      <div class="deutsch-board-top-bar">
        <div style="display:flex;align-items:center;gap:8px">
          <span style="font-size:0.75rem;font-weight:900;letter-spacing:1px;color:#64748b;text-transform:uppercase">
            📐 Katakli Daftar • Nemis Tili Grammatikasi
          </span>
        </div>
        <div>
          <button class="deutsch-theme-toggle-btn" onclick="toggleDeutschBoardTheme()">
            <span id="deutschThemeIcon">${isDark ? '☀️' : '🌙'}</span>
            <span id="deutschThemeLabel">${isDark ? 'Oq daftar rejimi' : 'Tungi rejim'}</span>
          </button>
        </div>
      </div>

      <!-- Sarlavha & Kirish -->
      <div id="deutsch-headline-sec" style="margin-bottom:24px">
        <h2 class="deutsch-chalk-title">
          <span class="deutsch-sec-badge blue">①</span>
          <span>${b.headline || topic.title}</span>
        </h2>
        <div style="font-size:0.96rem;font-weight:600;color:#64748b;margin-left:44px">
          ${b.subtitleUz || topic.titleUz}
        </div>
      </div>

      <!-- Qoidalar va Formulalar -->
      ${(b.ruleSections || []).map((sec, idx) => {
        const badgeColor = idx === 0 ? 'blue' : (idx === 1 ? 'red' : 'green');
        const badgeNum = idx === 0 ? '②' : (idx === 1 ? '③' : '④');
        return `
          <div id="deutsch-rule-${idx}" class="deutsch-rule-block">
            <div class="deutsch-chalk-title" style="font-size:1.25rem">
              <span class="deutsch-sec-badge ${badgeColor}">${badgeNum}</span>
              <span>${sec.title}</span>
            </div>

            ${sec.formula ? `
              <div class="deutsch-formula-box">
                { ${sec.formula} }
              </div>
            ` : ''}

            <p style="font-size:0.96rem;line-height:1.65;margin:8px 0 12px 44px;font-weight:500">
              ${sec.explanation}
            </p>

            ${sec.examples && sec.examples.length > 0 ? `
              <div style="margin-left:44px;display:flex;flex-direction:column;gap:8px">
                ${sec.examples.map((ex, eIdx) => `
                  <div id="deutsch-ex-${idx}-${eIdx}" style="display:flex;align-items:center;gap:10px;padding:8px 14px;background:rgba(255,255,255,0.7);border:1px solid #e2e8f0;border-radius:10px;transition:all 0.2s">
                    <span style="color:#0284c7;font-weight:900">➔</span>
                    <span style="font-size:1.02rem;font-weight:800;color:#0f172a">${ex.de}</span>
                    <span style="font-size:0.88rem;color:#64748b;margin-left:6px">— ${ex.uz}</span>
                    <button onclick="speakGermanWord('${ex.de.replace(/'/g, "\\'")}')" style="background:transparent;border:none;cursor:pointer;font-size:0.95rem;margin-left:auto" title="Nemischa talaffuz">🔊</button>
                  </div>
                `).join('')}
              </div>
            ` : ''}
          </div>
        `;
      }).join('')}

      <!-- Qiyosiy Qoidalar Jadvali -->
      ${b.tableHeaders && b.tableRows && b.tableRows.length > 0 ? `
        <div id="deutsch-table-sec" style="margin-top:24px;margin-bottom:24px">
          <div style="font-size:1.08rem;font-weight:900;color:#0369a1;margin-bottom:10px;display:flex;align-items:center;gap:8px">
            <span>📊</span> Qiyosiy Qoidalar Jadvali:
          </div>
          <div class="deutsch-table-wrap">
            <table class="deutsch-table">
              <thead>
                <tr>
                  ${b.tableHeaders.map(h => `<th>${h}</th>`).join('')}
                </tr>
              </thead>
              <tbody>
                ${b.tableRows.map((row, rIdx) => `
                  <tr id="deutsch-table-row-${rIdx}">
                    ${row.map((cell, cIdx) => `
                      <td style="${cIdx === 0 ? 'font-weight:900;color:#0284c7' : (cIdx === 2 ? 'font-weight:800;color:#0f172a' : '')}">
                        ${cell}
                        ${cIdx === 2 && cell.length > 2 ? `<button onclick="speakGermanWord('${cell.replace(/'/g, "\\'")}')" style="background:transparent;border:none;cursor:pointer;font-size:0.85rem;margin-left:6px" title="Eshitish">🔊</button>` : ''}
                      </td>
                    `).join('')}
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      ` : ''}

      <!-- Daftarga Ko'chiring Eslatmasi -->
      ${b.notebookNote ? `
        <div id="deutsch-note-box" class="deutsch-note-box">
          <span style="font-size:1.4rem">📓</span>
          <div><strong>Jadvalni daftarga ko'chiring:</strong> ${b.notebookNote.replace(/^[📖📝\s]+/, '')}</div>
        </div>
      ` : ''}
    </div>

    <!-- FLOATING AI VOICE DOCK & INTERACTIVE STUDIO PLAYER -->
    <div class="deutsch-voice-dock">
      <!-- Live Synchronized Floating Subtitle -->
      <div id="deutschFloatingSubtitle" class="deutsch-floating-subtitle">
        <span class="deutsch-sub-badge uz">🗣️ AI Ustoz (Frau Schmidt)</span>
        <span style="color:#e2e8f0">Darsni boshlash uchun quyidagi «▶ Tinglash» tugmasini bosing.</span>
      </div>

      <!-- Player Main Row -->
      <div class="deutsch-player-main-row">
        <!-- Playback Controls -->
        <div class="deutsch-player-controls">
          <button class="deutsch-ctrl-btn" onclick="DeutschAudioTutor.prev()" title="Oldingi gap">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/></svg>
          </button>

          <button id="deutschPlayMasterBtn" class="deutsch-play-master-btn" onclick="DeutschAudioTutor.togglePlay()" title="Darsni boshlash / tinglash">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z"/></svg>
          </button>

          <button class="deutsch-ctrl-btn" onclick="DeutschAudioTutor.next()" title="Keyingi gap">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/></svg>
          </button>

          <!-- Scrubber bar -->
          <div class="deutsch-scrubber-wrap">
            <div class="deutsch-scrubber-bar" onclick="handleScrubberClick(event)">
              <div id="deutschScrubberFill" class="deutsch-scrubber-fill" style="width:0%"></div>
            </div>
            <span id="deutschStepCounter" style="font-size:0.75rem;font-weight:800;color:#94a3b8;font-family:monospace">0 / 0</span>
          </div>

          <!-- Speed button -->
          <button id="deutschSpeedBtn" class="deutsch-speed-pill" onclick="DeutschAudioTutor.cycleSpeed()" title="Ovoz tezligi">
            1x
          </button>
        </div>

        <!-- Quick Question Input in Dock -->
        <div class="deutsch-dock-ask-wrap">
          <input id="deutschDockQuestionInput" class="deutsch-dock-ask-input" 
                 placeholder="Yana so'rang (masalan: «Nega bu yerda fe'l 2-o'rinda?»)..." 
                 onkeydown="if(event.key==='Enter') submitDockQuestion()">
          <button class="deutsch-dock-send-btn" onclick="submitDockQuestion()" title="AI Lehrerdan so'rash">
            <span>So'rash</span> <span>🚀</span>
          </button>
        </div>
      </div>

      <!-- Recommendation Quick Chips -->
      <div class="deutsch-dock-chips-row">
        <span style="font-size:0.74rem;color:#64748b;font-weight:700">Tezkor savollar:</span>
        <button class="deutsch-dock-chip" onclick="quickAskDeutsch('Mavzu bo\\'yicha yana 3 ta yangi nemischa misol keltirib, o\\'zbekcha tarjimasi bilan tushuntir.')">💡 Yana misol bering</button>
        <button class="deutsch-dock-chip" onclick="quickAskDeutsch('Bu qoida nemis tilida qanday to\\'g\\'ri talaffuz qilinadi va o\\'qiladi?')">🗣️ Qanday o'qiladi?</button>
        <button class="deutsch-dock-chip" onclick="quickAskDeutsch('Menga ushbu mavzu yuzasidan 1 ta qiziqarli sinov savoli ber.')">❓ Mendan so'ra</button>
        <button class="deutsch-dock-chip" onclick="quickAskDeutsch('Darsdagi qiyosiy jadvalni batafsil o\\'zbekchada tushuntirib ber.')">🇺🇿 O'zbekchasi qanday?</button>
      </div>
    </div>
  `;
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
    const playBtn = document.getElementById('deutschPlayMasterBtn');
    if (playBtn) {
      playBtn.innerHTML = this.isPlaying
        ? `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1.5"/><rect x="14" y="5" width="4" height="14" rx="1.5"/></svg>`
        : `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z"/></svg>`;
      playBtn.title = this.isPlaying ? "Pauza" : "Darsni tinglash";
    }

    const subEl = document.getElementById('deutschFloatingSubtitle');
    if (subEl) {
      if (currentSeg) {
        if (currentSeg.lang === 'de') {
          subEl.innerHTML = `
            <span class="deutsch-sub-badge de">🔵 DE</span>
            <strong style="color:#ffffff;font-size:0.96rem">${currentSeg.text}</strong>
            ${currentSeg.subtitleUz ? `<span style="color:#94a3b8;font-size:0.86rem;margin-left:6px">— ${currentSeg.subtitleUz}</span>` : ''}
          `;
        } else {
          subEl.innerHTML = `
            <span class="deutsch-sub-badge uz">🗣️ AI Ustoz (Frau Schmidt)</span>
            <span style="color:#f1f5f9">${currentSeg.text}</span>
          `;
        }
      } else {
        subEl.innerHTML = `
          <span class="deutsch-sub-badge uz">🗣️ Frau Schmidt</span>
          <span style="color:#94a3b8">Darsni boshlash uchun «▶ Play» tugmasini bosing yoki istalgan gapni tanlang.</span>
        `;
      }
    }

    // Scrubber update
    const fill = document.getElementById('deutschScrubberFill');
    if (fill && this.segments.length > 0) {
      const pct = Math.round((this.currentIndex / Math.max(1, this.segments.length - 1)) * 100);
      fill.style.width = `${pct}%`;
    }

    const counter = document.getElementById('deutschStepCounter');
    if (counter && this.segments.length > 0) {
      counter.textContent = `${this.currentIndex + 1} / ${this.segments.length}`;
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
