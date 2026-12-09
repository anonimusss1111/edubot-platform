// ==========================================================================
// DUAL-LANGUAGE VOICE AI STUDIO — GEMINI LIVE 2.5 NATIVE AUDIO (DE + EN)
// Real vaqtdagi jonli ovozli AI suhbat (Worklet + WebSocket) + Dual MediaRecorder/PCM WAV
// ==========================================================================

const telcState = {
  targetLang: 'de',      // 'de' (Deutsch) | 'en' (English / IELTS)
  level: 'A1',
  partId: 'teil1',
  scenarioId: null,
  voice: 'Katja',        // DE: 'Katja' | 'Conrad'  •  EN: 'Emma' | 'Brian'
  rateMode: 'auto',
  autoCall: true,
  showUz: false,
  headphoneMode: localStorage.getItem('edubot_headphone_manual') === '1',
  selectedDeviceId: localStorage.getItem('edubot_mic_id') || '',
  micDevices: [],
  isLiveConnected: false,
  isLiveConnecting: false,
  isListening: false,
  isTranscribing: false,
  isSpeaking: false,
  isBusy: false,
  history: [],           // { role: 'assistant'|'user', text, uz, correction, _liveOpen }
  hints: [],
  finalReport: null,
  statusNotice: '',
  micLevel: 0
};

function isEnStudio() {
  return telcState.targetLang === 'en';
}

function studioLangCode() {
  const l = (typeof currentLang !== 'undefined' ? currentLang : localStorage.getItem('edubot_lang')) || 'uz';
  return ['uz', 'en', 'de'].includes(l) ? l : 'uz';
}

const VOICE_SVG_ICONS = {
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>',
  bot: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h2M9 7v10M13 4v16M17 8v8M20 12h0"/></svg>',
  translate: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/></svg>',
  slow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',
  reset: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
  award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9a6 6 0 0 0 12 0V4H6v5z"/><path d="M12 15v5"/><path d="M8 21h8"/><path d="M6 5H4a1 1 0 0 0-1 1v1a3 3 0 0 0 3 3"/><path d="M18 5h2a1 1 0 0 1 1 1v1a3 3 0 0 1-3 3"/></svg>',
  voiceSwap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3l4 4-4 4"/><path d="M20 7H4"/><path d="M8 21l-4-4 4-4"/><path d="M4 17h16"/></svg>',
  headset: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>',
  topic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>',
  stop: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2.5"/></svg>',
  wait: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>',
  send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>',
  volume: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
  spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 4.7L19 9.5l-5.1 1.8L12 16l-1.9-4.7L5 9.5l5.1-1.8L12 3z"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
  fix: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
  bulb: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"/></svg>',
  rule: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16"/><path d="M4 12h10"/><path d="M4 17h14"/></svg>'
};

function voiceSvg(name, size = 16, extraClass = '') {
  const svg = VOICE_SVG_ICONS[name] || VOICE_SVG_ICONS.spark;
  return `<span class="voice-svg-ico ${extraClass}" aria-hidden="true" style="width:${size}px;height:${size}px;">${svg}</span>`;
}

function voiceUi() {
  const l = studioLangCode();
  const map = {
    uz: {
      hub: 'Hub',
      freeTab: 'Suhbat',
      selectTopic: 'Mavzuni tanlang',
      trTitle: 'Tarjimani ko‘rsatish',
      trFlag: voiceSvg('translate', 15),
      resultBtn: `${voiceSvg('award', 14)}<span>Natija</span>`,
      liveIdle: 'Jonli Qo‘ng‘iroq',
      liveConn: 'Ulanmoqda...',
      liveEnd: 'Tugatish',
      repeat: `${voiceSvg('volume', 14)} Qayta`,
      slow: `${voiceSvg('slow', 14)}<span>Sekin</span>`,
      resetTitle: 'Yangidan boshlash',
      ready: 'Suhbatga tayyor',
      speakingLive: 'gapirmoqda...',
      liveActiveDe: 'Jonli aloqa faol',
      liveActiveEn: 'Jonli aloqa faol',
      listeningDe: 'Sizni eshityapman...',
      listeningEn: 'Sizni eshityapman...',
      transcribing: 'Ovoz yozilmoqda...',
      thinking: 'Javob tayyorlanmoqda...',
      speaking: 'Gapirmoqda...',
      micSpeak: `${voiceSvg('mic', 17)}<span class="voice-mic-lbl">Gapiring</span>`,
      micStopSend: `${voiceSvg('stop', 16)}<span class="voice-mic-lbl">Yuborish</span>`,
      micWait: `${voiceSvg('wait', 16, 'voice-spin')}<span class="voice-mic-lbl">Kuting...</span>`,
      micEnd: `${voiceSvg('stop', 16)}<span class="voice-mic-lbl">Tugatish</span>`,
      placeholderDe: 'Nemis tilida gapiring yoki yozing...',
      placeholderEn: 'Ingliz tilida gapiring yoki yozing...',
      spellingFixed: 'Imlo tuzatildi',
      fixHeader: 'To‘g‘risi:',
      explainBadge: 'Eshitish',
      whyHere: 'Izoh:',
      correctOk: 'To‘g‘ri!',
      finalTitle: 'Natija',
      levelWord: 'Daraja',
      needTurnsDe: 'Avval kamida 1–2 marta nemischa gaplashing, keyin natijani oling!',
      needTurnsEn: 'Avval kamida 1–2 marta inglizcha gaplashing, keyin natijani oling!'
    },
    en: {
      hub: 'Hub',
      freeTab: 'Free Talk',
      selectTopic: 'Choose topic',
      trTitle: 'Show translation',
      trFlag: voiceSvg('translate', 15),
      resultBtn: `${voiceSvg('award', 14)}<span>Score</span>`,
      liveIdle: 'Live Voice Call',
      liveConn: 'Connecting...',
      liveEnd: 'End Call',
      repeat: `${voiceSvg('volume', 14)} Repeat`,
      slow: `${voiceSvg('slow', 14)}<span>Slow</span>`,
      resetTitle: 'Restart conversation',
      ready: 'Ready to chat',
      speakingLive: 'Speaking...',
      liveActiveDe: 'Live call active',
      liveActiveEn: 'Live call active',
      listeningDe: 'Listening (German)...',
      listeningEn: 'Listening (English)...',
      transcribing: 'Transcribing...',
      thinking: 'Thinking...',
      speaking: 'Speaking...',
      micSpeak: `${voiceSvg('mic', 17)}<span class="voice-mic-lbl">Speak</span>`,
      micStopSend: `${voiceSvg('stop', 16)}<span class="voice-mic-lbl">Send</span>`,
      micWait: `${voiceSvg('wait', 16, 'voice-spin')}<span class="voice-mic-lbl">Wait...</span>`,
      micEnd: `${voiceSvg('stop', 16)}<span class="voice-mic-lbl">End</span>`,
      placeholderDe: 'Speak or type in German...',
      placeholderEn: 'Speak or type in English...',
      spellingFixed: 'Spelling fixed',
      fixHeader: 'Better:',
      explainBadge: 'Listen',
      whyHere: 'Note:',
      correctOk: 'Spot on!',
      finalTitle: 'Result',
      levelWord: 'Level',
      needTurnsDe: 'Say 1–2 German sentences first before requesting your score!',
      needTurnsEn: 'Say 1–2 English sentences first before requesting your score!'
    },
    de: {
      hub: 'Hub',
      freeTab: 'Gespräch',
      selectTopic: 'Thema wählen',
      trTitle: 'Übersetzung zeigen',
      trFlag: voiceSvg('translate', 15),
      resultBtn: `${voiceSvg('award', 14)}<span>Ergebnis</span>`,
      liveIdle: 'Live-Anruf',
      liveConn: 'Verbindung...',
      liveEnd: 'Beenden',
      repeat: `${voiceSvg('volume', 14)} Nochmal`,
      slow: `${voiceSvg('slow', 14)}<span>Langsam</span>`,
      resetTitle: 'Neu starten',
      ready: 'Bereit',
      speakingLive: 'Spricht...',
      liveActiveDe: 'Live-Anruf aktiv',
      liveActiveEn: 'Live-Anruf aktiv',
      listeningDe: 'Ich höre zu...',
      listeningEn: 'Ich höre zu...',
      transcribing: 'Sprache wird erkannt...',
      thinking: 'Antwortet gleich...',
      speaking: 'Spricht...',
      micSpeak: `${voiceSvg('mic', 17)}<span class="voice-mic-lbl">Sprechen</span>`,
      micStopSend: `${voiceSvg('stop', 16)}<span class="voice-mic-lbl">Senden</span>`,
      micWait: `${voiceSvg('wait', 16, 'voice-spin')}<span class="voice-mic-lbl">Moment...</span>`,
      micEnd: `${voiceSvg('stop', 16)}<span class="voice-mic-lbl">Ende</span>`,
      placeholderDe: 'Auf Deutsch sprechen oder schreiben...',
      placeholderEn: 'Auf Englisch sprechen oder schreiben...',
      spellingFixed: 'Rechtschreibung korrigiert',
      fixHeader: 'Richtig:',
      explainBadge: 'Anhören',
      whyHere: 'Hinweis:',
      correctOk: 'Perfekt!',
      finalTitle: 'Ergebnis',
      levelWord: 'Stufe',
      needTurnsDe: 'Bitte sprechen Sie erst 1–2 Sätze auf Deutsch!',
      needTurnsEn: 'Bitte sprechen Sie erst 1–2 Sätze auf Englisch!'
    }
  };
  return map[l] || map.uz;
}

function getStudioPersonaLabel() {
  if (isEnStudio()) {
    return (telcState.voice === 'Brian' || telcState.voice === 'Conrad') ? 'Brian' : 'Emma';
  }
  return (telcState.voice === 'Conrad' || telcState.voice === 'Brian') ? 'Conrad' : 'Katja';
}

function getCleanStudioTitle(sc) {
  const raw = String((sc && sc.title) || '').trim();
  if (!raw) return isEnStudio() ? 'Conversation' : 'Suhbat';
  const uiLang = studioLangCode();
  const parenMatch = raw.match(/^(.+?)\s*\(([^()]+)\)\s*$/);
  if (parenMatch) {
    if (uiLang === 'uz') return parenMatch[2].trim();
    return parenMatch[1].replace(/^Thema:\s*/i, '').trim();
  }
  return raw.replace(/^Thema:\s*/i, '').trim();
}

function getShortPartLabel(part) {
  if (!part) return '';
  if (part.id === 'free') {
    return studioLangCode() === 'uz' ? 'Erkin' : (studioLangCode() === 'de' ? 'Frei' : 'Free');
  }
  if (part.id && part.id.startsWith('teil')) {
    return (isEnStudio() ? 'Part ' : 'Teil ') + part.id.replace('teil', '');
  }
  return String(part.tabLabel || part.id || '').split(':')[0].trim();
}

let telcAudioEl = null;
let telcUnlockedAudioEl = null;
let telcAudioObjUrl = null;
let telcTtsBufferSrc = null;
let telcSpeechSeqToken = 0;
let telcMicStream = null;
let telcRecorder = null;
let telcMediaRecorder = null;
let telcRecordedChunks = [];
let telcShouldTranscribe = false;
let telcVadTimerId = null;
let telcAudioCtx = null;
let telcAnalyser = null;
let telcSpeechHeard = false;
let telcSpeechStartedAt = 0;
let telcLastVoiceAt = 0;
let telcSpeechRecog = null;
let telcDeviceListenerAdded = false;
let telcWorkletUrl = null;

// Gemini Live WebSocket streaming state
let liveWs = null;
let livePlayCtx = null;
let liveNextPlayTime = 0;
let liveActiveSources = [];
let liveMicProc = null;
let liveMicWorklet = null;
let liveMicSrc = null;
let liveMicGain = null;
let liveCurrentUserIdx = -1;
let liveCurrentAiIdx = -1;

function telcEsc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getTelcLevelObj() {
  const bank = isEnStudio()
    ? (typeof ENGLISH_SPEAKING_DATA !== 'undefined' ? ENGLISH_SPEAKING_DATA : null)
    : (typeof DEUTSCH_TELC_DATA !== 'undefined' ? DEUTSCH_TELC_DATA : null);
  if (!bank) return null;
  return bank[telcState.level] || bank.A1;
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
  if (isEnStudio()) {
    return (telcState.voice === 'Brian' || telcState.voice === 'Conrad')
      ? 'en-US-AndrewNeural'
      : 'en-GB-SoniaNeural';
  }
  return (telcState.voice === 'Conrad' || telcState.voice === 'Brian')
    ? 'de-DE-ConradNeural'
    : 'de-DE-KatjaNeural';
}

