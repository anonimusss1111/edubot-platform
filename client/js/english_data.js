// ==========================================================================
// ENGLISH AI TEACHER PRO — A1–B2 DARSLARI + IELTS SPEAKING SIMULATOR BAZASI
// ==========================================================================

const ENGLISH_LEVELS = {
  A1: {
    title: 'A1 — Beginner Foundation',
    color: '#0284c7',
    badge: 'A1 • Starter',
    topics: [
      {
        id: 1,
        title: 'Verb "to be" & Present Simple',
        titleUz: '«To be» fe’li va hozirgi oddiy zamon',
        xp: 50,
        color: '#0284c7',
        ruleUz: 'Ingliz tilida ega doim gap boshida keladi. "I am / You are / He-She-It is" shakllari ishlatiladi.',
        formula: 'Subject + am / is / are + Complement | Subject + V(s/es)',
        tableHeaders: ['Subject', 'To be', 'Example', 'O‘zbekcha'],
        tableRows: [
          ['I', 'am', 'I am a student.', 'Men talabaman.'],
          ['You / We / They', 'are', 'You are from Uzbekistan.', 'Siz O‘zbekistondansiz.'],
          ['He / She / It', 'is', 'She speaks English well.', 'U inglizcha yaxshi gapiradi.']
        ],
        vocabulary: [
          { word: 'introduce', pos: 'verb', uz: 'tanishtirmoq', example: 'Let me introduce myself.' },
          { word: 'morning', pos: 'noun', uz: 'tong / ertalab', example: 'Good morning, teacher!' },
          { word: 'language', pos: 'noun', uz: 'til', example: 'English is an international language.' },
          { word: 'hobby', pos: 'noun', uz: 'sevimli mashg‘ulot', example: 'My hobby is reading books.' }
        ],
        questions: [
          { q: 'I ___ from Tashkent.', opts: ['is', 'am', 'are', 'be'], ans: 1, hint: '«I» bilan har doim «am» ishlatiladi.' },
          { q: 'She ___ coffee every morning.', opts: ['drink', 'drinks', 'drinking', 'is drink'], ans: 1, hint: 'He/She/It bilan Present Simple fe’liga -s qo‘shiladi.' },
          { q: 'Where ___ you live?', opts: ['does', 'is', 'do', 'are'], ans: 2, hint: '«You» bilan savol tuzishda «do» yordamchi fe’li keladi.' }
        ]
      },
      {
        id: 2,
        title: 'Articles (a, an, the) & Plurals',
        titleUz: 'Artikllar (a/an/the) va ko‘plik shakli',
        xp: 55,
        color: '#0ea5e9',
        ruleUz: 'Undosh tovushdan oldin «a», unlidan oldin «an» qo‘yiladi. Aniq narsa uchun «the» ishlatiladi.',
        formula: 'a + consonant | an + vowel (a, e, i, o, u) | the + specific noun',
        tableHeaders: ['Article', 'Rule', 'Example', 'O‘zbekcha'],
        tableRows: [
          ['a', 'Undosh tovush oldidan', 'a book, a university', 'bitta kitob'],
          ['an', 'Unli tovush oldidan', 'an apple, an hour', 'bitta olma'],
          ['the', 'Aniq / ma’lum narsa', 'the sun, the teacher', 'aniq o‘sha quyosh/ustoz']
        ],
        vocabulary: [
          { word: 'apple', pos: 'noun', uz: 'olma', example: 'I eat an apple every day.' },
          { word: 'book', pos: 'noun', uz: 'kitob', example: 'This is a very useful book.' },
          { word: 'city', pos: 'noun', uz: 'shahar', example: 'London is a large city.' }
        ],
        questions: [
          { q: 'He eats ___ orange every morning.', opts: ['a', 'an', 'the', 'two'], ans: 1, hint: '«orange» unli tovush bilan boshlanadi → an.' },
          { q: 'Open ___ door, please.', opts: ['a', 'an', 'the', 'are'], ans: 2, hint: 'Xonadagi aniq eshik haqida gap ketyapti → the.' }
        ]
      }
    ]
  },
  A2: {
    title: 'A2 — Everyday Grammar & Past',
    color: '#059669',
    badge: 'A2 • Elementary',
    topics: [
      {
        id: 1,
        title: 'Past Simple & Irregular Verbs',
        titleUz: 'O‘tgan oddiy zamon (Past Simple)',
        xp: 65,
        color: '#059669',
        ruleUz: 'Tugagan o‘tgan ish-harakat uchun to‘g‘ri fe’llarga -ed qo‘shiladi, noto‘g‘ri fe’llarning 2-shakli olinadi. Savol va inkorda «did + V1» keladi.',
        formula: 'V2 (worked / went) | Question: Did + S + V1? | Negative: didn’t + V1',
        tableHeaders: ['Verb (V1)', 'Past (V2)', 'Example', 'O‘zbekcha'],
        tableRows: [
          ['go', 'went', 'I went to the park yesterday.', 'Kecha parkka bordim.'],
          ['see', 'saw', 'Did you see that film?', 'O‘sha filmni ko‘rdingizmi?'],
          ['buy', 'bought', 'She bought a new laptop.', 'U yangi noutbuk sotib oldi.']
        ],
        vocabulary: [
          { word: 'yesterday', pos: 'adv', uz: 'kecha', example: 'I arrived yesterday evening.' },
          { word: 'travel', pos: 'verb', uz: 'sayohat qilmoq', example: 'We traveled by train.' },
          { word: 'experience', pos: 'noun', uz: 'tajriba', example: 'It was a great experience.' }
        ],
        questions: [
          { q: 'Did you ___ to school yesterday?', opts: ['went', 'go', 'going', 'goes'], ans: 1, hint: '«Did» bor joyda asosiy fe’l V1 (go) shaklida qoladi.' },
          { q: 'Last week we ___ a wonderful museum.', opts: ['visit', 'visited', 'visiting', 'will visit'], ans: 1, hint: '«Last week» o‘tgan zamon ko‘rsatkichi → visited.' }
        ]
      },
      {
        id: 2,
        title: 'Modal Verbs: Can, Must, Should',
        titleUz: 'Modal fe’llar (Qobiliyat, majburiyat, maslahat)',
        xp: 65,
        color: '#10b981',
        ruleUz: 'Modal fe’llardan keyin asosiy fe’l har doim «to» siz (bare infinitive) keladi va -s qo‘shimchasi olmaydi.',
        formula: 'Subject + can / must / should + V1',
        tableHeaders: ['Modal', 'Meaning', 'Example', 'O‘zbekcha'],
        tableRows: [
          ['can / could', 'Imkoniyat / Xushmuomalalik', 'Could you help me, please?', 'Yordam bera olasizmi?'],
          ['should', 'Maslahat', 'You should practice speaking daily.', 'Har kuni gapirishni mashq qilishingiz kerak.'],
          ['must / have to', 'Qat’iy zarurat', 'We must arrive on time.', 'Vaqtida yetib kelishimiz shart.']
        ],
        vocabulary: [
          { word: 'advice', pos: 'noun', uz: 'maslahat', example: 'Thank you for your advice.' },
          { word: 'improve', pos: 'verb', uz: 'yaxshilamoq', example: 'I want to improve my pronunciation.' }
        ],
        questions: [
          { q: 'She ___ speak three languages fluently.', opts: ['cans', 'can to', 'can', 'is can'], ans: 2, hint: 'Modal fe’l «can» o‘zgarmaydi va «to» olmaydi.' }
        ]
      }
    ]
  },
  B1: {
    title: 'B1 — Intermediate Fluency',
    color: '#7c3aed',
    badge: 'B1 • Intermediate',
    topics: [
      {
        id: 1,
        title: 'Present Perfect vs. Past Simple',
        titleUz: 'Natijali o‘tgan zamon va aniq vaqt farqi',
        xp: 80,
        color: '#7c3aed',
        ruleUz: 'Vaqt aniq aytilmasa yoki natija hozirga bog‘liq bo‘lsa Present Perfect (have/has + V3); aniq o‘tgan sana (yesterday, in 2022) bo‘lsa Past Simple.',
        formula: 'have / has + V3 (Past Participle)',
        tableHeaders: ['Tense', 'Signal Words', 'Example', 'O‘zbekcha'],
        tableRows: [
          ['Present Perfect', 'already, yet, ever, since, for', 'I have lived here for three years.', 'Uch yildan beri shu yerda yashayman.'],
          ['Past Simple', 'yesterday, ago, last year, in 2021', 'I moved here in 2023.', '2023-yilda ko‘chib kelganman.']
        ],
        vocabulary: [
          { word: 'achieve', pos: 'verb', uz: 'erishmoq', example: 'She has achieved great results.' },
          { word: 'opportunity', pos: 'noun', uz: 'imkoniyat', example: 'This job is a huge opportunity.' }
        ],
        questions: [
          { q: 'I ___ English since 2022.', opts: ['study', 'studied', 'have studied', 'am study'], ans: 2, hint: '«since 2022» hozirgacha davom etayotgan harakat → have studied.' }
        ]
      },
      {
        id: 2,
        title: 'Conditionals (Type 1 & Type 2)',
        titleUz: 'Shart ergash gaplar (Real va xayoliy)',
        xp: 85,
        color: '#8b5cf6',
        ruleUz: 'If qismida «will/would» ishlatilmaydi! Real kelajak uchun If + Present, will + V1; xayoliy vaziyat uchun If + Past, would + V1.',
        formula: '1: If + V1, will + V1 | 2: If + V2/were, would + V1',
        tableHeaders: ['Type', 'Usage', 'Example', 'O‘zbekcha'],
        tableRows: [
          ['First Conditional', 'Real kelajak sharti', 'If you practice, you will pass.', 'Mashq qilsangiz, o‘tasiz.'],
          ['Second Conditional', 'Xayoliy / Maslahat', 'If I were you, I would read aloud.', 'O‘rningizda bo‘lganimda, ovoz chiqarib o‘qirdim.']
        ],
        vocabulary: [
          { word: 'confident', pos: 'adj', uz: 'ishonchli / dadil', example: 'Practice makes you more confident.' }
        ],
        questions: [
          { q: 'If I ___ more free time, I would learn Italian.', opts: ['have', 'had', 'will have', 'would have'], ans: 1, hint: '2-tur shart gapda «If» qismi Past Simple (had) bo‘ladi.' }
        ]
      }
    ]
  },
  B2: {
    title: 'B2 — Upper-Intermediate & IELTS',
    color: '#dc2626',
    badge: 'B2 • IELTS Pro',
    topics: [
      {
        id: 1,
        title: 'IELTS Fluency & Linking Structures',
        titleUz: 'IELTS yuqori ball iboralari va bog‘lovchilar',
        xp: 100,
        color: '#dc2626',
        ruleUz: 'IELTS Band 7.0+ uchun oddiy «and/but» o‘rniga «However, On the other hand, Nevertheless, From my perspective, It is worth mentioning that...» ishlating.',
        formula: 'Opinion + Reason + Concrete Example + Contrast/Concession',
        tableHeaders: ['Purpose', 'High-Level Phrase', 'Example'],
        tableRows: [
          ['Opinion', 'From my perspective / In my view', 'From my perspective, remote work boosts efficiency.'],
          ['Contrast', 'Although / Having said that / Nevertheless', 'Although technology saves time, face-to-face contact matters.'],
          ['Example', 'For instance / A classic example is...', 'For instance, online platforms connect tutors globally.']
        ],
        vocabulary: [
          { word: 'unprecedented', pos: 'adj', uz: 'misli ko‘rilmagan', example: 'AI brings unprecedented learning speed.' },
          { word: 'crucial', pos: 'adj', uz: 'o‘ta muhim / hal qiluvchi', example: 'Daily speaking practice is crucial.' }
        ],
        questions: [
          { q: '___ the high cost, many students prefer studying abroad.', opts: ['Although', 'Despite', 'However', 'Because'], ans: 1, hint: 'Ot/iboradan oldin «Despite» keladi («Although»dan keyin to‘liq gap kerak).' }
        ]
      }
    ]
  }
};

