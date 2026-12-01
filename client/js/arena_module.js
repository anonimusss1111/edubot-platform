// ==========================================================================
// EDU-BOT AI 1v1 ARENA PRO — DEUTSCH (56 TOPICS) + ENGLISH (CEFR/IELTS TOPICS)
// Single-screen 1v1 vs AI Coach OR 2-Player Local Duel • UZ / EN / DE i18n
// ==========================================================================

const arenaState = {
  lang: 'de',          // 'de' | 'en'
  level: 'all',        // 'all' | 'A1' | 'A2' | 'B1' | 'B2'
  topicKey: 'all',     // 'all' | '<level>_<id>'
  topicSearch: '',
  mode: 'ai',          // 'ai' | 'duo'
  aiDiff: 'pro',       // 'easy' | 'pro' | 'master'
  roundCount: 10,      // 5 | 8 | 10 | 15
  p1Name: '',
  p2Name: '',
  // Live match state
  active: false,
  questions: [],
  curIdx: 0,
  p1Score: 0,
  p2Score: 0,
  p1Streak: 0,
  p2Streak: 0,
  p1Correct: 0,
  p1Answered: null,
  p2Answered: null,
  timeLeft: 15,
  roundLocked: false,
  roundLog: [],
  timerId: null,
  aiTimeoutId: null,
  advanceTimeoutId: null
};

function arenaLangUiCode() {
  const l = (typeof currentLang !== 'undefined' ? currentLang : localStorage.getItem('edubot_lang')) || 'uz';
  return ['uz', 'en', 'de'].includes(l) ? l : 'uz';
}

function arenaUi() {
  const l = arenaLangUiCode();
  const dict = {
    uz: {
      title: '1v1 Bilimlar Arenasi',
      sub: 'Nemis va Ingliz tilidagi barcha dars mavzulari asosida tezkor intellektual bellashuv!',
      winsStat: 'G‘alabalar',
      matchesStat: 'Janglar',
      bestScore: 'Rekord',
      stepLang: '1. Tilni tanlang',
      langDeTitle: 'Deutsch AI (Nemis tili)',
      langDeMeta: 'A1–B2 • S. Saidov darsligi mavzulari',
      langEnTitle: 'English AI (Ingliz tili)',
      langEnMeta: 'A1–B2 • Grammatika & IELTS mavzulari',
      stepLevel: '2. Daraja',
      allLevels: 'A1–B2 (Hammasi)',
      stepTopic: '3. Aniq mavzu yoki aralash',
      allTopicsTitle: 'Barcha mavzular (Aralash)',
      allTopicsMeta: 'Tanlangan darajadagi barcha mavzulardan savollar',
      searchPh: 'Mavzuni qidirish...',
      qCountWord: 'savol',
      topicsWord: 'mavzu',
      stepMode: '4. Rejim va sozlamalar',
      modeAi: '🤖 1v1 vs AI Ustoz',
      modeDuo: '👥 1v1 Do‘st bilan',
      diffEasy: 'Oson AI',
      diffPro: 'O‘rta PRO',
      diffMaster: 'Master AI',
      roundsLabel: 'Savollar:',
      youPlaceholder: 'Sizning ismingiz',
      friendPlaceholder: '2-o‘yinchi ismi',
      startBtn: '⚔️ Jangni Boshlash',
      noTopicFound: 'Mavzu topilmadi — boshqa nom yozing',
      roundWord: 'Savol',
      secWord: 'soniya',
      thinking: 'O‘ylamoqda...',
      lockedAns: 'Tanlandi',
      listenBtn: 'Tinglash',
      correctTxt: 'To‘g‘ri!',
      wrongTxt: 'Noto‘g‘ri!',
      timeoutTxt: 'Vaqt tugadi!',
      nextBtn: 'Keyingi savol →',
      finishBtn: 'Yakunlash →',
      quitBtn: '← Chiqish',
      winTitle: 'Tabriklaymiz, G‘ALABA!',
      loseTitle: 'Yaxshi harakat! Keyingi safar yutasiz!',
      drawTitle: 'Jangovor DURRANG!',
      xpAdded: 'XP hisobingizga qo‘shildi!',
      accuracy: 'Aniqlik',
      reviewTitle: 'Jang Tahlili va Xatolar',
      allPerfect: 'Ajoyib! Barcha savollarga bexato javob berdingiz!',
      yourAns: 'Siz:',
      rightAns: 'To‘g‘ri javob:',
      rematch: '🔄 Qayta o‘ynash',
      changeTopic: '📚 Mavzu tanlash',
      aiNameDe: 'Katja AI',
      aiNameEn: 'Emma AI',
      defaultYou: 'Siz',
      defaultFriend: 'Do‘st',
      vocabQPrefix: 'Tarjimasini toping:',
      vocabMeaningOf: 'ma’nosi nima?'
    },
    en: {
      title: '1v1 Language Battle Arena',
      sub: 'Challenge our AI Tutor or a friend across every single German & English lesson topic!',
      winsStat: 'Wins',
      matchesStat: 'Battles',
      bestScore: 'Best Score',
      stepLang: '1. Select Language',
      langDeTitle: 'Deutsch AI (German)',
      langDeMeta: 'A1–B2 • S. Saidov grammar topics',
      langEnTitle: 'English AI (CEFR & IELTS)',
      langEnMeta: 'A1–B2 • Grammar & IELTS topics',
      stepLevel: '2. Level',
      allLevels: 'A1–B2 (All)',
      stepTopic: '3. Pick a Topic or Mixed',
      allTopicsTitle: 'All Topics (Mixed)',
      allTopicsMeta: 'Balanced mix across every topic in this level',
      searchPh: 'Search topic...',
      qCountWord: 'questions',
      topicsWord: 'topics',
      stepMode: '4. Mode & Settings',
      modeAi: '🤖 1v1 vs AI Coach',
      modeDuo: '👥 1v1 Local Friend',
      diffEasy: 'Casual AI',
      diffPro: 'Pro AI',
      diffMaster: 'Master AI',
      roundsLabel: 'Rounds:',
      youPlaceholder: 'Your name',
      friendPlaceholder: 'Player 2 name',
      startBtn: '⚔️ Start Battle',
      noTopicFound: 'No topics match your search',
      roundWord: 'Round',
      secWord: 'sec',
      thinking: 'Thinking...',
      lockedAns: 'Locked in',
      listenBtn: 'Listen',
      correctTxt: 'Correct!',
      wrongTxt: 'Incorrect!',
      timeoutTxt: 'Time up!',
      nextBtn: 'Next round →',
      finishBtn: 'See Results →',
      quitBtn: '← Exit',
      winTitle: 'Victory! You Won!',
      loseTitle: 'Great match! Try again!',
      drawTitle: 'Close Draw!',
      xpAdded: 'XP awarded!',
      accuracy: 'Accuracy',
      reviewTitle: 'Round Breakdown',
      allPerfect: 'Flawless victory — zero mistakes!',
      yourAns: 'Your answer:',
      rightAns: 'Correct answer:',
      rematch: '🔄 Rematch',
      changeTopic: '📚 Choose Topic',
      aiNameDe: 'Katja AI',
      aiNameEn: 'Emma AI',
      defaultYou: 'You',
      defaultFriend: 'Player 2',
      vocabQPrefix: 'Choose translation:',
      vocabMeaningOf: 'means?'
    },
    de: {
      title: '1v1 Sprach-Arena',
      sub: 'Tritt gegen deinen KI-Coach oder einen Freund in allen Deutsch- & Englisch-Themen an!',
      winsStat: 'Siege',
      matchesStat: 'Duelle',
      bestScore: 'Rekord',
      stepLang: '1. Sprache wählen',
      langDeTitle: 'Deutsch AI',
      langDeMeta: 'A1–B2 • Alle S. Saidov Themen',
      langEnTitle: 'English AI',
      langEnMeta: 'A1–B2 • Grammatik & IELTS Themen',
      stepLevel: '2. Niveau',
      allLevels: 'A1–B2 (Alle)',
      stepTopic: '3. Thema oder Gemischt',
      allTopicsTitle: 'Alle Themen (Gemischt)',
      allTopicsMeta: 'Fragen aus allen Themen dieser Stufe',
      searchPh: 'Thema suchen...',
      qCountWord: 'Fragen',
      topicsWord: 'Themen',
      stepMode: '4. Modus & Runden',
      modeAi: '🤖 1v1 vs KI-Trainer',
      modeDuo: '👥 1v1 Freund',
      diffEasy: 'Leicht KI',
      diffPro: 'Profi KI',
      diffMaster: 'Meister KI',
      roundsLabel: 'Runden:',
      youPlaceholder: 'Dein Name',
      friendPlaceholder: 'Spieler 2 Name',
      startBtn: '⚔️ Duell Starten',
      noTopicFound: 'Kein Thema gefunden',
      roundWord: 'Runde',
      secWord: 'Sek.',
      thinking: 'Überlegt...',
      lockedAns: 'Gewählt',
      listenBtn: 'Anhören',
      correctTxt: 'Richtig!',
      wrongTxt: 'Falsch!',
      timeoutTxt: 'Zeit abgelaufen!',
      nextBtn: 'Nächste Frage →',
      finishBtn: 'Ergebnis →',
      quitBtn: '← Zurück',
      winTitle: 'Sieg! Du hast gewonnen!',
      loseTitle: 'Stark gekämpft! Gleich nochmal!',
      drawTitle: 'Unentschieden!',
      xpAdded: 'XP gutgeschrieben!',
      accuracy: 'Genauigkeit',
      reviewTitle: 'Auswertung & Fehler',
      allPerfect: 'Perfekt! Alles richtig beantwortet!',
      yourAns: 'Deine Antwort:',
      rightAns: 'Richtig:',
      rematch: '🔄 Revanche',
      changeTopic: '📚 Thema wechseln',
      aiNameDe: 'Katja AI',
      aiNameEn: 'Emma AI',
      defaultYou: 'Du',
      defaultFriend: 'Spieler 2',
      vocabQPrefix: 'Bedeutung wählen:',
      vocabMeaningOf: 'bedeutet?'
    }
  };
  return dict[l] || dict.uz;
}