function getTelcBilingualVoiceId() {
  const l = studioLangCode();
  const male = telcState.voice === 'Conrad' || telcState.voice === 'Brian';
  if (l === 'en') return male ? 'en-US-AndrewNeural' : 'en-GB-SoniaNeural';
  if (l === 'de') return male ? 'de-DE-ConradNeural' : 'de-DE-KatjaNeural';
  return male ? 'uz-UZ-SardorNeural' : 'uz-UZ-MadinaNeural';
}

function showTelcNotice(msg, ms = 3800) {
  telcState.statusNotice = msg || '';
  updateTelcMicUi();
  if (ms > 0 && msg) {
    setTimeout(() => {
      if (telcState.statusNotice === msg) {
        telcState.statusNotice = '';
        updateTelcMicUi();
      }
    }, ms);
  }
}

// Synchronous Audio & Gesture Unlocker — MUST run directly inside click handlers before any await!
function unlockAudioContextsSync() {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) {
      if (!telcAudioCtx || telcAudioCtx.state === 'closed') {
        telcAudioCtx = new AC();
      }
      if (telcAudioCtx.state === 'suspended') {
        telcAudioCtx.resume().catch(() => {});
      }
      if (!livePlayCtx || livePlayCtx.state === 'closed') {
        try {
          livePlayCtx = new AC({ sampleRate: 24000 });
        } catch (e) {
          livePlayCtx = new AC();
        }
      }
      if (livePlayCtx.state === 'suspended') {
        livePlayCtx.resume().catch(() => {});
      }
    }
    if (typeof Audio !== 'undefined' && !telcUnlockedAudioEl) {
      telcUnlockedAudioEl = new Audio();
      telcUnlockedAudioEl.preload = 'auto';
      telcUnlockedAudioEl.setAttribute('playsinline', 'true');
      // Silent 40ms PCM WAV to unlock HTMLAudioElement autoplay policy across Chrome/iOS/Safari
      telcUnlockedAudioEl.src = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
      const p = telcUnlockedAudioEl.play();
      if (p && p.catch) p.catch(() => {});
    }
  } catch (e) {}
}

function createCaptureWorkletUrl() {
  if (telcWorkletUrl || typeof Blob === 'undefined' || typeof URL === 'undefined') return telcWorkletUrl;
  const src = `
    class EduBotCaptureProcessor extends AudioWorkletProcessor {
      process(inputs) {
        const input = inputs && inputs[0] && inputs[0][0];
        if (input && input.length) {
          const copy = new Float32Array(input.length);
          copy.set(input);
          this.port.postMessage(copy, [copy.buffer]);
        }
        return true;
      }
    }
    registerProcessor('edubot-capture-processor', EduBotCaptureProcessor);
  `;
  telcWorkletUrl = URL.createObjectURL(new Blob([src], { type: 'application/javascript' }));
  return telcWorkletUrl;
}

function attachDeviceChangeListener() {
  if (telcDeviceListenerAdded || !navigator.mediaDevices || !navigator.mediaDevices.addEventListener) return;
  telcDeviceListenerAdded = true;
  navigator.mediaDevices.addEventListener('devicechange', async () => {
    await refreshMicDevices(true);
    // Headphones plugged/unplugged: drop old cached audio endpoints so next action binds cleanly!
    if (!telcState.isLiveConnected && !telcState.isListening) {
      releaseTelcMicHardware();
      if (livePlayCtx && livePlayCtx.state !== 'closed') {
        try { livePlayCtx.close(); } catch (e) {}
        livePlayCtx = null;
      }
    }
    renderMicDeviceSelect();
  });
}

const LOOPBACK_MIC_RE = /stereo mix|стерео микшер|what u hear|wave out|loopback|monitor/i;
const HEADSET_MIC_RE = /head|ear|airpod|bud|bluetooth|hands-free|hfp|jabra|sony|usb|logi|plantronics|naushnik|гарнитур/i;

async function refreshMicDevices(autoSelectHeadset = false) {
  try {
    if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) return [];
    const devs = await navigator.mediaDevices.enumerateDevices();
    const rawMics = devs.filter((d) => d.kind === 'audioinput');
    const mics = rawMics.slice().sort((a, b) => {
      const aLbl = a.label || '';
      const bLbl = b.label || '';
      const aScore = LOOPBACK_MIC_RE.test(aLbl) ? 2 : (HEADSET_MIC_RE.test(aLbl) ? 0 : 1);
      const bScore = LOOPBACK_MIC_RE.test(bLbl) ? 2 : (HEADSET_MIC_RE.test(bLbl) ? 0 : 1);
      return aScore - bScore;
    });
    telcState.micDevices = mics;
    const detectedHeadset = mics.find((m) => !LOOPBACK_MIC_RE.test(m.label || '') && HEADSET_MIC_RE.test(m.label || ''));
    const firstRealMic = detectedHeadset || mics.find((m) => m.deviceId && !LOOPBACK_MIC_RE.test(m.label || ''));
    if (!telcState.selectedDeviceId && mics.length) {
      if (autoSelectHeadset && detectedHeadset) {
        telcState.selectedDeviceId = detectedHeadset.deviceId || '';
      } else if (LOOPBACK_MIC_RE.test((rawMics[0] && rawMics[0].label) || '') && firstRealMic) {
        // Avoid Windows Stereo Mix when a real physical microphone is available
        telcState.selectedDeviceId = firstRealMic.deviceId || '';
      }
    }
    if (telcState.selectedDeviceId && !mics.some((m) => m.deviceId === telcState.selectedDeviceId)) {
      telcState.selectedDeviceId = '';
      localStorage.removeItem('edubot_mic_id');
    }
    renderMicDeviceSelect();
    return mics;
  } catch (e) {
    return [];
  }
}

function renderMicDeviceSelect() {
  const sel = document.getElementById('telcMicSelect');
  if (!sel) return;
  const mics = telcState.micDevices || [];
  if (!mics.length) {
    sel.innerHTML = `<option value="">🎙️ Default Mic</option>`;
    return;
  }
  const preferredDefault = mics.find((m) => !LOOPBACK_MIC_RE.test(m.label || '')) || mics[0];
  sel.innerHTML = `<option value="">🎙️ Auto (${telcEsc((preferredDefault && preferredDefault.label) || 'Default')})</option>` +
    mics.map((m, idx) => {
      const lbl = m.label || `Microphone ${idx + 1}`;
      const isLoop = LOOPBACK_MIC_RE.test(lbl);
      const selected = telcState.selectedDeviceId === m.deviceId ? 'selected' : '';
      return `<option value="${telcEsc(m.deviceId)}" ${selected}>${isLoop ? '🔇 ' : '🎙️ '}${telcEsc(lbl.slice(0, 34))}</option>`;
    }).join('');
}

function setTelcMicDevice(deviceId) {
  telcState.selectedDeviceId = deviceId || '';
  if (telcState.selectedDeviceId) localStorage.setItem('edubot_mic_id', telcState.selectedDeviceId);
  else localStorage.removeItem('edubot_mic_id');
  releaseTelcMicHardware();
  if (telcState.isLiveConnected) {
    startGeminiLiveCall();
  } else if (telcState.isListening) {
    startRecorderMic(false);
  }
}

function toggleTelcHeadphones() {
  telcState.headphoneMode = !telcState.headphoneMode;
  localStorage.setItem('edubot_headphone_manual', telcState.headphoneMode ? '1' : '0');
  localStorage.setItem('edubot_headphone_mode', telcState.headphoneMode ? '1' : '0');
  renderTelcStudioShell();
}

async function acquireFreshMicStream(preferRaw = false, forceFresh = true) {
  attachDeviceChangeListener();
  if (!forceFresh && telcMicStream && telcMicStream.getAudioTracks().some((t) => t.readyState === 'live')) {
    return telcMicStream;
  }
  if (telcMicStream) {
    try { telcMicStream.getTracks().forEach((t) => t.stop()); } catch (e) {}
    telcMicStream = null;
  }

  const rawAudio = Boolean(preferRaw || telcState.headphoneMode);
  const baseAudio = rawAudio
    ? { echoCancellation: false, noiseSuppression: false, autoGainControl: true }
    : { echoCancellation: true, noiseSuppression: true, autoGainControl: true };
  if (telcState.selectedDeviceId) {
    baseAudio.deviceId = { ideal: telcState.selectedDeviceId };
  }

  let stream = null;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: baseAudio });
  } catch (e1) {
    try {
      const minimal = telcState.selectedDeviceId ? { deviceId: telcState.selectedDeviceId } : true;
      stream = await navigator.mediaDevices.getUserMedia({ audio: minimal });
    } catch (e2) {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    }
  }
  telcMicStream = stream;
  // Once permission is granted, real device labels (including newly connected headphones) become visible!
  const gotTrack = stream && stream.getAudioTracks && stream.getAudioTracks()[0];
  const micsNow = await refreshMicDevices(true).catch(() => []);
  if (gotTrack && LOOPBACK_MIC_RE.test(gotTrack.label || '') && telcState.selectedDeviceId && Array.isArray(micsNow) && micsNow.some((m) => m.deviceId === telcState.selectedDeviceId && !LOOPBACK_MIC_RE.test(m.label || ''))) {
    try { stream.getTracks().forEach((t) => t.stop()); } catch (_) {}
    const reCfg = rawAudio
      ? { echoCancellation: false, noiseSuppression: false, autoGainControl: true, deviceId: { exact: telcState.selectedDeviceId } }
      : { echoCancellation: true, noiseSuppression: true, autoGainControl: true, deviceId: { exact: telcState.selectedDeviceId } };
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: reCfg });
    } catch (_) {
      stream = await navigator.mediaDevices.getUserMedia({ audio: { deviceId: telcState.selectedDeviceId } }).catch(() => stream);
    }
    telcMicStream = stream;
  }
  return stream;
}

function clearLivePlaybackQueue() {
  liveActiveSources.forEach((s) => {
    try { s.stop(); } catch (e) {}
  });
  liveActiveSources = [];
  if (livePlayCtx) {
    liveNextPlayTime = livePlayCtx.currentTime;
  } else {
    liveNextPlayTime = 0;
  }
}

function stopGeminiLiveCall(releaseMic = true) {
  if (liveMicWorklet) {
    try { liveMicWorklet.port.onmessage = null; liveMicWorklet.disconnect(); } catch (e) {}
    liveMicWorklet = null;
  }
  if (liveMicProc) {
    try { liveMicProc.onaudioprocess = null; liveMicProc.disconnect(); } catch (e) {}
    liveMicProc = null;
  }
  if (liveMicSrc) {
    try { liveMicSrc.disconnect(); } catch (e) {}
    liveMicSrc = null;
  }
  if (liveMicGain) {
    try { liveMicGain.disconnect(); } catch (e) {}
    liveMicGain = null;
  }
  clearLivePlaybackQueue();
  if (liveWs) {
    try {
      liveWs.onopen = null;
      liveWs.onmessage = null;
      liveWs.onerror = null;
      liveWs.onclose = null;
      liveWs.close();
    } catch (e) {}
    liveWs = null;
  }
  liveCurrentUserIdx = -1;
  liveCurrentAiIdx = -1;
  telcState.isLiveConnected = false;
  telcState.isLiveConnecting = false;
  telcState.isSpeaking = false;
  if (releaseMic) {
    telcState.isListening = false;
    telcState.micLevel = 0;
    releaseTelcMicHardware();
  }
  updateLiveCallBtnUi();
  updateTelcMicUi();
  updateTelcVoiceStage();
}

