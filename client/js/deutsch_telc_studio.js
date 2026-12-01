// ==========================================================================
// DEUTSCH TELC SPRECHEN STUDIO & JONLI NEMISCHA OVOZLI AI CHAT (A1 - B2)
// ==========================================================================

const telcState = {
  level: 'A1',
  partId: 'teil1',
  scenarioId: null,
  voice: 'Katja',       // 'Katja' (de-DE-KatjaNeural) | 'Conrad' (de-DE-ConradNeural)
  rateMode: 'auto',     // 'slow' (-25%) | 'auto' | 'normal' (+0%)
  autoCall: false,      // AI gapirib bo'lgach avtomatik mikrofon yoqiladi
  isListening: false,
  isSpeaking: false,
  isBusy: false,
  history: [],          // { role: 'assistant'|'user', text, uz, correction }
  coveredPoints: [],
  suggestedReplies: [],
  telcScore: {
    taskFulfillment: 0,
    fluency: 0,
    vocabulary: 0,
    grammar: 0,
    interaction: 0,
    totalPct: 0,
    estimatedLevel: 'A1',
    verdictUz: ''
  },
  finalReport: null,
  showUzMap: true,
  interimText: ''
};

let telcAudioEl = null;
let telcAudioObjUrl = null;
let telcSpeechRecog = null;

function telcEsc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getTelcLevelObj() {
  if (typeof DEUTSCH_TELC_DATA === 'undefined') return null;
  return DEUTSCH_TELC_DATA[telcState.level] || DEUTSCH_TELC_DATA.A1;
}

function getTelcCurrentPart() {
  const lvlObj = getTelcLevelObj();
  if (!lvlObj || !Array.isArray(lvlObj.parts)) return null;
  return lvlObj.parts.find((p) => p.id === telcState.partId) || lvlObj.parts[0] || null;
}

function getTelcCurrentScenario() {
  const part = getTelcCurrentPart();
  if (!part || !Array.isArray(part.tasks)) return null;
  return part.tasks.find((t) => t.id === telcState.scenarioId) || part.tasks[0] || null;
}

function getTelcRateValue() {
  if (telcState.rateMode === 'slow') return '-25%';
  if (telcState.rateMode === 'normal') return '+0%';
  const lvlObj = getTelcLevelObj();
  return (lvlObj && lvlObj.defaultRate) || '-10%';
}

function getTelcGermanVoiceId() {
  return telcState.voice === 'Conrad' ? 'de-DE-ConradNeural' : 'de-DE-KatjaNeural';
}

function getTelcBilingualVoiceId() {
  return telcState.voice === 'Conrad' ? 'uz-UZ-SardorNeural' : 'uz-UZ-MadinaNeural';
}

function stopTelcAudio() {
  if (telcAudioEl) {
    try {
      telcAudioEl.onended = null;
      telcAudioEl.pause();
      telcAudioEl.src = '';
    } catch (e) {}
    telcAudioEl = null;
  }
  if (telcAudioObjUrl) {
    try { URL.revokeObjectURL(telcAudioObjUrl); } catch (e) {}
    telcAudioObjUrl = null;
  }
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    try { window.speechSynthesis.cancel(); } catch (e) {}
  }
  telcState.isSpeaking = false;
  updateTelcLiveBanner();
}

function stopTelcMic(abortOnly = true) {
  if (telcSpeechRecog) {
    try {
      if (abortOnly) telcSpeechRecog.abort();
      else telcSpeechRecog.stop();
    } catch (e) {}
    telcSpeechRecog = null;
  }
  telcState.isListening = false;
  telcState.interimText = '';
  updateTelcMicUi();
  updateTelcLiveBanner();
}

