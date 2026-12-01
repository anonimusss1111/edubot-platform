// ==========================================================================
// DEUTSCH VOICE AI — TOZA JONLI NEMISCHA AI SUHBAT VA TELC (A1 - B2)
// Ortiqcha elementlarsiz: faqat AI diktor bilan jonli ovozli va matnli muloqot
// ==========================================================================

const telcState = {
  level: 'A1',
  partId: 'teil1',
  scenarioId: null,
  voice: 'Katja',       // 'Katja' (de-DE-KatjaNeural) | 'Conrad' (de-DE-ConradNeural)
  rateMode: 'auto',     // 'slow' (-25%) | 'auto' | 'normal' (+0%)
  autoCall: true,       // AI gapirib bo'lgach mikrofon avtomatik tinglashga o'tadi
  showUz: false,        // Tarjimani faqat xohlaganda ko'rish (toza ekran!)
  isListening: false,
  isSpeaking: false,
  isBusy: false,
  history: [],          // { role: 'assistant'|'user', text, uz, correction }
  finalReport: null,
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
  updateTelcVoiceStage();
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
  updateTelcVoiceStage();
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
  updateTelcVoiceStage();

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
        updateTelcVoiceStage();
        if (typeof options.onEnd === 'function') options.onEnd();
      };
      audio.onended = done;
      audio.onerror = done;
      audio.play().catch(() => {
        done();
      });
    })
    .catch(() => {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        try {
          const utt = new SpeechSynthesisUtterance(clean.replace(/\[\[\/?DE\]\]/g, ''));
          utt.lang = isBilingual ? 'uz-UZ' : 'de-DE';
          utt.rate = options.slow ? 0.78 : 0.96;
          utt.onend = () => {
            telcState.isSpeaking = false;
            updateTelcVoiceStage();
            if (typeof options.onEnd === 'function') options.onEnd();
          };
          utt.onerror = utt.onend;
          window.speechSynthesis.speak(utt);
          return;
        } catch (e) {}
      }
      telcState.isSpeaking = false;
      updateTelcVoiceStage();
      if (typeof options.onEnd === 'function') options.onEnd();
    });
}

function updateTelcVoiceStage() {
  const orb = document.getElementById('voiceAiOrb');
  const statusEl = document.getElementById('voiceAiStatusText');
  if (orb) {
    orb.classList.remove('speaking', 'listening', 'thinking');
    if (telcState.isListening) orb.classList.add('listening');
    else if (telcState.isBusy) orb.classList.add('thinking');
    else if (telcState.isSpeaking) orb.classList.add('speaking');
  }
  if (statusEl) {
    const who = telcState.voice === 'Conrad' ? 'Herr Conrad' : 'Frau Katja';
    if (telcState.isListening) {
      statusEl.textContent = '🎙️ Sizni eshityapman... Nemischa gapiring';
      statusEl.style.color = '#ef4444';
    } else if (telcState.isBusy) {
      statusEl.textContent = `⏳ ${who} o‘ylamoqda...`;
      statusEl.style.color = '#d97706';
    } else if (telcState.isSpeaking) {
      statusEl.textContent = `🔊 ${who} gapirmoqda...`;
      statusEl.style.color = '#2563eb';
    } else {
      statusEl.textContent = `${who} • Suhbatga tayyor`;
      statusEl.style.color = '#059669';
    }
  }
}