function stopTelcAudio() {
  telcSpeechSeqToken++;
  clearLivePlaybackQueue();
  if (telcTtsBufferSrc) {
    try { telcTtsBufferSrc.onended = null; telcTtsBufferSrc.stop(); telcTtsBufferSrc.disconnect(); } catch (e) {}
    telcTtsBufferSrc = null;
  }
  if (telcAudioEl) {
    try {
      telcAudioEl.onended = null;
      telcAudioEl.onerror = null;
      telcAudioEl.pause();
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

function releaseTelcMicHardware() {
  if (telcVadTimerId) {
    try { clearInterval(telcVadTimerId); } catch (e) {}
    telcVadTimerId = null;
  }
  if (telcMediaRecorder) {
    try { if (telcMediaRecorder.state !== 'inactive') telcMediaRecorder.stop(); } catch (e) {}
    telcMediaRecorder = null;
  }
  if (telcAnalyser) {
    try { telcAnalyser.disconnect(); } catch (e) {}
    telcAnalyser = null;
  }
  if (telcMicStream) {
    try { telcMicStream.getTracks().forEach((t) => t.stop()); } catch (e) {}
    telcMicStream = null;
  }
  if (telcAudioCtx) {
    try { telcAudioCtx.close(); } catch (e) {}
    telcAudioCtx = null;
  }
}

function stopTelcMic(abortOnly = true, releaseHardware = false) {
  if (telcState.isLiveConnected || telcState.isLiveConnecting) {
    stopGeminiLiveCall(releaseHardware);
  }
  if (telcVadTimerId) {
    try { clearInterval(telcVadTimerId); } catch (e) {}
    telcVadTimerId = null;
  }
  if (telcRecorder) {
    telcShouldTranscribe = !abortOnly;
    try {
      if (telcRecorder.state !== 'inactive') telcRecorder.stop();
    } catch (e) {
      telcRecorder = null;
    }
  }
  if (telcSpeechRecog) {
    try {
      if (abortOnly) telcSpeechRecog.abort();
      else telcSpeechRecog.stop();
    } catch (e) {}
    if (abortOnly) telcSpeechRecog = null;
  }
  if (releaseHardware) releaseTelcMicHardware();

  telcState.isListening = false;
  telcState.micLevel = 0;
  updateTelcMicUi();
  updateTelcVoiceStage();
}

function playSingleTtsSegment(seg, seqToken) {
  return new Promise(async (resolve) => {
    const clean = String((seg && seg.text) || '').replace(/[«»"'`*#]/g, '').trim();
    if (!clean || seqToken !== telcSpeechSeqToken) return resolve();

    const voice = seg.voice || getTelcGermanVoiceId();
    const rate = seg.rate || getTelcRateValue();
    try {
      const r = await fetch('/api/ai/tts?v=5', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: clean, voice, rate })
      });
      if (!r.ok) throw new Error('TTS HTTP ' + r.status);
      const blob = await r.blob();
      if (seqToken !== telcSpeechSeqToken) return resolve();

      const objUrl = URL.createObjectURL(blob);
      telcAudioObjUrl = objUrl;
      const audio = telcUnlockedAudioEl || new Audio();
      audio.src = objUrl;
      audio.currentTime = 0;
      telcAudioEl = audio;

      let settled = false;
      const finishSeg = () => {
        if (settled) return;
        settled = true;
        audio.onended = null;
        audio.onerror = null;
        if (telcAudioObjUrl === objUrl) {
          try { URL.revokeObjectURL(objUrl); } catch (e) {}
          telcAudioObjUrl = null;
        }
        resolve();
      };
      audio.onended = finishSeg;
      audio.onerror = finishSeg;

      try {
        await audio.play();
        return;
      } catch (playErr) {
        audio.onended = null;
        audio.onerror = null;
        try {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (AC) {
            if (!livePlayCtx || livePlayCtx.state === 'closed') livePlayCtx = new AC();
            if (livePlayCtx.state === 'suspended') await livePlayCtx.resume();
            const arr = await blob.arrayBuffer();
            const decoded = await livePlayCtx.decodeAudioData(arr);
            if (seqToken !== telcSpeechSeqToken) return finishSeg();
            const bSrc = livePlayCtx.createBufferSource();
            bSrc.buffer = decoded;
            bSrc.connect(livePlayCtx.destination);
            telcTtsBufferSrc = bSrc;
            bSrc.onended = () => {
              if (telcTtsBufferSrc === bSrc) telcTtsBufferSrc = null;
              finishSeg();
            };
            bSrc.start(0);
            return;
          }
        } catch (_) {}
        return finishSeg();
      }
    } catch (_) {
      if (seqToken !== telcSpeechSeqToken) return resolve();
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        try {
          const utt = new SpeechSynthesisUtterance(clean);
          utt.lang = seg.speechLang || (isEnStudio() ? 'en-GB' : 'de-DE');
          utt.rate = seg.slow ? 0.8 : 0.96;
          utt.onend = () => resolve();
          utt.onerror = () => resolve();
          window.speechSynthesis.speak(utt);
          return;
        } catch (e) {}
      }
      resolve();
    }
  });
}

async function speakTelcSegments(segments, options = {}) {
  const list = (Array.isArray(segments) ? segments : []).filter((s) => s && String(s.text || '').trim());
  if (!list.length) {
    if (typeof options.onEnd === 'function') options.onEnd();
    return;
  }
  stopTelcAudio();
  const seqToken = telcSpeechSeqToken;
  telcState.isSpeaking = true;
  updateTelcVoiceStage();

  for (const seg of list) {
    if (seqToken !== telcSpeechSeqToken) break;
    await playSingleTtsSegment(seg, seqToken);
  }

  if (seqToken === telcSpeechSeqToken) {
    telcState.isSpeaking = false;
    updateTelcVoiceStage();
    if (typeof options.onEnd === 'function') options.onEnd();
  }
}

function parseMixedVoiceSegments(text, slow = false) {
  const src = String(text || '').trim();
  const parts = [];
  const tagRe = /\[\[(?:DE|TARGET)\]\]([\s\S]*?)\[\[\/(?:DE|TARGET)\]\]/gi;
  let lastIdx = 0;
  let m;
  const uiLangVoice = getTelcBilingualVoiceId();
  const uiSpeechLang = studioLangCode() === 'en' ? 'en-US' : studioLangCode() === 'de' ? 'de-DE' : 'uz-UZ';
  const targetVoice = getTelcGermanVoiceId();
  const targetSpeechLang = isEnStudio() ? 'en-GB' : 'de-DE';

  while ((m = tagRe.exec(src)) !== null) {
    const before = src.slice(lastIdx, m.index).trim();
    if (before) parts.push({ text: before, voice: uiLangVoice, rate: '-6%', speechLang: uiSpeechLang });
    const inner = String(m[1] || '').trim();
    if (inner) parts.push({ text: inner, voice: targetVoice, rate: slow ? '-25%' : '-12%', slow: true, speechLang: targetSpeechLang });
    lastIdx = tagRe.lastIndex;
  }
  const rest = src.slice(lastIdx).trim();
  if (rest) {
    parts.push({
      text: rest,
      voice: parts.length ? uiLangVoice : targetVoice,
      rate: parts.length ? '-6%' : (slow ? '-25%' : getTelcRateValue()),
      slow,
      speechLang: parts.length ? uiSpeechLang : targetSpeechLang
    });
  }
  return parts;
}

function speakTelcAudio(text, options = {}) {
  const raw = String(text || '').trim();
  if (!raw) {
    if (typeof options.onEnd === 'function') options.onEnd();
    return;
  }
  if (/\[\[(?:DE|TARGET)\]\]/i.test(raw)) {
    const segs = parseMixedVoiceSegments(raw, Boolean(options.slow));
    speakTelcSegments(segs, options);
    return;
  }
  const clean = raw.replace(/[«»"'`*#]/g, '').trim();
  if (!clean) {
    if (typeof options.onEnd === 'function') options.onEnd();
    return;
  }
  speakTelcSegments([{
    text: clean,
    voice: options.voice || getTelcGermanVoiceId(),
    rate: options.slow ? '-25%' : (options.rate || getTelcRateValue()),
    slow: Boolean(options.slow),
    speechLang: isEnStudio() ? 'en-GB' : 'de-DE'
  }], options);
}

function speakTelcRetryCoach(coach, options = {}) {
  if (!coach || !coach.expectedPhrase) {
    if (typeof options.onEnd === 'function') options.onEnd();
    return;
  }
  const male = telcState.voice === 'Conrad' || telcState.voice === 'Brian';
  const uzVoice = male ? 'uz-UZ-SardorNeural' : 'uz-UZ-MadinaNeural';
  const uzLang = 'uz-UZ';
  const targetVoice = getTelcGermanVoiceId();
  const targetLang = isEnStudio() ? 'en-GB' : 'de-DE';

  if (coach.tooShortA1) {
    const intro3 = coach.coachIntroUz || "Kamida 3 ta so‘z bilan gapirishingiz kerak!";
    const segs = [
      { text: intro3, voice: uzVoice, rate: '-14%', slow: true, speechLang: uzLang }
    ];
    if (coach.questionRepeat) {
      segs.push({ text: coach.questionRepeat, voice: targetVoice, rate: '-8%', speechLang: targetLang });
    }
    segs.push({ text: "Masalan, 3 ta so‘z bilan shunday ayting:", voice: uzVoice, rate: '-12%', slow: true, speechLang: uzLang });
    segs.push({ text: coach.expectedPhrase, voice: targetVoice, rate: '-16%', slow: true, speechLang: targetLang });
    speakTelcSegments(segs, options);
    return;
  }

  const intro = coach.coachIntroUz || "Siz so‘zni yaxshilab aytmadingiz! To‘g‘risi bunday aytiladi:";
  const outro = coach.coachOutroUz || "Endi qaytadan aniqroq ayting!";

  speakTelcSegments([
    { text: intro, voice: uzVoice, rate: '-5%', speechLang: uzLang },
    { text: coach.expectedPhrase, voice: targetVoice, rate: '-18%', slow: true, speechLang: targetLang },
    { text: outro, voice: uzVoice, rate: '-5%', speechLang: uzLang }
  ], options);
}

function handleUnheardSpeechTurn() {
  const uiL = studioLangCode();
  const unheardNotice = uiL === 'en'
    ? "🔇 Couldn't hear you clearly — please repeat!"
    : uiL === 'de'
    ? '🔇 Nicht klar gehört — bitte wiederholen!'
    : '🔇 Eshitilmadi! Iltimos, aniqroq qaytadan ayting.';
  const unheardVoice = uiL === 'en'
    ? "I didn't hear that clearly! Let me repeat the question."
    : uiL === 'de'
    ? 'Ich habe das nicht gehört! Ich wiederhole die Frage.'
    : "Eshitilmadi! Iltimos, savolga aniqroq qaytadan javob bering.";

  showTelcNotice(unheardNotice, 5000);
  const male = telcState.voice === 'Conrad' || telcState.voice === 'Brian';
  const uzVoice = male ? 'uz-UZ-SardorNeural' : 'uz-UZ-MadinaNeural';
  const coachVoice = uiL === 'en' ? (male ? 'en-US-AndrewNeural' : 'en-GB-SoniaNeural') : (uiL === 'de' ? (male ? 'de-DE-ConradNeural' : 'de-DE-KatjaNeural') : uzVoice);
  const coachLang = uiL === 'en' ? 'en-GB' : (uiL === 'de' ? 'de-DE' : 'uz-UZ');
  const lastAi = [...telcState.history].reverse().find((m) => m.role === 'assistant' && m.text);

  const segs = [{ text: unheardVoice, voice: coachVoice, rate: '-5%', speechLang: coachLang }];
  if (lastAi && lastAi.text) {
    segs.push({
      text: lastAi.text,
      voice: getTelcGermanVoiceId(),
      rate: '-8%',
      speechLang: isEnStudio() ? 'en-GB' : 'de-DE'
    });
  }
  speakTelcSegments(segs, {
    onEnd: () => {
      if (!telcState.finalReport && !telcState.isBusy && !telcState.isLiveConnected) {
        setTimeout(() => toggleTelcMic(true, true), 280);
      }
    }
  });
}

function updateLiveCallBtnUi() {
  const btn = document.getElementById('telcLiveCallBtn');
  if (!btn) return;
  const ui = voiceUi();
  btn.classList.toggle('active', telcState.isLiveConnected || telcState.isLiveConnecting);
  if (telcState.isLiveConnecting) {
    btn.innerHTML = ui.liveConn;
  } else if (telcState.isLiveConnected) {
    btn.innerHTML = ui.liveEnd;
  } else {
    btn.innerHTML = ui.liveIdle;
  }
}

function updateTelcVoiceStage() {
  const orb = document.getElementById('voiceAiOrb');
  const statusEl = document.getElementById('voiceAiStatusText');
  if (orb) {
    orb.classList.remove('speaking', 'listening', 'thinking');
    if (telcState.isSpeaking) orb.classList.add('speaking');
    else if (telcState.isListening) orb.classList.add('listening');
    else if (telcState.isBusy || telcState.isTranscribing || telcState.isLiveConnecting) orb.classList.add('thinking');
  }
  if (statusEl) {
    const ui = voiceUi();
    if (telcState.isLiveConnecting) {
      statusEl.textContent = ui.liveConn;
      statusEl.style.color = '#d97706';
    } else if (telcState.isLiveConnected) {
      if (telcState.isSpeaking) {
        statusEl.textContent = ui.speaking;
        statusEl.style.color = '#2563eb';
      } else {
        statusEl.textContent = isEnStudio() ? ui.liveActiveEn : ui.liveActiveDe;
        statusEl.style.color = '#10b981';
      }
    } else if (telcState.isListening) {
      statusEl.textContent = isEnStudio() ? ui.listeningEn : ui.listeningDe;
      statusEl.style.color = '#ef4444';
    } else if (telcState.isTranscribing) {
      statusEl.textContent = ui.transcribing;
      statusEl.style.color = '#d97706';
    } else if (telcState.isBusy) {
      statusEl.textContent = ui.thinking;
      statusEl.style.color = '#d97706';
    } else if (telcState.isSpeaking) {
      statusEl.textContent = ui.speaking;
      statusEl.style.color = '#2563eb';
    } else {
      statusEl.textContent = ui.ready;
      statusEl.style.color = '#10b981';
    }
  }
}

function scrollToWorkspaceTop() {
  const apply = () => {
    try {
      if (typeof window !== 'undefined' && window.scrollTo) window.scrollTo(0, 0);
      if (document.documentElement) document.documentElement.scrollTop = 0;
      if (document.body) document.body.scrollTop = 0;
      const m = document.querySelector('.main');
      if (m) m.scrollTop = 0;
      const det = document.getElementById('courseDetail');
      if (det) det.scrollTop = 0;
    } catch (e) {}
  };
  apply();
  if (typeof requestAnimationFrame === 'function') requestAnimationFrame(apply);
}

function getDefaultScenarioHints() {
  const sc = getTelcCurrentScenario();
  if (isEnStudio()) {
    if (telcState.level === 'A1') {
      return [
        { de: "Hi! My name is Akmal. I'm from Uzbekistan.", uz: "Salom! Mening ismim Akmal. Men O‘zbekistondanman." },
        { de: "I'm fine, thank you! And you?", uz: "Yaxshiman, rahmat! O‘zingiz-chi?" }
      ];
    }
    const p0 = sc && sc.points && sc.points[0] ? sc.points[0] : 'My point';
    return [
      { de: `In my view, ${p0.toLowerCase()} is really important.`, uz: `Menimcha, ${p0} juda muhim.` },
      { de: "Could you give me an example, please?", uz: "Misol keltira olasizmi?" }
    ];
  }
  if (telcState.level === 'A1') {
    return [
      { de: 'Hallo! Ich heiße Akmal und komme aus Usbekistan.', uz: 'Salom! Ismim Akmal, O‘zbekistondanman.' },
      { de: 'Mir geht es gut, danke!', uz: 'Menda hammasi yaxshi, rahmat!' }
    ];
  }
  return [
    { de: 'Ich finde das eine sehr gute Idee!', uz: 'Menimcha bu juda yaxshi fikr!' },
    { de: 'Können Sie das bitte noch einmal erklären?', uz: 'Shuni yana bir bor tushuntira olasizmi?' }
  ];
}

function renderTelcHints() {
  const bar = document.getElementById('telcHintsBar');
  if (!bar) return;
  const list = Array.isArray(telcState.hints) && telcState.hints.length
    ? telcState.hints
    : getDefaultScenarioHints();
  bar.innerHTML = list.slice(0, 2).map((h, i) => `
    <button type="button" class="voice-hint-chip" onclick="useTelcHint(${i})" title="${telcEsc(h.uz || '')}">
      ${voiceSvg('spark', 13)}<span>${telcEsc(h.de)}</span>
    </button>
  `).join('');
}

function useTelcHint(idx) {
  unlockAudioContextsSync();
  const list = Array.isArray(telcState.hints) && telcState.hints.length
    ? telcState.hints
    : getDefaultScenarioHints();
  const h = list[idx];
  if (h && h.de) sendTelcUserTurn(h.de);
}

function updateTelcMicUi() {
  const btn = document.getElementById('telcMicBtn');
  const interimBox = document.getElementById('telcInterimPreview');
  const ui = voiceUi();
  if (btn) {
    btn.classList.toggle('listening', telcState.isListening);
    btn.disabled = telcState.isTranscribing;
    if (telcState.isLiveConnected) {
      btn.innerHTML = ui.micEnd;
    } else if (telcState.isTranscribing) {
      btn.innerHTML = ui.micWait;
    } else {
      btn.innerHTML = telcState.isListening ? ui.micStopSend : ui.micSpeak;
    }
  }
  if (interimBox) {
    interimBox.classList.remove('is-error');
    if (telcState.isListening) {
      const bars = telcState.micLevel > 0.03 ? Math.max(1, Math.min(8, Math.round(telcState.micLevel * 8))) : 0;
      const meter = '▮'.repeat(bars) + '▯'.repeat(8 - bars);
      interimBox.style.display = 'flex';
      interimBox.textContent = telcState.isLiveConnected
        ? `⚡ Live [${meter}] — ${isEnStudio() ? ui.liveActiveEn : ui.liveActiveDe}`
        : `🎙️ [${meter}] — ${isEnStudio() ? ui.listeningEn : ui.listeningDe}`;
    } else if (telcState.isTranscribing) {
      interimBox.style.display = 'flex';
      interimBox.textContent = ui.transcribing;
    } else if (telcState.statusNotice) {
      interimBox.style.display = 'flex';
      if (/⚠️|🔇|xato|not/i.test(telcState.statusNotice)) interimBox.classList.add('is-error');
      interimBox.textContent = telcState.statusNotice;
    } else {
      interimBox.style.display = 'none';
      interimBox.textContent = '';
    }
  }
}

function resetTelcConversation(autoSpeak = false) {
  stopGeminiLiveCall(true);
  stopTelcAudio();
  stopTelcMic(true, false);
  const sc = getTelcCurrentScenario();
  telcState.history = [];
  telcState.hints = getDefaultScenarioHints();
  telcState.finalReport = null;
  telcState.statusNotice = '';
  telcState.isBusy = false;
  telcState.isTranscribing = false;

  if (sc) {
    const starterTxt = sc.starterDe || sc.starterEn || '';
    telcState.history.push({
      role: 'assistant',
      text: starterTxt,
      uz: sc.starterUz || ''
    });
  }

  renderTelcStudioMessages();
  renderTelcHints();
  renderMicDeviceSelect();
  updateLiveCallBtnUi();
  updateTelcMicUi();
  updateTelcVoiceStage();

  const starterTxt = sc && (sc.starterDe || sc.starterEn);
  if (autoSpeak && starterTxt) {
    speakTelcAudio(starterTxt);
  }
}

function openLanguageVoiceStudio(targetLang = 'de', level = 'A1', partId = 'teil1', scenarioId = null, autoSpeak = true) {
  unlockAudioContextsSync();
  if (typeof stopDeutschSpeech === 'function') stopDeutschSpeech();
  if (typeof stopEnglishSpeech === 'function') stopEnglishSpeech();
  if (typeof window !== 'undefined' && window.restoreWhiteboardHome) {
    try { window.restoreWhiteboardHome(); } catch (e) {}
  }

  const prevLang = telcState.targetLang;
  telcState.targetLang = String(targetLang).toLowerCase() === 'en' ? 'en' : 'de';
  if (prevLang !== telcState.targetLang) {
    telcState.voice = isEnStudio() ? 'Emma' : 'Katja';
  }

  const validLvl = ['A1', 'A2', 'B1', 'B2'].includes(level) ? level : 'A1';
  telcState.level = validLvl;
  const bank = isEnStudio()
    ? (typeof ENGLISH_SPEAKING_DATA !== 'undefined' ? ENGLISH_SPEAKING_DATA : null)
    : (typeof DEUTSCH_TELC_DATA !== 'undefined' ? DEUTSCH_TELC_DATA : null);
  const lvlObj = bank && bank[validLvl];
  const validPart = (lvlObj && lvlObj.parts.find((p) => p.id === partId)) ? partId : 'teil1';
  telcState.partId = validPart;
  const partObj = lvlObj && lvlObj.parts.find((p) => p.id === validPart);
  telcState.scenarioId = scenarioId || (partObj && partObj.tasks[0] && partObj.tasks[0].id) || null;

  renderTelcStudioShell();
  attachDeviceChangeListener();
  refreshMicDevices(true).catch(() => {});
  resetTelcConversation(autoSpeak);
}

function openDeutschTelcStudio(level = 'A1', partId = 'teil1', scenarioId = null, autoSpeak = true) {
  openLanguageVoiceStudio('de', level, partId, scenarioId, autoSpeak);
}

function setTelcLevel(lvl) {
  openLanguageVoiceStudio(telcState.targetLang, lvl, telcState.partId, null, true);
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
  const wasLive = telcState.isLiveConnected;
  telcState.voice = voice;
  renderTelcStudioShell();
  if (wasLive) {
    startGeminiLiveCall();
  } else {
    const lastAi = [...telcState.history].reverse().find((m) => m.role === 'assistant');
    if (lastAi && lastAi.text) speakTelcAudio(lastAi.text);
  }
}

function toggleTelcAutoCall() {
  telcState.autoCall = !telcState.autoCall;
  renderTelcStudioShell();
  if (!telcState.autoCall && !telcState.isLiveConnected) stopTelcMic(true, true);
}

function toggleTelcUzTranslation() {
  telcState.showUz = !telcState.showUz;
  renderTelcStudioShell();
}

function backFromVoiceStudio() {
  stopTelcAudio();
  stopTelcMic(true, true);
  const det = document.getElementById('courseDetail');
  if (det && det.classList) det.classList.remove('voice-studio-flat');
  if (isEnStudio() && typeof renderEnglishHub === 'function') {
    renderEnglishHub(det);
  } else if (typeof renderDeutschHub === 'function') {
    renderDeutschHub(det);
  }
}

function renderTelcStudioShell() {
  const container = document.getElementById('courseDetail');
  if (!container) return;
  if (container.classList) container.classList.add('voice-studio-flat');
  scrollToWorkspaceTop();

  const lvlObj = getTelcLevelObj();
  const part = getTelcCurrentPart();
  const sc = getTelcCurrentScenario();
  if (!lvlObj || !part || !sc) return;

  const ui = voiceUi();
  const levels = ['A1', 'A2', 'B1', 'B2'];
  const whoName = getStudioPersonaLabel();
  const cleanTopic = getCleanStudioTitle(sc);
  const femaleKey = isEnStudio() ? 'Emma' : 'Katja';
  const maleKey = isEnStudio() ? 'Brian' : 'Conrad';
  const isMaleVoice = telcState.voice === 'Conrad' || telcState.voice === 'Brian';
  const nextVoice = isMaleVoice ? femaleKey : maleKey;

  container.innerHTML = `
    <div class="voice-ai-shell" data-voice-studio="1">
      <div class="voice-ai-topbar">
        <div class="voice-topbar-row1">
          <div class="voice-stage-left">
            <button type="button" class="daxshat-back-btn voice-back-compact" onclick="backFromVoiceStudio()" title="${ui.hub}">
              ${voiceSvg('back', 15)}<span class="voice-hub-lbl">${ui.hub}</span>
            </button>
            <div class="voice-orb-wrap" onclick="speakTelcLastAi(false)" title="${whoName}">
              <div id="voiceAiOrb" class="voice-ai-orb">
                ${voiceSvg('bot', 19)}
              </div>
            </div>
            <div class="voice-header-meta">
              <div class="voice-header-title">${whoName} • ${telcEsc(telcState.level)} — ${telcEsc(cleanTopic)}</div>
              <div id="voiceAiStatusText" class="voice-header-sub">${ui.ready}</div>
            </div>
          </div>
          <div class="voice-topbar-actions">
            <button type="button" onclick="toggleTelcUzTranslation()" class="voice-icon-btn voice-tr-btn ${telcState.showUz ? 'on' : ''}" title="${ui.trTitle}" aria-pressed="${telcState.showUz ? 'true' : 'false'}">${ui.trFlag}</button>
            <button type="button" class="deutsch-tts-mini slow voice-slow-btn" onclick="speakTelcLastAi(true)" title="0.75x">${ui.slow}</button>
            <button type="button" class="voice-icon-btn voice-reset-btn" onclick="resetTelcConversation(true)" title="${ui.resetTitle}" aria-label="${ui.resetTitle}">${voiceSvg('reset', 15)}</button>
            <button type="button" onclick="evaluateTelcExam()" class="voice-finish-btn">${ui.resultBtn}</button>
          </div>
        </div>

        <div class="voice-topbar-row2">
          <div class="voice-controls-strip">
            <div class="voice-pill-group voice-scroll-group">
              ${levels.map((l) => `
                <button type="button" onclick="setTelcLevel('${l}')" class="voice-pill ${telcState.level === l ? 'active' : ''}">${l}</button>
              `).join('')}
            </div>

            <div class="voice-pill-group voice-scroll-group">
              ${lvlObj.parts.map((p) => {
                const shortLbl = getShortPartLabel(p);
                return `<button type="button" onclick="setTelcPart('${p.id}')" class="voice-pill ${p.id === part.id ? 'active alt' : ''}">${telcEsc(shortLbl)}</button>`;
              }).join('')}
            </div>

            <button type="button" onclick="setTelcVoice('${nextVoice}')" class="voice-pill voice-persona-toggle" title="${femaleKey} / ${maleKey}">
              ${voiceSvg('voiceSwap', 13)}<span>${whoName}</span>
            </button>
          </div>

          <div class="voice-topbar-selects">
            <div class="voice-select-wrap">
              ${voiceSvg('headset', 14, 'voice-select-ico')}
              <select id="telcMicSelect" class="voice-topic-select voice-mic-select" onchange="setTelcMicDevice(this.value)" title="Mikrofon / Naushnik"></select>
            </div>
            ${part.tasks.length > 1 ? `
              <div class="voice-select-wrap">
                ${voiceSvg('topic', 14, 'voice-select-ico')}
                <select class="voice-topic-select voice-scenario-select" onchange="setTelcScenario(this.value)" title="${ui.selectTopic}">
                  ${part.tasks.map((t) => `<option value="${telcEsc(t.id)}" ${t.id === sc.id ? 'selected' : ''}>${telcEsc(getCleanStudioTitle(t))}</option>`).join('')}
                </select>
              </div>
            ` : ''}
          </div>
        </div>
      </div>

      <div id="telcChatLog" class="voice-chat-stream"></div>

      <div class="voice-control-panel">
        <div id="telcHintsBar" class="voice-hints-bar"></div>
        <div id="telcInterimPreview" class="telc-interim-box" style="display:none;"></div>
        <div class="voice-dock">
          <button type="button" id="telcMicBtn" class="voice-mic-main" onclick="toggleTelcMic()" aria-label="Mikrofon">${ui.micSpeak}</button>
          <input id="telcChatInput" type="text" placeholder="${isEnStudio() ? ui.placeholderEn : ui.placeholderDe}"
                 onkeydown="if(event.key==='Enter') sendTelcUserTurn()"
                 class="voice-text-input" />
          <button type="button" onclick="handleTelcSendClick()" class="voice-send-btn" title="Send" aria-label="Send">${voiceSvg('send', 17)}</button>
        </div>
      </div>
    </div>
  `;

  renderTelcStudioMessages();
  renderTelcHints();
  renderMicDeviceSelect();
  updateLiveCallBtnUi();
  updateTelcVoiceStage();
  updateTelcMicUi();
}

function renderTelcStudioMessages() {
  const log = document.getElementById('telcChatLog');
  if (!log) return;
  const ui = voiceUi();

  log.innerHTML = telcState.history.map((m, idx) => {
    if (m.role === 'assistant') {
      return `
        <div class="voice-msg-row ai">
          <div class="voice-bubble ai" onclick="speakTelcAudio(telcState.history[${idx}].text)">
            <div class="voice-msg-text">${telcEsc(m.text)}</div>
            ${(telcState.showUz || m.showTr) && m.uz ? `<div class="voice-msg-uz">${voiceSvg('translate', 12)} <span>${telcEsc(m.uz)}</span></div>` : ''}
          </div>
          <button type="button" class="voice-mini-play" onclick="speakTelcAiWithUz(${idx})" title="O‘zbekcha tarjima bilan eshitish" aria-label="O‘zbekcha tarjima bilan eshitish">${voiceSvg('volume', 15)}</button>
        </div>
      `;
    }

    const corr = m.correction;
    const pc = m.pronunciationCoach && m.pronunciationCoach.needsRetry && m.pronunciationCoach.expectedPhrase ? m.pronunciationCoach : null;
    const hasFix = !pc && corr && corr.hasError && corr.correctedDe;
    return `
      <div class="voice-msg-row user">
        <div class="voice-bubble user">
          <div class="voice-msg-text">${telcEsc(m.text)}</div>
          ${m.spellingSuggestion ? `<div class="voice-inline-ok">${voiceSvg('fix', 12)} <span>${telcEsc(m.spellingSuggestion)}</span></div>` : (m.spellingFixed ? `<div class="voice-inline-ok">${voiceSvg('check', 12)} <span>${ui.spellingFixed}</span></div>` : '')}
          ${pc ? `
            <div class="voice-retry-card" onclick="speakTelcRetryMsg(${idx})">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
                <span style="display:inline-flex;align-items:center;gap:5px;">${voiceSvg(pc.tooShortA1 ? 'rule' : 'mic', 13)} <span>${pc.tooShortA1 ? 'Kamida 3 ta so‘z:' : 'To‘g‘ri talaffuzi:'}</span> <strong>«${telcEsc(pc.expectedPhrase)}»</strong></span>
                <span style="font-size:0.71rem;background:rgba(56,189,248,0.2);color:#0284c7;padding:2px 8px;border-radius:999px;font-weight:900;display:inline-flex;align-items:center;gap:4px;">${voiceSvg('volume', 12)} Qayta eshitish</span>
              </div>
              ${pc.coachIntroUz ? `<div style="font-size:0.76rem;margin-top:4px;font-weight:800;display:flex;align-items:flex-start;gap:5px;">${voiceSvg('bot', 13)} <span>${telcEsc(pc.coachIntroUz)} ${telcEsc(pc.coachOutroUz || '')}</span></div>` : ''}
              ${pc.issueUz ? `<div style="font-size:0.74rem;margin-top:3px;opacity:0.9;">${telcEsc(pc.issueUz)}</div>` : ''}
            </div>
          ` : ''}
          ${hasFix ? `
            <div class="voice-inline-fix" onclick="speakTelcCorrection(${idx})">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                <span style="display:inline-flex;align-items:center;gap:5px;">${voiceSvg('fix', 13)} ${ui.fixHeader} <strong>«${telcEsc(corr.correctedDe)}»</strong></span>
                <span style="font-size:0.72rem;background:#fef3c7;color:#92400e;padding:2px 7px;border-radius:999px;font-weight:800;display:inline-flex;align-items:center;gap:4px;">${voiceSvg('volume', 12)} ${ui.explainBadge}</span>
              </div>
              ${corr.explanationUz ? `<div style="font-size:0.76rem;color:var(--de-fix-title);margin-top:4px;line-height:1.42;"><strong>${ui.whyHere}</strong> ${telcEsc(corr.explanationUz)}</div>` : ''}
              ${corr.ruleTipUz ? `<div style="font-size:0.73rem;color:var(--de-fix-text);margin-top:3px;font-style:italic;display:flex;align-items:flex-start;gap:4px;">${voiceSvg('bulb', 12)} <span>${telcEsc(corr.ruleTipUz)}</span></div>` : ''}
            </div>
          ` : (!pc && !m.spellingSuggestion && !m.spellingFixed && corr && corr.explanationUz ? `<div class="voice-inline-ok">${voiceSvg('check', 12)} <span>${ui.correctOk}</span></div>` : '')}
        </div>
      </div>
    `;
  }).join('');

  if (telcState.finalReport) {
    const r = telcState.finalReport;
    const tag = isEnStudio() ? 'English Speaking' : 'telc';
    log.innerHTML += `
      <div class="voice-final-card">
        <div style="font-weight:950;font-size:0.96rem;color:#065f46;margin-bottom:4px;display:flex;align-items:center;gap:6px;">
          ${voiceSvg('award', 17)} <span>${tag} ${telcEsc(telcState.level)} ${ui.finalTitle}: ${r.totalPct}% (${ui.levelWord}: ${telcEsc(r.estimatedLevel)})</span>
        </div>
        <div style="font-size:0.82rem;color:#0f172a;line-height:1.45;">${telcEsc(r.verdictUz)}</div>
      </div>
    `;
  }

  log.scrollTop = log.scrollHeight;
}

function speakTelcCorrection(msgIdx) {
  unlockAudioContextsSync();
  const m = telcState.history[msgIdx];
  if (!m || !m.correction || !m.correction.correctedDe) return;
  const c = m.correction;
  speakTelcAudio(`[[DE]]${c.correctedDe}.[[/DE]] ${c.explanationUz || ''} ${c.ruleTipUz || ''}`);
}

function speakTelcAiWithUz(msgIdx) {
  unlockAudioContextsSync();
  const m = telcState.history[msgIdx];
  if (!m || !m.text) return;
  m.showTr = true;
  renderTelcStudioMessages();
  const male = telcState.voice === 'Conrad' || telcState.voice === 'Brian';
  const uzVoice = male ? 'uz-UZ-SardorNeural' : 'uz-UZ-MadinaNeural';
  const uzText = String(m.uz || '').trim();
  if (uzText) {
    speakTelcSegments([
      { text: uzText, voice: uzVoice, rate: '-10%', slow: true, speechLang: 'uz-UZ' }
    ]);
  } else {
    speakTelcAudio(m.text);
  }
}

function speakTelcRetryMsg(msgIdx) {
  unlockAudioContextsSync();
  const m = telcState.history[msgIdx];
  if (!m || !m.pronunciationCoach) return;
  speakTelcRetryCoach(m.pronunciationCoach);
}

function speakTelcLastAi(isSlow) {
  unlockAudioContextsSync();
  const lastAi = [...telcState.history].reverse().find((m) => m.role === 'assistant');
  if (lastAi) speakTelcAudio(lastAi.text, { slow: isSlow });
}

// ===== GEMINI LIVE REAL-TIME WEBSOCKET VOICE-TO-VOICE (NO-HEADPHONES SAFE) =====
let liveSpeakerEndedAt = 0;

function floatTo16BitBase64(float32Chunk, inputRate) {
  const targetRate = 16000;
  const ratio = Math.max(1, (inputRate || 48000) / targetRate);
  const outLen = Math.max(1, Math.floor(float32Chunk.length / ratio));
  const bytes = new Uint8Array(outLen * 2);
  const view = new DataView(bytes.buffer);
  let sum = 0;
  for (let i = 0; i < float32Chunk.length; i++) sum += float32Chunk[i];
  const dc = float32Chunk.length ? (sum / float32Chunk.length) : 0;
  let peak = 0;
  for (let i = 0; i < float32Chunk.length; i++) {
    const a = Math.abs(float32Chunk[i] - dc);
    if (a > peak) peak = a;
  }
  const gain = peak >= 0.00035 ? Math.min(24, 0.55 / peak) : 1;
  for (let i = 0; i < outLen; i++) {
    const start = Math.floor(i * ratio);
    const end = Math.min(float32Chunk.length, Math.max(start + 1, Math.floor((i + 1) * ratio)));
    let acc = 0;
    for (let j = start; j < end; j++) acc += (float32Chunk[j] - dc);
    const s = Math.max(-1, Math.min(1, (acc / (end - start)) * gain));
    view.setInt16(i * 2, s < 0 ? s * 0x8000 : s * 0x7FFF, true);
  }
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}

function playGemini24kPcmChunk(base64Pcm) {
  try {
    const binStr = atob(base64Pcm);
    const len = binStr.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) bytes[i] = binStr.charCodeAt(i);
    const sampleCount = Math.floor(len / 2);
    if (!sampleCount) return;

    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!livePlayCtx || livePlayCtx.state === 'closed') livePlayCtx = new AC();
    if (livePlayCtx.state === 'suspended') livePlayCtx.resume().catch(() => {});

    const view = new DataView(bytes.buffer);
    const audioBuf = livePlayCtx.createBuffer(1, sampleCount, 24000);
    const ch = audioBuf.getChannelData(0);
    for (let i = 0; i < sampleCount; i++) {
      ch[i] = view.getInt16(i * 2, true) / 32768;
    }

    const src = livePlayCtx.createBufferSource();
    src.buffer = audioBuf;
    src.connect(livePlayCtx.destination);
    const initialLead = liveActiveSources.length === 0 ? 0.04 : 0.008;
    const startAt = Math.max(livePlayCtx.currentTime + initialLead, liveNextPlayTime || 0);
    src.start(startAt);
    liveNextPlayTime = startAt + audioBuf.duration;

    telcState.isSpeaking = true;
    updateTelcVoiceStage();
    liveActiveSources.push(src);
    src.onended = () => {
      liveActiveSources = liveActiveSources.filter((s) => s !== src);
      if (!liveActiveSources.length) {
        telcState.isSpeaking = false;
        liveSpeakerEndedAt = Date.now();
        updateTelcVoiceStage();
      }
    };
  } catch (e) {}
}

async function runSilentGrammarCheck(msgIdx, germanText) {
  try {
    const clean = String(germanText || '').trim();
    if (!clean) return;
    const sc = getTelcCurrentScenario();
    const res = await fetch('/api/ai/deutsch-sprechen', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        targetLang: telcState.targetLang,
        uiLang: studioLangCode(),
        level: telcState.level,
        mode: 'grammar_only',
        scenario: sc || {},
        voiceName: telcState.voice,
        history: [],
        userMessage: clean,
        action: 'reply'
      })
    });
    const d = await res.json();
    if (!res.ok || !telcState.history[msgIdx]) return;
    if (d.spellingFixedOnly && d.normalizedUserText && !(d.correction && d.correction.hasError)) {
      const orig = String(telcState.history[msgIdx].text || '').trim();
      const sug = String(d.normalizedUserText || '').trim();
      if (sug && sug !== orig) {
        telcState.history[msgIdx].spellingSuggestion = sug;
      }
    }
    if (d.correction) {
      telcState.history[msgIdx].correction = d.correction;
    }
    renderTelcStudioMessages();
  } catch (e) {}
}