function speakTelcAudio(text, options = {}) {
  const clean = String(text || '').replace(/[«»"'`*#]/g, '').trim();
  if (!clean) {
    if (typeof options.onEnd === 'function') options.onEnd();
    return;
  }
  stopTelcAudio();

  const isBilingual = /\[\[DE\]\]/i.test(clean);
  const voice = options.voice || (isBilingual ? getTelcBilingualVoiceId() : getTelcGermanVoiceId());
  const rate = options.slow ? '-25%' : (options.rate || (isBilingual ? '-10%' : getTelcRateValue()));

  telcState.isSpeaking = true;
  updateTelcLiveBanner();

  fetch('/api/ai/tts?v=5', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: clean, voice, rate })
  })
    .then((r) => {
      if (!r.ok) throw new Error('TTS HTTP ' + r.status);
      return r.blob();
    })
    .then((blob) => {
      if (!telcState.isSpeaking) return;
      const objUrl = URL.createObjectURL(blob);
      telcAudioObjUrl = objUrl;
      const audio = new Audio(objUrl);
      telcAudioEl = audio;
      const done = () => {
        telcState.isSpeaking = false;
        if (telcAudioObjUrl === objUrl) {
          try { URL.revokeObjectURL(objUrl); } catch (e) {}
          telcAudioObjUrl = null;
        }
        updateTelcLiveBanner();
        if (typeof options.onEnd === 'function') options.onEnd();
      };
      audio.onended = done;
      audio.onerror = done;
      audio.play().catch(() => {
        done();
      });
    })
    .catch(() => {
      // Fallback to native browser German speechSynthesis
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        try {
          const utt = new SpeechSynthesisUtterance(clean.replace(/\[\[\/?DE\]\]/g, ''));
          utt.lang = isBilingual ? 'uz-UZ' : 'de-DE';
          utt.rate = options.slow ? 0.78 : 0.96;
          utt.onend = () => {
            telcState.isSpeaking = false;
            updateTelcLiveBanner();
            if (typeof options.onEnd === 'function') options.onEnd();
          };
          utt.onerror = utt.onend;
          window.speechSynthesis.speak(utt);
          return;
        } catch (e) {}
      }
      telcState.isSpeaking = false;
      updateTelcLiveBanner();
      if (typeof options.onEnd === 'function') options.onEnd();
    });
}

function updateTelcLiveBanner() {
  const pill = document.getElementById('telcLiveStatusPill');
  if (!pill) return;
  if (telcState.isListening) {
    pill.className = 'telc-status-pill listening';
    pill.innerHTML = `<span class="telc-pulse-dot red"></span> 🎙️ Sizni eshityapman... Nemis tilida gapiring!`;
  } else if (telcState.isBusy) {
    pill.className = 'telc-status-pill busy';
    pill.innerHTML = `<span class="telc-pulse-dot amber"></span> ⏳ ${telcState.voice === 'Conrad' ? 'Herr Conrad' : 'Frau Katja'} javob tayyorlamoqda...`;
  } else if (telcState.isSpeaking) {
    pill.className = 'telc-status-pill speaking';
    pill.innerHTML = `<span class="telc-pulse-dot blue"></span> 🔊 ${telcState.voice === 'Conrad' ? 'Herr Conrad' : 'Frau Katja'} nemis tilida gapirmoqda...`;
  } else {
    pill.className = 'telc-status-pill idle';
    pill.innerHTML = `<span class="telc-pulse-dot green"></span> ✅ Navbat sizda — mikrofonni bosing yoki yozing`;
  }
}

function updateTelcMicUi() {
  const btn = document.getElementById('telcMicBtn');
  const interimBox = document.getElementById('telcInterimPreview');
  if (btn) {
    btn.classList.toggle('listening', telcState.isListening);
    btn.innerHTML = telcState.isListening ? '⏹️ To‘xtatish' : '🎙️ Gapiring';
  }
  if (interimBox) {
    if (telcState.isListening || telcState.interimText) {
      interimBox.style.display = 'block';
      interimBox.textContent = telcState.interimText
        ? `🎙️ Eshitilmoqda: «${telcState.interimText}»`
        : '🎙️ Nemis tilida gapiring (masalan: Ich möchte...)';
    } else {
      interimBox.style.display = 'none';
      interimBox.textContent = '';
    }
  }
}

function resetTelcConversation(autoSpeak = false) {
  stopTelcAudio();
  stopTelcMic(true);
  const sc = getTelcCurrentScenario();
  telcState.history = [];
  telcState.coveredPoints = [];
  telcState.finalReport = null;
  telcState.telcScore = {
    taskFulfillment: 0,
    fluency: 0,
    vocabulary: 0,
    grammar: 0,
    interaction: 0,
    totalPct: 0,
    estimatedLevel: telcState.level,
    verdictUz: ''
  };

  if (sc) {
    telcState.history.push({
      role: 'assistant',
      text: sc.starterDe,
      uz: sc.starterUz || ''
    });
    telcState.suggestedReplies = (sc.redemittel || []).slice(0, 2);
  } else {
    telcState.suggestedReplies = [];
  }

  renderTelcStudioMessages();
  renderTelcSideMeta();
  updateTelcLiveBanner();

  if (autoSpeak && sc && sc.starterDe) {
    speakTelcAudio(sc.starterDe, {
      onEnd: () => {
        if (telcState.autoCall && !telcState.finalReport) {
          setTimeout(() => toggleTelcMic(true), 320);
        }
      }
    });
  }
}

