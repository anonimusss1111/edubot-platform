const COURSES = [
  // ===== 1. NEMIS TILI (DEUTSCH AI LEHRER) =====
  {
    id: 7,
    langKey: 'de',
    catKey: 'courseCatDe',
    titleKey: 'courseTitleDe',
    descKey: 'courseDescDe',
    teacherKey: 'courseTeacherDe',
    cat: '🇩🇪 NEMIS TILI',
    title: 'Deutsch AI Lehrer',
    teacher: 'Frau Katja & S. Saidov',
    accent: '#6366f1',
    accent2: '#0284c7',
    xpReward: 4250,
    desc: "A1 dan B2 gacha to'liq nemis tili: S. Saidov darsligi, AI Doska, jadvallar va jonli telc Sprechen ovozli AI!",
    lessons: [
      { id: 1, title: 'Der einfache Satz (Oddiy gap)', desc: 'A1 • S. Saidov', xp: 55 },
      { id: 2, title: 'Das Präteritum & Perfekt', desc: 'A2 • S. Saidov', xp: 60 },
      { id: 3, title: 'Konjunktiv & Passiv', desc: 'B1 • S. Saidov', xp: 75 },
      { id: 4, title: 'Erweiterte Attribute & B2', desc: 'B2 • S. Saidov', xp: 90 }
    ]
  },

  // ===== 2. INGLIZ TILI (ENGLISH AI TEACHER & IELTS) =====
  {
    id: 8,
    langKey: 'en',
    catKey: 'courseCatEn',
    titleKey: 'courseTitleEn',
    descKey: 'courseDescEn',
    teacherKey: 'courseTeacherEn',
    cat: '🇬🇧 INGLIZ TILI',
    title: 'English AI Teacher',
    teacher: 'Emma & Brian (IELTS AI)',
    accent: '#059669',
    accent2: '#0ea5e9',
    xpReward: 3800,
    desc: "A1 dan B2 va IELTS Speaking gacha: jonli ovozli AI suhbat, grammatika jadvallari, lug'at va testlar!",
    lessons: [
      { id: 1, title: 'Present Simple & Verb "to be"', desc: 'A1 • Basics', xp: 50 },
      { id: 2, title: 'Past Simple & Irregular Verbs', desc: 'A2 • Everyday', xp: 60 },
      { id: 3, title: 'Present Perfect & Conditionals', desc: 'B1 • Fluency', xp: 75 },
      { id: 4, title: 'IELTS Academic & Passive Voice', desc: 'B2 • IELTS Pro', xp: 95 }
    ]
  }
];