function arenaEsc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getArenaStats() {
  try {
    return JSON.parse(localStorage.getItem('edubot_arena_stats') || '{"wins":0,"matches":0,"bestScore":0}');
  } catch (e) {
    return { wins: 0, matches: 0, bestScore: 0 };
  }
}

function saveArenaStats(st) {
  try { localStorage.setItem('edubot_arena_stats', JSON.stringify(st)); } catch (e) {}
}

function getArenaBank(lang) {
  if (lang === 'en') return typeof ENGLISH_LEVELS !== 'undefined' ? ENGLISH_LEVELS : null;
  return typeof DEUTSCH_LEVELS !== 'undefined' ? DEUTSCH_LEVELS : null;
}

function arenaShuffle(arr) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function extractQuestionsFromTopic(lang, level, topic, allVocabPool) {
  const list = [];
  const label = `${level} • ${topic.title}`;

  // 1. Direct quiz questions (Deutsch questions & English questions)
  (topic.questions || []).forEach((item) => {
    if (!item || !item.q || !Array.isArray(item.opts) || item.opts.length < 2) return;
    list.push({
      topicLabel: label,
      q: item.q,
      opts: item.opts.slice(0, 4),
      ans: Number(item.ans) || 0,
      hint: item.hint || item.explain || '',
      ttsText: lang === 'en' ? item.q.replace(/___+/g, item.opts[item.ans] || '') : (item.opts[item.ans] || '')
    });
  });

  // 2. Grammar trainer exercises (Deutsch S. Saidov)
  if (topic.exercises && Array.isArray(topic.exercises.trainer)) {
    topic.exercises.trainer.forEach((tr) => {
      if (!tr || !tr.prompt || !Array.isArray(tr.options) || tr.options.length < 2) return;
      list.push({
        topicLabel: label,
        q: tr.prompt,
        opts: tr.options.slice(0, 4),
        ans: Number(tr.ans) || 0,
        hint: tr.explain || '',
        ttsText: tr.prompt.replace(/___+/g, tr.options[tr.ans] || '')
      });
    });
  }

  // 3. GapFill exercise (Deutsch S. Saidov)
  if (topic.exercises && topic.exercises.gapFill && topic.exercises.gapFill.sentence) {
    const gf = topic.exercises.gapFill;
    if (Array.isArray(gf.options) && gf.options.length >= 2) {
      const idx = Number.isInteger(gf.correct) ? gf.correct : (Number(gf.ans) || 0);
      list.push({
        topicLabel: label,
        q: gf.sentence,
        opts: gf.options.slice(0, 4),
        ans: idx,
        hint: gf.explanation || '',
        ttsText: gf.sentence.replace(/_{2,}/g, gf.options[idx] || '')
      });
    }
  }

  // 4. Vocabulary flashcards -> clean 4-option MCQs
  const ui = arenaUi();
  (topic.vocabulary || []).forEach((v) => {
    if (!v || !v.word || !v.uz) return;
    const headWord = v.article ? `${v.article} ${v.word}` : v.word;
    const distractors = arenaShuffle(
      allVocabPool.filter((other) => other.uz && other.uz.toLowerCase() !== v.uz.toLowerCase())
    ).slice(0, 3).map((x) => x.uz);
    if (distractors.length < 2) return;
    const rawOpts = [v.uz, ...distractors];
    const shuffled = arenaShuffle(rawOpts);
    const rightIdx = shuffled.indexOf(v.uz);
    list.push({
      topicLabel: label,
      q: `${ui.vocabQPrefix} «${headWord}»`,
      opts: shuffled,
      ans: rightIdx,
      hint: v.example ? `${headWord} — ${v.uz} (${v.example})` : `${headWord} — ${v.uz}`,
      ttsText: v.example || headWord
    });
  });

  return list;
}