const ENGLISH_SPEAKING_DATA = {
  A1: {
    examTitle: 'English A1 (Starter Conversation)',
    duration: '5–10 min',
    defaultRate: '-12%',
    parts: [
      {
        id: 'teil1',
        tabLabel: 'Part 1: About Me',
        officialName: 'Part 1: Simple Introductions',
        tasks: [
          {
            id: 'en_a1_1',
            title: 'Introducing Yourself',
            situationDe: 'Answer simple everyday questions about your name, city, and hobbies.',
            points: ['Name', 'Age', 'City', 'Hobby'],
            starterDe: "Hi! I'm Emma. What's your name?",
            starterUz: 'Salom! Men Emmaman. Ismingiz nima?'
          }
        ]
      },
      {
        id: 'free',
        tabLabel: 'Daily Talk',
        officialName: 'Simple Café & Daily Chat',
        tasks: [
          {
            id: 'en_a1_cafe',
            title: 'Ordering at a Café',
            situationDe: 'Order a drink or snack using simple polite English.',
            points: ['Drink', 'Food', 'Price'],
            starterDe: 'Hello! What would you like to drink today?',
            starterUz: 'Salom! Bugun nima ichishni xohlaysiz?'
          }
        ]
      }
    ]
  },
  A2: {
    examTitle: 'English A2 (Everyday Speaking)',
    duration: '10 min',
    defaultRate: '-8%',
    parts: [
      {
        id: 'teil1',
        tabLabel: 'Part 1: Daily Life',
        officialName: 'Daily Routine & Weekend',
        tasks: [
          {
            id: 'en_a2_1',
            title: 'Weekend & Hobbies',
            situationDe: 'Talk about what you did last weekend and what you enjoy doing.',
            points: ['Last weekend (Past Simple)', 'Favorite activity', 'Future plans'],
            starterDe: 'Hey! Great to see you. What did you do last weekend?',
            starterUz: 'Salom! O‘tgan dam olish kuni nima qildingiz?'
          }
        ]
      },
      {
        id: 'free',
        tabLabel: 'Real Situations',
        officialName: 'Travel & Shopping',
        tasks: [
          {
            id: 'en_a2_trip',
            title: 'Planning a Weekend Trip',
            situationDe: 'Discuss where to go, how to travel, and what to bring.',
            points: ['Destination', 'Transport', 'Time'],
            starterDe: 'Hi! Should we go to the mountains or the lake this Saturday?',
            starterUz: 'Salom! Bu shanba tog‘larga boramizmi yoki ko‘l bo‘yiga?'
          }
        ]
      }
    ]
  },
  B1: {
    examTitle: 'English B1 (Intermediate Speaking)',
    duration: '12 min',
    defaultRate: '+0%',
    parts: [
      {
        id: 'teil1',
        tabLabel: 'Part 1: Experiences',
        officialName: 'Studies, Work & Goals',
        tasks: [
          {
            id: 'en_b1_1',
            title: 'Learning Languages & Career',
            situationDe: 'Discuss your experience learning English and your career goals.',
            points: ['Why learn English', 'Best study method', 'Future plans'],
            starterDe: 'Hello! Tell me a little about why you decided to improve your English this year.',
            starterUz: 'Salom! Nima uchun bu yil ingliz tilingizni oshirishga qaror qilganingiz haqida aytib bering.'
          }
        ]
      },
      {
        id: 'teil2',
        tabLabel: 'Part 2: Opinion',
        officialName: 'Smartphones & Social Media',
        tasks: [
          {
            id: 'en_b1_tech',
            title: 'Pros & Cons of Smartphones',
            situationDe: 'Explain your opinion on smartphone habits in daily life.',
            points: ['Advantages', 'Disadvantages', 'Personal rule'],
            starterDe: 'Do you think smartphones help people stay closer, or do they distract us too much?',
            starterUz: 'Sizningcha smartfonlar odamlarni yaqinlashtiradimi yoki ko‘proq chalg‘itadimi?'
          }
        ]
      }
    ]
  },
  B2: {
    examTitle: 'IELTS / B2 Speaking Simulator',
    duration: '14 min',
    defaultRate: '+0%',
    parts: [
      {
        id: 'teil1',
        tabLabel: 'IELTS Part 1',
        officialName: 'IELTS Part 1: Personal Interview',
        tasks: [
          {
            id: 'en_b2_p1',
            title: 'Hometown, Work & Technology',
            situationDe: 'Give extended natural answers (2-4 sentences) to IELTS Part 1 questions.',
            points: ['Hometown changes', 'Daily schedule', 'Reading & media habits'],
            starterDe: "Welcome to the IELTS Speaking test! Let's start with Part 1. Could you tell me about your hometown and what makes it special?",
            starterUz: 'IELTS Speaking imtihoniga xush kelibsiz! 1-qismdan boshlaymiz. Shahringiz va uning o‘ziga xos jihatlari haqida gapirib bering.'
          }
        ]
      },
      {
        id: 'teil2',
        tabLabel: 'IELTS Part 2 Cue Card',
        officialName: 'IELTS Part 2: Individual Long Turn',
        tasks: [
          {
            id: 'en_b2_p2',
            title: 'Describe a Skill You Learned',
            situationDe: 'Speak smoothly about an important skill: how you learned it, challenges, and why it matters.',
            points: ['What skill it is', 'How & why you started', 'Challenges faced', 'How it helps you now'],
            starterDe: 'In Part 2, your topic is: Describe a useful skill you learned recently and how it changed your routine. Take a breath and go ahead whenever you are ready!',
            starterUz: '2-qism mavzusi: Yaqinda o‘rgangan foydali ko‘nikmangiz va u hayotingizni qanday o‘zgartirgani haqida gapirib bering.'
          }
        ]
      },
      {
        id: 'teil3',
        tabLabel: 'IELTS Part 3 Discussion',
        officialName: 'IELTS Part 3: Two-Way Academic Discussion',
        tasks: [
          {
            id: 'en_b2_p3',
            title: 'AI, Education & Future Jobs',
            situationDe: 'Defend analytical viewpoints using examples, comparisons, and nuanced arguments.',
            points: ['AI impact on schools', 'Traditional vs. online education', 'Skills of the future'],
            starterDe: "Let's move to Part 3. In your opinion, how will artificial intelligence reshape the way universities and schools teach young people over the next decade?",
            starterUz: '3-qismga o‘tamiz. Sizningcha, keyingi o‘n yilda sun’iy intellekt maktab va universitetlardagi ta’limni qanday o‘zgartiradi?'
          }
        ]
      },
      {
        id: 'free',
        tabLabel: 'Job Interview',
        officialName: 'International Job Interview',
        tasks: [
          {
            id: 'en_b2_job',
            title: 'Tech / International Interview',
            situationDe: 'Practice answering realistic HR & technical behavioral questions in fluent English.',
            points: ['Strengths', 'Problem-solving story', 'Why this company'],
            starterDe: 'Good afternoon! Thank you for joining us today. Could you briefly walk me through your background and what motivates you in your work?',
            starterUz: 'Xayrli kun! Bugungi suhbatga qo‘shilganingiz uchun rahmat. Qisqacha tajribangiz va sizni ishda nima ruhlantirishi haqida gapirib bering.'
          }
        ]
      }
    ]
  }
};