function openDeutschTelcStudio(level = 'A1', partId = 'teil1', scenarioId = null, autoSpeak = true) {
  if (typeof stopDeutschSpeech === 'function') stopDeutschSpeech();
  if (typeof window !== 'undefined' && window.restoreWhiteboardHome) {
    try { window.restoreWhiteboardHome(); } catch (e) {}
  }

  const validLvl = ['A1', 'A2', 'B1', 'B2'].includes(level) ? level : 'A1';
  telcState.level = validLvl;
  const lvlObj = DEUTSCH_TELC_DATA && DEUTSCH_TELC_DATA[validLvl];
  const validPart = (lvlObj && lvlObj.parts.find((p) => p.id === partId)) ? partId : 'teil1';
  telcState.partId = validPart;
  const partObj = lvlObj && lvlObj.parts.find((p) => p.id === validPart);
  telcState.scenarioId = scenarioId || (partObj && partObj.tasks[0] && partObj.tasks[0].id) || null;

  renderTelcStudioShell();
  resetTelcConversation(autoSpeak);
}

function setTelcLevel(lvl) {
  openDeutschTelcStudio(lvl, 'teil1', null, true);
}

function setTelcPart(partId) {
  const lvlObj = getTelcLevelObj();
  const partObj = lvlObj && lvlObj.parts.find((p) => p.id === partId);
  telcState.partId = partId;
  telcState.scenarioId = (partObj && partObj.tasks[0] && partObj.tasks[0].id) || null;
  renderTelcStudioShell();
  resetTelcConversation(true);
}

function setTelcScenario(scId) {
  telcState.scenarioId = scId;
  renderTelcStudioShell();
  resetTelcConversation(true);
}

function setTelcVoice(voice) {
  telcState.voice = voice === 'Conrad' ? 'Conrad' : 'Katja';
  renderTelcStudioShell();
  const lastAi = [...telcState.history].reverse().find((m) => m.role === 'assistant');
  if (lastAi && lastAi.text) speakTelcAudio(lastAi.text);
}

function setTelcRateMode(mode) {
  telcState.rateMode = mode;
  renderTelcStudioShell();
}

function toggleTelcAutoCall() {
  telcState.autoCall = !telcState.autoCall;
  renderTelcStudioShell();
  if (!telcState.autoCall) stopTelcMic(true);
}