async function startGeminiLiveCall() {
  if (telcState.isLiveConnecting) return;
  unlockAudioContextsSync();
  stopTelcAudio();
  stopTelcMic(true, false);

  if (typeof WebSocket === 'undefined' || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    showTelcNotice("⚠️ Brauzeringiz Jonli WebSocket ovozli qo‘ng‘iroqni qo‘llab-quvvatlamaydi — oddiy 🎙️ Gapiring tugmasini bosing.", 4500);
    return;
  }

  telcState.isLiveConnecting = true;
  telcState.statusNotice = '';
  updateLiveCallBtnUi();
  updateTelcVoiceStage();

  try {
    await acquireFreshMicStream(telcState.headphoneMode, true);
  } catch (err) {
    telcState.isLiveConnecting = false;
    updateLiveCallBtnUi();
    updateTelcVoiceStage();
    showTelcNotice("⚠️ Mikrofonga ruxsat berilmadi. Brauzer manzil satridan mikrofonni yoqing!", 5000);
    return;
  }

  try {
    const part = getTelcCurrentPart();
    const sc = getTelcCurrentScenario();
    const tokRes = await fetch('/api/ai/gemini-live-token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        targetLang: telcState.targetLang,
        uiLang: studioLangCode(),
        level: telcState.level,
        partName: part ? part.officialName : (isEnStudio() ? 'English Speaking' : 'telc Sprechen'),
        scenario: sc || {},
        voiceName: telcState.voice
      })
    });
    const cfg = await tokRes.json();
    if (!cfg || !cfg.available || !cfg.wsUrl) {
      throw new Error((cfg && cfg.reason) || 'Gemini Live mavjud emas');
    }

    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) {
      if (telcAudioCtx && telcAudioCtx.state !== 'closed') {
        try { await telcAudioCtx.close(); } catch (_) {}
      }
      telcAudioCtx = new AC();
      if (telcAudioCtx.state === 'suspended') await telcAudioCtx.resume().catch(() => {});
      if (!livePlayCtx || livePlayCtx.state === 'closed') {
        try { livePlayCtx = new AC({ sampleRate: 24000 }); } catch (_) { livePlayCtx = new AC(); }
      }
      if (livePlayCtx.state === 'suspended') await livePlayCtx.resume().catch(() => {});
    }

    const modelQueue = Array.isArray(cfg.fallbackModels) && cfg.fallbackModels.length
      ? cfg.fallbackModels
      : [cfg.model || 'models/gemini-3.8-live'];
    let liveAudioAttached = false;

    const attachLiveAudioCapture = async () => {
      if (liveAudioAttached || !telcAudioCtx || !telcMicStream) return;
      liveAudioAttached = true;
      liveMicSrc = telcAudioCtx.createMediaStreamSource(telcMicStream);
      liveMicGain = telcAudioCtx.createGain();
      liveMicGain.gain.value = 0;

      let lastUi = 0;
      let pcmBatch = [];
      let batchLen = 0;
      const inRate = telcAudioCtx.sampleRate || 48000;
      let liveUserSpeaking = false;
      let liveLastVoiceTs = 0;
      let liveEndSent = true;
      let liveBargeFrames = 0;

      const handlePcmFrame = (inp) => {
        if (!liveWs || liveWs.readyState !== WebSocket.OPEN || !telcState.isLiveConnected) return;
        const now = Date.now();
        const speakerActive = !telcState.headphoneMode && (telcState.isSpeaking || (now - liveSpeakerEndedAt < 140));
        const copy = new Float32Array(inp.length);

        let sumSq = 0;
        for (let i = 0; i < inp.length; i++) sumSq += inp[i] * inp[i];
        const rms = Math.sqrt(sumSq / (inp.length || 1));

        // Allow genuine user voice to interrupt AI (barge-in) while keeping speaker bleed muted
        const bargeIn = speakerActive && rms > 0.015 && (++liveBargeFrames >= 2);
        if (!speakerActive) liveBargeFrames = 0;

        if (speakerActive && !bargeIn) {
          telcState.micLevel = 0;
          liveUserSpeaking = false;
          liveEndSent = true;
        } else {
          copy.set(inp);
          telcState.micLevel = Math.min(1, rms * 55);
          const vadFloor = speakerActive ? 0.012 : 0.0008;
          if (rms > vadFloor) {
            liveUserSpeaking = true;
            liveLastVoiceTs = now;
            liveEndSent = false;
          } else if (liveUserSpeaking && !liveEndSent && (now - liveLastVoiceTs > 820)) {
            liveUserSpeaking = false;
            liveEndSent = true;
            try { liveWs.send(JSON.stringify({ realtimeInput: { audioStreamEnd: true } })); } catch (_) {}
          }
        }

        if (now - lastUi > 110) {
          lastUi = now;
          updateTelcMicUi();
        }

        pcmBatch.push(copy);
        batchLen += copy.length;
        if (batchLen >= Math.round(inRate * 0.08)) {
          const merged = new Float32Array(batchLen);
          let off = 0;
          for (let k = 0; k < pcmBatch.length; k++) {
            merged.set(pcmBatch[k], off);
            off += pcmBatch[k].length;
          }
          pcmBatch = [];
          batchLen = 0;
          const b64 = floatTo16BitBase64(merged, inRate);
          try {
            liveWs.send(JSON.stringify({
              realtimeInput: {
                audio: { mimeType: 'audio/pcm;rate=16000', data: b64 }
              }
            }));
          } catch (_) {}
        }
      };

      let attachedWorklet = false;
      try {
        const wUrl = createCaptureWorkletUrl();
        if (telcAudioCtx.audioWorklet && wUrl && typeof AudioWorkletNode !== 'undefined') {
          await telcAudioCtx.audioWorklet.addModule(wUrl);
          liveMicWorklet = new AudioWorkletNode(telcAudioCtx, 'edubot-capture-processor');
          liveMicWorklet.port.onmessage = (e) => handlePcmFrame(e.data);
          liveMicSrc.connect(liveMicWorklet);
          liveMicWorklet.connect(liveMicGain);
          liveMicGain.connect(telcAudioCtx.destination);
          attachedWorklet = true;
        }
      } catch (_) {}

      if (!attachedWorklet) {
        liveMicProc = telcAudioCtx.createScriptProcessor(2048, 1, 1);
        liveMicProc.onaudioprocess = (e) => handlePcmFrame(e.inputBuffer.getChannelData(0));
        liveMicSrc.connect(liveMicProc);
        liveMicProc.connect(liveMicGain);
        liveMicGain.connect(telcAudioCtx.destination);
      }
    };

    const connectLiveModel = (modelIdx) => {
      const activeModel = modelQueue[modelIdx] || 'models/gemini-3.8-live';
      let gotSetupComplete = false;
      let handedOff = false;
      const ws = new WebSocket(cfg.wsUrl);
      liveWs = ws;

      const tryFallback = () => {
        if (handedOff || gotSetupComplete || (!telcState.isLiveConnecting && !telcState.isLiveConnected)) return false;
        if (modelIdx + 1 >= modelQueue.length) return false;
        handedOff = true;
        try {
          ws.onopen = null;
          ws.onmessage = null;
          ws.onerror = null;
          ws.onclose = null;
          ws.close();
        } catch (_) {}
        connectLiveModel(modelIdx + 1);
        return true;
      };

      ws.onopen = () => {
        ws.send(JSON.stringify({
          setup: {
            model: activeModel,
            generationConfig: {
              responseModalities: ['AUDIO'],
              mediaResolution: cfg.mediaResolution || 'MEDIA_RESOLUTION_MEDIUM',
              speechConfig: {
                voiceConfig: { prebuiltVoiceConfig: { voiceName: cfg.voiceName || 'Zephyr' } }
              }
            },
            contextWindowCompression: cfg.contextWindowCompression || {
              triggerTokens: '104857',
              slidingWindow: { targetTokens: '52428' }
            },
            inputAudioTranscription: {},
            outputAudioTranscription: {},
            systemInstruction: { parts: [{ text: cfg.systemInstruction }] }
          }
        }));
      };

      ws.onmessage = async (ev) => {
        try {
          const rawText = ev.data instanceof Blob ? await ev.data.text() : String(ev.data);
          const msg = JSON.parse(rawText);

          if (msg.setupComplete) {
            gotSetupComplete = true;
            telcState.isLiveConnecting = false;
            telcState.isLiveConnected = true;
            telcState.isListening = true;
            updateLiveCallBtnUi();
            updateTelcMicUi();
            updateTelcVoiceStage();

            await attachLiveAudioCapture();

            if (telcState.history.length <= 1) telcState.history = [];
            liveCurrentAiIdx = -1;
            ws.send(JSON.stringify({
              clientContent: {
                turns: [{ role: 'user', parts: [{ text: cfg.starterPrompt || 'Hello! Let us start.' }] }],
                turnComplete: true
              }
            }));
            return;
          }

          const scEv = msg.serverContent;
          if (!scEv) return;

          if (scEv.interrupted) {
            clearLivePlaybackQueue();
            telcState.isSpeaking = false;
            liveCurrentAiIdx = -1;
            updateTelcVoiceStage();
          }

          if (scEv.inputTranscription && scEv.inputTranscription.text) {
            const piece = scEv.inputTranscription.text;
            if (liveCurrentUserIdx === -1 || !telcState.history[liveCurrentUserIdx]) {
              telcState.history.push({ role: 'user', text: piece.trim(), correction: null });
              liveCurrentUserIdx = telcState.history.length - 1;
            } else {
              telcState.history[liveCurrentUserIdx].text = (telcState.history[liveCurrentUserIdx].text + piece).replace(/\s+/g, ' ').trim();
            }
            renderTelcStudioMessages();
          }

          if (scEv.outputTranscription && scEv.outputTranscription.text) {
            const piece = scEv.outputTranscription.text;
            if (liveCurrentAiIdx === -1 || !telcState.history[liveCurrentAiIdx]) {
              telcState.history.push({ role: 'assistant', text: piece.trimStart(), uz: '' });
              liveCurrentAiIdx = telcState.history.length - 1;
            } else {
              telcState.history[liveCurrentAiIdx].text += piece;
            }
            renderTelcStudioMessages();
          }

          if (scEv.modelTurn && Array.isArray(scEv.modelTurn.parts)) {
            for (const part of scEv.modelTurn.parts) {
              if (part.inlineData && part.inlineData.data && String(part.inlineData.mimeType || '').includes('audio/pcm')) {
                playGemini24kPcmChunk(part.inlineData.data);
              }
            }
          }

          if (scEv.turnComplete) {
            if (liveCurrentUserIdx !== -1 && telcState.history[liveCurrentUserIdx]) {
              const finalizedIdx = liveCurrentUserIdx;
              const spoken = telcState.history[finalizedIdx].text;
              runSilentGrammarCheck(finalizedIdx, spoken);
            }
            liveCurrentUserIdx = -1;
            liveCurrentAiIdx = -1;
          }
        } catch (_) {}
      };

      ws.onerror = () => {
        if (tryFallback()) return;
        if (telcState.isLiveConnecting) {
          stopGeminiLiveCall(true);
          showTelcNotice("⚠️ Gemini Live ulana olmadi — oddiy «🎙️ Gapiring» tugmasidan foydalaning.", 4500);
        }
      };

      ws.onclose = (ev) => {
        if (tryFallback()) return;
        if (telcState.isLiveConnected || telcState.isLiveConnecting) {
          stopGeminiLiveCall(true);
          if (ev && ev.code && ev.code !== 1000 && ev.code !== 1005) {
            showTelcNotice(`⚠️ Jonli aloqa uzildi (${ev.code}) — «🎙️ Gapiring» tugmasidan foydalanishingiz mumkin.`, 4500);
          }
        }
      };
    };

    connectLiveModel(0);
  } catch (err) {
    stopGeminiLiveCall(true);
    showTelcNotice("⚠️ Gemini Live xatosi: " + err.message + " — pastdagi «🎙️ Gapiring» rejimidan foydalaning.", 4500);
  }
}