function updateTelcMicUi() {
  const btn = document.getElementById('telcMicBtn');
  const interimBox = document.getElementById('telcInterimPreview');
  if (btn) {
    btn.classList.toggle('listening', telcState.isListening);
    btn.innerHTML = telcState.isListening ? '⏹️ Yuborish' : '🎙️ Gapiring';
  }
  if (interimBox) {
    if (telcState.isListening && telcState.interimText) {
      interimBox.style.display = 'block';
      interimBox.textContent = `🎙️ «${telcState.interimText}»`;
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
  telcState.finalReport = null;

  if (sc) {
    telcState.history.push({
      role: 'assistant',
      text: sc.starterDe,
      uz: sc.starterUz || ''
    });
  }

  renderTelcStudioMessages();
  updateTelcVoiceStage();

  if (autoSpeak && sc && sc.starterDe) {
    speakTelcAudio(sc.starterDe, {
      onEnd: () => {
        if (telcState.autoCall && !telcState.finalReport) {
          setTimeout(() => toggleTelcMic(true, true), 260);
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
  openDeutschTelcStudio(lvl, telcState.partId, null, true);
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

function toggleTelcUzTranslation() {
  telcState.showUz = !telcState.showUz;
  renderTelcStudioShell();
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
  const whoName = telcState.voice === 'Conrad' ? 'Herr Conrad' : 'Frau Katja';

  container.innerHTML = `
    <div class="voice-ai-shell">
      <!-- IXCHAM YUQORI PANEL: ORQAGA + DARAJA + TELC QISM + DIKTOR -->
      <div class="voice-ai-topbar">
        <button class="daxshat-back-btn" style="padding:6px 11px;font-size:0.78rem;" onclick="stopTelcAudio();stopTelcMic(true);renderDeutschHub(document.getElementById('courseDetail'))">← Hub</button>

        <div class="voice-pill-group">
          ${levels.map((l) => `
            <button onclick="setTelcLevel('${l}')" class="voice-pill ${telcState.level === l ? 'active' : ''}">${l}</button>
          `).join('')}
        </div>

        <div class="voice-pill-group">
          ${lvlObj.parts.map((p) => {
            const shortLbl = p.id === 'free' ? 'Suhbat' : p.id.replace('teil', 'Teil ');
            return `<button onclick="setTelcPart('${p.id}')" class="voice-pill ${p.id === part.id ? 'active alt' : ''}">${shortLbl}</button>`;
          }).join('')}
        </div>

        ${part.tasks.length > 1 ? `
          <select class="voice-topic-select" onchange="setTelcScenario(this.value)" title="Mavzuni tanlang">
            ${part.tasks.map((t) => `<option value="${telcEsc(t.id)}" ${t.id === sc.id ? 'selected' : ''}>${telcEsc(t.title)}</option>`).join('')}
          </select>
        ` : ''}

        <div class="voice-pill-group">
          <button onclick="setTelcVoice('Katja')" class="voice-pill ${telcState.voice === 'Katja' ? 'active' : ''}">👩 Katja</button>
          <button onclick="setTelcVoice('Conrad')" class="voice-pill ${telcState.voice === 'Conrad' ? 'active' : ''}">👨 Conrad</button>
        </div>

        <button onclick="toggleTelcUzTranslation()" class="voice-icon-btn ${telcState.showUz ? 'on' : ''}" title="O'zbekcha tarjimani ko'rsatish">🇺🇿</button>
        <button onclick="evaluateTelcExam()" class="voice-finish-btn">🏆 Natija</button>
      </div>

      <!-- JONLI AI OVOZ MARKAZI (VOICE ORB) -->
      <div class="voice-ai-stage">
        <div class="voice-orb-wrap" onclick="speakTelcLastAi(false)" title="Qayta eshitish uchun bosing">
          <div id="voiceAiOrb" class="voice-ai-orb">
            <span>${telcState.voice === 'Conrad' ? '👨‍🏫' : '👩‍🏫'}</span>
          </div>
        </div>
        <div style="text-align:center;">
          <div style="font-weight:900;font-size:0.98rem;color:#0f172a;">${whoName} • telc ${telcEsc(telcState.level)} (${telcEsc(sc.title)})</div>
          <div id="voiceAiStatusText" style="font-size:0.8rem;font-weight:800;margin-top:2px;color:#059669;">${whoName} • Suhbatga tayyor</div>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center;">
          <button class="deutsch-tts-mini" onclick="speakTelcLastAi(false)">🔊 Qayta</button>
          <button class="deutsch-tts-mini slow" onclick="speakTelcLastAi(true)">🐢 Sekin</button>
          <button class="voice-icon-btn ${telcState.autoCall ? 'on' : ''}" onclick="toggleTelcAutoCall()">
            ${telcState.autoCall ? '📞 Avto-mikrofon: ON' : '📞 Avto-mikrofon: OFF'}
          </button>
          <button class="voice-icon-btn" onclick="resetTelcConversation(true)">🔄 Yangidan</button>
        </div>
      </div>

      <!-- TOZA CHAT OYNASI -->
      <div id="telcChatLog" class="voice-chat-stream"></div>

      <div id="telcInterimPreview" class="telc-interim-box" style="display:none;margin:0 14px 8px;"></div>

      <!-- PASTKI GAPIRISH VA YOZISH PANELI -->
      <div class="voice-dock">
        <button id="telcMicBtn" class="voice-mic-main" onclick="toggleTelcMic()">🎙️ Gapiring</button>
        <input id="telcChatInput" type="text" placeholder="Nemis tilida gapiring yoki yozing..."
               onkeydown="if(event.key==='Enter') sendTelcUserTurn()"
               class="voice-text-input" />
        <button onclick="sendTelcUserTurn()" class="voice-send-btn">➤</button>
      </div>
    </div>
  `;

  renderTelcStudioMessages();
  updateTelcVoiceStage();
  updateTelcMicUi();
}

function renderTelcStudioMessages() {
  const log = document.getElementById('telcChatLog');
  if (!log) return;

  log.innerHTML = telcState.history.map((m, idx) => {
    if (m.role === 'assistant') {
      return `
        <div class="voice-msg-row ai">
          <div class="voice-bubble ai" onclick="speakTelcAudio(telcState.history[${idx}].text)">
            <div class="voice-msg-text">${telcEsc(m.text)}</div>
            ${telcState.showUz && m.uz ? `<div class="voice-msg-uz">🇺🇿 ${telcEsc(m.uz)}</div>` : ''}
          </div>
          <button class="voice-mini-play" onclick="speakTelcAudio(telcState.history[${idx}].text)" title="Eshitish">🔊</button>
        </div>
      `;
    }

    const corr = m.correction;
    const hasFix = corr && corr.hasError && corr.correctedDe;
    return `
      <div class="voice-msg-row user">
        <div class="voice-bubble user">
          <div class="voice-msg-text">${telcEsc(m.text)}</div>
          ${hasFix ? `
            <div class="voice-inline-fix" onclick="speakTelcCorrection(${idx})">
              🛠️ To‘g‘risi: <strong>«${telcEsc(corr.correctedDe)}»</strong> 🔊
              ${corr.explanationUz ? `<div style="font-size:0.72rem;opacity:0.9;margin-top:2px;">${telcEsc(corr.explanationUz)}</div>` : ''}
            </div>
          ` : (corr && corr.explanationUz ? `<div class="voice-inline-ok">✅ To‘g‘ri!</div>` : '')}
        </div>
      </div>
    `;
  }).join('');

  if (telcState.finalReport) {
    const r = telcState.finalReport;
    log.innerHTML += `
      <div class="voice-final-card">
        <div style="font-weight:950;font-size:0.96rem;color:#065f46;margin-bottom:4px;">
          🏆 telc ${telcEsc(telcState.level)} Natija: ${r.totalPct}% (Daraja: ${telcEsc(r.estimatedLevel)})
        </div>
        <div style="font-size:0.82rem;color:#0f172a;line-height:1.45;">${telcEsc(r.verdictUz)}</div>
      </div>
    `;
  }

  log.scrollTop = log.scrollHeight;
}

function speakTelcCorrection(msgIdx) {
  const m = telcState.history[msgIdx];
  if (!m || !m.correction || !m.correction.correctedDe) return;
  const c = m.correction;
  speakTelcAudio(`[[DE]]${c.correctedDe}.[[/DE]] ${c.explanationUz || ''}`);
}

function speakTelcLastAi(isSlow) {
  const lastAi = [...telcState.history].reverse().find((m) => m.role === 'assistant');
  if (lastAi) speakTelcAudio(lastAi.text, { slow: isSlow });
}

function toggleTelcMic(forceStart = false, silentOnFail = false) {
  if (telcState.isListening && !forceStart) {
    stopTelcMic(false);
    return;
  }
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    if (!silentOnFail) {
      alert("Mikrofon (SpeechRecognition) bu brauzerda yo‘q. Chrome/Edge ishlating yoki matn yozib yuboring.");
    }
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
    updateTelcVoiceStage();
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
    updateTelcVoiceStage();
  };

  recog.onend = () => {
    const captured = (finalTranscript || telcState.interimText || '').trim();
    telcState.isListening = false;
    telcState.interimText = '';
    telcSpeechRecog = null;
    updateTelcMicUi();
    updateTelcVoiceStage();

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
    updateTelcVoiceStage();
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
  updateTelcVoiceStage();

  try {
    const res = await callDeutschSprechenApi(txt, 'reply');
    userMsgObj.correction = res.correction || null;

    telcState.history.push({
      role: 'assistant',
      text: res.replyDe,
      uz: res.replyUz || ''
    });

    telcState.isBusy = false;
    renderTelcStudioMessages();
    updateTelcVoiceStage();

    speakTelcAudio(res.replyDe, {
      onEnd: () => {
        if (telcState.autoCall && !telcState.finalReport) {
          setTimeout(() => toggleTelcMic(true, true), 280);
        }
      }
    });
  } catch (err) {
    telcState.isBusy = false;
    const fallbackDe = 'Entschuldigung, könnten Sie das bitte noch einmal sagen?';
    telcState.history.push({
      role: 'assistant',
      text: fallbackDe,
      uz: err.message
    });
    renderTelcStudioMessages();
    updateTelcVoiceStage();
    speakTelcAudio(fallbackDe);
  }
}

async function evaluateTelcExam() {
  if (telcState.isBusy) return;
  const userTurns = telcState.history.filter((m) => m.role === 'user');
  if (!userTurns.length) {
    alert("Avval kamida 1–2 marta gaplashing, keyin natijani oling!");
    return;
  }

  stopTelcAudio();
  stopTelcMic(true);
  telcState.autoCall = false;
  telcState.isBusy = true;
  updateTelcVoiceStage();

  try {
    const res = await callDeutschSprechenApi('__EVALUATE__', 'evaluate');
    if (res.telcScore) telcState.finalReport = res.telcScore;
    telcState.history.push({
      role: 'assistant',
      text: res.replyDe || 'Vielen Dank! Das Gespräch ist beendet.',
      uz: res.replyUz || ''
    });
    telcState.isBusy = false;
    renderTelcStudioMessages();
    updateTelcVoiceStage();
    speakTelcAudio(res.replyDe || 'Vielen Dank! Das Gespräch ist beendet.');
    if (typeof recordServerXP === 'function') {
      recordServerXP(40, 'speaking', `telc ${telcState.level} Sprechen`);
    }
    if (typeof playSuccessSound === 'function') playSuccessSound();
  } catch (err) {
    telcState.isBusy = false;
    updateTelcVoiceStage();
    alert('Baholashda xatolik: ' + err.message);
  }
}