function collectAllVocab(bank) {
  const out = [];
  if (!bank) return out;
  ['A1', 'A2', 'B1', 'B2'].forEach((lv) => {
    ((bank[lv] && bank[lv].topics) || []).forEach((t) => {
      (t.vocabulary || []).forEach((v) => {
        if (v && v.word && v.uz) out.push(v);
      });
    });
  });
  return out;
}

function getArenaTopicsList(lang, levelFilter) {
  const bank = getArenaBank(lang);
  if (!bank) return [];
  const vocabPool = collectAllVocab(bank);
  const lvls = levelFilter === 'all' ? ['A1', 'A2', 'B1', 'B2'] : [levelFilter];
  const items = [];
  lvls.forEach((lv) => {
    const topics = (bank[lv] && bank[lv].topics) || [];
    topics.forEach((t) => {
      const qs = extractQuestionsFromTopic(lang, lv, t, vocabPool);
      if (qs.length > 0) {
        items.push({
          key: `${lv}_${t.id}`,
          level: lv,
          id: t.id,
          color: t.color || (bank[lv] && bank[lv].color) || '#0284c7',
          title: t.title,
          titleUz: t.titleUz || '',
          section: (t.saidovRef && t.saidovRef.section) ? t.saidovRef.section.split('.')[0] : `${lv} #${t.id}`,
          qCount: qs.length
        });
      }
    });
  });
  return items;
}

function buildArenaQuestions(lang, levelFilter, topicKey, targetCount) {
  const bank = getArenaBank(lang);
  if (!bank) return [];
  const vocabPool = collectAllVocab(bank);
  const lvls = levelFilter === 'all' ? ['A1', 'A2', 'B1', 'B2'] : [levelFilter];
  let pool = [];
  lvls.forEach((lv) => {
    const topics = (bank[lv] && bank[lv].topics) || [];
    topics.forEach((t) => {
      const k = `${lv}_${t.id}`;
      if (topicKey !== 'all' && k !== topicKey) return;
      pool.push(...extractQuestionsFromTopic(lang, lv, t, vocabPool));
    });
  });
  if (!pool.length) return [];
  return arenaShuffle(pool).slice(0, Math.min(targetCount || 10, pool.length));
}

function stopArenaTimers() {
  if (arenaState.timerId) { clearInterval(arenaState.timerId); arenaState.timerId = null; }
  if (arenaState.aiTimeoutId) { clearTimeout(arenaState.aiTimeoutId); arenaState.aiTimeoutId = null; }
  if (arenaState.advanceTimeoutId) { clearTimeout(arenaState.advanceTimeoutId); arenaState.advanceTimeoutId = null; }
  document.removeEventListener('keydown', handleArenaKeydown);
}

function speakArenaText(text) {
  const clean = String(text || '').trim();
  if (!clean) return;
  if (arenaState.lang === 'en') {
    if (typeof speakEnglishWord === 'function') speakEnglishWord(clean, false);
  } else {
    if (typeof speakGermanWord === 'function') speakGermanWord(clean, false);
  }
}