function renderTelcStudioShell() {
  const container = document.getElementById('courseDetail');
  if (!container) return;
  container.scrollTop = 0;

  const lvlObj = getTelcLevelObj();
  const part = getTelcCurrentPart();
  const sc = getTelcCurrentScenario();
  if (!lvlObj || !part || !sc) return;

  const levels = ['A1', 'A2', 'B1', 'B2'];
  const lvlColors = { A1: '#0284c7', A2: '#059669', B1: '#7c3aed', B2: '#dc2626' };

  container.innerHTML = `
    <div class="deutsch-pro-topic-bar" style="gap:8px;">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
        <button class="daxshat-back-btn" style="padding:7px 12px;font-size:0.8rem;" onclick="stopTelcAudio();stopTelcMic(true);renderDeutschHub(document.getElementById('courseDetail'))">← Deutsch Hub</button>
        <div>
          <div style="font-weight:950;font-size:1rem;color:#0f172a;">🎙️ telc Sprechen & Jonli Nemischa AI Chat</div>
          <div style="font-size:0.74rem;color:#475569;">${telcEsc(lvlObj.examTitle)} • ${telcEsc(lvlObj.duration)} • ${lvlObj.maxPoints} ball</div>
        </div>
      </div>

      <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
        ${levels.map((l) => `
          <button onclick="setTelcLevel('${l}')" class="deutsch-pro-tab ${telcState.level === l ? 'active' : ''}"
                  style="${telcState.level === l ? `background:${lvlColors[l]};` : ''}">
            ${l}
          </button>
        `).join('')}
      </div>
    </div>

    <div class="telc-toolbar">
      <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
        <span style="font-size:0.76rem;font-weight:800;color:#475569;">Diktor:</span>
        <button class="deutsch-pro-tab ${telcState.voice === 'Katja' ? 'active' : ''}" onclick="setTelcVoice('Katja')">👩 Frau Katja</button>
        <button class="deutsch-pro-tab ${telcState.voice === 'Conrad' ? 'active' : ''}" onclick="setTelcVoice('Conrad')">👨 Herr Conrad</button>
      </div>

      <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
        <span style="font-size:0.76rem;font-weight:800;color:#475569;">Tezlik:</span>
        <button class="deutsch-pro-tab ${telcState.rateMode === 'slow' ? 'active' : ''}" onclick="setTelcRateMode('slow')">🐢 Sekin</button>
        <button class="deutsch-pro-tab ${telcState.rateMode === 'auto' ? 'active' : ''}" onclick="setTelcRateMode('auto')">🎧 Qulay</button>
        <button class="deutsch-pro-tab ${telcState.rateMode === 'normal' ? 'active' : ''}" onclick="setTelcRateMode('normal')">⚡ Tabiiy</button>
      </div>

      <button onclick="toggleTelcAutoCall()" class="telc-autocall-btn ${telcState.autoCall ? 'on' : ''}">
        ${telcState.autoCall ? '📞 Avto-suhbat: YOQILGAN' : '📞 Avto-suhbat: O‘CHIQ'}
      </button>
    </div>

    <div class="telc-part-tabs">
      ${lvlObj.parts.map((p) => `
        <button onclick="setTelcPart('${p.id}')" class="telc-part-tab ${p.id === part.id ? 'active' : ''}">
          ${telcEsc(p.tabLabel)}
        </button>
      `).join('')}
    </div>

    ${part.tasks.length > 1 ? `
      <div class="telc-scenario-strip">
        ${part.tasks.map((t) => `
          <button onclick="setTelcScenario('${t.id}')" class="telc-scenario-chip ${t.id === sc.id ? 'active' : ''}">
            🃏 ${telcEsc(t.title)}
          </button>
        `).join('')}
      </div>
    ` : ''}

    <div class="telc-workspace-grid">
      <!-- CHAP USTUN: TELC IMTIHON KARTOCHKASI + REDEMITTEL + BALLAR -->
      <div class="telc-left-col">
        <div class="telc-exam-card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
            <span class="deutsch-pro-badge" style="background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;">${telcEsc(sc.badge)}</span>
            <button class="deutsch-tts-mini" onclick="speakTelcAudio('${telcEsc(sc.situationDe).replace(/'/g, "\\'")}')">🔊 Vazifani eshitish</button>
          </div>
          <h3 style="margin:0 0 6px;font-size:1.02rem;font-weight:950;color:#0f172a;">${telcEsc(sc.title)}</h3>
          <div style="font-size:0.84rem;font-weight:700;color:#1e293b;background:#f8fafc;border-left:3px solid #2563eb;padding:8px 10px;border-radius:8px;margin-bottom:6px;">
            🇩🇪 ${telcEsc(sc.situationDe)}
          </div>
          <div style="font-size:0.8rem;color:#475569;margin-bottom:10px;line-height:1.45;">
            🇺🇿 ${telcEsc(sc.situationUz)}
          </div>

          <div style="font-size:0.78rem;font-weight:900;color:#0f172a;margin-bottom:6px;">📋 Leitpunkte (Imtihon nuqtalari):</div>
          <div id="telcPointsChecklist"></div>

          ${sc.extraPromptDe ? `
            <div style="margin-top:9px;padding:7px 9px;background:#fef3c7;border:1px solid #fcd34d;border-radius:8px;font-size:0.77rem;font-weight:700;color:#92400e;">
              ⚡ ${telcEsc(sc.extraPromptDe)}
            </div>
          ` : ''}
        </div>

        <div class="telc-exam-card">
          <div style="font-size:0.82rem;font-weight:900;color:#0f172a;margin-bottom:8px;">💎 Tayyor Redemittel (Bosib eshiting va ishlating):</div>
          <div style="display:flex;flex-direction:column;gap:6px;">
            ${(sc.redemittel || []).map((rm, idx) => `
              <div class="telc-redemittel-item">
                <div style="flex:1;min-width:0;">
                  <div style="font-size:0.82rem;font-weight:800;color:#1e3a8a;">«${telcEsc(rm.de)}»</div>
                  <div style="font-size:0.73rem;color:#64748b;">${telcEsc(rm.uz)}</div>
                </div>
                <div style="display:flex;gap:4px;flex-shrink:0;">
                  <button class="deutsch-tts-mini" onclick="speakTelcAudio(getTelcCurrentScenario().redemittel[${idx}].de)" title="Eshitish">🔊</button>
                  <button class="deutsch-tts-mini" style="background:#ecfdf5;border-color:#86efac;color:#047857;" onclick="insertTelcHint(${idx}, true)" title="Kiritish">✍️</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="telc-exam-card" id="telcScorePanel"></div>
      </div>

      <!-- O'NG USTUN: JONLI AI SUHBAT VA OVOZLI MIKROFON -->
      <div class="telc-chat-col">
        <div class="telc-chat-head">
          <div id="telcLiveStatusPill" class="telc-status-pill idle"></div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="deutsch-tts-mini" onclick="speakTelcLastAi(false)">🔊 Qayta eshitish</button>
            <button class="deutsch-tts-mini slow" onclick="speakTelcLastAi(true)">🐢 0.75x</button>
            <button class="deutsch-pro-tab" style="padding:4px 9px;font-size:0.75rem;" onclick="resetTelcConversation(true)">🔄 Yangidan</button>
          </div>
        </div>

        <div id="telcChatLog" class="telc-chat-log"></div>

        <div id="telcQuickHints" class="telc-hints-bar"></div>

        <div id="telcInterimPreview" class="telc-interim-box" style="display:none;"></div>

        <div class="telc-input-dock">
          <button id="telcMicBtn" class="telc-mic-btn" onclick="toggleTelcMic()">🎙️ Gapiring</button>
          <input id="telcChatInput" type="text" placeholder="Nemis tilida gapiring yoki yozing..."
                 onkeydown="if(event.key==='Enter') sendTelcUserTurn()"
                 class="telc-text-input" />
          <button id="telcSendBtn" onclick="sendTelcUserTurn()" class="telc-send-btn">Yuborish →</button>
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-top:8px;">
          <span style="font-size:0.74rem;color:#64748b;">💡 Maslahat: «🎙️ Gapiring» tugmasini bosing va javobingizni nemischa ayting — AI xatolarni tuzatib real suhbatni davom ettiradi!</span>
          <button onclick="evaluateTelcExam()" class="telc-eval-btn">🏆 Yakunlash & telc Baho Olish</button>
        </div>
      </div>
    </div>
  `;

  renderTelcStudioMessages();
  renderTelcSideMeta();
  updateTelcLiveBanner();
}

function renderTelcSideMeta() {
  const sc = getTelcCurrentScenario();
  const ptsEl = document.getElementById('telcPointsChecklist');
  if (ptsEl && sc) {
    const pts = sc.points || [];
    ptsEl.innerHTML = `<div style="display:flex;flex-direction:column;gap:5px;">
      ${pts.map((pt, i) => {
        const covered = telcState.coveredPoints.includes(i);
        return `
          <div style="display:flex;align-items:center;gap:7px;font-size:0.8rem;padding:5px 8px;border-radius:8px;background:${covered ? '#ecfdf5' : '#f8fafc'};border:1px solid ${covered ? '#86efac' : '#e2e8f0'};color:${covered ? '#065f46' : '#334155'};font-weight:${covered ? '800' : '600'};">
            <span>${covered ? '✅' : '⬜'}</span>
            <span>${telcEsc(pt)}</span>
          </div>
        `;
      }).join('')}
    </div>`;
  }

  const scoreEl = document.getElementById('telcScorePanel');
  if (scoreEl) {
    const s = telcState.telcScore || {};
    const bars = [
      { label: 'Aufgabe (Vazifa bajarilishi)', val: s.taskFulfillment || 0 },
      { label: 'Flüssigkeit (Ravonlik)', val: s.fluency || 0 },
      { label: 'Wortschatz (So‘z boyligi)', val: s.vocabulary || 0 },
      { label: 'Grammatik (Grammatika)', val: s.grammar || 0 },
      { label: 'Interaktion (Muloqot)', val: s.interaction || 0 }
    ];
    scoreEl.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong style="font-size:0.84rem;color:#0f172a;">📊 Jonli telc Baholash</strong>
        <span style="font-size:0.82rem;font-weight:900;color:#047857;background:#dcfce7;padding:3px 9px;border-radius:999px;">
          ${s.totalPct || 0}% • ${telcEsc(s.estimatedLevel || telcState.level)}
        </span>
      </div>
      ${bars.map((b) => {
        const pct = Math.round((Number(b.val || 0) / 5) * 100);
        return `
          <div style="margin-bottom:6px;">
            <div style="display:flex;justify-content:space-between;font-size:0.73rem;font-weight:700;color:#475569;margin-bottom:2px;">
              <span>${b.label}</span><span>${b.val}/5</span>
            </div>
            <div style="height:6px;background:#e2e8f0;border-radius:999px;overflow:hidden;">
              <div style="width:${pct}%;height:100%;background:linear-gradient(90deg,#0284c7,#10b981);transition:width 0.3s;"></div>
            </div>
          </div>
        `;
      }).join('')}
      ${s.verdictUz ? `
        <div style="margin-top:8px;padding:8px 10px;border-radius:9px;background:#f0fdf4;border:1px solid #bbf7d0;font-size:0.78rem;color:#065f46;line-height:1.45;">
          <strong>🎓 Imtihonchi fikri:</strong> ${telcEsc(s.verdictUz)}
        </div>
      ` : ''}
    `;
  }

  const hintsEl = document.getElementById('telcQuickHints');
  if (hintsEl) {
    const hints = telcState.suggestedReplies || [];
    if (!hints.length) {
      hintsEl.innerHTML = '';
    } else {
      hintsEl.innerHTML = `
        <div style="font-size:0.73rem;font-weight:800;color:#475569;margin-bottom:4px;">💡 Nima deb javob bersam bo‘ladi? (Bosib eshiting yoki yuboring):</div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          ${hints.map((h, i) => `
            <div class="telc-hint-chip">
              <button onclick="insertTelcHint(${i}, false)" style="background:none;border:none;text-align:left;cursor:pointer;padding:0;color:#0f172a;font-size:0.77rem;font-weight:700;">
                <div>«${telcEsc(h.de)}»</div>
                ${h.uz ? `<div style="font-size:0.7rem;color:#64748b;font-weight:600;">${telcEsc(h.uz)}</div>` : ''}
              </button>
              <button class="deutsch-tts-mini" onclick="speakTelcAudio(telcState.suggestedReplies[${i}].de)">🔊</button>
            </div>
          `).join('')}
        </div>
      `;
    }
  }
}

