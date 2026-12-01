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
          { q: 'Where ___ you live?', opts: ['does', 'is', 'do', 'are'], ans: 2, hint: '«You» bilan savol tuzishda «do» yordamchi fe’li keladi.' },
          { q: 'They ___ very good friends.', opts: ['am', 'is', 'are', 'does'], ans: 2, hint: '«They» ko‘plikda bo‘lgani uchun «are» keladi.' },
          { q: 'He ___ not like cold tea.', opts: ['do', 'does', 'is', 'are'], ans: 1, hint: 'He/She/It inkor shaklida «does not (doesn’t)» ishlatiladi.' }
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
          { word: 'city', pos: 'noun', uz: 'shahar', example: 'London is a large city.' },
          { word: 'umbrella', pos: 'noun', uz: 'soyabon', example: 'Take an umbrella, it is raining.' }
        ],
        questions: [
          { q: 'He eats ___ orange every morning.', opts: ['a', 'an', 'the', 'two'], ans: 1, hint: '«orange» unli tovush bilan boshlanadi → an.' },
          { q: 'Open ___ door, please.', opts: ['a', 'an', 'the', 'are'], ans: 2, hint: 'Xonadagi aniq eshik haqida gap ketyapti → the.' },
          { q: 'She waits for ___ hour.', opts: ['a', 'an', 'some', 'many'], ans: 1, hint: '«hour» da «h» o‘qilmaydi, unli tovush eshitiladi → an hour.' },
          { q: 'There are three ___ on the table.', opts: ['child', 'childs', 'children', 'childrens'], ans: 2, hint: '«child» so‘zining noto‘g‘ri ko‘plik shakli — children.' },
          { q: 'My brother is ___ engineer.', opts: ['a', 'an', 'the', 'is'], ans: 1, hint: 'Kasb nomi unli tovush (engineer) bilan boshlansa «an» qo‘yiladi.' }
        ]
      },
      {
        id: 3,
        title: 'Prepositions of Time & Place (in, on, at)',
        titleUz: 'Vaqt va o‘rin predloglari (in / on / at)',
        xp: 55,
        color: '#06b6d4',
        ruleUz: '«at» — aniq soat va nuqta; «on» — kunlar va sirt ustida; «in» — oylar, yillar, fasllar va xona/shahar ichida.',
        formula: 'at 7:00 | on Monday / on the table | in May / in Tashkent',
        tableHeaders: ['Preposition', 'Time', 'Place', 'Example'],
        tableRows: [
          ['at', 'Soat / Tun (at 8:00, at night)', 'Aniq manzil / nuqta (at home)', 'The lesson starts at 9 a.m.'],
          ['on', 'Hafta kuni / Sana (on Sunday)', 'Ustida (on the desk)', 'My phone is on the desk.'],
          ['in', 'Oy / Yil / Fasl (in summer)', 'Ichida / Shahar (in Tashkent)', 'I live in Tashkent.']
        ],
        vocabulary: [
          { word: 'Monday', pos: 'noun', uz: 'dushanba', example: 'We have English on Monday.' },
          { word: 'morning', pos: 'noun', uz: 'ertalab', example: 'I drink water in the morning.' },
          { word: 'station', pos: 'noun', uz: 'bekat / vokzal', example: 'Meet me at the station.' },
          { word: 'summer', pos: 'noun', uz: 'yoz', example: 'It is very hot in summer.' }
        ],
        questions: [
          { q: 'Our English class starts ___ 9 o’clock.', opts: ['in', 'on', 'at', 'to'], ans: 2, hint: 'Aniq soatdan oldin har doim «at» ishlatiladi.' },
          { q: 'My birthday is ___ May 14th.', opts: ['in', 'on', 'at', 'by'], ans: 1, hint: 'Aniq kun va sanadan oldin «on» keladi.' },
          { q: 'She lives ___ Samarkand.', opts: ['in', 'on', 'at', 'into'], ans: 0, hint: 'Shahar va mamlakatlar ichida yashash → in.' },
          { q: 'The keys are ___ the table.', opts: ['at', 'in', 'on', 'under of'], ans: 2, hint: 'Tekis yuza ustida joylashgan narsa → on.' },
          { q: 'We usually travel ___ July.', opts: ['at', 'on', 'in', 'to'], ans: 2, hint: 'Oylar va yillar oldidan «in» ishlatiladi.' }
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
          { word: 'experience', pos: 'noun', uz: 'tajriba', example: 'It was a great experience.' },
          { word: 'forget', pos: 'verb', uz: 'unutmoq', example: 'Sorry, I forgot my notebook.' }
        ],
        questions: [
          { q: 'Did you ___ to school yesterday?', opts: ['went', 'go', 'going', 'goes'], ans: 1, hint: '«Did» bor joyda asosiy fe’l V1 (go) shaklida qoladi.' },
          { q: 'Last week we ___ a wonderful museum.', opts: ['visit', 'visited', 'visiting', 'will visit'], ans: 1, hint: '«Last week» o‘tgan zamon ko‘rsatkichi → visited.' },
          { q: 'I ___ a delicious dinner last night.', opts: ['cook', 'cooks', 'cooked', 'am cooking'], ans: 2, hint: 'O‘tgan zamonda to‘g‘ri fe’lga -ed qo‘shiladi → cooked.' },
          { q: 'She ___ not come to the party on Saturday.', opts: ['do', 'did', 'was', 'does'], ans: 1, hint: 'O‘tgan zamon inkori: did not + V1.' },
          { q: 'They ___ some new German books two days ago.', opts: ['buy', 'buyed', 'bought', 'buys'], ans: 2, hint: '«buy» noto‘g‘ri fe’lining V2 shakli — bought.' }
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
          { word: 'improve', pos: 'verb', uz: 'yaxshilamoq', example: 'I want to improve my pronunciation.' },
          { word: 'permission', pos: 'noun', uz: 'ruxsat', example: 'May I open the window?' },
          { word: 'necessary', pos: 'adj', uz: 'zarur / kerakli', example: 'Practice is necessary for fluency.' }
        ],
        questions: [
          { q: 'She ___ speak three languages fluently.', opts: ['cans', 'can to', 'can', 'is can'], ans: 2, hint: 'Modal fe’l «can» o‘zgarmaydi va «to» olmaydi.' },
          { q: 'You look tired. You ___ get some rest.', opts: ['should', 'should to', 'musting', 'has to'], ans: 0, hint: 'Do‘stona maslahat berishda «should» ishlatiladi.' },
          { q: 'Drivers ___ stop when the traffic light is red.', opts: ['must', 'cans', 'may to', 'shoulded'], ans: 0, hint: 'Qonun/qoida majburiyati uchun «must» keladi.' },
          { q: '___ you pass me the salt, please?', opts: ['Must', 'Could', 'Should to', 'Did can'], ans: 1, hint: 'Xushmuomala iltimos uchun «Could you...?» eng tabiiy shakl.' },
          { q: 'We don’t ___ work on Sunday.', opts: ['must', 'have to', 'should', 'can to'], ans: 1, hint: '«don’t have to» — zarurat yo‘qligini bildiradi.' }
        ]
      },
      {
        id: 3,
        title: 'Comparatives & Superlatives',
        titleUz: 'Sifatlarning qiyosiy va orttirma darajalari',
        xp: 70,
        color: '#14b8a6',
        ruleUz: 'Qisqa sifatlarga -er / -est (faster, the fastest), uzun sifatlarga more / the most (more interesting) qo‘shiladi. Noto‘g‘rilar: good→better→the best.',
        formula: 'adj + -er + than | more + adj + than | the + adj-est / the most + adj',
        tableHeaders: ['Base', 'Comparative', 'Superlative', 'O‘zbekcha'],
        tableRows: [
          ['fast', 'faster than', 'the fastest', 'tez / tezroq / eng tez'],
          ['good', 'better than', 'the best', 'yaxshi / yaxshiroq / eng yaxshi'],
          ['important', 'more important', 'the most important', 'muhim / muhimroq / eng muhim']
        ],
        vocabulary: [
          { word: 'useful', pos: 'adj', uz: 'foydali', example: 'Voice practice is more useful than memorizing.' },
          { word: 'expensive', pos: 'adj', uz: 'qimmat', example: 'This course is not expensive.' },
          { word: 'crowded', pos: 'adj', uz: 'gavjum', example: 'The center is more crowded today.' },
          { word: 'comfortable', pos: 'adj', uz: 'qulay', example: 'Studying at home is comfortable.' }
        ],
        questions: [
          { q: 'English pronunciation is ___ than I expected.', opts: ['easy', 'easier', 'more easy', 'easiest'], ans: 1, hint: '«easy» (-y bilan tugagan 2 bo‘g‘inli sifat) qiyosiy darajada «easier» bo‘ladi.' },
          { q: 'This is ___ AI teacher I have ever used!', opts: ['good', 'better', 'the best', 'bestest'], ans: 2, hint: '«good» ning orttirma darajasi — the best.' },
          { q: 'Speaking is ___ than just reading silently.', opts: ['helpfuler', 'more helpful', 'the most helpful', 'helpful'], ans: 1, hint: 'Ko‘p bo‘g‘inli sifat bilan qiyoslashda «more ... than» ishlatiladi.' },
          { q: 'London is much ___ than my small town.', opts: ['big', 'biger', 'bigger', 'biggest'], ans: 2, hint: 'Qisqa unli + undoshda oxirgi undosh ikkilanadi → bigger.' },
          { q: 'Winter is ___ season of the year here.', opts: ['colder', 'the coldest', 'more cold', 'coldest than'], ans: 1, hint: 'Orttirma darajadan oldin «the» artikli shart → the coldest.' }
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
          { word: 'opportunity', pos: 'noun', uz: 'imkoniyat', example: 'This job is a huge opportunity.' },
          { word: 'recently', pos: 'adv', uz: 'yaqinda', example: 'I have recently started German.' },
          { word: 'already', pos: 'adv', uz: 'allaqachon', example: 'I have already finished my homework.' }
        ],
        questions: [
          { q: 'I ___ English since 2022.', opts: ['study', 'studied', 'have studied', 'am study'], ans: 2, hint: '«since 2022» hozirgacha davom etayotgan harakat → have studied.' },
          { q: 'Have you ___ visited Berlin?', opts: ['ever', 'yesterday', 'ago', 'last week'], ans: 0, hint: 'Hayotiy tajriba so‘roq gapida «ever» ishlatiladi.' },
          { q: 'They ___ to Samarkand two years ago.', opts: ['have gone', 'went', 'go', 'has gone'], ans: 1, hint: '«two years ago» aniq o‘tgan vaqt → Past Simple (went).' },
          { q: 'She hasn’t finished her IELTS essay ___.', opts: ['already', 'just', 'yet', 'ago'], ans: 2, hint: 'Inkor va savol gap oxirida «yet» keladi.' },
          { q: 'We have known each other ___ five years.', opts: ['since', 'for', 'during', 'from'], ans: 1, hint: 'Vaqt muddati («5 yil») oldidan «for», boshlanish nuqtasi oldidan «since» keladi.' }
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
          { word: 'confident', pos: 'adj', uz: 'ishonchli / dadil', example: 'Practice makes you more confident.' },
          { word: 'decision', pos: 'noun', uz: 'qaror', example: 'It was the right decision.' },
          { word: 'imagine', pos: 'verb', uz: 'tasavvur qilmoq', example: 'Imagine living in Munich!' }
        ],
        questions: [
          { q: 'If I ___ more free time, I would learn Italian.', opts: ['have', 'had', 'will have', 'would have'], ans: 1, hint: '2-tur shart gapda «If» qismi Past Simple (had) bo‘ladi.' },
          { q: 'If it rains tomorrow, we ___ stay at home.', opts: ['will', 'would', 'did', 'were'], ans: 0, hint: 'Real kelajak sharti (1-tur) → If + Present, will + V1.' },
          { q: 'If I ___ you, I would speak every morning.', opts: ['am', 'was', 'were', 'be'], ans: 2, hint: 'Xayoliy shart va maslahatda barcha shaxslar bilan «were» ishlatiladi.' },
          { q: 'She ___ get a high IELTS score if she studies consistently.', opts: ['will', 'would', 'did', 'had'], ans: 0, hint: '«studies» Present Simple → 1-tur natija «will» bo‘ladi.' },
          { q: 'Where would you go if you ___ win a free ticket?', opts: ['can', 'could', 'will', 'must'], ans: 1, hint: 'Asosiy qism «would go» → shart qismi o‘tgan zamonda «could».' }
        ]
      },
      {
        id: 3,
        title: 'Passive Voice & Relative Clauses',
        titleUz: 'Majhul nisbat va nisbiy olmoshlar (who / which / where)',
        xp: 85,
        color: '#a855f7',
        ruleUz: 'Majhul nisbatda harakat bajaruvchisi emas, natija muhim: be + V3. Odamlar uchun «who», narsalar uchun «which», joylar uchun «where» ishlatiladi.',
        formula: 'is / are / was / will be + V3 | person + who | thing + which',
        tableHeaders: ['Form', 'Structure', 'Example'],
        tableRows: [
          ['Present Passive', 'am/is/are + V3', 'English is spoken worldwide.'],
          ['Past Passive', 'was/were + V3', 'This app was built for fast learning.'],
          ['Relative Clause', 'who / which / where', 'The tutor who helped me speaks clearly.']
        ],
        vocabulary: [
          { word: 'invent', pos: 'verb', uz: 'ixtiro qilmoq', example: 'The web was invented in 1989.' },
          { word: 'platform', pos: 'noun', uz: 'platforma', example: 'This is a platform which tracks progress.' },
          { word: 'fluent', pos: 'adj', uz: 'ravon', example: 'Someone who practices daily becomes fluent.' }
        ],
        questions: [
          { q: 'English ___ in more than 60 countries.', opts: ['speaks', 'is spoken', 'spoke', 'speaking'], ans: 1, hint: 'Til o‘zi gapirmaydi, balki gapiriladi → Majhul nisbat: is spoken.' },
          { q: 'That is the teacher ___ helped me prepare for telc.', opts: ['which', 'who', 'where', 'what'], ans: 1, hint: 'Shaxs (teacher) haqida qo‘shimcha ma’lumot → who.' },
          { q: 'This book ___ written ten years ago.', opts: ['is', 'was', 'were', 'has'], ans: 1, hint: '«ten years ago» + birlikdagi ega → Past Passive: was written.' },
          { q: 'Tashkent is the city ___ I grew up.', opts: ['which', 'who', 'where', 'whom'], ans: 2, hint: 'O‘rin-joy ma’nosida «where» (= in which) ishlatiladi.' },
          { q: 'The results ___ announced tomorrow morning.', opts: ['will be', 'are been', 'were be', 'will'], ans: 0, hint: 'Kelajakdagi majhul nisbat: will be + V3.' }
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
          { word: 'crucial', pos: 'adj', uz: 'o‘ta muhim / hal qiluvchi', example: 'Daily speaking practice is crucial.' },
          { word: 'nevertheless', pos: 'adv', uz: 'shunga qaramay', example: 'It is hard; nevertheless, I keep going.' },
          { word: 'perspective', pos: 'noun', uz: 'nuqtai nazar', example: 'From my perspective, consistency wins.' }
        ],
        questions: [
          { q: '___ the high cost, many students prefer studying abroad.', opts: ['Although', 'Despite', 'However', 'Because'], ans: 1, hint: 'Ot/iboradan oldin «Despite» keladi («Although»dan keyin to‘liq gap kerak).' },
          { q: 'AI tools are useful; ___, human practice remains essential.', opts: ['despite', 'however', 'although', 'because of'], ans: 1, hint: 'Ikki gapni qarama-qarshi bog‘lashda nuqtali verguldan keyin «however» ishlatiladi.' },
          { q: '___ that learning two languages exercises the brain.', opts: ['It is widely believed', 'Despite believing', 'However believe', 'Unless it is'], ans: 0, hint: 'Akademik IELTS iborasi: «It is widely believed that...».' },
          { q: '___ I enjoy self-study, live speaking builds real confidence.', opts: ['Whereas', 'Despite', 'During', 'Because of'], ans: 0, hint: 'Ikki holatni solishtirishda gap boshida «Whereas / While» ishlatiladi.' },
          { q: 'Remote education reduces commute time, ___ allowing flexible schedules.', opts: ['thereby', 'despite', 'although', 'unless'], ans: 0, hint: '«thereby + V-ing» — «shu orqali» degan akademik bog‘lovchi.' }
        ]
      },
      {
        id: 2,
        title: 'Advanced Phrasal Verbs & Collocations',
        titleUz: 'Frazali fe’llar va IELTS so‘z birikmalari',
        xp: 100,
        color: '#e11d48',
        ruleUz: 'Speaking qismida tabiiy tovush berish uchun «carry out», «come up with», «keep up with», «look forward to + V-ing» kabi frazali fe’llarni ishlating.',
        formula: 'Verb + Particle | look forward to + Noun / V-ing',
        tableHeaders: ['Phrasal Verb', 'Meaning', 'Example'],
        tableRows: [
          ['come up with', 'yangi g‘oya o‘ylab topmoq', 'She came up with a brilliant solution.'],
          ['keep up with', 'ortda qolmay yetib olmoq', 'It is vital to keep up with new trends.'],
          ['look forward to', 'intizorlik bilan kutmoq (+ V-ing)', 'I look forward to meeting you soon.']
        ],
        vocabulary: [
          { word: 'breakthrough', pos: 'noun', uz: 'katta yutuq / kashfiyot', example: 'Voice AI is a huge breakthrough.' },
          { word: 'resilient', pos: 'adj', uz: 'matonatli / chidamli', example: 'Good learners stay resilient.' },
          { word: 'consistency', pos: 'noun', uz: 'izchillik / muntazamlik', example: 'Consistency beats intensity.' }
        ],
        questions: [
          { q: 'I look forward to ___ from you soon.', opts: ['hear', 'hearing', 'heard', 'be hear'], ans: 1, hint: '«look forward to» dan keyin «to» predlog bo‘lgani uchun V-ing (hearing) keladi!' },
          { q: 'Our team needs to ___ a creative marketing idea.', opts: ['come up with', 'give up on', 'look down at', 'turn off'], ans: 0, hint: '«come up with» — g‘oya yoki yechim topmoq.' },
          { q: 'She reads daily to ___ the latest news in technology.', opts: ['put off', 'keep up with', 'run out of', 'turn down'], ans: 1, hint: '«keep up with» — yangiliklardan xabardor bo‘lib bormoq.' },
          { q: 'Never ___ your goals even when grammar feels tough!', opts: ['carry out', 'give up on', 'figure in', 'bring up'], ans: 1, hint: '«give up on» — maqsaddan voz kechmoq (never give up!).' },
          { q: 'Scientists ___ a detailed study on memory retention.', opts: ['carried out', 'looked after', 'took off', 'turned in'], ans: 0, hint: 'Tadqiqot o‘tkazish → «carry out a study».' }
        ]
      },
      {
        id: 3,
        title: 'Mixed Conditionals & Inversion (Band 7.5+)',
        titleUz: 'Murakkab shart gaplar va inversiya',
        xp: 110,
        color: '#be123c',
        ruleUz: 'IELTS yuqori darajada «Had I known...» («If I had known» o‘rniga), «Not only did he...» va aralash shart gaplar (o‘tgan sabab → hozirgi natija) qo‘llanadi.',
        formula: 'If + Past Perfect, would + V1 (now) | Not only + Aux + S + V',
        tableHeaders: ['Structure', 'Function', 'Example'],
        tableRows: [
          ['Mixed Conditional', 'O‘tgan qaror → hozirgi holat', 'If I had practiced earlier, I would be fluent now.'],
          ['Negative Inversion', 'Ta’sirchan urg‘u berish', 'Not only is English useful, but it is also fun.'],
          ['Formal Conditional', 'Rasmiy «if» siz shart', 'Should you need help, feel free to ask.']
        ],
        vocabulary: [
          { word: 'outcome', pos: 'noun', uz: 'natija / yakun', example: 'Early effort improves the outcome.' },
          { word: 'profound', pos: 'adj', uz: 'chuqur / salmoqli', example: 'Reading has a profound impact.' },
          { word: 'indispensable', pos: 'adj', uz: 'ajralmas / o‘rnini bosib bo‘lmas', example: 'English is an indispensable skill.' }
        ],
        questions: [
          { q: 'If I had started German five years ago, I ___ fluent today.', opts: ['would have', 'would be', 'am', 'will be'], ans: 1, hint: 'O‘tgan shart (had started) → hozirgi natija (would be ... today).' },
          { q: 'Not only ___ speak German, but she also teaches IELTS.', opts: ['she does', 'does she', 'she speaks', 'is she'], ans: 1, hint: '«Not only» gap boshiga chiqsa, so‘roq tartibidek inversiya bo‘ladi → does she.' },
          { q: '___ I known about this AI tutor earlier, I would have saved months!', opts: ['If', 'Had', 'Were', 'Did'], ans: 1, hint: '«If I had known» ning «if» siz rasmiy inversiya shakli → Had I known.' },
          { q: 'Rarely ___ such natural conversation practice in an app.', opts: ['we see', 'do we see', 'seen we', 'we do see'], ans: 1, hint: '«Rarely» gap boshida kelsa yordamchi fe’l egadan oldinga o‘tadi → do we see.' },
          { q: '___ you have any questions, our AI coach is ready 24/7.', opts: ['Should', 'Would', 'Unless', 'Had'], ans: 0, hint: '«If you should have...» → rasmiy inversiya «Should you have...».' }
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