// ===== MAIN ENTRY =====
function renderArenaHub(container) {
  stopArenaTimers();
  arenaState.active = false;
  const target = container || document.getElementById('battleContent') || document.getElementById('battlePageContent');
  if (!target) return;
  if (typeof scrollToWorkspaceTop === 'function') scrollToWorkspaceTop();

  const ui = arenaUi();
  const stats = getArenaStats();
  const deTopicsCount = getArenaTopicsList('de', 'all').length;
  const enTopicsCount = getArenaTopicsList('en', 'all').length;
  const levelTopics = getArenaTopicsList(arenaState.lang, arenaState.level);

  // Ensure valid topicKey for active filter
  if (arenaState.topicKey !== 'all' && !levelTopics.some((t) => t.key === arenaState.topicKey)) {
    arenaState.topicKey = 'all';
  }
  const qQuery = (arenaState.topicSearch || '').toLowerCase().trim();
  const visibleTopics = qQuery
    ? levelTopics.filter((t) => (`${t.title} ${t.titleUz} ${t.section}`).toLowerCase().includes(qQuery))
    : levelTopics;

  const totalPoolForLevel = levelTopics.reduce((a, t) => a + t.qCount, 0);

  target.innerHTML = `
    <div class="arena-wrap" style="animation:fadeIn .22s ease;">
      <div class="arena-hero">
        <div class="arena-hero-left">
          <div class="arena-emblem">
            <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M14.5 17.5L3 6V3h3l11.5 11.5"/><path d="M13 19l6 2 2-6-4.5-4.5"/><path d="M9.5 6.5L6.5 9.5"/><path d="M19 13l-3-3"/>
            </svg>
          </div>
          <div>
            <h1 class="arena-title">${ui.title}</h1>
            <p class="arena-sub">${ui.sub}</p>
          </div>
        </div>
        <div class="arena-stats-pills">
          <div class="arena-stat-chip">
            <span>🏆 ${ui.winsStat}</span>
            <strong>${stats.wins}</strong>
          </div>
          <div class="arena-stat-chip">
            <span>⚔️ ${ui.matchesStat}</span>
            <strong>${stats.matches}</strong>
          </div>
          <div class="arena-stat-chip">
            <span>⚡ ${ui.bestScore}</span>
            <strong>${stats.bestScore}</strong>
          </div>
        </div>
      </div>

      <!-- STEP 1: LANGUAGE SELECTION -->
      <div class="arena-panel">
        <div class="arena-section-lbl">${ui.stepLang}</div>
        <div class="arena-lang-grid">
          <div class="arena-lang-card ${arenaState.lang === 'de' ? 'active de' : ''}" onclick="setArenaLang('de')">
            <span class="arena-lang-badge">DE</span>
            <div style="flex:1;min-width:0;">
              <div class="arena-card-title">${ui.langDeTitle}</div>
              <div class="arena-card-meta">${ui.langDeMeta}</div>
            </div>
            <span class="arena-count-pill">${deTopicsCount} ${ui.topicsWord}</span>
          </div>
          <div class="arena-lang-card ${arenaState.lang === 'en' ? 'active en' : ''}" onclick="setArenaLang('en')">
            <span class="arena-lang-badge en">EN</span>
            <div style="flex:1;min-width:0;">
              <div class="arena-card-title">${ui.langEnTitle}</div>
              <div class="arena-card-meta">${ui.langEnMeta}</div>
            </div>
            <span class="arena-count-pill">${enTopicsCount} ${ui.topicsWord}</span>
          </div>
        </div>
      </div>

      <!-- STEP 2 & 3: LEVEL + TOPICS -->
      <div class="arena-panel">
        <div class="arena-panel-head">
          <div>
            <div class="arena-section-lbl" style="margin-bottom:6px;">${ui.stepLevel} &amp; ${ui.stepTopic}</div>
            <div class="arena-pill-strip">
              ${['all', 'A1', 'A2', 'B1', 'B2'].map((lv) => `
                <button class="arena-pill ${arenaState.level === lv ? 'active' : ''}" onclick="setArenaLevel('${lv}')">
                  ${lv === 'all' ? ui.allLevels : lv}
                </button>
              `).join('')}
            </div>
          </div>
          <input type="text" class="arena-search-inp" placeholder="${ui.searchPh}" value="${arenaEsc(arenaState.topicSearch)}" oninput="setArenaTopicSearch(this.value)" />
        </div>

        <div class="arena-topics-grid" id="arenaTopicsGrid">
          ${!qQuery ? `
            <div class="arena-topic-chip ${arenaState.topicKey === 'all' ? 'active' : ''}" onclick="setArenaTopic('all')">
              <div class="arena-topic-top">
                <span class="arena-topic-sec">⚡ MIX</span>
                <span class="arena-topic-q">${totalPoolForLevel} ${ui.qCountWord}</span>
              </div>
              <div class="arena-topic-name">${ui.allTopicsTitle}</div>
              <div class="arena-topic-uz">${ui.allTopicsMeta}</div>
            </div>
          ` : ''}

          ${visibleTopics.length ? visibleTopics.map((tp) => `
            <div class="arena-topic-chip ${arenaState.topicKey === tp.key ? 'active' : ''}" style="--tp-color:${tp.color}" onclick="setArenaTopic('${tp.key}')">
              <div class="arena-topic-top">
                <span class="arena-topic-sec" style="color:${tp.color};">${arenaEsc(tp.section)}</span>
                <span class="arena-topic-q">${tp.qCount} ${ui.qCountWord}</span>
              </div>
              <div class="arena-topic-name">${arenaEsc(tp.title)}</div>
              ${tp.titleUz ? `<div class="arena-topic-uz">${arenaEsc(tp.titleUz)}</div>` : ''}
            </div>
          `).join('') : `<div style="grid-column:1/-1;padding:18px;text-align:center;color:var(--de-muted);font-weight:700;">${ui.noTopicFound}</div>`}
        </div>
      </div>

      <!-- STEP 4: MODE & LAUNCH -->
      <div class="arena-panel">
        <div class="arena-section-lbl">${ui.stepMode}</div>
        <div class="arena-controls-row">
          <div class="arena-pill-strip">
            <button class="arena-pill ${arenaState.mode === 'ai' ? 'active' : ''}" onclick="setArenaMode('ai')">${ui.modeAi}</button>
            <button class="arena-pill ${arenaState.mode === 'duo' ? 'active' : ''}" onclick="setArenaMode('duo')">${ui.modeDuo}</button>
          </div>

          ${arenaState.mode === 'ai' ? `
            <div class="arena-pill-strip">
              <button class="arena-pill ${arenaState.aiDiff === 'easy' ? 'active alt' : ''}" onclick="setArenaDiff('easy')">${ui.diffEasy}</button>
              <button class="arena-pill ${arenaState.aiDiff === 'pro' ? 'active alt' : ''}" onclick="setArenaDiff('pro')">${ui.diffPro}</button>
              <button class="arena-pill ${arenaState.aiDiff === 'master' ? 'active alt' : ''}" onclick="setArenaDiff('master')">${ui.diffMaster}</button>
            </div>
          ` : ''}

          <div class="arena-pill-strip">
            <span style="padding:5px 8px;font-size:0.75rem;font-weight:800;color:var(--de-muted);">${ui.roundsLabel}</span>
            ${[5, 8, 10, 15].map((cnt) => `
              <button class="arena-pill ${arenaState.roundCount === cnt ? 'active' : ''}" onclick="setArenaRoundCount(${cnt})">${cnt}</button>
            `).join('')}
          </div>
        </div>

        <div class="arena-names-row">
          <input id="arenaP1Input" class="arena-name-inp" placeholder="${ui.youPlaceholder}" value="${arenaEsc(arenaState.p1Name)}" oninput="arenaState.p1Name=this.value" />
          ${arenaState.mode === 'duo'
            ? `<input id="arenaP2Input" class="arena-name-inp" placeholder="${ui.friendPlaceholder}" value="${arenaEsc(arenaState.p2Name)}" oninput="arenaState.p2Name=this.value" />`
            : `<div class="arena-ai-badge">${arenaState.lang === 'en' ? '👩 Emma AI' : '👩 Katja AI'} • ${arenaState.aiDiff.toUpperCase()}</div>`}
          <button class="arena-start-btn" onclick="startArenaMatch()">${ui.startBtn}</button>
        </div>
      </div>
    </div>
  `;
}