function renderTelcStudioMessages() {
  const log = document.getElementById('telcChatLog');
  if (!log) return;
  const aiLabel = telcState.voice === 'Conrad' ? '👨‍🏫 Herr Conrad (telc)' : '👩‍🏫 Frau Katja (telc)';

  log.innerHTML = telcState.history.map((m, idx) => {
    if (m.role === 'assistant') {
      return `
        <div class="telc-bubble ai">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px;">
            <strong style="color:#1d4ed8;font-size:0.82rem;">${aiLabel}</strong>
            <div style="display:flex;gap:4px;">
              <button class="deutsch-tts-mini" onclick="speakTelcAudio(telcState.history[${idx}].text)">🔊 1.0x</button>
              <button class="deutsch-tts-mini slow" onclick="speakTelcAudio(telcState.history[${idx}].text, {slow:true})">🐢 0.75x</button>
            </div>
          </div>
          <div style="font-size:0.93rem;font-weight:700;color:#0f172a;line-height:1.45;">${telcEsc(m.text)}</div>
          ${m.uz ? `<div style="font-size:0.78rem;color:#475569;margin-top:5px;border-top:1px dashed #cbd5e1;padding-top:4px;">🇺🇿 ${telcEsc(m.uz)}</div>` : ''}
        </div>
      `;
    }

    const corr = m.correction;
    let corrHtml = '';
    if (corr) {
      if (corr.hasError && corr.correctedDe) {
        corrHtml = `
          <div class="telc-correction bad">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
              <strong>🛠️ To‘g‘ri variant: «${telcEsc(corr.correctedDe)}»</strong>
              <button class="deutsch-tts-mini" onclick="speakTelcCorrection(${idx})">🔊 Tushuntirish</button>
            </div>
            ${corr.explanationUz ? `<div style="margin-top:3px;">${telcEsc(corr.explanationUz)}</div>` : ''}
            ${corr.ruleTipUz ? `<div style="margin-top:2px;font-style:italic;color:#7c2d12;">💡 ${telcEsc(corr.ruleTipUz)}</div>` : ''}
          </div>
        `;
      } else if (corr.explanationUz) {
        corrHtml = `
          <div class="telc-correction ok">
            ✅ ${telcEsc(corr.explanationUz)} ${corr.ruleTipUz ? `<span style="color:#065f46;">• ${telcEsc(corr.ruleTipUz)}</span>` : ''}
          </div>
        `;
      }
    }

    return `
      <div class="telc-bubble user">
        <div style="font-size:0.76rem;font-weight:800;color:#047857;margin-bottom:2px;">👤 Siz (Nemischa javob):</div>
        <div style="font-size:0.92rem;font-weight:700;color:#064e3b;">${telcEsc(m.text)}</div>
        ${corrHtml}
      </div>
    `;
  }).join('');

  if (telcState.finalReport) {
    const r = telcState.finalReport;
    log.innerHTML += `
      <div class="telc-final-banner">
        <div style="font-weight:950;font-size:1rem;color:#065f46;margin-bottom:4px;">🏆 telc ${telcEsc(telcState.level)} Rasmiy Natija: ${r.totalPct}% (Daraja: ${telcEsc(r.estimatedLevel)})</div>
        <div style="font-size:0.84rem;color:#0f172a;line-height:1.5;">${telcEsc(r.verdictUz)}</div>
      </div>
    `;
  }

  log.scrollTop = log.scrollHeight;
}

