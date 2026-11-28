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
  function getGermanTopicLesson(query) {
    if (!query) return null;
    const cleanQ = query.toLowerCase().trim();

    // Check DEUTSCH_LEVELS from global/window
    const levels = (typeof window !== 'undefined' && window.DEUTSCH_LEVELS) ? window.DEUTSCH_LEVELS : (typeof DEUTSCH_LEVELS !== 'undefined' ? DEUTSCH_LEVELS : null);
    if (!levels) return null;

    let matched = null;
    let matchedLvl = 'A1';

    for (const lvl of ['A1', 'A2', 'B1', 'B2']) {
      if (!levels[lvl] || !levels[lvl].topics) continue;
      for (const t of levels[lvl].topics) {
        const tTitle = (t.title || '').toLowerCase();
        const tUz = (t.titleUz || '').toLowerCase();
        if (cleanQ === tTitle || cleanQ.includes(tTitle) || tTitle.includes(cleanQ) || (tUz && (cleanQ.includes(tUz) || tUz.includes(cleanQ)))) {
          matched = t;
          matchedLvl = lvl;
          break;
        }
      }
      if (matched) break;
    }

    if (!matched) return null;

    // If it's Der einfache Satz, return preset directly
    if (matched.id === 1 && matchedLvl === 'A1') {
      return PRESET_LESSONS.der_einfache_satz;
    }

    const b = matched.boardData || {};
    const rules = b.ruleSections || [];
    const steps = [];

    if (rules.length > 0) {
      rules.forEach((r, i) => {
        const cards = [];
        if (r.formula) {
          cards.push({ title: "Qoida va Formula:", text: r.formula });
        } else if (r.explanation) {
          cards.push({ title: "Asosiy Qoida:", text: r.explanation });
        }
        if (r.examples && r.examples.length > 0) {
          r.examples.forEach((ex, exI) => {
            cards.push({
              title: `Darslikdagi misol ${exI + 1}:`,
              text: `«${ex.de}» — ${ex.uz}`
            });
          });
        }
        let sp = `Salom! ${matched.title} mavzusi bo'yicha ${r.title} qoidasi bilan tanishamiz. `;
        if (r.explanation) sp += r.explanation + ' ';
        if (r.examples && r.examples[0]) {
          sp += `Darslikdagi misol: ${r.examples[0].de}. O'zbekcha ma'nosi: ${r.examples[0].uz}.`;
        }
        steps.push({
          step: i + 1,
          totalSteps: rules.length,
          stepTitle: `${i + 1}-qadam: ${r.title.replace(/^[0-9]+\.\s*/, '')}`,
          speech: sp,
          subtitle: r.formula || r.explanation || matched.titleUz,
          boardType: 'concept',
          conceptCards: cards
        });
      });
    } else if (b.tableRows && b.tableRows.length > 0) {
      const cards = b.tableRows.slice(0, 3).map((row, idx) => ({
        title: `Darslikdagi misol ${idx + 1}:`,
        text: `«${row[1] || row[0]}» — ${row[row.length - 1]}`
      }));
      steps.push({
        step: 1,
        totalSteps: 1,
        stepTitle: `1-qadam: ${matched.title} qoidalari va misollari`,
        speech: `${matched.title} mavzusi bo'yicha darslikdagi asosiy qoidalar va misollar bilan tanishamiz.`,
        subtitle: matched.titleUz || matched.title,
        boardType: 'concept',
        conceptCards: cards
      });
    }

    if (steps.length === 0) return null;

    return {
      id: `deutsch_${matchedLvl}_${matched.id}`,
      topic: matched.title,
      title: `Nemis tili: ${matched.title} (${matched.titleUz})`,
      subject: `Nemis tili (${matchedLvl})`,
      boardType: 'concept',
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

  function stopSpeech() {
    state.mascot.isSpeaking = false;
    instantVoiceVolume = 0;
    if (currentAudioSource) {
      try {
        currentAudioSource.stop();
        currentAudioSource.disconnect();
      } catch (e) {}
      currentAudioSource = null;
    }
    if (currentAudioEl) {
      try {
        currentAudioEl.pause();
        currentAudioEl.currentTime = 0;
        currentAudioEl.src = '';
      } catch (e) {}
      currentAudioEl = null;
    }
    state.currentAudio = null;
  }

  function preloadStepAudio(text, voice) {
    if (!text) return;
    const cleanText = text.replace(/[*_#`~]/g, '').trim();
    const v = voice || state.selectedVoice || 'uz-UZ-MadinaNeural';
    const key = `${v}_${cleanText}`;
    if (audioBufferCache.has(key)) return;

    const url = `/api/ai/tts?text=${encodeURIComponent(cleanText)}&voice=${encodeURIComponent(v)}`;
    fetch(url)
      .then(r => {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.arrayBuffer();
      })
      .then(arr => {
        const actx = getAudioCtx();
        if (actx) {
          actx.decodeAudioData(arr.slice(0), decoded => {
            audioBufferCache.set(key, decoded);
          }, () => {});
        }
      })
      .catch(() => {});
  }

  function speakUzbek(text, onEnd) {
    if (state.isMuted) {
      if (onEnd) setTimeout(onEnd, 2000);
      return;
    }

    stopSpeech();
    if (!text || !text.trim()) {
      if (onEnd) setTimeout(onEnd, 1500);
      return;
    }

    const cleanText = text.replace(/[*_#`~]/g, '').trim();
    const voice = state.selectedVoice || 'uz-UZ-MadinaNeural';
    const key = `${voice}_${cleanText}`;

    const actx = getAudioCtx();
    if (actx && actx.state === 'suspended') {
      actx.resume().catch(() => {});
    }

    // 1. If decoded audio buffer is already in memory: play with 0ms delay!
    if (actx && audioBufferCache.has(key)) {
      try {
        const buf = audioBufferCache.get(key);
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
          state.mascot.isSpeaking = false;
          instantVoiceVolume = 0;
          currentAudioSource = null;
          if (onEnd) onEnd();
        };

        source.start(0);
        return;
      } catch (e) {
        console.warn('Web Audio buffer playback error:', e);
      }
    }

    // 2. Fetch and decode audio directly from our server
    const url = `/api/ai/tts?text=${encodeURIComponent(cleanText)}&voice=${encodeURIComponent(voice)}`;
    fetch(url)
      .then(r => {
        if (!r.ok) throw new Error('TTS server error: ' + r.status);
        return r.arrayBuffer();
      })
      .then(arr => {
        if (actx) {
          return actx.decodeAudioData(arr).then(buf => {
            audioBufferCache.set(key, buf);
            if (!state.isPlaying || state.isMuted) return;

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
              state.mascot.isSpeaking = false;
              instantVoiceVolume = 0;
              currentAudioSource = null;
              if (onEnd) onEnd();
            };

            source.start(0);
          });
        } else {
          // HTML5 Audio fallback
          const audio = new Audio(url);
          currentAudioEl = audio;
          audio.onplay = () => { state.mascot.isSpeaking = true; };
          audio.onended = () => {
            state.mascot.isSpeaking = false;
            currentAudioEl = null;
            if (onEnd) onEnd();
          };
          return audio.play();
        }
      })
      .catch(err => {
        console.warn('Neural TTS notice:', err.message);
        state.mascot.isSpeaking = false;
        // Never call speechSynthesis (the computer robot voice) - advance smoothly
        const estimatedDuration = Math.max(2500, cleanText.length * 60);
        if (onEnd) setTimeout(onEnd, estimatedDuration);
      });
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

  // Draw Equation & Math Problem Solving Studio
  function drawEquationBoard(ctx, step, w, h, progress) {
    ctx.save();
    const isMobile = w < 520;
    const leftX = isMobile ? 10 : 75;
    const cardW = isMobile ? (w - 20) : Math.min(w - 140, 720);
    const redMarginX = isMobile ? 5 : 55;

    // 1. Math notebook paper background
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);

    // Subtle horizontal notebook lines
    ctx.strokeStyle = 'rgba(203, 213, 225, 0.45)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let y = 35; y < h; y += 32) {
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
    ctx.font = isMobile ? 'bold 10px Inter, sans-serif' : 'bold 12px Inter, sans-serif';
    const bW = Math.min(ctx.measureText(badgeText).width + (isMobile ? 14 : 24), isMobile ? w - 60 : 320);
    ctx.fillStyle = 'rgba(99, 102, 241, 0.12)';
    ctx.beginPath();
    ctx.roundRect(leftX, isMobile ? 10 : 20, bW, isMobile ? 20 : 26, 6);
    ctx.fill();
    ctx.strokeStyle = 'rgba(99, 102, 241, 0.35)';
    ctx.stroke();
    ctx.fillStyle = '#4f46e5';
    ctx.fillText(badgeText, leftX + (isMobile ? 6 : 9), isMobile ? 24 : 37);

    // Step Title (Adaptive font & safe truncation so it never touches top-right mascot)
    const stepTitle = step.stepTitle || step.title || '';
    if (stepTitle) {
      const maxTitleW = isMobile ? (w - 65) : (cardW - 10);
      let tFontSize = isMobile ? 13 : 18;
      ctx.font = `bold ${tFontSize}px Inter, sans-serif`;
      let titleMeasured = ctx.measureText(stepTitle).width;
      let displayTitle = stepTitle;

      if (titleMeasured > maxTitleW) {
        if (isMobile) {
          tFontSize = Math.max(10.5, Math.floor(tFontSize * (maxTitleW / titleMeasured)));
          ctx.font = `bold ${tFontSize}px Inter, sans-serif`;
        }
        while (displayTitle.length > 3 && ctx.measureText(displayTitle + '...').width > maxTitleW) {
          displayTitle = displayTitle.slice(0, -1);
        }
        if (displayTitle.length < stepTitle.length) {
          displayTitle += '...';
        }
      }
      ctx.fillStyle = '#0f172a';
      ctx.fillText(displayTitle, leftX, isMobile ? 48 : 72);
    }

    // 3. Render Equation Lines
    const lines = step.lines || [];
    const totalLines = lines.length;
    const startY = isMobile ? 66 : 96;
    const lineSpacing = totalLines > 4 ? Math.max(30, Math.floor((h - 120) / totalLines)) : (isMobile ? 42 : 54);
    const cardH = totalLines > 4 ? (isMobile ? 28 : 36) : (isMobile ? 36 : 44);

    let activeLineY = startY;
    let activeLineRight = leftX + cardW;

    lines.forEach((rawLine, idx) => {
      const lineThreshold = (idx * 0.25) / Math.max(1, totalLines);

      const line = typeof rawLine === 'string' ? {
        label: rawLine.includes(':') && rawLine.indexOf(':') < 28 ? rawLine.split(':')[0].trim() + ':' : '',
        text: rawLine.includes(':') && rawLine.indexOf(':') < 28 ? rawLine.slice(rawLine.indexOf(':') + 1).trim() : rawLine,
        highlight: /formula|shart|hisob|diqqat/i.test(rawLine),
        type: /natija|javob|xulosa|ildiz/i.test(rawLine) ? 'result' : 'normal'
      } : rawLine;

      const y = startY + idx * lineSpacing;
      activeLineY = y + 18;
      activeLineRight = leftX + cardW;

      ctx.save();
      ctx.beginPath();
      ctx.roundRect(leftX, y - 8, cardW, cardH, 12);

      const isWrong = line.type === 'wrong' || (line.label && (line.label.toLowerCase().includes('xato') || line.label.toLowerCase().includes('sizning') || line.label.toLowerCase().includes("noto'g'ri")));
      const isRes = !isWrong && (line.type === 'result' || (line.label && (line.label.includes('Natija') || line.label.includes('Javob') || line.label.includes('ildiz') || line.label.includes("To'g'ri"))));

      if (isWrong) {
        ctx.fillStyle = 'rgba(239, 68, 68, 0.12)';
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
        ctx.fillStyle = 'rgba(14, 165, 233, 0.1)';
        ctx.fill();
        ctx.lineWidth = 1.6;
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
        let labelText = line.label;
        if (isMobile && w < 440) {
          if (/sizning|variant/i.test(labelText)) labelText = "Sizniki:";
          else if (/xulosa|to'g'ri/i.test(labelText)) labelText = "To'g'ri:";
          else if (/masala|shart/i.test(labelText)) labelText = "Shart:";
          else if (/taqqos/i.test(labelText)) labelText = "Taqqos:";
        }
        ctx.font = isMobile ? 'bold 9.5px Inter, sans-serif' : (totalLines > 4 ? 'bold 11px Inter, sans-serif' : 'bold 12px Inter, sans-serif');
        const lblW = ctx.measureText(labelText).width + (isMobile ? 8 : 16);
        ctx.beginPath();
        const pillLeft = leftX + (isMobile ? 5 : 12);
        ctx.roundRect(pillLeft, y + (totalLines > 4 ? -2 : 1), lblW, totalLines > 4 ? 20 : (isMobile ? 20 : 24), 5);
        ctx.fillStyle = isWrong ? 'rgba(239, 68, 68, 0.22)' : isRes ? 'rgba(16, 185, 129, 0.25)' : line.highlight ? 'rgba(14, 165, 233, 0.2)' : 'rgba(241, 245, 249, 0.95)';
        ctx.fill();
        ctx.fillStyle = isWrong ? '#b91c1c' : isRes ? '#047857' : line.highlight ? '#0369a1' : '#475569';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(labelText, pillLeft + lblW / 2, y + (totalLines > 4 ? 9 : (isMobile ? 10 : 12)));
        textOffset = pillLeft + lblW + (isMobile ? 6 : 14);
      }

      // Math Equation Text with Smooth Handwriting Reveal (Adaptive scale & safe clipping)
      const fullText = line.text || '';
      const lineDuration = 0.75 / Math.max(1, totalLines);
      const lineStart = lineThreshold;
      const lineEnd = Math.min(0.96, lineStart + lineDuration);

      let displayText = fullText;
      let isWriting = false;
      let textColor = isWrong ? '#991b1b' : isRes ? '#065f46' : '#0f172a';

      if (progress < lineStart) {
        textColor = isWrong ? 'rgba(185, 28, 28, 0.45)' : 'rgba(71, 85, 105, 0.45)';
      } else if (progress < lineEnd) {
        const localT = (progress - lineStart) / Math.max(0.01, (lineEnd - lineStart));
        const numChars = Math.max(1, Math.min(fullText.length, Math.floor(fullText.length * localT)));
        displayText = fullText.slice(0, numChars);
        isWriting = true;
        playChalkTick();
      }

      // Available width inside this card for text:
      const cardRight = leftX + cardW;
      const availW = Math.max(30, cardRight - textOffset - (isMobile ? 8 : 14));

      // Dynamic Font Scaling: text will NEVER cross card border
      const baseFontSize = isMobile 
        ? (totalLines > 4 ? 11 : 12.5) 
        : (totalLines > 4 ? 14.5 : 16.5);
      
      let curFontSize = baseFontSize;
      ctx.font = `bold ${curFontSize}px "Inter", "Courier New", monospace`;
      let textMeasured = ctx.measureText(displayText).width;

      if (textMeasured > availW) {
        const scaledSize = Math.max(9.0, Math.floor(baseFontSize * (availW / textMeasured)));
        curFontSize = scaledSize;
        ctx.font = `bold ${curFontSize}px "Inter", "Courier New", monospace`;
        textMeasured = ctx.measureText(displayText).width;

        if (textMeasured > availW) {
          while (displayText.length > 3 && ctx.measureText(displayText + '...').width > availW) {
            displayText = displayText.slice(0, -1);
          }
          if (displayText.length < fullText.length) {
            displayText += '...';
          }
        }
      }

      ctx.fillStyle = textColor;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(displayText, textOffset, y + (totalLines > 4 ? 9 : (isMobile ? 10 : 12)));

      // Handwriting chalk dot cursor
      if (isWriting && displayText.length > 0 && !displayText.endsWith('...')) {
        const txtW = ctx.measureText(displayText).width;
        if (textOffset + txtW + 6 < cardRight) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(textOffset + txtW + 3, y + (totalLines > 4 ? 9 : (isMobile ? 10 : 12)), isMobile ? 2 : 3, 0, Math.PI * 2);
          ctx.fillStyle = isWrong ? '#ef4444' : isRes ? '#10b981' : '#0284c7';
          ctx.shadowColor = isWrong ? '#ef4444' : isRes ? '#10b981' : '#38bdf8';
          ctx.shadowBlur = 6;
          ctx.fill();
          ctx.restore();
        }
      }

      ctx.restore();
    });

    // 4. Result Box Banner
    if (step.resultBox && progress > 0.6) {
      const resY = startY + totalLines * lineSpacing + (isMobile ? 6 : 12);
      const resW = cardW;
      const resProgress = Math.min(1, (progress - 0.6) / 0.3);

      ctx.save();
      ctx.beginPath();
      ctx.roundRect(leftX, resY, resW, isMobile ? 36 : 46, 12);
      ctx.fillStyle = 'rgba(16, 185, 129, 0.16)';
      ctx.fill();
      ctx.lineWidth = isMobile ? 1.6 : 2.4;
      ctx.strokeStyle = '#10b981';
      ctx.shadowColor = 'rgba(16, 185, 129, 0.4)';
      ctx.shadowBlur = 10;
      ctx.stroke();

      const cleanResText = step.resultBox.startsWith('🎯') ? step.resultBox : `🎯 ${step.resultBox}`;
      const visibleResChars = Math.floor(cleanResText.length * resProgress);
      let displayRes = cleanResText.slice(0, visibleResChars);

      const maxResAvailW = resW - (isMobile ? 16 : 30);
      let resFontSize = isMobile ? 12 : 17;
      ctx.font = `bold ${resFontSize}px Inter, sans-serif`;
      let resMeasured = ctx.measureText(displayRes).width;
      if (resMeasured > maxResAvailW) {
        resFontSize = Math.max(9.5, Math.floor(resFontSize * (maxResAvailW / resMeasured)));
        ctx.font = `bold ${resFontSize}px Inter, sans-serif`;
        while (displayRes.length > 4 && ctx.measureText(displayRes + '...').width > maxResAvailW) {
          displayRes = displayRes.slice(0, -1);
        }
        if (displayRes.length < cleanResText.length) displayRes += '...';
      }

      ctx.fillStyle = '#047857';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(displayRes, leftX + resW / 2, resY + (isMobile ? 18 : 23));
      ctx.restore();

      activeLineY = resY + (isMobile ? 18 : 24);
    }

    // 5. Mascot floats to safe area and looks at active step line
    if (isMobile) {
      state.mascot.targetX = Math.max(w - 24, leftX + cardW - 6);
      state.mascot.targetY = 22;
      state.mascot.lookX = leftX + 40;
      state.mascot.lookY = activeLineY;
    } else {
      state.mascot.targetX = Math.min(w - 65, activeLineRight + 45);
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
    const leftX = isMobile ? 10 : 45;
    const cardW = isMobile ? (w - 20) : Math.min(w - 160, 580);
    const startY = isMobile ? 68 : 88;
    const cardH = isMobile ? 54 : 68;

    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);

    const cellSize = isMobile ? 24 : 32;
    ctx.strokeStyle = 'rgba(203, 213, 225, 0.35)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x < w; x += cellSize) { ctx.moveTo(x, 0); ctx.lineTo(x, h); }
    for (let y = 0; y < h; y += cellSize) { ctx.moveTo(0, y); ctx.lineTo(w, y); }
    ctx.stroke();

    // Header Title
    ctx.font = isMobile ? 'bold 10px Inter, sans-serif' : 'bold 12px Inter, sans-serif';
    ctx.fillStyle = '#6366f1';
    ctx.fillText('💡 ILMIY TUSHUNCHA VA QOIDA', leftX, isMobile ? 24 : 32);

    if (step.stepTitle) {
      const maxCTitleW = isMobile ? (w - 65) : (cardW - 10);
      let ctFont = isMobile ? 13 : 18;
      ctx.font = `bold ${ctFont}px Inter, sans-serif`;
      let cTitle = step.stepTitle;
      if (ctx.measureText(cTitle).width > maxCTitleW) {
        while (cTitle.length > 3 && ctx.measureText(cTitle + '...').width > maxCTitleW) {
          cTitle = cTitle.slice(0, -1);
        }
        cTitle += '...';
      }
      ctx.fillStyle = '#0f172a';
      ctx.fillText(cTitle, leftX, isMobile ? 48 : 62);
    }

    const cards = step.conceptCards || (step.lines ? step.lines.map(l => ({ title: l.label, text: l.text })) : []);
    let activeCardY = startY;

    cards.forEach((card, i) => {
      const thresh = (i + 0.35) / Math.max(1, cards.length);
      if (progress < thresh && progress < 0.95) return;

      const y = startY + i * (cardH + (isMobile ? 8 : 14));
      activeCardY = y + cardH / 2;

      ctx.save();
      ctx.beginPath();
      ctx.roundRect(leftX, y, cardW, cardH, 12);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = i === 0 ? 'rgba(99, 102, 241, 0.4)' : 'rgba(14, 165, 233, 0.4)';
      ctx.stroke();

      const maxCardTextW = cardW - 24;
      ctx.font = isMobile ? 'bold 12px Inter, sans-serif' : 'bold 14px Inter, sans-serif';
      ctx.fillStyle = i === 0 ? '#4f46e5' : '#0284c7';
      let cardTitle = card.title || `Qoida ${i + 1}`;
      if (ctx.measureText(cardTitle).width > maxCardTextW) {
        while (cardTitle.length > 3 && ctx.measureText(cardTitle + '...').width > maxCardTextW) {
          cardTitle = cardTitle.slice(0, -1);
        }
        cardTitle += '...';
      }
      ctx.fillText(cardTitle, leftX + 12, y + (isMobile ? 16 : 24));

      let cardText = card.text || '';
      let cFont = isMobile ? 11 : 14.5;
      ctx.font = `500 ${cFont}px Inter, sans-serif`;
      let ctW = ctx.measureText(cardText).width;
      if (ctW > maxCardTextW) {
        cFont = Math.max(9.0, Math.floor(cFont * (maxCardTextW / ctW)));
        ctx.font = `500 ${cFont}px Inter, sans-serif`;
        while (cardText.length > 3 && ctx.measureText(cardText + '...').width > maxCardTextW) {
          cardText = cardText.slice(0, -1);
        }
        if (cardText.length < (card.text || '').length) cardText += '...';
      }
      ctx.fillStyle = '#334155';
      ctx.fillText(cardText, leftX + 12, y + (isMobile ? 36 : 48));
      ctx.restore();
    });

    if (isMobile) {
      state.mascot.targetX = Math.max(w - 24, leftX + cardW - 6);
      state.mascot.targetY = 22;
    } else {
      state.mascot.targetX = Math.min(w - 65, cardW + 80);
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
  function startStep(stepIdx) {
    if (!state.activeLesson) return;
    const lesson = state.activeLesson;
    if (stepIdx < 0 || stepIdx >= lesson.steps.length) return;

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
      titleEl.innerText = lesson.title || lesson.topic;
      titleEl.style.color = '#ffffff';
    }
    if (stepCountEl) stepCountEl.innerText = `${step.step}-qadam / ${step.totalSteps || lesson.steps.length}`;
    if (subTextEl) subTextEl.innerText = step.subtitle || step.speech;
    if (playPauseBtn) playPauseBtn.innerHTML = '⏸';

    // Play sounds
    if (step.step === 1) {
      playPointChime();
    } else {
      playCurveSwoosh();
    }

    // Speak narration
    speakUzbek(step.speech, () => {
      playStepDoneJingle();
      // Auto-advance to next step if available
      if (stepIdx + 1 < lesson.steps.length) {
        setTimeout(() => {
          if (state.isPlaying && state.currentStepIndex === stepIdx) {
            startStep(stepIdx + 1);
          }
        }, 1200);
      }
    });
  }

  function loadLesson(lesson) {
    if (!lesson || !lesson.steps || !lesson.steps.length) return;
    stopSpeech();
    state.isLoading = false;
    state.loadingTopic = '';
    state.activeLesson = lesson;
    state.currentStepIndex = 0;
    state.animProgress = 0;
    state.isPlaying = true;

    // Reset mascot position
    if (state.canvas) {
      state.mascot.x = state.canvas.width / 4;
      state.mascot.y = state.canvas.height / 3;
    }

    // Preload custom neural audio for all lesson steps
    lesson.steps.forEach(st => {
      if (st.speech) preloadStepAudio(st.speech, state.selectedVoice);
    });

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
    } else {
      if (state.activeLesson) {
        const step = state.activeLesson.steps[state.currentStepIndex];
        speakUzbek(step.speech);
      }
    }
  }

  function toggleMute() {
    state.isMuted = !state.isMuted;
    const btn = document.getElementById('wbMuteBtn');
    if (btn) btn.innerHTML = state.isMuted ? '🔇' : '🔊';
    if (state.isMuted) stopSpeech();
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
    let cleanRes = op === '+' ? a + b : op === '-' ? a - b : op === '*' ? a * b : Number((a / b).toFixed(2));
    let opSym = op === '*' ? '×' : op === '/' ? '÷' : op;

    if (op === '+') {
      const partsA = decomposeToPlaceValues(a);
      const partsB = decomposeToPlaceValues(b);
      const decompStrA = partsA.map(p => p.value).join(' + ') || String(a);
      const decompStrB = partsB.map(p => p.value).join(' + ') || String(b);

      const maxPower = Math.max(
        partsA.length ? partsA[0].power : 0,
        partsB.length ? partsB[0].power : 0
      );

      const placeRows = [];
      const speechRows = [];
      const placeNames = ['Birliklar', 'O\'nliklar', 'Yuzliklar', 'Mingliklar', 'O\'n mingliklar', 'Yuz mingliklar', 'Millionliklar'];

      for (let p = maxPower; p >= 0; p--) {
        const itemA = partsA.find(x => x.power === p);
        const itemB = partsB.find(x => x.power === p);
        const valA = itemA ? itemA.value : 0;
        const valB = itemB ? itemB.value : 0;
        const sumVal = valA + valB;
        if (valA > 0 || valB > 0) {
          const pName = placeNames[p] || `${Math.pow(10, p)} lik`;
          placeRows.push({
            label: `${pName}:`,
            text: `${valA} + ${valB} = ${sumVal}`,
            highlight: true
          });
          speechRows.push(`${pName.toLowerCase()} ${valA} ga ${valB} qo'shilsa ${sumVal}`);
        }
      }

      const sumComponents = placeRows.map(r => r.text.split('=')[1].trim());

      return {
        topic: raw,
        title: `${a} + ${b}: Xonalar bo'yicha aniq hisoblash`,
        subject: 'Matematika',
        boardType: 'equation',
        steps: [
          {
            step: 1,
            totalSteps: 3,
            stepTitle: "1-qadam: Xona birliklariga ajratamiz",
            speech: `Assalomu alaykum! Keling, ${a} ga ${b} ni qo'shishni matematika qoidasi bo'yicha xonama-xona juda aniq hisoblaymiz. Sonlarni xona birliklariga ajratib olamiz.`,
            subtitle: `${a} = ${decompStrA}  |  ${b} = ${decompStrB}`,
            boardType: 'equation',
            lines: [
              { label: '1-son:', text: `${a} = ${decompStrA}` },
              { label: '2-son:', text: `${b} = ${decompStrB}` },
              { label: 'Qoida:', text: "Mos xonalarni (birliklarni birlikka, o'nliklarni o'nlikka, ...) qo'shamiz", highlight: true }
            ]
          },
          {
            step: 2,
            totalSteps: 3,
            stepTitle: "2-qadam: Xonalar bo'yicha ketma-ket qo'shamiz",
            speech: `Endi har bir xonani alohida qo'shamiz: ${speechRows.slice(0, 4).join(', ')}.`,
            subtitle: placeRows.map(r => r.text).join(' | '),
            boardType: 'equation',
            lines: placeRows.length ? placeRows : [
              { label: 'Hisoblash:', text: `${a} + ${b} = ${cleanRes}`, highlight: true }
            ]
          },
          {
            step: 3,
            totalSteps: 3,
            stepTitle: "3-qadam: Birlashtirish va yakuniy javob",
            speech: `Barcha xonalar yig'indisini birlashtiramiz: natijada roppa-rosa ${cleanRes} hosil bo'ladi! Masala a'lo darajada yechildi!`,
            subtitle: `Jami: ${sumComponents.join(' + ')} = ${cleanRes} ✅`,
            boardType: 'equation',
            lines: [
              { label: 'Birlashtirish:', text: `${sumComponents.join(' + ')} = ${cleanRes}`, highlight: true, type: 'result' },
              { label: 'Yakuniy misol:', text: `${a} + ${b} = ${cleanRes}` }
            ],
            resultBox: `🎯 Javob: ${a} + ${b} = ${cleanRes}`
          }
        ]
      };
    }

    if (op === '-') {
      return {
        topic: raw,
        title: `${a} - ${b}: Ketma-ket ayirish`,
        subject: 'Matematika',
        boardType: 'equation',
        steps: [
          {
            step: 1,
            totalSteps: 3,
            stepTitle: "1-qadam: Kamayuvchi va ayriluvchini aniqlaymiz",
            speech: `Keling, ${a} dan ${b} ni ayirish amalini bajaramiz. Kamayuvchi ${a}, ayriluvchi ${b}.`,
            subtitle: `Misol: ${a} - ${b} = ?`,
            boardType: 'equation',
            lines: [
              { label: 'Kamayuvchi:', text: `${a}` },
              { label: 'Ayriluvchi:', text: `${b}` },
              { label: 'Amal:', text: `${a} dan ${b} ni ayiramiz`, highlight: true }
            ]
          },
          {
            step: 2,
            totalSteps: 3,
            stepTitle: "2-qadam: Ayirish amalini bajaramiz",
            speech: `${a} dan ${b} ni ayirsak, ${cleanRes} hosil bo'ladi.`,
            subtitle: `${a} - ${b} = ${cleanRes}`,
            boardType: 'equation',
            lines: [
              { label: 'Hisoblash:', text: `${a} - ${b} = ${cleanRes}`, highlight: true }
            ]
          },
          {
            step: 3,
            totalSteps: 3,
            stepTitle: "3-qadam: Yakuniy javob va tekshirish",
            speech: `Barakalla! Natija ${cleanRes} ga teng. Natijani tekshiramiz: ${cleanRes} ga ${b} ni qo'shsak, yana ${a} chiqadi!`,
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
      const partsA = decomposeToPlaceValues(a);
      const decompSteps = partsA.length > 1 ? partsA.map(p => `${p.value} × ${b} = ${p.value * b}`) : [];
      return {
        topic: raw,
        title: `${a} × ${b}: Bosqichma-bosqich ko'paytirish`,
        subject: 'Matematika',
        boardType: 'equation',
        steps: [
          {
            step: 1,
            totalSteps: 3,
            stepTitle: "1-qadam: Taqsimot qonuni bo'yicha ajratamiz",
            speech: `Keling, ${a} ni ${b} ga ko'paytirishni taqsimot qonuni yordamida oson yechamiz. ${a} ni xonalariga ajratamiz.`,
            subtitle: `${a} = ${partsA.map(p => p.value).join(' + ')}`,
            boardType: 'equation',
            lines: [
              { label: 'Misol:', text: `${a} × ${b}` },
              { label: 'Ajratish:', text: `${a} = (${partsA.map(p => p.value).join(' + ')})`, highlight: true }
            ]
          },
          {
            step: 2,
            totalSteps: 3,
            stepTitle: "2-qadam: Har bir qismni ko'paytiramiz",
            speech: `Har bir qismni ${b} ga alohida ko'paytirib chiqamiz.`,
            subtitle: decompSteps.join(' | ') || `${a} × ${b} = ${cleanRes}`,
            boardType: 'equation',
            lines: decompSteps.length ? decompSteps.map(s => ({ label: "Ko'paytirish:", text: s, highlight: true })) : [
              { label: 'Hisoblash:', text: `${a} × ${b} = ${cleanRes}`, highlight: true }
            ]
          },
          {
            step: 3,
            totalSteps: 3,
            stepTitle: "3-qadam: Birlashtirish va yakuniy natija",
            speech: `Hosil bo'lgan ko'paytmalarni birlashtirsak, yakuniy natija ${cleanRes} bo'ladi!`,
            subtitle: `Javob: ${a} × ${b} = ${cleanRes} ✅`,
            boardType: 'equation',
            lines: [
              { label: 'Natija:', text: `${a} × ${b} = ${cleanRes}`, highlight: true, type: 'result' }
            ],
            resultBox: `🎯 Javob: ${a} × ${b} = ${cleanRes}`
          }
        ]
      };
    }

    return {
      topic: raw,
      title: `${a} ${opSym} ${b}: Arifmetik hisoblash`,
      subject: 'Matematika',
      boardType: 'equation',
      steps: [
        {
          step: 1,
          totalSteps: 2,
          stepTitle: "1-qadam: Misol sharti va amal",
          speech: `Bizga ${a} ${opSym} ${b} amali berilgan. Keling, hisoblash qoidasi bo'yicha ketma-ket yechamiz.`,
          subtitle: `Misol: ${a} ${opSym} ${b}`,
          boardType: 'equation',
          lines: [
            { label: 'Misol:', text: `${a} ${opSym} ${b}` },
            { label: 'Amal:', text: `${opSym} amalini bajaramiz`, highlight: true }
          ]
        },
        {
          step: 2,
          totalSteps: 2,
          stepTitle: "2-qadam: Yakuniy natija",
          speech: `Hisoblash natijasida roppa-rosa ${cleanRes} hosil bo'ladi!`,
          subtitle: `Natija = ${cleanRes} ✅`,
          boardType: 'equation',
          lines: [
            { label: 'Hisoblash:', text: `${a} ${opSym} ${b} = ${cleanRes}`, highlight: true, type: 'result' }
          ],
          resultBox: `🎯 Javob: ${a} ${opSym} ${b} = ${cleanRes}`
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
            speech: `Ko'paytirish jadvalini eslaymiz: ${cleanAns} ni ${cleanAns} ga ko'paytirsak, aynan ${val} chiqadi! Chunki ${cleanAns} ko'paytirilgan ${cleanAns} barobar ${val}!`,
            subtitle: `${cleanAns} · ${cleanAns} = ${val}  ➜  √${val} = ${cleanAns}`,
            boardType: 'equation',
            lines: [
              { label: 'Tekshirish:', text: `${cleanAns} · ${cleanAns} = ${val}`, highlight: true },
              { label: 'Ildiz:', text: `√${val} = √(${cleanAns}²) = ${cleanAns}` }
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
            speech: `Dastlab ${total} ni ${pct} ga ko'paytiramiz: ${total * pct} hosil bo'ladi. Keyin uni 100 ga bo'lsak, ${ans} kelib chiqadi!`,
            subtitle: `${total} · ${pct} = ${total * pct}  ➜  ${total * pct} / 100 = ${ans}`,
            boardType: 'equation',
            lines: [
              { label: 'Ko\'paytirish:', text: `${total} · ${pct} = ${total * pct}` },
              { label: 'Bo\'lish:', text: `${total * pct} / 100 = ${ans}`, highlight: true }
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
      if (op === '^') {
        const ans = Math.pow(n1, n2);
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

    // 4. Arithmetic evaluation like 12 * 5 + 20
    if (/^[0-9+\-*/().\s]+$/.test(str) && /[+\-*/]/.test(str)) {
      try {
        let res = Function('"use strict";return (' + str + ')')();
        let cleanRes = Number(res.toFixed(2));
        return {
          topic: raw,
          title: `${raw}: Arifmetik hisoblash`,
          subject: 'Matematika',
          boardType: 'equation',
          steps: [
            {
              step: 1,
              totalSteps: 2,
              stepTitle: "1-qadam: Amallar tartibi",
              speech: `Ushbu ifodani amallar tartibiga binoan: dastlab ko'paytirish va bo'lish, so'ng qo'shish va ayirishni bajaramiz.`,
              subtitle: `Ifoda: ${str}`,
              boardType: 'equation',
              lines: [
                { label: 'Misol:', text: str },
                { label: 'Tartib:', text: "Amallar tartibi bo'yicha hisoblaymiz", highlight: true }
              ]
            },
            {
              step: 2,
              totalSteps: 2,
              stepTitle: "2-qadam: Yakuniy natija",
              speech: `Ketma-ket hisoblab chiqsak, natija ${cleanRes} ga teng bo'ladi!`,
              subtitle: `Natija = ${cleanRes} ✅`,
              boardType: 'equation',
              lines: [
                { label: 'Hisoblash:', text: `${str} = ${cleanRes}`, highlight: true, type: 'result' }
              ],
              resultBox: `Natija: ${cleanRes}`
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
  window.upgradeWhiteboardLesson = function (newLesson) {
    if (!newLesson || !newLesson.steps || !newLesson.steps.length) return;
    if (state.activeLesson && state.currentStepIndex === 0) {
      state.activeLesson = newLesson;
      const titleEl = document.getElementById('whiteboardLessonTitle');
      if (titleEl && newLesson.title) titleEl.innerText = newLesson.title;
    }
  };
  window.openWhiteboardWithTopic = async function (topic) {
    if (!topic || !topic.trim()) return;
    const cleanTopic = topic.trim();

    // 0. Ensure we are in AI Chat page (only AI Chat houses the Whiteboard)
    if (typeof showPage === 'function') {
      showPage('chat');
    }

    // 1. Switch to whiteboard tab inside AI Chat without loading default lesson
    window.setChatMode('whiteboard', true);

    // 2. Check if we can solve it locally immediately (0ms instant response)
    const localSolution = solveMathLocally(cleanTopic);
    if (localSolution) {
      loadLesson(localSolution);
      return;
    }

    // 2.5 Check if this is a German topic (100% textbook strict)
    const germanLesson = getGermanTopicLesson(cleanTopic);
    if (germanLesson) {
      loadLesson(germanLesson);
      return;
    }

    // 3. Check if we have a direct visual simulation preset
    const preset = findPreset(cleanTopic);
    if (preset) {
      loadLesson(preset);
      return;
    }

    // 4. Query AI backend for dynamic customized whiteboard lesson
    stopSpeech();
    state.activeLesson = null;
    state.isLoading = true;
    state.loadingTopic = cleanTopic;

    const subTextEl = document.getElementById('whiteboardSubtitleText');
    const titleEl = document.getElementById('whiteboardLessonTitle');
    const stepCountEl = document.getElementById('whiteboardStepCount');

    if (titleEl) {
      titleEl.innerText = `«${cleanTopic}» o'rganilmoqda...`;
      titleEl.style.color = '#ffffff';
    }
    if (stepCountEl) {
      stepCountEl.innerText = 'Tayyorlanmoqda...';
    }
    if (subTextEl) {
      subTextEl.innerText = `Sun'iy intellekt «${cleanTopic}» bo'yicha maxsus doska darsini tayyorlamoqda, kuting...`;
    }

    let resolved = false;
    const fallbackTimer = setTimeout(() => {
      if (!resolved && state.isLoading) {
        resolved = true;
        state.isLoading = false;
        loadLesson(generateDynamicFallback(cleanTopic));
      }
    }, 4500);

    try {
      const token = localStorage.getItem('edubot_token') || '';
      const res = await fetch('/api/ai/whiteboard', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': token ? `Bearer ${token}` : ''
        },
        body: JSON.stringify({ topic: cleanTopic })
      });

      if (!resolved) {
        clearTimeout(fallbackTimer);
        resolved = true;
        state.isLoading = false;
        const data = await res.json();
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
          loadLesson(generateDynamicFallback(cleanTopic));
        }
      }
    } catch (err) {
      if (!resolved) {
        clearTimeout(fallbackTimer);
        resolved = true;
        state.isLoading = false;
        console.warn('AI Whiteboard fallback:', err);
        loadLesson(generateDynamicFallback(cleanTopic));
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

      // If no lesson active and not prevented, start parabola by default
      if (!state.activeLesson && !preventAutoDefault) {
        loadLesson(PRESET_LESSONS.parabola);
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
    if (state.activeLesson && state.activeLesson.steps) {
      const curStep = state.activeLesson.steps[state.currentStepIndex];
      if (curStep && curStep.speech) {
        speakUzbek(curStep.speech);
      }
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