function setArenaLang(lang) {
  arenaState.lang = lang === 'en' ? 'en' : 'de';
  arenaState.level = 'all';
  arenaState.topicKey = 'all';
  arenaState.topicSearch = '';
  renderArenaHub();
}

function setArenaLevel(lv) {
  arenaState.level = lv;
  arenaState.topicKey = 'all';
  renderArenaHub();
}

function setArenaTopic(key) {
  arenaState.topicKey = key;
  renderArenaHub();
}

function setArenaTopicSearch(val) {
  arenaState.topicSearch = val || '';
  const grid = document.getElementById('arenaTopicsGrid');
  if (!grid) return renderArenaHub();
  const ui = arenaUi();
  const levelTopics = getArenaTopicsList(arenaState.lang, arenaState.level);
  const qQuery = arenaState.topicSearch.toLowerCase().trim();
  const visibleTopics = qQuery
    ? levelTopics.filter((t) => (`${t.title} ${t.titleUz} ${t.section}`).toLowerCase().includes(qQuery))
    : levelTopics;
  const totalPoolForLevel = levelTopics.reduce((a, t) => a + t.qCount, 0);

  grid.innerHTML = `
    ${!qQuery ? `
      <div class="arena-topic-chip ${arenaState.topicKey === 'all' ? 'active' : ''}" onclick="setArenaTopic('all')">
        <div class="arena-topic-top">
          <span class="arena-topic-sec">⚡ MIX</span>
          <span class="arena-topic-q">${totalPoolForLevel} ${ui.qCountWord}</span>
        </div>
        <div class="arena-topic-name">${ui.allTopicsTitle}</div>
        <div class="arena-topic-uz">${ui.allTopicsMeta}</div>
      </div>
    ` : ''}
    ${visibleTopics.length ? visibleTopics.map((tp) => `
      <div class="arena-topic-chip ${arenaState.topicKey === tp.key ? 'active' : ''}" style="--tp-color:${tp.color}" onclick="setArenaTopic('${tp.key}')">
        <div class="arena-topic-top">
          <span class="arena-topic-sec" style="color:${tp.color};">${arenaEsc(tp.section)}</span>
          <span class="arena-topic-q">${tp.qCount} ${ui.qCountWord}</span>
        </div>
        <div class="arena-topic-name">${arenaEsc(tp.title)}</div>
        ${tp.titleUz ? `<div class="arena-topic-uz">${arenaEsc(tp.titleUz)}</div>` : ''}
      </div>
    `).join('') : `<div style="grid-column:1/-1;padding:18px;text-align:center;color:var(--de-muted);font-weight:700;">${ui.noTopicFound}</div>`}
  `;
}

function setArenaMode(mode) {
  arenaState.mode = mode === 'duo' ? 'duo' : 'ai';
  renderArenaHub();
}

function setArenaDiff(diff) {
  arenaState.aiDiff = diff;
  renderArenaHub();
}

function setArenaRoundCount(cnt) {
  arenaState.roundCount = Number(cnt) || 10;
  renderArenaHub();
}

function startArenaMatch() {
  stopArenaTimers();
  const ui = arenaUi();
  const qs = buildArenaQuestions(arenaState.lang, arenaState.level, arenaState.topicKey, arenaState.roundCount);
  if (!qs.length) return;

  const userDefault = (typeof currentUser !== 'undefined' && currentUser && currentUser.name) ? currentUser.name.split(' ')[0] : ui.defaultYou;
  arenaState.p1Name = (arenaState.p1Name || '').trim() || userDefault;
  arenaState.p2Name = arenaState.mode === 'ai'
    ? (arenaState.lang === 'en' ? ui.aiNameEn : ui.aiNameDe)
    : ((arenaState.p2Name || '').trim() || ui.defaultFriend);

  arenaState.active = true;
  arenaState.questions = qs;
  arenaState.curIdx = 0;
  arenaState.p1Score = 0;
  arenaState.p2Score = 0;
  arenaState.p1Streak = 0;
  arenaState.p2Streak = 0;
  arenaState.p1Correct = 0;
  arenaState.roundLog = [];

  document.addEventListener('keydown', handleArenaKeydown);
  renderArenaRound();
}

