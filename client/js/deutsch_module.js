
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
}

function switchDeutschTab(tabName) {
  curDeutschTab = tabName;
  stopDeutschSpeech();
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

// TAB 1: KATAK DOSKA & OVOZLI AI
function renderDeutschBoardTab(topic) {
  const b = topic.boardData || {};
  return `
    <!-- DIGITAL NOTEBOOK / BLACKBOARD -->
    <div class="deutsch-notebook-board">
      <div style="margin-bottom:20px;border-bottom:1px dashed rgba(255,255,255,0.12);padding-bottom:16px">
        <h2 style="font-size:1.6rem;font-weight:950;color:#00d2ff;letter-spacing:-0.3px;margin-bottom:6px">
          ${b.headline || topic.title}
        </h2>
        <div style="font-size:0.92rem;color:#94a3b8">${b.subtitleUz || topic.titleUz}</div>
      </div>

      <!-- RULE SECTIONS -->
      ${(b.ruleSections || []).map((sec, idx) => `
        <div style="margin-bottom:24px">
          <div class="deutsch-chalk-title" style="color:${sec.color || '#00f59b'}">
            <span>●</span> ${sec.title}
          </div>

          ${sec.formula ? `
            <div class="deutsch-formula-box" style="border-left-color:${sec.color || '#00d2ff'}">
              ${sec.formula}
            </div>
          ` : ''}

          <p style="font-size:0.92rem;line-height:1.65;color:#e2e8f0;margin-bottom:10px">
            ${sec.explanation}
          </p>

          ${sec.examples && sec.examples.length > 0 ? `
            <div style="background:rgba(255,255,255,0.025);border:1px solid rgba(255,255,255,0.06);border-radius:12px;padding:12px 16px;margin-top:8px">
              ${sec.examples.map(ex => `
                <div style="display:flex;align-items:flex-start;gap:8px;margin-bottom:6px;font-size:0.9rem">
                  <span style="color:${sec.color || '#00d2ff'};font-weight:800">➔</span>
                  <div>
                    <span style="color:#ffffff;font-weight:700">${ex.de}</span>
                    <span style="color:#94a3b8;font-size:0.84rem;margin-left:8px">— ${ex.uz}</span>
                  </div>
                </div>
              `).join('')}
            </div>
          ` : ''}
        </div>
      `).join('')}

      <!-- COMPARISON TABLE -->
      ${b.tableHeaders && b.tableRows && b.tableRows.length > 0 ? `
        <div style="margin-top:20px">
          <div style="font-size:0.95rem;font-weight:800;color:#38bdf8;margin-bottom:8px;display:flex;align-items:center;gap:6px">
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
                ${b.tableRows.map(row => `
                  <tr>
                    ${row.map((cell, cIdx) => `
                      <td style="${cIdx === 0 ? 'font-weight:800;color:#38bdf8' : ''}">${cell}</td>
                    `).join('')}
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      ` : ''}

      <!-- NOTEBOOK NOTE -->
      ${b.notebookNote ? `
        <div class="deutsch-note-box">
          <span style="font-size:1.3rem">📝</span>
          <div>${b.notebookNote}</div>
        </div>
      ` : ''}
    </div>

    <!-- FLOATING AI VOICE CONTROLLER DOCK -->
    <div class="deutsch-voice-dock">
      <div class="voice-controls-row">
        <div style="display:flex;align-items:center;gap:12px">
          <button id="deutschVoiceToggleBtn" class="deutsch-voice-btn" 
                  onclick="playDeutschSpeech('${encodeURIComponent(b.voiceScriptDe || '')}', '${encodeURIComponent(b.voiceScriptUz || '')}')">
            <span>▶ Tinglash / Darsni boshlash</span>
          </button>

          <div id="deutschVoiceWave" class="voice-wave-anim" style="display:none">
            <span class="voice-wave-bar"></span>
            <span class="voice-wave-bar"></span>
            <span class="voice-wave-bar"></span>
            <span class="voice-wave-bar"></span>
          </div>
        </div>

        <div style="display:flex;align-items:center;gap:8px;font-size:0.78rem;color:#94a3b8">
          <span>AI Ustoz: <strong>Frau Schmidt</strong></span>
          <span style="padding:2px 6px;background:rgba(0,245,155,0.15);color:#00f59b;border-radius:6px;font-weight:800">Jonli Ovoz (TTS)</span>
        </div>
      </div>

      <!-- LIVE SUBTITLE BOX -->
      <div id="deutschSubtitleText" class="deutsch-subtitle-pill">
        🗣️ AI Lehrer: Darsni boshlash uchun yuqoridagi «▶ Tinglash» tugmasini bosing.
      </div>
    </div>
  `;
}

// SPEECH ENGINE FOR GERMAN & UZBEK
function playDeutschSpeech(encodedDe, encodedUz) {
  const deScript = decodeURIComponent(encodedDe || '');
  const uzScript = decodeURIComponent(encodedUz || '');

  if (!window.speechSynthesis) {
    alert("Brauzeringiz ovozli sintezni qo'llab-quvvatlamaydi.");
    return;
  }

  if (isDeutschSpeaking) {
    stopDeutschSpeech();
    return;
  }

  window.speechSynthesis.cancel();
  isDeutschSpeaking = true;

  const wave = document.getElementById('deutschVoiceWave');
  if (wave) wave.style.display = 'inline-flex';
  const btn = document.getElementById('deutschVoiceToggleBtn');
  if (btn) btn.innerHTML = `<span>⏸ To'xtatish</span>`;
  const subEl = document.getElementById('deutschSubtitleText');

  const voices = window.speechSynthesis.getVoices() || [];
  const deVoice = voices.find(v => v.lang.startsWith('de')) || null;
  const uzVoice = voices.find(v => v.lang.startsWith('uz') || v.lang.startsWith('ru') || v.lang.startsWith('en')) || null;

  // 1. O'zbekcha qoidani tushuntirish
  const uttUz = new SpeechSynthesisUtterance(uzScript);
  if (uzVoice) uttUz.voice = uzVoice;
  uttUz.rate = 1.0;
  uttUz.onstart = () => {
    if (subEl) subEl.textContent = `🗣️ AI Lehrer (O'zbekcha): ${uzScript}`;
  };

  // 2. Nemischa misollarni sof nemis tilida o'qish
  const uttDe = new SpeechSynthesisUtterance(deScript);
  if (deVoice) uttDe.voice = deVoice;
  uttDe.lang = 'de-DE';
  uttDe.rate = 0.92;
  uttDe.onstart = () => {
    if (subEl) subEl.textContent = `🇩🇪 Deutsch: ${deScript}`;
  };
  uttDe.onend = () => {
    stopDeutschSpeech();
  };

  uttUz.onend = () => {
    if (isDeutschSpeaking && deScript) {
      window.speechSynthesis.speak(uttDe);
    } else {
      stopDeutschSpeech();
    }
  };

  window.speechSynthesis.speak(uttUz);
}

function stopDeutschSpeech() {
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
  isDeutschSpeaking = false;
  const wave = document.getElementById('deutschVoiceWave');
  if (wave) wave.style.display = 'none';
  const btn = document.getElementById('deutschVoiceToggleBtn');
  if (btn) btn.innerHTML = `<span>▶ Tinglash / Darsni boshlash</span>`;
}

function speakGermanWord(word) {
  if (!window.speechSynthesis || !word) return;
  window.speechSynthesis.cancel();
  const clean = word.split(',')[0].trim();
  const utt = new SpeechSynthesisUtterance(clean);
  utt.lang = 'de-DE';
  const voices = window.speechSynthesis.getVoices() || [];
  const deVoice = voices.find(v => v.lang.startsWith('de'));
  if (deVoice) utt.voice = deVoice;
  utt.rate = 0.9;
  window.speechSynthesis.speak(utt);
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