function speakTelcCorrection(msgIdx) {
  const m = telcState.history[msgIdx];
  if (!m || !m.correction) return;
  const c = m.correction;
  const biText = `[[DE]]${c.correctedDe}.[[/DE]] ${c.explanationUz || ''}`;
  speakTelcAudio(biText);
}

function speakTelcLastAi(isSlow) {
  const lastAi = [...telcState.history].reverse().find((m) => m.role === 'assistant');
  if (lastAi) speakTelcAudio(lastAi.text, { slow: isSlow });
}

function insertTelcHint(idx, fromRedemittel) {
  const sc = getTelcCurrentScenario();
  const list = fromRedemittel ? (sc && sc.redemittel) || [] : (telcState.suggestedReplies || []);
  const item = list[idx];
  const inp = document.getElementById('telcChatInput');
  if (!item || !inp) return;
  inp.value = item.de;
  inp.focus();
  speakTelcAudio(item.de);
}

function toggleTelcMic(forceStart = false) {
  if (telcState.isListening && !forceStart) {
    stopTelcMic(false);
    return;
  }
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    alert("Brauzer ovozli mikrofonni (SpeechRecognition) qo‘llab-quvvatlamaydi. Iltimos, Chrome/Edge ishlating yoki javobni yozib yuboring.");
    return;
  }

  stopTelcAudio();
  stopTelcMic(true);

  const recog = new SR();
  telcSpeechRecog = recog;
  recog.lang = 'de-DE';
  recog.continuous = false;
  recog.interimResults = true;
  recog.maxAlternatives = 1;

  let finalTranscript = '';

  recog.onstart = () => {
    telcState.isListening = true;
    telcState.interimText = '';
    updateTelcMicUi();
    updateTelcLiveBanner();
  };

  recog.onresult = (e) => {
    let interim = '';
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const tr = e.results[i][0].transcript;
      if (e.results[i].isFinal) finalTranscript += tr + ' ';
      else interim += tr;
    }
    const combined = (finalTranscript + interim).trim();
    telcState.interimText = combined;
    const inp = document.getElementById('telcChatInput');
    if (inp && combined) inp.value = combined;
    updateTelcMicUi();
  };

  recog.onerror = () => {
    telcState.isListening = false;
    telcState.interimText = '';
    updateTelcMicUi();
    updateTelcLiveBanner();
  };

  recog.onend = () => {
    const captured = (finalTranscript || telcState.interimText || '').trim();
    telcState.isListening = false;
    telcState.interimText = '';
    telcSpeechRecog = null;
    updateTelcMicUi();
    updateTelcLiveBanner();

    if (captured) {
      const inp = document.getElementById('telcChatInput');
      if (inp) inp.value = captured;
      sendTelcUserTurn(captured);
    }
  };

  try {
    recog.start();
  } catch (e) {
    telcState.isListening = false;
    updateTelcMicUi();
  }
}