function toggleGeminiLiveCall() {
  unlockAudioContextsSync();
  if (telcState.isLiveConnected || telcState.isLiveConnecting) {
    stopGeminiLiveCall(true);
    return;
  }
  startGeminiLiveCall();
}

// ===== 16kHz PCM WAV + GROQ WHISPER FALLBACK ENGINE =====
function handleTelcSendClick() {
  unlockAudioContextsSync();
  const inp = document.getElementById('telcChatInput');
  const typed = inp ? inp.value.trim() : '';
  if (typed) {
    if (!telcState.isLiveConnected) stopTelcMic(true, false);
    sendTelcUserTurn(typed);
    return;
  }
  if (telcState.isListening && !telcState.isLiveConnected) {
    stopTelcMic(false, false);
    return;
  }
  const ui = voiceUi();
  showTelcNotice(isEnStudio() ? ui.placeholderEn : ui.placeholderDe);
}

async function transcribeGermanAudioBlob(blob) {
  const mime = (blob && blob.type) || 'audio/wav';
  const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const tid = ctrl ? setTimeout(() => ctrl.abort(), 20000) : null;
  try {
    // Do NOT inject scenario/example prompt text so Whisper transcribes ONLY what user actually spoke
    const res = await fetch(`/api/ai/deutsch-transcribe?lang=${encodeURIComponent(telcState.targetLang)}`, {
      method: 'POST',
      headers: { 'Content-Type': mime },
      body: blob,
      signal: ctrl ? ctrl.signal : undefined
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Ovozni tanishda xato');
    return String(data.text || '').trim();
  } finally {
    if (tid) clearTimeout(tid);
  }
}

function encodePcmToWavBlob(pcmChunks, inputSampleRate) {
  let totalLen = 0;
  for (let i = 0; i < pcmChunks.length; i++) totalLen += pcmChunks[i].length;
  const targetRate = 16000;
  const ratio = Math.max(1, (inputSampleRate || 48000) / targetRate);
  const outLen = Math.max(1, Math.floor(totalLen / ratio));
  const buf = new ArrayBuffer(44 + outLen * 2);
  const view = new DataView(buf);

  const writeStr = (off, str) => {
    for (let i = 0; i < str.length; i++) view.setUint8(off + i, str.charCodeAt(i));
  };
  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + outLen * 2, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, targetRate, true);
  view.setUint32(28, targetRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, outLen * 2, true);

  const merged = new Float32Array(totalLen);
  let pos = 0;
  let sumAll = 0;
  for (let i = 0; i < pcmChunks.length; i++) {
    const ch = pcmChunks[i];
    merged.set(ch, pos);
    pos += ch.length;
    for (let k = 0; k < ch.length; k++) sumAll += ch[k];
  }
  const dcOffset = totalLen ? (sumAll / totalLen) : 0;
  let peak = 0;
  for (let i = 0; i < totalLen; i++) {
    const centered = merged[i] - dcOffset;
    merged[i] = centered;
    const a = Math.abs(centered);
    if (a > peak) peak = a;
  }

  // Past ovozli naushnik/mikrofonlarni ham toza kuchaytirish (Soft AGC + DC fix)
  const agcGain = peak >= 0.00025 ? Math.min(55, 0.72 / peak) : 1;

  let offset = 44;
  for (let i = 0; i < outLen; i++) {
    const startIdx = Math.floor(i * ratio);
    const endIdx = Math.min(totalLen, Math.max(startIdx + 1, Math.floor((i + 1) * ratio)));
    let acc = 0;
    for (let j = startIdx; j < endIdx; j++) acc += merged[j];
    const sample = Math.max(-1, Math.min(1, (acc / (endIdx - startIdx)) * agcGain));
    view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7FFF, true);
    offset += 2;
  }
  return new Blob([buf], { type: 'audio/wav' });
}