function renderArenaRound() {
  if (arenaState.curIdx >= arenaState.questions.length) {
    renderArenaResult();
    return;
  }
  const target = document.getElementById('battleContent') || document.getElementById('battlePageContent');
  if (!target) return;
  if (typeof scrollToWorkspaceTop === 'function') scrollToWorkspaceTop();

  const ui = arenaUi();
  const qObj = arenaState.questions[arenaState.curIdx];
  arenaState.p1Answered = null;
  arenaState.p2Answered = null;
  arenaState.roundLocked = false;
  arenaState.timeLeft = 15;

  const totalR = arenaState.questions.length;
  const pctBar = Math.round(((arenaState.curIdx + 1) / totalR) * 100);

  if (arenaState.mode === 'ai') {
    target.innerHTML = `
      <div class="arena-wrap">
        <div class="arena-stage-top">
          <button class="daxshat-back-btn" style="padding:6px 12px;font-size:0.78rem;" onclick="renderArenaHub()">${ui.quitBtn}</button>
          <div class="arena-progress-pill">${ui.roundWord} ${arenaState.curIdx + 1} / ${totalR}</div>
          <div class="arena-timer-badge" id="arenaTimerDisp">⏱ 15 ${ui.secWord}</div>
        </div>

        <div class="arena-vs-board">
          <div class="arena-player-card p1">
            <div class="arena-player-row">
              <span class="arena-player-avatar">🎓</span>
              <div>
                <div class="arena-player-name">${arenaEsc(arenaState.p1Name)}</div>
                <div class="arena-player-sub" id="arenaP1Sub">${arenaState.p1Streak >= 2 ? `🔥 x${arenaState.p1Streak}` : ''}</div>
              </div>
            </div>
            <div class="arena-player-pts" id="arenaP1Pts">${arenaState.p1Score}</div>
          </div>

          <div class="arena-vs-center">VS</div>

          <div class="arena-player-card p2">
            <div class="arena-player-row">
              <span class="arena-player-avatar">${arenaState.lang === 'en' ? '🇬🇧' : '🇩🇪'}</span>
              <div>
                <div class="arena-player-name">${arenaEsc(arenaState.p2Name)}</div>
                <div class="arena-player-sub" id="arenaP2Sub">${ui.thinking}</div>
              </div>
            </div>
            <div class="arena-player-pts" id="arenaP2Pts">${arenaState.p2Score}</div>
          </div>
        </div>

        <div class="arena-timer-track"><div id="arenaTimerBar" class="arena-timer-fill" style="width:100%;"></div></div>

        <div class="arena-q-card">
          <div class="arena-q-head">
            <span class="arena-q-tag">${arenaEsc(qObj.topicLabel)}</span>
            ${qObj.ttsText ? `<button class="deutsch-tts-mini" onclick="speakArenaText('${arenaEsc(qObj.ttsText).replace(/'/g, "\\'")}')">🔊 ${ui.listenBtn}</button>` : ''}
          </div>
          <div class="arena-q-text">${arenaEsc(qObj.q)}</div>
          <div class="arena-opts-grid">
            ${qObj.opts.map((opt, idx) => `
              <button id="arenaOpt_${idx}" class="arena-opt-btn" onclick="submitArenaAnswer(1, ${idx})">
                <span class="arena-key-cap">${idx + 1}</span>
                <span>${arenaEsc(opt)}</span>
              </button>
            `).join('')}
          </div>
          <div id="arenaFeedbackBox" style="display:none;margin-top:14px;"></div>
        </div>
      </div>
    `;

    // Schedule smart AI opponent answer
    const speedRange = arenaState.aiDiff === 'master' ? [2200, 4600] : (arenaState.aiDiff === 'pro' ? [3400, 6800] : [5200, 9200]);
    const aiDelay = speedRange[0] + Math.random() * (speedRange[1] - speedRange[0]);
    const aiAcc = arenaState.aiDiff === 'master' ? 0.9 : (arenaState.aiDiff === 'pro' ? 0.78 : 0.62);
    arenaState.aiTimeoutId = setTimeout(() => {
      if (arenaState.roundLocked) return;
      let aiChoice = qObj.ans;
      if (Math.random() > aiAcc) {
        const wrong = qObj.opts.map((_, idx) => idx).filter((idx) => idx !== qObj.ans);
        aiChoice = wrong[Math.floor(Math.random() * wrong.length)] ?? 0;
      }
      arenaState.p2Answered = { idx: aiChoice, timeLeft: arenaState.timeLeft };
      const p2Sub = document.getElementById('arenaP2Sub');
      if (p2Sub) p2Sub.textContent = `✓ ${ui.lockedAns}`;
      if (arenaState.p1Answered !== null) finalizeArenaRound();
    }, aiDelay);
  } else {
    // 2-Player Local Split Duel (Desktop 1-4 vs Q-W-E-R OR Touch on Tablet/Phone)
    const p2Keys = ['Q', 'W', 'E', 'R'];
    target.innerHTML = `
      <div class="arena-wrap">
        <div class="arena-stage-top">
          <button class="daxshat-back-btn" style="padding:6px 12px;font-size:0.78rem;" onclick="renderArenaHub()">${ui.quitBtn}</button>
          <div class="arena-progress-pill">${ui.roundWord} ${arenaState.curIdx + 1} / ${totalR} • ${arenaEsc(qObj.topicLabel)}</div>
          <div class="arena-timer-badge" id="arenaTimerDisp">⏱ 15 ${ui.secWord}</div>
        </div>

        <div class="arena-duo-grid">
          <div class="arena-q-card" style="border-top:4px solid #0284c7;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <strong style="color:#38bdf8;">🎓 ${arenaEsc(arenaState.p1Name)}</strong>
              <strong style="font-size:1.15rem;" id="arenaP1Pts">${arenaState.p1Score}</strong>
            </div>
            <div class="arena-q-text" style="font-size:1.05rem;">${arenaEsc(qObj.q)}</div>
            <div class="arena-opts-col">
              ${qObj.opts.map((opt, idx) => `
                <button id="arenaP1Btn_${idx}" class="arena-opt-btn" onclick="submitArenaAnswer(1, ${idx})">
                  <span class="arena-key-cap">${idx + 1}</span>
                  <span>${arenaEsc(opt)}</span>
                </button>
              `).join('')}
            </div>
          </div>

          <div class="arena-q-card" style="border-top:4px solid #a855f7;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <strong style="color:#c084fc;">👥 ${arenaEsc(arenaState.p2Name)}</strong>
              <strong style="font-size:1.15rem;" id="arenaP2Pts">${arenaState.p2Score}</strong>
            </div>
            <div class="arena-q-text" style="font-size:1.05rem;">${arenaEsc(qObj.q)}</div>
            <div class="arena-opts-col">
              ${qObj.opts.map((opt, idx) => `
                <button id="arenaP2Btn_${idx}" class="arena-opt-btn" onclick="submitArenaAnswer(2, ${idx})">
                  <span class="arena-key-cap alt">${p2Keys[idx] || idx + 1}</span>
                  <span>${arenaEsc(opt)}</span>
                </button>
              `).join('')}
            </div>
          </div>
        </div>
        <div id="arenaFeedbackBox" style="display:none;margin-top:12px;"></div>
      </div>
    `;
  }

  arenaState.timerId = setInterval(() => {
    arenaState.timeLeft--;
    const disp = document.getElementById('arenaTimerDisp');
    const bar = document.getElementById('arenaTimerBar');
    if (disp) disp.textContent = `⏱ ${Math.max(0, arenaState.timeLeft)} ${ui.secWord}`;
    if (bar) bar.style.width = `${Math.max(0, Math.round((arenaState.timeLeft / 15) * 100))}%`;
    if (arenaState.timeLeft <= 0) {
      finalizeArenaRound();
    }
  }, 1000);
}

function handleArenaKeydown(e) {
  if (!arenaState.active || arenaState.roundLocked) return;
  const k = String(e.key || '').toLowerCase();
  const qObj = arenaState.questions[arenaState.curIdx];
  if (!qObj) return;
  if (['1', '2', '3', '4'].includes(k)) {
    const idx = Number(k) - 1;
    if (idx < qObj.opts.length) submitArenaAnswer(1, idx);
  }
  if (arenaState.mode === 'duo') {
    const p2Map = { q: 0, w: 1, e: 2, r: 3 };
    if (p2Map[k] !== undefined && p2Map[k] < qObj.opts.length) {
      submitArenaAnswer(2, p2Map[k]);
    }
  }
}

function submitArenaAnswer(player, optIdx) {
  if (!arenaState.active || arenaState.roundLocked) return;
  const ui = arenaUi();
  if (player === 1 && arenaState.p1Answered === null) {
    arenaState.p1Answered = { idx: optIdx, timeLeft: arenaState.timeLeft };
    if (arenaState.mode === 'ai') {
      const btn = document.getElementById(`arenaOpt_${optIdx}`);
      if (btn) btn.classList.add('selected');
      // If AI hasn't answered yet, give up to 500ms or resolve immediately cleanly
      if (arenaState.p2Answered === null) {
        const sub = document.getElementById('arenaP1Sub');
        if (sub) sub.textContent = `✓ ${ui.lockedAns}`;
        if (arenaState.aiTimeoutId) clearTimeout(arenaState.aiTimeoutId);
        const qObj = arenaState.questions[arenaState.curIdx];
        const aiAcc = arenaState.aiDiff === 'master' ? 0.9 : (arenaState.aiDiff === 'pro' ? 0.78 : 0.62);
        let aiChoice = qObj.ans;
        if (Math.random() > aiAcc) {
          const wrong = qObj.opts.map((_, i) => i).filter((i) => i !== qObj.ans);
          aiChoice = wrong[Math.floor(Math.random() * wrong.length)] ?? 0;
        }
        arenaState.p2Answered = { idx: aiChoice, timeLeft: Math.max(0, arenaState.timeLeft - 1) };
      }
      finalizeArenaRound();
    } else {
      const btn = document.getElementById(`arenaP1Btn_${optIdx}`);
      if (btn) btn.classList.add('selected');
      if (arenaState.p2Answered !== null) finalizeArenaRound();
    }
  } else if (player === 2 && arenaState.p2Answered === null && arenaState.mode === 'duo') {
    arenaState.p2Answered = { idx: optIdx, timeLeft: arenaState.timeLeft };
    const btn = document.getElementById(`arenaP2Btn_${optIdx}`);
    if (btn) btn.classList.add('selected');
    if (arenaState.p1Answered !== null) finalizeArenaRound();
  }
}

function finalizeArenaRound() {
  if (arenaState.roundLocked) return;
  arenaState.roundLocked = true;
  if (arenaState.timerId) { clearInterval(arenaState.timerId); arenaState.timerId = null; }
  if (arenaState.aiTimeoutId) { clearTimeout(arenaState.aiTimeoutId); arenaState.aiTimeoutId = null; }

  const ui = arenaUi();
  const qObj = arenaState.questions[arenaState.curIdx];
  const rightIdx = qObj.ans;

  const p1Ok = arenaState.p1Answered && arenaState.p1Answered.idx === rightIdx;
  const p2Ok = arenaState.p2Answered && arenaState.p2Answered.idx === rightIdx;

  let p1Gain = 0;
  let p2Gain = 0;
  if (p1Ok) {
    arenaState.p1Correct++;
    arenaState.p1Streak++;
    p1Gain = 15 + Math.max(0, arenaState.p1Answered.timeLeft) + (arenaState.p1Streak >= 2 ? 5 : 0);
    arenaState.p1Score += p1Gain;
  } else {
    arenaState.p1Streak = 0;
  }

  if (p2Ok) {
    arenaState.p2Streak++;
    p2Gain = 15 + Math.max(0, arenaState.p2Answered.timeLeft) + (arenaState.p2Streak >= 2 ? 5 : 0);
    arenaState.p2Score += p2Gain;
  } else {
    arenaState.p2Streak = 0;
  }

  arenaState.roundLog.push({
    q: qObj.q,
    opts: qObj.opts,
    rightIdx,
    userIdx: arenaState.p1Answered ? arenaState.p1Answered.idx : -1,
    isOk: Boolean(p1Ok),
    hint: qObj.hint || '',
    ttsText: qObj.ttsText || ''
  });

  // Update visual buttons
  if (arenaState.mode === 'ai') {
    qObj.opts.forEach((_, idx) => {
      const b = document.getElementById(`arenaOpt_${idx}`);
      if (!b) return;
      b.disabled = true;
      if (idx === rightIdx) b.classList.add('correct');
      else if (arenaState.p1Answered && arenaState.p1Answered.idx === idx) b.classList.add('wrong');
    });
  } else {
    qObj.opts.forEach((_, idx) => {
      const b1 = document.getElementById(`arenaP1Btn_${idx}`);
      const b2 = document.getElementById(`arenaP2Btn_${idx}`);
      if (b1) {
        b1.disabled = true;
        if (idx === rightIdx) b1.classList.add('correct');
        else if (arenaState.p1Answered && arenaState.p1Answered.idx === idx) b1.classList.add('wrong');
      }
      if (b2) {
        b2.disabled = true;
        if (idx === rightIdx) b2.classList.add('correct');
        else if (arenaState.p2Answered && arenaState.p2Answered.idx === idx) b2.classList.add('wrong');
      }
    });
  }

  const p1Pts = document.getElementById('arenaP1Pts');
  const p2Pts = document.getElementById('arenaP2Pts');
  const p2Sub = document.getElementById('arenaP2Sub');
  if (p1Pts) p1Pts.textContent = arenaState.p1Score;
  if (p2Pts) p2Pts.textContent = arenaState.p2Score;
  if (p2Sub) p2Sub.textContent = p2Ok ? `✅ +${p2Gain}` : '❌';

  const fb = document.getElementById('arenaFeedbackBox');
  const isLast = arenaState.curIdx + 1 >= arenaState.questions.length;
  if (fb) {
    fb.style.display = 'flex';
    fb.className = `arena-fb-box ${p1Ok ? 'ok' : 'bad'}`;
    fb.innerHTML = `
      <div style="flex:1;">
        <div style="font-weight:900;font-size:0.9rem;">
          ${p1Ok ? `✅ ${ui.correctTxt} (+${p1Gain})` : (arenaState.p1Answered ? `❌ ${ui.wrongTxt}` : `⏱ ${ui.timeoutTxt}`)}
        </div>
        ${qObj.hint ? `<div style="font-size:0.82rem;margin-top:3px;opacity:0.9;">💡 ${arenaEsc(qObj.hint)}</div>` : ''}
      </div>
      <button class="arena-next-btn" onclick="nextArenaRound()">${isLast ? ui.finishBtn : ui.nextBtn}</button>
    `;
  }

  arenaState.advanceTimeoutId = setTimeout(nextArenaRound, 2400);
}

function nextArenaRound() {
  if (arenaState.advanceTimeoutId) { clearTimeout(arenaState.advanceTimeoutId); arenaState.advanceTimeoutId = null; }
  arenaState.curIdx++;
  renderArenaRound();
}

function renderArenaResult() {
  stopArenaTimers();
  arenaState.active = false;
  const target = document.getElementById('battleContent') || document.getElementById('battlePageContent');
  if (!target) return;
  if (typeof scrollToWorkspaceTop === 'function') scrollToWorkspaceTop();

  const ui = arenaUi();
  const totalQ = arenaState.questions.length || 1;
  const accPct = Math.round((arenaState.p1Correct / totalQ) * 100);
  const won = arenaState.p1Score > arenaState.p2Score;
  const draw = arenaState.p1Score === arenaState.p2Score;
  const xpEarned = won ? 50 + arenaState.p1Correct * 3 : (draw ? 30 : 20 + arenaState.p1Correct * 2);

  const st = getArenaStats();
  st.matches = (st.matches || 0) + 1;
  if (won) st.wins = (st.wins || 0) + 1;
  st.bestScore = Math.max(st.bestScore || 0, arenaState.p1Score);
  saveArenaStats(st);

  if (typeof recordServerXP === 'function') {
    recordServerXP(xpEarned, 'battle', `1v1 Arena (${arenaState.lang.toUpperCase()})`);
  }
  if (won && typeof playSuccessSound === 'function') playSuccessSound();

  const missed = arenaState.roundLog.filter((r) => !r.isOk);

  target.innerHTML = `
    <div class="arena-wrap" style="animation:fadeIn .25s ease;">
      <div class="arena-result-card">
        <div class="arena-trophy-circle ${won ? 'win' : (draw ? 'draw' : 'lose')}">
          ${won ? '🏆' : (draw ? '🤝' : '⚔️')}
        </div>
        <h2 class="arena-title" style="margin:6px 0;">
          ${won ? ui.winTitle : (draw ? ui.drawTitle : ui.loseTitle)}
        </h2>
        <div class="arena-xp-pill">⚡ +${xpEarned} ${ui.xpAdded} • ${ui.accuracy}: ${accPct}%</div>

        <div class="arena-result-scores">
          <div class="arena-res-box p1">
            <div>${arenaEsc(arenaState.p1Name)}</div>
            <strong>${arenaState.p1Score}</strong>
          </div>
          <div class="arena-res-box p2">
            <div>${arenaEsc(arenaState.p2Name)}</div>
            <strong>${arenaState.p2Score}</strong>
          </div>
        </div>

        <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-top:16px;">
          <button class="arena-start-btn" style="width:auto;padding:12px 24px;" onclick="startArenaMatch()">${ui.rematch}</button>
          <button class="deutsch-free-btn" style="padding:12px 20px;" onclick="renderArenaHub()">${ui.changeTopic}</button>
        </div>
      </div>

      <div class="arena-panel" style="margin-top:16px;">
        <div class="arena-section-lbl">${ui.reviewTitle}</div>
        ${!missed.length ? `
          <div style="padding:14px;border-radius:12px;background:rgba(16,185,129,0.12);border:1px solid rgba(16,185,129,0.35);color:#10b981;font-weight:800;">
            🎉 ${ui.allPerfect}
          </div>
        ` : missed.map((item) => `
          <div class="arena-review-row">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
              <div style="font-weight:800;font-size:0.9rem;">${arenaEsc(item.q)}</div>
              ${item.ttsText ? `<button class="deutsch-tts-mini" onclick="speakArenaText('${arenaEsc(item.ttsText).replace(/'/g, "\\'")}')">🔊</button>` : ''}
            </div>
            <div style="font-size:0.8rem;margin-top:5px;">
              <span style="color:#ef4444;font-weight:700;">${ui.yourAns} ${arenaEsc(item.userIdx >= 0 ? item.opts[item.userIdx] : '—')}</span>
              &nbsp;•&nbsp;
              <span style="color:#10b981;font-weight:800;">${ui.rightAns} ${arenaEsc(item.opts[item.rightIdx] || '')}</span>
            </div>
            ${item.hint ? `<div style="font-size:0.78rem;color:var(--de-muted);margin-top:4px;">💡 ${arenaEsc(item.hint)}</div>` : ''}
          </div>
        `).join('')}
      </div>
    </div>
  `;
}
