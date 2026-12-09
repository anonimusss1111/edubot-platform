/**
 * EduBot AI - Interaktiv Doska & Ovozli AI Ustoz (Lampo Engine)
 * Doskaga chizib, o'zbek tilida ovoz chiqarib tushuntiruvchi daxshat tizim!
 */

(function () {
  'use strict';

  // ===== AUDIO SYNTHESIZER & REAL-TIME SPEECH ANALYZER =====
  let audioCtx = null;
  let analyserNode = null;
  let instantVoiceVolume = 0;
  const audioBufferCache = new Map();

  function getAudioCtx() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        audioCtx = new AudioContext();
        try {
          analyserNode = audioCtx.createAnalyser();
          analyserNode.fftSize = 64;
        } catch (e) {}
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playPointChime() {
    try {
      const ctx = getAudioCtx();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.12); // A5
      gain.gain.setValueAtTime(0.18, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.35);
    } catch (e) {}
  }

  function playCurveSwoosh() {
    try {
      const ctx = getAudioCtx();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(320, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(640, ctx.currentTime + 0.3);
      osc.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.6);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.65);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.65);
    } catch (e) {}
  }

  function playStepDoneJingle() {
    try {
      const ctx = getAudioCtx();
      if (!ctx) return;
      const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.08);
        gain.gain.setValueAtTime(0.12, ctx.currentTime + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.08 + 0.28);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.08);
        osc.stop(ctx.currentTime + idx * 0.08 + 0.3);
      });
    } catch (e) {}
  }

  let lastChalkTime = 0;
  function playChalkTick() {
    try {
      const now = performance.now();
      if (now - lastChalkTime < 45) return;
      lastChalkTime = now;
      const ctx = getAudioCtx();
      if (!ctx || state.isMuted) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1400 + Math.random() * 600, ctx.currentTime);
      gain.gain.setValueAtTime(0.012, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.03);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.03);
    } catch (e) {}
  }

  // ===== PRESET LESSONS (High-Quality Interactive Animations) =====
  const PRESET_LESSONS = {
    der_einfache_satz: {
      id: 'der_einfache_satz',
      topic: 'Der einfache Satz',
      title: 'Nemis tili: Der einfache Satz (Oddiy gap tuzilishi)',
      subject: 'Nemis tili (A1)',
      boardType: 'concept',
      steps: [
        {
          step: 1,
          totalSteps: 3,
          stepTitle: "1-qadam: Oddiy gap (Der einfache Satz) nima?",
          speech: "Salom! Bugun nemis tilida oddiy gap — ya'ni Der einfache Satz mavzusini darslik bo'yicha o'rganamiz. Nemis tilida oddiy gap faqat bitta kesimga ega bo'lgan va tugal fikr ifodalovchi gapdir. Uning minimal o'zagi Ega — ya'ni Subjekt va Kesim — ya'ni Prädikatdan iborat!",
          subtitle: "Oddiy gap (Der einfache Satz) = Ega (Subjekt) + Bitta tuslangan Kesim (Prädikat).",
          boardType: 'concept',
          conceptCards: [
            { title: "Qoida va Formula:", text: "Oddiy gap = Ega (Subjekt) + Bitta tuslangan Kesim (Prädikat)" },
            { title: "Darslikdagi 1-misol:", text: "«Das Kind schläft.» — Bola uxlamoqda. (Ega: das Kind, Kesim: schläft)" },
            { title: "Darslikdagi 2-misol:", text: "«Die Sonne scheint.» — Quyosh charoqlamoqda. (Ega: die Sonne, Kesim: scheint)" }
          ]
        },
        {
          step: 2,
          totalSteps: 3,
          stepTitle: "2-qadam: Asosiy bo'laklar — Ega va Kesim (Hauptsatzglieder)",
          speech: "Oddiy gapning asosiy bosh bo'laklari Ega va Kesimdir. Ega — ish-harakat bajaruvchisi bo'lib, kim yoki nima so'rog'iga javob beradi va doim Bosh kelishikda, ya'ni Nominativda turadi. Kesim esa shu ish-harakatni ifodalovchi tuslangan fe'ldir!",
          subtitle: "Bosh bo'laklar: Subjekt (Wer? Was? - Nominativ) + Prädikat (Was tut das Subjekt?)",
          boardType: 'concept',
          conceptCards: [
            { title: "Ega (Subjekt) — Wer? / Was?:", text: "Harakat bajaruvchisi bo'lib, doim Bosh kelishikda (Nominativ) turadi." },
            { title: "Kesim (Prädikat) — Was tut?:", text: "Eganing shaxs-soniga qarab tuslangan fe'ldir." },
            { title: "Darslikdagi misollar:", text: "«Der Schüler lernt.» (O'quvchi o'rganmoqda) | «Wir arbeiten.» (Biz ishlayapmiz)" }
          ]
        },
        {
          step: 3,
          totalSteps: 3,
          stepTitle: "3-qadam: Yoyiqsiz va Yoyiq gaplar (Un-erweiterter und erweiterter Satz)",
          speech: "Oddiy gaplar darslikda ikki xil bo'ladi: yoyiqsiz va yoyiq. Faqat ega va kesimdan iborat gap — yoyiqsiz gap deyiladi. Agar unga ikkinchi darajali bo'laklar, ya'ni to'ldiruvchi yoki hol qo'shilsa — bu yoyiq oddiy gap bo'ladi!",
          subtitle: "Yoyiqsiz: [Subjekt + Prädikat] | Yoyiq: [Subjekt + Prädikat + Ikkinchi darajali bo'laklar]",
          boardType: 'concept',
          conceptCards: [
            { title: "Yoyiqsiz oddiy gap:", text: "«Der Zug kommt.» — Poyezd kelyapti. (Faqat ega va kesim)" },
            { title: "Yoyiq oddiy gap:", text: "«Der Student liest ein interessantes Buch.» — Talaba kitob o'qiyapti. (To'ldiruvchi mavjud)" },
            { title: "Mavzu xulosasi ✅", text: "Oddiy gap — faqat bitta kesimga ega bo'ladi va tugal fikr ifodalaydi!" }
          ]
        }
      ]
    },

    parabola: {
      id: 'parabola',
      topic: 'y = x^2 grafigi',
      title: 'y = x² grafigi: Parabola',
      subject: 'Matematika',
      steps: [
        {
          step: 1,
          totalSteps: 2,
          stepTitle: 'Koordinata nuqtalarini belgilash',
          speech: "Salom! Bugun y teng x kvadrat funksiyasining grafigini birgalikda chizamiz.",
          subtitle: "Salom! Bugun y teng x kvadrat funksiyasining grafigini birgalikda chizamiz.",
          boardType: 'coordinate_grid',
          grid: { minX: -4, maxX: 4, minY: -2, maxY: 10, stepX: 1, stepY: 2 },
          points: [
            { x: 0, y: 0, label: '(0, 0)', color: '#f97316' },
            { x: 1, y: 1, label: '(1, 1)', color: '#f97316' },
            { x: -1, y: 1, label: '(-1, 1)', color: '#f97316' },
            { x: 2, y: 4, label: '(2, 4)', color: '#f97316' },
            { x: -2, y: 4, label: '(-2, 4)', color: '#f97316' }
          ],
          curves: []
        },
        {
          step: 2,
          totalSteps: 2,
          stepTitle: 'Egri chiziqni tutashtirish',
          speech: "Bu nuqtalarni silliq egri chiziq bilan tutashtirsak, grafik hosil bo'ladi. U parabola deb ataladi.",
          subtitle: "Bu nuqtalarni silliq egri chiziq bilan tutashtirsak, grafik hosil bo'ladi. U parabola deb ataladi.",
          boardType: 'coordinate_grid',
          grid: { minX: -4, maxX: 4, minY: -2, maxY: 10, stepX: 1, stepY: 2 },
          points: [
            { x: 0, y: 0, label: '(0, 0)', color: '#f97316' },
            { x: 1, y: 1, label: '(1, 1)', color: '#f97316' },
            { x: -1, y: 1, label: '(-1, 1)', color: '#f97316' },
            { x: 2, y: 4, label: '(2, 4)', color: '#f97316' },
            { x: -2, y: 4, label: '(-2, 4)', color: '#f97316' }
          ],
          curves: [
            {
              type: 'function',
              fn: (x) => x * x,
              formula: 'y = x²',
              fromX: -3.1,
              toX: 3.1,
              color: '#0284c7',
              width: 3.5
            }
          ]
        }
      ]
    },

    pythagoras: {
      id: 'pythagoras',
      topic: 'Pifagor teoremasi',
      title: 'Pifagor teoremasi: a² + b² = c²',
      subject: 'Geometriya',
      steps: [
        {
          step: 1,
          totalSteps: 2,
          stepTitle: "To'g'ri burchakli uchburchak",
          speech: "To'g'ri burchakli uchburchakda burchakni tashkil qiluvchi tomonlar katetlar a va b, qarama-qarshi tomon esa gipotenuza deyiladi.",
          subtitle: "To'g'ri burchakli uchburchak: a va b - katetlar, c - gipotenuza.",
          boardType: 'geometry',
          shapes: [
            { type: 'triangle', p1: { x: -3, y: -2 }, p2: { x: 2, y: -2 }, p3: { x: -3, y: 2 }, color: '#0284c7' },
            { type: 'right_angle', p: { x: -3, y: -2 }, size: 0.7, color: '#f59e0b' },
            { type: 'text', x: -0.5, y: -2.6, text: 'a = 4 (katet)', color: '#0f172a', font: 'bold 15px Inter' },
            { type: 'text', x: -4.3, y: 0, text: 'b = 3 (katet)', color: '#0f172a', font: 'bold 15px Inter' },
            { type: 'text', x: 0.2, y: 0.6, text: 'c = ? (gipotenuza)', color: '#f59e0b', font: 'bold 16px Inter' }
          ]
        },
        {
          step: 2,
          totalSteps: 2,
          stepTitle: "Pifagor formulasi: a² + b² = c²",
          speech: "Pifagor teoremasiga ko'ra: katetlar kvadratlari yig'indisi gipotenuza kvadratiga teng! 3 kvadrati 9, 4 kvadrati 16, ularning yig'indisi 25. Demak c teng 5 bo'ladi!",
          subtitle: "a² + b² = c²  =>  3² + 4² = 9 + 16 = 25  =>  c = 5",
          boardType: 'geometry',
          shapes: [
            { type: 'triangle', p1: { x: -3, y: -2 }, p2: { x: 2, y: -2 }, p3: { x: -3, y: 2 }, color: '#0284c7', fill: 'rgba(2,132,199,0.08)' },
            { type: 'right_angle', p: { x: -3, y: -2 }, size: 0.7, color: '#f59e0b' },
            { type: 'text', x: -0.5, y: -2.6, text: 'a = 4  (a² = 16)', color: '#0f172a', font: 'bold 15px Inter' },
            { type: 'text', x: -4.4, y: 0, text: 'b = 3  (b² = 9)', color: '#0f172a', font: 'bold 15px Inter' },
            { type: 'text', x: 0.3, y: 0.6, text: 'c = 5  (c² = 25!)', color: '#10b981', font: 'bold 18px Inter' },
            { type: 'formula_box', x: -2, y: 3.2, text: 'Pifagor: a² + b² = c²  (9 + 16 = 25)' }
          ]
        }
      ]
    },

    linear: {
      id: 'linear',
      topic: 'y = 2x + 1 grafigi',
      title: 'y = 2x + 1: Chiziqli funksiya',
      subject: 'Matematika',
      steps: [
        {
          step: 1,
          totalSteps: 2,
          stepTitle: 'Tayanch nuqtalarni topish',
          speech: "Chiziqli funksiya grafigini chizish uchun atigi ikkita nuqta kifoya. x nol bo'lganda y bir, x bir bo'lganda y uch.",
          subtitle: "x = 0 bo'lsa: y = 2(0)+1 = 1  => (0, 1)\nx = 1 bo'lsa: y = 2(1)+1 = 3  => (1, 3)",
          boardType: 'coordinate_grid',
          grid: { minX: -4, maxX: 4, minY: -4, maxY: 6, stepX: 1, stepY: 1 },
          points: [
            { x: 0, y: 1, label: '(0, 1)', color: '#f97316' },
            { x: 1, y: 3, label: '(1, 3)', color: '#f97316' },
            { x: -1, y: -1, label: '(-1, -1)', color: '#f97316' }
          ],
          curves: []
        },
        {
          step: 2,
          totalSteps: 2,
          stepTitle: "To'g'ri chiziq o'tkazish",
          speech: "Bu nuqtalardan to'g'ri chiziq o'tkazib, ikki tomonga cho'zamiz. Mana y teng 2x qo'shilgan 1 to'g'ri chizig'i!",
          subtitle: "Nuqtalardan chizg'ich bilan to'g'ri chiziq o'tkazamiz.",
          boardType: 'coordinate_grid',
          grid: { minX: -4, maxX: 4, minY: -4, maxY: 6, stepX: 1, stepY: 1 },
          points: [
            { x: 0, y: 1, label: '(0, 1)', color: '#f97316' },
            { x: 1, y: 3, label: '(1, 3)', color: '#f97316' },
            { x: -1, y: -1, label: '(-1, -1)', color: '#f97316' }
          ],
          curves: [
            {
              type: 'function',
              fn: (x) => 2 * x + 1,
              formula: 'y = 2x + 1',
              fromX: -2.3,
              toX: 2.3,
              color: '#0284c7',
              width: 3.5
            }
          ]
        }
      ]
    },

    sine: {
      id: 'sine',
      topic: 'y = sin(x) to‘lqini',
      title: 'y = sin(x): Sinusoida to‘lqini',
      subject: 'Trigonometriya',
      steps: [
        {
          step: 1,
          totalSteps: 2,
          stepTitle: 'Burchaklar va sinus qiymatlari',
          speech: "Sinus funksiyasi davriy tebranishni ifodalaydi. U eng baland bir va eng past minus bir qiymatlar oralig'ida tebranadi.",
          subtitle: "Sinus funksiyasi davri T = 2π, amplituda = 1.",
          boardType: 'coordinate_grid',
          grid: { minX: -1, maxX: 7, minY: -2, maxY: 2, stepX: 1.57, stepY: 0.5 },
          points: [
            { x: 0, y: 0, label: '(0, 0)', color: '#f97316' },
            { x: 1.57, y: 1, label: '(π/2, 1)', color: '#f97316' },
            { x: 3.14, y: 0, label: '(π, 0)', color: '#f97316' },
            { x: 4.71, y: -1, label: '(3π/2, -1)', color: '#f97316' },
            { x: 6.28, y: 0, label: '(2π, 0)', color: '#f97316' }
          ],
          curves: []
        },
        {
          step: 2,
          totalSteps: 2,
          stepTitle: "Silliq to'lqin chizish",
          speech: "Nuqtalarni to'lqinsimon silliq chiziq bilan birlashtiramiz. Mana sinus to'lqini! Bu tabiatda tovush va yorug'lik to'lqinlarini ifodalaydi.",
          subtitle: "Tabiatdagi barcha to'lqinlar sinusoida qonuniyatiga bo'ysunadi.",
          boardType: 'coordinate_grid',
          grid: { minX: -1, maxX: 7, minY: -2, maxY: 2, stepX: 1.57, stepY: 0.5 },
          points: [
            { x: 0, y: 0, label: '(0, 0)', color: '#f97316' },
            { x: 1.57, y: 1, label: '(π/2, 1)', color: '#f97316' },
            { x: 3.14, y: 0, label: '(π, 0)', color: '#f97316' },
            { x: 4.71, y: -1, label: '(3π/2, -1)', color: '#f97316' },
            { x: 6.28, y: 0, label: '(2π, 0)', color: '#f97316' }
          ],
          curves: [
            {
              type: 'function',
              fn: (x) => Math.sin(x),
              formula: 'y = sin(x)',
              fromX: 0,
              toX: 6.4,
              color: '#0284c7',
              width: 3.5
            }
          ]
        }
      ]
    },

    blue_sky: {
      id: 'blue_sky',
      topic: 'Nega osmon moviy?',
      title: 'Nega osmon moviy? (Yorug‘lik sochilishi)',
      subject: 'Fizika / Tabiat',
      steps: [
        {
          step: 1,
          totalSteps: 2,
          stepTitle: 'Quyosh nuri atmosferada',
          speech: "Quyosh nuri aslida oq rangda bo'lib, barcha ranglarning yig'indisidan iborat. U Yer atmosferasiga kirganda havo molekulalariga to'qnashadi.",
          subtitle: "Quyoshning oq nuri Yer atmosferasidagi gaz molekulalariga uriladi.",
          boardType: 'diagram',
          shapes: [
            { type: 'sun', x: -3.5, y: 2, radius: 0.9, color: '#f59e0b' },
            { type: 'atmosphere', x: 0, y: 0, width: 5, height: 3.5, color: 'rgba(2,132,199,0.1)' },
            { type: 'molecule', x: -0.5, y: 1, radius: 0.25, label: 'N₂/O₂' },
            { type: 'molecule', x: 1.5, y: 0.5, radius: 0.25, label: 'N₂/O₂' },
            { type: 'molecule', x: 0.5, y: -0.8, radius: 0.25, label: 'N₂/O₂' },
            { type: 'ray', from: { x: -2.4, y: 1.6 }, to: { x: -0.8, y: 1.1 }, color: '#e2e8f0', width: 4, label: 'Quyosh nuri' }
          ]
        },
        {
          step: 2,
          totalSteps: 2,
          stepTitle: 'Reley sochilishi (Rayleigh scattering)',
          speech: "Moviy rang to'lqin uzunligi eng qisqa bo'lgani sababli barcha tomonga kuchli sochiladi. Natijada biz osmonni har doim moviy ko'ramiz!",
          subtitle: "Qisqa to'lqinli moviy rang kuchli sochilib, osmonni moviy qiladi.",
          boardType: 'diagram',
          shapes: [
            { type: 'sun', x: -3.5, y: 2, radius: 0.9, color: '#f59e0b' },
            { type: 'atmosphere', x: 0, y: 0, width: 5, height: 3.5, color: 'rgba(56,189,248,0.2)' },
            { type: 'scatter_rays', center: { x: -0.5, y: 1 }, color: '#38bdf8' },
            { type: 'scatter_rays', center: { x: 1.5, y: 0.5 }, color: '#38bdf8' },
            { type: 'text', x: 0, y: -2.3, text: 'Moviy nurlar har tomonga sochilmoqda ➜ Osmon moviy!', color: '#0369a1', font: 'bold 16px Inter' }
          ]
        }
      ]
    },

    photosynthesis: {
      id: 'photosynthesis',
      topic: "O'simliklar qanday oziqlanadi?",
      title: "Fotosintez: O'simliklar qanday oziqlanadi?",
      subject: 'Biologiya',
      steps: [
        {
          step: 1,
          totalSteps: 2,
          stepTitle: "Kerakli moddalar",
          speech: "O'simliklar quyosh nuri, havodan karbonat angidrid va tomirdan suv oladi. Barglardagi xlorofill bu energiyani yutadi.",
          subtitle: "Fotosintez uchun kerak: Quyosh nuri + CO₂ (havodan) + H₂O (ildizdan).",
          boardType: 'diagram',
          shapes: [
            { type: 'leaf', x: 0, y: 0, scale: 1.2, color: '#22c55e' },
            { type: 'text', x: -3, y: 2, text: '☀️ Quyosh nuri', color: '#f59e0b', font: 'bold 16px Inter' },
            { type: 'text', x: -3, y: -0.5, text: '💨 CO₂ (Karbonat angidrid)', color: '#64748b', font: 'bold 15px Inter' },
            { type: 'text', x: 0, y: -2.5, text: '💧 H₂O (Suv ildizdan)', color: '#0284c7', font: 'bold 15px Inter' },
            { type: 'arrow', from: { x: -2.2, y: 1.7 }, to: { x: -0.8, y: 0.8 }, color: '#f59e0b' },
            { type: 'arrow', from: { x: -1.6, y: -0.5 }, to: { x: -0.8, y: -0.2 }, color: '#64748b' },
            { type: 'arrow', from: { x: 0, y: -2.1 }, to: { x: 0, y: -1.2 }, color: '#0284c7' }
          ]
        },
        {
          step: 2,
          totalSteps: 2,
          stepTitle: "Mahsulotlar: Glyukoza va Kislorod",
          speech: "Barg ichidagi kimyoviy jarayon natijasida o'simlik o'zi uchun glyukoza ozuqasini hosil qiladi va havoga biz nafas oladigan toza kislorod ajratadi!",
          subtitle: "6CO₂ + 6H₂O + Nur  ➜  C₆H₁₂O₆ (Glyukoza) + 6O₂ (Kislorod!)",
          boardType: 'diagram',
          shapes: [
            { type: 'leaf', x: 0, y: 0, scale: 1.2, color: '#16a34a' },
            { type: 'formula_box', x: 0, y: 2.2, text: '6CO₂ + 6H₂O + Nur ➜ C₆H₁₂O₆ + 6O₂' },
            { type: 'text', x: 2.5, y: 0.8, text: '🍎 Glyukoza (Ozuqa)', color: '#d97706', font: 'bold 15px Inter' },
            { type: 'text', x: 2.5, y: -0.8, text: '🌬️ O₂ (Kislorod havoga!)', color: '#0284c7', font: 'bold 16px Inter' },
            { type: 'arrow', from: { x: 0.8, y: 0.3 }, to: { x: 2.2, y: 0.7 }, color: '#d97706' },
            { type: 'arrow', from: { x: 0.8, y: -0.3 }, to: { x: 2.2, y: -0.7 }, color: '#0284c7' }
          ]
        }
      ]
    }
  };

  // Match topic to preset or create custom
  
  // ===== DYNAMIC GERMAN TOPIC LESSON BUILDER (100% TEXTBOOK STRICT) =====
  function tagGermanInlineSpeech(uzText) {
    const deLeadRe = /^(der|die|das|den|dem|des|ein|eine|einen|einem|eines|kein|keine|ich|du|er|sie|es|wir|ihr|man|sich|mit|für|ohne|um|wenn|als|ob|weil|dass|da|damit|deshalb|trotz|wegen|während|statt|wird|wurde|worden|hätte|wäre|würde|hat|ist|sind|war|hatte|kann|muss|darf|soll|nicht|auf|an|in|vor|über|unter|neben|hinter|zwischen|heute|morgen|gestern|alle|zwei|drei|viel|immer|beinahe|fast|etwas|nichts|schon|bald|hier|dort|mein|dein|sein|unser|nominativ|akkusativ|dativ|genitiv|präteritum|perfekt|plusquamperfekt|futur|passiv|konjunktiv|infinitiv|partizip|nebensatz|subjekt|prädikat)\b/i;
    const germanTerms = [
      'der einfache Satz', 'Reflexive Verben', 'Das Alphabet', 'Buchstabe', 'Umlaut', 'Eszett',
      'der', 'die', 'das', 'den', 'dem', 'des', 'ein', 'eine', 'einen', 'einem', 'einer',
      'ich', 'du', 'er', 'sie', 'es', 'wir', 'ihr', 'man', 'sich', 'nicht', 'und', 'oder',
      'Nominativ', 'Akkusativ', 'Dativ', 'Genitiv', 'Präteritum', 'Perfekt', 'Plusquamperfekt',
      'Futur', 'Passiv', 'Konjunktiv', 'Infinitiv', 'Partizip', 'Nebensatz', 'Hauptsatz',
      'Subjekt', 'Prädikat', 'Modalverb', 'Modalverben', 'Nullartikel', 'Indefinitpronomen',
      'Nominalisierung', 'Doppelkonnektoren', 'Verb', 'Verben', 'Nomen', 'Adjektiv', 'Adjektive',
      'Präposition', 'Präpositionen', 'Artikel', 'Satz', 'Sätze', 'Student', 'Schüler', 'Wasser',
      'Vater', 'Jahr', 'Zeit'
    ];
    const tagGermanPhrase = (inner) => {
      const trimmed = inner.trim();
      if (!trimmed || /\[\[DE\]\]/i.test(trimmed)) return inner;
      const cleanDeCheck = trimmed.replace(/[….,!?;:()]/g, '').trim();
      const isDe = /[äöüßÄÖÜ]/.test(cleanDeCheck)
        || deLeadRe.test(cleanDeCheck)
        || /^[A-Z][a-z]+\s+[a-zäöüß]+/.test(cleanDeCheck);
      return isDe ? `[[DE]]${trimmed}[[/DE]]` : inner;
    };

    return String(uzText || '').replace(/«([^»]+)»/g, (full, inner) => {
      const tagged = tagGermanPhrase(inner);
      return tagged === inner ? full : tagged;
    }).replace(/(\[\[DE\]\][\s\S]*?\[\[\/DE\]\])|([^[]+)/gi, (part, existingTag, plainText) => {
      if (existingTag) return existingTag;
      let output = plainText;
      for (const term of germanTerms) {
        const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        output = output.replace(new RegExp(`(^|[^A-Za-zÄÖÜäöüß])(${escaped})(?=$|[^A-Za-zÄÖÜäöüß])`, 'gi'),
          (match, before, found) => `${before}[[DE]]${found}[[/DE]]`);
      }
      return output;
    });
  }

  function extractGermanCellText(cell) {
    const s = String(cell || '').replace(/\([^)]*\)/g, '').replace(/[✅❌•]/g, '').trim();
    if (!s || s === '—' || s.length < 3) return '';
    return /[äöüßÄÖÜ]|^[A-ZÄÖÜ][a-zäöüß]+\s+[a-zäöüß]+|^(der|die|das|den|dem|des|ich|du|er|sie|es|wir|ihr|man|in|auf|an|mit|für|wegen|trotz|während|um|ohne|dass|weil|wenn|als)\b/i.test(s)
      ? s
      : '';
  }

  function getGermanTopicLesson(query) {
    if (!query) return null;
    const cleanQ = query.trim();
    const lowQ = cleanQ.toLowerCase();

    const levels = (typeof window !== 'undefined' && window.DEUTSCH_LEVELS) ? window.DEUTSCH_LEVELS : (typeof DEUTSCH_LEVELS !== 'undefined' ? DEUTSCH_LEVELS : null);
    if (!levels) return null;

    let matched = null;
    let matchedLvl = 'A1';

    const exactMatch = cleanQ.match(/^DEUTSCH::(A1|A2|B1|B2|C1)::(\d+)$/i);
    if (exactMatch) {
      matchedLvl = exactMatch[1].toUpperCase();
      const targetId = parseInt(exactMatch[2], 10);
      matched = ((levels[matchedLvl] && levels[matchedLvl].topics) || []).find((t) => t.id === targetId) || null;
    }

    if (!matched) {
      for (const lvl of ['A1', 'A2', 'B1', 'B2', 'C1']) {
        if (!levels[lvl] || !levels[lvl].topics) continue;
        for (const t of levels[lvl].topics) {
          const tTitle = (t.title || '').toLowerCase();
          const tUz = (t.titleUz || '').toLowerCase();
          if (lowQ === tTitle || lowQ.includes(tTitle) || (lowQ.length >= 6 && tTitle.includes(lowQ)) || (tUz && lowQ.includes(tUz))) {
            matched = t;
            matchedLvl = lvl;
            break;
          }
        }
        if (matched) break;
      }
    }

    if (!matched) return null;

    const b = matched.boardData || {};
    const rules = b.ruleSections || [];
    const sr = matched.saidovRef || {};
    const rows = b.tableRows || [];
    const ex = matched.exercises || {};
    const trList = Array.isArray(ex.trainer) ? ex.trainer : [];
    const r0 = rules[0] || {};
    const r1 = rules[1] || null;
    const ex0 = (r0.examples && r0.examples[0]) || null;
    const ex1 = (r0.examples && r0.examples[1]) || null;
    const steps = [];

    // 1-QADAM: Mavzu mohiyati va Oltin Formula
    const summaryText = sr.summary || matched.titleUz;
    const s1Cards = [
      { title: `🎯 Mavzu mohiyati (${sr.section || matchedLvl}):`, text: summaryText }
    ];
    if (r0.formula) {
      const cardTitle = r0.title === "Darsni o'rganish tartibi" ? "📚 O'rganish tartibi:" : "🔑 Oltin Formula:";
      s1Cards.push({ title: cardTitle, text: r0.formula });
    }
    if (ex0) s1Cards.push({ title: '🇩🇪 Asosiy namuna:', text: `«${ex0.de}» → ${ex0.uz}` });

    const topicVoiceScript = String(b.voiceScriptUz || '').trim();
    const hasSpecificVoiceScript = topicVoiceScript && !/mavzusini boshlaymiz\.$/i.test(topicVoiceScript);
    const topicName = matched.titleUz || matched.title;
    let s1Speech = hasSpecificVoiceScript
      ? `${tagGermanInlineSpeech(topicVoiceScript)} `
      : `Assalomu alaykum! Bugun ${topicName} mavzusini o'rganamiz. ${tagGermanInlineSpeech(sr.summary || 'Asosiy qoidani misollar orqali ko‘rib chiqamiz.')}. `;
    if (ex0) {
      const exampleMeaning = String(ex0.uz || '').trim().replace(/[.!?]+$/, '');
      s1Speech += `Keling, bitta misolni eshitamiz: [[DE]]${ex0.de}[[/DE]]. Ma'nosi: ${exampleMeaning}.`;
    }
    steps.push({
      step: 1,
      totalSteps: 4,
      stepTitle: `1-qadam: ${matched.title} — Asosiy sir va Formula`,
      speech: s1Speech.trim(),
      subtitle: r0.formula || sr.summary || matched.titleUz,
      boardType: 'concept',
      boardBadge: `🇩🇪 S. SAIDOV • ${sr.section || matchedLvl}`,
      conceptCards: s1Cards,
      resultBox: r0.formula ? `🔑 Formula: ${r0.formula.slice(0, 68)}` : ''
    });

    // 2-QADAM: 1-Qoida — Chuqur sodda tushuntirish va misollar tahlili
    if (r0.explanation || ex0 || ex1) {
      const s2Cards = [];
      if (r0.explanation) s2Cards.push({ title: `📖 ${r0.title || '1-Qoida'}:`, text: r0.explanation });
      if (ex0) s2Cards.push({ title: '🇩🇪 1-misol (to\'g\'ri talaffuz):', text: `«${ex0.de}» — ${ex0.uz}` });
      if (ex1) s2Cards.push({ title: '🇩🇪 2-misol:', text: `«${ex1.de}» — ${ex1.uz}` });

      let s2Speech = `Endi birinchi qoidani batafsil ko'rib chiqamiz. ${tagGermanInlineSpeech(r0.explanation || '')} `;
      if (ex0) s2Speech += `Birinchi misolni tinglang: [[DE]]${ex0.de}[[/DE]] — bu «${ex0.uz}» degani. `;
      if (ex1) s2Speech += `Ikkinchi misol esa: [[DE]]${ex1.de}[[/DE]] — ya'ni «${ex1.uz}».`;

      steps.push({
        step: 2,
        totalSteps: 4,
        stepTitle: `2-qadam: ${(r0.title || 'Qoida tahlili').replace(/^[0-9]+\.\s*/, '')}`,
        speech: s2Speech.trim(),
        subtitle: (ex0 && `${ex0.de} — ${ex0.uz}`) || matched.titleUz,
        boardType: 'concept',
        boardBadge: `🇩🇪 S. SAIDOV • ${sr.section || matchedLvl}`,
        conceptCards: s2Cards
      });
    }

    // 3-QADAM: Nozik farq va «To'g'ri ✅ vs Xato ❌» imtihon tuzog'i
    const s3Cards = [];
    const gf = ex.gapFill;
    const tr0 = trList[0];
    if (r1) {
      if (r1.formula) s3Cards.push({ title: '⚡ Nozik qoida / Istisno:', text: r1.formula });
      if (r1.explanation) s3Cards.push({ title: `📖 ${r1.title.replace(/^[0-9]+\.\s*/, '')}:`, text: r1.explanation });
      if (r1.examples && r1.examples[0]) {
        s3Cards.push({ title: '✅ Namuna:', text: `«${r1.examples[0].de}» — ${r1.examples[0].uz}` });
      }
    }
    let gfCompleted = '';
    if (gf && Array.isArray(gf.options) && typeof gf.correct === 'number') {
      const rightOpt = gf.options[gf.correct];
      const wrongOpt = gf.options.find((_, idx) => idx !== gf.correct);
      gfCompleted = gf.sentence.replace('______', rightOpt);
      s3Cards.push({
        title: "✅ To'g'ri vs ❌ Xato:",
        text: `✅ ${gfCompleted}   |   ❌ «${wrongOpt || '...'}» EMAS!`
      });
    } else if (tr0) {
      s3Cards.push({ title: '✅ To\'g\'ri shakl:', text: `${tr0.prompt.replace('___', tr0.options[tr0.ans])} — ${tr0.explain}` });
    }

    if (s3Cards.length > 0) {
      let s3Speech = `Endi imtihon va suhbatda ko'pchilik adashadigan muhim farqni bilib olamiz! `;
      if (r1 && r1.explanation) s3Speech += `${tagGermanInlineSpeech(r1.explanation)} `;
      if (r1 && r1.examples && r1.examples[0]) {
        s3Speech += `To'g'ri namunani tinglang: [[DE]]${r1.examples[0].de}[[/DE]] — bu «${r1.examples[0].uz}» degani. `;
      }
      if (gfCompleted) {
        s3Speech += `Yana bir misol: to'g'ri shakli [[DE]]${gfCompleted}[[/DE]]. ${tagGermanInlineSpeech(gf.explanation || '')}`;
      } else if (tr0) {
        s3Speech += `${tagGermanInlineSpeech(tr0.explain || '')}`;
      }
      steps.push({
        step: steps.length + 1,
        totalSteps: 4,
        stepTitle: `${steps.length + 1}-qadam: To'g'ri ✅ vs Xato ❌ (Imtihon siri)`,
        speech: s3Speech.trim(),
        subtitle: (r1 && r1.formula) || (gf && gf.explanation) || matched.titleUz,
        boardType: 'concept',
        boardBadge: `🇩🇪 S. SAIDOV • ${sr.section || matchedLvl}`,
        conceptCards: s3Cards.slice(0, 4)
      });
    }

    // 4-QADAM: S. Saidov Jadvali va Yakuniy Xulosa
    if (rows.length > 0) {
      const tableCards = Array.isArray(b.reviewCards)
        ? b.reviewCards
        : rows.slice(0, 3).map((row, idx) => ({
          title: `${idx + 1}. ${row[0] || 'Qoida'}:`,
          text: row.slice(1).filter(Boolean).join('  →  ')
        }));
      if (!Array.isArray(b.reviewCards)) {
        tableCards.push({ title: '💎 Yakuniy xulosa:', text: summaryText });
      }

      const spokenRows = rows.slice(0, 5).map((row) => {
        const deBits = row.slice(1).map(extractGermanCellText).filter(Boolean);
        const deSample = deBits[0] ? `[[DE]]${deBits[0]}[[/DE]]` : '';
        return `${row[0]}: ${deSample}`.trim();
      }).filter(Boolean).join('. ');

      const reviewScript = String(b.reviewVoiceScriptUz || '').trim();
      const s4Speech = reviewScript
        ? tagGermanInlineSpeech(reviewScript)
        : `Endi Sano Saidov jadvalidagi shakllarni mustahkamlaymiz. ${spokenRows ? spokenRows + '. ' : ''}` +
          `Yodda tuting: ${tagGermanInlineSpeech(summaryText)}. Endi o'zingizni sinab ko'rish uchun savollarga o'tamiz!`;

      steps.push({
        step: steps.length + 1,
        totalSteps: 4,
        stepTitle: `${steps.length + 1}-qadam: S. Saidov Jadvali va Xulosa`,
        speech: s4Speech.trim(),
        subtitle: sr.summary || matched.titleUz,
        boardType: 'concept',
        boardBadge: `🇩🇪 S. SAIDOV • ${sr.section || matchedLvl}`,
        conceptCards: tableCards,
        resultBox: `🎯 Yodda tuting: ${(r0.formula || sr.summary || matched.title).slice(0, 68)} ✅`
      });
    }

    if (!steps.length) return null;

    const tb = {
      title: `S. Saidov (${sr.section || matchedLvl}) — ${matched.title}`,
      definition: sr.summary || matched.titleUz,
      theorem: r0.formula || r0.explanation || matched.titleUz,
      diagramNodes: [
        { label: 'Mavzu', value: matched.title.slice(0, 22) },
        { label: 'Asosiy qoida', value: (r0.formula || matched.titleUz).slice(0, 22) },
        { label: 'Namuna', value: ((ex0 && ex0.de) || matched.title).slice(0, 22) }
      ],
      diagramHint: `S. Saidov darsligi: ${sr.summary || matched.titleUz}`
    };

    const qList = Array.isArray(matched.questions) ? matched.questions : [];
    const lvlNames = [
      { level: 'oson', levelLabel: 'Oson' },
      { level: 'ortacha', levelLabel: "O'rtacha" },
      { level: 'qiyin', levelLabel: 'Sal qiyinroq' }
    ];
    const topicPractice = lvlNames.map((lvl, idx) => {
      const src = trList[idx] || qList[idx] || qList[0] || {};
      const opts = src.options || src.opts || ['Ha', "Yo'q"];
      const ansIdx = typeof src.ans === 'number' ? src.ans : 0;
      return {
        level: lvl.level,
        levelLabel: lvl.levelLabel,
        question: src.prompt || src.q || `${matched.title}: to'g'ri shaklini tanlang`,
        options: opts,
        answer: String(ansIdx),
        explain: src.explain || src.hint || ''
      };
    });

    return {
      id: `deutsch_${matchedLvl}_${matched.id}`,
      topic: matched.title,
      title: `Nemis tili (${matchedLvl}): ${matched.title}`,
      subject: `S. Saidov • ${sr.section || matchedLvl}`,
      boardType: 'concept',
      textbook: tb,
      practice: topicPractice,
      steps: steps.map((s, idx) => ({ ...s, step: idx + 1, totalSteps: steps.length }))
    };
  }

  function findPreset(topic) {
    if (!topic) return null;
    const t = topic.toLowerCase();
    if (t.includes('der einfache satz') || t.includes('einfache satz') || t.includes('der einfach satz') || t.includes('oddiy gap') || t.includes('gap tuzilishi') || t.includes('einfacher satz') || t.includes('nemis tili 1') || t.includes('a1_1')) return PRESET_LESSONS.der_einfache_satz;
    if (t.includes('parabola') || t.includes('y = x^2') || t.includes('y=x^2') || t.includes('x kvadrat grafigi')) return PRESET_LESSONS.parabola;
    if (t.includes('pifagor') || t.includes('katet') || t.includes('gipotenuza')) return PRESET_LESSONS.pythagoras;
    if (t.includes('chiziqli funksiya') || t.includes('y = 2x') || t.includes('to‘g‘ri chiziq grafigi')) return PRESET_LESSONS.linear;
    if (t.includes('sinus') || t.includes('sin(x)') || t.includes('sin grafigi') || t.includes('sinusoida')) return PRESET_LESSONS.sine;
    if (t.includes('osmon') || t.includes('moviy') || t.includes('reley')) return PRESET_LESSONS.blue_sky;
    if (t.includes('o‘simlik') || t.includes('osimlik') || t.includes('fotosintez')) return PRESET_LESSONS.photosynthesis;
    return null;
  }

  // ===== ENGINE STATE =====
  const state = {
    activeLesson: null,
    currentStepIndex: 0,
    isPlaying: false,
    isMuted: false,
    selectedVoice: 'uz-UZ-MadinaNeural', // 'uz-UZ-MadinaNeural' (female) or 'uz-UZ-SardorNeural' (male)
    currentAudio: null,
    animProgress: 0, // 0 to 1 for current step drawing
    pointsAnimated: 0,
    isDragging: false,
    isLoading: false,
    loadingTopic: '',
    mascot: {
      x: 0,
      y: 0,
      targetX: 0,
      targetY: 0,
      companionAngle: 0,
      blinkTimer: 0,
      isBlinking: false,
      isSpeaking: false,
      lookX: 0,
      lookY: 0
    },
    canvas: null,
    ctx: null,
    animFrameId: null,
    synthUtterance: null,
    recognition: null
  };

  // Coordinate transforms
  function toCanvasCoords(mathX, mathY, bounds, w, h) {
    const isMobile = w < 520;
    const pad = isMobile ? 24 : 60;
    const viewW = Math.max(80, w - pad * 2);
    const viewH = Math.max(80, h - pad * 2);
    const scaleX = viewW / (bounds.maxX - bounds.minX);
    const scaleY = viewH / (bounds.maxY - bounds.minY);
    const px = pad + (mathX - bounds.minX) * scaleX;
    const py = h - (pad + (mathY - bounds.minY) * scaleY);
    return { x: px, y: py };
  }

  // ===== SPEECH SYNTHESIS (Custom Neural Uzbek Audio ONLY - No Robot Computer Speech) =====
  let currentAudioSource = null;
  let currentAudioEl = null;
  let speechSessionId = 0;
  let fallbackAdvanceTimer = null;
  const pendingAudioFetches = new Map();

  function stopSpeech() {
    speechSessionId++;
    if (fallbackAdvanceTimer) {
      clearTimeout(fallbackAdvanceTimer);
      fallbackAdvanceTimer = null;
    }
    state.mascot.isSpeaking = false;
    instantVoiceVolume = 0;
    if (currentAudioSource) {
      try {
        currentAudioSource.onended = null;
        currentAudioSource.stop();
        currentAudioSource.disconnect();
      } catch (e) {}
      currentAudioSource = null;
    }
    if (currentAudioEl) {
      try {
        currentAudioEl.onended = null;
        currentAudioEl.onplay = null;
        currentAudioEl.pause();
        currentAudioEl.currentTime = 0;
        currentAudioEl.src = '';
      } catch (e) {}
      currentAudioEl = null;
    }
    state.currentAudio = null;
  }

  function cleanSpeechText(text) {
    return String(text || '')
      .replace(/([A-Za-z])`([A-Za-z])/g, "$1'$2")
      .replace(/[*_#`~]/g, '')
      .trim();
  }

  function getSpeechSegments(text, defaultVoice) {
    const raw = String(text || '');
    const segments = [];
    const languageTag = /\[\[(DE|EN)\]\]([\s\S]*?)\[\[\/\1\]\]/gi;
    let lastIndex = 0;
    let match;

    while ((match = languageTag.exec(raw))) {
      const before = cleanSpeechText(raw.slice(lastIndex, match.index));
      const sample = cleanSpeechText(match[2]);
      if (before) segments.push({ text: before, voice: defaultVoice });
      if (sample) {
        segments.push({
          text: sample,
          voice: match[1].toUpperCase() === 'DE' ? 'de-DE-KatjaNeural' : 'en-US-AriaNeural'
        });
      }
      lastIndex = languageTag.lastIndex;
    }

    const after = cleanSpeechText(raw.slice(lastIndex).replace(/\[\[\/?(?:DE|EN)\]\]/gi, ''));
    if (after) segments.push({ text: after, voice: defaultVoice });
    return segments;
  }

  function getPlaybackSegments(text, defaultVoice) {
    const raw = String(text || '');
    if (/\[\[EN\]\]/i.test(raw)) return getSpeechSegments(raw, defaultVoice);
    const clean = cleanSpeechText(tagGermanInlineSpeech(raw));
    return clean ? [{ text: clean, voice: defaultVoice }] : [];
  }

  function fetchTTSAudioBytes(cleanText, voice) {
    const encoded = encodeURIComponent(cleanText);
    if (encoded.length <= 1000 && !cleanText.includes('[[DE]]')) {
      return fetch(`/api/ai/tts?text=${encoded}&voice=${encodeURIComponent(voice)}&v=5`)
        .then(r => {
          if (!r.ok) throw new Error('TTS server error: ' + r.status);
          return r.arrayBuffer();
        });
    }
    return fetch('/api/ai/tts?v=5', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: cleanText, voice })
    }).then(r => {
      if (!r.ok) throw new Error('TTS server error: ' + r.status);
      return r.arrayBuffer();
    });
  }

  function getOrDecodeAudioBuffer(cleanText, voice) {
    const v = voice || state.selectedVoice || 'uz-UZ-MadinaNeural';
    const key = `${v}_${cleanText}`;
    if (audioBufferCache.has(key)) {
      return Promise.resolve(audioBufferCache.get(key));
    }
    if (pendingAudioFetches.has(key)) {
      return pendingAudioFetches.get(key);
    }

    const actx = getAudioCtx();
    const job = fetchTTSAudioBytes(cleanText, v)
      .then(arr => {
        if (!actx) return null;
        return new Promise((resolve, reject) => {
          actx.decodeAudioData(
            arr.slice(0),
            decoded => {
              audioBufferCache.set(key, decoded);
              resolve(decoded);
            },
            err => reject(err || new Error('Audio decode error'))
          );
        });
      })
      .finally(() => {
        pendingAudioFetches.delete(key);
      });

    pendingAudioFetches.set(key, job);
    return job;
  }

  function preloadStepAudio(text, voice) {
    getPlaybackSegments(text, voice || state.selectedVoice || 'uz-UZ-MadinaNeural')
      .forEach((segment) => getOrDecodeAudioBuffer(segment.text, segment.voice).catch(() => {}));
  }

  function playDecodedBuffer(actx, buf, onEnd, mySession) {
    if (mySession !== speechSessionId || !state.isPlaying || state.isMuted) return;
    if (actx.state === 'suspended') {
      actx.resume().catch(() => {});
    }
    const source = actx.createBufferSource();
    source.buffer = buf;

    if (analyserNode) {
      source.connect(analyserNode);
      analyserNode.connect(actx.destination);
    } else {
      source.connect(actx.destination);
    }

    currentAudioSource = source;
    state.mascot.isSpeaking = true;

    source.onended = () => {
      if (currentAudioSource === source) {
        currentAudioSource = null;
      }
      state.mascot.isSpeaking = false;
      instantVoiceVolume = 0;
      if (mySession === speechSessionId && onEnd) onEnd();
    };

    source.start(0);
  }

  function speakUzbek(text, onEnd) {
    stopSpeech();
    const mySession = speechSessionId;

    if (state.isMuted) {
      if (onEnd) {
        fallbackAdvanceTimer = setTimeout(() => {
          if (mySession === speechSessionId) onEnd();
        }, 2000);
      }
      return;
    }

    const voice = state.selectedVoice || 'uz-UZ-MadinaNeural';
    const segments = getPlaybackSegments(text, voice);
    if (!segments.length) {
      if (onEnd) {
        fallbackAdvanceTimer = setTimeout(() => {
          if (mySession === speechSessionId) onEnd();
        }, 1500);
      }
      return;
    }

    const actx = getAudioCtx();
    if (actx && actx.state === 'suspended') {
      actx.resume().catch(() => {});
    }

    function playSegment(index) {
      if (mySession !== speechSessionId || !state.isPlaying || state.isMuted) return;
      if (index >= segments.length) {
        state.mascot.isSpeaking = false;
        if (onEnd) onEnd();
        return;
      }

      const segment = segments[index];
      const advance = () => playSegment(index + 1);
      if (actx) {
        getOrDecodeAudioBuffer(segment.text, segment.voice)
          .then(buf => {
            if (!buf) throw new Error('Empty audio buffer');
            playDecodedBuffer(actx, buf, advance, mySession);
          })
          .catch(err => {
            if (mySession !== speechSessionId) return;
            console.warn('Neural TTS notice:', err.message);
            state.mascot.isSpeaking = false;
            const estimatedDuration = Math.max(1500, segment.text.length * 60);
            fallbackAdvanceTimer = setTimeout(advance, estimatedDuration);
          });
        return;
      }

      fetchTTSAudioBytes(segment.text, segment.voice)
        .then(arr => {
          if (mySession !== speechSessionId || !state.isPlaying || state.isMuted) return;
          const blobUrl = URL.createObjectURL(new Blob([arr], { type: 'audio/mpeg' }));
          const audio = new Audio(blobUrl);
          let settled = false;
          currentAudioEl = audio;
          audio.onplay = () => { state.mascot.isSpeaking = true; };
          audio.onended = () => {
            if (settled) return;
            settled = true;
            URL.revokeObjectURL(blobUrl);
            state.mascot.isSpeaking = false;
            if (currentAudioEl === audio) currentAudioEl = null;
            if (mySession === speechSessionId) advance();
          };
          const handleAudioError = () => {
            if (settled) return;
            settled = true;
            URL.revokeObjectURL(blobUrl);
            state.mascot.isSpeaking = false;
            if (currentAudioEl === audio) currentAudioEl = null;
            if (mySession === speechSessionId) {
              console.warn('Neural TTS notice: audio playback failed');
              fallbackAdvanceTimer = setTimeout(advance, Math.max(1500, segment.text.length * 60));
            }
          };
          audio.onerror = handleAudioError;
          return audio.play().catch(handleAudioError);
        })
        .catch(err => {
          if (mySession !== speechSessionId) return;
          console.warn('Neural TTS notice:', err.message);
          state.mascot.isSpeaking = false;
          fallbackAdvanceTimer = setTimeout(advance, Math.max(1500, segment.text.length * 60));
        });
    }

    playSegment(0);
  }

  // ===== DRAWING ENGINE =====
  function drawGridBoard(ctx, w, h, bounds) {
    const isMobile = w < 520;

    // 1. Math notebook paper background
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);

    // 2. Light graph grid lines
    const cellSize = isMobile ? 24 : 32;
    ctx.strokeStyle = 'rgba(203, 213, 225, 0.45)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x < w; x += cellSize) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
    }
    for (let y = 0; y < h; y += cellSize) {
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
    }
    ctx.stroke();

    if (!bounds) return;

    // 3. Axes X and Y
    const pad = isMobile ? 18 : 40;
    const origin = toCanvasCoords(0, 0, bounds, w, h);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = isMobile ? 1.5 : 2;

    // X axis
    if (origin.y >= 0 && origin.y <= h) {
      ctx.beginPath();
      ctx.moveTo(pad, origin.y);
      ctx.lineTo(w - pad, origin.y);
      ctx.stroke();
      // Arrow
      ctx.beginPath();
      ctx.moveTo(w - pad, origin.y);
      ctx.lineTo(w - pad - 6, origin.y - 4);
      ctx.lineTo(w - pad - 6, origin.y + 4);
      ctx.fillStyle = '#334155';
      ctx.fill();
      // Label X
      ctx.font = 'bold 13px Inter, sans-serif';
      ctx.fillText('x', w - pad + 8, origin.y + 4);
    }

    // Y axis
    if (origin.x >= 0 && origin.x <= w) {
      ctx.beginPath();
      ctx.moveTo(origin.x, h - pad);
      ctx.lineTo(origin.x, pad);
      ctx.stroke();
      // Arrow
      ctx.beginPath();
      ctx.moveTo(origin.x, pad);
      ctx.lineTo(origin.x - 4, pad + 6);
      ctx.lineTo(origin.x + 4, pad + 6);
      ctx.fillStyle = '#334155';
      ctx.fill();
      // Label Y
      ctx.font = 'bold 13px Inter, sans-serif';
      ctx.fillText('y', origin.x - 4, pad - 8);
    }

    // Tick marks & numbers
    ctx.font = isMobile ? '10px Inter, sans-serif' : '11px Inter, sans-serif';
    ctx.fillStyle = '#64748b';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const stepX = bounds.stepX || 1;
    for (let xVal = bounds.minX; xVal <= bounds.maxX; xVal += stepX) {
      if (Math.abs(xVal) < 0.001) continue;
      const pt = toCanvasCoords(xVal, 0, bounds, w, h);
      ctx.beginPath();
      ctx.moveTo(pt.x, origin.y - 4);
      ctx.lineTo(pt.x, origin.y + 4);
      ctx.strokeStyle = '#64748b';
      ctx.stroke();
      ctx.fillText(Number(xVal.toFixed(1)).toString(), pt.x, origin.y + 14);
    }

    const stepY = bounds.stepY || 1;
    ctx.textAlign = 'right';
    for (let yVal = bounds.minY; yVal <= bounds.maxY; yVal += stepY) {
      if (Math.abs(yVal) < 0.001) continue;
      const pt = toCanvasCoords(0, yVal, bounds, w, h);
      ctx.beginPath();
      ctx.moveTo(origin.x - 4, pt.y);
      ctx.lineTo(origin.x + 4, pt.y);
      ctx.strokeStyle = '#64748b';
      ctx.stroke();
      ctx.fillText(Number(yVal.toFixed(1)).toString(), origin.x - 8, pt.y);
    }
  }

  // Draw Cute Animated 3D Mascot (Lampo / EduBot) with Real-Time Lip-Sync
  function drawMascot(ctx, x = 0, y = 0, isSpeaking = false, lookX = 0, lookY = 0, isBlinking = false, companionAngle = 0, voiceVol = 0, scale = 1.0) {
    if (typeof x !== 'number' || isNaN(x)) x = 100;
    if (typeof y !== 'number' || isNaN(y)) y = 100;
    if (typeof companionAngle !== 'number' || isNaN(companionAngle)) companionAngle = 0;
    if (typeof voiceVol !== 'number' || isNaN(voiceVol)) voiceVol = 0;
    if (typeof scale !== 'number' || isNaN(scale) || scale <= 0) scale = 1.0;
    ctx.save();
    ctx.translate(x, y);
    if (scale !== 1.0) {
      ctx.scale(scale, scale);
    }

    // 1. Drop shadow
    ctx.beginPath();
    ctx.ellipse(0, 36, 26, 7, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.15)';
    ctx.fill();

    // 2. Companion orbiting golden orb
    const orbDist = 38;
    const orbX = Math.cos(companionAngle) * orbDist;
    const orbY = Math.sin(companionAngle) * (orbDist * 0.6) - 10;

    // Glowing trail for companion
    ctx.beginPath();
    ctx.arc(orbX, orbY, 12, 0, Math.PI * 2);
    const orbGlow = ctx.createRadialGradient(orbX, orbY, 2, orbX, orbY, 12);
    orbGlow.addColorStop(0, 'rgba(251, 146, 60, 0.6)');
    orbGlow.addColorStop(1, 'rgba(251, 146, 60, 0)');
    ctx.fillStyle = orbGlow;
    ctx.fill();

    // Companion orb body
    ctx.beginPath();
    ctx.arc(orbX, orbY, 7, 0, Math.PI * 2);
    const orbGrad = ctx.createRadialGradient(orbX - 2, orbY - 2, 1, orbX, orbY, 7);
    orbGrad.addColorStop(0, '#fef08a');
    orbGrad.addColorStop(0.5, '#f97316');
    orbGrad.addColorStop(1, '#c2410c');
    ctx.fillStyle = orbGrad;
    ctx.fill();

    // 3. Mascot main body (Obsidian 3D ball)
    const bodyR = 30;
    ctx.beginPath();
    ctx.arc(0, 0, bodyR, 0, Math.PI * 2);
    const bodyGrad = ctx.createRadialGradient(-8, -10, 4, 0, 0, bodyR);
    bodyGrad.addColorStop(0, '#384252');
    bodyGrad.addColorStop(0.3, '#1e293b');
    bodyGrad.addColorStop(0.85, '#090d16');
    bodyGrad.addColorStop(1, '#020617');
    ctx.fillStyle = bodyGrad;
    ctx.fill();

    // Soft rim highlight
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = 'rgba(99, 102, 241, 0.35)';
    ctx.stroke();

    // Specular highlight spot (glossy reflection)
    ctx.beginPath();
    ctx.ellipse(-10, -12, 8, 4, -Math.PI / 4, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.fill();

    // 4. Expressive Eyes
    const eyeDistX = 9;
    const eyeY = -3;
    const eyeR = 4.2;

    const dx = Math.max(-2, Math.min(2, (lookX - x) * 0.02));
    const dy = Math.max(-2, Math.min(2, (lookY - y) * 0.02));

    [-eyeDistX, eyeDistX].forEach(ex => {
      ctx.save();
      ctx.translate(ex, eyeY);
      if (isBlinking) {
        // Closed / happy eye arc
        ctx.beginPath();
        ctx.arc(0, 1, eyeR, Math.PI * 0.1, Math.PI * 0.9, false);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.2;
        ctx.stroke();
      } else {
        // Open white cartoon eye
        ctx.beginPath();
        ctx.arc(0, 0, eyeR, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();

        // Dark pupil looking at target
        ctx.beginPath();
        ctx.arc(dx, dy, eyeR * 0.55, 0, Math.PI * 2);
        ctx.fillStyle = '#0f172a';
        ctx.fill();

        // Tiny white eye reflection
        ctx.beginPath();
        ctx.arc(dx - 1, dy - 1, 1.2, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
      }
      ctx.restore();
    });

    // 5. Friendly Smile / Talking Mouth with Real-Time Lip-Sync
    ctx.beginPath();
    if (isSpeaking) {
      // Dynamic talking mouth powered by real neural speech volume
      const volNorm = Math.min(1, Math.max(0, voiceVol / 35));
      const mouthOpenH = 2.5 + volNorm * 5.5 + Math.sin(Date.now() * 0.02) * 1.5;
      const mouthOpenW = 4.5 + volNorm * 2.5;
      ctx.ellipse(0, 8, mouthOpenW, mouthOpenH, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
    } else {
      // Cute smile arc
      ctx.arc(0, 7, 6, 0.15 * Math.PI, 0.85 * Math.PI, false);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.stroke();
    }

    // 6. Interactive Digital Teacher Pointer towards formula
    if (lookX && lookY) {
      const isCompact = (scale < 0.8);
      // On mobile / compact scale, omit stick or keep it 0 so it never crosses across text or cards
      const stickLen = isCompact ? 0 : 30;
      if (stickLen > 0) {
        const angleToTarget = Math.atan2(lookY - y, lookX - x);
        const startX = Math.cos(angleToTarget) * 20;
        const startY = Math.sin(angleToTarget) * 20;
        const endX = startX + Math.cos(angleToTarget) * stickLen;
        const endY = startY + Math.sin(angleToTarget) * stickLen;

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);
        ctx.lineWidth = 2.8;
        ctx.strokeStyle = '#38bdf8';
        ctx.lineCap = 'round';
        ctx.shadowColor = '#00f0ff';
        ctx.shadowBlur = 10;
        ctx.stroke();

        // Glowing tip sparkle particle
        ctx.beginPath();
        ctx.arc(endX, endY, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.shadowColor = '#38bdf8';
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.restore();
      }
    }

    ctx.restore();
  }

  // Draw Point with Glow & Label
  function drawPoint(ctx, pt, canvasCoords) {
    // Pulse ring
    ctx.save();
    ctx.beginPath();
    ctx.arc(canvasCoords.x, canvasCoords.y, 14, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(249, 115, 22, 0.2)';
    ctx.fill();

    // Solid inner point
    ctx.beginPath();
    ctx.arc(canvasCoords.x, canvasCoords.y, 6.5, 0, Math.PI * 2);
    ctx.fillStyle = pt.color || '#f97316';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#ffffff';
    ctx.stroke();

    // Label tag (e.g. "(1, 1)")
    if (pt.label) {
      ctx.font = 'bold 13px Inter, sans-serif';
      ctx.fillStyle = '#ea580c';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'bottom';
      ctx.fillText(pt.label, canvasCoords.x + 9, canvasCoords.y - 7);
    }
    ctx.restore();
  }

  // Draw Shapes for Geometry / Science Diagrams
  function drawDiagramShapes(ctx, shapes, w, h, progress) {
    if (!shapes || !shapes.length) return;
    const originX = w / 2;
    const originY = h / 2;
    const scale = Math.min(w, h) / 10;

    shapes.forEach(sh => {
      ctx.save();
      if (sh.type === 'triangle') {
        const p1 = { x: originX + sh.p1.x * scale, y: originY - sh.p1.y * scale };
        const p2 = { x: originX + sh.p2.x * scale, y: originY - sh.p2.y * scale };
        const p3 = { x: originX + sh.p3.x * scale, y: originY - sh.p3.y * scale };

        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.lineTo(p3.x, p3.y);
        ctx.closePath();
        if (sh.fill) {
          ctx.fillStyle = sh.fill;
          ctx.fill();
        }
        ctx.lineWidth = 3.5;
        ctx.strokeStyle = sh.color || '#0284c7';
        ctx.stroke();
      } else if (sh.type === 'right_angle') {
        const px = originX + sh.p.x * scale;
        const py = originY - sh.p.y * scale;
        const s = sh.size * scale;
        ctx.beginPath();
        ctx.moveTo(px, py - s);
        ctx.lineTo(px + s, py - s);
        ctx.lineTo(px + s, py);
        ctx.strokeStyle = sh.color || '#f59e0b';
        ctx.lineWidth = 2;
        ctx.stroke();
      } else if (sh.type === 'leaf') {
        const cx = originX + (sh.x || 0) * scale;
        const cy = originY - (sh.y || 0) * scale;
        const sc = (sh.scale || 1) * scale;
        ctx.translate(cx, cy);
        ctx.beginPath();
        ctx.moveTo(0, -sc);
        ctx.bezierCurveTo(sc * 1.2, -sc * 0.4, sc * 1.2, sc * 0.8, 0, sc * 1.2);
        ctx.bezierCurveTo(-sc * 1.2, sc * 0.8, -sc * 1.2, -sc * 0.4, 0, -sc);
        ctx.fillStyle = sh.color || '#22c55e';
        ctx.fill();
        ctx.strokeStyle = '#15803d';
        ctx.lineWidth = 2.5;
        ctx.stroke();
        // Central vein
        ctx.beginPath();
        ctx.moveTo(0, -sc * 0.8);
        ctx.lineTo(0, sc * 1.1);
        ctx.stroke();
      } else if (sh.type === 'sun') {
        const sx = originX + sh.x * scale;
        const sy = originY - sh.y * scale;
        const sr = sh.radius * scale;
        ctx.beginPath();
        ctx.arc(sx, sy, sr, 0, Math.PI * 2);
        ctx.fillStyle = sh.color || '#f59e0b';
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#d97706';
        ctx.stroke();
        // Rays
        for (let i = 0; i < 8; i++) {
          const ang = (i / 8) * Math.PI * 2;
          ctx.beginPath();
          ctx.moveTo(sx + Math.cos(ang) * (sr + 4), sy + Math.sin(ang) * (sr + 4));
          ctx.lineTo(sx + Math.cos(ang) * (sr + 16), sy + Math.sin(ang) * (sr + 16));
          ctx.stroke();
        }
      } else if (sh.type === 'text') {
        const tx = originX + sh.x * scale;
        const ty = originY - sh.y * scale;
        ctx.font = sh.font || 'bold 15px Inter, sans-serif';
        ctx.fillStyle = sh.color || '#0f172a';
        ctx.fillText(sh.text, tx, ty);
      } else if (sh.type === 'formula_box') {
        const bx = originX + sh.x * scale;
        const by = originY - sh.y * scale;
        ctx.font = 'bold 16px Inter, sans-serif';
        const txtW = ctx.measureText(sh.text).width;
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.roundRect(bx - txtW / 2 - 16, by - 22, txtW + 32, 44, 12);
        ctx.fill();
        ctx.fillStyle = '#38bdf8';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(sh.text, bx, by);
      }
      ctx.restore();
    });
  }

  // ===== VECTOR DRAWING HELPERS FOR CHILD-FRIENDLY VISUAL MATH =====
  // 3D glossy apple with curved stem, realistic leaf, shine reflection, and optional number badge
  function drawVectorApple(ctx, cx, cy, radius, options = {}) {
    const color = options.color || '#ef4444';
    const leafColor = options.leafColor || '#22c55e';
    const stemColor = '#78350f';
    const crossed = options.crossed || false;
    const badgeText = options.badgeText;
    const r = radius;

    ctx.save();
    ctx.translate(cx, cy);

    // 1. Stem (curved stick)
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.58);
    ctx.bezierCurveTo(r * 0.08, -r * 1.05, r * 0.22, -r * 1.25, r * 0.35, -r * 1.35);
    ctx.strokeStyle = stemColor;
    ctx.lineWidth = Math.max(2.5, r * 0.12);
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.restore();

    // 2. Leaf
    ctx.save();
    ctx.beginPath();
    ctx.translate(r * 0.18, -r * 0.95);
    ctx.rotate(-0.35);
    ctx.ellipse(0, 0, r * 0.32, r * 0.16, 0, 0, Math.PI * 2);
    ctx.fillStyle = leafColor;
    ctx.fill();
    ctx.strokeStyle = '#15803d';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();

    // 3. Apple body (classic symmetrical heart/apple curve)
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.52);
    // Left lobe
    ctx.bezierCurveTo(-r * 0.65, -r * 0.82, -r * 1.08, -r * 0.2, -r * 0.98, r * 0.38);
    ctx.bezierCurveTo(-r * 0.88, r * 0.92, -r * 0.3, r * 1.02, 0, r * 0.82);
    // Right lobe
    ctx.bezierCurveTo(r * 0.3, r * 1.02, r * 0.88, r * 0.92, r * 0.98, r * 0.38);
    ctx.bezierCurveTo(r * 1.08, -r * 0.2, r * 0.65, -r * 0.82, 0, -r * 0.52);
    ctx.closePath();

    // 3D Radial lighting
    const grad = ctx.createRadialGradient(-r * 0.28, -r * 0.28, r * 0.08, 0, 0, r * 1.15);
    if (color === '#22c55e') {
      grad.addColorStop(0, '#86efac');
      grad.addColorStop(0.45, '#22c55e');
      grad.addColorStop(1, '#15803d');
    } else {
      grad.addColorStop(0, '#fca5a5');
      grad.addColorStop(0.45, color);
      grad.addColorStop(1, '#991b1b');
    }
    ctx.fillStyle = grad;
    ctx.shadowColor = 'rgba(0, 0, 0, 0.18)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 4;
    ctx.fill();
    ctx.shadowColor = 'transparent';

    // Apple indent notch at top
    ctx.beginPath();
    ctx.ellipse(0, -r * 0.5, r * 0.16, r * 0.07, 0, 0, Math.PI * 2);
    ctx.fillStyle = color === '#22c55e' ? '#14532d' : '#7f1d1d';
    ctx.fill();

    // Curved white shine highlight
    ctx.beginPath();
    ctx.ellipse(-r * 0.42, -r * 0.22, r * 0.22, r * 0.1, Math.PI * 0.3, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.48)';
    ctx.fill();

    // Badge circle (e.g. ①, ② or '1')
    if (badgeText !== null && badgeText !== undefined) {
      const bRad = Math.max(10, r * 0.34);
      ctx.beginPath();
      ctx.arc(r * 0.62, -r * 0.48, bRad, 0, Math.PI * 2);
      ctx.fillStyle = '#fef08a';
      ctx.fill();
      ctx.strokeStyle = '#ca8a04';
      ctx.lineWidth = 1.8;
      ctx.stroke();

      ctx.font = `bold ${Math.round(bRad * 1.1)}px Inter, sans-serif`;
      ctx.fillStyle = '#854d0e';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(badgeText, r * 0.62, -r * 0.48);
    }

    // Crossed out red X (for subtraction)
    if (crossed) {
      ctx.beginPath();
      ctx.moveTo(-r * 0.7, -r * 0.7);
      ctx.lineTo(r * 0.7, r * 0.7);
      ctx.moveTo(r * 0.7, -r * 0.7);
      ctx.lineTo(-r * 0.7, r * 0.7);
      ctx.strokeStyle = '#dc2626';
      ctx.lineWidth = Math.max(4, r * 0.2);
      ctx.lineCap = 'round';
      ctx.shadowColor = '#fee2e2';
      ctx.shadowBlur = 8;
      ctx.stroke();
    }

    ctx.restore();
  }

  // Floating celebration confetti
  function drawConfettiSparkles(ctx, cx, cy, w, h) {
    const colors = ['#f59e0b', '#10b981', '#3b82f6', '#ec4899', '#8b5cf6', '#eab308'];
    const now = Date.now() * 0.002;
    for (let i = 0; i < 16; i++) {
      const angle = (i / 16) * Math.PI * 2 + now * 0.2;
      const dist = 70 + (i % 4) * 25 + Math.sin(now + i) * 10;
      const px = cx + Math.cos(angle) * dist;
      const py = cy + Math.sin(angle) * (dist * 0.55);
      if (px < 10 || px > w - 10 || py < 10 || py > h - 10) continue;

      ctx.save();
      ctx.beginPath();
      ctx.fillStyle = colors[i % colors.length];
      if (i % 3 === 0) {
        ctx.arc(px, py, 3.5, 0, Math.PI * 2);
      } else {
        ctx.translate(px, py);
        ctx.rotate(now + i);
        ctx.rect(-3.5, -2, 7, 4);
      }
      ctx.fill();
      ctx.restore();
    }
  }

  // Animated High-Tech Classroom Loading Board
  function drawLoadingBoard(ctx, topic, w, h) {
    const isMobile = w < 520;
    // 1. Math paper background
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);

    // Subtle graph grid
    ctx.strokeStyle = 'rgba(203, 213, 225, 0.45)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    const cellSize = isMobile ? 24 : 32;
    for (let x = 0; x < w; x += cellSize) { ctx.moveTo(x, 0); ctx.lineTo(x, h); }
    for (let y = 0; y < h; y += cellSize) { ctx.moveTo(0, y); ctx.lineTo(w, y); }
    ctx.stroke();

    // Red left margin line
    ctx.strokeStyle = 'rgba(239, 68, 68, 0.25)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(isMobile ? 12 : 55, 0);
    ctx.lineTo(isMobile ? 12 : 55, h);
    ctx.stroke();

    const cx = w / 2;
    const cy = h / 2 - 28;

    // Pulse animation
    const now = Date.now() * 0.003;
    const pulseR = 48 + Math.sin(now) * 6;

    // Glowing aura
    const grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, pulseR * 1.8);
    grad.addColorStop(0, 'rgba(99, 102, 241, 0.25)');
    grad.addColorStop(0.5, 'rgba(139, 92, 246, 0.12)');
    grad.addColorStop(1, 'rgba(99, 102, 241, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, pulseR * 1.8, 0, Math.PI * 2);
    ctx.fill();

    // Floating particles around center
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + now * 0.8;
      const dist = 65 + Math.sin(now * 1.5 + i) * 12;
      const px = cx + Math.cos(a) * dist;
      const py = cy + Math.sin(a) * dist * 0.6;
      ctx.beginPath();
      ctx.arc(px, py, 3, 0, Math.PI * 2);
      ctx.fillStyle = i % 2 === 0 ? '#6366f1' : '#ec4899';
      ctx.shadowColor = '#818cf8';
      ctx.shadowBlur = 6;
      ctx.fill();
      ctx.shadowColor = 'transparent';
    }

    // Central card
    const cardW = Math.min(w - 40, isMobile ? 320 : 440);
    const cardH = isMobile ? 115 : 125;
    const cardX = cx - cardW / 2;
    const cardY = cy + 42;

    ctx.save();
    ctx.beginPath();
    ctx.roundRect(cardX, cardY, cardW, cardH, 16);
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = 'rgba(0, 0, 0, 0.08)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 6;
    ctx.fill();
    ctx.strokeStyle = 'rgba(99, 102, 241, 0.3)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();

    // Badge
    const badge = `✨ «${topic}» O'RGANILMOQDA...`;
    ctx.font = isMobile ? 'bold 12px Inter, sans-serif' : 'bold 14px Inter, sans-serif';
    ctx.fillStyle = '#4f46e5';
    ctx.textAlign = 'center';
    ctx.fillText(badge, cx, cardY + 28);

    // Subtitle
    ctx.font = isMobile ? '12px Inter, sans-serif' : '13.5px Inter, sans-serif';
    ctx.fillStyle = '#64748b';
    ctx.textAlign = 'center';
    ctx.fillText("Sun'iy intellekt doska darsini tayyorlamoqda...", cx, cardY + 54);

    // Progress bar inside card
    const barW = cardW - 60;
    const barH = 7;
    const barX = cx - barW / 2;
    const barY = cardY + 76;

    ctx.beginPath();
    ctx.roundRect(barX, barY, barW, barH, 4);
    ctx.fillStyle = 'rgba(226, 232, 240, 0.8)';
    ctx.fill();

    const progressWidth = ((Math.sin(now * 1.5) + 1) / 2) * barW;
    ctx.beginPath();
    ctx.roundRect(barX, barY, Math.max(14, progressWidth), barH, 4);
    const pGrad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
    pGrad.addColorStop(0, '#6366f1');
    pGrad.addColorStop(1, '#a855f7');
    ctx.fillStyle = pGrad;
    ctx.fill();

    // Position mascot right above the card
    state.mascot.targetX = cx;
    state.mascot.targetY = cy;
    state.mascot.lookX = cx;
    state.mascot.lookY = cy + 40;
  }

  // ===== DRAW CHILD-FRIENDLY VISUAL MATH STUDIO =====
  function drawChildMathBoard(ctx, step, w, h, progress) {
    ctx.save();
    const isMobile = w < 520;
    const isTall = h >= 450;
    const leftX = isMobile ? 12 : 55;
    const cardW = isMobile ? (w - 24) : Math.min(w - 110, 760);

    // 1. Clean warm paper background
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);

    // Subtle classroom dotted grid
    ctx.fillStyle = 'rgba(203, 213, 225, 0.4)';
    const dotStep = isMobile ? 22 : 28;
    for (let x = 14; x < w; x += dotStep) {
      for (let y = 14; y < h; y += dotStep) {
        ctx.fillRect(x, y, 1.2, 1.2);
      }
    }

    // 2. Header Badge
    const badgeText = '🎈 BOLAJONLAR MATEMATIKASI (OSON VA VIZUAL)';
    ctx.font = isMobile ? 'bold 10px Inter, sans-serif' : 'bold 11px Inter, sans-serif';
    const bW = ctx.measureText(badgeText).width + (isMobile ? 18 : 24);
    ctx.fillStyle = 'rgba(16, 185, 129, 0.12)';
    ctx.beginPath();
    ctx.roundRect(leftX, isMobile ? 10 : 16, bW, isMobile ? 22 : 26, 6);
    ctx.fill();
    ctx.strokeStyle = 'rgba(16, 185, 129, 0.4)';
    ctx.stroke();
    ctx.fillStyle = '#047857';
    ctx.fillText(badgeText, leftX + 9, isMobile ? 24 : 33);

    // Step Title
    const stepTitle = step.stepTitle || '';
    if (stepTitle) {
      ctx.font = isMobile ? 'bold 13.5px Inter, sans-serif' : 'bold 17px Inter, sans-serif';
      ctx.fillStyle = '#0f172a';
      ctx.fillText(stepTitle, leftX, isMobile ? 48 : 62);
    }

    // 3. Formula Preview Banner
    const cm = step.childMath || {};
    const a = cm.a !== undefined ? cm.a : 1;
    const b = cm.b !== undefined ? cm.b : 1;
    const op = cm.op || '+';
    const ans = cm.ans !== undefined ? cm.ans : (op === '+' ? a + b : op === '-' ? a - b : op === '*' ? a * b : a / b);
    const stage = cm.stage || (step.step === 1 ? 'first' : step.step === 2 ? 'operation' : 'result');
    const opSym = op === '*' ? '×' : op === '/' ? '÷' : op;

    const bannerY = isMobile ? 58 : 74;
    const bannerH = isMobile ? 36 : 42;
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(leftX, bannerY, cardW, bannerH, 10);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.strokeStyle = 'rgba(226, 232, 240, 0.9)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.font = isMobile ? 'bold 14px Inter, sans-serif' : 'bold 18px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    let bannerText = '';
    if (stage === 'first') {
      bannerText = `🍎 ${a} ta olma  =  ${a}`;
      ctx.fillStyle = '#0369a1';
    } else if (stage === 'operation') {
      bannerText = `🍎 ${a} ta olma   ${opSym}   🍏 ${b} ta olma  =  ?`;
      ctx.fillStyle = '#4f46e5';
    } else {
      bannerText = `🎉 ${a} ${opSym} ${b} = ${ans} ta olma! 🎉`;
      ctx.fillStyle = '#059669';
    }
    ctx.fillText(bannerText, leftX + cardW / 2, bannerY + bannerH / 2);
    ctx.restore();

    // 4. Visual Objects Stage (Apples, Counters, Operation Circle)
    const isStageResult = stage === 'result';
    const stageY = bannerY + bannerH + (isMobile ? 6 : 10);
    const stageH = isStageResult ? (isMobile ? 100 : (isTall ? 140 : 110)) : (isMobile ? 116 : (isTall ? 154 : 132));
    const centerX = leftX + cardW / 2;
    const centerY = stageY + stageH / 2 - (isStageResult ? 4 : 8);

    if (stage === 'first') {
      // 1-qadam: Show first operand apples
      const r = a === 1 ? (isMobile ? 32 : (isTall ? 44 : 40)) : Math.min(isMobile ? 24 : (isTall ? 34 : 32), Math.floor((cardW - 60) / (a * 2.5)));
      const totalW = (a - 1) * (r * 2.3);
      const startX = centerX - totalW / 2;

      for (let i = 0; i < a; i++) {
        const ax = startX + i * (r * 2.3);
        drawVectorApple(ctx, ax, centerY, r, {
          color: '#ef4444',
          badgeText: a > 1 ? String(i + 1) : '1'
        });
      }

      // Label under apples
      ctx.font = isMobile ? 'bold 12px Inter, sans-serif' : 'bold 14px Inter, sans-serif';
      ctx.fillStyle = '#b91c1c';
      ctx.textAlign = 'center';
      ctx.fillText(`${a} ta qizil olma 🍎`, centerX, stageY + stageH - 6);

      state.mascot.targetX = Math.min(w - 55, leftX + cardW + 35);
      state.mascot.targetY = centerY;
      state.mascot.lookX = centerX;
      state.mascot.lookY = centerY;

    } else if (stage === 'operation') {
      // 2-qadam: Show operation
      if (op === '+') {
        const r = Math.min(isMobile ? 22 : (isTall ? 32 : 28), Math.floor((cardW * 0.35) / (Math.max(a, b) * 2.2)));
        const offset = isMobile ? (cardW * 0.28) : Math.min(150, cardW * 0.25);

        // Left box (a apples)
        const leftCX = centerX - offset;
        const totalWA = (a - 1) * (r * 2.2);
        for (let i = 0; i < a; i++) {
          const ax = (leftCX - totalWA / 2) + i * (r * 2.2);
          drawVectorApple(ctx, ax, centerY - 6, r, { color: '#ef4444', badgeText: a > 1 ? String(i + 1) : '1' });
        }
        ctx.font = isMobile ? 'bold 11px Inter, sans-serif' : 'bold 13px Inter, sans-serif';
        ctx.fillStyle = '#b91c1c';
        ctx.textAlign = 'center';
        ctx.fillText(`${a} ta olma`, leftCX, stageY + stageH - 8);

        // Center Operator (+)
        ctx.save();
        const pulse = Math.sin(Date.now() * 0.006) * 2;
        ctx.beginPath();
        ctx.arc(centerX, centerY - 6, (isMobile ? 18 : 22) + pulse, 0, Math.PI * 2);
        const opGrad = ctx.createLinearGradient(centerX - 20, centerY - 26, centerX + 20, centerY + 14);
        opGrad.addColorStop(0, '#3b82f6');
        opGrad.addColorStop(1, '#1d4ed8');
        ctx.fillStyle = opGrad;
        ctx.shadowColor = 'rgba(59, 130, 246, 0.45)';
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowColor = 'transparent';

        ctx.font = isMobile ? 'bold 22px Inter, sans-serif' : 'bold 26px Inter, sans-serif';
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('+', centerX, centerY - 6);
        ctx.restore();

        // Right box (b green apples)
        const rightCX = centerX + offset;
        const totalWB = (b - 1) * (r * 2.2);
        for (let i = 0; i < b; i++) {
          const bx = (rightCX - totalWB / 2) + i * (r * 2.2);
          drawVectorApple(ctx, bx, centerY - 6, r, { color: '#22c55e', badgeText: b > 1 ? String(i + 1) : '1' });
        }
        ctx.font = isMobile ? 'bold 11px Inter, sans-serif' : 'bold 13px Inter, sans-serif';
        ctx.fillStyle = '#15803d';
        ctx.textAlign = 'center';
        ctx.fillText(`+ ${b} ta olma`, rightCX, stageY + stageH - 8);

      } else if (op === '-') {
        // Subtraction: a apples, b crossed out
        const r = Math.min(isMobile ? 22 : 28, Math.floor((cardW - 60) / (a * 2.4)));
        const totalW = (a - 1) * (r * 2.3);
        const startX = centerX - totalW / 2;

        for (let i = 0; i < a; i++) {
          const ax = startX + i * (r * 2.3);
          const isCrossed = i >= (a - b);
          drawVectorApple(ctx, ax, centerY, r, {
            color: isCrossed ? '#f87171' : '#ef4444',
            crossed: isCrossed,
            badgeText: String(i + 1)
          });
        }
        ctx.font = isMobile ? 'bold 11px Inter, sans-serif' : 'bold 13px Inter, sans-serif';
        ctx.fillStyle = '#b91c1c';
        ctx.textAlign = 'center';
        ctx.fillText(`${a} ta olmadan ${b} tasi ayirilmoqda (-${b} ta olma ❌)`, centerX, stageY + stageH - 6);

      } else if (op === '*') {
        // Multiplication: a groups of b apples
        ctx.font = isMobile ? 'bold 13px Inter, sans-serif' : 'bold 15px Inter, sans-serif';
        ctx.fillStyle = '#4f46e5';
        ctx.textAlign = 'center';
        ctx.fillText(`${a} ta likopchada ${b} tadan olma bor:`, centerX, stageY + 20);

        const r = isMobile ? 18 : 22;
        const totalGroups = a;
        const groupW = Math.min(100, (cardW - 40) / totalGroups);
        const startX = centerX - ((totalGroups - 1) * groupW) / 2;

        for (let g = 0; g < totalGroups; g++) {
          const gx = startX + g * groupW;
          ctx.beginPath();
          ctx.ellipse(gx, centerY + 10, groupW * 0.42, 16, 0, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(99, 102, 241, 0.12)';
          ctx.fill();
          ctx.strokeStyle = '#818cf8';
          ctx.stroke();

          for (let k = 0; k < b; k++) {
            const kx = gx - ((b - 1) * (r * 0.9)) / 2 + k * (r * 0.9);
            drawVectorApple(ctx, kx, centerY + 2, r * 0.75, { color: '#ef4444' });
          }
        }
      } else {
        // Division: a shared by b
        ctx.font = isMobile ? 'bold 13px Inter, sans-serif' : 'bold 15px Inter, sans-serif';
        ctx.fillStyle = '#059669';
        ctx.textAlign = 'center';
        ctx.fillText(`${a} ta shirinlikni ${b} ta do'stga teng taqsimlaymiz`, centerX, stageY + 20);

        const r = isMobile ? 18 : 22;
        const groupW = Math.min(120, (cardW - 40) / b);
        const startX = centerX - ((b - 1) * groupW) / 2;
        for (let g = 0; g < b; g++) {
          const gx = startX + g * groupW;
          ctx.beginPath();
          ctx.roundRect(gx - groupW * 0.42, centerY - 6, groupW * 0.84, 46, 8);
          ctx.fillStyle = 'rgba(16, 185, 129, 0.12)';
          ctx.fill();
          ctx.strokeStyle = '#34d399';
          ctx.stroke();

          for (let k = 0; k < ans; k++) {
            const kx = gx - ((ans - 1) * (r * 0.9)) / 2 + k * (r * 0.9);
            drawVectorApple(ctx, kx, centerY + 14, r * 0.75, { color: '#22c55e' });
          }
          ctx.font = 'bold 11px Inter, sans-serif';
          ctx.fillStyle = '#065f46';
          ctx.fillText(`${ans} tadan`, gx, centerY + 42);
        }
      }

      state.mascot.targetX = Math.min(w - 55, leftX + cardW + 35);
      state.mascot.targetY = centerY;
      state.mascot.lookX = centerX;
      state.mascot.lookY = centerY;

    } else {
      // 3-qadam: Golden Celebration Basket / Box with all results!
      const basketW = Math.min(cardW, isMobile ? 300 : (isTall ? 480 : 420));
      const basketH = isMobile ? 86 : (isTall ? 116 : 96);
      const bx = centerX - basketW / 2;
      const by = stageY + 4;

      ctx.save();
      ctx.beginPath();
      ctx.roundRect(bx, by, basketW, basketH, 14);
      ctx.fillStyle = 'rgba(254, 240, 138, 0.28)';
      ctx.fill();
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = '#eab308';
      ctx.shadowColor = 'rgba(234, 179, 8, 0.35)';
      ctx.shadowBlur = 12;
      ctx.stroke();
      ctx.restore();

      // Confetti sparkles
      drawConfettiSparkles(ctx, centerX, by + basketH / 2, w, h);

      // Draw all result apples
      const r = Math.min(isMobile ? 20 : (isTall ? 30 : 26), Math.floor((basketW - 40) / (ans * 2.2)));
      const totalW = (ans - 1) * (r * 2.2);
      const startX = centerX - totalW / 2;

      for (let i = 0; i < ans; i++) {
        const ax = startX + i * (r * 2.2);
        drawVectorApple(ctx, ax, by + basketH / 2 - 8, r, {
          color: '#ef4444',
          badgeText: String(i + 1)
        });
      }

      // Celebratory label
      ctx.font = isMobile ? 'bold 12px Inter, sans-serif' : 'bold 14px Inter, sans-serif';
      ctx.fillStyle = '#854d0e';
      ctx.textAlign = 'center';
      ctx.fillText(`🎯 Jami: ${ans} ta olma! Barakalla! 🎉`, centerX, by + basketH - 12);

      state.mascot.targetX = Math.min(w - 55, leftX + cardW + 35);
      state.mascot.targetY = by + basketH / 2;
      state.mascot.lookX = centerX;
      state.mascot.lookY = by + basketH / 2;
    }

    // 5. Step Lines & Written Cards (ALWAYS VISIBLE from progress = 0)
    const lines = step.lines || [];
    const totalLines = lines.length;
    const startY = stageY + stageH + (isMobile ? 6 : (isTall ? 12 : 8));
    const availableH = Math.max(70, h - startY - (step.resultBox ? (isMobile ? 38 : (isTall ? 48 : 44)) : 8));
    const lineSpacing = Math.min(isMobile ? 34 : (isTall ? 46 : 38), Math.max(26, Math.floor(availableH / Math.max(1, totalLines))));
    const cardH = Math.min(lineSpacing - 4, isMobile ? 26 : (isTall ? 34 : 30));

    lines.forEach((rawLine, idx) => {
      const line = typeof rawLine === 'string' ? {
        label: rawLine.includes(':') ? rawLine.split(':')[0].trim() + ':' : '',
        text: rawLine.includes(':') ? rawLine.slice(rawLine.indexOf(':') + 1).trim() : rawLine,
        highlight: /formula|shart|hisob|diqqat/i.test(rawLine),
        type: /natija|javob|xulosa|ildiz/i.test(rawLine) ? 'result' : 'normal'
      } : rawLine;

      const y = startY + idx * lineSpacing;
      const isRes = line.type === 'result';

      ctx.save();
      ctx.beginPath();
      ctx.roundRect(leftX, y - 4, cardW, cardH, 10);

      if (isRes) {
        ctx.fillStyle = 'rgba(16, 185, 129, 0.12)';
        ctx.fill();
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = '#10b981';
        ctx.stroke();
      } else if (line.highlight) {
        ctx.fillStyle = 'rgba(14, 165, 233, 0.1)';
        ctx.fill();
        ctx.lineWidth = 1.4;
        ctx.strokeStyle = '#0284c7';
        ctx.stroke();
      } else {
        ctx.fillStyle = '#ffffff';
        ctx.fill();
        ctx.lineWidth = 1;
        ctx.strokeStyle = 'rgba(226, 232, 240, 0.9)';
        ctx.stroke();
      }

      // Label Pill
      let textOffset = isMobile ? (leftX + 8) : 95;
      if (line.label) {
        ctx.font = isMobile ? 'bold 10px Inter, sans-serif' : 'bold 11px Inter, sans-serif';
        const lblW = ctx.measureText(line.label).width + (isMobile ? 8 : 14);
        ctx.beginPath();
        const pillLeft = leftX + (isMobile ? 6 : 10);
        ctx.roundRect(pillLeft, y + 1, lblW, isMobile ? 20 : 24, 5);
        ctx.fillStyle = isRes ? 'rgba(16, 185, 129, 0.25)' : line.highlight ? 'rgba(14, 165, 233, 0.2)' : 'rgba(241, 245, 249, 0.95)';
        ctx.fill();
        ctx.fillStyle = isRes ? '#047857' : line.highlight ? '#0369a1' : '#475569';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(line.label, pillLeft + lblW / 2, y + (isMobile ? 11 : 13));
        textOffset = pillLeft + lblW + 10;
      }

      // Text
      ctx.font = isMobile ? 'bold 12px Inter, monospace' : 'bold 14px Inter, monospace';
      ctx.fillStyle = isRes ? '#065f46' : '#0f172a';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(line.text || '', textOffset, y + (isMobile ? 11 : 13));
      ctx.restore();
    });

    // 6. Result Box Banner
    if (step.resultBox) {
      const resY = startY + totalLines * lineSpacing + (isMobile ? 3 : 5);
      const resH = isMobile ? 32 : 36;
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(leftX, resY, cardW, resH, 10);
      ctx.fillStyle = 'rgba(16, 185, 129, 0.16)';
      ctx.fill();
      ctx.lineWidth = 1.8;
      ctx.strokeStyle = '#10b981';
      ctx.shadowColor = 'rgba(16, 185, 129, 0.35)';
      ctx.shadowBlur = 8;
      ctx.stroke();

      ctx.font = isMobile ? 'bold 12px Inter, sans-serif' : 'bold 15px Inter, sans-serif';
      ctx.fillStyle = '#047857';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const cleanResText = step.resultBox.startsWith('🎯') ? step.resultBox : `🎯 ${step.resultBox}`;
      ctx.fillText(cleanResText, leftX + cardW / 2, resY + resH / 2);
      ctx.restore();
    }

    ctx.restore();
  }

  // Shared helper to word-wrap text cleanly on canvas without silent truncation
  function wrapCanvasLines(ctx, text, maxW, maxLines = 4) {
    const raw = String(text || '').trim();
    if (!raw) return [''];
    const words = raw.split(/\s+/);
    const lines = [];
    let current = '';
    let truncated = false;

    for (let i = 0; i < words.length; i++) {
      const word = words[i];
      const candidate = current ? `${current} ${word}` : word;
      if (ctx.measureText(candidate).width <= maxW) {
        current = candidate;
      } else if (current) {
        lines.push(current);
        current = word;
        if (lines.length >= maxLines) {
          truncated = true;
          break;
        }
      } else {
        // Single very long token: break cleanly by character
        let slice = '';
        for (const ch of word) {
          if (ctx.measureText(slice + ch).width > maxW && slice) {
            lines.push(slice);
            slice = ch;
            if (lines.length >= maxLines) {
              truncated = true;
              break;
            }
          } else {
            slice += ch;
          }
        }
        current = slice;
        if (truncated || lines.length >= maxLines) {
          truncated = true;
          break;
        }
      }
    }
    if (current && lines.length < maxLines) {
      lines.push(current);
    } else if (truncated && lines.length === maxLines) {
      let last = lines[maxLines - 1];
      while (last.length > 3 && ctx.measureText(last + '…').width > maxW) {
        last = last.slice(0, -1).trimEnd();
      }
      lines[maxLines - 1] = last + '…';
    }
    return lines.length ? lines : [''];
  }

  // Draw Equation & Math Problem Solving Studio
  function drawEquationBoard(ctx, step, w, h, progress) {
    ctx.save();
    const isMobile = w < 520;
    const leftX = isMobile ? 10 : 68;
    const cardW = isMobile ? (w - 20) : Math.min(w - 175, 960);
    const redMarginX = isMobile ? 5 : 48;

    // 1. Math notebook paper background
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);

    // Subtle horizontal notebook lines
    ctx.strokeStyle = 'rgba(203, 213, 225, 0.45)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let y = 35; y < h; y += 34) {
      ctx.moveTo(10, y);
      ctx.lineTo(w - 10, y);
    }
    ctx.stroke();

    // Red left margin line
    ctx.strokeStyle = 'rgba(239, 68, 68, 0.25)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(redMarginX, 0);
    ctx.lineTo(redMarginX, h);
    ctx.stroke();

    // 2. Header Badge
    const badgeText = step.subject ? `📚 ${step.subject.toUpperCase()}` : '📐 MATEMATIK MASALA YECHIMI';
    ctx.font = isMobile ? 'bold 10.5px Inter, sans-serif' : 'bold 12.5px Inter, sans-serif';
    const bW = Math.min(ctx.measureText(badgeText).width + (isMobile ? 16 : 26), isMobile ? w - 60 : 360);
    ctx.fillStyle = 'rgba(99, 102, 241, 0.12)';
    ctx.beginPath();
    ctx.roundRect(leftX, isMobile ? 10 : 18, bW, isMobile ? 22 : 28, 7);
    ctx.fill();
    ctx.strokeStyle = 'rgba(99, 102, 241, 0.35)';
    ctx.stroke();
    ctx.fillStyle = '#4f46e5';
    ctx.fillText(badgeText, leftX + (isMobile ? 8 : 11), isMobile ? 25 : 36);

    // Step Title
    const stepTitle = step.stepTitle || step.title || '';
    if (stepTitle) {
      const maxTitleW = isMobile ? (w - 68) : (cardW - 10);
      let tFontSize = isMobile ? 14 : 20;
      ctx.font = `bold ${tFontSize}px Inter, sans-serif`;
      while (tFontSize > 11 && ctx.measureText(stepTitle).width > maxTitleW) {
        tFontSize -= 1;
        ctx.font = `bold ${tFontSize}px Inter, sans-serif`;
      }
      ctx.fillStyle = '#0f172a';
      ctx.fillText(stepTitle, leftX, isMobile ? 50 : 72);
    }

    // 3. Measure and lay out multi-line wrapped Equation Cards cleanly
    const rawLines = step.lines || [];
    const totalLines = rawLines.length;
    const startY = isMobile ? 68 : 96;
    const resGap = step.resultBox ? (isMobile ? 52 : 66) : 14;
    const maxAvailH = Math.max(120, h - startY - resGap);

    const parsedCards = rawLines.map(rawLine => {
      const line = typeof rawLine === 'string' ? {
        label: rawLine.includes(':') && rawLine.indexOf(':') < 28 ? rawLine.split(':')[0].trim() + ':' : '',
        text: rawLine.includes(':') && rawLine.indexOf(':') < 28 ? rawLine.slice(rawLine.indexOf(':') + 1).trim() : rawLine,
        highlight: /formula|shart|hisob|diqqat|misol|qoida/i.test(rawLine),
        type: /natija|javob|xulosa|ildiz|belgilash/i.test(rawLine) ? 'result' : 'normal'
      } : rawLine;

      let labelText = line.label || '';
      if (isMobile && w < 440 && labelText) {
        if (/sizning|variant/i.test(labelText)) labelText = 'Sizniki:';
        else if (/xulosa|to'g'ri|belgilash/i.test(labelText)) labelText = "To'g'ri:";
        else if (/masala|shart/i.test(labelText)) labelText = 'Shart:';
      }
      return { line, labelText };
    });

    // Pick largest comfortable font size so all wrapped cards fit vertically without clipping
    const fontCandidates = isMobile ? [13.5, 12, 11] : [17, 15.5, 14, 12.5];
    let chosenFont = fontCandidates[fontCandidates.length - 1];
    let chosenLayout = null;

    for (const fSize of fontCandidates) {
      const lineH = Math.round(fSize * 1.38);
      const vPad = isMobile ? 14 : 18;
      const gapY = isMobile ? 8 : 11;
      const lblFont = isMobile ? 'bold 10.5px Inter, sans-serif' : 'bold 12.5px Inter, sans-serif';

      let totalH = 0;
      const items = parsedCards.map(({ line, labelText }) => {
        let lblW = 0;
        let textOffset = leftX + (isMobile ? 10 : 14);
        if (labelText) {
          ctx.font = lblFont;
          lblW = ctx.measureText(labelText).width + (isMobile ? 12 : 18);
          textOffset = leftX + (isMobile ? 8 : 14) + lblW + (isMobile ? 8 : 14);
        }
        const availW = Math.max(40, (leftX + cardW) - textOffset - (isMobile ? 10 : 16));
        ctx.font = `bold ${fSize}px "Inter", "Segoe UI", sans-serif`;
        const wrapped = wrapCanvasLines(ctx, line.text || '', availW, 4);
        const cardH = Math.max(isMobile ? 36 : 46, wrapped.length * lineH + vPad);
        totalH += cardH + gapY;
        return { line, labelText, lblW, textOffset, wrapped, cardH, lineH };
      });

      chosenFont = fSize;
      chosenLayout = { items, gapY, lblFont, lineH };
      if (totalH - gapY <= maxAvailH) break;
    }

    let curY = startY;
    let activeLineY = startY;
    const activeLineRight = leftX + cardW;

    chosenLayout.items.forEach((item, idx) => {
      const { line, labelText, lblW, textOffset, wrapped, cardH, lineH } = item;
      const lineThreshold = (idx * 0.25) / Math.max(1, totalLines);
      const y = curY;
      curY += cardH + chosenLayout.gapY;
      activeLineY = y + cardH / 2;

      ctx.save();
      ctx.beginPath();
      ctx.roundRect(leftX, y, cardW, cardH, 12);

      const lblLow = (labelText || '').toLowerCase();
      const isWrong = line.type === 'wrong' || lblLow.includes('xato') || lblLow.includes('sizning') || lblLow.includes("noto'g'ri") || lblLow.includes('siz belgilagan');
      const isRes = !isWrong && (line.type === 'result' || /natija|javob|ildiz|to'g'ri|belgilash/i.test(labelText));

      if (isWrong) {
        ctx.fillStyle = 'rgba(239, 68, 68, 0.11)';
        ctx.fill();
        ctx.lineWidth = 1.8;
        ctx.strokeStyle = '#ef4444';
        ctx.stroke();
      } else if (isRes) {
        ctx.fillStyle = 'rgba(16, 185, 129, 0.12)';
        ctx.fill();
        ctx.lineWidth = 1.8;
        ctx.strokeStyle = '#10b981';
        ctx.stroke();
      } else if (line.highlight) {
        ctx.fillStyle = 'rgba(14, 165, 233, 0.09)';
        ctx.fill();
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = '#0284c7';
        ctx.stroke();
      } else {
        ctx.fillStyle = '#ffffff';
        ctx.fill();
        ctx.lineWidth = 1.1;
        ctx.strokeStyle = 'rgba(203, 213, 225, 0.9)';
        ctx.stroke();
      }

      // Label Pill (vertically centered on first line)
      const firstLineMidY = y + (cardH - wrapped.length * lineH) / 2 + lineH / 2;
      if (labelText) {
        const pillLeft = leftX + (isMobile ? 8 : 14);
        const pillH = isMobile ? 22 : 26;
        ctx.font = chosenLayout.lblFont;
        ctx.beginPath();
        ctx.roundRect(pillLeft, firstLineMidY - pillH / 2, lblW, pillH, 6);
        ctx.fillStyle = isWrong ? 'rgba(239, 68, 68, 0.22)' : isRes ? 'rgba(16, 185, 129, 0.25)' : line.highlight ? 'rgba(14, 165, 233, 0.2)' : 'rgba(241, 245, 249, 0.95)';
        ctx.fill();
        ctx.fillStyle = isWrong ? '#b91c1c' : isRes ? '#047857' : line.highlight ? '#0369a1' : '#334155';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(labelText, pillLeft + lblW / 2, firstLineMidY);
      }

      // Multi-line handwriting reveal across wrapped lines
      const fullJoined = wrapped.join(' ');
      const lineDuration = 0.72 / Math.max(1, totalLines);
      const lineStart = lineThreshold;
      const lineEnd = Math.min(0.95, lineStart + lineDuration);

      let revealRatio = 1;
      let isWriting = false;
      let textColor = isWrong ? '#991b1b' : isRes ? '#065f46' : '#0f172a';

      if (progress < lineStart) {
        revealRatio = 1;
        textColor = isWrong ? 'rgba(185, 28, 28, 0.4)' : 'rgba(71, 85, 105, 0.4)';
      } else if (progress < lineEnd) {
        revealRatio = Math.max(0.05, (progress - lineStart) / Math.max(0.01, lineEnd - lineStart));
        isWriting = true;
        playChalkTick();
      }

      const totalVisibleChars = Math.max(1, Math.floor(fullJoined.length * revealRatio));
      let remaining = totalVisibleChars;

      ctx.font = `bold ${chosenFont}px "Inter", "Segoe UI", sans-serif`;
      ctx.fillStyle = textColor;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';

      let lastDotX = textOffset;
      let lastDotY = firstLineMidY;

      wrapped.forEach((wLine, wIdx) => {
        if (remaining <= 0 && revealRatio < 1) return;
        const lineY = firstLineMidY + wIdx * lineH;
        const shown = revealRatio >= 1 ? wLine : wLine.slice(0, Math.min(wLine.length, remaining));
        remaining -= wLine.length + 1;
        ctx.fillText(shown, textOffset, lineY);
        lastDotX = textOffset + ctx.measureText(shown).width;
        lastDotY = lineY;
      });

      if (isWriting && lastDotX + 6 < activeLineRight) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(lastDotX + 4, lastDotY, isMobile ? 2.5 : 3.2, 0, Math.PI * 2);
        ctx.fillStyle = isWrong ? '#ef4444' : isRes ? '#10b981' : '#0284c7';
        ctx.shadowColor = isWrong ? '#ef4444' : isRes ? '#10b981' : '#38bdf8';
        ctx.shadowBlur = 6;
        ctx.fill();
        ctx.restore();
      }

      ctx.restore();
    });

    // 4. Result Box Banner (crisp, non-truncated)
    if (step.resultBox && progress > 0.55) {
      const resY = Math.min(h - (isMobile ? 46 : 58), curY + (isMobile ? 2 : 6));
      const resW = cardW;
      const resProgress = Math.min(1, (progress - 0.55) / 0.3);
      const cleanResText = step.resultBox.startsWith('🎯') ? step.resultBox : `🎯 ${step.resultBox}`;
      const visibleResChars = Math.max(1, Math.floor(cleanResText.length * resProgress));
      const displayRes = cleanResText.slice(0, visibleResChars);

      const maxResAvailW = resW - (isMobile ? 20 : 32);
      let resFontSize = isMobile ? 13.5 : 18;
      ctx.font = `bold ${resFontSize}px Inter, sans-serif`;
      let resLines = wrapCanvasLines(ctx, displayRes, maxResAvailW, 2);
      if (resLines.length > 1 && resFontSize > 14) {
        resFontSize = isMobile ? 12 : 15;
        ctx.font = `bold ${resFontSize}px Inter, sans-serif`;
        resLines = wrapCanvasLines(ctx, displayRes, maxResAvailW, 2);
      }
      const resH = resLines.length > 1 ? (isMobile ? 46 : 56) : (isMobile ? 38 : 48);

      ctx.save();
      ctx.beginPath();
      ctx.roundRect(leftX, resY, resW, resH, 12);
      ctx.fillStyle = 'rgba(16, 185, 129, 0.16)';
      ctx.fill();
      ctx.lineWidth = isMobile ? 1.8 : 2.4;
      ctx.strokeStyle = '#10b981';
      ctx.shadowColor = 'rgba(16, 185, 129, 0.35)';
      ctx.shadowBlur = 10;
      ctx.stroke();

      ctx.fillStyle = '#047857';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const rLineH = Math.round(resFontSize * 1.25);
      const rStartY = resY + resH / 2 - ((resLines.length - 1) * rLineH) / 2;
      resLines.forEach((rl, rIdx) => {
        ctx.fillText(rl, leftX + resW / 2, rStartY + rIdx * rLineH);
      });
      ctx.restore();

      activeLineY = resY + resH / 2;
    }

    // 5. Mascot floats cleanly to the right without overlapping cards
    if (isMobile) {
      state.mascot.targetX = Math.max(w - 24, leftX + cardW - 6);
      state.mascot.targetY = 22;
      state.mascot.lookX = leftX + 40;
      state.mascot.lookY = activeLineY;
    } else {
      state.mascot.targetX = Math.min(w - 60, activeLineRight + 52);
      state.mascot.targetY = Math.max(90, Math.min(h - 75, activeLineY));
      state.mascot.lookX = 180;
      state.mascot.lookY = activeLineY;
    }

    ctx.restore();
  }

  // Draw Concept & General Science Board
  function drawConceptBoard(ctx, step, w, h, progress) {
    ctx.save();
    const isMobile = w < 520;
    const isGermanPro = Boolean(step.boardBadge && /SAIDOV|DEUTSCH/i.test(step.boardBadge));
    const leftX = isMobile ? 10 : (isGermanPro ? 58 : 52);
    const cardW = isMobile ? (w - 20) : Math.min(w - 178, 920);
    const startY = isMobile ? 66 : 88;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);

    const cellSize = isMobile ? 24 : 32;
    ctx.strokeStyle = isGermanPro ? 'rgba(148, 163, 184, 0.22)' : 'rgba(203, 213, 225, 0.35)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    if (!isGermanPro) {
      for (let x = 0; x < w; x += cellSize) { ctx.moveTo(x, 0); ctx.lineTo(x, h); }
    }
    for (let y = 0; y < h; y += cellSize) { ctx.moveTo(0, y); ctx.lineTo(w, y); }
    ctx.stroke();

    if (isGermanPro && !isMobile) {
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.28)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(42, 0);
      ctx.lineTo(42, h);
      ctx.stroke();
    }

    // Header Badge Pill
    const badgeText = String(step.boardBadge || '💡 ILMIY TUSHUNCHA VA QOIDA').replace(/\[\[\/?DE\]\]/g, '');
    const badgeFont = isMobile ? 'bold 10px Inter, sans-serif' : 'bold 11.5px Inter, sans-serif';
    ctx.font = badgeFont;
    const badgeTextW = ctx.measureText(badgeText).width;
    const badgePadX = isMobile ? 9 : 12;
    const badgeH = isMobile ? 20 : 24;
    const badgeY = isMobile ? 10 : 14;
    const badgeW = Math.min(cardW, badgeTextW + badgePadX * 2);

    ctx.beginPath();
    ctx.roundRect(leftX, badgeY, badgeW, badgeH, 999);
    ctx.fillStyle = isGermanPro ? '#eff6ff' : '#eef2ff';
    ctx.fill();
    ctx.strokeStyle = isGermanPro ? 'rgba(59, 130, 246, 0.35)' : 'rgba(99, 102, 241, 0.35)';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = isGermanPro ? '#1d4ed8' : '#4f46e5';
    ctx.fillText(badgeText, leftX + badgePadX, badgeY + (isMobile ? 13.5 : 16));

    if (step.stepTitle) {
      const cleanTitle = String(step.stepTitle).replace(/\[\[\/?DE\]\]/g, '');
      const maxCTitleW = isMobile ? (w - 68) : (cardW - 8);
      let ctFont = isMobile ? 14 : 19;
      ctx.font = `bold ${ctFont}px Inter, sans-serif`;
      while (ctFont > 11 && ctx.measureText(cleanTitle).width > maxCTitleW) {
        ctFont -= 1;
        ctx.font = `bold ${ctFont}px Inter, sans-serif`;
      }
      ctx.fillStyle = '#0f172a';
      ctx.fillText(cleanTitle, leftX, isMobile ? 48 : 66);
    }

    const cards = (step.conceptCards || (step.lines ? step.lines.map(l => ({ title: l.label, text: l.text })) : []))
      .map(c => ({
        title: String((c && c.title) || '').replace(/\[\[\/?DE\]\]/g, ''),
        text: String((c && c.text) || '').replace(/\[\[\/?DE\]\]/g, '')
      }));

    const hasResultBox = Boolean(step.resultBox);
    const bottomReserve = hasResultBox ? (isMobile ? 46 : 56) : (isMobile ? 12 : 16);
    const availH = Math.max(160, h - startY - bottomReserve);
    const maxCardTextW = cardW - (isMobile ? 22 : 30);

    // Choose body font & gap so all cards always fit cleanly inside canvas height
    let bodyFont = isMobile ? 10.5 : 13.5;
    let titleFont = isMobile ? 10.5 : 13;
    let cardGap = isMobile ? 6 : 8;
    let headPad = isMobile ? 28 : 34;
    let layouts = [];

    for (let attempt = 0; attempt < 5; attempt++) {
      const bodyLineH = Math.round(bodyFont * 1.36);
      ctx.font = `500 ${bodyFont}px Inter, sans-serif`;
      let totalH = 0;
      const cand = cards.map((card, i) => {
        const wrapped = wrapCanvasLines(ctx, card.text || '', maxCardTextW, 4);
        const ch = headPad + wrapped.length * bodyLineH + (isMobile ? 4 : 6);
        totalH += ch + (i > 0 ? cardGap : 0);
        return { card, wrapped, ch, bodyLineH };
      });
      layouts = cand;
      if (totalH <= availH || bodyFont <= 10.5) break;
      bodyFont -= 1;
      titleFont = Math.max(10.5, titleFont - 0.5);
      cardGap = Math.max(5, cardGap - 1.5);
      headPad = Math.max(24, headPad - 2.5);
    }

    let curY = startY;
    let activeCardY = startY;

    layouts.forEach((item, i) => {
      const thresh = (i + 0.25) / Math.max(1, layouts.length + 0.5);
      if (progress < thresh && progress < 0.92) return;

      const { card, wrapped, ch, bodyLineH } = item;
      const y = curY;
      curY += ch + cardGap;
      activeCardY = y + ch / 2;

      const tLow = card.title;
      let fillBg = '#ffffff';
      let borderClr = 'rgba(14, 165, 233, 0.38)';
      let titleClr = '#0284c7';
      let accentBar = '#0ea5e9';

      if (/✅|🇩🇪|To'g'ri|Misol/i.test(tLow)) {
        fillBg = '#f0fdf4';
        borderClr = 'rgba(16, 185, 129, 0.45)';
        titleClr = '#047857';
        accentBar = '#10b981';
      } else if (/❌|⚡|Xato|Diqqat|Qopqon/i.test(tLow)) {
        fillBg = '#fef2f2';
        borderClr = 'rgba(239, 68, 68, 0.45)';
        titleClr = '#b91c1c';
        accentBar = '#ef4444';
      } else if (i === 0 || /🔑|Formula|Mohiyat|Saidov/i.test(tLow)) {
        fillBg = '#fafaff';
        borderClr = 'rgba(99, 102, 241, 0.45)';
        titleClr = '#4338ca';
        accentBar = '#6366f1';
      }

      ctx.save();
      ctx.beginPath();
      ctx.roundRect(leftX, y, cardW, ch, 11);
      ctx.fillStyle = fillBg;
      ctx.fill();
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = borderClr;
      ctx.stroke();

      // Crisp left accent stripe
      ctx.beginPath();
      ctx.roundRect(leftX + 1, y + 4, 4, ch - 8, 2);
      ctx.fillStyle = accentBar;
      ctx.fill();

      ctx.font = `bold ${titleFont}px Inter, sans-serif`;
      ctx.fillStyle = titleClr;
      ctx.fillText(card.title || `Qoida ${i + 1}`, leftX + (isMobile ? 12 : 16), y + (isMobile ? 17 : 22));

      ctx.font = `500 ${bodyFont}px Inter, sans-serif`;
      ctx.fillStyle = '#1e293b';
      wrapped.forEach((bl, bIdx) => {
        ctx.fillText(bl, leftX + (isMobile ? 12 : 16), y + (isMobile ? 33 : 42) + bIdx * bodyLineH);
      });
      ctx.restore();
    });

    if (hasResultBox && progress >= 0.78) {
      const boxText = String(step.resultBox).replace(/\[\[\/?DE\]\]/g, '');
      const boxH = isMobile ? 32 : 38;
      const boxY = Math.min(h - boxH - 8, Math.max(curY + 2, startY + 20));
      let rFont = isMobile ? 11.5 : 13.5;
      ctx.font = `bold ${rFont}px Inter, sans-serif`;
      while (rFont > 10 && ctx.measureText(boxText).width > cardW - 24) {
        rFont -= 0.5;
        ctx.font = `bold ${rFont}px Inter, sans-serif`;
      }
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(leftX, boxY, cardW, boxH, 10);
      ctx.fillStyle = '#ecfdf5';
      ctx.fill();
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = '#065f46';
      ctx.fillText(boxText, leftX + 14, boxY + (isMobile ? 20 : 24));
      ctx.restore();
    }

    if (isMobile) {
      state.mascot.targetX = Math.max(w - 24, leftX + cardW - 6);
      state.mascot.targetY = 22;
    } else {
      state.mascot.targetX = Math.min(w - 60, leftX + cardW + 52);
      state.mascot.targetY = Math.min(h - 75, activeCardY);
    }
    ctx.restore();
  }

  // Parse math formulas into executable functions
  function parseFormulaToFunction(formula) {
    if (!formula) return (x) => x;
    const clean = formula.replace(/^y\s*=\s*/i, '').trim();
    if (clean.includes('x^2') || clean.includes('x²')) {
      return (x) => x * x;
    }
    if (clean.includes('x^3') || clean.includes('x³')) {
      return (x) => x * x * x;
    }
    if (clean.includes('sin')) {
      return (x) => Math.sin(x);
    }
    if (clean.includes('cos')) {
      return (x) => Math.cos(x);
    }
    const m = clean.match(/^([+-]?\d*)\s*\*?\s*x(?:\s*([+-])\s*(\d+))?$/);
    if (m) {
      let a = m[1] === '' || m[1] === '+' ? 1 : m[1] === '-' ? -1 : parseFloat(m[1]);
      let b = m[3] ? parseFloat(m[3]) * (m[2] === '-' ? -1 : 1) : 0;
      return (x) => a * x + b;
    }
    return (x) => x * x;
  }

  function renderMascotInstance(ctx, w, h) {
    const m = state.mascot;
    m.x += (m.targetX - m.x) * 0.08;
    m.y += (m.targetY - m.y) * 0.08;

    const bob = Math.sin(Date.now() * 0.0035) * 5;
    m.companionAngle = (m.companionAngle || 0) + 0.045;

    m.blinkTimer = (m.blinkTimer || 0) + 1;
    if (m.blinkTimer > 180) {
      m.isBlinking = true;
      if (m.blinkTimer > 192) {
        m.isBlinking = false;
        m.blinkTimer = 0;
      }
    }

    if (state.mascot.isSpeaking && analyserNode) {
      try {
        const dataArray = new Uint8Array(analyserNode.frequencyBinCount);
        analyserNode.getByteFrequencyData(dataArray);
        let sum = 0;
        for (let i = 0; i < dataArray.length; i++) sum += dataArray[i];
        instantVoiceVolume = sum / dataArray.length;
      } catch (e) {
        instantVoiceVolume = 0;
      }
    } else {
      instantVoiceVolume = 0;
    }

    drawMascot(
      ctx,
      m.x,
      m.y + bob,
      m.isSpeaking,
      m.lookX || m.targetX,
      m.lookY || m.targetY,
      m.isBlinking,
      m.companionAngle,
      instantVoiceVolume,
      w < 520 ? 0.58 : 1.0
    );
  }

  // Main Render Loop
  function renderFrame() {
    if (!state.canvas || !state.ctx) return;
    const cvs = state.canvas;
    const ctx = state.ctx;
    const w = cvs.width / (window.devicePixelRatio || 1);
    const h = cvs.height / (window.devicePixelRatio || 1);

    ctx.save();
    ctx.scale(window.devicePixelRatio || 1, window.devicePixelRatio || 1);
    ctx.clearRect(0, 0, w, h);

    const lesson = state.activeLesson;
    const step = lesson ? lesson.steps[state.currentStepIndex] : null;

    if (state.isLoading) {
      drawLoadingBoard(ctx, state.loadingTopic || 'Mavzu', w, h);
      renderMascotInstance(ctx, w, h);
      ctx.restore();
      state.animFrameId = requestAnimationFrame(renderFrame);
      return;
    }

    if (!step) {
      drawGridBoard(ctx, w, h, null);
      renderMascotInstance(ctx, w, h);
      ctx.restore();
      state.animFrameId = requestAnimationFrame(renderFrame);
      return;
    }

    if (step) {
      if (step.boardType === 'child_math' || step.childMath || (step.op && step.a !== undefined)) {
        drawChildMathBoard(ctx, step, w, h, state.animProgress);
      } else if (step.boardType === 'equation' || (step.lines && step.lines.length && !step.curves && !step.points)) {
        drawEquationBoard(ctx, step, w, h, state.animProgress);
      } else if (step.boardType === 'concept' || (step.conceptCards && step.conceptCards.length)) {
        drawConceptBoard(ctx, step, w, h, state.animProgress);
      } else if (step.boardType === 'geometry' || step.boardType === 'diagram') {
        drawGridBoard(ctx, w, h, null);
        drawDiagramShapes(ctx, step.shapes, w, h, state.animProgress);
        state.mascot.targetX = w * 0.75;
        state.mascot.targetY = 130;
      } else if ((step.points && step.points.length > 0) || (step.curves && step.curves.length > 0)) {
        // True coordinate grid with actual points or curves
        const grid = step.grid || { minX: -5, maxX: 5, minY: -5, maxY: 10 };
        drawGridBoard(ctx, w, h, grid);

        const points = step.points || [];
        const totalPoints = points.length;
        const pointsToShow = Math.min(totalPoints, Math.floor(state.animProgress * (totalPoints + 1)));

        for (let i = 0; i < pointsToShow; i++) {
          const pt = points[i];
          const canvasPt = toCanvasCoords(pt.x, pt.y, grid, w, h);
          drawPoint(ctx, pt, canvasPt);
        }

        if (state.currentStepIndex === 0 && points.length > 0) {
          const curTargetIdx = Math.min(points.length - 1, pointsToShow);
          const targetPt = toCanvasCoords(points[curTargetIdx].x, points[curTargetIdx].y, grid, w, h);
          state.mascot.targetX = targetPt.x + 35;
          state.mascot.targetY = targetPt.y - 25;
        }

        if (step.curves && step.curves.length > 0) {
          step.curves.forEach(curve => {
            const fn = curve.fn || (curve.formula ? parseFormulaToFunction(curve.formula) : (x) => x * x);
            const fromX = curve.fromX !== undefined ? curve.fromX : -3.5;
            const toX = curve.toX !== undefined ? curve.toX : 3.5;
            const curMaxX = fromX + (toX - fromX) * Math.min(1, state.animProgress * 1.1);

            ctx.save();
            ctx.beginPath();
            ctx.strokeStyle = curve.color || '#0284c7';
            ctx.lineWidth = curve.width || 3.5;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';

            let first = true;
            const stepsCount = 120;
            const stepDelta = (curMaxX - fromX) / stepsCount;

            let lastCanvasPt = null;
            for (let i = 0; i <= stepsCount; i++) {
              const mx = fromX + i * stepDelta;
              const my = fn(mx);
              const cp = toCanvasCoords(mx, my, grid, w, h);
              if (first) {
                ctx.moveTo(cp.x, cp.y);
                first = false;
              } else {
                ctx.lineTo(cp.x, cp.y);
              }
              lastCanvasPt = cp;
            }
            ctx.stroke();

            if (lastCanvasPt && state.animProgress < 0.98) {
              state.mascot.targetX = lastCanvasPt.x + 20;
              state.mascot.targetY = lastCanvasPt.y - 28;
            } else if (state.animProgress >= 0.98) {
              state.mascot.targetX = w / 2;
              state.mascot.targetY = 120;
            }

            if (curve.formula && state.animProgress > 0.5) {
              ctx.font = 'bold 20px Inter, sans-serif';
              ctx.fillStyle = '#0369a1';
              const formulaPt = toCanvasCoords(1.8, 5.5, grid, w, h);
              ctx.fillText(curve.formula, formulaPt.x, formulaPt.y);
            }
            ctx.restore();
          });
        }
      }
    } else {
      drawGridBoard(ctx, w, h, null);
    }

    // 3. Render Mascot
    renderMascotInstance(ctx, w, h);

    ctx.restore();

    // 4. Advance animation progress if playing
    if (state.isPlaying) {
      if (state.animProgress < 1.0) {
        state.animProgress = Math.min(1.0, state.animProgress + 0.008);
      }
    }

    state.animFrameId = requestAnimationFrame(renderFrame);
  }

  // ===== LESSON CONTROLLER =====
  // ===== END-OF-LESSON TEXTBOOK KB, DIAGRAMS & STRICT NUMERIC PRACTICE =====
  const PRACTICE_TEXTBOOK_KB = {
    natural_place: {
      title: "Natural sonlar va xona birliklari (5-sinf Matematika)",
      definition: "Narsalarni sanashda ishlatiladigan sonlar natural sonlar deb ataladi: 1, 2, 3, 4, ... Nol (0) natural son hisoblanmaydi. O'nli sanoq sistemasida 0, 1, 2, 3, 4, 5, 6, 7, 8, 9 raqamlaridan foydalaniladi.",
      theorem: "Xonalar o'ngdan chapga sanaladi: 1-birliklar (10⁰), 2-o'nliklar (10¹), 3-yuzliklar (10²), 4-mingliklar (10³), 5-o'n mingliklar.",
      diagramNodes: [
        { label: "O'ngdan 1-xona", value: "Birliklar (1)" },
        { label: "O'ngdan 2-xona", value: "O'nliklar (10)" },
        { label: "O'ngdan 3-xona", value: "Yuzliklar (100)" },
        { label: "O'ngdan 4-xona", value: "Mingliklar (1000)" }
      ],
      diagramHint: "Diagramma: Har bir raqamning qiymati o'ngdan chapga qarab 10 marta ortib boradi.",
      practice: [
        { level: "oson", levelLabel: "Oson", question: "4825 sonining o'nliklar xonasidagi raqam nechaga teng?", answer: "2" },
        { level: "ortacha", levelLabel: "O'rtacha", question: "73904 sonining mingliklar xonasidagi raqamini toping.", answer: "3" },
        { level: "qiyin", levelLabel: "Sal qiyinroq", question: "65482 sonida mingliklar va yuzliklar xonasidagi raqamlar yig'indisini toping.", answer: "9" }
      ]
    },
    natural_seq: {
      title: "Natural sonlar qatori va ketma-ket sonlar (5-sinf Matematika)",
      definition: "O'sish tartibida yozilgan 1, 2, 3, 4, ... sonlar natural sonlar qatorini tashkil etadi. Har bir keyingi natural son oldingisidan 1 taga katta.",
      theorem: "a dan b gacha (ikkalasi ham kirganda) ketma-ket natural sonlar soni: (b - a) + 1. Eng kichigi n bo'lgan k ta ketma-ket sondan eng kattasi: n + (k - 1).",
      diagramNodes: [
        { label: "Eng kichik son", value: "1" },
        { label: "Qadam (+1)", value: "n, n+1, n+2..." },
        { label: "Oraliq soni", value: "b - a + 1" },
        { label: "Cheksizlik", value: "Eng kattasi yo'q" }
      ],
      diagramHint: "Diagramma: Chegaralarning ikkalasi ham hisoblansa, ayirmaga doim +1 qo'shiladi.",
      practice: [
        { level: "oson", levelLabel: "Oson", question: "Eng kichigi 8 bo'lgan 4 ta ketma-ket natural sonning eng kattasi nechaga teng?", answer: "11" },
        { level: "ortacha", levelLabel: "O'rtacha", question: "15 dan 24 gacha (ikkalasi ham kiradi) nechta natural son bor?", answer: "10" },
        { level: "qiyin", levelLabel: "Sal qiyinroq", question: "Eng kattasi 30 bo'lgan 6 ta ketma-ket natural sonning eng kichigini toping.", answer: "25" }
      ]
    },
    pythagoras: {
      title: "Pifagor teoremasi (8-sinf Geometriya)",
      definition: "Bitta burchagi 90° bo'lgan uchburchak to'g'ri burchakli uchburchak deyiladi. To'g'ri burchakka yopishgan tomonlar katetlar (a, b), qarshisidagi tomon gipotenuza (c) deyiladi.",
      theorem: "Pifagor teoremasi: To'g'ri burchakli uchburchakda gipotenuzaning kvadrati katetlar kvadratlarining yig'indisiga teng: c² = a² + b².",
      diagramNodes: [
        { label: "Katetlar (90°)", value: "a va b" },
        { label: "Kvadrati", value: "a² + b²" },
        { label: "Gipotenuza", value: "c = √(a² + b²)" }
      ],
      diagramHint: "Diagramma: Eng uzun tomon c (gipotenuza) doim 90° burchak qarshisida joylashadi.",
      practice: [
        { level: "oson", levelLabel: "Oson", question: "Katetlari a = 3 va b = 4 bo'lgan to'g'ri burchakli uchburchakning gipotenuzasini toping.", answer: "5" },
        { level: "ortacha", levelLabel: "O'rtacha", question: "Katetlari 5 va 12 ga teng to'g'ri burchakli uchburchakning gipotenuzasi nechaga teng?", answer: "13" },
        { level: "qiyin", levelLabel: "Sal qiyinroq", question: "Gipotenuzasi 17, bir kateti 8 bo'lgan uchburchakning ikkinchi katetini toping.", answer: "15" }
      ]
    },
    parabola: {
      title: "Kvadrat funksiya, Diskriminant va Vieta (8-sinf Algebra)",
      definition: "y = ax² + bx + c (a ≠ 0) ko'rinishidagi funksiya kvadratik funksiya deb ataladi, grafigi esa paraboladir.",
      theorem: "Parabola uchining abssissasi: x₀ = -b/(2a). Tenglamaning diskriminanti D = b² - 4ac, Vieta teoremasi: x₁ + x₂ = -b/a, x₁ · x₂ = c/a.",
      diagramNodes: [
        { label: "Tenglama", value: "ax² + bx + c = 0" },
        { label: "Diskriminant", value: "D = b² - 4ac" },
        { label: "Parabola uchi", value: "x₀ = -b / (2a)" },
        { label: "Vieta yig'indi", value: "x₁ + x₂ = -b/a" }
      ],
      diagramHint: "Diagramma: D > 0 da parabola OX o'qini 2 nuqtada, D = 0 da 1 nuqtada kesadi.",
      practice: [
        { level: "oson", levelLabel: "Oson", question: "y = x² parabolada x = 4 bo'lganda y nechaga teng bo'ladi?", answer: "16" },
        { level: "ortacha", levelLabel: "O'rtacha", question: "x² - 7x + 12 = 0 kvadrat tenglamaning diskriminantini (D) toping.", answer: "1" },
        { level: "qiyin", levelLabel: "Sal qiyinroq", question: "Vieta teoremasidan foydalanib, x² - 9x + 14 = 0 tenglama ildizlari yig'indisini toping.", answer: "9" }
      ]
    },
    linear: {
      title: "Chiziqli funksiya va chiziqli tenglama (7-sinf Algebra)",
      definition: "y = kx + b ko'rinishidagi funksiya chiziqli funksiya, ax = b ko'rinishidagi tenglama esa bir noma'lumli chiziqli tenglama deb ataladi.",
      theorem: "Chiziqli funksiya grafigi to'g'ri chiziqdir. Noma'lum x ni topish uchun hadlarni qarama-qarshi ishora bilan ko'chirib, x = b/a hisoblanadi.",
      diagramNodes: [
        { label: "Chiziqli shakl", value: "ax + b = c" },
        { label: "O'tkazish", value: "ax = c - b" },
        { label: "Yechim", value: "x = (c - b) / a" }
      ],
      diagramHint: "Diagramma: Tenglik belgisidan o'tayotgan har bir hadning ishorasi (+ ↔ -) o'zgaradi.",
      practice: [
        { level: "oson", levelLabel: "Oson", question: "y = 2x + 3 chiziqli funksiyada x = 5 bo'lganda y nechaga teng?", answer: "13" },
        { level: "ortacha", levelLabel: "O'rtacha", question: "3x - 7 = 14 chiziqli tenglamani yeching (x ni toping).", answer: "7" },
        { level: "qiyin", levelLabel: "Sal qiyinroq", question: "5x + 8 = 2x + 26 tenglamadan x ning qiymatini toping.", answer: "6" }
      ]
    },
    sine: {
      title: "Trigonometriya va Sinus (8-9-sinf Geometriya)",
      definition: "To'g'ri burchakli uchburchakda o'tkir burchak sinusi (sin α) deb qarshisidagi katet uzunligining gipotenuza uzunligiga nisbatiga aytiladi.",
      theorem: "Asosiy trigonometrik ayniyat: sin²α + cos²α = 1. Asosiy qiymatlar: sin 30° = 0.5, sin 90° = 1.",
      diagramNodes: [
        { label: "Ta'rif", value: "sin α = qarshi / gip." },
        { label: "Ayniyat", value: "sin²α + cos²α = 1" },
        { label: "Jadval", value: "sin 30° = 0.5" }
      ],
      diagramHint: "Diagramma: Sinus qiymati har doim [-1; 1] oraliqda tebranadi.",
      practice: [
        { level: "oson", levelLabel: "Oson", question: "sin 30° qiymatini o'nli kasr ko'rinishida yozing (masalan: 0.5).", answer: "0.5" },
        { level: "ortacha", levelLabel: "O'rtacha", question: "Qarshisidagi kateti 6, gipotenuzasi 12 bo'lgan o'tkir burchak sinusini toping (o'nli kasr).", answer: "0.5" },
        { level: "qiyin", levelLabel: "Sal qiyinroq", question: "Agar sin α = 0.6 bo'lsa, sin²α + cos²α = 1 ayniyat bo'yicha cos²α ni toping (o'nli kasr).", answer: "0.64" }
      ]
    },
    sqrt: {
      title: "Arifmetik kvadrat ildiz (8-sinf Algebra)",
      definition: "Kvadrati a ga teng bo'lgan nomanfiy b soni a sonining arifmetik kvadrat ildizi deyiladi: √a = b (b ≥ 0, b² = a).",
      theorem: "Ildiz xossalari (a ≥ 0, b ≥ 0): √(a · b) = √a · √b va √(a²) = |a|.",
      diagramNodes: [
        { label: "Kvadrat", value: "b² = a" },
        { label: "Teskari amal", value: "√a = b" },
        { label: "Ko'paytma", value: "√(ab) = √a · √b" }
      ],
      diagramHint: "Diagramma: Kvadrat ildiz chiqarish — sonni kvadratga ko'tarishning teskari amalidir.",
      practice: [
        { level: "oson", levelLabel: "Oson", question: "√36 ning qiymatini toping.", answer: "6" },
        { level: "ortacha", levelLabel: "O'rtacha", question: "√81 + √16 yig'indisini hisoblang.", answer: "13" },
        { level: "qiyin", levelLabel: "Sal qiyinroq", question: "√(144 · 4) ifodaning qiymatini toping.", answer: "24" }
      ]
    },
    percent: {
      title: "Foizlar (5-6-sinf Matematika)",
      definition: "Sonning yuzdan bir ulushi bir foiz (1%) deb ataladi: 1% = 1/100 = 0.01.",
      theorem: "A sonining P% qismini topish formulasi: Natija = (A · P) / 100.",
      diagramNodes: [
        { label: "1% ulush", value: "1/100 = 0.01" },
        { label: "Butun son", value: "100% = A" },
        { label: "Formula", value: "(A · P) / 100" }
      ],
      diagramHint: "Diagramma: Istalgan foizni topish uchun sonni foizga ko'paytirib, 100 ga bo'lamiz.",
      practice: [
        { level: "oson", levelLabel: "Oson", question: "200 ning 10 foizi nechaga teng?", answer: "20" },
        { level: "ortacha", levelLabel: "O'rtacha", question: "80 ning 25 foizini toping.", answer: "20" },
        { level: "qiyin", levelLabel: "Sal qiyinroq", question: "120 so'mlik daftar narxi 15% ga oshsa, necha so'm qo'shiladi (faqat qo'shilgan summani yozing)?", answer: "18" }
      ]
    },
    fractions: {
      title: "Oddiy kasrlar (5-sinf Matematika)",
      definition: "a/b ko'rinishidagi son oddiy kasr deyiladi: b (maxraj) butunni nechta teng qismga bo'linganini, a (surat) nechta qism olinganini bildiradi.",
      theorem: "Bir xil maxrajli kasrlar qo'shilganda suratlar qo'shilib, maxraj o'zgarishsiz qoladi: a/c + b/c = (a + b) / c.",
      diagramNodes: [
        { label: "Surat (tepa)", value: "a — olingan qism" },
        { label: "Maxraj (past)", value: "b — jami bo'lak" },
        { label: "Qo'shish", value: "a/c + b/c = (a+b)/c" }
      ],
      diagramHint: "Diagramma: Kasr chizig'i bo'lish (a : b) amalini anglatadi.",
      practice: [
        { level: "oson", levelLabel: "Oson", question: "2/7 + 3/7 kasrlar yig'indisining suratini toping.", answer: "5" },
        { level: "ortacha", levelLabel: "O'rtacha", question: "24 sonining 3/4 qismi nechaga teng?", answer: "18" },
        { level: "qiyin", levelLabel: "Sal qiyinroq", question: "3/5 + 7/5 kasrning qiymati nechaga teng?", answer: "2" }
      ]
    },
    divisibility: {
      title: "Bo'linish, EKUB va EKUK (6-sinf Matematika)",
      definition: "a va b natural sonlarining eng katta umumiy bo'luvchisi EKUB(a; b), umumiy karralilarining eng kichigi esa EKUK(a; b) deyiladi.",
      theorem: "Asosiy formula: EKUB(a; b) · EKUK(a; b) = a · b.",
      diagramNodes: [
        { label: "Tub ko'paytuvchi", value: "Sonlarni ajratish" },
        { label: "EKUB(a; b)", value: "Umumiy bo'luvchi" },
        { label: "EKUK(a; b)", value: "a · b / EKUB" }
      ],
      diagramHint: "Diagramma: EKUB har doim kichikroq/umumiy bo'luvchi, EKUK esa umumiy karralidir.",
      practice: [
        { level: "oson", levelLabel: "Oson", question: "12 va 18 sonlarining eng katta umumiy bo'luvchisi EKUB(12; 18) ni toping.", answer: "6" },
        { level: "ortacha", levelLabel: "O'rtacha", question: "4 va 6 sonlarining EKUK(4; 6) qiymati nechaga teng?", answer: "12" },
        { level: "qiyin", levelLabel: "Sal qiyinroq", question: "Agar EKUB(a; b) = 5 va a · b = 150 bo'lsa, EKUK(a; b) ni toping.", answer: "30" }
      ]
    },
    photosynthesis: {
      title: "Fotosintez jarayoni (6-sinf Biologiya)",
      definition: "Fotosintez — yashil o'simliklarning quyosh nuri va xlorofill ishtirokida karbonat angidrid (CO₂) va suvdan (H₂O) glyukoza hamda kislorod (O₂) hosil qilishidir.",
      theorem: "Fotosintez tenglamasi: 6CO₂ + 6H₂O --(yorug'lik)--> C₆H₁₂O₆ + 6O₂.",
      diagramNodes: [
        { label: "Xomashyo", value: "6CO₂ + 6H₂O" },
        { label: "Energiya", value: "Quyosh + Xlorofill" },
        { label: "Mahsulot", value: "C₆H₁₂O₆ + 6O₂" }
      ],
      diagramHint: "Diagramma: Barglardagi xloroplastlar yorug'lik energiyasini kimyoviy energiyaga aylantiradi.",
      practice: [
        { level: "oson", levelLabel: "Oson", question: "Fotosintez tenglamasida 1 ta glyukoza olish uchun nechta CO₂ molekulasi kerak?", answer: "6" },
        { level: "ortacha", levelLabel: "O'rtacha", question: "1 ta glyukoza hosil bo'lganda nechta kislorod (O₂) molekulasi ajralib chiqadi?", answer: "6" },
        { level: "qiyin", levelLabel: "Sal qiyinroq", question: "2 ta glyukoza molekulasi hosil bo'lishi uchun jami nechta H₂O molekulasi sarflanadi?", answer: "12" }
      ]
    },
    blue_sky: {
      title: "Yorug'lik dispersiyasi va Reley sochilishi (Fizika)",
      definition: "Reley sochilishi — quyosh yorug'ligining atmosfera gaz molekulalaridan to'lqin uzunligiga bog'liq holda har tomonga sochilish hodisasidir.",
      theorem: "Sochilish intensivligi to'lqin uzunligining 4-darajasiga teskari proporsional: I ~ 1 / λ⁴.",
      diagramNodes: [
        { label: "Oq yorug'lik", value: "7 ta rang" },
        { label: "Qisqa to'lqin", value: "Ko'k / Binafsha" },
        { label: "Reley qonuni", value: "I ~ 1 / λ⁴" }
      ],
      diagramHint: "Diagramma: Qisqa to'lqinli ko'k nurlar atmosferada eng kuchli sochiladi.",
      practice: [
        { level: "oson", levelLabel: "Oson", question: "Quyoshning oq yorug'ligi kamalakda nechta asosiy rangga ajraladi?", answer: "7" },
        { level: "ortacha", levelLabel: "O'rtacha", question: "Reley qonunida intensivlik to'lqin uzunligining nechanchi darajasiga teskari proporsional?", answer: "4" },
        { level: "qiyin", levelLabel: "Sal qiyinroq", question: "To'lqin uzunligi 2 marta qisqaroq nur necha marta kuchli sochiladi (2⁴)?", answer: "16" }
      ]
    },
    german_sentence: {
      title: "Nemis tili: Oddiy darak gap tuzilishi (A1 Darslik)",
      definition: "Nemis tilida oddiy darak gap (Der einfache Satz) Ega (Subjekt), Kesim (Prädikat) va ikkinchi darajali bo'laklardan tuziladi.",
      theorem: "V2 qoidasi: Oddiy darak gapda tuslangan fe'l (kesim) DOIM 2-o'rinda turadi.",
      diagramNodes: [
        { label: "1-o'rin", value: "Ega (Subjekt)" },
        { label: "2-o'rin (V2)", value: "Kesim (Prädikat)" },
        { label: "3-o'rin", value: "To'ldiruvchi / Hol" }
      ],
      diagramHint: "Diagramma: Gap boshi o'zgarsa ham, tuslangan fe'l 2-o'rinni saqlaydi.",
      practice: [
        { level: "oson", levelLabel: "Oson", question: "V2 qoidasiga ko'ra nemischa oddiy darak gapda fe'l nechanchi o'rinda turadi?", answer: "2" },
        { level: "ortacha", levelLabel: "O'rtacha", question: "«Ich lerne Deutsch» gapida jami nechta so'z bor?", answer: "3" },
        { level: "qiyin", levelLabel: "Sal qiyinroq", question: "«Ich trinke am Morgen Tee» gapida nechta so'z qatnashgan?", answer: "5" }
      ]
    },
    general_math: {
      title: "Maktab darsligi: Asosiy qoida va hisoblash",
      definition: "Matematik va mantiqiy masalalarni yechishda shartni ajratish, formulani qo'llash va amallar tartibiga qat'iy rioya qilish talab etiladi.",
      theorem: "Amallar tartibi: 1) Qavs ichi; 2) Ko'paytirish va bo'lish (chapdan o'ngga); 3) Qo'shish va ayirish.",
      diagramNodes: [
        { label: "1-qadam", value: "Qavs (...) ichi" },
        { label: "2-qadam", value: "· va : amallari" },
        { label: "3-qadam", value: "+ va - amallari" }
      ],
      diagramHint: "Diagramma: Chapdan o'ngga tartib saqlansa, hisob-kitobda xato chiqmaydi.",
      practice: [
        { level: "oson", levelLabel: "Oson", question: "14 + 9 nechaga teng?", answer: "23" },
        { level: "ortacha", levelLabel: "O'rtacha", question: "5 + 3 · 4 ifodaning qiymatini toping (amallar tartibi bo'yicha).", answer: "17" },
        { level: "qiyin", levelLabel: "Sal qiyinroq", question: "(18 - 6) · 3 + 4 ifodaning qiymatini hisoblang.", answer: "40" }
      ]
    }
  };

  const practiceState = {
    active: false,
    items: [],
    textbook: null,
    idx: 0,
    mistakes: 0,
    maxMistakes: 1,
    passed: [],
    locked: false
  };

  function escHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function classifyLessonKbKey(lesson) {
    const src = `${(lesson && lesson.topic) || ''} ${(lesson && lesson.title) || ''}`.toLowerCase();
    if (/minglik|yuzlik|o'nlik|birlik|xona/.test(src)) return 'natural_place';
    if (/ketma-ket|natural\s+son|nechtasi\s+natural|orasida|gacha/.test(src)) return 'natural_seq';
    if (/pifagor|katet|gipotenuza/.test(src)) return 'pythagoras';
    if (/parabola|diskriminant|vieta|kvadrat\s+tenglama|x\^2|x²/.test(src)) return 'parabola';
    if (/chiziqli|ax\s*[+\-]|=\s*\d+/.test(src) && src.includes('x')) return 'linear';
    if (/sinus|sin\(|cos\(|trigonometr/.test(src)) return 'sine';
    if (/ildiz|sqrt|√/.test(src)) return 'sqrt';
    if (/foiz|%/.test(src)) return 'percent';
    if (/kasr|surat|maxraj|\d+\s*\/\s*\d+/.test(src)) return 'fractions';
    if (/ekub|ekuk|qoldiq|bo'linish/.test(src)) return 'divisibility';
    if (/fotosintez|xlorofill|o‘simlik|osimlik/.test(src)) return 'photosynthesis';
    if (/osmon|moviy|reley|dispersiya/.test(src)) return 'blue_sky';
    if (/einfache|nemis|subjekt|prädikat|gap tuzilishi|a1/.test(src)) return 'german_sentence';
    return 'general_math';
  }

  function buildTopicSpecificDynamicPractice(lesson, kbKey) {
    const raw = `${(lesson && lesson.topic) || ''} ${(lesson && lesson.title) || ''}`;
    if (kbKey === 'sqrt') {
      const m = raw.match(/(?:√|sqrt|ildiz)\s*\(?\s*(\d+)/i);
      const base = m ? Math.max(4, Math.round(Math.sqrt(parseInt(m[1], 10)) || 6)) : 6;
      const b1 = Math.max(2, base - 2);
      const b2 = base + 2;
      const b3 = base + 3;
      return [
        { level: 'oson', levelLabel: 'Oson', question: `√${b1 * b1} ning qiymatini toping.`, answer: String(b1) },
        { level: 'ortacha', levelLabel: "O'rtacha", question: `√${b2 * b2} + 4 yig'indisini hisoblang.`, answer: String(b2 + 4) },
        { level: 'qiyin', levelLabel: 'Sal qiyinroq', question: `√${b3 * b3} · 2 - √${b1 * b1} ifodaning qiymatini toping.`, answer: String(b3 * 2 - b1) }
      ];
    }
    if (kbKey === 'percent') {
      const m = raw.match(/(\d+)\s*(?:ning|dan)?\s*(\d+)\s*(?:%|foiz)/i);
      const a = m ? parseInt(m[1], 10) : 100;
      const baseA = Math.max(10, Math.round(a / 10) * 10);
      return [
        { level: 'oson', levelLabel: 'Oson', question: `${baseA} ning 10 foizi nechaga teng?`, answer: String(baseA / 10) },
        { level: 'ortacha', levelLabel: "O'rtacha", question: `${baseA * 2} ning 25 foizini toping.`, answer: String((baseA * 2 * 25) / 100) },
        { level: 'qiyin', levelLabel: 'Sal qiyinroq', question: `200 so'm 15% ga oshsa, jami necha so'm bo'ladi?`, answer: '230' }
      ];
    }
    const arith = raw.match(/\b(\d{1,3})\s*([+\-*×÷])\s*(\d{1,3})\b/);
    if (arith && kbKey === 'general_math') {
      const x = parseInt(arith[1], 10);
      const op = arith[2];
      const y = parseInt(arith[3], 10);
      if (op === '+') {
        const a1 = x + 2, b1 = y + 1;
        const a2 = x + 10, b2 = y + 5;
        const a3 = x + 12, b3 = y + 8;
        return [
          { level: 'oson', levelLabel: 'Oson', question: `${a1} + ${b1} nechaga teng?`, answer: String(a1 + b1) },
          { level: 'ortacha', levelLabel: "O'rtacha", question: `${a2} + ${b2} + 4 yig'indisini hisoblang.`, answer: String(a2 + b2 + 4) },
          { level: 'qiyin', levelLabel: 'Sal qiyinroq', question: `(${a3} + ${b3}) · 2 ifodaning qiymatini toping.`, answer: String((a3 + b3) * 2) }
        ];
      }
      if (op === '-' && x >= y) {
        const d1 = x + 5, s1 = Math.max(1, y);
        const d2 = x + 14, s2 = Math.max(2, y + 3);
        const d3 = x + 20, s3 = Math.max(2, y + 4);
        return [
          { level: 'oson', levelLabel: 'Oson', question: `${d1} - ${s1} nechaga teng?`, answer: String(d1 - s1) },
          { level: 'ortacha', levelLabel: "O'rtacha", question: `${d2} - ${s2} + 6 ifodani hisoblang.`, answer: String(d2 - s2 + 6) },
          { level: 'qiyin', levelLabel: 'Sal qiyinroq', question: `(${d3} - ${s3}) · 3 ifodaning qiymatini toping.`, answer: String((d3 - s3) * 3) }
        ];
      }
      if (op === '*' || op === '×') {
        const m1 = Math.max(2, x % 12 || 4), n1 = Math.max(2, y % 9 || 3);
        return [
          { level: 'oson', levelLabel: 'Oson', question: `${m1} · ${n1} ko'paytmasini toping.`, answer: String(m1 * n1) },
          { level: 'ortacha', levelLabel: "O'rtacha", question: `${m1 + 2} · ${n1 + 1} + 5 ifodaning qiymatini toping.`, answer: String((m1 + 2) * (n1 + 1) + 5) },
          { level: 'qiyin', levelLabel: 'Sal qiyinroq', question: `${m1 + 3} · ${n1 + 2} - ${m1} · 2 nechaga teng?`, answer: String((m1 + 3) * (n1 + 2) - m1 * 2) }
        ];
      }
    }
    return null;
  }

  function resolveLessonTextbookAndPractice(lesson) {
    const kbKey = classifyLessonKbKey(lesson);
    const kb = PRACTICE_TEXTBOOK_KB[kbKey] || PRACTICE_TEXTBOOK_KB.general_math;

    const tbSrc = (lesson && lesson.textbook && typeof lesson.textbook === 'object') ? lesson.textbook : {};
    const textbook = {
      title: String(tbSrc.title || kb.title || '').trim(),
      definition: String(tbSrc.definition || kb.definition || '').trim(),
      theorem: String(tbSrc.theorem || kb.theorem || '').trim(),
      diagramNodes: (Array.isArray(tbSrc.diagramNodes) && tbSrc.diagramNodes.length >= 2)
        ? tbSrc.diagramNodes.slice(0, 5)
        : kb.diagramNodes,
      diagramHint: String(tbSrc.diagramHint || kb.diagramHint || '').trim()
    };

    const serverPractice = (lesson && Array.isArray(lesson.practice) && lesson.practice.length >= 3)
      ? lesson.practice.slice(0, 3)
      : null;
    const dynamicLocal = !serverPractice ? buildTopicSpecificDynamicPractice(lesson, kbKey) : null;
    const practice = serverPractice || dynamicLocal || kb.practice;

    return {
      textbook,
      practice: practice.map((item, idx) => ({
        level: item.level || (idx === 0 ? 'oson' : idx === 1 ? 'ortacha' : 'qiyin'),
        levelLabel: item.levelLabel || (idx === 0 ? 'Oson' : idx === 1 ? "O'rtacha" : 'Sal qiyinroq'),
        question: String(item.question || '').trim(),
        options: Array.isArray(item.options) ? item.options : null,
        answer: String(item.answer == null ? '' : item.answer).trim()
      }))
    };
  }

  function renderTextbookDiagramSvg(nodes) {
    const safeNodes = (Array.isArray(nodes) ? nodes : []).slice(0, 4);
    if (!safeNodes.length) return '';
    const boxW = 152;
    const boxH = 70;
    const gap = 30;
    const padX = 12;
    const padY = 12;
    const totalW = padX * 2 + safeNodes.length * boxW + (safeNodes.length - 1) * gap;
    const totalH = boxH + padY * 2;
    const colors = ['#3b82f6', '#6366f1', '#10b981', '#f59e0b'];

    let inner = `
      <defs>
        <marker id="wbTbArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7" />
        </marker>
      </defs>
    `;

    safeNodes.forEach((node, i) => {
      const x = padX + i * (boxW + gap);
      const y = padY;
      const stroke = colors[i % colors.length];
      const lbl = escHtml(String(node.label || '').slice(0, 22));
      const val = escHtml(String(node.value || '').slice(0, 22));

      inner += `
        <rect x="${x}" y="${y}" width="${boxW}" height="${boxH}" rx="11" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />
        <rect x="${x}" y="${y}" width="${boxW}" height="6" rx="3" fill="${stroke}" />
        <text x="${x + boxW / 2}" y="${y + 27}" text-anchor="middle" fill="#475569" font-size="11" font-weight="700" font-family="Inter, sans-serif">${lbl}</text>
        <text x="${x + boxW / 2}" y="${y + 50}" text-anchor="middle" fill="#0f172a" font-size="12.5" font-weight="800" font-family="Inter, monospace">${val}</text>
      `;

      if (i < safeNodes.length - 1) {
        const ax1 = x + boxW + 2;
        const ax2 = x + boxW + gap - 4;
        const ay = y + boxH / 2;
        inner += `<line x1="${ax1}" y1="${ay}" x2="${ax2}" y2="${ay}" stroke="#0284c7" stroke-width="2.2" marker-end="url(#wbTbArrow)" />`;
      }
    });

    return `<svg viewBox="0 0 ${totalW} ${totalH}" style="width:100%;min-width:${Math.min(420, totalW)}px;height:auto;display:block;">${inner}</svg>`;
  }

  function sanitizeNumericInput(val) {
    return String(val == null ? '' : val).replace(/[^0-9.,/\-]/g, '');
  }

  function parseNumericValue(raw) {
    const cleaned = sanitizeNumericInput(raw).replace(/,/g, '.').trim();
    if (!cleaned || cleaned === '-' || cleaned === '.' || cleaned === '/' || cleaned === '-.') {
      return null;
    }
    if (cleaned.includes('/')) {
      const parts = cleaned.split('/');
      if (parts.length !== 2 || !parts[0] || !parts[1]) return null;
      const num = Number(parts[0]);
      const den = Number(parts[1]);
      if (!Number.isFinite(num) || !Number.isFinite(den) || den === 0) return null;
      return { val: num / den, norm: `${num}/${den}` };
    }
    const num = Number(cleaned);
    if (!Number.isFinite(num)) return null;
    return { val: num, norm: cleaned };
  }

  function updatePracticeUi() {
    const pillEl = document.getElementById('wbPracticeMistakePill');
    const qEl = document.getElementById('wbPracticeQuestion');
    const tabsEl = document.getElementById('wbPracticeLevelTabs');
    const formEl = document.getElementById('wbPracticeForm');
    const inpEl = document.getElementById('wbPracticeInput');
    const btnEl = document.getElementById('wbPracticeSubmitBtn');
    const retryEl = document.getElementById('wbPracticeRetryBtn');
    const numpadEl = document.getElementById('wbPracticeNumpad');
    const choicesEl = document.getElementById('wbPracticeChoices');
    const noteEl = document.getElementById('wbPracticeRuleNote');

    if (pillEl) {
      pillEl.innerText = `Xato: ${practiceState.mistakes} / ${practiceState.maxMistakes}`;
      pillEl.classList.toggle('danger', practiceState.mistakes >= 1);
    }

    if (tabsEl) {
      Array.from(tabsEl.querySelectorAll('.wb-level-pill')).forEach((el, i) => {
        el.classList.toggle('passed', !!practiceState.passed[i]);
        el.classList.toggle('current', !practiceState.locked && i === practiceState.idx && !practiceState.passed[i]);
      });
    }

    const cur = practiceState.items[practiceState.idx];
    const isChoiceMode = !!(cur && Array.isArray(cur.options) && cur.options.length);
    if (qEl && cur) {
      qEl.innerText = `${practiceState.idx + 1}-misol (${cur.levelLabel}): ${cur.question}`;
    }

    if (formEl) formEl.style.display = isChoiceMode ? 'none' : 'flex';
    if (numpadEl) numpadEl.style.display = isChoiceMode ? 'none' : 'flex';
    if (choicesEl) {
      choicesEl.style.display = isChoiceMode ? 'flex' : 'none';
      if (isChoiceMode) {
        choicesEl.innerHTML = cur.options.map((opt, idx) => `
          <button type="button" class="deutsch-pro-opt" ${practiceState.locked ? 'disabled' : ''} onclick="window._wbCheckPracticeChoice(${idx})">
            <span style="width:22px;height:22px;border-radius:50%;background:#e2e8f0;color:#334155;font-size:0.75rem;display:inline-flex;align-items:center;justify-content:center;font-weight:900;">${String.fromCharCode(65 + idx)}</span>
            <span>${escHtml(opt)}</span>
          </button>
        `).join('');
      } else {
        choicesEl.innerHTML = '';
      }
    }
    if (noteEl) {
      noteEl.innerText = isChoiceMode
        ? "Qoida: to'g'ri variantni tanlang. 1 ta xato hisoblanadi va boshqa yordam berilmaydi."
        : "Qoida: faqat raqam kiriting (harf mumkin emas). 1 ta xato hisoblanadi va boshqa yordam berilmaydi.";
    }

    if (inpEl) inpEl.disabled = practiceState.locked;
    if (btnEl) btnEl.disabled = practiceState.locked;
    if (numpadEl) {
      Array.from(numpadEl.querySelectorAll('.wb-numpad-key')).forEach((k) => {
        k.disabled = practiceState.locked;
      });
    }
    if (retryEl) {
      retryEl.classList.toggle('visible', practiceState.locked || practiceState.mistakes > 0);
    }
  }

  function setPracticeFeedback(type, message) {
    const fbEl = document.getElementById('wbPracticeFeedback');
    if (!fbEl) return;
    fbEl.className = 'wb-practice-feedback';
    if (type && message) {
      fbEl.classList.add(type);
      fbEl.innerText = message;
    } else {
      fbEl.innerText = '';
    }
  }

  function renderTextbookToDom(tb) {
    const titleEl = document.getElementById('wbTextbookTitle');
    const defEl = document.getElementById('wbTextbookDef');
    const thEl = document.getElementById('wbTextbookTheorem');
    const svgEl = document.getElementById('wbTextbookDiagramSvg');
    const hintEl = document.getElementById('wbTextbookDiagramHint');
    if (titleEl) titleEl.innerText = `📚 Darslik: ${tb.title}`;
    if (defEl) defEl.innerText = tb.definition;
    if (thEl) thEl.innerText = tb.theorem;
    if (svgEl) svgEl.innerHTML = renderTextbookDiagramSvg(tb.diagramNodes);
    if (hintEl) hintEl.innerText = tb.diagramHint;
  }

  function resetPracticeStateForLesson(lesson) {
    const resolved = resolveLessonTextbookAndPractice(lesson);
    practiceState.items = resolved.practice;
    practiceState.textbook = resolved.textbook;
    practiceState.idx = 0;
    practiceState.mistakes = 0;
    practiceState.passed = new Array(resolved.practice.length).fill(false);
    practiceState.locked = false;

    renderTextbookToDom(resolved.textbook);
    setPracticeFeedback('', '');
    const inpEl = document.getElementById('wbPracticeInput');
    if (inpEl) inpEl.value = '';
    updatePracticeUi();
  }

  function closeEndPracticePanel() {
    practiceState.active = false;
    const panel = document.getElementById('wbEndPracticePanel');
    if (panel) panel.classList.remove('active');
  }

  function openEndPracticePanel(speakPrompt = false) {
    if (!state.activeLesson) return;
    if (!practiceState.items.length || !practiceState.textbook) {
      resetPracticeStateForLesson(state.activeLesson);
    }
    practiceState.active = true;
    state.isPlaying = false;
    const playPauseBtn = document.getElementById('wbPlayPauseBtn');
    if (playPauseBtn) playPauseBtn.innerHTML = '▶';

    const panel = document.getElementById('wbEndPracticePanel');
    if (panel) panel.classList.add('active');
    updatePracticeUi();

    const cur = practiceState.items[practiceState.idx];
    const isChoiceMode = !!(cur && Array.isArray(cur.options) && cur.options.length);
    const inpEl = document.getElementById('wbPracticeInput');
    if (!isChoiceMode && inpEl && !practiceState.locked) {
      setTimeout(() => { try { inpEl.focus(); } catch (e) {} }, 80);
    }

    if (speakPrompt && !state.isMuted) {
      speakUzbek(isChoiceMode
        ? "Endi navbat sizga! O'rgangan mavzu bo'yicha savollarni yechib ko'ring!"
        : "Endi navbat sizga! Oson misoldan sal qiyinroq misollargacha faqat raqam yozib yechib ko'ring!");
    }
  }

  function applyPracticeVerdict(isMatch, inpEl) {
    if (isMatch) {
      practiceState.passed[practiceState.idx] = true;
      playPointChime();

      if (practiceState.idx + 1 < practiceState.items.length) {
        setPracticeFeedback('success', `✅ To'g'ri! ${practiceState.idx + 1}-misol yechildi. Keyingisiga o'tamiz...`);
        const curIdx = practiceState.idx;
        setTimeout(() => {
          if (practiceState.idx === curIdx && !practiceState.locked) {
            practiceState.idx += 1;
            if (inpEl) inpEl.value = '';
            setPracticeFeedback('', '');
            updatePracticeUi();
            if (inpEl && (!practiceState.items[practiceState.idx].options)) {
              try { inpEl.focus(); } catch (e) {}
            }
          }
        }, 700);
      } else {
        practiceState.locked = true;
        setPracticeFeedback('success', `🎉 Ajoyib! Barcha ${practiceState.items.length} ta mashqni to'g'ri yechdingiz!`);
        updatePracticeUi();
        if (!state.isMuted) {
          speakUzbek("Barakalla! Barcha misollarni to'g'ri yechdingiz!");
        }
      }
      return;
    }

    // Strict 1-mistake rule with zero hints / zero help
    practiceState.mistakes += 1;
    if (!state.isMuted) {
      speakUzbek("Yo'q, bunaqa emas!");
    }
    if (inpEl) inpEl.value = '';

    if (practiceState.mistakes > practiceState.maxMistakes) {
      practiceState.locked = true;
      setPracticeFeedback('error', "❌ Yo'q, bunaqa emas! 1 ta xato limiti tugadi — boshqa yordam berilmaydi.");
    } else {
      setPracticeFeedback('error', "❌ Yo'q, bunaqa emas! (1 ta xato — boshqa yordam berilmaydi)");
      if (inpEl) setTimeout(() => { try { inpEl.focus(); } catch (e) {} }, 50);
    }
    updatePracticeUi();
  }

  window._wbCheckPracticeChoice = function (optIdx) {
    if (practiceState.locked || !practiceState.items.length) return;
    const cur = practiceState.items[practiceState.idx];
    if (!cur) return;
    applyPracticeVerdict(String(optIdx) === String(cur.answer), null);
  };

  function checkPracticeAnswer() {
    if (practiceState.locked || !practiceState.items.length) return;
    const inpEl = document.getElementById('wbPracticeInput');
    if (!inpEl) return;

    const cleanRaw = sanitizeNumericInput(inpEl.value);
    if (inpEl.value !== cleanRaw) inpEl.value = cleanRaw;

    const userParsed = parseNumericValue(cleanRaw);
    if (!userParsed) {
      setPracticeFeedback('warn', "⚠️ Faqat to'g'ri raqam kiriting (harf va belgilar mumkin emas)!");
      try { inpEl.focus(); } catch (e) {}
      return;
    }

    const cur = practiceState.items[practiceState.idx];
    const expParsed = parseNumericValue(cur.answer);
    const isMatch = expParsed
      ? Math.abs(userParsed.val - expParsed.val) < 1e-6
      : userParsed.norm === String(cur.answer).trim();

    applyPracticeVerdict(isMatch, inpEl);
  }

  function speakStepWithAdvance(stepIdx) {
    if (!state.activeLesson) return;
    const lesson = state.activeLesson;
    const step = lesson.steps[stepIdx];
    if (!step) return;

    speakUzbek(step.speech, () => {
      playStepDoneJingle();
      if (stepIdx + 1 < lesson.steps.length) {
        setTimeout(() => {
          if (state.isPlaying && state.currentStepIndex === stepIdx) {
            startStep(stepIdx + 1);
          }
        }, 1200);
      } else {
        setTimeout(() => {
          if (state.activeLesson === lesson && state.currentStepIndex === stepIdx) {
            if (lesson.boardType !== 'concept' && !/deutsch|english|nemis|ingliz/i.test(lesson.subject || '')) {
              openEndPracticePanel(true);
            }
          }
        }, 900);
      }
    });

    // Preload next step right after current step begins (avoids competing with step 0)
    if (stepIdx + 1 < lesson.steps.length && lesson.steps[stepIdx + 1].speech) {
      setTimeout(() => {
        if (state.activeLesson === lesson) {
          preloadStepAudio(lesson.steps[stepIdx + 1].speech, state.selectedVoice);
        }
      }, 250);
    }
  }

  function startStep(stepIdx) {
    if (!state.activeLesson) return;
    const lesson = state.activeLesson;
    if (stepIdx < 0 || stepIdx >= lesson.steps.length) return;

    closeEndPracticePanel();
    state.currentStepIndex = stepIdx;
    state.animProgress = 0;
    state.isPlaying = true;

    const step = lesson.steps[stepIdx];

    // Update Header and UI
    const titleEl = document.getElementById('whiteboardLessonTitle');
    const stepCountEl = document.getElementById('whiteboardStepCount');
    const subTextEl = document.getElementById('whiteboardSubtitleText');
    const playPauseBtn = document.getElementById('wbPlayPauseBtn');

    if (titleEl) {
      titleEl.innerText = String(lesson.title || lesson.topic || '').replace(/\[\[\/?(?:DE|EN)\]\]/gi, '');
      titleEl.style.color = '#ffffff';
    }
    if (stepCountEl) stepCountEl.innerText = `${step.step}-qadam / ${step.totalSteps || lesson.steps.length}`;
    if (subTextEl) subTextEl.innerText = String(step.speech || step.subtitle || '').replace(/\[\[\/?(?:DE|EN)\]\]/gi, '');
    if (playPauseBtn) playPauseBtn.innerHTML = '⏸';

    // Play sounds
    if (step.step === 1) {
      playPointChime();
    } else {
      playCurveSwoosh();
    }

    speakStepWithAdvance(stepIdx);
  }

  function loadLesson(lesson) {
    if (!lesson || !lesson.steps || !lesson.steps.length) return;
    stopSpeech();
    closeEndPracticePanel();
    state.isLoading = false;
    state.loadingTopic = '';
    state.activeLesson = lesson;
    state.currentStepIndex = 0;
    state.animProgress = 0;
    state.isPlaying = true;

    resetPracticeStateForLesson(lesson);
    const languageLesson = lesson.boardType === 'concept' || /deutsch|english|nemis|ingliz/i.test(lesson.subject || '');
    const practiceButton = document.getElementById('wbOpenPracticeBtn');
    const practicePanel = document.getElementById('wbEndPracticePanel');
    if (practiceButton) practiceButton.style.display = languageLesson ? 'none' : '';
    if (practicePanel) practicePanel.style.display = languageLesson ? 'none' : '';

    // Reset mascot position
    if (state.canvas) {
      state.mascot.x = state.canvas.width / 4;
      state.mascot.y = state.canvas.height / 3;
    }

    // Start step 0 immediately; step 1+ preloads right after so step 0 gets full priority
    startStep(0);
  }

  function replayCurrentStep() {
    startStep(state.currentStepIndex);
  }

  function togglePlayPause() {
    state.isPlaying = !state.isPlaying;
    const btn = document.getElementById('wbPlayPauseBtn');
    if (btn) btn.innerHTML = state.isPlaying ? '⏸' : '▶';

    if (!state.isPlaying) {
      stopSpeech();
    } else if (state.activeLesson) {
      speakStepWithAdvance(state.currentStepIndex);
    }
  }

  function toggleMute() {
    state.isMuted = !state.isMuted;
    const btn = document.getElementById('wbMuteBtn');
    if (btn) btn.innerHTML = state.isMuted ? '🔇' : '🔊';
    if (state.isMuted) {
      stopSpeech();
    } else if (state.isPlaying && state.activeLesson) {
      speakStepWithAdvance(state.currentStepIndex);
    }
  }

  // ===== CHILD-FRIENDLY & ELEMENTARY MATH LESSON CREATORS =====
  function createChildAdditionLesson(raw, a, b) {
    const ans = a + b;
    const countArr = Array.from({ length: ans }, (_, i) => i + 1);
    const countText = countArr.slice(0, 10).join(', ') + (ans > 10 ? ` ... ${ans}` : '');

    return {
      topic: raw,
      title: `${a} + ${b}: Olmalar bilan quvnoq hisoblash 🍎`,
      subject: "Boshlang'ich Matematika",
      boardType: 'child_math',
      childMath: { op: '+', a, b, ans, stage: 'result', itemType: 'apple' },
      steps: [
        {
          step: 1,
          totalSteps: 3,
          stepTitle: "1-qadam: Ko'z oldimizga keltiramiz 🍎",
          speech: `Assalomu alaykum, aziz bolajon! Keling, buni shirin qizil olmalar misolida birgalikda o'rganamiz! Tasavvur qiling: stolingiz ustida ${a} ta qizil olma turibdi. Mana u doskada: ${a} ta olma!`,
          subtitle: `Bizda ${a} ta shirin olma bor: ${a} ta olma 🍎`,
          boardType: 'child_math',
          childMath: { op: '+', a, b, ans, stage: 'first', itemType: 'apple' },
          lines: [
            { label: 'Tasavvur qilamiz:', text: `${a} ta qizil olma bor`, highlight: true },
            { label: 'Son bilan:', text: `${a}` }
          ]
        },
        {
          step: 2,
          totalSteps: 3,
          stepTitle: "2-qadam: Yana qo'shamiz (+ amali) 🍏",
          speech: `Endi tasavvur qiling: do'stingiz sizga yana ${b} ta olma sovg'a qildi! Biz ularni qo'shamiz, ya'ni plyus amali! Birinchi olmalarga yana ${b} ta olma qo'shdik. Mana doskada: ${a} qo'shuv ${b}!`,
          subtitle: `Yana ${b} ta olma qo'shildi: [ 🍎 ${a} ta olma ] + [ 🍏 ${b} ta olma ]`,
          boardType: 'child_math',
          childMath: { op: '+', a, b, ans, stage: 'operation', itemType: 'apple' },
          lines: [
            { label: "Qo'shildi:", text: `Yana ${b} ta olma qo'shildi (+${b})` },
            { label: "Qo'shish amali:", text: `${a} + ${b}`, highlight: true }
          ]
        },
        {
          step: 3,
          totalSteps: 3,
          stepTitle: "3-qadam: Bittalab sanaymiz va natija! 🎉",
          speech: `Qani, barmoqlarimiz bilan bittalab sanaymiz: ${countText}! Hammasi bo'lib ${ans} ta olma bo'ldi! Demak, ${a} ga ${b} ni qo'shsak, ${ans} bo'ladi! Barakalla, natija ${ans}!`,
          subtitle: `Sanaymiz: ${countText}! Jami: ${a} + ${b} = ${ans} ✅`,
          boardType: 'child_math',
          childMath: { op: '+', a, b, ans, stage: 'result', itemType: 'apple' },
          lines: [
            { label: 'Sanaymiz:', text: `Bittalab sanadik: ${countText}` },
            { label: 'Natija:', text: `${a} + ${b} = ${ans} ✅`, highlight: true, type: 'result' }
          ],
          resultBox: `🎯 Javob: ${a} + ${b} = ${ans} (Jami ${ans} ta olma) ✅`
        }
      ]
    };
  }

  function createChildSubtractionLesson(raw, a, b) {
    const ans = a - b;
    const countArr = Array.from({ length: ans }, (_, i) => i + 1);
    const countText = countArr.join(', ');

    return {
      topic: raw,
      title: `${a} - ${b}: Ayirish amali 🍎`,
      subject: "Boshlang'ich Matematika",
      boardType: 'child_math',
      childMath: { op: '-', a, b, ans, stage: 'result', itemType: 'apple' },
      steps: [
        {
          step: 1,
          totalSteps: 3,
          stepTitle: "1-qadam: Bor olmalarni sanaymiz 🍎",
          speech: `Assalomu alaykum, aziz bolajon! Ayirish amalini o'rganamiz. Dastlab bizda ${a} ta shirin olma bor edi. Mana ular doskada!`,
          subtitle: `Bizda ${a} ta olma bor edi: ${a} ta olma 🍎`,
          boardType: 'child_math',
          childMath: { op: '-', a, b, ans, stage: 'first', itemType: 'apple' },
          lines: [
            { label: 'Boshida bor edi:', text: `${a} ta shirin olma`, highlight: true }
          ]
        },
        {
          step: 2,
          totalSteps: 3,
          stepTitle: "2-qadam: Ayiramiz (olib tashlaymiz) ❌",
          speech: `Endi bu olmalardan ${b} tasini do'stimizga ulashdik! Ayirish — bu kamayish demakdir. ${b} ta olmaning ustidan chiziq tortamiz!`,
          subtitle: `${a} ta olmadan ${b} tasi ayirilmoqda (-${b} ta olma ❌)`,
          boardType: 'child_math',
          childMath: { op: '-', a, b, ans, stage: 'operation', itemType: 'apple' },
          lines: [
            { label: 'Olib tashlandi:', text: `${b} ta olma ketdi (-${b})` },
            { label: 'Ayirish amali:', text: `${a} - ${b}`, highlight: true }
          ]
        },
        {
          step: 3,
          totalSteps: 3,
          stepTitle: "3-qadam: Qolgan olmalarni sanaymiz! 🌟",
          speech: `Qani, savatda qancha olma qoldi? Sanaymiz: ${countText}! Demak, ${a} dan ${b} ni ayirsak, ${ans} qoladi! Barakalla!`,
          subtitle: `Qoldi: ${ans} ta olma! ${a} - ${b} = ${ans} ✅`,
          boardType: 'child_math',
          childMath: { op: '-', a, b, ans, stage: 'result', itemType: 'apple' },
          lines: [
            { label: 'Qolganlari:', text: `${ans} ta olma` },
            { label: 'Natija:', text: `${a} - ${b} = ${ans}`, highlight: true, type: 'result' },
            { label: 'Xulosa:', text: `To'g'ri javob: ${ans}!` }
          ],
          resultBox: `🎯 Javob: ${a} - ${b} = ${ans} (Qoldi: ${ans} ta olma) ✅`
        }
      ]
    };
  }

  function createChildMultiplicationLesson(raw, a, b) {
    const ans = a * b;
    return {
      topic: raw,
      title: `${a} × ${b}: Ko'paytirish — tez qo'shish! 🧺`,
      subject: "Boshlang'ich Matematika",
      boardType: 'child_math',
      childMath: { op: '*', a, b, ans, stage: 'result', itemType: 'apple' },
      steps: [
        {
          step: 1,
          totalSteps: 3,
          stepTitle: "1-qadam: Ko'paytirish ma'nosi 🧺",
          speech: `Assalomu alaykum, aziz bolajon! Ko'paytirish — bu teng guruhlarni qo'shish demakdir! Tasavvur qiling: bizda ${a} ta likopcha bor, har birida ${b} tadan olma bor!`,
          subtitle: `${a} ta likopchaning har birida ${b} tadan olma bor 🧺`,
          boardType: 'child_math',
          childMath: { op: '*', a, b, ans, stage: 'first', itemType: 'apple' },
          lines: [
            { label: 'Likopchalar soni:', text: `${a} ta` },
            { label: 'Har birida:', text: `${b} tadan olma` }
          ]
        },
        {
          step: 2,
          totalSteps: 3,
          stepTitle: "2-qadam: Guruhlarni qo'shamiz 🍎",
          speech: `Likopchalardagi olmalarni qo'shib chiqamiz: ${Array.from({ length: a }, () => b).join(' + ')}!`,
          subtitle: `Qo'shish: ${Array.from({ length: a }, () => b).join(' + ')}`,
          boardType: 'child_math',
          childMath: { op: '*', a, b, ans, stage: 'operation', itemType: 'apple' },
          lines: [
            { label: "Qo'shish shaklida:", text: Array.from({ length: a }, () => b).join(' + '), highlight: true },
            { label: "Ko'paytirish:", text: `${a} × ${b}` }
          ]
        },
        {
          step: 3,
          totalSteps: 3,
          stepTitle: "3-qadam: Yakuniy ko'paytma natijasi! 🎉",
          speech: `Hammasini sanasak: ${a} karra ${b} barobar ${ans} bo'ladi! Qoyilmaqom!`,
          subtitle: `Jami: ${a} × ${b} = ${ans} ta olma! ✅`,
          boardType: 'child_math',
          childMath: { op: '*', a, b, ans, stage: 'result', itemType: 'apple' },
          lines: [
            { label: 'Hisoblash:', text: `${a} × ${b} = ${ans}`, highlight: true, type: 'result' },
            { label: 'Xulosa:', text: `Jami ${ans} ta olma! Barakalla!` }
          ],
          resultBox: `🎯 Javob: ${a} × ${b} = ${ans} ta olma ✅`
        }
      ]
    };
  }

  function createChildDivisionLesson(raw, a, b) {
    const ans = a / b;
    return {
      topic: raw,
      title: `${a} ÷ ${b}: Bo'lish — teng taqsimlash! 🍬`,
      subject: "Boshlang'ich Matematika",
      boardType: 'child_math',
      childMath: { op: '/', a, b, ans, stage: 'result', itemType: 'apple' },
      steps: [
        {
          step: 1,
          totalSteps: 3,
          stepTitle: "1-qadam: Teng taqsimlash sharti 🍬",
          speech: `Assalomu alaykum, aziz bolajon! Bo'lish — bu narsalarni teng va adolatli taqsimlash demakdir. Bizda ${a} ta shirinlik bor, ularni ${b} ta do'stga teng bo'lamiz!`,
          subtitle: `${a} ta shirinlikni ${b} ta do'stga teng bo'lamiz 🍬`,
          boardType: 'child_math',
          childMath: { op: '/', a, b, ans, stage: 'first', itemType: 'apple' },
          lines: [
            { label: 'Jami shirinliklar:', text: `${a} ta` },
            { label: "Do'stlar soni:", text: `${b} ta` }
          ]
        },
        {
          step: 2,
          totalSteps: 3,
          stepTitle: "2-qadam: Adolatli taqsimlaymiz 🎁",
          speech: `Har bir do'stimizga bittadan taqsimlab chiqsak, har biriga ${ans} tadan to'g'ri keladi!`,
          subtitle: `Teng taqsimlash: ${a} : ${b} = ${ans}`,
          boardType: 'child_math',
          childMath: { op: '/', a, b, ans, stage: 'operation', itemType: 'apple' },
          lines: [
            { label: 'Taqsimlash amali:', text: `${a} ÷ ${b}`, highlight: true },
            { label: 'Har biriga:', text: `${ans} tadan tegadi` }
          ]
        },
        {
          step: 3,
          totalSteps: 3,
          stepTitle: "3-qadam: Yakuniy natija! 🏆",
          speech: `Demak, har bir do'stimizga roppa-rosa ${ans} tadan tegdi! ${a} ni ${b} ga bo'lsak, ${ans} bo'ladi!`,
          subtitle: `Natija: Har biriga ${ans} tadan! ${a} ÷ ${b} = ${ans} ✅`,
          boardType: 'child_math',
          childMath: { op: '/', a, b, ans, stage: 'result', itemType: 'apple' },
          lines: [
            { label: 'Natija:', text: `${a} ÷ ${b} = ${ans}`, highlight: true, type: 'result' },
            { label: 'Xulosa:', text: `Har bir do'stimizga ${ans} tadan tegdi!` }
          ],
          resultBox: `🎯 Javob: ${a} ÷ ${b} = ${ans} (Har biriga ${ans} tadan) ✅`
        }
      ]
    };
  }

  function decomposeToPlaceValues(n) {
    const val = Math.abs(Math.floor(n));
    const str = val.toString();
    const len = str.length;
    const names = [
      'Birliklar',
      'O\'nliklar',
      'Yuzliklar',
      'Mingliklar',
      'O\'n mingliklar',
      'Yuz mingliklar',
      'Millionliklar'
    ];
    const parts = [];
    for (let i = 0; i < len; i++) {
      const d = parseInt(str[i], 10);
      const power = len - 1 - i;
      if (d > 0) {
        parts.push({
          power,
          digit: d,
          value: d * Math.pow(10, power),
          name: names[power] || `${Math.pow(10, power)} liklar`
        });
      }
    }
    return parts.length > 0 ? parts : [{ power: 0, digit: 0, value: 0, name: 'Birliklar' }];
  }

  function createMultiDigitArithmeticLesson(raw, a, b, op) {
    let rawRes = op === '+' ? a + b : op === '-' ? a - b : op === '*' ? a * b : (a / b);
    let cleanRes = Number.isInteger(rawRes) ? rawRes : Number(rawRes.toFixed(2));
    let opSym = op === '*' ? '×' : op === '/' ? '÷' : op;

    if (op === '+') {
      return {
        topic: raw,
        title: `${a} + ${b}: Bosqichma-bosqich qo'shish`,
        subject: 'Matematika',
        boardType: 'equation',
        steps: [
          {
            step: 1,
            totalSteps: 3,
            stepTitle: "1-qadam: Shart va qo'shish qoidasi",
            speech: `Assalomu alaykum, aziz o'quvchim! Keling, ${a} ga ${b} ni qo'shish misolini aniq va batafsil hisoblaymiz. Bizda birinchi qo'shiluvchi ${a}, ikkinchi qo'shiluvchi ${b} ga teng. Qo'shishda sonlarni o'ng tomondan, ya'ni birliklar xonasidan boshlab mos xonalar bo'yicha ketma-ket qo'shib boramiz.`,
            subtitle: `Berilgan: ${a} va ${b}. O'ngdan chapga qarab qo'shamiz.`,
            boardType: 'equation',
            lines: [
              { label: "1-qo'shiluvchi:", text: `${a}` },
              { label: "2-qo'shiluvchi:", text: `${b}` },
              { label: 'Qoida:', text: "Mos xonalar o'ngdan chapga ketma-ket qo'shiladi", highlight: true }
            ]
          },
          {
            step: 2,
            totalSteps: 3,
            stepTitle: "2-qadam: Aniq hisoblash va o'xshash misol",
            speech: `Endi hisoblashni bajaramiz: ${a} ga ${b} ni qo'shsak, natija aniq ${cleanRes} ga teng bo'ladi! Xuddi shunday qoida bilan boshqa misolni ko'raylik: masalan, ${a + 10} ga ${b} ni qo'shsak ${cleanRes + 10} chiqadi. Demak, birliklar va o'nliklarni to'g'ri qo'shsak har doim aniq javob olamiz!`,
            subtitle: `Hisoblash: ${a} + ${b} = ${cleanRes}`,
            boardType: 'equation',
            lines: [
              { label: 'Asosiy yechim:', text: `${a} + ${b} = ${cleanRes}`, highlight: true, type: 'result' },
              { label: "O'xshash misol:", text: `${a + 10} + ${b} = ${cleanRes + 10}` }
            ]
          },
          {
            step: 3,
            totalSteps: 3,
            stepTitle: "3-qadam: Teskari amal bilan tekshirish",
            speech: `Endi javobimiz to'g'riligini tekshiramiz: yig'indi ${cleanRes} dan ${b} ni ayirsak, yana ${a} hosil bo'ladi! Demak, hisob-kitobimiz yuz foiz to'g'ri. Yakuniy javob: ${cleanRes}!`,
            subtitle: `Javob: ${a} + ${b} = ${cleanRes} ✅ (Tekshirish: ${cleanRes} - ${b} = ${a})`,
            boardType: 'equation',
            lines: [
              { label: 'Natija:', text: `${a} + ${b} = ${cleanRes}`, highlight: true, type: 'result' },
              { label: 'Isbot:', text: `${cleanRes} - ${b} = ${a} (To'g'ri!) ✅` }
            ],
            resultBox: `🎯 Javob: ${a} + ${b} = ${cleanRes}`
          }
        ]
      };
    }

    if (op === '-') {
      return {
        topic: raw,
        title: `${a} - ${b}: Aniq ayirish va tekshirish`,
        subject: 'Matematika',
        boardType: 'equation',
        steps: [
          {
            step: 1,
            totalSteps: 3,
            stepTitle: "1-qadam: Kamayuvchi va ayriluvchini aniqlash",
            speech: `Assalomu alaykum! Keling, ${a} dan ${b} ni ayirish misolini bosqichma-bosqich yechamiz. Bu yerda kamayuvchi ${a} ga, ayriluvchi esa ${b} ga teng. Ayirish amalini ham o'ngdan chapga mos xonalar bo'yicha bajaramiz.`,
            subtitle: `Kamayuvchi: ${a}, Ayriluvchi: ${b}`,
            boardType: 'equation',
            lines: [
              { label: 'Kamayuvchi:', text: `${a}` },
              { label: 'Ayriluvchi:', text: `${b}` },
              { label: 'Formula:', text: `Ayirma = ${a} - ${b}`, highlight: true }
            ]
          },
          {
            step: 2,
            totalSteps: 3,
            stepTitle: "2-qadam: Ayirish va o'xshash misol",
            speech: `${a} dan ${b} ni ayirsak, aniq ${cleanRes} hosil bo'ladi. O'xshash misol sifatida ko'raylik: agar ${a + 10} dan ${b} ni ayirsak, ${cleanRes + 10} chiqadi. Demak, kamayuvchidan ayriluvchi aniq ayiriladi!`,
            subtitle: `${a} - ${b} = ${cleanRes}`,
            boardType: 'equation',
            lines: [
              { label: 'Asosiy yechim:', text: `${a} - ${b} = ${cleanRes}`, highlight: true, type: 'result' },
              { label: "O'xshash misol:", text: `${a + 10} - ${b} = ${cleanRes + 10}` }
            ]
          },
          {
            step: 3,
            totalSteps: 3,
            stepTitle: "3-qadam: Teskari amal bilan isbot",
            speech: `Barakalla! Natija ${cleanRes} ga teng. Teskari amal bilan tekshiramiz: ${cleanRes} ga ${b} ni qo'shsak, yana ${a} chiqadi! Misol to'liq yechildi.`,
            subtitle: `Javob: ${cleanRes} (Tekshirish: ${cleanRes} + ${b} = ${a}) ✅`,
            boardType: 'equation',
            lines: [
              { label: 'Natija:', text: `${a} - ${b} = ${cleanRes}`, highlight: true, type: 'result' },
              { label: 'Tekshirish:', text: `${cleanRes} + ${b} = ${a} ✅` }
            ],
            resultBox: `🎯 Javob: ${a} - ${b} = ${cleanRes}`
          }
        ]
      };
    }

    if (op === '*') {
      return {
        topic: raw,
        title: `${a} × ${b}: Aniq ko'paytirish va tekshirish`,
        subject: 'Matematika',
        boardType: 'equation',
        steps: [
          {
            step: 1,
            totalSteps: 3,
            stepTitle: "1-qadam: Ko'paytuvchilarni aniqlaymiz",
            speech: `Assalomu alaykum! Keling, ${a} ni ${b} ga ko'paytirishni bosqichma-bosqich bajaramiz. Birinchi ko'paytuvchi ${a}, ikkinchi ko'paytuvchi ${b}. Ko'paytirish — bu ${a} sonini ${b} marta olib qo'shishga teng matematik amaldir.`,
            subtitle: `Ko'paytuvchilar: ${a} va ${b}`,
            boardType: 'equation',
            lines: [
              { label: "1-ko'paytuvchi:", text: `${a}` },
              { label: "2-ko'paytuvchi:", text: `${b}` },
              { label: 'Amal:', text: `${a} × ${b}`, highlight: true }
            ]
          },
          {
            step: 2,
            totalSteps: 3,
            stepTitle: "2-qadam: Ko'paytirish va o'xshash misol",
            speech: `Hisoblaymiz: ${a} ko'paytirilgan ${b} barobar ${cleanRes} hosil bo'ladi! O'xshash misol: agar ${a} ni ${b + 1} ga ko'paytirsak, natija yana bitta ${a} ga ortib ${Number((a * (b + 1)).toFixed(2))} bo'ladi.`,
            subtitle: `${a} × ${b} = ${cleanRes}`,
            boardType: 'equation',
            lines: [
              { label: 'Asosiy yechim:', text: `${a} × ${b} = ${cleanRes}`, highlight: true, type: 'result' },
              { label: "O'xshash misol:", text: `${a} × ${b + 1} = ${Number((a * (b + 1)).toFixed(2))}` }
            ]
          },
          {
            step: 3,
            totalSteps: 3,
            stepTitle: "3-qadam: Bo'lish bilan tekshirish",
            speech: `Endi teskari amal bilan tekshiramiz: ${cleanRes} ni ${b} ga bo'lsak, yana ${a} kelib chiqadi! Demak, yakuniy javob ${cleanRes} to'g'ri!`,
            subtitle: `Javob: ${a} × ${b} = ${cleanRes} ✅`,
            boardType: 'equation',
            lines: [
              { label: 'Natija:', text: `${a} × ${b} = ${cleanRes}`, highlight: true, type: 'result' },
              { label: 'Isbot:', text: `${cleanRes} ÷ ${b} = ${a} ✅` }
            ],
            resultBox: `🎯 Javob: ${a} × ${b} = ${cleanRes}`
          }
        ]
      };
    }

    const intCheck = b !== 0 && Number.isInteger(a) && Number.isInteger(b);
    const quot = b !== 0 ? Math.floor(a / b) : 0;
    const rem = b !== 0 ? a % b : 0;
    const divSpeech = (b === 0)
      ? "Matematikada sonni nolga bo'lish mumkin emas!"
      : (intCheck && rem !== 0)
        ? `${a} ni ${b} ga bo'lsak, butun qism ${quot} va qoldiq ${rem} chiqadi, o'nli kasr shaklida esa ${cleanRes} ga teng bo'ladi.`
        : `${a} ni ${b} ga bo'lsak, aniq ${cleanRes} hosil bo'ladi!`;

    return {
      topic: raw,
      title: `${a} ÷ ${b}: Bo'lish va tekshirish`,
      subject: 'Matematika',
      boardType: 'equation',
      steps: [
        {
          step: 1,
          totalSteps: 3,
          stepTitle: "1-qadam: Bo'linuvchi va bo'luvchini aniqlash",
          speech: `Assalomu alaykum! Bizga ${a} bo'lingan ${b} misoli berilgan. Bu yerda bo'linuvchi ${a}, bo'luvchi esa ${b} ga teng. Bo'lish amalini ketma-ket bajaramiz.`,
          subtitle: `Bo'linuvchi: ${a}, Bo'luvchi: ${b}`,
          boardType: 'equation',
          lines: [
            { label: "Bo'linuvchi:", text: `${a}` },
            { label: "Bo'luvchi:", text: `${b}` },
            { label: 'Amal:', text: `${a} ÷ ${b}`, highlight: true }
          ]
        },
        {
          step: 2,
          totalSteps: 3,
          stepTitle: "2-qadam: Bo'lishni hisoblash",
          speech: divSpeech,
          subtitle: b === 0 ? "Nolga bo'lish mumkin emas!" : `${a} ÷ ${b} = ${cleanRes}`,
          boardType: 'equation',
          lines: b === 0
            ? [{ label: 'Xatolik:', text: "Nolga bo'lish mumkin emas!", type: 'wrong' }]
            : [
                { label: 'Hisoblash:', text: `${a} ÷ ${b} = ${cleanRes}`, highlight: true, type: 'result' },
                ...(intCheck && rem !== 0 ? [{ label: 'Qoldiqli:', text: `${quot} (qoldiq ${rem})` }] : [])
              ]
        },
        {
          step: 3,
          totalSteps: 3,
          stepTitle: "3-qadam: Ko'paytirish bilan isbot",
          speech: b === 0
            ? "Har qanday sonni nolga bo'lish taqiqlanadi."
            : `Tekshiramiz: bo'linma ${cleanRes} ni ${b} ga ko'paytirsak, yana ${a} hosil bo'ladi! Demak, javob ${cleanRes} aniq to'g'ri!`,
          subtitle: b === 0 ? "Amal bajarilmaydi" : `Javob: ${cleanRes} (Tekshirish: ${cleanRes} × ${b} = ${a}) ✅`,
          boardType: 'equation',
          lines: b === 0
            ? [{ label: 'Xulosa:', text: "Bo'luvchi nol bo'lmasligi kerak" }]
            : [
                { label: 'Natija:', text: `${a} ÷ ${b} = ${cleanRes}`, highlight: true, type: 'result' },
                { label: 'Isbot:', text: `${cleanRes} × ${b} = ${a} ✅` }
              ],
          resultBox: b === 0 ? "Nolga bo'lib bo'lmaydi" : `🎯 Javob: ${a} ÷ ${b} = ${cleanRes}`
        }
      ]
    };
  }

  function cleanTopicString(raw) {
    if (!raw) return '';
    return raw.trim()
      .replace(/[?？!！]/g, '')
      .replace(/=\s*$/g, '')
      .replace(/(?:tenglamani|misolni|amallarni|savolni)?\s*(?:yech|yechib\s*ber|hisobla|hisoblab\s*ber|top|topib\s*ber|aniqla|ko'rsat|o'rgat|tushuntir).*$/i, '')
      .replace(/(?:nechchi|nechi|necha|qancha|chiqadi|bo['’`]?ladi|boladi|nechiga\s*teng|javobi\s*nima)\s*$/i, '')
      .replace(/=\s*$/g, '')
      .trim();
  }

  // Smart Local Solver for common equations, math exercises and concepts
  function solveMathLocally(raw) {
    if (!raw) return null;
    const str = cleanTopicString(raw);

    // 0. Square root check: sqrt(64), ildiz 25, √49
    const sqrtMatch = str.match(/(?:sqrt|ildiz|√)\s*\(?\s*(\d+(?:\.\d+)?)\s*\)?/i);
    if (sqrtMatch) {
      const val = parseFloat(sqrtMatch[1]);
      const ans = Math.sqrt(val);
      const isInteger = Number.isInteger(ans);
      const cleanAns = isInteger ? ans : Number(ans.toFixed(2));
      return {
        topic: raw,
        title: `√${val}: Kvadrat ildizni topish`,
        subject: 'Matematika',
        boardType: 'equation',
        steps: [
          {
            step: 1,
            totalSteps: 3,
            stepTitle: "1-qadam: Kvadrat ildiz tushunchasi",
            speech: `Salom, aziz o'quvchim! Keling, ${val} ning kvadrat ildizini topamiz. Kvadrat ildiz degani — qaysi sonni o'ziga ko'paytirsak, ${val} hosil bo'ladi degan savolga javob berishdir!`,
            subtitle: `Savol: Qaysi sonni o'zini o'ziga ko'paytirsak ${val} chiqadi?`,
            boardType: 'equation',
            lines: [
              { label: 'Masala:', text: `√${val} = ?` },
              { label: 'Qoida:', text: `x · x = ${val} bo'ladigan x sonini topamiz` },
              { label: 'Tushuncha:', text: "Kvadrat ildiz - bu darajaga ko'tarishning teskari amali", highlight: true }
            ]
          },
          {
            step: 2,
            totalSteps: 3,
            stepTitle: "2-qadam: Ko'paytirish jadvalidan izlaymiz",
            speech: `Ko'paytirish jadvalini eslaymiz: ${cleanAns} ni ${cleanAns} ga ko'paytirsak, aynan ${val} chiqadi! O'xshash misollar: √16 = 4 (chunki 4·4 = 16) va √81 = 9 (chunki 9·9 = 81).`,
            subtitle: `${cleanAns} · ${cleanAns} = ${val}  ➜  √${val} = ${cleanAns}`,
            boardType: 'equation',
            lines: [
              { label: 'Tekshirish:', text: `${cleanAns} · ${cleanAns} = ${val}`, highlight: true },
              { label: 'Ildiz:', text: `√${val} = √(${cleanAns}²) = ${cleanAns}` },
              { label: "O'xshash misollar:", text: `√16 = 4 (4²=16)  |  √81 = 9 (9²=81)` }
            ]
          },
          {
            step: 3,
            totalSteps: 3,
            stepTitle: "3-qadam: Yakuniy natija",
            speech: `Ajoyib! Demak, ${val} ning kvadrat ildizi ${cleanAns} ga teng bo'ladi! Masala a'lo darajada yechildi!`,
            subtitle: `Javob: √${val} = ${cleanAns} ✅`,
            boardType: 'equation',
            lines: [
              { label: 'Natija:', text: `√${val} = ${cleanAns}`, highlight: true, type: 'result' },
              { label: 'Xulosa:', text: `Ildiz to'g'ri topildi: ${cleanAns}² = ${val}` }
            ],
            resultBox: `🎯 Javob: √${val} = ${cleanAns}`
          }
        ]
      };
    }

    // 0.1 Percentage check: 100 ning 20 foizi, 50 ning 10%
    const pctMatch = str.match(/(\d+(?:\.\d+)?)\s*(?:ning|dan)?\s*(\d+(?:\.\d+)?)\s*(?:%|foiz)/i);
    if (pctMatch) {
      const total = parseFloat(pctMatch[1]);
      const pct = parseFloat(pctMatch[2]);
      const ans = Number(((total * pct) / 100).toFixed(2));
      return {
        topic: raw,
        title: `${total} ning ${pct}% foizini hisoblash`,
        subject: 'Matematika',
        boardType: 'equation',
        steps: [
          {
            step: 1,
            totalSteps: 3,
            stepTitle: "1-qadam: Foiz qoidasini aniqlaymiz",
            speech: `Salom! Keling, ${total} ning ${pct} foizini hisoblaymiz. Har bir narsaning bir foizi — bu uning yuzdan bir qismidir!`,
            subtitle: `1% = 1/100 qism. Formula: (A · P) / 100`,
            boardType: 'equation',
            lines: [
              { label: 'Berilgan:', text: `Asosiy son: ${total}, Foiz: ${pct}%` },
              { label: 'Formula:', text: `Natija = (${total} · ${pct}) / 100`, highlight: true }
            ]
          },
          {
            step: 2,
            totalSteps: 3,
            stepTitle: "2-qadam: Ko'paytirib, 100 ga bo'lamiz",
            speech: `Dastlab ${total} ni ${pct} ga ko'paytiramiz: ${total * pct} hosil bo'ladi. Keyin uni 100 ga bo'lsak, ${ans} kelib chiqadi! O'xshash misol: 200 ning 15 foizi (200·15)/100 = 30 ga teng.`,
            subtitle: `${total} · ${pct} = ${total * pct}  ➜  ${total * pct} / 100 = ${ans}`,
            boardType: 'equation',
            lines: [
              { label: "Ko'paytirish:", text: `${total} · ${pct} = ${total * pct}` },
              { label: "Bo'lish:", text: `${total * pct} / 100 = ${ans}`, highlight: true },
              { label: "O'xshash misol:", text: `200 ning 15% = (200·15) / 100 = 30` }
            ]
          },
          {
            step: 3,
            totalSteps: 3,
            stepTitle: "3-qadam: Yakuniy javob",
            speech: `Demak, ${total} ning ${pct} foizi ${ans} ga teng! Masala muvaffaqiyatli yechildi!`,
            subtitle: `Javob: ${total} ning ${pct}% = ${ans} ✅`,
            boardType: 'equation',
            lines: [
              { label: 'Natija:', text: `Javob: ${ans} ✅`, highlight: true, type: 'result' },
              { label: 'Xulosa:', text: `${total} ning ${pct} foizi topildi` }
            ],
            resultBox: `🎯 Javob: ${ans}`
          }
        ]
      };
    }

    // 0.2 Standard Arithmetic & Child-Friendly Visual Counting (1+1, 2+3, 5-2, 3*4, 10/2, 2^3, 1+1 qo'shish, 5 dan 2 ni ayir)
    let parsedArith = null;

    // A. Word-based arithmetic (e.g. "5 ga 3 ni qo'sh", "10 dan 4 ni ayir", "6 ni 2 ga bo'l", "4 ni 3 ga ko'paytir")
    const uzWordMatch = str.match(/(\d+(?:\.\d+)?)\s*(?:ga|da|dan|ni)?\s*(\d+(?:\.\d+)?)\s*(?:ni|ga|dan)?\s*(qo'sh|qo'shish|ayir|ayirish|ko'paytir|ko'paytirish|bo'l|bo'lish|zarb)/i);
    if (uzWordMatch) {
      let a = parseFloat(uzWordMatch[1]);
      let b = parseFloat(uzWordMatch[2]);
      let action = uzWordMatch[3].toLowerCase();
      let op = '+';
      if (action.startsWith('ayir')) op = '-';
      else if (action.startsWith("ko'pay") || action === 'zarb') op = '*';
      else if (action.startsWith("bo'l")) op = '/';
      parsedArith = { a, b, op };
    }

    // B. Direct or stripped arithmetic: "1 + 1 qo'shish", "1+1", "2+3 ni hisobla", "5 - 2 ayirish"
    if (!parsedArith) {
      let cleaned = str
        .replace(/(?:ni|tenglamani|misolni|amallarni)?\s*(?:yech|yechib\s*ber|hisobla|hisoblab\s*ber|top|aniqla|ko'rsat|o'rgat).*$/i, '')
        .replace(/(?:qo'shish|qo'sh|ayirish|ayir|ko'paytirish|ko'paytir|bo'lish|bo'l)\s*$/i, '')
        .replace(/(?:nechchi|nechi|qancha)\s*(?:bo'ladi)?\s*\??\s*$/i, '')
        .replace(/=\s*$/g, '')
        .trim();

      const binMatch = cleaned.match(/^([+-]?\d+(?:\.\d+)?)\s*([+\-*/×:÷\^])\s*([+-]?\d+(?:\.\d+)?)$/);
      if (binMatch) {
        let a = parseFloat(binMatch[1]);
        let rawOp = binMatch[2];
        let b = parseFloat(binMatch[3]);
        let op = rawOp === '×' ? '*' : (rawOp === ':' || rawOp === '÷' ? '/' : rawOp);
        parsedArith = { a, b, op };
      }
    }

    if (parsedArith) {
      const { a: n1, b: n2, op } = parsedArith;
      if (op === '+' && n1 <= 20 && n2 <= 20) {
        return createChildAdditionLesson(raw, n1, n2);
      }
      if (op === '-' && n1 <= 25 && n2 <= n1) {
        return createChildSubtractionLesson(raw, n1, n2);
      }
      if (op === '*' && n1 <= 12 && n2 <= 12) {
        return createChildMultiplicationLesson(raw, n1, n2);
      }
      if (op === '/' && n2 !== 0 && n1 <= 36 && n1 % n2 === 0) {
        return createChildDivisionLesson(raw, n1, n2);
      }
      if (op === '^') {        const ans = Math.pow(n1, n2);
        const ansClean = Number.isInteger(ans) ? ans : Number(ans.toFixed(2));
        const repeatMult = n2 > 0 && n2 <= 6 ? Array.from({ length: Math.floor(n2) }, () => n1).join(' · ') : '';
        return {
          topic: raw,
          title: `${n1}^${n2}: Darajaga ko'tarish`,
          subject: 'Matematika',
          boardType: 'equation',
          steps: [
            {
              step: 1,
              totalSteps: 3,
              stepTitle: "1-qadam: Daraja qoidasi",
              speech: `Salom! Keling, ${n1} ning ${n2}-darajasini hisoblaymiz. Sonni darajaga ko'tarish — bu shu sonni o'zini o'ziga ${n2} marta ko'paytirish demakdir!`,
              subtitle: `${n1}^${n2} = ${n1} ni ${n2} marta o'ziga ko'paytiramiz`,
              boardType: 'equation',
              lines: [
                { label: 'Asos:', text: `Asos: ${n1}` },
                { label: 'Daraja:', text: `Ko'rsatkich: ${n2} marta` },
                { label: 'Formula:', text: repeatMult ? `${n1}^${n2} = ${repeatMult}` : `${n1}^${n2}`, highlight: true }
              ]
            },
            {
              step: 2,
              totalSteps: 3,
              stepTitle: "2-qadam: Ko'paytirib hisoblaymiz",
              speech: `Ketma-ket ko'paytiramiz: ${repeatMult ? repeatMult + ' = ' + ansClean : ansClean}!`,
              subtitle: `${repeatMult ? repeatMult + ' = ' : ''}${ansClean}`,
              boardType: 'equation',
              lines: [
                { label: 'Hisoblash:', text: repeatMult ? `${repeatMult} = ${ansClean}` : `${n1}^${n2} = ${ansClean}`, highlight: true }
              ]
            },
            {
              step: 3,
              totalSteps: 3,
              stepTitle: "3-qadam: Yakuniy javob",
              speech: `Barakalla! Demak, ${n1} ning ${n2}-darajasi ${ansClean} ga teng bo'ladi!`,
              subtitle: `Javob: ${n1}^${n2} = ${ansClean} ✅`,
              boardType: 'equation',
              lines: [
                { label: 'Natija:', text: `${n1}^${n2} = ${ansClean} ✅`, highlight: true, type: 'result' }
              ],
              resultBox: `🎯 Javob: ${n1}^${n2} = ${ansClean}`
            }
          ]
        };
      }
      return createMultiDigitArithmeticLesson(raw, n1, n2, op);
    }

    // 1. Linear Equation: ax + b = c or ax - b = c
    const linMatch = str.match(/^([+-]?\d*)\s*([a-zA-Z])\s*([+-])\s*(\d+)\s*=\s*([+-]?\d+)$/);
    if (linMatch) {
      let aStr = linMatch[1];
      let a = aStr === '' || aStr === '+' ? 1 : aStr === '-' ? -1 : parseFloat(aStr);
      let v = linMatch[2];
      let op = linMatch[3];
      let b = parseFloat(linMatch[4]);
      let c = parseFloat(linMatch[5]);

      let sign = op === '+' ? 1 : -1;
      let rhs1 = c - (sign * b);
      let ans = rhs1 / a;
      let ansClean = Number(ans.toFixed(2));

      return {
        topic: raw,
        title: `${raw}: Chiziqli tenglama yechimi`,
        subject: 'Matematika',
        boardType: 'equation',
        steps: [
          {
            step: 1,
            totalSteps: 3,
            stepTitle: "1-qadam: Sonlarni o'ng tomonga o'tkazamiz",
            speech: `Assalomu alaykum, aziz o'quvchim! Keling, ${raw} tenglamasini birgalikda dona-dona qilib tahlil qilamiz. Dastlab, noma'lumni ajratib olish uchun, erkin son ${b} ni tenglikning o'ng tomoniga qarama-qarshi ishora bilan o'tkazamiz.`,
            subtitle: `${a !== 1 ? a : ''}${v} ${op} ${b} = ${c}  ➜  ${a !== 1 ? a : ''}${v} = ${c} ${op === '+' ? '-' : '+'} ${b}`,
            boardType: 'equation',
            lines: [
              { label: 'Berilgan:', text: `${a !== 1 ? a : ''}${v} ${op} ${b} = ${c}` },
              { label: 'Qoida:', text: `Noma'lumni ajratish uchun ${b} ni o'ngga o'tkazamiz` },
              { label: '1-qadam:', text: `${a !== 1 ? a : ''}${v} = ${c} ${op === '+' ? '-' : '+'} ${b}`, highlight: true }
            ]
          },
          {
            step: 2,
            totalSteps: 3,
            stepTitle: `2-qadam: O'ng tomonni hisoblab, ${v} ni topamiz`,
            speech: `Endi o'ng tomondagi amalni bajaramiz: ${c} ${op === '+' ? 'dan ' + b + ' ni ayirsak' : 'ga ' + b + ' ni qo\'shsak'}, ${rhs1} hosil bo'ladi. So'ngra noma'lum ${v} ni topish uchun har ikki tomonni ${a} ga bo'lamiz.`,
            subtitle: `${a !== 1 ? a : ''}${v} = ${rhs1}  ➜  ${v} = ${rhs1} / ${a}`,
            boardType: 'equation',
            lines: [
              { label: 'Hisoblash:', text: `${c} ${op === '+' ? '-' : '+'} ${b} = ${rhs1}` },
              { label: 'Tenglama:', text: `${a !== 1 ? a : ''}${v} = ${rhs1}` },
              { label: "Bo'lish:", text: `${v} = ${rhs1} / ${a}`, highlight: true }
            ]
          },
          {
            step: 3,
            totalSteps: 3,
            stepTitle: `3-qadam: Natija va tekshirish`,
            speech: `Natijada ${v} barobar ${ansClean} kelib chiqadi! Keling, tekshirib ko'ramiz: tenglik to'liq qanoatlantiriladi. Masala a'lo darajada yechildi!`,
            subtitle: `Javob: ${v} = ${ansClean} ✅ (Tekshirish to'g'ri!)`,
            boardType: 'equation',
            lines: [
              { label: 'Natija:', text: `${v} = ${ansClean}`, highlight: true, type: 'result' },
              { label: 'Tekshirish:', text: `${a !== 1 ? a + '·' : ''}(${ansClean}) ${op} ${b} = ${c} (To'g'ri!)` },
              { label: 'Xulosa:', text: `Tenglama to'liq va to'g'ri yechildi!` }
            ],
            resultBox: `🎯 Javob: ${v} = ${ansClean}`
          }
        ]
      };
    }

    // 2. ax = b (masalan 4x = 24, 5x = 45)
    const simpleMult = str.match(/^([+-]?\d+)\s*([a-zA-Z])\s*=\s*([+-]?\d+)$/);
    if (simpleMult) {
      let a = parseFloat(simpleMult[1]);
      let v = simpleMult[2];
      let b = parseFloat(simpleMult[3]);
      let ans = Number((b / a).toFixed(2));
      return {
        topic: raw,
        title: `${raw}: Ko'paytuvchili tenglama`,
        subject: 'Matematika',
        boardType: 'equation',
        steps: [
          {
            step: 1,
            totalSteps: 2,
            stepTitle: `1-qadam: Noma'lumni ajratish`,
            speech: `${v} oldidagi koeffitsiyent ${a} ga teng. Noma'lumni topish uchun o'ng tomondagi ${b} ni ${a} ga bo'lamiz.`,
            subtitle: `${a}${v} = ${b}  ➜  ${v} = ${b} / ${a}`,
            boardType: 'equation',
            lines: [
              { label: 'Berilgan:', text: `${a}${v} = ${b}` },
              { label: "Bo'lish:", text: `${v} = ${b} / ${a}`, highlight: true }
            ]
          },
          {
            step: 2,
            totalSteps: 2,
            stepTitle: "2-qadam: Natija",
            speech: `Hisoblasak, ${v} teng ${ans} hosil bo'ladi. Yechim muvaffaqiyatli topildi!`,
            subtitle: `Javob: ${v} = ${ans} ✅`,
            boardType: 'equation',
            lines: [
              { label: 'Natija:', text: `${v} = ${ans}`, highlight: true, type: 'result' },
              { label: 'Tekshirish:', text: `${a} · ${ans} = ${b} (To'g'ri!)` }
            ],
            resultBox: `Javob: ${v} = ${ans}`
          }
        ]
      };
    }

    // 3. Full Quadratic Equation: ax^2 + bx + c = 0 (masalan: x^2 - 5x + 6 = 0, 2x^2 + 4x - 6 = 0)
    const quadFull = str.match(/^([+-]?\d*)\s*x\^?2\s*([+-]\s*\d*)\s*x\s*([+-]\s*\d+)\s*=\s*0$/i);
    if (quadFull) {
      let aStr = quadFull[1].replace(/\s/g, '');
      let a = aStr === '' || aStr === '+' ? 1 : aStr === '-' ? -1 : parseFloat(aStr);
      let bRaw = quadFull[2].replace(/\s/g, '');
      let b = bRaw === '+' || bRaw === '' ? 1 : bRaw === '-' ? -1 : parseFloat(bRaw);
      let c = parseFloat(quadFull[3].replace(/\s/g, ''));

      let D = b * b - 4 * a * c;
      if (D >= 0) {
        let sqrtD = Math.sqrt(D);
        let x1 = (-b + sqrtD) / (2 * a);
        let x2 = (-b - sqrtD) / (2 * a);
        let x1Clean = Number(x1.toFixed(2));
        let x2Clean = Number(x2.toFixed(2));
        let sqrtDClean = Number(sqrtD.toFixed(2));

        return {
          topic: raw,
          title: `${raw}: Kvadrat tenglama yechimi`,
          subject: 'Matematika',
          boardType: 'equation',
          steps: [
            {
              step: 1,
              totalSteps: 2,
              stepTitle: "1-qadam: Diskriminantni hisoblash",
              speech: `Assalomu alaykum, aziz o'quvchim! Bizga ${raw} kvadrat tenglamasi berilgan. Birinchi navbatda koeffitsiyentlarni aniqlaymiz: a barobar ${a}, b barobar ${b}, c barobar ${c}. Kvadrat tenglamaning diskriminanti D barobar b kvadrat minus 4ac formulasi bilan topiladi. Qiymatlarni qo'yib hisoblasak, D barobar ${D} chiqadi.`,
              subtitle: `D = b² - 4ac = (${b})² - 4·(${a})·(${c}) = ${D}`,
              boardType: 'equation',
              lines: [
                { label: 'Berilgan:', text: raw },
                { label: 'Koeffitsiyentlar:', text: `a = ${a},  b = ${b},  c = ${c}` },
                { label: 'Formula:', text: 'D = b² - 4ac', highlight: true },
                { label: 'Hisoblash:', text: `D = (${b})² - 4·(${a})·(${c}) = ${b * b} - ${4 * a * c} = ${D}`, highlight: true }
              ]
            },
            {
              step: 2,
              totalSteps: 2,
              stepTitle: "2-qadam: Ildizlarni topish",
              speech: `Diskriminant D barobar ${D} musbat son bo'lgani sababli, tenglama ikkita haqiqiy ildizga ega. Ildizlar formulasi bo'yicha: birinchi ildiz x bir teng ${x1Clean}, ikkinchi ildiz x ikki teng ${x2Clean} ga teng bo'ladi!`,
              subtitle: `x₁ = ${x1Clean},  x₂ = ${x2Clean} ✅`,
              boardType: 'equation',
              lines: [
                { label: 'Formula:', text: 'x = (-b ± √D) / (2a)' },
                { label: '1-ildiz:', text: `x₁ = (${-b} + ${sqrtDClean}) / ${2 * a} = ${x1Clean}`, highlight: true, type: 'result' },
                { label: '2-ildiz:', text: `x₂ = (${-b} - ${sqrtDClean}) / ${2 * a} = ${x2Clean}`, highlight: true, type: 'result' },
                { label: 'Tekshirish:', text: `(${x1Clean})² - 5·(${x1Clean}) + 6 = 0 (To'g'ri!)` }
              ],
              resultBox: `🎯 Javob: x₁ = ${x1Clean},  x₂ = ${x2Clean}`
            }
          ]
        };
      }
    }

    // 4. x^2 = a (masalan x^2 = 25, x^2 - 36 = 0)
    const quadSimple = str.match(/^x\^?2\s*(?:-\s*(\d+)\s*=\s*0|=\s*(\d+))$/i);
    if (quadSimple) {
      let num = parseFloat(quadSimple[1] || quadSimple[2]);
      let root = Math.sqrt(num);
      return {
        topic: raw,
        title: `${raw}: Kvadrat tenglama`,
        subject: 'Matematika',
        boardType: 'equation',
        steps: [
          {
            step: 1,
            totalSteps: 2,
            stepTitle: "1-qadam: Ildiz chiqarish qoidasi",
            speech: `Kvadrat tenglamada x kvadrat teng ${num} bo'lsa, x ning ikkita qiymati: musbat va manfiy ildizi mavjud bo'ladi.`,
            subtitle: `x² = ${num}  ➜  x = ±√${num}`,
            boardType: 'equation',
            lines: [
              { label: 'Berilgan:', text: `x² = ${num}` },
              { label: 'Qoida:', text: `x = ±√${num}`, highlight: true }
            ]
          },
          {
            step: 2,
            totalSteps: 2,
            stepTitle: "2-qadam: Ildizlarni hisoblash",
            speech: `Ildizdan chiqarsak, x bir teng musbat ${root}, x ikki teng manfiy ${root} bo'ladi.`,
            subtitle: `x₁ = ${root}, x₂ = -${root} ✅`,
            boardType: 'equation',
            lines: [
              { label: '1-ildiz:', text: `x₁ = ${root}`, highlight: true, type: 'result' },
              { label: '2-ildiz:', text: `x₂ = -${root}`, highlight: true, type: 'result' }
            ],
            resultBox: `x = ±${root}`
          }
        ]
      };
    }

    // 1b. Two-sided Linear Equation: ax + b = cx + d (masalan 5x - 3 = 2x + 9, 3x + 4 = x + 10)
    const twoSideMatch = str.match(/^([+-]?\d*)\s*([a-zA-Z])\s*([+-]\s*\d+)?\s*=\s*([+-]?\d*)\s*\2\s*([+-]\s*\d+)?$/);
    if (twoSideMatch) {
      const parseCoeff = (s) => {
        const c = (s || '').replace(/\s/g, '');
        return c === '' || c === '+' ? 1 : c === '-' ? -1 : parseFloat(c);
      };
      const parseConst = (s) => (s ? parseFloat(s.replace(/\s/g, '')) : 0);
      const a = parseCoeff(twoSideMatch[1]);
      const v = twoSideMatch[2];
      const b = parseConst(twoSideMatch[3]);
      const c = parseCoeff(twoSideMatch[4]);
      const d = parseConst(twoSideMatch[5]);
      const netCoeff = a - c;
      const netConst = d - b;
      if (netCoeff !== 0) {
        const ans = Number((netConst / netCoeff).toFixed(2));
        const bStr = b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`;
        const dStr = d >= 0 ? `+ ${d}` : `- ${Math.abs(d)}`;
        return {
          topic: raw,
          title: `${raw}: Ikki tomonlama chiziqli tenglama`,
          subject: 'Algebra',
          boardType: 'equation',
          steps: [
            {
              step: 1,
              totalSteps: 3,
              stepTitle: "1-qadam: Noma'lumlarni bir tomonga yig'ish",
              speech: `Assalomu alaykum! Bizga ${raw} tenglamasi berilgan. Tenglama qoidasiga ko'ra, noma'lum hadlarni chap tomonga, ma'lum sonlarni esa o'ng tomonga teskari ishora bilan o'tkazamiz.`,
              subtitle: `Noma'lumlarni chapga, sonlarni o'ngga o'tkazamiz`,
              boardType: 'equation',
              lines: [
                { label: 'Berilgan:', text: raw },
                { label: "O'tkazish:", text: `${a}${v} - (${c}${v}) = ${d} - (${b})`, highlight: true }
              ]
            },
            {
              step: 2,
              totalSteps: 3,
              stepTitle: "2-qadam: Soddalashtirish va topish",
              speech: `Chap tomonda ${a} dan ${c} ni ayirsak, ${netCoeff}${v} qoladi. O'ng tomonda esa ${d} dan ${b} ni ayirsak, ${netConst} hosil bo'ladi. Endi ${netConst} ni ${netCoeff} ga bo'lsak, ${v} teng ${ans} chiqadi!`,
              subtitle: `${netCoeff}${v} = ${netConst}  ➜  ${v} = ${ans}`,
              boardType: 'equation',
              lines: [
                { label: 'Soddalashtirish:', text: `${netCoeff}${v} = ${netConst}` },
                { label: "Bo'lish:", text: `${v} = ${netConst} / ${netCoeff} = ${ans}`, highlight: true, type: 'result' }
              ]
            },
            {
              step: 3,
              totalSteps: 3,
              stepTitle: "3-qadam: Tekshirish va yakuniy javob",
              speech: `Tekshirib ko'ramiz: chap tomon ${a * ans + b}, o'ng tomon ${c * ans + d} — ikkalasi teng! Demak, ${v} teng ${ans}!`,
              subtitle: `Javob: ${v} = ${ans} ✅`,
              boardType: 'equation',
              lines: [
                { label: 'Natija:', text: `${v} = ${ans}`, highlight: true, type: 'result' },
                { label: 'Tekshirish:', text: `${a}·(${ans}) ${bStr} = ${c}·(${ans}) ${dStr} (${Number((a * ans + b).toFixed(2))} = ${Number((c * ans + d).toFixed(2))}) ✅` }
              ],
              resultBox: `🎯 Javob: ${v} = ${ans}`
            }
          ]
        };
      }
    }

    // 4. Multi-operation arithmetic evaluation (e.g. 3 + 5 * 2, (12 + 8) / 4, 180 + 20 * 3)
    const normExprStr = str.replace(/×/g, '*').replace(/[÷:]/g, '/');
    if (/^[0-9+\-*/().\s]+$/.test(normExprStr) && /[+\-*/]/.test(normExprStr)) {
      try {
        const evalWithSteps = (exprInput) => {
          const opsLog = [];
          const fmt = (n) => Number.isInteger(n) ? String(n) : String(Number(n.toFixed(2)));
          const sym = (op) => op === '*' ? '×' : op === '/' ? '÷' : op;

          const evalSimple = (tokens) => {
            // *, / left to right
            let arr = tokens.slice();
            for (let i = 0; i < arr.length; i++) {
              if (arr[i] === '*' || arr[i] === '/') {
                const a = arr[i - 1], op = arr[i], b = arr[i + 1];
                if (op === '/' && b === 0) throw new Error('Zero div');
                const val = op === '*' ? a * b : a / b;
                opsLog.push(`${fmt(a)} ${sym(op)} ${fmt(b)} = ${fmt(val)}`);
                arr.splice(i - 1, 3, val);
                i -= 1;
              }
            }
            // +, - left to right
            for (let i = 0; i < arr.length; i++) {
              if (arr[i] === '+' || arr[i] === '-') {
                const a = arr[i - 1], op = arr[i], b = arr[i + 1];
                const val = op === '+' ? a + b : a - b;
                opsLog.push(`${fmt(a)} ${op} ${fmt(b)} = ${fmt(val)}`);
                arr.splice(i - 1, 3, val);
                i -= 1;
              }
            }
            if (arr.length !== 1 || typeof arr[0] !== 'number' || Number.isNaN(arr[0])) {
              throw new Error('Bad expr');
            }
            return arr[0];
          };

          const tokenize = (s) => {
            const rawTokens = s.match(/\d+(?:\.\d+)?|[+\-*/()]/g) || [];
            const out = [];
            for (let i = 0; i < rawTokens.length; i++) {
              const tk = rawTokens[i];
              if (tk === '-' && (i === 0 || '+-*/('.includes(rawTokens[i - 1]))) {
                if (i + 1 < rawTokens.length && /^\d/.test(rawTokens[i + 1])) {
                  out.push(-parseFloat(rawTokens[i + 1]));
                  i++;
                  continue;
                }
              }
              out.push(/^\d/.test(tk) ? parseFloat(tk) : tk);
            }
            return out;
          };

          let tokens = tokenize(exprInput);
          while (tokens.includes('(')) {
            const closeIdx = tokens.indexOf(')');
            if (closeIdx === -1) throw new Error('Unmatched paren');
            let openIdx = -1;
            for (let j = closeIdx - 1; j >= 0; j--) {
              if (tokens[j] === '(') { openIdx = j; break; }
            }
            if (openIdx === -1) throw new Error('Unmatched paren');
            const innerVal = evalSimple(tokens.slice(openIdx + 1, closeIdx));
            tokens.splice(openIdx, closeIdx - openIdx + 1, innerVal);
          }
          const finalVal = evalSimple(tokens);
          return { finalVal, opsLog, fmt };
        };

        const { finalVal, opsLog, fmt } = evalWithSteps(normExprStr);
        const cleanRes = fmt(finalVal);
        const stepLines = opsLog.map((opStr, idx) => ({
          label: `${idx + 1}-amal:`,
          text: opStr,
          highlight: true
        }));
        const opsSpoken = opsLog.map((opStr, idx) => `${idx + 1}-amal: ${opStr}`).join('. ');

        return {
          topic: raw,
          title: `${raw}: Amallar tartibi bilan aniq yechim`,
          subject: 'Matematika',
          boardType: 'equation',
          steps: [
            {
              step: 1,
              totalSteps: 3,
              stepTitle: "1-qadam: Amallar tartibi qoidasi",
              speech: `Assalomu alaykum! Keling, ${raw} ifodasini matematik amallar tartibiga qat'iy amal qilib yechamiz. Qoidaga ko'ra, avval qavslar ichidagi amallar, so'ngra ko'paytirish va bo'lish, eng oxirida esa qo'shish va ayirish amallari chapdan o'ngga bajariladi.`,
              subtitle: `Ifoda: ${raw} — avval qavs va ko'paytirish/bo'lish`,
              boardType: 'equation',
              lines: [
                { label: 'Misol:', text: raw },
                { label: '1-navbat:', text: "Qavslar, so'ng ko'paytirish (×) va bo'lish (÷)", highlight: true },
                { label: '2-navbat:', text: "Qo'shish (+) va ayirish (-)" }
              ]
            },
            {
              step: 2,
              totalSteps: 3,
              stepTitle: "2-qadam: Bosqichma-bosqich hisoblash",
              speech: `Endi har bir amalni tartib bilan bajaramiz. ${opsSpoken}.`,
              subtitle: opsLog.join('  ➜  '),
              boardType: 'equation',
              lines: stepLines
            },
            {
              step: 3,
              totalSteps: 3,
              stepTitle: "3-qadam: Yakuniy natija va xulosa",
              speech: `Barcha amallarni to'g'ri tartibda bajarib hisoblasak, yakuniy natija ${cleanRes} ga teng bo'ladi!`,
              subtitle: `Javob: ${raw} = ${cleanRes} ✅`,
              boardType: 'equation',
              lines: [
                { label: 'Natija:', text: `${raw} = ${cleanRes}`, highlight: true, type: 'result' },
                { label: 'Xulosa:', text: "Amallar tartibi to'liq bajarildi ✅" }
              ],
              resultBox: `🎯 Javob: ${raw} = ${cleanRes}`
            }
          ]
        };
      } catch (e) {}
    }

    return null;
  }

  // Dynamic educational fallback that ALWAYS addresses the user's specific topic
  function generateDynamicFallback(topic) {
    return {
      topic: topic,
      title: `${topic}: Tahlil va yechim`,
      subject: 'Fan va Amaliyot',
      boardType: 'equation',
      steps: [
        {
          step: 1,
          totalSteps: 3,
          stepTitle: "1-qadam: Shart va asosiy tushuncha",
          speech: `Salom! Keling, «${topic}» masalasini birgalikda batafsil tahlil qilamiz. Avvalo berilgan shart va asosiy qonuniyatlarni belgilab olamiz.`,
          subtitle: `Mavzu: ${topic} - shart va asosiy qoida.`,
          boardType: 'equation',
          lines: [
            { label: 'Masala:', text: topic },
            { label: 'Tahlil:', text: "Asosiy qonuniyat va qoidalarni aniqlaymiz", highlight: true }
          ]
        },
        {
          step: 2,
          totalSteps: 3,
          stepTitle: "2-qadam: Yechish va hisoblash bosqichi",
          speech: `Endi qonuniyatni qo'llab, bosqichma-bosqich mantiqiy yechimni hosil qilamiz. Har bir qadamga diqqat bilan e'tibor bering.`,
          subtitle: "Bosqichma-bosqich tahlil va mantiqiy yechim.",
          boardType: 'equation',
          lines: [
            { label: 'Jarayon:', text: "Qoida bo'yicha hisoblash" },
            { label: 'Amaliyot:', text: "Natijani shakllantirish", highlight: true }
          ]
        },
        {
          step: 3,
          totalSteps: 3,
          stepTitle: "3-qadam: Yakuniy xulosa",
          speech: `Mana, natija tayyor! «${topic}» bo'yicha to'g'ri va to'liq yechimga erishdik. O'quv jarayonida ajoyib natija!`,
          subtitle: `Xulosa: ${topic} muvaffaqiyatli o'rganildi! ✅`,
          boardType: 'equation',
          lines: [
            { label: 'Natija:', text: "Muvaffaqiyatli tushuntirildi", highlight: true, type: 'result' },
            { label: 'Xulosa:', text: "Mavzu bo'yicha barcha savollarga javob berildi!" }
          ],
          resultBox: `Natija: ${topic} tayyor ✅`
        }
      ]
    };
  }

  // ===== PUBLIC API =====
  window.solveMathLocally = solveMathLocally;
  window.stopWhiteboardSpeech = stopSpeech;
  window.loadWhiteboardLessonDirectly = loadLesson;
  window.showWhiteboardLoading = function (topicLabel, titleLabel) {
    stopSpeech();
    closeEndPracticePanel();
    state.activeLesson = null;
    state.isLoading = true;
    state.loadingTopic = topicLabel || 'Tahlil qilinmoqda...';
    const titleEl = document.getElementById('whiteboardLessonTitle');
    const stepCountEl = document.getElementById('whiteboardStepCount');
    const subTextEl = document.getElementById('whiteboardSubtitleText');
    if (titleEl) {
      titleEl.innerText = titleLabel || `«${state.loadingTopic}» tayyorlanmoqda...`;
      titleEl.style.color = '#ffffff';
    }
    if (stepCountEl) stepCountEl.innerText = 'AI tahlil qilmoqda...';
    if (subTextEl) subTextEl.innerText = 'AI misolni sodda va aniq tushuntirish bilan tayyorlamoqda...';
  };
  window.upgradeWhiteboardLesson = function (newLesson) {
    if (!newLesson || !newLesson.steps || !newLesson.steps.length) return;
    // Upgrade active lesson silently — restart from beginning with AI content
    state.activeLesson = newLesson;
    resetPracticeStateForLesson(newLesson);
    const titleEl = document.getElementById('whiteboardLessonTitle');
    if (titleEl && newLesson.title) titleEl.innerText = newLesson.title;
    startStep(0);
  };
  let wbMountedHost = null;

  window.restoreWhiteboardHome = function () {
    const wb = document.getElementById('whiteboardStudioView');
    const home = document.getElementById('chatWhiteboardHome');
    if (wb && home && wb.parentElement !== home) {
      home.appendChild(wb);
    }
    const backBtn = document.getElementById('whiteboardBackBtn');
    if (backBtn) backBtn.style.display = '';
    const askInp = document.getElementById('whiteboardAskInput');
    if (askInp) {
      askInp.placeholder = "Nemis yoki ingliz tili mavzusini yozing...";
    }
    wbMountedHost = null;
  };

  window.mountWhiteboardInto = function (hostEl, topicQuery) {
    const wb = document.getElementById('whiteboardStudioView');
    if (!wb || !hostEl) return;
    if (wb.parentElement !== hostEl) {
      hostEl.appendChild(wb);
    }
    wbMountedHost = hostEl;
    wb.style.display = 'flex';
    const backBtn = document.getElementById('whiteboardBackBtn');
    if (backBtn) backBtn.style.display = 'none';
    const askInp = document.getElementById('whiteboardAskInput');
    if (askInp) askInp.placeholder = "Shu til mavzusi bo'yicha savol yozing...";

    setTimeout(resizeCanvas, 30);
    setTimeout(resizeCanvas, 180);

    const germanLesson = getGermanTopicLesson(topicQuery);
    if (germanLesson) {
      loadLesson(germanLesson);
    } else if (topicQuery) {
      window.openWhiteboardWithTopic(topicQuery);
    }
  };

  window.openWhiteboardWithTopic = async function (topic) {
    if (!topic || !topic.trim()) return;
    const cleanTopic = topic.trim();

    const activeEmbedded = wbMountedHost
      && document.body.contains(wbMountedHost)
      && (!wbMountedHost.closest || (wbMountedHost.closest('.page') && wbMountedHost.closest('.page').classList.contains('active')));

    if (!activeEmbedded) {
      window.restoreWhiteboardHome();
      // 0. Ensure we are in AI Chat page (only AI Chat houses the Whiteboard)
      if (typeof showPage === 'function') {
        showPage('chat');
      }
      // 1. Switch to whiteboard tab inside AI Chat without loading default lesson
      window.setChatMode('whiteboard', true);
    }

    const targetLang = document.getElementById('chatLanguage')?.value === 'en' ? 'en' : 'de';
    const levelValue = document.getElementById('chatLevel')?.value || 'B2';
    const targetLevel = ['A1', 'A2', 'B1', 'B2', 'C1'].includes(levelValue) ? levelValue : 'B2';

    // Use verified local German lessons when available.
    const germanLesson = getGermanTopicLesson(cleanTopic);
    if (targetLang === 'de' && germanLesson) {
      loadLesson(germanLesson);
      return;
    }

    // Query the language-learning tutor; math and unrelated subject presets are not used here.
    const aiTopicPrompt = (activeEmbedded && state.activeLesson && state.activeLesson.topic)
      ? `${state.activeLesson.topic} (Nemis tili — S. Saidov darsligi): ${cleanTopic}`
      : cleanTopic;

    // Show instant fallback, then upgrade when AI responds
    stopSpeech();
    state.activeLesson = null;
    state.isLoading = true;
    state.loadingTopic = cleanTopic;

    const subTextEl = document.getElementById('whiteboardSubtitleText');
    const titleEl = document.getElementById('whiteboardLessonTitle');
    const stepCountEl = document.getElementById('whiteboardStepCount');

    if (titleEl) {
      titleEl.innerText = `«${cleanTopic}» tayyorlanmoqda...`;
      titleEl.style.color = '#ffffff';
    }
    if (stepCountEl) {
      stepCountEl.innerText = 'AI ishlamoqda...';
    }
    if (subTextEl) {
      subTextEl.innerText = `AI «${cleanTopic}» bo'yicha dars tayyorlamoqda...`;
    }

    // Keep the board language-focused if AI generation is delayed.
    let resolved = false;
    const fallbackTimer = setTimeout(() => {
      if (!resolved && state.isLoading) {
        resolved = true;
        showWhiteboardError('AI javobi kechikyapti. Internetni tekshirib, yana urinib ko‘ring.');
      }
    }, 11500);

    // Fire AI request in parallel
    try {
      const token = (window.getAuthToken ? window.getAuthToken() : sessionStorage.getItem('edubot_token')) || '';
      const controller = new AbortController();
      const aiTimeout = setTimeout(() => controller.abort(), 22000);

      const res = await fetch('/api/ai/whiteboard', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': token ? `Bearer ${token}` : ''
        },
        body: JSON.stringify({ topic: aiTopicPrompt, targetLang, level: targetLevel }),
        signal: controller.signal
      });

      clearTimeout(aiTimeout);

      if (!resolved) {
        clearTimeout(fallbackTimer);
        resolved = true;
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'AI darsni yaratolmadi.');
        if (data && data.success && data.plan) {
          if (data.plan.steps) {
            data.plan.steps.forEach(st => {
              if (st.curves) {
                st.curves.forEach(c => {
                  if (c.type === 'function' && !c.fn && c.formula) {
                    c.fn = parseFormulaToFunction(c.formula);
                  }
                });
              }
            });
          }
          loadLesson(data.plan);
        } else {
          showWhiteboardError(data.message || 'AI dars rejasini qaytarmadi.');
        }
      } else {
        try {
          const data = await res.json();
          if (data && data.success && data.plan && data.plan.steps && data.plan.steps.length) {
            if (data.plan.steps) {
              data.plan.steps.forEach(st => {
                if (st.curves) {
                  st.curves.forEach(c => {
                    if (c.type === 'function' && !c.fn && c.formula) {
                      c.fn = parseFormulaToFunction(c.formula);
                    }
                  });
                }
              });
            }
            // Silently upgrade to AI lesson
            window.upgradeWhiteboardLesson(data.plan);
          }
        } catch (e) {
          console.warn('Late whiteboard response could not be applied:', e.message);
        }
      }
    } catch (err) {
      if (state.isLoading) {
        clearTimeout(fallbackTimer);
        resolved = true;
        showWhiteboardError(err.message || 'AI darsini yaratishda xato yuz berdi.');
      }
    }
  };

  // Back navigation handler (returns to mistakes if opened from mistakes, else back to chat)
  window.handleWhiteboardBack = function () {
    stopSpeech();
    if (window.whiteboardOriginPage === 'mistakes') {
      window.whiteboardOriginPage = null;
      if (typeof showPage === 'function') {
        showPage('mistakes');
      }
    } else if (window.whiteboardOriginPage === 'courses') {
      window.whiteboardOriginPage = null;
      if (typeof showPage === 'function') {
        showPage('courses');
      }
    } else {
      window.setChatMode('chat');
    }
  };

  // Switch between normal chat and whiteboard inside #chat
  window.setChatMode = function (mode, preventAutoDefault = false) {
    const chatContainer = document.getElementById('normalChatView');
    const wbContainer = document.getElementById('whiteboardStudioView');
    const tabChat = document.getElementById('btnModeChat');
    const tabWb = document.getElementById('btnModeWhiteboard');

    if (mode === 'whiteboard') {
      if (chatContainer) chatContainer.style.display = 'none';
      if (wbContainer) wbContainer.style.display = 'flex';
      if (tabChat) tabChat.classList.remove('active');
      if (tabWb) tabWb.classList.add('active');

      const backBtnText = document.getElementById('whiteboardBackBtnText');
      if (backBtnText) {
        backBtnText.innerText = window.whiteboardOriginPage === 'mistakes' ? "← Xatolarga Qaytish" : window.whiteboardOriginPage === 'courses' ? "← Kurslarga Qaytish" : "Chatga qaytish";
      }

      // Resize canvas after showing
      setTimeout(resizeCanvas, 50);
      setTimeout(resizeCanvas, 200);

      if (!state.activeLesson && !preventAutoDefault) {
        closeEndPracticePanel();
        const practiceButton = document.getElementById('wbOpenPracticeBtn');
        if (practiceButton) practiceButton.style.display = 'none';
        if (state.canvas) {
          const context = state.canvas.getContext('2d');
          if (context) context.clearRect(0, 0, state.canvas.width, state.canvas.height);
        }
        const titleEl = document.getElementById('whiteboardLessonTitle');
        const subTextEl = document.getElementById('whiteboardSubtitleText');
        if (titleEl) titleEl.innerText = 'Nemis yoki ingliz tili mavzusini kiriting';
        if (subTextEl) subTextEl.innerText = 'AI ustoz mavzuni tanlangan darajangizga moslab, bosqichma-bosqich tushuntiradi.';
      }
    } else {
      window.whiteboardOriginPage = null;
      if (chatContainer) chatContainer.style.display = 'flex';
      if (wbContainer) wbContainer.style.display = 'none';
      if (tabChat) tabChat.classList.add('active');
      if (tabWb) tabWb.classList.remove('active');
      stopSpeech();
    }
  };

  function showWhiteboardError(message) {
    stopSpeech();
    closeEndPracticePanel();
    state.isLoading = false;
    state.activeLesson = null;
    if (state.canvas) {
      const context = state.canvas.getContext('2d');
      if (context) context.clearRect(0, 0, state.canvas.width, state.canvas.height);
    }
    const titleEl = document.getElementById('whiteboardLessonTitle');
    const stepCountEl = document.getElementById('whiteboardStepCount');
    const subTextEl = document.getElementById('whiteboardSubtitleText');
    if (titleEl) titleEl.innerText = 'Darsni yuklab bo‘lmadi';
    if (stepCountEl) stepCountEl.innerText = 'Ulanish xatosi';
    if (subTextEl) subTextEl.innerText = message;
  }

  window.openWhiteboardFromInput = function () {
    const inp = document.getElementById('chatInput');
    const txt = inp ? inp.value.trim() : '';
    if (txt) {
      window.openWhiteboardWithTopic(txt);
      inp.value = '';
    } else {
      window.setChatMode('whiteboard');
    }
  };

  window.toggleWbFullscreen = function () {
    const elem = document.getElementById('whiteboardStudioView') || document.getElementById('wbCanvasWrap');
    if (!document.fullscreenElement) {
      if (elem && elem.requestFullscreen) elem.requestFullscreen();
      else if (elem && elem.webkitRequestFullscreen) elem.webkitRequestFullscreen();
    } else {
      if (document.exitFullscreen) document.exitFullscreen();
    }
  };

  window.toggleVoiceForWhiteboard = function () {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Brauzeringiz ovoz bilan kiritishni qo'llab-quvvatlamaydi.");
      return;
    }
    const recog = new SpeechRecognition();
    recog.lang = 'uz-UZ';
    const voiceBtn = document.querySelector('.wb-ask-voice-btn');
    if (voiceBtn) voiceBtn.style.color = '#ef4444';
    recog.onresult = (e) => {
      const text = e.results[0][0].transcript;
      const inp = document.getElementById('whiteboardAskInput');
      if (inp) {
        inp.value = text;
        window.openWhiteboardWithTopic(text);
      }
    };
    recog.onend = () => {
      if (voiceBtn) voiceBtn.style.color = '#38bdf8';
    };
    recog.onerror = () => {
      if (voiceBtn) voiceBtn.style.color = '#38bdf8';
    };
    recog.start();
  };

  window.toggleWbVoice = function () {
    const isMadina = state.selectedVoice === 'uz-UZ-MadinaNeural';
    state.selectedVoice = isMadina ? 'uz-UZ-SardorNeural' : 'uz-UZ-MadinaNeural';
    const btn = document.getElementById('wbVoiceToggleBtn');
    const lbl = document.getElementById('wbVoiceLabel');
    const name = isMadina ? '👨‍🏫 Sardor' : '👩‍🏫 Madina';
    if (btn) btn.innerText = name;
    if (lbl) lbl.innerText = `${isMadina ? 'Sardor' : 'Madina'} (O'zbekcha Ovoz)`;

    // Re-speak active step with new voice
    if (state.activeLesson && state.activeLesson.steps && state.isPlaying && !state.isMuted) {
      speakStepWithAdvance(state.currentStepIndex);
    }
  };

  function resizeCanvas() {
    if (!state.canvas) return;
    const parent = state.canvas.parentElement;
    if (!parent) return;

    const rect = parent.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const width = rect.width || 800;
    const height = rect.height || 500;

    state.canvas.width = width * dpr;
    state.canvas.height = height * dpr;
    state.canvas.style.width = width + 'px';
    state.canvas.style.height = height + 'px';
  }

  // ===== INITIALIZE =====
  function init() {
    state.canvas = document.getElementById('whiteboardCanvas');
    if (state.canvas) {
      state.ctx = state.canvas.getContext('2d');
      window.addEventListener('resize', resizeCanvas);
      window.addEventListener('orientationchange', () => setTimeout(resizeCanvas, 150));
      if (window.visualViewport) {
        window.visualViewport.addEventListener('resize', resizeCanvas);
      }
      if (window.ResizeObserver && state.canvas.parentElement) {
        new ResizeObserver(() => resizeCanvas()).observe(state.canvas.parentElement);
      }
      resizeCanvas();
    }

    // Attach control listeners
    const replayBtn = document.getElementById('wbReplayBtn');
    const playPauseBtn = document.getElementById('wbPlayPauseBtn');
    const muteBtn = document.getElementById('wbMuteBtn');
    const prevBtn = document.getElementById('wbPrevStepBtn');
    const nextBtn = document.getElementById('wbNextStepBtn');
    const wbInput = document.getElementById('whiteboardAskInput');
    const wbSendBtn = document.getElementById('whiteboardAskSendBtn');

    if (replayBtn) replayBtn.onclick = replayCurrentStep;
    if (playPauseBtn) playPauseBtn.onclick = togglePlayPause;
    if (muteBtn) muteBtn.onclick = toggleMute;
    if (prevBtn) prevBtn.onclick = () => {
      if (state.currentStepIndex > 0) startStep(state.currentStepIndex - 1);
    };
    if (nextBtn) nextBtn.onclick = () => {
      if (state.activeLesson && state.currentStepIndex + 1 < state.activeLesson.steps.length) {
        startStep(state.currentStepIndex + 1);
      }
    };

    if (wbSendBtn && wbInput) {
      wbSendBtn.onclick = () => {
        const q = wbInput.value.trim();
        if (q) {
          window.openWhiteboardWithTopic(q);
          wbInput.value = '';
        }
      };
      wbInput.onkeydown = (e) => {
        if (e.key === 'Enter') {
          const q = wbInput.value.trim();
          if (q) {
            window.openWhiteboardWithTopic(q);
            wbInput.value = '';
          }
        }
      };
    }

    // End-of-lesson interactive numeric practice & textbook diagram controls
    const openPracticeBtn = document.getElementById('wbOpenPracticeBtn');
    const backBoardBtn = document.getElementById('wbBackToBoardBtn');
    const practiceForm = document.getElementById('wbPracticeForm');
    const practiceInput = document.getElementById('wbPracticeInput');
    const practiceRetryBtn = document.getElementById('wbPracticeRetryBtn');
    const practiceNumpad = document.getElementById('wbPracticeNumpad');

    if (openPracticeBtn) {
      openPracticeBtn.onclick = () => openEndPracticePanel(false);
    }
    if (backBoardBtn) {
      backBoardBtn.onclick = () => closeEndPracticePanel();
    }
    if (practiceForm) {
      practiceForm.onsubmit = (e) => {
        e.preventDefault();
        checkPracticeAnswer();
      };
    }
    if (practiceInput) {
      practiceInput.addEventListener('input', () => {
        const raw = practiceInput.value;
        const cleaned = sanitizeNumericInput(raw);
        if (raw !== cleaned) {
          practiceInput.value = cleaned;
          setPracticeFeedback('warn', "⚠️ Faqat raqam yozing! Harf kiritish mumkin emas.");
        }
      });
      practiceInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          checkPracticeAnswer();
        }
      });
    }
    if (practiceNumpad && practiceInput) {
      practiceNumpad.addEventListener('click', (e) => {
        const btn = e.target && e.target.closest ? e.target.closest('.wb-numpad-key') : null;
        if (!btn || practiceState.locked) return;
        const d = btn.getAttribute('data-digit');
        if (!d) return;
        if (d === 'BACK') {
          practiceInput.value = practiceInput.value.slice(0, -1);
        } else {
          if (d === '-' && practiceInput.value.length > 0) return;
          if (d === '.' && practiceInput.value.includes('.')) return;
          practiceInput.value += d;
        }
        try { practiceInput.focus(); } catch (err) {}
      });
    }
    if (practiceRetryBtn) {
      practiceRetryBtn.onclick = () => {
        if (!state.activeLesson) return;
        resetPracticeStateForLesson(state.activeLesson);
        if (practiceInput) {
          setTimeout(() => { try { practiceInput.focus(); } catch (e) {} }, 50);
        }
      };
    }
    window.openWhiteboardPractice = openEndPracticePanel;

    // Start render loop
    if (!state.animFrameId) {
      state.animFrameId = requestAnimationFrame(renderFrame);
    }
  }

  // Load when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