async function startRecorderMic(silentOnFail, rawRetry = false) {
  const wasSpeaking = Boolean(telcState.isSpeaking);
  const isMobile = typeof navigator !== 'undefined' && /Android|iPhone|iPad|iPod|Mobi/i.test(navigator.userAgent || '');
  stopTelcAudio();
  stopTelcMic(true, false);
  if (wasSpeaking && isMobile) {
    await new Promise((r) => setTimeout(r, 85));
  }

  try {
    await acquireFreshMicStream(rawRetry || telcState.headphoneMode, true);
  } catch (err) {
    if (!silentOnFail) {
      showTelcNotice("⚠️ Mikrofonga ruxsat berilmadi. Brauzer manzil satridan mikrofonni yoqing yoki yozib yuboring!", 5000);
    }
    return;
  }

  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC && typeof MediaRecorder === 'undefined') {
    showTelcNotice("⚠️ Brauzer ovoz yozishni qo‘llab-quvvatlamaydi. Matn yozib yuboring.");
    return;
  }

  if (AC) {
    if (telcAudioCtx && telcAudioCtx.state !== 'closed') {
      try { await telcAudioCtx.close(); } catch (_) {}
    }
    telcAudioCtx = new AC();
    if (telcAudioCtx.state === 'suspended') {
      await telcAudioCtx.resume().catch(() => {});
    }
  }

  // Track 1: Parallel native MediaRecorder (works on Windows Bluetooth headsets even when Web Audio rate differs!)
  let mediaChunks = [];
  let mediaMime = 'audio/webm';
  let localMediaRec = null;
  let mediaStopResolve = null;
  if (typeof MediaRecorder !== 'undefined' && telcMicStream) {
    const candidates = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus'];
    const supported = candidates.find((m) => { try { return MediaRecorder.isTypeSupported(m); } catch (_) { return false; } });
    try {
      localMediaRec = supported ? new MediaRecorder(telcMicStream, { mimeType: supported }) : new MediaRecorder(telcMicStream);
      mediaMime = localMediaRec.mimeType || supported || 'audio/webm';
      localMediaRec.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) mediaChunks.push(ev.data);
      };
      localMediaRec.onstop = () => {
        if (mediaStopResolve) mediaStopResolve();
      };
      telcMediaRecorder = localMediaRec;
      localMediaRec.start(250);
    } catch (_) {
      localMediaRec = null;
      telcMediaRecorder = null;
    }
  }

  // Track 2: AnalyserNode VU/VAD + PCM Capture (Worklet -> ScriptProcessor fallback)
  let src = null;
  let analyser = null;
  let proc = null;
  let worklet = null;
  let muteGain = null;
  let tdBuf = null;
  let pcmCallbackCount = 0;
  let peakRms = 0;
  let collectedSamples = 0;
  if (telcAudioCtx && telcMicStream) {
    try {
      src = telcAudioCtx.createMediaStreamSource(telcMicStream);
      analyser = telcAudioCtx.createAnalyser();
      analyser.fftSize = 1024;
      tdBuf = new Float32Array(analyser.fftSize);
      telcAnalyser = analyser;
      src.connect(analyser);

      muteGain = telcAudioCtx.createGain();
      muteGain.gain.value = 0;

      const pushPcmFrame = (input) => {
        if (!telcState.isListening || !telcRecorder) return;
        pcmCallbackCount++;
        const copy = new Float32Array(input.length);
        let mean = 0;
        for (let i = 0; i < input.length; i++) mean += input[i];
        mean /= input.length || 1;
        let sumSq = 0;
        for (let i = 0; i < input.length; i++) {
          const v = input[i] - mean;
          copy[i] = v;
          sumSq += v * v;
        }
        telcRecordedChunks.push(copy);
        collectedSamples += copy.length;
        const pRms = Math.sqrt(sumSq / (copy.length || 1));
        if (pRms > peakRms) peakRms = pRms;
      };

      let workletAttached = false;
      try {
        const wUrl = createCaptureWorkletUrl();
        if (telcAudioCtx.audioWorklet && wUrl && typeof AudioWorkletNode !== 'undefined') {
          await telcAudioCtx.audioWorklet.addModule(wUrl);
          worklet = new AudioWorkletNode(telcAudioCtx, 'edubot-capture-processor');
          worklet.port.onmessage = (e) => pushPcmFrame(e.data);
          src.connect(worklet);
          worklet.connect(muteGain);
          muteGain.connect(telcAudioCtx.destination);
          workletAttached = true;
        }
      } catch (_) {}

      if (!workletAttached) {
        proc = telcAudioCtx.createScriptProcessor(4096, 1, 1);
        proc.onaudioprocess = (ev) => pushPcmFrame(ev.inputBuffer.getChannelData(0));
        src.connect(proc);
        proc.connect(muteGain);
        muteGain.connect(telcAudioCtx.destination);
      }
    } catch (_) {}
  }

  telcRecordedChunks = [];
  telcShouldTranscribe = true;
  telcSpeechHeard = false;
  telcSpeechStartedAt = Date.now();
  telcLastVoiceAt = Date.now();
  let speechFrames = 0;
  let noiseFloor = 0.0005;
  let noiseSamples = 0;
  let noiseSum = 0;
  let rawRetried = rawRetry;
  const maxSamples = Math.round(((telcAudioCtx && telcAudioCtx.sampleRate) || 48000) * 35);

  const stopTimerCleanup = () => {
    if (telcVadTimerId) {
      clearInterval(telcVadTimerId);
      telcVadTimerId = null;
    }
    try { if (worklet) { worklet.port.onmessage = null; worklet.disconnect(); } } catch (e) {}
    try { if (proc) { proc.onaudioprocess = null; proc.disconnect(); } } catch (e) {}
    try { if (analyser) analyser.disconnect(); } catch (e) {}
    try { if (src) src.disconnect(); } catch (e) {}
    try { if (muteGain) muteGain.disconnect(); } catch (e) {}
    telcAnalyser = null;
  };

  const finishTurnCapture = async () => {
    if (!telcRecorder || telcRecorder.state === 'inactive') return;
    telcRecorder.state = 'inactive';
    telcRecorder = null;
    stopTimerCleanup();

    // Flush native MediaRecorder cleanly before reading container Blob
    if (localMediaRec && localMediaRec.state !== 'inactive') {
      await new Promise((resolve) => {
        mediaStopResolve = resolve;
        setTimeout(resolve, 450);
        try { localMediaRec.stop(); } catch (_) { resolve(); }
      });
    }
    telcMediaRecorder = null;

    const shouldSend = telcShouldTranscribe;
    const pcmChunks = telcRecordedChunks.slice();
    const capturedPeak = peakRms;
    telcRecordedChunks = [];
    telcState.isListening = false;
    telcState.micLevel = 0;

    const nativeBlob = mediaChunks.length ? new Blob(mediaChunks, { type: mediaMime }) : null;
    mediaChunks = [];

    if (!shouldSend) {
      updateTelcMicUi();
      updateTelcVoiceStage();
      return;
    }

    const hasNativeAudio = Boolean(nativeBlob && nativeBlob.size >= 1100);
    // Skip amplifying faint static/clicks into hallucinatory WAV when VAD detected no sustained speech
    if (!telcSpeechHeard && capturedPeak < 0.0009 && !hasNativeAudio) {
      updateTelcMicUi();
      updateTelcVoiceStage();
      if (pcmCallbackCount > 2) {
        handleUnheardSpeechTurn();
      } else {
        const trackLabel = (telcMicStream && telcMicStream.getAudioTracks()[0] && telcMicStream.getAudioTracks()[0].label) || '';
        const devHint = trackLabel ? ` (${trackLabel})` : '';
        showTelcNotice(`🔇 Mikrofon${devHint} dan signal kelmayapti — yuqoridan naushnik/mikrofonni tanlang yoki matn yozing.`, 5500);
      }
      return;
    }

    // Primary: normalized 16kHz PCM WAV (proven across headphones & laptops); Fallback: MediaRecorder Blob
    let uploadBlob = null;
    const hasClearPcm = Boolean(pcmChunks.length && capturedPeak >= 0.00018);
    if (hasClearPcm) {
      uploadBlob = encodePcmToWavBlob(pcmChunks, telcAudioCtx ? telcAudioCtx.sampleRate : 48000);
    } else if (hasNativeAudio) {
      uploadBlob = nativeBlob;
    }

    if (!uploadBlob) {
      updateTelcMicUi();
      updateTelcVoiceStage();
      if (pcmCallbackCount > 2) {
        handleUnheardSpeechTurn();
      } else {
        const trackLabel = (telcMicStream && telcMicStream.getAudioTracks()[0] && telcMicStream.getAudioTracks()[0].label) || '';
        const devHint = trackLabel ? ` (${trackLabel})` : '';
        showTelcNotice(`🔇 Mikrofon${devHint} dan signal kelmayapti — yuqoridan naushnik/mikrofonni tanlang yoki matn yozing.`, 5500);
      }
      return;
    }

    telcState.isTranscribing = true;
    updateTelcMicUi();
    updateTelcVoiceStage();

    try {
      const text = await transcribeGermanAudioBlob(uploadBlob);
      telcState.isTranscribing = false;
      updateTelcMicUi();
      updateTelcVoiceStage();

      if (!text) {
        handleUnheardSpeechTurn();
        return;
      }
      await sendTelcUserTurn(text);
    } catch (err) {
      telcState.isTranscribing = false;
      updateTelcMicUi();
      updateTelcVoiceStage();
      showTelcNotice("⚠️ Ovozni o‘girishda xato: " + err.message, 4500);
    }
  };

  telcRecorder = {
    state: 'recording',
    stop: finishTurnCapture
  };

  telcState.isListening = true;
  telcState.statusNotice = '';
  updateTelcMicUi();
  updateTelcVoiceStage();

  // Independent 70ms AnalyserNode loop — drives live bars + adaptive VAD reliably across all headsets
  telcVadTimerId = setInterval(() => {
    if (!telcState.isListening || !telcRecorder) return;
    const now = Date.now();
    let rms = 0;
    if (analyser && tdBuf) {
      analyser.getFloatTimeDomainData(tdBuf);
      let mean = 0;
      for (let i = 0; i < tdBuf.length; i++) mean += tdBuf[i];
      mean /= tdBuf.length || 1;
      let sumSq = 0;
      for (let i = 0; i < tdBuf.length; i++) {
        const d = tdBuf[i] - mean;
        sumSq += d * d;
      }
      rms = Math.sqrt(sumSq / (tdBuf.length || 1));
      if (rms > peakRms) peakRms = rms;
    }

    if (now - telcSpeechStartedAt < 280 && rms > 0) {
      noiseSum += rms;
      noiseSamples++;
      noiseFloor = Math.max(0.0004, Math.min(0.008, noiseSum / noiseSamples));
    }

    const speechThreshold = Math.max(0.001, Math.min(0.015, noiseFloor * 2.1));
    telcState.micLevel = Math.min(1, rms * 55);
    if (rms > speechThreshold) {
      speechFrames++;
      if (speechFrames >= 3) telcSpeechHeard = true;
      telcLastVoiceAt = now;
    }
    updateTelcMicUi();

    // Auto-recover ONCE if Windows AEC/Headset muted incoming WebRTC stream!
    if (!rawRetried && !telcState.headphoneMode && (now - telcSpeechStartedAt > 1600) && peakRms < 0.00012 && pcmCallbackCount > 2) {
      rawRetried = true;
      stopTelcMic(true, true);
      startRecorderMic(silentOnFail, true);
      return;
    }

    if (collectedSamples >= maxSamples || (now - telcSpeechStartedAt > 30000)) {
      stopTelcMic(false, false);
      return;
    }

    if (telcSpeechHeard && (now - telcLastVoiceAt > 1600) && (now - telcSpeechStartedAt > 1100)) {
      stopTelcMic(false, false);
      return;
    }

    if (!telcSpeechHeard && (now - telcSpeechStartedAt > 9500)) {
      const mBytes = mediaChunks.reduce((acc, b) => acc + (b ? b.size : 0), 0);
      if (mBytes >= 1400 || peakRms >= 0.0003) {
        stopTelcMic(false, false);
      } else {
        stopTelcMic(true, false);
        showTelcNotice("⚠️ Ovoz eshitilmadi — «🎙️ Gapiring» bosib gapiring, yuqoridan mikrofonni tekshiring yoki matn yozing.", 4800);
      }
    }
  }, 70);
}