async function callDeutschSprechenApi(userMessage, action = 'reply') {
  const part = getTelcCurrentPart();
  const sc = getTelcCurrentScenario();
  const payload = {
    level: telcState.level,
    mode: part ? part.id : 'telc',
    partName: part ? part.officialName : 'telc Sprechen',
    scenario: sc || {},
    voiceName: telcState.voice,
    history: telcState.history.map((m) => ({ role: m.role, text: m.text })),
    userMessage,
    action
  };
  const res = await fetch('/api/ai/deutsch-sprechen', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Server xatosi');
  return data;
}

async function sendTelcUserTurn(overrideText = null) {
  const inp = document.getElementById('telcChatInput');
  const txt = String(overrideText != null ? overrideText : (inp ? inp.value : '')).trim();
  if (!txt || telcState.isBusy) return;
  if (inp) inp.value = '';

  stopTelcAudio();
  stopTelcMic(true);

  const userMsgObj = { role: 'user', text: txt, correction: null };
  telcState.history.push(userMsgObj);
  telcState.isBusy = true;
  renderTelcStudioMessages();
  updateTelcLiveBanner();

  try {
    const res = await callDeutschSprechenApi(txt, 'reply');
    userMsgObj.correction = res.correction || null;
    if (Array.isArray(res.coveredPointIndices)) {
      const merged = new Set([...telcState.coveredPoints, ...res.coveredPointIndices]);
      telcState.coveredPoints = [...merged];
    }
    if (Array.isArray(res.suggestedReplies) && res.suggestedReplies.length) {
      telcState.suggestedReplies = res.suggestedReplies;
    }
    if (res.telcScore) telcState.telcScore = res.telcScore;

    telcState.history.push({
      role: 'assistant',
      text: res.replyDe,
      uz: res.replyUz || ''
    });

    telcState.isBusy = false;
    renderTelcStudioMessages();
    renderTelcSideMeta();
    updateTelcLiveBanner();

    speakTelcAudio(res.replyDe, {
      onEnd: () => {
        if (telcState.autoCall && !telcState.finalReport) {
          setTimeout(() => toggleTelcMic(true), 360);
        }
      }
    });
  } catch (err) {
    telcState.isBusy = false;
    telcState.history.push({
      role: 'assistant',
      text: 'Entschuldigung, ich habe das nicht gut verstanden. Könnten Sie das bitte wiederholen?',
      uz: `Aloqa xatosi: ${err.message}`
    });
    renderTelcStudioMessages();
    updateTelcLiveBanner();
    speakTelcAudio('Entschuldigung, könnten Sie das bitte wiederholen?');
  }
}

async function evaluateTelcExam() {
  if (telcState.isBusy) return;
  const userTurns = telcState.history.filter((m) => m.role === 'user');
  if (!userTurns.length) {
    alert("Avval kamida 1–2 ta nemischa javob bering, so‘ngra imtihonni yakunlab rasmiy telc ball oling!");
    return;
  }

  stopTelcAudio();
  stopTelcMic(true);
  telcState.autoCall = false;
  telcState.isBusy = true;
  updateTelcLiveBanner();

  try {
    const res = await callDeutschSprechenApi('__EVALUATE__', 'evaluate');
    if (res.telcScore) {
      telcState.telcScore = res.telcScore;
      telcState.finalReport = res.telcScore;
    }
    telcState.history.push({
      role: 'assistant',
      text: res.replyDe || 'Vielen Dank! Das war das Prüfungsgespräch.',
      uz: res.replyUz || ''
    });
    telcState.isBusy = false;
    renderTelcStudioMessages();
    renderTelcSideMeta();
    updateTelcLiveBanner();
    speakTelcAudio(res.replyDe || 'Vielen Dank! Das war das Prüfungsgespräch.');
    if (typeof recordServerXP === 'function') {
      recordServerXP(40, 'speaking', `telc ${telcState.level} Sprechen`);
    }
    if (typeof playSuccessSound === 'function') playSuccessSound();
  } catch (err) {
    telcState.isBusy = false;
    updateTelcLiveBanner();
    alert('Baholashda xatolik: ' + err.message);
  }
}
