// ============================================================================
// EDUBOT AI — PRO OVZLI SUHBAT (VOICE-TO-VOICE)
// Ovoz -> Matn (Whisper) -> AI (Groq) -> Matn -> Ovoz (TTS)
// ============================================================================

(function () {
  'use strict';

  const state = {
    isRecording: false,
    isPlaying: false,
    isBusy: false,
    lang: 'uz', // 'uz' | 'de'
    mediaRecorder: null,
    audioChunks: [],
    stream: null,
    messages: [],
    containerId: 'eduVoiceChat',
    baseUrl: ''
  };

  const CSS = `
    .edu-voice-chat {
      font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      max-width: 520px;
      margin: 24px auto;
      background: #0f172a;
      border-radius: 16px;
      padding: 20px;
      color: #f8fafc;
      box-shadow: 0 20px 50px rgba(0,0,0,0.45);
      border: 1px solid #1e293b;
    }
    .edu-voice-chat h2 {
      margin: 0 0 14px 0;
      font-size: 1.15rem;
      color: #38bdf8;
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .edu-voice-chat .chat-log {
      height: 320px;
      overflow-y: auto;
      border: 1px solid #334155;
      border-radius: 10px;
      padding: 12px;
      background: #020617;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .edu-voice-chat .msg {
      padding: 10px 14px;
      border-radius: 12px;
      font-size: 0.95rem;
      line-height: 1.5;
      max-width: 85%;
      word-wrap: break-word;
      animation: fadeIn 0.3s ease;
    }
    .edu-voice-chat .msg.user {
      align-self: flex-end;
      background: #2563eb;
      color: #fff;
      border-bottom-right-radius: 2px;
    }
    .edu-voice-chat .msg.ai {
      align-self: flex-start;
      background: #1e293b;
      color: #cbd5e1;
      border-bottom-left-radius: 2px;
      border-left: 3px solid #22d3ee;
    }
    .edu-voice-chat .msg.ai .ai-text {
      font-weight: 600;
      color: #38bdf8;
      margin-bottom: 4px;
    }
    .edu-voice-chat .meta {
      font-size: 0.72rem;
      opacity: 0.65;
      margin-top: 4px;
      text-align: right;
    }
    .edu-voice-chat .msg.user .meta {
      text-align: right;
    }
    .edu-voice-chat .msg.ai .meta {
      text-align: left;
    }
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(6px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .edu-voice-chat .controls {
      display: flex;
      gap: 10px;
      align-items: center;
      margin-bottom: 10px;
    }
    .edu-voice-chat .btn-lang {
      height: 52px;
      width: 52px;
      border-radius: 26px;
      border: none;
      background: #334155;
      color: #fff;
      font-weight: 800;
      font-size: 1rem;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s;
    }
    .edu-voice-chat .btn-lang.active {
      background: #2563eb;
    }
    .edu-voice-chat .btn-record {
      flex: 1;
      height: 52px;
      border-radius: 26px;
      border: none;
      background: #ef4444;
      color: #fff;
      font-weight: 800;
      font-size: 1rem;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      box-shadow: 0 0 0 0 rgba(239,68,68,0.6);
      transition: all 0.2s;
    }
    .edu-voice-chat .btn-record.recording {
      background: #dc2626;
      animation: pulse 1.5s infinite;
      box-shadow: 0 0 0 12px rgba(239,68,68,0.25);
    }
    @keyframes pulse {
      0% { transform: scale(1); }
      50% { transform: scale(1.04); }
      100% { transform: scale(1); }
    }
    .edu-voice-chat .btn-record:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    .edu-voice-chat .btn-play {
      height: 52px;
      width: 52px;
      border-radius: 50%;
      border: none;
      background: #10b981;
      color: #fff;
      font-size: 1.25rem;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s;
    }
    .edu-voice-chat .btn-play:disabled { opacity: 0.5; cursor: not-allowed; }
    .edu-voice-chat .btn-play.playing { background: #059669; }
    .edu-voice-chat .status {
      font-size: 0.82rem;
      text-align: center;
      margin-bottom: 8px;
      height: 20px;
      color: #94a3b8;
    }
    .edu-voice-chat .status.recording { color: #f87171; font-weight: 700; }
    .edu-voice-chat .status.playing { color: #34d399; font-weight: 700; }
    .edu-voice-chat .empty {
      text-align: center;
      color: #64748b;
      font-size: 0.9rem;
      margin-top: 60px;
    }
    .edu-voice-chat .mic-level {
      height: 6px;
      background: #334155;
      border-radius: 3px;
      margin-top: 8px;
      overflow: hidden;
      display: block;
    }
    .edu-voice-chat .mic-level .fill {
      height: 100%;
      background: #22d3ee;
      width: 0%;
      transition: width 0.05s;
    }
  `;

  const styleEl = document.createElement('style');
  styleEl.textContent = CSS;
  document.head.appendChild(styleEl);

  function htmlEscape(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmtTime() {
    const d = new Date();
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  function render() {
    const container = document.getElementById(state.containerId);
    if (!container) return;

    const log = container.querySelector('.edu-chat-log');
    if (log) {
      log.innerHTML = state.messages.length
        ? state.messages.map(m => {
            const isDe = m.lang === 'de';
            const userLabel = isDe ? 'Siz (nemcha)' : 'Siz (ovoz)';
            const aiLabel = isDe ? 'AI (nemcha javob)' : 'AI (ovozli javob)';
            return `
          <div class="msg ${m.role}">
            ${m.role === 'user' && isDe ? `<div style="font-size:0.72rem;color:#94a3b8;margin-bottom:2px;">Siz aydingan gap (nemcha):</div>` : ''}
            ${m.role === 'ai' ? `<div class="ai-text">🤖 ${isDe ? 'Lehrer:' : 'AI:'}</div>` : ''}
            <div>${htmlEscape(m.text)}</div>
            ${isDe && m.hasCorrection && m.correctedDe ? `<div style="font-size:0.72rem;color:#22d3ee;margin-top:2px;">✏️ To‘g‘ri shakl: ${htmlEscape(m.correctedDe)}</div>` : ''}
            ${m.correctionNote ? `<div style="font-size:0.72rem;color:#fbbf24;margin-top:2px;">✨${htmlEscape(m.correctionNote)}</div>` : ''}
            ${m.audio ? `<audio controls class="msg-audio" src="data:${m.audioMime || 'audio/mpeg'};base64,${m.audio}" style="margin-top:6px;width:100%;"></audio>` : ''}
            <div class="meta">${m.role === 'user' ? userLabel : aiLabel} • ${fmtTime()}</div>
          </div>
        `;
          }).join('')
        : `<div class="empty">Suhbat boshlandi. <b>🎤 Gapirish</b> tugmasini bosing va ovoz bilan yozing.</div>`;
      log.scrollTop = log.scrollHeight;
    }

    const btn = container.querySelector('.btn-record');
    const status = container.querySelector('.status');
    const langBtn = container.querySelector('.btn-lang');
    if (btn) {
      btn.classList.toggle('recording', state.isRecording);
      btn.disabled = state.isBusy;
      btn.innerHTML = state.isRecording
        ? '⏹️ To‘xtatib yuborish'
        : state.isBusy ? '⏳ Qayta ishlash...' : '🎤 Gapirish';
    }
    if (langBtn) {
      langBtn.classList.toggle('active', state.lang === 'de');
      langBtn.innerHTML = state.lang === 'de' ? '🇩🇪 Nemcha' : '🇺🇿 O‘zbekcha';
    }
    if (status) {
      if (state.isRecording) status.textContent = state.lang === 'de' ? '🔴 Eshtirilyapti... gapiring' : '🔴 Eshtirib olinmoqda... gapiring';
      else if (state.isPlaying) status.textContent = '🔊 AI javobi eshitilmoqda...';
      else if (state.isBusy) status.textContent = '⏳ AI javobini tayyorlayapti...';
      else status.textContent = '🎧 Suhbatga tayyor';
      status.className = 'status ' + (state.isRecording ? 'recording' : state.isPlaying ? 'playing' : '');
    }
  }

  async function startRecording() {
    if (state.isRecording || state.isBusy) return;
    try {
      state.stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }
      });
    } catch (err) {
      alert('Mikrofon ruxsati berilmadi. Brauzer manzil satrida mikrofonni yoqing!');
      return;
    }

    const AudioContext = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioContext();
    const source = ctx.createMediaStreamSource(state.stream);
    const processor = ctx.createScriptProcessor(4096, 1, 1);
    let peak = 0;

    state.audioChunks = [];
    state.isRecording = true;
    state.isBusy = false;
    render();

    const MediaRecorder = window.MediaRecorder;
    state.mediaRecorder = new MediaRecorder(state.stream, { mimeType: 'audio/webm' });
    state.mediaRecorder.ondataavailable = (e) => { if (e.data.size) state.audioChunks.push(e.data); };
    state.mediaRecorder.onstop = async () => {
      state.isRecording = false;
      state.isBusy = true;
      render();
      try {
        await sendVoice(new Blob(state.audioChunks, { type: 'audio/webm' }));
      } finally {
        state.isBusy = false;
        render();
      }
    };
    state.mediaRecorder.start(500);

    processor.onaudioprocess = (e) => {
      if (!state.isRecording) return;
      const input = e.inputBuffer.getChannelData(0);
      let sum = 0;
      for (let i = 0; i < input.length; i++) sum += input[i] * input[i];
      const rms = Math.sqrt(sum / input.length);
      peak = Math.max(peak, rms);
      const fill = document.querySelector('.edu-voice-chat .mic-level .fill');
      if (fill) fill.style.width = Math.min(100, peak * 200) + '%';
    };
    source.connect(processor);
    processor.connect(ctx.destination);

    setTimeout(() => {
      if (state.isRecording) stopRecording();
    }, 60000);
  }

  function stopRecording() {
    if (!state.isRecording) return;
    if (state.mediaRecorder && state.mediaRecorder.state !== 'inactive') {
      state.mediaRecorder.stop();
    }
    if (state.stream) {
      state.stream.getTracks().forEach(t => t.stop());
      state.stream = null;
    }
    state.isRecording = false;
    const fill = document.querySelector('.edu-voice-chat .mic-level .fill');
    if (fill) fill.style.width = '0%';
    render();
  }

  async function sendVoice(blob) {
    const isDe = state.lang === 'de';
    const endpoint = isDe ? '/api/ai/deutsch-voice-chat' : '/api/ai/voice-chat';
    try {
      const res = await fetch(`${state.baseUrl}${endpoint}`, {
        method: 'POST',
        body: blob
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || 'Server xatosi');
      }
      const data = await res.json();

      if (data.userText || data.userTextDe) {
        state.messages.push({
          role: 'user',
          text: isDe ? data.userTextDe : data.userText,
          lang: state.lang,
          time: fmtTime()
        });
      }
      if (data.aiText || data.aiTextDe) {
        state.messages.push({
          role: 'ai',
          text: isDe ? data.aiTextDe : data.aiText,
          lang: state.lang,
          correctedDe: isDe ? (data.correctedDe || null) : null,
          hasCorrection: isDe ? (data.hasCorrection || false) : null,
          correctionNote: data.correctionNote || null,
          audio: data.audio || null,
          audioMime: data.audioMime || 'audio/mpeg',
          time: fmtTime()
        });
      }
      render();

      if (data.audio) {
        playBase64Audio(data.audio, data.audioMime || 'audio/mpeg');
      }
    } catch (err) {
      state.messages.push({
        role: 'ai',
        text: isDe ? 'Xato yuz berdi: ' + err.message : 'Xato yuz berdi: ' + err.message,
        lang: state.lang,
        time: fmtTime()
      });
      render();
    }
  }

  function playBase64Audio(base64, mime) {
    try {
      const audio = new Audio(`data:${mime};base64,${base64}`);
      state.isPlaying = true;
      render();
      audio.onended = () => { state.isPlaying = false; render(); };
      audio.onerror = () => { state.isPlaying = false; render(); };
      audio.play().catch(() => { state.isPlaying = false; render(); });
    } catch (e) {
      state.isPlaying = false;
      render();
    }
  }

  function playLastAI() {
    const last = [...state.messages].reverse().find(m => m.role === 'ai' && m.audio);
    if (last) playBase64Audio(last.audio, last.audioMime || 'audio/mpeg');
  }

  function toggleLang() {
    state.lang = state.lang === 'uz' ? 'de' : 'uz';
    state.messages = [];
    render();
  }

  function mount(containerId, baseUrl = '') {
    state.containerId = containerId || 'eduVoiceChat';
    state.baseUrl = baseUrl || '';

    let container = document.getElementById(state.containerId);
    if (!container) {
      container = document.createElement('div');
      container.id = state.containerId;
      document.body.appendChild(container);
    }

    container.className = 'edu-voice-chat';
    container.innerHTML = `
      <h2>🎙️ EduBot AI Ovozli Suhbat</h2>
      <div class="status">🎧 Suhbatga tayyor</div>
      <div class="chat-log" id="eduVoiceLog"></div>
      <div class="controls">
        <button class="btn-lang" onclick="eduVoiceChat.toggleLang()">🇺🇿 O‘zbekcha</button>
        <button class="btn-record" onclick="eduVoiceChat.toggleRecord()">🎤 Gapirish</button>
        <button class="btn-play" onclick="eduVoiceChat.playLast()">🔊 Oxirgi javobni eshitish</button>
      </div>
      <div class="mic-level"><div class="fill"></div></div>
    `;

    window.eduVoiceChat = {
      toggleRecord: () => state.isRecording ? stopRecording() : startRecording(),
      playLast: playLastAI,
      toggleLang: toggleLang,
      render,
      mount,
      startRecording,
      stopRecording,
      sendVoice
    };

    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      const el = document.getElementById('eduVoiceChat');
      if (el) mount('eduVoiceChat');
    });
  } else {
    const el = document.getElementById('eduVoiceChat');
    if (el) mount('eduVoiceChat');
  }

  window.eduVoiceChat = window.eduVoiceChat || {};
  window.eduVoiceChat.mount = mount;
  window.eduVoiceChat.startRecording = startRecording;
  window.eduVoiceChat.stopRecording = stopRecording;
  window.eduVoiceChat.sendVoice = sendVoice;
  window.eduVoiceChat.render = render;

})();