function toggleTelcMic(forceStart = false, silentOnFail = false) {
  unlockAudioContextsSync();
  if (telcState.isLiveConnected || telcState.isLiveConnecting) {
    stopGeminiLiveCall(true);
    return;
  }
  if (telcState.isTranscribing || telcState.isBusy) return;

  if (telcState.isListening && !forceStart) {
    const inp = document.getElementById('telcChatInput');
    const typed = inp ? inp.value.trim() : '';
    if (typed) {
      stopTelcMic(true, false);
      sendTelcUserTurn(typed);
      return;
    }
    stopTelcMic(false, false);
    return;
  }

  if (typeof navigator !== 'undefined' && navigator.mediaDevices && navigator.mediaDevices.getUserMedia && (window.AudioContext || window.webkitAudioContext || typeof MediaRecorder !== 'undefined')) {
    startRecorderMic(silentOnFail);
    return;
  }

  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    if (!silentOnFail) showTelcNotice("Bu brauzerda mikrofon qo‘llab-quvvatlanmaydi. Matn yozib yuboring.");
    return;
  }

  stopTelcAudio();
  stopTelcMic(true, false);
  const recog = new SR();
  telcSpeechRecog = recog;
  recog.lang = isEnStudio() ? 'en-US' : 'de-DE';
  recog.interimResults = true;
  let capturedTxt = '';

  recog.onstart = () => {
    telcState.isListening = true;
    telcState.micLevel = 0.4;
    updateTelcMicUi();
    updateTelcVoiceStage();
  };
  recog.onresult = (e) => {
    let all = '';
    for (let i = 0; i < e.results.length; i++) all += e.results[i][0].transcript + ' ';
    capturedTxt = all.trim();
    const inp = document.getElementById('telcChatInput');
    if (inp && capturedTxt) inp.value = capturedTxt;
  };
  recog.onerror = () => {
    telcSpeechRecog = null;
    telcState.isListening = false;
    updateTelcMicUi();
    updateTelcVoiceStage();
  };
  recog.onend = () => {
    telcSpeechRecog = null;
    telcState.isListening = false;
    updateTelcMicUi();
    updateTelcVoiceStage();
    if (capturedTxt) sendTelcUserTurn(capturedTxt);
  };
  try { recog.start(); } catch (e) {}
}

async function callDeutschSprechenApi(userMessage, action = 'reply') {
  const part = getTelcCurrentPart();
  const sc = getTelcCurrentScenario();
  const payload = {
    targetLang: telcState.targetLang,
    uiLang: studioLangCode(),
    level: telcState.level,
    mode: part ? part.id : (isEnStudio() ? 'english' : 'telc'),
    partName: part ? part.officialName : (isEnStudio() ? 'English Speaking' : 'telc Sprechen'),
    scenario: sc || {},
    voiceName: telcState.voice,
    history: telcState.history.map((m) => ({ role: m.role, text: m.text })),
    userMessage,
    action
  };
  const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const tid = ctrl ? setTimeout(() => ctrl.abort(), 22000) : null;
  try {
    const res = await fetch('/api/ai/deutsch-sprechen', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: ctrl ? ctrl.signal : undefined
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Server xatosi');
    return data;
  } finally {
    if (tid) clearTimeout(tid);
  }
}

async function sendTelcUserTurn(overrideText = null) {
  const inp = document.getElementById('telcChatInput');
  const txt = String(overrideText != null ? overrideText : (inp ? inp.value : '')).trim();
  if (!txt) {
    if (telcState.isListening && !telcState.isLiveConnected) stopTelcMic(false, false);
    return;
  }
  if (inp) inp.value = '';

  // If Gemini Live call is open, send text directly over WebSocket!
  if (telcState.isLiveConnected && liveWs && liveWs.readyState === WebSocket.OPEN) {
    const msgIdx = telcState.history.length;
    telcState.history.push({ role: 'user', text: txt, correction: null });
    liveCurrentUserIdx = -1;
    liveCurrentAiIdx = -1;
    renderTelcStudioMessages();
    runSilentGrammarCheck(msgIdx, txt);
    liveWs.send(JSON.stringify({
      clientContent: {
        turns: [{ role: 'user', parts: [{ text: txt }] }],
        turnComplete: true
      }
    }));
    return;
  }

  if (telcState.isBusy) return;
  stopTelcAudio();
  stopTelcMic(true, false);

  const prevAiMsg = [...telcState.history].reverse().find((m) => m.role === 'assistant' && m.text) || null;
  const prevQuestion = (prevAiMsg && prevAiMsg.text) || '';
  const spokenWords = txt.split(/\s+/).filter((w) => /[a-zA-ZäöüßÄÖÜ0-9]/.test(w));
  const isShortA1 = telcState.level === 'A1' && spokenWords.length > 0 && spokenWords.length < 3;

  const userMsgObj = { role: 'user', text: txt, correction: null };
  telcState.history.push(userMsgObj);
  telcState.isBusy = true;
  renderTelcStudioMessages();
  updateTelcVoiceStage();

  try {
    const res = await callDeutschSprechenApi(txt, 'reply');
    if (res.spellingFixedOnly && res.normalizedUserText && !(res.correction && res.correction.hasError) && !isShortA1) {
      const sug = String(res.normalizedUserText || '').trim();
      if (sug && sug !== String(userMsgObj.text || '').trim()) {
        userMsgObj.spellingSuggestion = sug;
      }
    }
    userMsgObj.correction = res.correction || null;

    const srvCoach = res.pronunciationCoach && typeof res.pronunciationCoach === 'object' ? res.pronunciationCoach : {};
    const tooShortA1 = Boolean(isShortA1 || srvCoach.tooShortA1);
    const wordCountOf = (s) => String(s || '').trim().split(/\s+/).filter((w) => /[a-zA-ZäöüßÄÖÜ0-9]/.test(w)).length;
    let coachPhrase = srvCoach.expectedPhrase || (res.correction && res.correction.correctedDe) || '';
    if (tooShortA1 && wordCountOf(coachPhrase) < 3) {
      const hint3 = Array.isArray(res.suggestedReplies)
        ? res.suggestedReplies.map((h) => h && h.de).find((d) => wordCountOf(d) >= 3)
        : '';
      coachPhrase = hint3 || (isEnStudio() ? 'My name is Mamur.' : 'Ich lerne gern Deutsch.');
    }

    const pCoach = (tooShortA1 || (srvCoach.needsRetry && coachPhrase))
      ? {
          needsRetry: true,
          tooShortA1,
          questionRepeat: srvCoach.questionRepeat || prevQuestion || res.replyDe,
          expectedPhrase: coachPhrase,
          coachIntroUz: tooShortA1
            ? "Kamida 3 ta so‘z bilan gapirishingiz kerak!"
            : (srvCoach.coachIntroUz || "Siz so‘zni yaxshilab aytmadingiz!"),
          coachOutroUz: tooShortA1
            ? "Savolga kamida 3 ta so‘z bilan qaytadan javob bering!"
            : (srvCoach.coachOutroUz || "Endi qaytadan aniqroq ayting!"),
          issueUz: tooShortA1
            ? "A1 darajada kamida 3 ta so‘zdan iborat to‘liq gap ayting."
            : (srvCoach.issueUz || '')
        }
      : null;

    if (pCoach) {
      userMsgObj.pronunciationCoach = pCoach;
    }

    const isRepeatedQ = Boolean(pCoach && pCoach.tooShortA1 && prevQuestion);
    const aiReplyText = isRepeatedQ ? (pCoach.questionRepeat || prevQuestion) : res.replyDe;

    telcState.history.push({
      role: 'assistant',
      text: aiReplyText,
      uz: (isRepeatedQ && prevAiMsg && prevAiMsg.uz)
        ? prevAiMsg.uz
        : (res.replyUz || (pCoach ? `${pCoach.coachIntroUz} ${pCoach.coachOutroUz || ''}`.trim() : ''))
    });
    if (Array.isArray(res.suggestedReplies) && res.suggestedReplies.length) {
      telcState.hints = res.suggestedReplies;
      renderTelcHints();
    }

    const prevTurns = Number(localStorage.getItem('edubot_speaking_turns') || 0);
    localStorage.setItem('edubot_speaking_turns', String(prevTurns + 1));

    telcState.isBusy = false;
    renderTelcStudioMessages();
    updateTelcVoiceStage();

    const onCoachOrAiDone = () => {
      if ((telcState.autoCall || pCoach) && !telcState.finalReport) {
        setTimeout(() => toggleTelcMic(true, true), 280);
      }
    };
    if (pCoach) {
      speakTelcRetryCoach(pCoach, { onEnd: onCoachOrAiDone });
    } else {
      speakTelcAudio(res.replyDe, { onEnd: onCoachOrAiDone });
    }
  } catch (err) {
    telcState.isBusy = false;
    const fallbackDe = isEnStudio()
      ? 'Sorry, could you say that again please?'
      : 'Entschuldigung, könnten Sie das bitte noch einmal sagen?';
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
  const ui = voiceUi();
  const userTurns = telcState.history.filter((m) => m.role === 'user');
  if (!userTurns.length) {
    showTelcNotice(isEnStudio() ? ui.needTurnsEn : ui.needTurnsDe);
    return;
  }

  stopGeminiLiveCall(true);
  stopTelcAudio();
  stopTelcMic(true, true);
  telcState.autoCall = false;
  telcState.isBusy = true;
  updateTelcVoiceStage();

  try {
    const res = await callDeutschSprechenApi('__EVALUATE__', 'evaluate');
    if (res.telcScore) telcState.finalReport = res.telcScore;
    const byeDefault = isEnStudio()
      ? 'Thank you! That was a great conversation.'
      : 'Vielen Dank! Das Gespräch ist beendet.';
    telcState.history.push({
      role: 'assistant',
      text: res.replyDe || byeDefault,
      uz: res.replyUz || ''
    });
    telcState.isBusy = false;
    renderTelcStudioMessages();
    updateTelcVoiceStage();
    speakTelcAudio(res.replyDe || byeDefault);
    if (typeof recordServerXP === 'function') {
      recordServerXP(40, 'speaking', `${isEnStudio() ? 'English' : 'telc'} ${telcState.level} Speaking`);
    }
    if (typeof playSuccessSound === 'function') playSuccessSound();
  } catch (err) {
    telcState.isBusy = false;
    updateTelcVoiceStage();
    showTelcNotice("⚠️ Baholashda xatolik: " + err.message);
  }
}
