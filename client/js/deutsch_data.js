// ===== DEUTSCH AI LEHRER — TO'LIQ NEMIS TILI BAZASI (A1, A2, B1, B2) =====
// Jami: 85 ta mavzu, har birida interaktiv doska, lug'at, test va AI tushuntirish!

const DEUTSCH_LEVELS = {
  "A1": {
    "title": "A1 — ANFÄNGER (Boshlang'ich)",
    "desc": "Nemis tili poydevori: Oddiy gaplar, artikllar, hozirgi zamon, Dativ/Akkusativ va asosiy lug'at.",
    "icon": "🌱",
    "color": "#00d2ff",
    "badge": "A1 Sertifikatiga tayyorgarlik",
    "topics": [
      {
        "id": 1,
        "globalId": "A1_1",
        "level": "A1",
        "title": "Der einfache Satz",
        "titleUz": "Oddiy gap tuzilishi: Ega, kesim va ikkinchi darajali bo'laklar",
        "icon": "📝",
        "color": "#00d2ff",
        "xp": 50,
        "boardData": {
          "headline": "Der einfache Satz",
          "subtitleUz": "Oddiy gap: Ega (Subjekt), Kesim (Prädikat) va Ikkinchi darajali bo'laklar",
          "tableHeaders": [
            "Gap turi (Satzart)",
            "Ega (Subjekt - Wer/Was?)",
            "Kesim (Prädikat - Was tut?)",
            "Ikkinchi darajali bo'laklar",
            "O'zbekcha tarjimasi"
          ],
          "tableRows": [
            [
              "Yoyiqsiz oddiy gap",
              "Das Kind",
              "schläft",
              "— (Faqat ega va kesim)",
              "Bola uxlamoqda."
            ],
            [
              "Yoyiqsiz oddiy gap",
              "Die Sonne",
              "scheint",
              "— (Faqat ega va kesim)",
              "Quyosh charoqlamoqda."
            ],
            [
              "Yoyiq oddiy gap",
              "Der Schüler",
              "lernt",
              "fleißig (Hol)",
              "O'quvchi tirishqoqlik bilan o'rganmoqda."
            ],
            [
              "Yoyiq oddiy gap",
              "Der Lehrer",
              "erklärt",
              "die Grammatik (To'ldiruvchi)",
              "O'qituvchi grammatikani tushuntirmoqda."
            ],
            [
              "Yoyiq oddiy gap",
              "Wir",
              "lesen",
              "heute ein Buch (Vaqt holi + To'ldiruvchi)",
              "Biz bugun kitob o'qiyapmiz."
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Oddiy gap (Der einfache Satz) nima?",
              "color": "#00d2ff",
              "formula": "Oddiy gap = Ega (Subjekt) + Bitta tuslangan Kesim (Prädikat)",
              "explanation": "Nemis tilida oddiy gap faqat bitta kesimga (fe'l predikativ markaziga) ega bo'lgan va tugal fikr ifodalovchi gapdir. Nemis tilida egani tushirib qoldirish mumkin emas — har qanday oddiy gapda ega (Subjekt) qatnashishi shart!",
              "examples": [
                {
                  "de": "Das Kind schläft.",
                  "uz": "Bola uxlamoqda. (Ega: das Kind, Kesim: schläft)."
                },
                {
                  "de": "Die Sonne scheint.",
                  "uz": "Quyosh charoqlamoqda. (Ega: die Sonne, Kesim: scheint)."
                }
              ]
            },
            {
              "title": "2. Asosiy bo'laklar: Ega va Kesim (Hauptsatzglieder)",
              "color": "#00f59b",
              "formula": "Subjekt (Wer? Was? - Nominativ) + Prädikat (Was tut das Subjekt?)",
              "explanation": "Ega (Subjekt) harakat bajaruvchisi bo'lib, doim Bosh kelishikda (Nominativ) turadi. Kesim (Prädikat) esa eganing shaxs-soniga qarab tuslangan fe'ldir.",
              "examples": [
                {
                  "de": "Der Schüler lernt.",
                  "uz": "O'quvchi o'rganmoqda. (Ega: der Schüler, Kesim: lernt)."
                },
                {
                  "de": "Wir arbeiten.",
                  "uz": "Biz ishlayapmiz. (Ega: wir, Kesim: arbeiten)."
                }
              ]
            },
            {
              "title": "3. Yoyiqsiz va Yoyiq gaplar (Der un-erweiterte und erweiterte Satz)",
              "color": "#fbbf24",
              "formula": "Yoyiqsiz: [Subjekt + Prädikat] | Yoyiq: [Subjekt + Prädikat + Objekt / Adverbiale]",
              "explanation": "Faqat ega va kesimdan iborat gap yoyiqsiz gap (un-erweiterter Satz) deyiladi. Ikkinchi darajali bo'laklar (to'ldiruvchi, hol) bilan kengaytirilgan gap esa yoyiq gap (erweiterter Satz) deyiladi.",
              "examples": [
                {
                  "de": "Der Zug kommt.",
                  "uz": "Poyezd kelyapti. (Yoyiqsiz gap: faqat ega va kesim)."
                },
                {
                  "de": "Der Student liest ein interessantes Buch.",
                  "uz": "Talaba qiziqarli kitob o'qiyapti. (Yoyiq gap: to'ldiruvchi va aniqlovchi mavjud)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Qoida: Nemis tilida oddiy gapda har doim bitta ega (Subjekt) va bitta kesim (Prädikat) bo'lishi shart!",
          "voiceScriptUz": "Oddiy gap nemis tilida bitta kesim atrofida quriladi. Har qanday oddiy gapning o'zagi — ega va kesimdir. Faqat ega va kesimdan iborat gap yoyiqsiz gap deyiladi.",
          "voiceScriptDe": "Der einfache Satz hat ein konjugiertes Verb. Das Subjekt und das Prädikat bilden den Satzkern."
        },
        "vocabulary": [
          {
            "word": "der Satz",
            "article": "der",
            "plural": "die Sätze",
            "uz": "gap",
            "example": "Der Satz ist einfach."
          },
          {
            "word": "das Subjekt",
            "article": "das",
            "plural": "die Subjekte",
            "uz": "ega (bosh kelishikdagi harakat bajaruvchisi)",
            "example": "Das Subjekt steht im Nominativ."
          },
          {
            "word": "das Prädikat",
            "article": "das",
            "plural": "die Prädikate",
            "uz": "kesim (harakatni bildiruvchi tuslangan fe'l)",
            "example": "Das Prädikat ist das Verb."
          },
          {
            "word": "das Objekt",
            "article": "das",
            "plural": "die Objekte",
            "uz": "to'ldiruvchi (harakat yo'nalgan narsa)",
            "example": "Er liest ein Buch (Objekt)."
          },
          {
            "word": "das Verb",
            "article": "das",
            "plural": "die Verben",
            "uz": "fe'l",
            "example": "Jeder Satz braucht ein Verb."
          },
          {
            "word": "die Sonne",
            "article": "die",
            "plural": "die Sonnen",
            "uz": "quyosh",
            "example": "Die Sonne scheint."
          },
          {
            "word": "scheinen",
            "article": "",
            "plural": "schien, geschienen",
            "uz": "nur sochmoq, charoqlamoq",
            "example": "Die Sonne scheint heute hell."
          }
        ],
        "questions": [
          {
            "q": "Oddiy gapda (Der einfache Satz) nechta tuslangan fe'l (kesim) bo'ladi?",
            "opts": [
              "Faqat 1 ta",
              "Kamida 2 ta",
              "3 ta",
              "Fe'l bo'lishi shart emas"
            ],
            "ans": 0,
            "hint": "Oddiy gapning eng asosiy belgisi: unda faqat bitta tuslangan fe'l (Prädikat) bo'ladi."
          },
          {
            "q": "Yoyiqsiz oddiy gap (Der un-erweiterte Satz) faqat qaysi bo'laklardan iborat bo'ladi?",
            "opts": [
              "Ega va Kesim (Subjekt + Prädikat)",
              "Ega va To'ldiruvchi (Subjekt + Objekt)",
              "Kesim va Vaqt holi",
              "Faqat Kesimdan"
            ],
            "ans": 0,
            "hint": "Yoyiqsiz oddiy gap faqat 2 ta bosh bo'lakdan — Ega va Kesimdan iborat."
          },
          {
            "q": "«Die Sonne scheint.» jumlasi qanday oddiy gap hisoblanadi?",
            "opts": [
              "Yoyiqsiz oddiy gap (faqat ega va kesim)",
              "Yoyiq oddiy gap (ikkinchi darajali bo'lakli)",
              "Qo'shma gap",
              "Egasiz gap"
            ],
            "ans": 0,
            "hint": "Bu gapda faqat ega (Die Sonne) va kesim (scheint) bor, boshqa bo'lak yo'q."
          },
          {
            "q": "«Der Lehrer erklärt die Regel.» gapida «die Regel» qaysi gap bo'lagi?",
            "opts": [
              "To'ldiruvchi (Akkusativ-Objekt)",
              "Ega (Subjekt)",
              "Kesim (Prädikat)",
              "Hol (Adverbiale)"
            ],
            "ans": 0,
            "hint": "O'qituvchi nimani tushuntiryapti? 'Die Regel' — harakat yo'nalgan to'ldiruvchi."
          },
          {
            "q": "Nemis tilida oddiy gapda egani (Subjekt) tushirib qoldirish mumkinmi?",
            "opts": [
              "Yo'q, har bir oddiy gapda ega qatnashishi shart",
              "Ha, o'zbek tilidagi kabi xohlagancha",
              "Faqat o'tgan zamonda mumkin",
              "Faqat so'roq gapda mumkin"
            ],
            "ans": 0,
            "hint": "Nemis tilida shaxs ko'rsatkichli ega (Ich, Er, Der Schüler...) doim qatnashishi shart."
          }
        ]
      },
      {
        "id": 2,
        "globalId": "A1_2",
        "level": "A1",
        "title": "Die Wortfolge im einfachen Satz",
        "titleUz": "Oddiy gapda so'z tartibi: To'g'ri va teskari tartib (Fe'l har doim 2-o'rinda!)",
        "icon": "📝",
        "color": "#00f59b",
        "xp": 50,
        "boardData": {
          "headline": "Die Wortfolge im einfachen Satz",
          "subtitleUz": "Oddiy gapda so'z tartibi: To'g'ri va teskari tartib (Fe'l har doim 2-o'rinda!)",
          "tableHeaders": [
            "O'rin (Position)",
            "Gap bo'lagi",
            "Misol (Nemischa)",
            "Tarjimasi"
          ],
          "tableRows": [
            [
              "Position 1",
              "Subjekt (Ega)",
              "Der Lehrer",
              "O'qituvchi"
            ],
            [
              "Position 2",
              "Prädikat (Fe'l / Kesim)",
              "erklärt",
              "tushuntiradi"
            ],
            [
              "Position 3",
              "Dativ Objekt",
              "den Schülern",
              "o'quvchilarga"
            ],
            [
              "Position 4",
              "Akkusativ Objekt",
              "die Grammatik.",
              "grammatikani."
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Nemis tilida fe'lning oltin qoidasi",
              "color": "#00d2ff",
              "formula": "To'g'ri tartib: Subjekt + Verb (2-o'rinda) + Boshqa bo'laklar",
              "explanation": "Nemis tilida darak gapda tuslanuvchi fe'l HAR DOIM ikkinchi o'rinda (Position 2) turishi shart! Boshqa bo'laklar o'rni o'zgarsa ham, fe'l o'z o'rnini saqlaydi.",
              "examples": [
                {
                  "de": "Ich lerne heute Deutsch.",
                  "uz": "Men bugun nemis tilini o'rganyapman."
                },
                {
                  "de": "Heute lerne ich Deutsch.",
                  "uz": "Bugun men nemis tilini o'rganyapman (Teskari tartib: fe'l yana 2-o'rinda!)."
                }
              ]
            },
            {
              "title": "2. So'roq va Inkor gaplarda o'rni",
              "color": "#00f59b",
              "formula": "Ja/Nein Savol: Verb (1-o'rin) + Subjekt + ...?",
              "explanation": "So'roq so'zsiz savollarda fe'l birinchi o'ringa chiqadi: 'Lernst du Deutsch?'",
              "examples": [
                {
                  "de": "Lernst du jeden Tag?",
                  "uz": "Sen har kuni o'qiysanmi?"
                },
                {
                  "de": "Ja, ich lerne jeden Tag.",
                  "uz": "Ha, men har kuni o'qiyman."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Die Wortfolge im einfachen Satz qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Nemis tili sintaksisining eng muhim qoidasi: darak gapda fe'l har doim ikkinchi o'rinda keladi. Agar birinchi o'ringa hol yoki vaqt kelsa, ega fe'ldan keyinga o'tadi.",
          "voiceScriptDe": "Der Lehrer erklärt den Schülern die Grammatik. Heute lerne ich fleißig Deutsch."
        },
        "vocabulary": [
          {
            "word": "der Satz",
            "article": "der",
            "plural": "die Sätze",
            "uz": "gap",
            "example": "Der Satz ist einfach."
          },
          {
            "word": "das Verb",
            "article": "das",
            "plural": "die Verben",
            "uz": "fe'l",
            "example": "Das Verb steht an Position 2."
          },
          {
            "word": "das Subjekt",
            "article": "das",
            "plural": "die Subjekte",
            "uz": "ega",
            "example": "Das Subjekt steht am Anfang."
          },
          {
            "word": "lernen",
            "article": "",
            "plural": "lernte, gelernt",
            "uz": "o'rganmoq",
            "example": "Wir lernen Deutsch."
          },
          {
            "word": "die Regel",
            "article": "die",
            "plural": "die Regeln",
            "uz": "qoida",
            "example": "Die Regel ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "Darak gapda tuslangan fe'l qaysi o'rinda turishi shart?",
            "opts": [
              "1-o'rinda",
              "2-o'rinda",
              "Oxirgi o'rinda",
              "Farqi yo'q"
            ],
            "ans": 1,
            "hint": "Nemis tilida fe'l Position 2 da bo'ladi."
          },
          {
            "q": "'Heute ... ich ein Buch.' nuqtalar o'rniga to'g'ri fe'lni qo'ying:",
            "opts": [
              "lese",
              "lesen",
              "liest",
              "gelesen"
            ],
            "ans": 0,
            "hint": "Ich olmoshiga mos: lese."
          },
          {
            "q": "Qaysi gap to'g'ri tuzilgan?",
            "opts": [
              "Morgen wir fahren nach Berlin.",
              "Morgen fahren wir nach Berlin.",
              "Morgen wir nach Berlin fahren.",
              "Fahren morgen wir nach Berlin."
            ],
            "ans": 1,
            "hint": "Teskari tartibda fe'l 2-o'rinda bo'lishi kerak."
          },
          {
            "q": "Ja/Nein so'roq gaplarda fe'l qayerda turadi?",
            "opts": [
              "1-o'rinda",
              "2-o'rinda",
              "Oxirida",
              "Eganing orqasida"
            ],
            "ans": 0,
            "hint": "Masalan: 'Kommst du heute?'"
          },
          {
            "q": "'Wir lernen Deutsch' gapida ega (Subjekt) qaysi so'z?",
            "opts": [
              "Deutsch",
              "lernen",
              "Wir",
              "gapda ega yo'q"
            ],
            "ans": 2,
            "hint": "Wir = biz (ega)."
          }
        ]
      },
      {
        "id": 3,
        "globalId": "A1_3",
        "level": "A1",
        "title": "Die Fragesätze",
        "titleUz": "So'roq gaplar: Ja/Nein savollar (fe'l 1-o'rinda) va W-Fragen",
        "icon": "❓",
        "color": "#f59e0b",
        "xp": 50,
        "boardData": {
          "headline": "Die Fragesätze",
          "subtitleUz": "So'roq gaplar: Ja/Nein savollar (fe'l 1-o'rinda) va W-Fragen",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Die Fragesätze asoslari",
              "Das Beispiel zu Die Fragesätze",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Die Fragesätze",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Die Fragesätze — Nazariy Asoslar va Qoidalar",
              "color": "#f59e0b",
              "formula": "Struktur: Die Fragesätze ➔ Aniq grammatik tizim",
              "explanation": "So'roq gaplar: Ja/Nein savollar (fe'l 1-o'rinda) va W-Fragen. Nemis tilining A1 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Die Fragesätze.",
                  "uz": "Bu yerda Die Fragesätze bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Die Fragesätze qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Die Fragesätze mavzusini batafsil o'rganamiz. So'roq gaplar: Ja/Nein savollar (fe'l 1-o'rinda) va W-Fragen. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Die Fragesätze. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Die Fragesätze' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida A1 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 4,
        "globalId": "A1_4",
        "level": "A1",
        "title": "Die Aufforderungssätze",
        "titleUz": "Buyruq va undov gaplar: Imperativ intonatsiyasi",
        "icon": "🗣️",
        "color": "#c084fc",
        "xp": 50,
        "boardData": {
          "headline": "Die Aufforderungssätze",
          "subtitleUz": "Buyruq va undov gaplar: Imperativ intonatsiyasi",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Die Aufforderungssätze asoslari",
              "Das Beispiel zu Die Aufforderungssätze",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Die Aufforderungssätze",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Die Aufforderungssätze — Nazariy Asoslar va Qoidalar",
              "color": "#c084fc",
              "formula": "Struktur: Die Aufforderungssätze ➔ Aniq grammatik tizim",
              "explanation": "Buyruq va undov gaplar: Imperativ intonatsiyasi. Nemis tilining A1 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Die Aufforderungssätze.",
                  "uz": "Bu yerda Die Aufforderungssätze bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Die Aufforderungssätze qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Die Aufforderungssätze mavzusini batafsil o'rganamiz. Buyruq va undov gaplar: Imperativ intonatsiyasi. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Die Aufforderungssätze. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Die Aufforderungssätze' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida A1 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 5,
        "globalId": "A1_5",
        "level": "A1",
        "title": "Das Präsens",
        "titleUz": "Hozirgi zamon: Fe'llarning hozirgi zamonda qo'llanishi",
        "icon": "⏱️",
        "color": "#ec4899",
        "xp": 50,
        "boardData": {
          "headline": "Das Präsens",
          "subtitleUz": "Hozirgi zamon: Fe'llarning hozirgi zamonda qo'llanishi",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Das Präsens asoslari",
              "Das Beispiel zu Das Präsens",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Das Präsens",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Das Präsens — Nazariy Asoslar va Qoidalar",
              "color": "#ec4899",
              "formula": "Struktur: Das Präsens ➔ Aniq grammatik tizim",
              "explanation": "Hozirgi zamon: Fe'llarning hozirgi zamonda qo'llanishi. Nemis tilining A1 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Das Präsens.",
                  "uz": "Bu yerda Das Präsens bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Das Präsens qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Das Präsens mavzusini batafsil o'rganamiz. Hozirgi zamon: Fe'llarning hozirgi zamonda qo'llanishi. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Das Präsens. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Das Präsens' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida A1 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 6,
        "globalId": "A1_6",
        "level": "A1",
        "title": "Präsens der schwachen Verben",
        "titleUz": "Kuchsiz fe'llarning tuslanishi (-e, -st, -t, -en, -t, -en)",
        "icon": "⏱️",
        "color": "#38bdf8",
        "xp": 50,
        "boardData": {
          "headline": "Präsens der schwachen Verben",
          "subtitleUz": "Kuchsiz fe'llarning tuslanishi (-e, -st, -t, -en, -t, -en)",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Präsens der schwachen Verben asoslari",
              "Das Beispiel zu Präsens der schwachen Verben",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Präsens der schwachen Verben",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Präsens der schwachen Verben — Nazariy Asoslar va Qoidalar",
              "color": "#38bdf8",
              "formula": "Struktur: Präsens der schwachen Verben ➔ Aniq grammatik tizim",
              "explanation": "Kuchsiz fe'llarning tuslanishi (-e, -st, -t, -en, -t, -en). Nemis tilining A1 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Präsens der schwachen Verben.",
                  "uz": "Bu yerda Präsens der schwachen Verben bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Präsens der schwachen Verben qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Präsens der schwachen Verben mavzusini batafsil o'rganamiz. Kuchsiz fe'llarning tuslanishi (-e, -st, -t, -en, -t, -en). Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Präsens der schwachen Verben. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Präsens der schwachen Verben' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida A1 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 7,
        "globalId": "A1_7",
        "level": "A1",
        "title": "Präsens der starken Verben mit der Vokalveränderung",
        "titleUz": "Kuchli fe'llarda o'zak unlisining o'zgarishi (e->i/ie, a->ä)",
        "icon": "⏱️",
        "color": "#00d2ff",
        "xp": 50,
        "boardData": {
          "headline": "Präsens der starken Verben mit der Vokalveränderung",
          "subtitleUz": "Kuchli fe'llarda o'zak unlisining o'zgarishi (e->i/ie, a->ä)",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Präsens der starken Verben mit der Vokalveränderung asoslari",
              "Das Beispiel zu Präsens der starken Verben mit der Vokalveränderung",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Präsens der starken Verben mit der Vokalveränderung",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Präsens der starken Verben mit der Vokalveränderung — Nazariy Asoslar va Qoidalar",
              "color": "#00d2ff",
              "formula": "Struktur: Präsens der starken Verben mit der Vokalveränderung ➔ Aniq grammatik tizim",
              "explanation": "Kuchli fe'llarda o'zak unlisining o'zgarishi (e->i/ie, a->ä). Nemis tilining A1 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Präsens der starken Verben mit der Vokalveränderung.",
                  "uz": "Bu yerda Präsens der starken Verben mit der Vokalveränderung bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Präsens der starken Verben mit der Vokalveränderung qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Präsens der starken Verben mit der Vokalveränderung mavzusini batafsil o'rganamiz. Kuchli fe'llarda o'zak unlisining o'zgarishi (e->i/ie, a->ä). Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Präsens der starken Verben mit der Vokalveränderung. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Präsens der starken Verben mit der Vokalveränderung' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida A1 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 8,
        "globalId": "A1_8",
        "level": "A1",
        "title": "Die Verben mit trennbaren und untrennbaren Präfixen",
        "titleUz": "Ajraladigan va ajralmaydigan old qo'shimchalar",
        "icon": "✂️",
        "color": "#00f59b",
        "xp": 50,
        "boardData": {
          "headline": "Die Verben mit trennbaren und untrennbaren Präfixen",
          "subtitleUz": "Ajraladigan va ajralmaydigan old qo'shimchalar",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Die Verben mit trennbaren und untrennbaren Präfixen asoslari",
              "Das Beispiel zu Die Verben mit trennbaren und untrennbaren Präfixen",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Die Verben mit trennbaren und untrennbaren Präfixen",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Die Verben mit trennbaren und untrennbaren Präfixen — Nazariy Asoslar va Qoidalar",
              "color": "#00f59b",
              "formula": "Struktur: Die Verben mit trennbaren und untrennbaren Präfixen ➔ Aniq grammatik tizim",
              "explanation": "Ajraladigan va ajralmaydigan old qo'shimchalar. Nemis tilining A1 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Die Verben mit trennbaren und untrennbaren Präfixen.",
                  "uz": "Bu yerda Die Verben mit trennbaren und untrennbaren Präfixen bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Die Verben mit trennbaren und untrennbaren Präfixen qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Die Verben mit trennbaren und untrennbaren Präfixen mavzusini batafsil o'rganamiz. Ajraladigan va ajralmaydigan old qo'shimchalar. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Die Verben mit trennbaren und untrennbaren Präfixen. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Die Verben mit trennbaren und untrennbaren Präfixen' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida A1 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 9,
        "globalId": "A1_9",
        "level": "A1",
        "title": "Der Imperativ",
        "titleUz": "Buyruq mayli: du, ihr, Sie shakllarining yasalishi",
        "icon": "❗",
        "color": "#f59e0b",
        "xp": 50,
        "boardData": {
          "headline": "Der Imperativ",
          "subtitleUz": "Buyruq mayli: du, ihr, Sie shakllarining yasalishi",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Der Imperativ asoslari",
              "Das Beispiel zu Der Imperativ",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Der Imperativ",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Der Imperativ — Nazariy Asoslar va Qoidalar",
              "color": "#f59e0b",
              "formula": "Struktur: Der Imperativ ➔ Aniq grammatik tizim",
              "explanation": "Buyruq mayli: du, ihr, Sie shakllarining yasalishi. Nemis tilining A1 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Der Imperativ.",
                  "uz": "Bu yerda Der Imperativ bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Der Imperativ qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Der Imperativ mavzusini batafsil o'rganamiz. Buyruq mayli: du, ihr, Sie shakllarining yasalishi. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Der Imperativ. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Der Imperativ' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida A1 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 10,
        "globalId": "A1_10",
        "level": "A1",
        "title": "Der Artikel",
        "titleUz": "Artikl tushunchasi: Rodlar (der, die, das) va ularning vazifasi",
        "icon": "🏷️",
        "color": "#c084fc",
        "xp": 50,
        "boardData": {
          "headline": "Der Artikel",
          "subtitleUz": "Artikl tushunchasi: Rodlar (der, die, das) va ularning vazifasi",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Der Artikel asoslari",
              "Das Beispiel zu Der Artikel",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Der Artikel",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Der Artikel — Nazariy Asoslar va Qoidalar",
              "color": "#c084fc",
              "formula": "Struktur: Der Artikel ➔ Aniq grammatik tizim",
              "explanation": "Artikl tushunchasi: Rodlar (der, die, das) va ularning vazifasi. Nemis tilining A1 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Der Artikel.",
                  "uz": "Bu yerda Der Artikel bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Der Artikel qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Der Artikel mavzusini batafsil o'rganamiz. Artikl tushunchasi: Rodlar (der, die, das) va ularning vazifasi. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Der Artikel. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Der Artikel' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida A1 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 11,
        "globalId": "A1_11",
        "level": "A1",
        "title": "Der Gebrauch des unbestimmten Artikels",
        "titleUz": "Noaniq artikl: ein, eine, ein qachon va qanday qo'llaniladi",
        "icon": "🏷️",
        "color": "#ec4899",
        "xp": 50,
        "boardData": {
          "headline": "Der Gebrauch des unbestimmten Artikels",
          "subtitleUz": "Noaniq artikl: ein, eine, ein qachon va qanday qo'llaniladi",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Der Gebrauch des unbestimmten Artikels asoslari",
              "Das Beispiel zu Der Gebrauch des unbestimmten Artikels",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Der Gebrauch des unbestimmten Artikels",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Der Gebrauch des unbestimmten Artikels — Nazariy Asoslar va Qoidalar",
              "color": "#ec4899",
              "formula": "Struktur: Der Gebrauch des unbestimmten Artikels ➔ Aniq grammatik tizim",
              "explanation": "Noaniq artikl: ein, eine, ein qachon va qanday qo'llaniladi. Nemis tilining A1 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Der Gebrauch des unbestimmten Artikels.",
                  "uz": "Bu yerda Der Gebrauch des unbestimmten Artikels bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Der Gebrauch des unbestimmten Artikels qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Der Gebrauch des unbestimmten Artikels mavzusini batafsil o'rganamiz. Noaniq artikl: ein, eine, ein qachon va qanday qo'llaniladi. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Der Gebrauch des unbestimmten Artikels. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Der Gebrauch des unbestimmten Artikels' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida A1 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 12,
        "globalId": "A1_12",
        "level": "A1",
        "title": "Der Gebrauch des bestimmten Artikels",
        "titleUz": "Aniq artikl: der, die, das qo'llanish qoidalari",
        "icon": "🏷️",
        "color": "#38bdf8",
        "xp": 50,
        "boardData": {
          "headline": "Der Gebrauch des bestimmten Artikels",
          "subtitleUz": "Aniq artikl: der, die, das qo'llanish qoidalari",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Der Gebrauch des bestimmten Artikels asoslari",
              "Das Beispiel zu Der Gebrauch des bestimmten Artikels",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Der Gebrauch des bestimmten Artikels",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Der Gebrauch des bestimmten Artikels — Nazariy Asoslar va Qoidalar",
              "color": "#38bdf8",
              "formula": "Struktur: Der Gebrauch des bestimmten Artikels ➔ Aniq grammatik tizim",
              "explanation": "Aniq artikl: der, die, das qo'llanish qoidalari. Nemis tilining A1 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Der Gebrauch des bestimmten Artikels.",
                  "uz": "Bu yerda Der Gebrauch des bestimmten Artikels bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Der Gebrauch des bestimmten Artikels qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Der Gebrauch des bestimmten Artikels mavzusini batafsil o'rganamiz. Aniq artikl: der, die, das qo'llanish qoidalari. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Der Gebrauch des bestimmten Artikels. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Der Gebrauch des bestimmten Artikels' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida A1 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 13,
        "globalId": "A1_13",
        "level": "A1",
        "title": "Der Gebrauch der Verben 'haben' und 'sein' im Präsens",
        "titleUz": "Haben va sein fe'llarining hozirgi zamonda tuslanishi",
        "icon": "⏱️",
        "color": "#00d2ff",
        "xp": 50,
        "boardData": {
          "headline": "Der Gebrauch der Verben 'haben' und 'sein' im Präsens",
          "subtitleUz": "Haben va sein fe'llarining hozirgi zamonda tuslanishi",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Der Gebrauch der Verben 'haben' und 'sein' im Präsens asoslari",
              "Das Beispiel zu Der Gebrauch der Verben 'haben' und 'sein' im Präsens",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Der Gebrauch der Verben 'haben' und 'sein' im Präsens",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Der Gebrauch der Verben 'haben' und 'sein' im Präsens — Nazariy Asoslar va Qoidalar",
              "color": "#00d2ff",
              "formula": "Struktur: Der Gebrauch der Verben 'haben' und 'sein' im Präsens ➔ Aniq grammatik tizim",
              "explanation": "Haben va sein fe'llarining hozirgi zamonda tuslanishi. Nemis tilining A1 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Der Gebrauch der Verben 'haben' und 'sein' im Präsens.",
                  "uz": "Bu yerda Der Gebrauch der Verben 'haben' und 'sein' im Präsens bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Der Gebrauch der Verben 'haben' und 'sein' im Präsens qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Der Gebrauch der Verben 'haben' und 'sein' im Präsens mavzusini batafsil o'rganamiz. Haben va sein fe'llarining hozirgi zamonda tuslanishi. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Der Gebrauch der Verben 'haben' und 'sein' im Präsens. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Der Gebrauch der Verben 'haben' und 'sein' im Präsens' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida A1 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 14,
        "globalId": "A1_14",
        "level": "A1",
        "title": "Der Gebrauch der verneinenden Wörter 'nicht' und 'kein'",
        "titleUz": "Inkor so'zlar: nicht va kein farqi va ishlatilishi",
        "icon": "🚫",
        "color": "#00f59b",
        "xp": 50,
        "boardData": {
          "headline": "Der Gebrauch der verneinenden Wörter 'nicht' und 'kein'",
          "subtitleUz": "Inkor so'zlar: nicht va kein farqi va ishlatilishi",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Der Gebrauch der verneinenden Wörter 'nicht' und 'kein' asoslari",
              "Das Beispiel zu Der Gebrauch der verneinenden Wörter 'nicht' und 'kein'",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Der Gebrauch der verneinenden Wörter 'nicht' und 'kein'",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Der Gebrauch der verneinenden Wörter 'nicht' und 'kein' — Nazariy Asoslar va Qoidalar",
              "color": "#00f59b",
              "formula": "Struktur: Der Gebrauch der verneinenden Wörter 'nicht' und 'kein' ➔ Aniq grammatik tizim",
              "explanation": "Inkor so'zlar: nicht va kein farqi va ishlatilishi. Nemis tilining A1 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Der Gebrauch der verneinenden Wörter 'nicht' und 'kein'.",
                  "uz": "Bu yerda Der Gebrauch der verneinenden Wörter 'nicht' und 'kein' bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Der Gebrauch der verneinenden Wörter 'nicht' und 'kein' qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Der Gebrauch der verneinenden Wörter 'nicht' und 'kein' mavzusini batafsil o'rganamiz. Inkor so'zlar: nicht va kein farqi va ishlatilishi. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Der Gebrauch der verneinenden Wörter 'nicht' und 'kein'. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Der Gebrauch der verneinenden Wörter 'nicht' und 'kein'' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida A1 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 15,
        "globalId": "A1_15",
        "level": "A1",
        "title": "Das Pronomen",
        "titleUz": "Olmoshlar haqida umumiy tushuncha",
        "icon": "👤",
        "color": "#f59e0b",
        "xp": 50,
        "boardData": {
          "headline": "Das Pronomen",
          "subtitleUz": "Olmoshlar haqida umumiy tushuncha",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Das Pronomen asoslari",
              "Das Beispiel zu Das Pronomen",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Das Pronomen",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Das Pronomen — Nazariy Asoslar va Qoidalar",
              "color": "#f59e0b",
              "formula": "Struktur: Das Pronomen ➔ Aniq grammatik tizim",
              "explanation": "Olmoshlar haqida umumiy tushuncha. Nemis tilining A1 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Das Pronomen.",
                  "uz": "Bu yerda Das Pronomen bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Das Pronomen qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Das Pronomen mavzusini batafsil o'rganamiz. Olmoshlar haqida umumiy tushuncha. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Das Pronomen. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Das Pronomen' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida A1 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 16,
        "globalId": "A1_16",
        "level": "A1",
        "title": "Die Demonstrativpronomen",
        "titleUz": "Ko'rsatish olmoshlari: dieser, diese, dieses",
        "icon": "👤",
        "color": "#c084fc",
        "xp": 50,
        "boardData": {
          "headline": "Die Demonstrativpronomen",
          "subtitleUz": "Ko'rsatish olmoshlari: dieser, diese, dieses",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Die Demonstrativpronomen asoslari",
              "Das Beispiel zu Die Demonstrativpronomen",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Die Demonstrativpronomen",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Die Demonstrativpronomen — Nazariy Asoslar va Qoidalar",
              "color": "#c084fc",
              "formula": "Struktur: Die Demonstrativpronomen ➔ Aniq grammatik tizim",
              "explanation": "Ko'rsatish olmoshlari: dieser, diese, dieses. Nemis tilining A1 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Die Demonstrativpronomen.",
                  "uz": "Bu yerda Die Demonstrativpronomen bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Die Demonstrativpronomen qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Die Demonstrativpronomen mavzusini batafsil o'rganamiz. Ko'rsatish olmoshlari: dieser, diese, dieses. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Die Demonstrativpronomen. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Die Demonstrativpronomen' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida A1 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 17,
        "globalId": "A1_17",
        "level": "A1",
        "title": "Die Possessivpronomen",
        "titleUz": "Egalik olmoshlari: mein, dein, sein, ihr, unser, euer, ihr/Ihr",
        "icon": "👤",
        "color": "#ec4899",
        "xp": 50,
        "boardData": {
          "headline": "Die Possessivpronomen",
          "subtitleUz": "Egalik olmoshlari: mein, dein, sein, ihr, unser, euer, ihr/Ihr",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Die Possessivpronomen asoslari",
              "Das Beispiel zu Die Possessivpronomen",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Die Possessivpronomen",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Die Possessivpronomen — Nazariy Asoslar va Qoidalar",
              "color": "#ec4899",
              "formula": "Struktur: Die Possessivpronomen ➔ Aniq grammatik tizim",
              "explanation": "Egalik olmoshlari: mein, dein, sein, ihr, unser, euer, ihr/Ihr. Nemis tilining A1 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Die Possessivpronomen.",
                  "uz": "Bu yerda Die Possessivpronomen bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Die Possessivpronomen qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Die Possessivpronomen mavzusini batafsil o'rganamiz. Egalik olmoshlari: mein, dein, sein, ihr, unser, euer, ihr/Ihr. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Die Possessivpronomen. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Die Possessivpronomen' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida A1 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 18,
        "globalId": "A1_18",
        "level": "A1",
        "title": "Die Personalpronomen",
        "titleUz": "Kishilik olmoshlari: ich, du, er, sie, es, wir, ihr, sie/Sie",
        "icon": "👤",
        "color": "#38bdf8",
        "xp": 50,
        "boardData": {
          "headline": "Die Personalpronomen",
          "subtitleUz": "Kishilik olmoshlari: ich, du, er, sie, es, wir, ihr, sie/Sie",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Die Personalpronomen asoslari",
              "Das Beispiel zu Die Personalpronomen",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Die Personalpronomen",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Die Personalpronomen — Nazariy Asoslar va Qoidalar",
              "color": "#38bdf8",
              "formula": "Struktur: Die Personalpronomen ➔ Aniq grammatik tizim",
              "explanation": "Kishilik olmoshlari: ich, du, er, sie, es, wir, ihr, sie/Sie. Nemis tilining A1 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Die Personalpronomen.",
                  "uz": "Bu yerda Die Personalpronomen bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Die Personalpronomen qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Die Personalpronomen mavzusini batafsil o'rganamiz. Kishilik olmoshlari: ich, du, er, sie, es, wir, ihr, sie/Sie. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Die Personalpronomen. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Die Personalpronomen' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida A1 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 19,
        "globalId": "A1_19",
        "level": "A1",
        "title": "Pluralbildung der Substantive",
        "titleUz": "Otlar ko'pligining yasalishi: Umumiy qoidalar",
        "icon": "👥",
        "color": "#00d2ff",
        "xp": 50,
        "boardData": {
          "headline": "Pluralbildung der Substantive",
          "subtitleUz": "Otlar ko'pligining yasalishi: Umumiy qoidalar",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Pluralbildung der Substantive asoslari",
              "Das Beispiel zu Pluralbildung der Substantive",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Pluralbildung der Substantive",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Pluralbildung der Substantive — Nazariy Asoslar va Qoidalar",
              "color": "#00d2ff",
              "formula": "Struktur: Pluralbildung der Substantive ➔ Aniq grammatik tizim",
              "explanation": "Otlar ko'pligining yasalishi: Umumiy qoidalar. Nemis tilining A1 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Pluralbildung der Substantive.",
                  "uz": "Bu yerda Pluralbildung der Substantive bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Pluralbildung der Substantive qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Pluralbildung der Substantive mavzusini batafsil o'rganamiz. Otlar ko'pligining yasalishi: Umumiy qoidalar. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Pluralbildung der Substantive. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Pluralbildung der Substantive' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida A1 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 20,
        "globalId": "A1_20",
        "level": "A1",
        "title": "Der 1. Typ der Pluralbildung",
        "titleUz": "1-tur ko'plik: -e va umlyautli -e qo'shimchasi",
        "icon": "👥",
        "color": "#00f59b",
        "xp": 50,
        "boardData": {
          "headline": "Der 1. Typ der Pluralbildung",
          "subtitleUz": "1-tur ko'plik: -e va umlyautli -e qo'shimchasi",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Der 1. Typ der Pluralbildung asoslari",
              "Das Beispiel zu Der 1. Typ der Pluralbildung",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Der 1. Typ der Pluralbildung",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Der 1. Typ der Pluralbildung — Nazariy Asoslar va Qoidalar",
              "color": "#00f59b",
              "formula": "Struktur: Der 1. Typ der Pluralbildung ➔ Aniq grammatik tizim",
              "explanation": "1-tur ko'plik: -e va umlyautli -e qo'shimchasi. Nemis tilining A1 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Der 1. Typ der Pluralbildung.",
                  "uz": "Bu yerda Der 1. Typ der Pluralbildung bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Der 1. Typ der Pluralbildung qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Der 1. Typ der Pluralbildung mavzusini batafsil o'rganamiz. 1-tur ko'plik: -e va umlyautli -e qo'shimchasi. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Der 1. Typ der Pluralbildung. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Der 1. Typ der Pluralbildung' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida A1 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 21,
        "globalId": "A1_21",
        "level": "A1",
        "title": "Der 2. Typ der Pluralbildung",
        "titleUz": "2-tur ko'plik: -(e)n qo'shimchasi",
        "icon": "👥",
        "color": "#f59e0b",
        "xp": 50,
        "boardData": {
          "headline": "Der 2. Typ der Pluralbildung",
          "subtitleUz": "2-tur ko'plik: -(e)n qo'shimchasi",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Der 2. Typ der Pluralbildung asoslari",
              "Das Beispiel zu Der 2. Typ der Pluralbildung",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Der 2. Typ der Pluralbildung",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Der 2. Typ der Pluralbildung — Nazariy Asoslar va Qoidalar",
              "color": "#f59e0b",
              "formula": "Struktur: Der 2. Typ der Pluralbildung ➔ Aniq grammatik tizim",
              "explanation": "2-tur ko'plik: -(e)n qo'shimchasi. Nemis tilining A1 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Der 2. Typ der Pluralbildung.",
                  "uz": "Bu yerda Der 2. Typ der Pluralbildung bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Der 2. Typ der Pluralbildung qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Der 2. Typ der Pluralbildung mavzusini batafsil o'rganamiz. 2-tur ko'plik: -(e)n qo'shimchasi. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Der 2. Typ der Pluralbildung. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Der 2. Typ der Pluralbildung' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida A1 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 22,
        "globalId": "A1_22",
        "level": "A1",
        "title": "Der 3. Typ der Pluralbildung",
        "titleUz": "3-tur ko'plik: -er va umlyautli -er qo'shimchasi",
        "icon": "👥",
        "color": "#c084fc",
        "xp": 50,
        "boardData": {
          "headline": "Der 3. Typ der Pluralbildung",
          "subtitleUz": "3-tur ko'plik: -er va umlyautli -er qo'shimchasi",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Der 3. Typ der Pluralbildung asoslari",
              "Das Beispiel zu Der 3. Typ der Pluralbildung",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Der 3. Typ der Pluralbildung",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Der 3. Typ der Pluralbildung — Nazariy Asoslar va Qoidalar",
              "color": "#c084fc",
              "formula": "Struktur: Der 3. Typ der Pluralbildung ➔ Aniq grammatik tizim",
              "explanation": "3-tur ko'plik: -er va umlyautli -er qo'shimchasi. Nemis tilining A1 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Der 3. Typ der Pluralbildung.",
                  "uz": "Bu yerda Der 3. Typ der Pluralbildung bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Der 3. Typ der Pluralbildung qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Der 3. Typ der Pluralbildung mavzusini batafsil o'rganamiz. 3-tur ko'plik: -er va umlyautli -er qo'shimchasi. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Der 3. Typ der Pluralbildung. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Der 3. Typ der Pluralbildung' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida A1 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 23,
        "globalId": "A1_23",
        "level": "A1",
        "title": "Der 4. Typ der Pluralbildung",
        "titleUz": "4-tur ko'plik: qo'shimchasiz, faqat umlyaut yoki -s",
        "icon": "👥",
        "color": "#ec4899",
        "xp": 50,
        "boardData": {
          "headline": "Der 4. Typ der Pluralbildung",
          "subtitleUz": "4-tur ko'plik: qo'shimchasiz, faqat umlyaut yoki -s",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Der 4. Typ der Pluralbildung asoslari",
              "Das Beispiel zu Der 4. Typ der Pluralbildung",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Der 4. Typ der Pluralbildung",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Der 4. Typ der Pluralbildung — Nazariy Asoslar va Qoidalar",
              "color": "#ec4899",
              "formula": "Struktur: Der 4. Typ der Pluralbildung ➔ Aniq grammatik tizim",
              "explanation": "4-tur ko'plik: qo'shimchasiz, faqat umlyaut yoki -s. Nemis tilining A1 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Der 4. Typ der Pluralbildung.",
                  "uz": "Bu yerda Der 4. Typ der Pluralbildung bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Der 4. Typ der Pluralbildung qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Der 4. Typ der Pluralbildung mavzusini batafsil o'rganamiz. 4-tur ko'plik: qo'shimchasiz, faqat umlyaut yoki -s. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Der 4. Typ der Pluralbildung. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Der 4. Typ der Pluralbildung' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida A1 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 24,
        "globalId": "A1_24",
        "level": "A1",
        "title": "Die Modalverben",
        "titleUz": "Modal fe'llar: können, müssen, dürfen, wollen, sollen, möchten",
        "icon": "🎛️",
        "color": "#38bdf8",
        "xp": 50,
        "boardData": {
          "headline": "Die Modalverben",
          "subtitleUz": "Modal fe'llar: können, müssen, dürfen, wollen, sollen, möchten",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Die Modalverben asoslari",
              "Das Beispiel zu Die Modalverben",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Die Modalverben",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Die Modalverben — Nazariy Asoslar va Qoidalar",
              "color": "#38bdf8",
              "formula": "Struktur: Die Modalverben ➔ Aniq grammatik tizim",
              "explanation": "Modal fe'llar: können, müssen, dürfen, wollen, sollen, möchten. Nemis tilining A1 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Die Modalverben.",
                  "uz": "Bu yerda Die Modalverben bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Die Modalverben qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Die Modalverben mavzusini batafsil o'rganamiz. Modal fe'llar: können, müssen, dürfen, wollen, sollen, möchten. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Die Modalverben. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Die Modalverben' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida A1 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 25,
        "globalId": "A1_25",
        "level": "A1",
        "title": "Das Numerale. Die Grundzahlwörter",
        "titleUz": "Sanoq sonlar: 0 dan 1000 gacha, yasalishi va talaffuzi",
        "icon": "🔢",
        "color": "#00d2ff",
        "xp": 50,
        "boardData": {
          "headline": "Das Numerale. Die Grundzahlwörter",
          "subtitleUz": "Sanoq sonlar: 0 dan 1000 gacha, yasalishi va talaffuzi",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Das Numerale. Die Grundzahlwörter asoslari",
              "Das Beispiel zu Das Numerale. Die Grundzahlwörter",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Das Numerale. Die Grundzahlwörter",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Das Numerale. Die Grundzahlwörter — Nazariy Asoslar va Qoidalar",
              "color": "#00d2ff",
              "formula": "Struktur: Das Numerale. Die Grundzahlwörter ➔ Aniq grammatik tizim",
              "explanation": "Sanoq sonlar: 0 dan 1000 gacha, yasalishi va talaffuzi. Nemis tilining A1 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Das Numerale. Die Grundzahlwörter.",
                  "uz": "Bu yerda Das Numerale. Die Grundzahlwörter bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Das Numerale. Die Grundzahlwörter qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Das Numerale. Die Grundzahlwörter mavzusini batafsil o'rganamiz. Sanoq sonlar: 0 dan 1000 gacha, yasalishi va talaffuzi. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Das Numerale. Die Grundzahlwörter. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Das Numerale. Die Grundzahlwörter' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida A1 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 26,
        "globalId": "A1_26",
        "level": "A1",
        "title": "Die Ordnungszahlwörter",
        "titleUz": "Tartib sonlar: -te va -ste qo'shimchalari, sanalarni aytish",
        "icon": "🥇",
        "color": "#00f59b",
        "xp": 50,
        "boardData": {
          "headline": "Die Ordnungszahlwörter",
          "subtitleUz": "Tartib sonlar: -te va -ste qo'shimchalari, sanalarni aytish",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Die Ordnungszahlwörter asoslari",
              "Das Beispiel zu Die Ordnungszahlwörter",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Die Ordnungszahlwörter",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Die Ordnungszahlwörter — Nazariy Asoslar va Qoidalar",
              "color": "#00f59b",
              "formula": "Struktur: Die Ordnungszahlwörter ➔ Aniq grammatik tizim",
              "explanation": "Tartib sonlar: -te va -ste qo'shimchalari, sanalarni aytish. Nemis tilining A1 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Die Ordnungszahlwörter.",
                  "uz": "Bu yerda Die Ordnungszahlwörter bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Die Ordnungszahlwörter qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Die Ordnungszahlwörter mavzusini batafsil o'rganamiz. Tartib sonlar: -te va -ste qo'shimchalari, sanalarni aytish. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Die Ordnungszahlwörter. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Die Ordnungszahlwörter' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida A1 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 27,
        "globalId": "A1_27",
        "level": "A1",
        "title": "Die Präpositionen. Die Präpositionen mit dem Dativ",
        "titleUz": "Dativ talab qiluvchi predloglar: aus, bei, mit, nach, seit, von, zu",
        "icon": "📍",
        "color": "#f59e0b",
        "xp": 50,
        "boardData": {
          "headline": "Die Präpositionen. Die Präpositionen mit dem Dativ",
          "subtitleUz": "Dativ talab qiluvchi predloglar: aus, bei, mit, nach, seit, von, zu",
          "tableHeaders": [
            "Kelishik (Kasus)",
            "der (Erkak)",
            "das (O'rta)",
            "die (Ayol)",
            "die (Ko'plik)"
          ],
          "tableRows": [
            [
              "Nominativ (Bosh)",
              "der Vater",
              "das Kind",
              "die Mutter",
              "die Kinder"
            ],
            [
              "Dativ (Jo'nalish)",
              "dem Vater",
              "dem Kind",
              "der Mutter",
              "den Kindern (+n)"
            ],
            [
              "Misol jumlasi",
              "Ich helfe dem Vater",
              "Ich gebe dem Kind",
              "Ich schenke der Mutter",
              "Ich danke den Kindern"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Dativ kelishigida artikllarning o'zgarishi",
              "color": "#00d2ff",
              "formula": "der -> dem | das -> dem | die -> der | die (Pl.) -> den (+n)",
              "explanation": "Dativ kimga? (Wem?) va qayerda? (Wo?) so'roqlariga javob beradi. Erkak va o'rta jins artikli 'dem' ga aylanadi, ayol jinsi esa 'der' ga aylanadi!",
              "examples": [
                {
                  "de": "Ich helfe dem Vater.",
                  "uz": "Men otamga yordam beraman (der Vater -> dem Vater)."
                },
                {
                  "de": "Er schenkt der Mutter Blumen.",
                  "uz": "U onasiga gullar sovg'a qiladi (die Mutter -> der Mutter)."
                },
                {
                  "de": "Wir geben dem Kind ein Spielzeug.",
                  "uz": "Biz bolaga o'yinchoq beramiz (das Kind -> dem Kind)."
                }
              ]
            },
            {
              "title": "2. Dativ talab qiluvchi doimiy predloglar",
              "color": "#00f59b",
              "formula": "aus, bei, mit, nach, seit, von, zu + DATIV",
              "explanation": "Bu 7 ta predlogdan keyin kelgan har qanday ot yoki olmosh istisnosiz Dativ kelishigida qo'yiladi!",
              "examples": [
                {
                  "de": "Ich fahre mit dem Bus.",
                  "uz": "Men avtobus bilan (avtobusda) ketaman."
                },
                {
                  "de": "Sie wohnt bei der Tante.",
                  "uz": "U xolasinikida yashaydi."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Die Präpositionen. Die Präpositionen mit dem Dativ qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Diqqat qiling: Dativ kelishigida der va das ikkalasi ham 'dem' ga aylanadi. Ayol jinsidagi die esa 'der' ga aylanadi. Ko'plikda esa den bo'lib, otga n harfi qo'shiladi.",
          "voiceScriptDe": "Ich gebe dem Kind ein Buch. Ich schenke der Mutter wunderschöne Blumen. Wir fahren mit dem Zug."
        },
        "vocabulary": [
          {
            "word": "helfen",
            "article": "",
            "plural": "hilft, half, geholfen",
            "uz": "yordam bermoq (+Dat)",
            "example": "Ich helfe dem Freund."
          },
          {
            "word": "danken",
            "article": "",
            "plural": "dankte, gedankt",
            "uz": "minnatdorchilik bildirmoq (+Dat)",
            "example": "Wir danken Ihnen."
          },
          {
            "word": "schenken",
            "article": "",
            "plural": "schenkte, geschenkt",
            "uz": "sovg'a qilmoq",
            "example": "Er schenkt der Frau Blumen."
          },
          {
            "word": "der Vater",
            "article": "der",
            "plural": "die Väter",
            "uz": "ota",
            "example": "Ich folge dem Vater."
          },
          {
            "word": "die Mutter",
            "article": "die",
            "plural": "die Mütter",
            "uz": "ona",
            "example": "Blumen für die Mutter."
          }
        ],
        "questions": [
          {
            "q": "Dativda 'der Mann' qanday shaklga o'tadi?",
            "opts": [
              "den Mann",
              "dem Mann",
              "des Mannes",
              "die Mann"
            ],
            "ans": 1,
            "hint": "der -> dem."
          },
          {
            "q": "'Ich helfe ... Mutter.' nuqtalar o'rniga to'g'ri artiklni qo'ying:",
            "opts": [
              "die",
              "der",
              "dem",
              "den"
            ],
            "ans": 1,
            "hint": "die Mutter Dativda 'der Mutter' bo'ladi."
          },
          {
            "q": "Qaysi predlog har doim Dativ talab qiladi?",
            "opts": [
              "für",
              "ohne",
              "mit",
              "durch"
            ],
            "ans": 2,
            "hint": "mit + Dativ."
          },
          {
            "q": "Dativda 'das Kind' qaysi artiklni oladi?",
            "opts": [
              "das",
              "dem",
              "des",
              "den"
            ],
            "ans": 1,
            "hint": "das -> dem."
          },
          {
            "q": "Ko'plikdagi otlar Dativda qaysi qo'shimchani oladi?",
            "opts": [
              "-s",
              "-e",
              "-n",
              "qo'shimcha olmaydi"
            ],
            "ans": 2,
            "hint": "den Kindern, den Freunden."
          }
        ]
      },
      {
        "id": 28,
        "globalId": "A1_28",
        "level": "A1",
        "title": "Die Präpositionen mit dem Akkusativ",
        "titleUz": "Akkusativ talab qiluvchi predloglar: durch, für, gegen, ohne, um",
        "icon": "📍",
        "color": "#c084fc",
        "xp": 50,
        "boardData": {
          "headline": "Die Präpositionen mit dem Akkusativ",
          "subtitleUz": "Akkusativ talab qiluvchi predloglar: durch, für, gegen, ohne, um",
          "tableHeaders": [
            "Kelishik (Kasus)",
            "der (Erkak)",
            "das (O'rta)",
            "die (Ayol)",
            "die (Ko'plik)"
          ],
          "tableRows": [
            [
              "Nominativ (Bosh)",
              "der Tisch",
              "das Auto",
              "die Tasche",
              "die Bücher"
            ],
            [
              "Akkusativ (Tushum)",
              "den Tisch",
              "das Auto",
              "die Tasche",
              "die Bücher"
            ],
            [
              "Noaniq artikl",
              "einen Tisch",
              "ein Auto",
              "eine Tasche",
              "keine Bücher"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Akkusativ kelishigi qoidasi",
              "color": "#00d2ff",
              "formula": "Faqat erkak jinsi o'zgaradi: der -> den | ein -> einen | kein -> keinen",
              "explanation": "Akkusativ kimni? (Wen?) va nimani? (Was?) so'roqlariga javob beradi. Eng ajoyib siri: Akkusativda faqat va faqat erkak jinsi (Maskulin) o'zgaradi, qolgan barcha jinslar Nominativ bilan bir xil qoladi!",
              "examples": [
                {
                  "de": "Ich habe einen Hund.",
                  "uz": "Mening itim bor (der Hund -> einen Hund)."
                },
                {
                  "de": "Er liest das Buch.",
                  "uz": "U kitobni o'qiyapti (das Buch o'zgarmaydi)."
                },
                {
                  "de": "Wir sehen die Stadt.",
                  "uz": "Biz shaharni ko'ryapmiz (die Stadt o'zgarmaydi)."
                }
              ]
            },
            {
              "title": "2. Akkusativ talab qiluvchi predloglar (DOGFU)",
              "color": "#00f59b",
              "formula": "durch, für, gegen, ohne, um + AKKUSATIV",
              "explanation": "Bu 5 ta predlog har doim tushum kelishigini (Akkusativ) talab qiladi.",
              "examples": [
                {
                  "de": "Das Geschenk ist für den Vater.",
                  "uz": "Sovg'a ota uchun."
                },
                {
                  "de": "Ich kann ohne dich nicht leben.",
                  "uz": "Men sensiz yashay olmayman."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Die Präpositionen mit dem Akkusativ qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Akkusativ kelishigini eslab qolish juda oson: faqat erkak jinsidagi 'der' 'den' ga, 'ein' esa 'einen' ga aylanadi. O'rta jins, ayol jinsi va ko'plik esa umuman o'zgarmaydi.",
          "voiceScriptDe": "Ich habe einen schnellen Wagen. Sie kauft einen neuen Tisch. Ohne meinen Freund gehe ich nicht."
        },
        "vocabulary": [
          {
            "word": "sehen",
            "article": "",
            "plural": "sieht, sah, gesehen",
            "uz": "ko'rmoq (+Akk)",
            "example": "Ich sehe den Lehrer."
          },
          {
            "word": "haben",
            "article": "",
            "plural": "hat, hatte, gehabt",
            "uz": "ega bo'lmoq (+Akk)",
            "example": "Er hat einen Hund."
          },
          {
            "word": "kaufen",
            "article": "",
            "plural": "kaufte, gekauft",
            "uz": "sotib olmoq (+Akk)",
            "example": "Wir kaufen das Haus."
          },
          {
            "word": "der Apfel",
            "article": "der",
            "plural": "die Äpfel",
            "uz": "olma",
            "example": "Ich esse einen Apfel."
          },
          {
            "word": "ohne",
            "article": "",
            "plural": "",
            "uz": "...siz (+Akk)",
            "example": "Ohne dich kann ich nicht."
          }
        ],
        "questions": [
          {
            "q": "Akkusativda 'der Computer' qanday bo'ladi?",
            "opts": [
              "der Computer",
              "den Computer",
              "dem Computer",
              "des Computers"
            ],
            "ans": 1,
            "hint": "der -> den."
          },
          {
            "q": "'Ich habe ... Schwester.' nuqtalar o'rniga qo'ying:",
            "opts": [
              "ein",
              "einen",
              "eine",
              "einem"
            ],
            "ans": 2,
            "hint": "die Schwester -> eine Schwester."
          },
          {
            "q": "Qaysi predlog har doim Akkusativ talab qiladi?",
            "opts": [
              "mit",
              "bei",
              "für",
              "aus"
            ],
            "ans": 2,
            "hint": "für + Akkusativ."
          },
          {
            "q": "Akkusativda 'das Buch' qanday o'zgaradi?",
            "opts": [
              "den Buch",
              "dem Buch",
              "das Buch (o'zgarmaydi)",
              "des Buches"
            ],
            "ans": 2,
            "hint": "O'rta jins Akkusativda o'zgarmaydi."
          },
          {
            "q": "'Er trinkt ... Tee (der Tee).' to'g'ri artiklni toping:",
            "opts": [
              "der",
              "den",
              "dem",
              "das"
            ],
            "ans": 1,
            "hint": "der Tee Akkusativda 'den Tee' bo'ladi."
          }
        ]
      },
      {
        "id": 29,
        "globalId": "A1_29",
        "level": "A1",
        "title": "Die Verschmelzung der Präpositionen mit dem Artikel",
        "titleUz": "Predloglarning artikl bilan qo'shilib ketishi (im, am, zum, zur, ans, ins)",
        "icon": "🏷️",
        "color": "#ec4899",
        "xp": 50,
        "boardData": {
          "headline": "Die Verschmelzung der Präpositionen mit dem Artikel",
          "subtitleUz": "Predloglarning artikl bilan qo'shilib ketishi (im, am, zum, zur, ans, ins)",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Die Verschmelzung der Präpositionen mit dem Artikel asoslari",
              "Das Beispiel zu Die Verschmelzung der Präpositionen mit dem Artikel",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Die Verschmelzung der Präpositionen mit dem Artikel",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Die Verschmelzung der Präpositionen mit dem Artikel — Nazariy Asoslar va Qoidalar",
              "color": "#ec4899",
              "formula": "Struktur: Die Verschmelzung der Präpositionen mit dem Artikel ➔ Aniq grammatik tizim",
              "explanation": "Predloglarning artikl bilan qo'shilib ketishi (im, am, zum, zur, ans, ins). Nemis tilining A1 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Die Verschmelzung der Präpositionen mit dem Artikel.",
                  "uz": "Bu yerda Die Verschmelzung der Präpositionen mit dem Artikel bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Die Verschmelzung der Präpositionen mit dem Artikel qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Die Verschmelzung der Präpositionen mit dem Artikel mavzusini batafsil o'rganamiz. Predloglarning artikl bilan qo'shilib ketishi (im, am, zum, zur, ans, ins). Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Die Verschmelzung der Präpositionen mit dem Artikel. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Die Verschmelzung der Präpositionen mit dem Artikel' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida A1 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 30,
        "globalId": "A1_30",
        "level": "A1",
        "title": "Das Adjektiv",
        "titleUz": "Sifatlar: Predikativ va atributiv qo'llanishi",
        "icon": "🎨",
        "color": "#38bdf8",
        "xp": 50,
        "boardData": {
          "headline": "Das Adjektiv",
          "subtitleUz": "Sifatlar: Predikativ va atributiv qo'llanishi",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Das Adjektiv asoslari",
              "Das Beispiel zu Das Adjektiv",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Das Adjektiv",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Das Adjektiv — Nazariy Asoslar va Qoidalar",
              "color": "#38bdf8",
              "formula": "Struktur: Das Adjektiv ➔ Aniq grammatik tizim",
              "explanation": "Sifatlar: Predikativ va atributiv qo'llanishi. Nemis tilining A1 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Das Adjektiv.",
                  "uz": "Bu yerda Das Adjektiv bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Das Adjektiv qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Das Adjektiv mavzusini batafsil o'rganamiz. Sifatlar: Predikativ va atributiv qo'llanishi. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Das Adjektiv. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Das Adjektiv' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida A1 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      }
    ]
  },
  "A2": {
    "title": "A2 — GRUNDLEGENDE KENNTNISSE (Asosiy)",
    "desc": "Murakkabroq mavzular: O'zlik fe'llari, Präteritum va Perfekt zamonlari, sifatlar turlanishi va qo'shma gaplar.",
    "icon": "🌿",
    "color": "#00f59b",
    "badge": "A2 Sertifikatiga tayyorgarlik",
    "topics": [
      {
        "id": 1,
        "globalId": "A2_1",
        "level": "A2",
        "title": "Die sich-Verben",
        "titleUz": "O'zlik fe'llari: Akkusativ va Dativdagi sich bilan tuslanishi",
        "icon": "🪞",
        "color": "#00d2ff",
        "xp": 50,
        "boardData": {
          "headline": "Die sich-Verben",
          "subtitleUz": "O'zlik fe'llari: Akkusativ va Dativdagi sich bilan tuslanishi",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Die sich-Verben asoslari",
              "Das Beispiel zu Die sich-Verben",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Die sich-Verben",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Die sich-Verben — Nazariy Asoslar va Qoidalar",
              "color": "#00d2ff",
              "formula": "Struktur: Die sich-Verben ➔ Aniq grammatik tizim",
              "explanation": "O'zlik fe'llari: Akkusativ va Dativdagi sich bilan tuslanishi. Nemis tilining A2 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Die sich-Verben.",
                  "uz": "Bu yerda Die sich-Verben bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Die sich-Verben qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Die sich-Verben mavzusini batafsil o'rganamiz. O'zlik fe'llari: Akkusativ va Dativdagi sich bilan tuslanishi. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Die sich-Verben. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Die sich-Verben' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida A2 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 2,
        "globalId": "A2_2",
        "level": "A2",
        "title": "Das Fehlen des Artikels",
        "titleUz": "Artiklsiz qo'llanish: Kasblar, mamlakatlar, materiallar va mavhum tushunchalar",
        "icon": "🏷️",
        "color": "#00f59b",
        "xp": 50,
        "boardData": {
          "headline": "Das Fehlen des Artikels",
          "subtitleUz": "Artiklsiz qo'llanish: Kasblar, mamlakatlar, materiallar va mavhum tushunchalar",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Das Fehlen des Artikels asoslari",
              "Das Beispiel zu Das Fehlen des Artikels",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Das Fehlen des Artikels",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Das Fehlen des Artikels — Nazariy Asoslar va Qoidalar",
              "color": "#00f59b",
              "formula": "Struktur: Das Fehlen des Artikels ➔ Aniq grammatik tizim",
              "explanation": "Artiklsiz qo'llanish: Kasblar, mamlakatlar, materiallar va mavhum tushunchalar. Nemis tilining A2 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Das Fehlen des Artikels.",
                  "uz": "Bu yerda Das Fehlen des Artikels bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Das Fehlen des Artikels qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Das Fehlen des Artikels mavzusini batafsil o'rganamiz. Artiklsiz qo'llanish: Kasblar, mamlakatlar, materiallar va mavhum tushunchalar. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Das Fehlen des Artikels. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Das Fehlen des Artikels' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida A2 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 3,
        "globalId": "A2_3",
        "level": "A2",
        "title": "Das unbestimmt-persönliche Pronomen man",
        "titleUz": "Noaniq shaxs olmoshi 'man': tarjimasi va vazifasi",
        "icon": "👤",
        "color": "#f59e0b",
        "xp": 50,
        "boardData": {
          "headline": "Das unbestimmt-persönliche Pronomen man",
          "subtitleUz": "Noaniq shaxs olmoshi 'man': tarjimasi va vazifasi",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Das unbestimmt-persönliche Pronomen man asoslari",
              "Das Beispiel zu Das unbestimmt-persönliche Pronomen man",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Das unbestimmt-persönliche Pronomen man",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Das unbestimmt-persönliche Pronomen man — Nazariy Asoslar va Qoidalar",
              "color": "#f59e0b",
              "formula": "Struktur: Das unbestimmt-persönliche Pronomen man ➔ Aniq grammatik tizim",
              "explanation": "Noaniq shaxs olmoshi 'man': tarjimasi va vazifasi. Nemis tilining A2 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Das unbestimmt-persönliche Pronomen man.",
                  "uz": "Bu yerda Das unbestimmt-persönliche Pronomen man bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Das unbestimmt-persönliche Pronomen man qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Das unbestimmt-persönliche Pronomen man mavzusini batafsil o'rganamiz. Noaniq shaxs olmoshi 'man': tarjimasi va vazifasi. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Das unbestimmt-persönliche Pronomen man. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Das unbestimmt-persönliche Pronomen man' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida A2 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 4,
        "globalId": "A2_4",
        "level": "A2",
        "title": "Die besondere Fälle der Pluralbildung",
        "titleUz": "Ko'plik yasalishining maxsus holatlari: o'zlashma so'zlar",
        "icon": "👥",
        "color": "#c084fc",
        "xp": 50,
        "boardData": {
          "headline": "Die besondere Fälle der Pluralbildung",
          "subtitleUz": "Ko'plik yasalishining maxsus holatlari: o'zlashma so'zlar",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Die besondere Fälle der Pluralbildung asoslari",
              "Das Beispiel zu Die besondere Fälle der Pluralbildung",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Die besondere Fälle der Pluralbildung",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Die besondere Fälle der Pluralbildung — Nazariy Asoslar va Qoidalar",
              "color": "#c084fc",
              "formula": "Struktur: Die besondere Fälle der Pluralbildung ➔ Aniq grammatik tizim",
              "explanation": "Ko'plik yasalishining maxsus holatlari: o'zlashma so'zlar. Nemis tilining A2 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Die besondere Fälle der Pluralbildung.",
                  "uz": "Bu yerda Die besondere Fälle der Pluralbildung bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Die besondere Fälle der Pluralbildung qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Die besondere Fälle der Pluralbildung mavzusini batafsil o'rganamiz. Ko'plik yasalishining maxsus holatlari: o'zlashma so'zlar. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Die besondere Fälle der Pluralbildung. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Die besondere Fälle der Pluralbildung' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida A2 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 5,
        "globalId": "A2_5",
        "level": "A2",
        "title": "Die zusammengesetzten Substantive",
        "titleUz": "Qo'shma otlar: Asosiy so'z va aniqlovchi so'z, rodning aniqlanishi",
        "icon": "❄️",
        "color": "#ec4899",
        "xp": 50,
        "boardData": {
          "headline": "Die zusammengesetzten Substantive",
          "subtitleUz": "Qo'shma otlar: Asosiy so'z va aniqlovchi so'z, rodning aniqlanishi",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Die zusammengesetzten Substantive asoslari",
              "Das Beispiel zu Die zusammengesetzten Substantive",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Die zusammengesetzten Substantive",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Die zusammengesetzten Substantive — Nazariy Asoslar va Qoidalar",
              "color": "#ec4899",
              "formula": "Struktur: Die zusammengesetzten Substantive ➔ Aniq grammatik tizim",
              "explanation": "Qo'shma otlar: Asosiy so'z va aniqlovchi so'z, rodning aniqlanishi. Nemis tilining A2 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Die zusammengesetzten Substantive.",
                  "uz": "Bu yerda Die zusammengesetzten Substantive bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Die zusammengesetzten Substantive qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Die zusammengesetzten Substantive mavzusini batafsil o'rganamiz. Qo'shma otlar: Asosiy so'z va aniqlovchi so'z, rodning aniqlanishi. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Die zusammengesetzten Substantive. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Die zusammengesetzten Substantive' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida A2 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 6,
        "globalId": "A2_6",
        "level": "A2",
        "title": "Die Deklination der Substantive",
        "titleUz": "Otlarning turlanishi: 4 ta kelishik tizimi",
        "icon": "📊",
        "color": "#38bdf8",
        "xp": 50,
        "boardData": {
          "headline": "Die Deklination der Substantive",
          "subtitleUz": "Otlarning turlanishi: 4 ta kelishik tizimi",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Die Deklination der Substantive asoslari",
              "Das Beispiel zu Die Deklination der Substantive",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Die Deklination der Substantive",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Die Deklination der Substantive — Nazariy Asoslar va Qoidalar",
              "color": "#38bdf8",
              "formula": "Struktur: Die Deklination der Substantive ➔ Aniq grammatik tizim",
              "explanation": "Otlarning turlanishi: 4 ta kelishik tizimi. Nemis tilining A2 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Die Deklination der Substantive.",
                  "uz": "Bu yerda Die Deklination der Substantive bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Die Deklination der Substantive qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Die Deklination der Substantive mavzusini batafsil o'rganamiz. Otlarning turlanishi: 4 ta kelishik tizimi. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Die Deklination der Substantive. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Die Deklination der Substantive' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida A2 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 7,
        "globalId": "A2_7",
        "level": "A2",
        "title": "Die starke Deklination der Substantive",
        "titleUz": "Otlarning kuchli turlanishi: Genitivda -(e)s",
        "icon": "⚡",
        "color": "#00d2ff",
        "xp": 50,
        "boardData": {
          "headline": "Die starke Deklination der Substantive",
          "subtitleUz": "Otlarning kuchli turlanishi: Genitivda -(e)s",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Die starke Deklination der Substantive asoslari",
              "Das Beispiel zu Die starke Deklination der Substantive",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Die starke Deklination der Substantive",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Die starke Deklination der Substantive — Nazariy Asoslar va Qoidalar",
              "color": "#00d2ff",
              "formula": "Struktur: Die starke Deklination der Substantive ➔ Aniq grammatik tizim",
              "explanation": "Otlarning kuchli turlanishi: Genitivda -(e)s. Nemis tilining A2 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Die starke Deklination der Substantive.",
                  "uz": "Bu yerda Die starke Deklination der Substantive bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Die starke Deklination der Substantive qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Die starke Deklination der Substantive mavzusini batafsil o'rganamiz. Otlarning kuchli turlanishi: Genitivda -(e)s. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Die starke Deklination der Substantive. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Die starke Deklination der Substantive' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida A2 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 8,
        "globalId": "A2_8",
        "level": "A2",
        "title": "Die weibliche Deklination der Substantive",
        "titleUz": "Otlarning ayol jinsida turlanishi: barcha kelishikda o'zgarmaslik",
        "icon": "📊",
        "color": "#00f59b",
        "xp": 50,
        "boardData": {
          "headline": "Die weibliche Deklination der Substantive",
          "subtitleUz": "Otlarning ayol jinsida turlanishi: barcha kelishikda o'zgarmaslik",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Die weibliche Deklination der Substantive asoslari",
              "Das Beispiel zu Die weibliche Deklination der Substantive",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Die weibliche Deklination der Substantive",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Die weibliche Deklination der Substantive — Nazariy Asoslar va Qoidalar",
              "color": "#00f59b",
              "formula": "Struktur: Die weibliche Deklination der Substantive ➔ Aniq grammatik tizim",
              "explanation": "Otlarning ayol jinsida turlanishi: barcha kelishikda o'zgarmaslik. Nemis tilining A2 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Die weibliche Deklination der Substantive.",
                  "uz": "Bu yerda Die weibliche Deklination der Substantive bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Die weibliche Deklination der Substantive qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Die weibliche Deklination der Substantive mavzusini batafsil o'rganamiz. Otlarning ayol jinsida turlanishi: barcha kelishikda o'zgarmaslik. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Die weibliche Deklination der Substantive. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Die weibliche Deklination der Substantive' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida A2 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 9,
        "globalId": "A2_9",
        "level": "A2",
        "title": "Die Deklination der Substantive im Plural",
        "titleUz": "Otlar ko'pligining turlanishi: Dativda -(e)n qo'shilishi",
        "icon": "👥",
        "color": "#f59e0b",
        "xp": 50,
        "boardData": {
          "headline": "Die Deklination der Substantive im Plural",
          "subtitleUz": "Otlar ko'pligining turlanishi: Dativda -(e)n qo'shilishi",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Die Deklination der Substantive im Plural asoslari",
              "Das Beispiel zu Die Deklination der Substantive im Plural",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Die Deklination der Substantive im Plural",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Die Deklination der Substantive im Plural — Nazariy Asoslar va Qoidalar",
              "color": "#f59e0b",
              "formula": "Struktur: Die Deklination der Substantive im Plural ➔ Aniq grammatik tizim",
              "explanation": "Otlar ko'pligining turlanishi: Dativda -(e)n qo'shilishi. Nemis tilining A2 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Die Deklination der Substantive im Plural.",
                  "uz": "Bu yerda Die Deklination der Substantive im Plural bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Die Deklination der Substantive im Plural qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Die Deklination der Substantive im Plural mavzusini batafsil o'rganamiz. Otlar ko'pligining turlanishi: Dativda -(e)n qo'shilishi. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Die Deklination der Substantive im Plural. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Die Deklination der Substantive im Plural' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida A2 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 10,
        "globalId": "A2_10",
        "level": "A2",
        "title": "Die Deklination der Eigennamen",
        "titleUz": "Atoqli otlarning turlanishi: Genitivda -s",
        "icon": "📊",
        "color": "#c084fc",
        "xp": 50,
        "boardData": {
          "headline": "Die Deklination der Eigennamen",
          "subtitleUz": "Atoqli otlarning turlanishi: Genitivda -s",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Die Deklination der Eigennamen asoslari",
              "Das Beispiel zu Die Deklination der Eigennamen",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Die Deklination der Eigennamen",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Die Deklination der Eigennamen — Nazariy Asoslar va Qoidalar",
              "color": "#c084fc",
              "formula": "Struktur: Die Deklination der Eigennamen ➔ Aniq grammatik tizim",
              "explanation": "Atoqli otlarning turlanishi: Genitivda -s. Nemis tilining A2 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Die Deklination der Eigennamen.",
                  "uz": "Bu yerda Die Deklination der Eigennamen bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Die Deklination der Eigennamen qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Die Deklination der Eigennamen mavzusini batafsil o'rganamiz. Atoqli otlarning turlanishi: Genitivda -s. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Die Deklination der Eigennamen. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Die Deklination der Eigennamen' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida A2 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 11,
        "globalId": "A2_11",
        "level": "A2",
        "title": "Die Grundformen des Verbs",
        "titleUz": "Fe'lning 3 ta asosiy shakli: Infinitiv, Präteritum, Partizip II",
        "icon": "❄️",
        "color": "#ec4899",
        "xp": 50,
        "boardData": {
          "headline": "Die Grundformen des Verbs",
          "subtitleUz": "Fe'lning 3 ta asosiy shakli: Infinitiv, Präteritum, Partizip II",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Die Grundformen des Verbs asoslari",
              "Das Beispiel zu Die Grundformen des Verbs",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Die Grundformen des Verbs",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Die Grundformen des Verbs — Nazariy Asoslar va Qoidalar",
              "color": "#ec4899",
              "formula": "Struktur: Die Grundformen des Verbs ➔ Aniq grammatik tizim",
              "explanation": "Fe'lning 3 ta asosiy shakli: Infinitiv, Präteritum, Partizip II. Nemis tilining A2 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Die Grundformen des Verbs.",
                  "uz": "Bu yerda Die Grundformen des Verbs bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Die Grundformen des Verbs qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Die Grundformen des Verbs mavzusini batafsil o'rganamiz. Fe'lning 3 ta asosiy shakli: Infinitiv, Präteritum, Partizip II. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Die Grundformen des Verbs. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Die Grundformen des Verbs' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida A2 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 12,
        "globalId": "A2_12",
        "level": "A2",
        "title": "Das Präteritum",
        "titleUz": "O'tgan zamon - hikoya zamoni: Kuchsiz va kuchli fe'llar",
        "icon": "📜",
        "color": "#38bdf8",
        "xp": 50,
        "boardData": {
          "headline": "Das Präteritum",
          "subtitleUz": "O'tgan zamon - hikoya zamoni: Kuchsiz va kuchli fe'llar",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Das Präteritum asoslari",
              "Das Beispiel zu Das Präteritum",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Das Präteritum",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Das Präteritum — Nazariy Asoslar va Qoidalar",
              "color": "#38bdf8",
              "formula": "Struktur: Das Präteritum ➔ Aniq grammatik tizim",
              "explanation": "O'tgan zamon - hikoya zamoni: Kuchsiz va kuchli fe'llar. Nemis tilining A2 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Das Präteritum.",
                  "uz": "Bu yerda Das Präteritum bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Das Präteritum qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Das Präteritum mavzusini batafsil o'rganamiz. O'tgan zamon - hikoya zamoni: Kuchsiz va kuchli fe'llar. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Das Präteritum. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Das Präteritum' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida A2 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 13,
        "globalId": "A2_13",
        "level": "A2",
        "title": "Das Perfekt",
        "titleUz": "O'tgan zamon - so'zlashuv zamoni: haben va sein yordamchi fe'llari bilan",
        "icon": "🎯",
        "color": "#00d2ff",
        "xp": 50,
        "boardData": {
          "headline": "Das Perfekt",
          "subtitleUz": "O'tgan zamon - so'zlashuv zamoni: haben va sein yordamchi fe'llari bilan",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Das Perfekt asoslari",
              "Das Beispiel zu Das Perfekt",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Das Perfekt",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Das Perfekt — Nazariy Asoslar va Qoidalar",
              "color": "#00d2ff",
              "formula": "Struktur: Das Perfekt ➔ Aniq grammatik tizim",
              "explanation": "O'tgan zamon - so'zlashuv zamoni: haben va sein yordamchi fe'llari bilan. Nemis tilining A2 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Das Perfekt.",
                  "uz": "Bu yerda Das Perfekt bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Das Perfekt qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Das Perfekt mavzusini batafsil o'rganamiz. O'tgan zamon - so'zlashuv zamoni: haben va sein yordamchi fe'llari bilan. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Das Perfekt. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Das Perfekt' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida A2 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 14,
        "globalId": "A2_14",
        "level": "A2",
        "title": "Die Präpositionen mit dem Dativ und Akkusativ",
        "titleUz": "Wechselpräpositionen: an, auf, hinter, in, neben, über, unter, vor, zwischen",
        "icon": "📍",
        "color": "#00f59b",
        "xp": 50,
        "boardData": {
          "headline": "Die Präpositionen mit dem Dativ und Akkusativ",
          "subtitleUz": "Wechselpräpositionen: an, auf, hinter, in, neben, über, unter, vor, zwischen",
          "tableHeaders": [
            "Kelishik (Kasus)",
            "der (Erkak)",
            "das (O'rta)",
            "die (Ayol)",
            "die (Ko'plik)"
          ],
          "tableRows": [
            [
              "Nominativ (Bosh)",
              "der Tisch",
              "das Auto",
              "die Tasche",
              "die Bücher"
            ],
            [
              "Akkusativ (Tushum)",
              "den Tisch",
              "das Auto",
              "die Tasche",
              "die Bücher"
            ],
            [
              "Noaniq artikl",
              "einen Tisch",
              "ein Auto",
              "eine Tasche",
              "keine Bücher"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Akkusativ kelishigi qoidasi",
              "color": "#00d2ff",
              "formula": "Faqat erkak jinsi o'zgaradi: der -> den | ein -> einen | kein -> keinen",
              "explanation": "Akkusativ kimni? (Wen?) va nimani? (Was?) so'roqlariga javob beradi. Eng ajoyib siri: Akkusativda faqat va faqat erkak jinsi (Maskulin) o'zgaradi, qolgan barcha jinslar Nominativ bilan bir xil qoladi!",
              "examples": [
                {
                  "de": "Ich habe einen Hund.",
                  "uz": "Mening itim bor (der Hund -> einen Hund)."
                },
                {
                  "de": "Er liest das Buch.",
                  "uz": "U kitobni o'qiyapti (das Buch o'zgarmaydi)."
                },
                {
                  "de": "Wir sehen die Stadt.",
                  "uz": "Biz shaharni ko'ryapmiz (die Stadt o'zgarmaydi)."
                }
              ]
            },
            {
              "title": "2. Akkusativ talab qiluvchi predloglar (DOGFU)",
              "color": "#00f59b",
              "formula": "durch, für, gegen, ohne, um + AKKUSATIV",
              "explanation": "Bu 5 ta predlog har doim tushum kelishigini (Akkusativ) talab qiladi.",
              "examples": [
                {
                  "de": "Das Geschenk ist für den Vater.",
                  "uz": "Sovg'a ota uchun."
                },
                {
                  "de": "Ich kann ohne dich nicht leben.",
                  "uz": "Men sensiz yashay olmayman."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Die Präpositionen mit dem Dativ und Akkusativ qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Akkusativ kelishigini eslab qolish juda oson: faqat erkak jinsidagi 'der' 'den' ga, 'ein' esa 'einen' ga aylanadi. O'rta jins, ayol jinsi va ko'plik esa umuman o'zgarmaydi.",
          "voiceScriptDe": "Ich habe einen schnellen Wagen. Sie kauft einen neuen Tisch. Ohne meinen Freund gehe ich nicht."
        },
        "vocabulary": [
          {
            "word": "sehen",
            "article": "",
            "plural": "sieht, sah, gesehen",
            "uz": "ko'rmoq (+Akk)",
            "example": "Ich sehe den Lehrer."
          },
          {
            "word": "haben",
            "article": "",
            "plural": "hat, hatte, gehabt",
            "uz": "ega bo'lmoq (+Akk)",
            "example": "Er hat einen Hund."
          },
          {
            "word": "kaufen",
            "article": "",
            "plural": "kaufte, gekauft",
            "uz": "sotib olmoq (+Akk)",
            "example": "Wir kaufen das Haus."
          },
          {
            "word": "der Apfel",
            "article": "der",
            "plural": "die Äpfel",
            "uz": "olma",
            "example": "Ich esse einen Apfel."
          },
          {
            "word": "ohne",
            "article": "",
            "plural": "",
            "uz": "...siz (+Akk)",
            "example": "Ohne dich kann ich nicht."
          }
        ],
        "questions": [
          {
            "q": "Akkusativda 'der Computer' qanday bo'ladi?",
            "opts": [
              "der Computer",
              "den Computer",
              "dem Computer",
              "des Computers"
            ],
            "ans": 1,
            "hint": "der -> den."
          },
          {
            "q": "'Ich habe ... Schwester.' nuqtalar o'rniga qo'ying:",
            "opts": [
              "ein",
              "einen",
              "eine",
              "einem"
            ],
            "ans": 2,
            "hint": "die Schwester -> eine Schwester."
          },
          {
            "q": "Qaysi predlog har doim Akkusativ talab qiladi?",
            "opts": [
              "mit",
              "bei",
              "für",
              "aus"
            ],
            "ans": 2,
            "hint": "für + Akkusativ."
          },
          {
            "q": "Akkusativda 'das Buch' qanday o'zgaradi?",
            "opts": [
              "den Buch",
              "dem Buch",
              "das Buch (o'zgarmaydi)",
              "des Buches"
            ],
            "ans": 2,
            "hint": "O'rta jins Akkusativda o'zgarmaydi."
          },
          {
            "q": "'Er trinkt ... Tee (der Tee).' to'g'ri artiklni toping:",
            "opts": [
              "der",
              "den",
              "dem",
              "das"
            ],
            "ans": 1,
            "hint": "der Tee Akkusativda 'den Tee' bo'ladi."
          }
        ]
      },
      {
        "id": 15,
        "globalId": "A2_15",
        "level": "A2",
        "title": "Die Steigerungsstufen der Adjektive",
        "titleUz": "Sifat darajalari: Positiv, Komparativ (-er), Superlativ (am -sten)",
        "icon": "🎨",
        "color": "#f59e0b",
        "xp": 50,
        "boardData": {
          "headline": "Die Steigerungsstufen der Adjektive",
          "subtitleUz": "Sifat darajalari: Positiv, Komparativ (-er), Superlativ (am -sten)",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Die Steigerungsstufen der Adjektive asoslari",
              "Das Beispiel zu Die Steigerungsstufen der Adjektive",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Die Steigerungsstufen der Adjektive",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Die Steigerungsstufen der Adjektive — Nazariy Asoslar va Qoidalar",
              "color": "#f59e0b",
              "formula": "Struktur: Die Steigerungsstufen der Adjektive ➔ Aniq grammatik tizim",
              "explanation": "Sifat darajalari: Positiv, Komparativ (-er), Superlativ (am -sten). Nemis tilining A2 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Die Steigerungsstufen der Adjektive.",
                  "uz": "Bu yerda Die Steigerungsstufen der Adjektive bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Die Steigerungsstufen der Adjektive qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Die Steigerungsstufen der Adjektive mavzusini batafsil o'rganamiz. Sifat darajalari: Positiv, Komparativ (-er), Superlativ (am -sten). Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Die Steigerungsstufen der Adjektive. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Die Steigerungsstufen der Adjektive' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida A2 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 16,
        "globalId": "A2_16",
        "level": "A2",
        "title": "Die Deklination der Adjektive. Die schwache Deklination",
        "titleUz": "Sifatlarning kuchsiz turlanishi: Aniq artikldan keyin",
        "icon": "🌱",
        "color": "#c084fc",
        "xp": 50,
        "boardData": {
          "headline": "Die Deklination der Adjektive. Die schwache Deklination",
          "subtitleUz": "Sifatlarning kuchsiz turlanishi: Aniq artikldan keyin",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Die Deklination der Adjektive. Die schwache Deklination asoslari",
              "Das Beispiel zu Die Deklination der Adjektive. Die schwache Deklination",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Die Deklination der Adjektive. Die schwache Deklination",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Die Deklination der Adjektive. Die schwache Deklination — Nazariy Asoslar va Qoidalar",
              "color": "#c084fc",
              "formula": "Struktur: Die Deklination der Adjektive. Die schwache Deklination ➔ Aniq grammatik tizim",
              "explanation": "Sifatlarning kuchsiz turlanishi: Aniq artikldan keyin. Nemis tilining A2 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Die Deklination der Adjektive. Die schwache Deklination.",
                  "uz": "Bu yerda Die Deklination der Adjektive. Die schwache Deklination bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Die Deklination der Adjektive. Die schwache Deklination qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Die Deklination der Adjektive. Die schwache Deklination mavzusini batafsil o'rganamiz. Sifatlarning kuchsiz turlanishi: Aniq artikldan keyin. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Die Deklination der Adjektive. Die schwache Deklination. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Die Deklination der Adjektive. Die schwache Deklination' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida A2 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 17,
        "globalId": "A2_17",
        "level": "A2",
        "title": "Die starke Deklination",
        "titleUz": "Sifatlarning kuchli turlanishi: Artiklsiz qo'llanganda",
        "icon": "⚡",
        "color": "#ec4899",
        "xp": 50,
        "boardData": {
          "headline": "Die starke Deklination",
          "subtitleUz": "Sifatlarning kuchli turlanishi: Artiklsiz qo'llanganda",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Die starke Deklination asoslari",
              "Das Beispiel zu Die starke Deklination",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Die starke Deklination",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Die starke Deklination — Nazariy Asoslar va Qoidalar",
              "color": "#ec4899",
              "formula": "Struktur: Die starke Deklination ➔ Aniq grammatik tizim",
              "explanation": "Sifatlarning kuchli turlanishi: Artiklsiz qo'llanganda. Nemis tilining A2 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Die starke Deklination.",
                  "uz": "Bu yerda Die starke Deklination bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Die starke Deklination qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Die starke Deklination mavzusini batafsil o'rganamiz. Sifatlarning kuchli turlanishi: Artiklsiz qo'llanganda. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Die starke Deklination. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Die starke Deklination' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida A2 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 18,
        "globalId": "A2_18",
        "level": "A2",
        "title": "Die Deklination der Adjektive mit dem unbestimmten Artikel und den Possessivpronomen",
        "titleUz": "Aralash turlanish",
        "icon": "🏷️",
        "color": "#38bdf8",
        "xp": 50,
        "boardData": {
          "headline": "Die Deklination der Adjektive mit dem unbestimmten Artikel und den Possessivpronomen",
          "subtitleUz": "Aralash turlanish",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Die Deklination der Adjektive mit dem unbestimmten Artikel und den Possessivpronomen asoslari",
              "Das Beispiel zu Die Deklination der Adjektive mit dem unbestimmten Artikel und den Possessivpronomen",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Die Deklination der Adjektive mit dem unbestimmten Artikel und den Possessivpronomen",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Die Deklination der Adjektive mit dem unbestimmten Artikel und den Possessivpronomen — Nazariy Asoslar va Qoidalar",
              "color": "#38bdf8",
              "formula": "Struktur: Die Deklination der Adjektive mit dem unbestimmten Artikel und den Possessivpronomen ➔ Aniq grammatik tizim",
              "explanation": "Aralash turlanish. Nemis tilining A2 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Die Deklination der Adjektive mit dem unbestimmten Artikel und den Possessivpronomen.",
                  "uz": "Bu yerda Die Deklination der Adjektive mit dem unbestimmten Artikel und den Possessivpronomen bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Die Deklination der Adjektive mit dem unbestimmten Artikel und den Possessivpronomen qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Die Deklination der Adjektive mit dem unbestimmten Artikel und den Possessivpronomen mavzusini batafsil o'rganamiz. Aralash turlanish. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Die Deklination der Adjektive mit dem unbestimmten Artikel und den Possessivpronomen. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Die Deklination der Adjektive mit dem unbestimmten Artikel und den Possessivpronomen' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida A2 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 19,
        "globalId": "A2_19",
        "level": "A2",
        "title": "Das Futur",
        "titleUz": "Kelasi zamon: werden + Infinitiv",
        "icon": "🚀",
        "color": "#00d2ff",
        "xp": 50,
        "boardData": {
          "headline": "Das Futur",
          "subtitleUz": "Kelasi zamon: werden + Infinitiv",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Das Futur asoslari",
              "Das Beispiel zu Das Futur",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Das Futur",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Das Futur — Nazariy Asoslar va Qoidalar",
              "color": "#00d2ff",
              "formula": "Struktur: Das Futur ➔ Aniq grammatik tizim",
              "explanation": "Kelasi zamon: werden + Infinitiv. Nemis tilining A2 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Das Futur.",
                  "uz": "Bu yerda Das Futur bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Das Futur qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Das Futur mavzusini batafsil o'rganamiz. Kelasi zamon: werden + Infinitiv. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Das Futur. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Das Futur' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida A2 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 20,
        "globalId": "A2_20",
        "level": "A2",
        "title": "Der zusammengesetzte Satz. Die Satzreihe",
        "titleUz": "Bog'langan qo'shma gap: und, aber, oder, denn, sondern",
        "icon": "📝",
        "color": "#00f59b",
        "xp": 50,
        "boardData": {
          "headline": "Der zusammengesetzte Satz. Die Satzreihe",
          "subtitleUz": "Bog'langan qo'shma gap: und, aber, oder, denn, sondern",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Der zusammengesetzte Satz. Die Satzreihe asoslari",
              "Das Beispiel zu Der zusammengesetzte Satz. Die Satzreihe",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Der zusammengesetzte Satz. Die Satzreihe",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Der zusammengesetzte Satz. Die Satzreihe — Nazariy Asoslar va Qoidalar",
              "color": "#00f59b",
              "formula": "Struktur: Der zusammengesetzte Satz. Die Satzreihe ➔ Aniq grammatik tizim",
              "explanation": "Bog'langan qo'shma gap: und, aber, oder, denn, sondern. Nemis tilining A2 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Der zusammengesetzte Satz. Die Satzreihe.",
                  "uz": "Bu yerda Der zusammengesetzte Satz. Die Satzreihe bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Der zusammengesetzte Satz. Die Satzreihe qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Der zusammengesetzte Satz. Die Satzreihe mavzusini batafsil o'rganamiz. Bog'langan qo'shma gap: und, aber, oder, denn, sondern. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Der zusammengesetzte Satz. Die Satzreihe. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Der zusammengesetzte Satz. Die Satzreihe' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida A2 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 21,
        "globalId": "A2_21",
        "level": "A2",
        "title": "Das Satzgefüge. Die Wortfolge im Nebensatz",
        "titleUz": "Ergashgan qo'shma gapda so'z tartibi: fe'l oxirida!",
        "icon": "📝",
        "color": "#f59e0b",
        "xp": 50,
        "boardData": {
          "headline": "Das Satzgefüge. Die Wortfolge im Nebensatz",
          "subtitleUz": "Ergashgan qo'shma gapda so'z tartibi: fe'l oxirida!",
          "tableHeaders": [
            "O'rin (Position)",
            "Gap bo'lagi",
            "Misol (Nemischa)",
            "Tarjimasi"
          ],
          "tableRows": [
            [
              "Position 1",
              "Subjekt (Ega)",
              "Der Lehrer",
              "O'qituvchi"
            ],
            [
              "Position 2",
              "Prädikat (Fe'l / Kesim)",
              "erklärt",
              "tushuntiradi"
            ],
            [
              "Position 3",
              "Dativ Objekt",
              "den Schülern",
              "o'quvchilarga"
            ],
            [
              "Position 4",
              "Akkusativ Objekt",
              "die Grammatik.",
              "grammatikani."
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Nemis tilida fe'lning oltin qoidasi",
              "color": "#00d2ff",
              "formula": "To'g'ri tartib: Subjekt + Verb (2-o'rinda) + Boshqa bo'laklar",
              "explanation": "Nemis tilida darak gapda tuslanuvchi fe'l HAR DOIM ikkinchi o'rinda (Position 2) turishi shart! Boshqa bo'laklar o'rni o'zgarsa ham, fe'l o'z o'rnini saqlaydi.",
              "examples": [
                {
                  "de": "Ich lerne heute Deutsch.",
                  "uz": "Men bugun nemis tilini o'rganyapman."
                },
                {
                  "de": "Heute lerne ich Deutsch.",
                  "uz": "Bugun men nemis tilini o'rganyapman (Teskari tartib: fe'l yana 2-o'rinda!)."
                }
              ]
            },
            {
              "title": "2. So'roq va Inkor gaplarda o'rni",
              "color": "#00f59b",
              "formula": "Ja/Nein Savol: Verb (1-o'rin) + Subjekt + ...?",
              "explanation": "So'roq so'zsiz savollarda fe'l birinchi o'ringa chiqadi: 'Lernst du Deutsch?'",
              "examples": [
                {
                  "de": "Lernst du jeden Tag?",
                  "uz": "Sen har kuni o'qiysanmi?"
                },
                {
                  "de": "Ja, ich lerne jeden Tag.",
                  "uz": "Ha, men har kuni o'qiyman."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Das Satzgefüge. Die Wortfolge im Nebensatz qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Nemis tili sintaksisining eng muhim qoidasi: darak gapda fe'l har doim ikkinchi o'rinda keladi. Agar birinchi o'ringa hol yoki vaqt kelsa, ega fe'ldan keyinga o'tadi.",
          "voiceScriptDe": "Der Lehrer erklärt den Schülern die Grammatik. Heute lerne ich fleißig Deutsch."
        },
        "vocabulary": [
          {
            "word": "der Satz",
            "article": "der",
            "plural": "die Sätze",
            "uz": "gap",
            "example": "Der Satz ist einfach."
          },
          {
            "word": "das Verb",
            "article": "das",
            "plural": "die Verben",
            "uz": "fe'l",
            "example": "Das Verb steht an Position 2."
          },
          {
            "word": "das Subjekt",
            "article": "das",
            "plural": "die Subjekte",
            "uz": "ega",
            "example": "Das Subjekt steht am Anfang."
          },
          {
            "word": "lernen",
            "article": "",
            "plural": "lernte, gelernt",
            "uz": "o'rganmoq",
            "example": "Wir lernen Deutsch."
          },
          {
            "word": "die Regel",
            "article": "die",
            "plural": "die Regeln",
            "uz": "qoida",
            "example": "Die Regel ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "Darak gapda tuslangan fe'l qaysi o'rinda turishi shart?",
            "opts": [
              "1-o'rinda",
              "2-o'rinda",
              "Oxirgi o'rinda",
              "Farqi yo'q"
            ],
            "ans": 1,
            "hint": "Nemis tilida fe'l Position 2 da bo'ladi."
          },
          {
            "q": "'Heute ... ich ein Buch.' nuqtalar o'rniga to'g'ri fe'lni qo'ying:",
            "opts": [
              "lese",
              "lesen",
              "liest",
              "gelesen"
            ],
            "ans": 0,
            "hint": "Ich olmoshiga mos: lese."
          },
          {
            "q": "Qaysi gap to'g'ri tuzilgan?",
            "opts": [
              "Morgen wir fahren nach Berlin.",
              "Morgen fahren wir nach Berlin.",
              "Morgen wir nach Berlin fahren.",
              "Fahren morgen wir nach Berlin."
            ],
            "ans": 1,
            "hint": "Teskari tartibda fe'l 2-o'rinda bo'lishi kerak."
          },
          {
            "q": "Ja/Nein so'roq gaplarda fe'l qayerda turadi?",
            "opts": [
              "1-o'rinda",
              "2-o'rinda",
              "Oxirida",
              "Eganing orqasida"
            ],
            "ans": 0,
            "hint": "Masalan: 'Kommst du heute?'"
          },
          {
            "q": "'Wir lernen Deutsch' gapida ega (Subjekt) qaysi so'z?",
            "opts": [
              "Deutsch",
              "lernen",
              "Wir",
              "gapda ega yo'q"
            ],
            "ans": 2,
            "hint": "Wir = biz (ega)."
          }
        ]
      },
      {
        "id": 22,
        "globalId": "A2_22",
        "level": "A2",
        "title": "Die Objektsätze",
        "titleUz": "To'ldiruvchi ergash gaplar: dass, ob",
        "icon": "🔍",
        "color": "#c084fc",
        "xp": 50,
        "boardData": {
          "headline": "Die Objektsätze",
          "subtitleUz": "To'ldiruvchi ergash gaplar: dass, ob",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Die Objektsätze asoslari",
              "Das Beispiel zu Die Objektsätze",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Die Objektsätze",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Die Objektsätze — Nazariy Asoslar va Qoidalar",
              "color": "#c084fc",
              "formula": "Struktur: Die Objektsätze ➔ Aniq grammatik tizim",
              "explanation": "To'ldiruvchi ergash gaplar: dass, ob. Nemis tilining A2 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Die Objektsätze.",
                  "uz": "Bu yerda Die Objektsätze bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Die Objektsätze qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Die Objektsätze mavzusini batafsil o'rganamiz. To'ldiruvchi ergash gaplar: dass, ob. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Die Objektsätze. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Die Objektsätze' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida A2 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 23,
        "globalId": "A2_23",
        "level": "A2",
        "title": "Die Kausalsätze",
        "titleUz": "Sabab ergash gaplar: weil, da",
        "icon": "💡",
        "color": "#ec4899",
        "xp": 50,
        "boardData": {
          "headline": "Die Kausalsätze",
          "subtitleUz": "Sabab ergash gaplar: weil, da",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Die Kausalsätze asoslari",
              "Das Beispiel zu Die Kausalsätze",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Die Kausalsätze",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Die Kausalsätze — Nazariy Asoslar va Qoidalar",
              "color": "#ec4899",
              "formula": "Struktur: Die Kausalsätze ➔ Aniq grammatik tizim",
              "explanation": "Sabab ergash gaplar: weil, da. Nemis tilining A2 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Die Kausalsätze.",
                  "uz": "Bu yerda Die Kausalsätze bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Die Kausalsätze qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Die Kausalsätze mavzusini batafsil o'rganamiz. Sabab ergash gaplar: weil, da. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Die Kausalsätze. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Die Kausalsätze' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida A2 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      }
    ]
  },
  "B1": {
    "title": "B1 — MITTELSTUFE I (Mustaqil muloqot)",
    "desc": "O'rta bosqich: Passiv (majhul nisbat), Konjunktiv II (orzular), Genitiv, Infinitiv guruhlar va ergash gaplar.",
    "icon": "🌳",
    "color": "#f59e0b",
    "badge": "B1 Gyote Sertifikati",
    "topics": [
      {
        "id": 1,
        "globalId": "B1_1",
        "level": "B1",
        "title": "Das unpersönliche Pronomen es",
        "titleUz": "Shaxssiz olmosh 'es': ob-havo, holat va iboralar",
        "icon": "👤",
        "color": "#00d2ff",
        "xp": 50,
        "boardData": {
          "headline": "Das unpersönliche Pronomen es",
          "subtitleUz": "Shaxssiz olmosh 'es': ob-havo, holat va iboralar",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Das unpersönliche Pronomen es asoslari",
              "Das Beispiel zu Das unpersönliche Pronomen es",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Das unpersönliche Pronomen es",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Das unpersönliche Pronomen es — Nazariy Asoslar va Qoidalar",
              "color": "#00d2ff",
              "formula": "Struktur: Das unpersönliche Pronomen es ➔ Aniq grammatik tizim",
              "explanation": "Shaxssiz olmosh 'es': ob-havo, holat va iboralar. Nemis tilining B1 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Das unpersönliche Pronomen es.",
                  "uz": "Bu yerda Das unpersönliche Pronomen es bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Das unpersönliche Pronomen es qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Das unpersönliche Pronomen es mavzusini batafsil o'rganamiz. Shaxssiz olmosh 'es': ob-havo, holat va iboralar. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Das unpersönliche Pronomen es. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Das unpersönliche Pronomen es' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida B1 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 2,
        "globalId": "B1_2",
        "level": "B1",
        "title": "Die schwache Deklination der Substantive",
        "titleUz": "N-Deklination: der Junge, der Herr, der Kollege",
        "icon": "🌱",
        "color": "#00f59b",
        "xp": 50,
        "boardData": {
          "headline": "Die schwache Deklination der Substantive",
          "subtitleUz": "N-Deklination: der Junge, der Herr, der Kollege",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Die schwache Deklination der Substantive asoslari",
              "Das Beispiel zu Die schwache Deklination der Substantive",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Die schwache Deklination der Substantive",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Die schwache Deklination der Substantive — Nazariy Asoslar va Qoidalar",
              "color": "#00f59b",
              "formula": "Struktur: Die schwache Deklination der Substantive ➔ Aniq grammatik tizim",
              "explanation": "N-Deklination: der Junge, der Herr, der Kollege. Nemis tilining B1 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Die schwache Deklination der Substantive.",
                  "uz": "Bu yerda Die schwache Deklination der Substantive bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Die schwache Deklination der Substantive qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Die schwache Deklination der Substantive mavzusini batafsil o'rganamiz. N-Deklination: der Junge, der Herr, der Kollege. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Die schwache Deklination der Substantive. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Die schwache Deklination der Substantive' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida B1 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 3,
        "globalId": "B1_3",
        "level": "B1",
        "title": "Die besondere Deklination der Substantive",
        "titleUz": "Maxsus turlanish: der Name, das Herz",
        "icon": "📊",
        "color": "#f59e0b",
        "xp": 50,
        "boardData": {
          "headline": "Die besondere Deklination der Substantive",
          "subtitleUz": "Maxsus turlanish: der Name, das Herz",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Die besondere Deklination der Substantive asoslari",
              "Das Beispiel zu Die besondere Deklination der Substantive",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Die besondere Deklination der Substantive",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Die besondere Deklination der Substantive — Nazariy Asoslar va Qoidalar",
              "color": "#f59e0b",
              "formula": "Struktur: Die besondere Deklination der Substantive ➔ Aniq grammatik tizim",
              "explanation": "Maxsus turlanish: der Name, das Herz. Nemis tilining B1 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Die besondere Deklination der Substantive.",
                  "uz": "Bu yerda Die besondere Deklination der Substantive bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Die besondere Deklination der Substantive qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Die besondere Deklination der Substantive mavzusini batafsil o'rganamiz. Maxsus turlanish: der Name, das Herz. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Die besondere Deklination der Substantive. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Die besondere Deklination der Substantive' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida B1 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 4,
        "globalId": "B1_4",
        "level": "B1",
        "title": "Das Plusquamperfekt",
        "titleUz": "Uzoq o'tgan zamon: hatte/war + Partizip II",
        "icon": "🎯",
        "color": "#c084fc",
        "xp": 50,
        "boardData": {
          "headline": "Das Plusquamperfekt",
          "subtitleUz": "Uzoq o'tgan zamon: hatte/war + Partizip II",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Das Plusquamperfekt asoslari",
              "Das Beispiel zu Das Plusquamperfekt",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Das Plusquamperfekt",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Das Plusquamperfekt — Nazariy Asoslar va Qoidalar",
              "color": "#c084fc",
              "formula": "Struktur: Das Plusquamperfekt ➔ Aniq grammatik tizim",
              "explanation": "Uzoq o'tgan zamon: hatte/war + Partizip II. Nemis tilining B1 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Das Plusquamperfekt.",
                  "uz": "Bu yerda Das Plusquamperfekt bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Das Plusquamperfekt qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Das Plusquamperfekt mavzusini batafsil o'rganamiz. Uzoq o'tgan zamon: hatte/war + Partizip II. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Das Plusquamperfekt. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Das Plusquamperfekt' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida B1 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 5,
        "globalId": "B1_5",
        "level": "B1",
        "title": "Der Gebrauch des Infinitivs im Satz",
        "titleUz": "Infinitivning gapda qo'llanishi: zu bilan va zusiz",
        "icon": "📝",
        "color": "#ec4899",
        "xp": 50,
        "boardData": {
          "headline": "Der Gebrauch des Infinitivs im Satz",
          "subtitleUz": "Infinitivning gapda qo'llanishi: zu bilan va zusiz",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Der Gebrauch des Infinitivs im Satz asoslari",
              "Das Beispiel zu Der Gebrauch des Infinitivs im Satz",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Der Gebrauch des Infinitivs im Satz",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Der Gebrauch des Infinitivs im Satz — Nazariy Asoslar va Qoidalar",
              "color": "#ec4899",
              "formula": "Struktur: Der Gebrauch des Infinitivs im Satz ➔ Aniq grammatik tizim",
              "explanation": "Infinitivning gapda qo'llanishi: zu bilan va zusiz. Nemis tilining B1 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Der Gebrauch des Infinitivs im Satz.",
                  "uz": "Bu yerda Der Gebrauch des Infinitivs im Satz bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Der Gebrauch des Infinitivs im Satz qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Der Gebrauch des Infinitivs im Satz mavzusini batafsil o'rganamiz. Infinitivning gapda qo'llanishi: zu bilan va zusiz. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Der Gebrauch des Infinitivs im Satz. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Der Gebrauch des Infinitivs im Satz' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida B1 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 6,
        "globalId": "B1_6",
        "level": "B1",
        "title": "Die Infinitivgruppen",
        "titleUz": "Infinitiv guruhlar: um... zu, ohne... zu, statt... zu",
        "icon": "🔗",
        "color": "#38bdf8",
        "xp": 50,
        "boardData": {
          "headline": "Die Infinitivgruppen",
          "subtitleUz": "Infinitiv guruhlar: um... zu, ohne... zu, statt... zu",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Die Infinitivgruppen asoslari",
              "Das Beispiel zu Die Infinitivgruppen",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Die Infinitivgruppen",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Die Infinitivgruppen — Nazariy Asoslar va Qoidalar",
              "color": "#38bdf8",
              "formula": "Struktur: Die Infinitivgruppen ➔ Aniq grammatik tizim",
              "explanation": "Infinitiv guruhlar: um... zu, ohne... zu, statt... zu. Nemis tilining B1 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Die Infinitivgruppen.",
                  "uz": "Bu yerda Die Infinitivgruppen bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Die Infinitivgruppen qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Die Infinitivgruppen mavzusini batafsil o'rganamiz. Infinitiv guruhlar: um... zu, ohne... zu, statt... zu. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Die Infinitivgruppen. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Die Infinitivgruppen' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida B1 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 7,
        "globalId": "B1_7",
        "level": "B1",
        "title": "Das Partizip",
        "titleUz": "Partizip I va Partizip II ning sifat vazifasida qo'llanishi",
        "icon": "🧩",
        "color": "#00d2ff",
        "xp": 50,
        "boardData": {
          "headline": "Das Partizip",
          "subtitleUz": "Partizip I va Partizip II ning sifat vazifasida qo'llanishi",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Das Partizip asoslari",
              "Das Beispiel zu Das Partizip",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Das Partizip",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Das Partizip — Nazariy Asoslar va Qoidalar",
              "color": "#00d2ff",
              "formula": "Struktur: Das Partizip ➔ Aniq grammatik tizim",
              "explanation": "Partizip I va Partizip II ning sifat vazifasida qo'llanishi. Nemis tilining B1 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Das Partizip.",
                  "uz": "Bu yerda Das Partizip bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Das Partizip qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Das Partizip mavzusini batafsil o'rganamiz. Partizip I va Partizip II ning sifat vazifasida qo'llanishi. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Das Partizip. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Das Partizip' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida B1 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 8,
        "globalId": "B1_8",
        "level": "B1",
        "title": "Das Passiv",
        "titleUz": "Majhul nisbat haqida tushuncha: Vorgangspassiv",
        "icon": "⚙️",
        "color": "#00f59b",
        "xp": 50,
        "boardData": {
          "headline": "Das Passiv",
          "subtitleUz": "Majhul nisbat haqida tushuncha: Vorgangspassiv",
          "tableHeaders": [
            "Zamon",
            "Aktiv Shakl",
            "Passiv Shakl (Vorgangspassiv)",
            "O'zbekcha Tarjima"
          ],
          "tableRows": [
            [
              "Präsens",
              "Der Arzt operiert den Patienten.",
              "Der Patient wird operiert.",
              "Bemor operatsiya qilinmoqda."
            ],
            [
              "Präteritum",
              "Der Arzt operierte den Patienten.",
              "Der Patient wurde operiert.",
              "Bemor operatsiya qilindi."
            ],
            [
              "Perfekt",
              "Der Arzt hat den Patienten operiert.",
              "Der Patient ist operiert worden.",
              "Bemor operatsiya qilindi (so'zlashuv)."
            ],
            [
              "Modalverb",
              "Man muss den Patienten operieren.",
              "Der Patient muss operiert werden.",
              "Bemor operatsiya qilinishi kerak."
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Vorgangspassiv formulasi va mohiyati",
              "color": "#c084fc",
              "formula": "werden (tuslangan) + Partizip II (gap oxirida)",
              "explanation": "Majhul nisbatda (Passiv) ish-harakatni kim bajargani emas, balki harakatning o'zi va natijasi muhim bo'ladi. Bajaruvchi shaxs ko'rsatilsa 'von + Dativ', vosita bo'lsa 'durch + Akkusativ' bilan beriladi.",
              "examples": [
                {
                  "de": "Das Haus wird gebaut.",
                  "uz": "Uy qurilmoqda (Hozirgi zamon passiv)."
                },
                {
                  "de": "Das Auto wurde repariert.",
                  "uz": "Mashina ta'mirlandi (Präteritum passiv)."
                },
                {
                  "de": "Der Brief wird von mir geschrieben.",
                  "uz": "Xat men tomonimdan yozilmoqda."
                }
              ]
            },
            {
              "title": "2. Zustandspassiv (Holat passivi)",
              "color": "#00f59b",
              "formula": "sein (tuslangan) + Partizip II",
              "explanation": "Agar jarayon emas, balki tayyor natija yoki holat ifodalansa, 'sein + Partizip II' ishlatiladi.",
              "examples": [
                {
                  "de": "Das Geschäft ist geöffnet.",
                  "uz": "Do'kon ochiq (holat)."
                },
                {
                  "de": "Die Tür war geschlossen.",
                  "uz": "Eshik yopiq edi."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Das Passiv qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Passiv nisbatda harakatning o'zi markazda turadi. Eng asosiy formula: werden yordamchi fe'li shaxsga qarab tuslanadi, asosiy fe'l esa Partizip II shaklida gap oxiriga o'tadi.",
          "voiceScriptDe": "Das Gesetz wird vom Parlament verabschiedet. Das neue Museum wurde gestern feierlich eröffnet."
        },
        "vocabulary": [
          {
            "word": "werden",
            "article": "",
            "plural": "wird, wurde, geworden",
            "uz": "bo'lmoq (passiv yordamchi fe'li)",
            "example": "Das Haus wird gebaut."
          },
          {
            "word": "bauen",
            "article": "",
            "plural": "baute, gebaut",
            "uz": "qurmoq",
            "example": "Hier wird eine Brücke gebaut."
          },
          {
            "word": "schließen",
            "article": "",
            "plural": "schloss, geschlossen",
            "uz": "yopmoq",
            "example": "Die Tür wird geschlossen."
          },
          {
            "word": "öffnen",
            "article": "",
            "plural": "öffnete, geöffnet",
            "uz": "ochmoq",
            "example": "Das Fenster wird geöffnet."
          },
          {
            "word": "reparieren",
            "article": "",
            "plural": "reparierte, repariert",
            "uz": "tuzatmoq",
            "example": "Das Auto wird repariert."
          }
        ],
        "questions": [
          {
            "q": "Präsens Passivning asosiy formulasi qaysi?",
            "opts": [
              "haben + Partizip II",
              "sein + Infinitiv",
              "werden + Partizip II",
              "werden + Infinitiv"
            ],
            "ans": 2,
            "hint": "werden + Partizip II."
          },
          {
            "q": "'Das Buch ... gelesen.' Präsens Passiv uchun to'g'ri fe'lni toping:",
            "opts": [
              "wird",
              "wurde",
              "ist",
              "hat"
            ],
            "ans": 0,
            "hint": "Uchinchi shaxs birlikda: wird."
          },
          {
            "q": "Präteritum Passivda 'Das Auto ... repariert':",
            "opts": [
              "wird",
              "wurde",
              "worden",
              "geworden"
            ],
            "ans": 1,
            "hint": "Präteritumda werden -> wurde."
          },
          {
            "q": "Passiv gapda harakat bajaruvchi shaxs qaysi predlog bilan ifodalanadi?",
            "opts": [
              "mit",
              "durch",
              "von (+Dat)",
              "ohne"
            ],
            "ans": 2,
            "hint": "von + Dativ shaxs uchun ishlatiladi."
          },
          {
            "q": "'Die Tür ist geöffnet' gapida qaysi grammatik shakl qo'llangan?",
            "opts": [
              "Vorgangspassiv",
              "Zustandspassiv (Holat passivi)",
              "Aktiv Präsens",
              "Futur I"
            ],
            "ans": 1,
            "hint": "sein + Partizip II = Zustandspassiv."
          }
        ]
      },
      {
        "id": 9,
        "globalId": "B1_9",
        "level": "B1",
        "title": "Die Bildung der Zeitformen des Passivs",
        "titleUz": "Passiv zamonlarining yasalishi: Präsens, Präteritum, Perfekt",
        "icon": "❄️",
        "color": "#f59e0b",
        "xp": 50,
        "boardData": {
          "headline": "Die Bildung der Zeitformen des Passivs",
          "subtitleUz": "Passiv zamonlarining yasalishi: Präsens, Präteritum, Perfekt",
          "tableHeaders": [
            "Zamon",
            "Aktiv Shakl",
            "Passiv Shakl (Vorgangspassiv)",
            "O'zbekcha Tarjima"
          ],
          "tableRows": [
            [
              "Präsens",
              "Der Arzt operiert den Patienten.",
              "Der Patient wird operiert.",
              "Bemor operatsiya qilinmoqda."
            ],
            [
              "Präteritum",
              "Der Arzt operierte den Patienten.",
              "Der Patient wurde operiert.",
              "Bemor operatsiya qilindi."
            ],
            [
              "Perfekt",
              "Der Arzt hat den Patienten operiert.",
              "Der Patient ist operiert worden.",
              "Bemor operatsiya qilindi (so'zlashuv)."
            ],
            [
              "Modalverb",
              "Man muss den Patienten operieren.",
              "Der Patient muss operiert werden.",
              "Bemor operatsiya qilinishi kerak."
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Vorgangspassiv formulasi va mohiyati",
              "color": "#c084fc",
              "formula": "werden (tuslangan) + Partizip II (gap oxirida)",
              "explanation": "Majhul nisbatda (Passiv) ish-harakatni kim bajargani emas, balki harakatning o'zi va natijasi muhim bo'ladi. Bajaruvchi shaxs ko'rsatilsa 'von + Dativ', vosita bo'lsa 'durch + Akkusativ' bilan beriladi.",
              "examples": [
                {
                  "de": "Das Haus wird gebaut.",
                  "uz": "Uy qurilmoqda (Hozirgi zamon passiv)."
                },
                {
                  "de": "Das Auto wurde repariert.",
                  "uz": "Mashina ta'mirlandi (Präteritum passiv)."
                },
                {
                  "de": "Der Brief wird von mir geschrieben.",
                  "uz": "Xat men tomonimdan yozilmoqda."
                }
              ]
            },
            {
              "title": "2. Zustandspassiv (Holat passivi)",
              "color": "#00f59b",
              "formula": "sein (tuslangan) + Partizip II",
              "explanation": "Agar jarayon emas, balki tayyor natija yoki holat ifodalansa, 'sein + Partizip II' ishlatiladi.",
              "examples": [
                {
                  "de": "Das Geschäft ist geöffnet.",
                  "uz": "Do'kon ochiq (holat)."
                },
                {
                  "de": "Die Tür war geschlossen.",
                  "uz": "Eshik yopiq edi."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Die Bildung der Zeitformen des Passivs qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Passiv nisbatda harakatning o'zi markazda turadi. Eng asosiy formula: werden yordamchi fe'li shaxsga qarab tuslanadi, asosiy fe'l esa Partizip II shaklida gap oxiriga o'tadi.",
          "voiceScriptDe": "Das Gesetz wird vom Parlament verabschiedet. Das neue Museum wurde gestern feierlich eröffnet."
        },
        "vocabulary": [
          {
            "word": "werden",
            "article": "",
            "plural": "wird, wurde, geworden",
            "uz": "bo'lmoq (passiv yordamchi fe'li)",
            "example": "Das Haus wird gebaut."
          },
          {
            "word": "bauen",
            "article": "",
            "plural": "baute, gebaut",
            "uz": "qurmoq",
            "example": "Hier wird eine Brücke gebaut."
          },
          {
            "word": "schließen",
            "article": "",
            "plural": "schloss, geschlossen",
            "uz": "yopmoq",
            "example": "Die Tür wird geschlossen."
          },
          {
            "word": "öffnen",
            "article": "",
            "plural": "öffnete, geöffnet",
            "uz": "ochmoq",
            "example": "Das Fenster wird geöffnet."
          },
          {
            "word": "reparieren",
            "article": "",
            "plural": "reparierte, repariert",
            "uz": "tuzatmoq",
            "example": "Das Auto wird repariert."
          }
        ],
        "questions": [
          {
            "q": "Präsens Passivning asosiy formulasi qaysi?",
            "opts": [
              "haben + Partizip II",
              "sein + Infinitiv",
              "werden + Partizip II",
              "werden + Infinitiv"
            ],
            "ans": 2,
            "hint": "werden + Partizip II."
          },
          {
            "q": "'Das Buch ... gelesen.' Präsens Passiv uchun to'g'ri fe'lni toping:",
            "opts": [
              "wird",
              "wurde",
              "ist",
              "hat"
            ],
            "ans": 0,
            "hint": "Uchinchi shaxs birlikda: wird."
          },
          {
            "q": "Präteritum Passivda 'Das Auto ... repariert':",
            "opts": [
              "wird",
              "wurde",
              "worden",
              "geworden"
            ],
            "ans": 1,
            "hint": "Präteritumda werden -> wurde."
          },
          {
            "q": "Passiv gapda harakat bajaruvchi shaxs qaysi predlog bilan ifodalanadi?",
            "opts": [
              "mit",
              "durch",
              "von (+Dat)",
              "ohne"
            ],
            "ans": 2,
            "hint": "von + Dativ shaxs uchun ishlatiladi."
          },
          {
            "q": "'Die Tür ist geöffnet' gapida qaysi grammatik shakl qo'llangan?",
            "opts": [
              "Vorgangspassiv",
              "Zustandspassiv (Holat passivi)",
              "Aktiv Präsens",
              "Futur I"
            ],
            "ans": 1,
            "hint": "sein + Partizip II = Zustandspassiv."
          }
        ]
      },
      {
        "id": 10,
        "globalId": "B1_10",
        "level": "B1",
        "title": "Der Gebrauch des Passivs",
        "titleUz": "Passivning amaliyotda qo'llanishi va von/durch predloglari",
        "icon": "❄️",
        "color": "#c084fc",
        "xp": 50,
        "boardData": {
          "headline": "Der Gebrauch des Passivs",
          "subtitleUz": "Passivning amaliyotda qo'llanishi va von/durch predloglari",
          "tableHeaders": [
            "Zamon",
            "Aktiv Shakl",
            "Passiv Shakl (Vorgangspassiv)",
            "O'zbekcha Tarjima"
          ],
          "tableRows": [
            [
              "Präsens",
              "Der Arzt operiert den Patienten.",
              "Der Patient wird operiert.",
              "Bemor operatsiya qilinmoqda."
            ],
            [
              "Präteritum",
              "Der Arzt operierte den Patienten.",
              "Der Patient wurde operiert.",
              "Bemor operatsiya qilindi."
            ],
            [
              "Perfekt",
              "Der Arzt hat den Patienten operiert.",
              "Der Patient ist operiert worden.",
              "Bemor operatsiya qilindi (so'zlashuv)."
            ],
            [
              "Modalverb",
              "Man muss den Patienten operieren.",
              "Der Patient muss operiert werden.",
              "Bemor operatsiya qilinishi kerak."
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Vorgangspassiv formulasi va mohiyati",
              "color": "#c084fc",
              "formula": "werden (tuslangan) + Partizip II (gap oxirida)",
              "explanation": "Majhul nisbatda (Passiv) ish-harakatni kim bajargani emas, balki harakatning o'zi va natijasi muhim bo'ladi. Bajaruvchi shaxs ko'rsatilsa 'von + Dativ', vosita bo'lsa 'durch + Akkusativ' bilan beriladi.",
              "examples": [
                {
                  "de": "Das Haus wird gebaut.",
                  "uz": "Uy qurilmoqda (Hozirgi zamon passiv)."
                },
                {
                  "de": "Das Auto wurde repariert.",
                  "uz": "Mashina ta'mirlandi (Präteritum passiv)."
                },
                {
                  "de": "Der Brief wird von mir geschrieben.",
                  "uz": "Xat men tomonimdan yozilmoqda."
                }
              ]
            },
            {
              "title": "2. Zustandspassiv (Holat passivi)",
              "color": "#00f59b",
              "formula": "sein (tuslangan) + Partizip II",
              "explanation": "Agar jarayon emas, balki tayyor natija yoki holat ifodalansa, 'sein + Partizip II' ishlatiladi.",
              "examples": [
                {
                  "de": "Das Geschäft ist geöffnet.",
                  "uz": "Do'kon ochiq (holat)."
                },
                {
                  "de": "Die Tür war geschlossen.",
                  "uz": "Eshik yopiq edi."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Der Gebrauch des Passivs qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Passiv nisbatda harakatning o'zi markazda turadi. Eng asosiy formula: werden yordamchi fe'li shaxsga qarab tuslanadi, asosiy fe'l esa Partizip II shaklida gap oxiriga o'tadi.",
          "voiceScriptDe": "Das Gesetz wird vom Parlament verabschiedet. Das neue Museum wurde gestern feierlich eröffnet."
        },
        "vocabulary": [
          {
            "word": "werden",
            "article": "",
            "plural": "wird, wurde, geworden",
            "uz": "bo'lmoq (passiv yordamchi fe'li)",
            "example": "Das Haus wird gebaut."
          },
          {
            "word": "bauen",
            "article": "",
            "plural": "baute, gebaut",
            "uz": "qurmoq",
            "example": "Hier wird eine Brücke gebaut."
          },
          {
            "word": "schließen",
            "article": "",
            "plural": "schloss, geschlossen",
            "uz": "yopmoq",
            "example": "Die Tür wird geschlossen."
          },
          {
            "word": "öffnen",
            "article": "",
            "plural": "öffnete, geöffnet",
            "uz": "ochmoq",
            "example": "Das Fenster wird geöffnet."
          },
          {
            "word": "reparieren",
            "article": "",
            "plural": "reparierte, repariert",
            "uz": "tuzatmoq",
            "example": "Das Auto wird repariert."
          }
        ],
        "questions": [
          {
            "q": "Präsens Passivning asosiy formulasi qaysi?",
            "opts": [
              "haben + Partizip II",
              "sein + Infinitiv",
              "werden + Partizip II",
              "werden + Infinitiv"
            ],
            "ans": 2,
            "hint": "werden + Partizip II."
          },
          {
            "q": "'Das Buch ... gelesen.' Präsens Passiv uchun to'g'ri fe'lni toping:",
            "opts": [
              "wird",
              "wurde",
              "ist",
              "hat"
            ],
            "ans": 0,
            "hint": "Uchinchi shaxs birlikda: wird."
          },
          {
            "q": "Präteritum Passivda 'Das Auto ... repariert':",
            "opts": [
              "wird",
              "wurde",
              "worden",
              "geworden"
            ],
            "ans": 1,
            "hint": "Präteritumda werden -> wurde."
          },
          {
            "q": "Passiv gapda harakat bajaruvchi shaxs qaysi predlog bilan ifodalanadi?",
            "opts": [
              "mit",
              "durch",
              "von (+Dat)",
              "ohne"
            ],
            "ans": 2,
            "hint": "von + Dativ shaxs uchun ishlatiladi."
          },
          {
            "q": "'Die Tür ist geöffnet' gapida qaysi grammatik shakl qo'llangan?",
            "opts": [
              "Vorgangspassiv",
              "Zustandspassiv (Holat passivi)",
              "Aktiv Präsens",
              "Futur I"
            ],
            "ans": 1,
            "hint": "sein + Partizip II = Zustandspassiv."
          }
        ]
      },
      {
        "id": 11,
        "globalId": "B1_11",
        "level": "B1",
        "title": "Passiv mit Modalverben",
        "titleUz": "Passivning modal fe'llar bilan ishlatilishi",
        "icon": "🎛️",
        "color": "#ec4899",
        "xp": 50,
        "boardData": {
          "headline": "Passiv mit Modalverben",
          "subtitleUz": "Passivning modal fe'llar bilan ishlatilishi",
          "tableHeaders": [
            "Zamon",
            "Aktiv Shakl",
            "Passiv Shakl (Vorgangspassiv)",
            "O'zbekcha Tarjima"
          ],
          "tableRows": [
            [
              "Präsens",
              "Der Arzt operiert den Patienten.",
              "Der Patient wird operiert.",
              "Bemor operatsiya qilinmoqda."
            ],
            [
              "Präteritum",
              "Der Arzt operierte den Patienten.",
              "Der Patient wurde operiert.",
              "Bemor operatsiya qilindi."
            ],
            [
              "Perfekt",
              "Der Arzt hat den Patienten operiert.",
              "Der Patient ist operiert worden.",
              "Bemor operatsiya qilindi (so'zlashuv)."
            ],
            [
              "Modalverb",
              "Man muss den Patienten operieren.",
              "Der Patient muss operiert werden.",
              "Bemor operatsiya qilinishi kerak."
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Vorgangspassiv formulasi va mohiyati",
              "color": "#c084fc",
              "formula": "werden (tuslangan) + Partizip II (gap oxirida)",
              "explanation": "Majhul nisbatda (Passiv) ish-harakatni kim bajargani emas, balki harakatning o'zi va natijasi muhim bo'ladi. Bajaruvchi shaxs ko'rsatilsa 'von + Dativ', vosita bo'lsa 'durch + Akkusativ' bilan beriladi.",
              "examples": [
                {
                  "de": "Das Haus wird gebaut.",
                  "uz": "Uy qurilmoqda (Hozirgi zamon passiv)."
                },
                {
                  "de": "Das Auto wurde repariert.",
                  "uz": "Mashina ta'mirlandi (Präteritum passiv)."
                },
                {
                  "de": "Der Brief wird von mir geschrieben.",
                  "uz": "Xat men tomonimdan yozilmoqda."
                }
              ]
            },
            {
              "title": "2. Zustandspassiv (Holat passivi)",
              "color": "#00f59b",
              "formula": "sein (tuslangan) + Partizip II",
              "explanation": "Agar jarayon emas, balki tayyor natija yoki holat ifodalansa, 'sein + Partizip II' ishlatiladi.",
              "examples": [
                {
                  "de": "Das Geschäft ist geöffnet.",
                  "uz": "Do'kon ochiq (holat)."
                },
                {
                  "de": "Die Tür war geschlossen.",
                  "uz": "Eshik yopiq edi."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Passiv mit Modalverben qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Passiv nisbatda harakatning o'zi markazda turadi. Eng asosiy formula: werden yordamchi fe'li shaxsga qarab tuslanadi, asosiy fe'l esa Partizip II shaklida gap oxiriga o'tadi.",
          "voiceScriptDe": "Das Gesetz wird vom Parlament verabschiedet. Das neue Museum wurde gestern feierlich eröffnet."
        },
        "vocabulary": [
          {
            "word": "werden",
            "article": "",
            "plural": "wird, wurde, geworden",
            "uz": "bo'lmoq (passiv yordamchi fe'li)",
            "example": "Das Haus wird gebaut."
          },
          {
            "word": "bauen",
            "article": "",
            "plural": "baute, gebaut",
            "uz": "qurmoq",
            "example": "Hier wird eine Brücke gebaut."
          },
          {
            "word": "schließen",
            "article": "",
            "plural": "schloss, geschlossen",
            "uz": "yopmoq",
            "example": "Die Tür wird geschlossen."
          },
          {
            "word": "öffnen",
            "article": "",
            "plural": "öffnete, geöffnet",
            "uz": "ochmoq",
            "example": "Das Fenster wird geöffnet."
          },
          {
            "word": "reparieren",
            "article": "",
            "plural": "reparierte, repariert",
            "uz": "tuzatmoq",
            "example": "Das Auto wird repariert."
          }
        ],
        "questions": [
          {
            "q": "Präsens Passivning asosiy formulasi qaysi?",
            "opts": [
              "haben + Partizip II",
              "sein + Infinitiv",
              "werden + Partizip II",
              "werden + Infinitiv"
            ],
            "ans": 2,
            "hint": "werden + Partizip II."
          },
          {
            "q": "'Das Buch ... gelesen.' Präsens Passiv uchun to'g'ri fe'lni toping:",
            "opts": [
              "wird",
              "wurde",
              "ist",
              "hat"
            ],
            "ans": 0,
            "hint": "Uchinchi shaxs birlikda: wird."
          },
          {
            "q": "Präteritum Passivda 'Das Auto ... repariert':",
            "opts": [
              "wird",
              "wurde",
              "worden",
              "geworden"
            ],
            "ans": 1,
            "hint": "Präteritumda werden -> wurde."
          },
          {
            "q": "Passiv gapda harakat bajaruvchi shaxs qaysi predlog bilan ifodalanadi?",
            "opts": [
              "mit",
              "durch",
              "von (+Dat)",
              "ohne"
            ],
            "ans": 2,
            "hint": "von + Dativ shaxs uchun ishlatiladi."
          },
          {
            "q": "'Die Tür ist geöffnet' gapida qaysi grammatik shakl qo'llangan?",
            "opts": [
              "Vorgangspassiv",
              "Zustandspassiv (Holat passivi)",
              "Aktiv Präsens",
              "Futur I"
            ],
            "ans": 1,
            "hint": "sein + Partizip II = Zustandspassiv."
          }
        ]
      },
      {
        "id": 12,
        "globalId": "B1_12",
        "level": "B1",
        "title": "Der Konjunktiv",
        "titleUz": "Istak/shart mayli haqida umumiy tushuncha",
        "icon": "💭",
        "color": "#38bdf8",
        "xp": 50,
        "boardData": {
          "headline": "Der Konjunktiv",
          "subtitleUz": "Istak/shart mayli haqida umumiy tushuncha",
          "tableHeaders": [
            "Shakl",
            "Oddiy fe'llar",
            "sein fe'li",
            "haben fe'li",
            "Modalfe'llar"
          ],
          "tableRows": [
            [
              "Infinitiv",
              "machen / gehen",
              "sein",
              "haben",
              "können / müssen"
            ],
            [
              "Konjunktiv II",
              "würde machen / ginge",
              "wäre",
              "hätte",
              "könnte / müsste"
            ],
            [
              "Misol jumlasi",
              "Ich würde gerne reisen.",
              "Wenn ich reich wäre...",
              "Ich hätte mehr Zeit.",
              "Ich könnte dir helfen."
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Konjunktiv II: Orzu, istak va noaniq shart",
              "color": "#ec4899",
              "formula": "würde + Infinitiv YOKI wäre / hätte / könnte",
              "explanation": "Konjunktiv II haqiqatga to'g'ri kelmaydigan orzular ('Koshki edi...', 'Agar boy bo'lganimda...'), xushmuomala iltimoslar ('Yordam bera olmaysizmi?') uchun xizmat qiladi.",
              "examples": [
                {
                  "de": "Wenn ich viel Geld hätte, würde ich um die Welt reisen.",
                  "uz": "Agar menda ko'p pul bo'lganida edi, dunyo bo'ylab sayohat qilgan bo'lardim."
                },
                {
                  "de": "Könnten Sie mir bitte helfen?",
                  "uz": "Iltimos, menga yordam bera olarmidingiz?"
                },
                {
                  "de": "Ich hätte gerne einen Kaffee.",
                  "uz": "Men mamnuniyat bilan bir kofe ichgan bo'lardim (xushmuomala buyurtma)."
                }
              ]
            },
            {
              "title": "2. O'tgan zamondagi Konjunktiv II (Afsus/Armon)",
              "color": "#f59e0b",
              "formula": "wäre / hätte + Partizip II",
              "explanation": "O'tib ketgan, endi o'zgartirib bo'lmaydigan voqeaga nisbatan afsus bildirish: 'Koshki kecha kelganingda edi...'",
              "examples": [
                {
                  "de": "Wenn ich das gewusst hätte, wäre ich gekommen.",
                  "uz": "Agar buni bilganimda edi, kelgan bo'lardim."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Der Konjunktiv qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Konjunktiv II nemis tilining eng nozik va chiroyli mavzusi. U orzu-istaklar, xayoliy shartlar va yuksak xushmuomalalik ifodasi uchun ishlatiladi. Masalan: 'Ich hätte gern' yoki 'Könnten Sie'.",
          "voiceScriptDe": "Wenn ich ein Vogel wäre, flöge ich zu dir. Ich würde mich sehr freuen, Sie bald wiederzusehen."
        },
        "vocabulary": [
          {
            "word": "wäre",
            "article": "",
            "plural": "",
            "uz": "bo'lganimda/bo'lsa edi (sein Konj. II)",
            "example": "Wenn ich dort wäre."
          },
          {
            "word": "hätte",
            "article": "",
            "plural": "",
            "uz": "bo'lganida edi (haben Konj. II)",
            "example": "Ich hätte gern Zeit."
          },
          {
            "word": "könnte",
            "article": "",
            "plural": "",
            "uz": "qila olganida edi",
            "example": "Könnten Sie mir helfen?"
          },
          {
            "word": "würde",
            "article": "",
            "plural": "",
            "uz": "...gan bo'lardim",
            "example": "Ich würde Deutsch lernen."
          },
          {
            "word": "der Wunsch",
            "article": "der",
            "plural": "die Wünsche",
            "uz": "orzu, tilak",
            "example": "Mein größter Wunsch."
          }
        ],
        "questions": [
          {
            "q": "'haben' fe'lining Konjunktiv II shakli qaysi?",
            "opts": [
              "hatte",
              "hätte",
              "habe",
              "gehabt"
            ],
            "ans": 1,
            "hint": "haben -> hätte."
          },
          {
            "q": "'sein' fe'lining Konjunktiv II shakli qaysi?",
            "opts": [
              "war",
              "wäre",
              "sei",
              "gewesen"
            ],
            "ans": 1,
            "hint": "sein -> wäre."
          },
          {
            "q": "Xushmuomala iltimos: '... Sie mir bitte das Salz geben?'",
            "opts": [
              "Können",
              "Könnten",
              "Müssen",
              "Wollen"
            ],
            "ans": 1,
            "hint": "Könnten Sie bitte..."
          },
          {
            "q": "'Ich würde gern ein Auto ...' fe'l qaysi shaklda bo'ladi?",
            "opts": [
              "kaufe",
              "kaufte",
              "kaufen (Infinitiv)",
              "gekauft"
            ],
            "ans": 2,
            "hint": "würde + Infinitiv."
          },
          {
            "q": "O'tgan zamon Konjunktiv II formulasi qaysi?",
            "opts": [
              "wäre/hätte + Partizip II",
              "wird + Partizip II",
              "hatte + Infinitiv",
              "wurde + Partizip II"
            ],
            "ans": 0,
            "hint": "wäre/hätte + Partizip II."
          }
        ]
      },
      {
        "id": 13,
        "globalId": "B1_13",
        "level": "B1",
        "title": "Bildung der einfachen Zeitformen des Konjunktivs",
        "titleUz": "Konjunktiv II oddiy shakllari: wäre, hätte, würde + Infinitiv",
        "icon": "❄️",
        "color": "#00d2ff",
        "xp": 50,
        "boardData": {
          "headline": "Bildung der einfachen Zeitformen des Konjunktivs",
          "subtitleUz": "Konjunktiv II oddiy shakllari: wäre, hätte, würde + Infinitiv",
          "tableHeaders": [
            "Shakl",
            "Oddiy fe'llar",
            "sein fe'li",
            "haben fe'li",
            "Modalfe'llar"
          ],
          "tableRows": [
            [
              "Infinitiv",
              "machen / gehen",
              "sein",
              "haben",
              "können / müssen"
            ],
            [
              "Konjunktiv II",
              "würde machen / ginge",
              "wäre",
              "hätte",
              "könnte / müsste"
            ],
            [
              "Misol jumlasi",
              "Ich würde gerne reisen.",
              "Wenn ich reich wäre...",
              "Ich hätte mehr Zeit.",
              "Ich könnte dir helfen."
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Konjunktiv II: Orzu, istak va noaniq shart",
              "color": "#ec4899",
              "formula": "würde + Infinitiv YOKI wäre / hätte / könnte",
              "explanation": "Konjunktiv II haqiqatga to'g'ri kelmaydigan orzular ('Koshki edi...', 'Agar boy bo'lganimda...'), xushmuomala iltimoslar ('Yordam bera olmaysizmi?') uchun xizmat qiladi.",
              "examples": [
                {
                  "de": "Wenn ich viel Geld hätte, würde ich um die Welt reisen.",
                  "uz": "Agar menda ko'p pul bo'lganida edi, dunyo bo'ylab sayohat qilgan bo'lardim."
                },
                {
                  "de": "Könnten Sie mir bitte helfen?",
                  "uz": "Iltimos, menga yordam bera olarmidingiz?"
                },
                {
                  "de": "Ich hätte gerne einen Kaffee.",
                  "uz": "Men mamnuniyat bilan bir kofe ichgan bo'lardim (xushmuomala buyurtma)."
                }
              ]
            },
            {
              "title": "2. O'tgan zamondagi Konjunktiv II (Afsus/Armon)",
              "color": "#f59e0b",
              "formula": "wäre / hätte + Partizip II",
              "explanation": "O'tib ketgan, endi o'zgartirib bo'lmaydigan voqeaga nisbatan afsus bildirish: 'Koshki kecha kelganingda edi...'",
              "examples": [
                {
                  "de": "Wenn ich das gewusst hätte, wäre ich gekommen.",
                  "uz": "Agar buni bilganimda edi, kelgan bo'lardim."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Bildung der einfachen Zeitformen des Konjunktivs qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Konjunktiv II nemis tilining eng nozik va chiroyli mavzusi. U orzu-istaklar, xayoliy shartlar va yuksak xushmuomalalik ifodasi uchun ishlatiladi. Masalan: 'Ich hätte gern' yoki 'Könnten Sie'.",
          "voiceScriptDe": "Wenn ich ein Vogel wäre, flöge ich zu dir. Ich würde mich sehr freuen, Sie bald wiederzusehen."
        },
        "vocabulary": [
          {
            "word": "wäre",
            "article": "",
            "plural": "",
            "uz": "bo'lganimda/bo'lsa edi (sein Konj. II)",
            "example": "Wenn ich dort wäre."
          },
          {
            "word": "hätte",
            "article": "",
            "plural": "",
            "uz": "bo'lganida edi (haben Konj. II)",
            "example": "Ich hätte gern Zeit."
          },
          {
            "word": "könnte",
            "article": "",
            "plural": "",
            "uz": "qila olganida edi",
            "example": "Könnten Sie mir helfen?"
          },
          {
            "word": "würde",
            "article": "",
            "plural": "",
            "uz": "...gan bo'lardim",
            "example": "Ich würde Deutsch lernen."
          },
          {
            "word": "der Wunsch",
            "article": "der",
            "plural": "die Wünsche",
            "uz": "orzu, tilak",
            "example": "Mein größter Wunsch."
          }
        ],
        "questions": [
          {
            "q": "'haben' fe'lining Konjunktiv II shakli qaysi?",
            "opts": [
              "hatte",
              "hätte",
              "habe",
              "gehabt"
            ],
            "ans": 1,
            "hint": "haben -> hätte."
          },
          {
            "q": "'sein' fe'lining Konjunktiv II shakli qaysi?",
            "opts": [
              "war",
              "wäre",
              "sei",
              "gewesen"
            ],
            "ans": 1,
            "hint": "sein -> wäre."
          },
          {
            "q": "Xushmuomala iltimos: '... Sie mir bitte das Salz geben?'",
            "opts": [
              "Können",
              "Könnten",
              "Müssen",
              "Wollen"
            ],
            "ans": 1,
            "hint": "Könnten Sie bitte..."
          },
          {
            "q": "'Ich würde gern ein Auto ...' fe'l qaysi shaklda bo'ladi?",
            "opts": [
              "kaufe",
              "kaufte",
              "kaufen (Infinitiv)",
              "gekauft"
            ],
            "ans": 2,
            "hint": "würde + Infinitiv."
          },
          {
            "q": "O'tgan zamon Konjunktiv II formulasi qaysi?",
            "opts": [
              "wäre/hätte + Partizip II",
              "wird + Partizip II",
              "hatte + Infinitiv",
              "wurde + Partizip II"
            ],
            "ans": 0,
            "hint": "wäre/hätte + Partizip II."
          }
        ]
      },
      {
        "id": 14,
        "globalId": "B1_14",
        "level": "B1",
        "title": "Bildung der zusammengesetzten Zeitformen des Konjunktivs",
        "titleUz": "O'tgan zamon Konjunktiv II: wäre/hätte + Partizip II",
        "icon": "❄️",
        "color": "#00f59b",
        "xp": 50,
        "boardData": {
          "headline": "Bildung der zusammengesetzten Zeitformen des Konjunktivs",
          "subtitleUz": "O'tgan zamon Konjunktiv II: wäre/hätte + Partizip II",
          "tableHeaders": [
            "Shakl",
            "Oddiy fe'llar",
            "sein fe'li",
            "haben fe'li",
            "Modalfe'llar"
          ],
          "tableRows": [
            [
              "Infinitiv",
              "machen / gehen",
              "sein",
              "haben",
              "können / müssen"
            ],
            [
              "Konjunktiv II",
              "würde machen / ginge",
              "wäre",
              "hätte",
              "könnte / müsste"
            ],
            [
              "Misol jumlasi",
              "Ich würde gerne reisen.",
              "Wenn ich reich wäre...",
              "Ich hätte mehr Zeit.",
              "Ich könnte dir helfen."
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Konjunktiv II: Orzu, istak va noaniq shart",
              "color": "#ec4899",
              "formula": "würde + Infinitiv YOKI wäre / hätte / könnte",
              "explanation": "Konjunktiv II haqiqatga to'g'ri kelmaydigan orzular ('Koshki edi...', 'Agar boy bo'lganimda...'), xushmuomala iltimoslar ('Yordam bera olmaysizmi?') uchun xizmat qiladi.",
              "examples": [
                {
                  "de": "Wenn ich viel Geld hätte, würde ich um die Welt reisen.",
                  "uz": "Agar menda ko'p pul bo'lganida edi, dunyo bo'ylab sayohat qilgan bo'lardim."
                },
                {
                  "de": "Könnten Sie mir bitte helfen?",
                  "uz": "Iltimos, menga yordam bera olarmidingiz?"
                },
                {
                  "de": "Ich hätte gerne einen Kaffee.",
                  "uz": "Men mamnuniyat bilan bir kofe ichgan bo'lardim (xushmuomala buyurtma)."
                }
              ]
            },
            {
              "title": "2. O'tgan zamondagi Konjunktiv II (Afsus/Armon)",
              "color": "#f59e0b",
              "formula": "wäre / hätte + Partizip II",
              "explanation": "O'tib ketgan, endi o'zgartirib bo'lmaydigan voqeaga nisbatan afsus bildirish: 'Koshki kecha kelganingda edi...'",
              "examples": [
                {
                  "de": "Wenn ich das gewusst hätte, wäre ich gekommen.",
                  "uz": "Agar buni bilganimda edi, kelgan bo'lardim."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Bildung der zusammengesetzten Zeitformen des Konjunktivs qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Konjunktiv II nemis tilining eng nozik va chiroyli mavzusi. U orzu-istaklar, xayoliy shartlar va yuksak xushmuomalalik ifodasi uchun ishlatiladi. Masalan: 'Ich hätte gern' yoki 'Könnten Sie'.",
          "voiceScriptDe": "Wenn ich ein Vogel wäre, flöge ich zu dir. Ich würde mich sehr freuen, Sie bald wiederzusehen."
        },
        "vocabulary": [
          {
            "word": "wäre",
            "article": "",
            "plural": "",
            "uz": "bo'lganimda/bo'lsa edi (sein Konj. II)",
            "example": "Wenn ich dort wäre."
          },
          {
            "word": "hätte",
            "article": "",
            "plural": "",
            "uz": "bo'lganida edi (haben Konj. II)",
            "example": "Ich hätte gern Zeit."
          },
          {
            "word": "könnte",
            "article": "",
            "plural": "",
            "uz": "qila olganida edi",
            "example": "Könnten Sie mir helfen?"
          },
          {
            "word": "würde",
            "article": "",
            "plural": "",
            "uz": "...gan bo'lardim",
            "example": "Ich würde Deutsch lernen."
          },
          {
            "word": "der Wunsch",
            "article": "der",
            "plural": "die Wünsche",
            "uz": "orzu, tilak",
            "example": "Mein größter Wunsch."
          }
        ],
        "questions": [
          {
            "q": "'haben' fe'lining Konjunktiv II shakli qaysi?",
            "opts": [
              "hatte",
              "hätte",
              "habe",
              "gehabt"
            ],
            "ans": 1,
            "hint": "haben -> hätte."
          },
          {
            "q": "'sein' fe'lining Konjunktiv II shakli qaysi?",
            "opts": [
              "war",
              "wäre",
              "sei",
              "gewesen"
            ],
            "ans": 1,
            "hint": "sein -> wäre."
          },
          {
            "q": "Xushmuomala iltimos: '... Sie mir bitte das Salz geben?'",
            "opts": [
              "Können",
              "Könnten",
              "Müssen",
              "Wollen"
            ],
            "ans": 1,
            "hint": "Könnten Sie bitte..."
          },
          {
            "q": "'Ich würde gern ein Auto ...' fe'l qaysi shaklda bo'ladi?",
            "opts": [
              "kaufe",
              "kaufte",
              "kaufen (Infinitiv)",
              "gekauft"
            ],
            "ans": 2,
            "hint": "würde + Infinitiv."
          },
          {
            "q": "O'tgan zamon Konjunktiv II formulasi qaysi?",
            "opts": [
              "wäre/hätte + Partizip II",
              "wird + Partizip II",
              "hatte + Infinitiv",
              "wurde + Partizip II"
            ],
            "ans": 0,
            "hint": "wäre/hätte + Partizip II."
          }
        ]
      },
      {
        "id": 15,
        "globalId": "B1_15",
        "level": "B1",
        "title": "Der Gebrauch der Zeitformen des Konjunktivs (die präsentalen Zeitformen)",
        "titleUz": "Hozirgi zamon istak va xushmuomalalik",
        "icon": "❄️",
        "color": "#f59e0b",
        "xp": 50,
        "boardData": {
          "headline": "Der Gebrauch der Zeitformen des Konjunktivs (die präsentalen Zeitformen)",
          "subtitleUz": "Hozirgi zamon istak va xushmuomalalik",
          "tableHeaders": [
            "Shakl",
            "Oddiy fe'llar",
            "sein fe'li",
            "haben fe'li",
            "Modalfe'llar"
          ],
          "tableRows": [
            [
              "Infinitiv",
              "machen / gehen",
              "sein",
              "haben",
              "können / müssen"
            ],
            [
              "Konjunktiv II",
              "würde machen / ginge",
              "wäre",
              "hätte",
              "könnte / müsste"
            ],
            [
              "Misol jumlasi",
              "Ich würde gerne reisen.",
              "Wenn ich reich wäre...",
              "Ich hätte mehr Zeit.",
              "Ich könnte dir helfen."
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Konjunktiv II: Orzu, istak va noaniq shart",
              "color": "#ec4899",
              "formula": "würde + Infinitiv YOKI wäre / hätte / könnte",
              "explanation": "Konjunktiv II haqiqatga to'g'ri kelmaydigan orzular ('Koshki edi...', 'Agar boy bo'lganimda...'), xushmuomala iltimoslar ('Yordam bera olmaysizmi?') uchun xizmat qiladi.",
              "examples": [
                {
                  "de": "Wenn ich viel Geld hätte, würde ich um die Welt reisen.",
                  "uz": "Agar menda ko'p pul bo'lganida edi, dunyo bo'ylab sayohat qilgan bo'lardim."
                },
                {
                  "de": "Könnten Sie mir bitte helfen?",
                  "uz": "Iltimos, menga yordam bera olarmidingiz?"
                },
                {
                  "de": "Ich hätte gerne einen Kaffee.",
                  "uz": "Men mamnuniyat bilan bir kofe ichgan bo'lardim (xushmuomala buyurtma)."
                }
              ]
            },
            {
              "title": "2. O'tgan zamondagi Konjunktiv II (Afsus/Armon)",
              "color": "#f59e0b",
              "formula": "wäre / hätte + Partizip II",
              "explanation": "O'tib ketgan, endi o'zgartirib bo'lmaydigan voqeaga nisbatan afsus bildirish: 'Koshki kecha kelganingda edi...'",
              "examples": [
                {
                  "de": "Wenn ich das gewusst hätte, wäre ich gekommen.",
                  "uz": "Agar buni bilganimda edi, kelgan bo'lardim."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Der Gebrauch der Zeitformen des Konjunktivs (die präsentalen Zeitformen) qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Konjunktiv II nemis tilining eng nozik va chiroyli mavzusi. U orzu-istaklar, xayoliy shartlar va yuksak xushmuomalalik ifodasi uchun ishlatiladi. Masalan: 'Ich hätte gern' yoki 'Könnten Sie'.",
          "voiceScriptDe": "Wenn ich ein Vogel wäre, flöge ich zu dir. Ich würde mich sehr freuen, Sie bald wiederzusehen."
        },
        "vocabulary": [
          {
            "word": "wäre",
            "article": "",
            "plural": "",
            "uz": "bo'lganimda/bo'lsa edi (sein Konj. II)",
            "example": "Wenn ich dort wäre."
          },
          {
            "word": "hätte",
            "article": "",
            "plural": "",
            "uz": "bo'lganida edi (haben Konj. II)",
            "example": "Ich hätte gern Zeit."
          },
          {
            "word": "könnte",
            "article": "",
            "plural": "",
            "uz": "qila olganida edi",
            "example": "Könnten Sie mir helfen?"
          },
          {
            "word": "würde",
            "article": "",
            "plural": "",
            "uz": "...gan bo'lardim",
            "example": "Ich würde Deutsch lernen."
          },
          {
            "word": "der Wunsch",
            "article": "der",
            "plural": "die Wünsche",
            "uz": "orzu, tilak",
            "example": "Mein größter Wunsch."
          }
        ],
        "questions": [
          {
            "q": "'haben' fe'lining Konjunktiv II shakli qaysi?",
            "opts": [
              "hatte",
              "hätte",
              "habe",
              "gehabt"
            ],
            "ans": 1,
            "hint": "haben -> hätte."
          },
          {
            "q": "'sein' fe'lining Konjunktiv II shakli qaysi?",
            "opts": [
              "war",
              "wäre",
              "sei",
              "gewesen"
            ],
            "ans": 1,
            "hint": "sein -> wäre."
          },
          {
            "q": "Xushmuomala iltimos: '... Sie mir bitte das Salz geben?'",
            "opts": [
              "Können",
              "Könnten",
              "Müssen",
              "Wollen"
            ],
            "ans": 1,
            "hint": "Könnten Sie bitte..."
          },
          {
            "q": "'Ich würde gern ein Auto ...' fe'l qaysi shaklda bo'ladi?",
            "opts": [
              "kaufe",
              "kaufte",
              "kaufen (Infinitiv)",
              "gekauft"
            ],
            "ans": 2,
            "hint": "würde + Infinitiv."
          },
          {
            "q": "O'tgan zamon Konjunktiv II formulasi qaysi?",
            "opts": [
              "wäre/hätte + Partizip II",
              "wird + Partizip II",
              "hatte + Infinitiv",
              "wurde + Partizip II"
            ],
            "ans": 0,
            "hint": "wäre/hätte + Partizip II."
          }
        ]
      },
      {
        "id": 16,
        "globalId": "B1_16",
        "level": "B1",
        "title": "Die präteritalen Zeitformen des Konjunktivs",
        "titleUz": "O'tmishdagi amalga oshmagan shart va afsus",
        "icon": "❄️",
        "color": "#c084fc",
        "xp": 50,
        "boardData": {
          "headline": "Die präteritalen Zeitformen des Konjunktivs",
          "subtitleUz": "O'tmishdagi amalga oshmagan shart va afsus",
          "tableHeaders": [
            "Shakl",
            "Oddiy fe'llar",
            "sein fe'li",
            "haben fe'li",
            "Modalfe'llar"
          ],
          "tableRows": [
            [
              "Infinitiv",
              "machen / gehen",
              "sein",
              "haben",
              "können / müssen"
            ],
            [
              "Konjunktiv II",
              "würde machen / ginge",
              "wäre",
              "hätte",
              "könnte / müsste"
            ],
            [
              "Misol jumlasi",
              "Ich würde gerne reisen.",
              "Wenn ich reich wäre...",
              "Ich hätte mehr Zeit.",
              "Ich könnte dir helfen."
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Konjunktiv II: Orzu, istak va noaniq shart",
              "color": "#ec4899",
              "formula": "würde + Infinitiv YOKI wäre / hätte / könnte",
              "explanation": "Konjunktiv II haqiqatga to'g'ri kelmaydigan orzular ('Koshki edi...', 'Agar boy bo'lganimda...'), xushmuomala iltimoslar ('Yordam bera olmaysizmi?') uchun xizmat qiladi.",
              "examples": [
                {
                  "de": "Wenn ich viel Geld hätte, würde ich um die Welt reisen.",
                  "uz": "Agar menda ko'p pul bo'lganida edi, dunyo bo'ylab sayohat qilgan bo'lardim."
                },
                {
                  "de": "Könnten Sie mir bitte helfen?",
                  "uz": "Iltimos, menga yordam bera olarmidingiz?"
                },
                {
                  "de": "Ich hätte gerne einen Kaffee.",
                  "uz": "Men mamnuniyat bilan bir kofe ichgan bo'lardim (xushmuomala buyurtma)."
                }
              ]
            },
            {
              "title": "2. O'tgan zamondagi Konjunktiv II (Afsus/Armon)",
              "color": "#f59e0b",
              "formula": "wäre / hätte + Partizip II",
              "explanation": "O'tib ketgan, endi o'zgartirib bo'lmaydigan voqeaga nisbatan afsus bildirish: 'Koshki kecha kelganingda edi...'",
              "examples": [
                {
                  "de": "Wenn ich das gewusst hätte, wäre ich gekommen.",
                  "uz": "Agar buni bilganimda edi, kelgan bo'lardim."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Die präteritalen Zeitformen des Konjunktivs qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Konjunktiv II nemis tilining eng nozik va chiroyli mavzusi. U orzu-istaklar, xayoliy shartlar va yuksak xushmuomalalik ifodasi uchun ishlatiladi. Masalan: 'Ich hätte gern' yoki 'Könnten Sie'.",
          "voiceScriptDe": "Wenn ich ein Vogel wäre, flöge ich zu dir. Ich würde mich sehr freuen, Sie bald wiederzusehen."
        },
        "vocabulary": [
          {
            "word": "wäre",
            "article": "",
            "plural": "",
            "uz": "bo'lganimda/bo'lsa edi (sein Konj. II)",
            "example": "Wenn ich dort wäre."
          },
          {
            "word": "hätte",
            "article": "",
            "plural": "",
            "uz": "bo'lganida edi (haben Konj. II)",
            "example": "Ich hätte gern Zeit."
          },
          {
            "word": "könnte",
            "article": "",
            "plural": "",
            "uz": "qila olganida edi",
            "example": "Könnten Sie mir helfen?"
          },
          {
            "word": "würde",
            "article": "",
            "plural": "",
            "uz": "...gan bo'lardim",
            "example": "Ich würde Deutsch lernen."
          },
          {
            "word": "der Wunsch",
            "article": "der",
            "plural": "die Wünsche",
            "uz": "orzu, tilak",
            "example": "Mein größter Wunsch."
          }
        ],
        "questions": [
          {
            "q": "'haben' fe'lining Konjunktiv II shakli qaysi?",
            "opts": [
              "hatte",
              "hätte",
              "habe",
              "gehabt"
            ],
            "ans": 1,
            "hint": "haben -> hätte."
          },
          {
            "q": "'sein' fe'lining Konjunktiv II shakli qaysi?",
            "opts": [
              "war",
              "wäre",
              "sei",
              "gewesen"
            ],
            "ans": 1,
            "hint": "sein -> wäre."
          },
          {
            "q": "Xushmuomala iltimos: '... Sie mir bitte das Salz geben?'",
            "opts": [
              "Können",
              "Könnten",
              "Müssen",
              "Wollen"
            ],
            "ans": 1,
            "hint": "Könnten Sie bitte..."
          },
          {
            "q": "'Ich würde gern ein Auto ...' fe'l qaysi shaklda bo'ladi?",
            "opts": [
              "kaufe",
              "kaufte",
              "kaufen (Infinitiv)",
              "gekauft"
            ],
            "ans": 2,
            "hint": "würde + Infinitiv."
          },
          {
            "q": "O'tgan zamon Konjunktiv II formulasi qaysi?",
            "opts": [
              "wäre/hätte + Partizip II",
              "wird + Partizip II",
              "hatte + Infinitiv",
              "wurde + Partizip II"
            ],
            "ans": 0,
            "hint": "wäre/hätte + Partizip II."
          }
        ]
      },
      {
        "id": 17,
        "globalId": "B1_17",
        "level": "B1",
        "title": "Die Präpositionen mit dem Genitiv",
        "titleUz": "Genitiv predloglari: während, wegen, trotz, (an)statt",
        "icon": "📍",
        "color": "#ec4899",
        "xp": 50,
        "boardData": {
          "headline": "Die Präpositionen mit dem Genitiv",
          "subtitleUz": "Genitiv predloglari: während, wegen, trotz, (an)statt",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Die Präpositionen mit dem Genitiv asoslari",
              "Das Beispiel zu Die Präpositionen mit dem Genitiv",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Die Präpositionen mit dem Genitiv",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Die Präpositionen mit dem Genitiv — Nazariy Asoslar va Qoidalar",
              "color": "#ec4899",
              "formula": "Struktur: Die Präpositionen mit dem Genitiv ➔ Aniq grammatik tizim",
              "explanation": "Genitiv predloglari: während, wegen, trotz, (an)statt. Nemis tilining B1 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Die Präpositionen mit dem Genitiv.",
                  "uz": "Bu yerda Die Präpositionen mit dem Genitiv bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Die Präpositionen mit dem Genitiv qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Die Präpositionen mit dem Genitiv mavzusini batafsil o'rganamiz. Genitiv predloglari: während, wegen, trotz, (an)statt. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Die Präpositionen mit dem Genitiv. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Die Präpositionen mit dem Genitiv' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida B1 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 18,
        "globalId": "B1_18",
        "level": "B1",
        "title": "Die Rektion der Verben mit und ohne Präposition",
        "titleUz": "Fe'llarning predloglar bilan boshqaruvi: warten auf, denken an...",
        "icon": "📍",
        "color": "#38bdf8",
        "xp": 50,
        "boardData": {
          "headline": "Die Rektion der Verben mit und ohne Präposition",
          "subtitleUz": "Fe'llarning predloglar bilan boshqaruvi: warten auf, denken an...",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Die Rektion der Verben mit und ohne Präposition asoslari",
              "Das Beispiel zu Die Rektion der Verben mit und ohne Präposition",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Die Rektion der Verben mit und ohne Präposition",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Die Rektion der Verben mit und ohne Präposition — Nazariy Asoslar va Qoidalar",
              "color": "#38bdf8",
              "formula": "Struktur: Die Rektion der Verben mit und ohne Präposition ➔ Aniq grammatik tizim",
              "explanation": "Fe'llarning predloglar bilan boshqaruvi: warten auf, denken an.... Nemis tilining B1 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Die Rektion der Verben mit und ohne Präposition.",
                  "uz": "Bu yerda Die Rektion der Verben mit und ohne Präposition bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Die Rektion der Verben mit und ohne Präposition qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Die Rektion der Verben mit und ohne Präposition mavzusini batafsil o'rganamiz. Fe'llarning predloglar bilan boshqaruvi: warten auf, denken an.... Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Die Rektion der Verben mit und ohne Präposition. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Die Rektion der Verben mit und ohne Präposition' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida B1 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 19,
        "globalId": "B1_19",
        "level": "B1",
        "title": "Undeklinierbare Adjektive",
        "titleUz": "Turlanmaydigan sifatlar: rosa, lila, prima, shahar nomlari -er bilan",
        "icon": "🎨",
        "color": "#00d2ff",
        "xp": 50,
        "boardData": {
          "headline": "Undeklinierbare Adjektive",
          "subtitleUz": "Turlanmaydigan sifatlar: rosa, lila, prima, shahar nomlari -er bilan",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Undeklinierbare Adjektive asoslari",
              "Das Beispiel zu Undeklinierbare Adjektive",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Undeklinierbare Adjektive",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Undeklinierbare Adjektive — Nazariy Asoslar va Qoidalar",
              "color": "#00d2ff",
              "formula": "Struktur: Undeklinierbare Adjektive ➔ Aniq grammatik tizim",
              "explanation": "Turlanmaydigan sifatlar: rosa, lila, prima, shahar nomlari -er bilan. Nemis tilining B1 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Undeklinierbare Adjektive.",
                  "uz": "Bu yerda Undeklinierbare Adjektive bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Undeklinierbare Adjektive qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Undeklinierbare Adjektive mavzusini batafsil o'rganamiz. Turlanmaydigan sifatlar: rosa, lila, prima, shahar nomlari -er bilan. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Undeklinierbare Adjektive. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Undeklinierbare Adjektive' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida B1 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 20,
        "globalId": "B1_20",
        "level": "B1",
        "title": "Die Deklination der substantivierten Adjektive",
        "titleUz": "Otlashgan sifatlarning turlanishi: der Deutsche, ein Deutscher, etwas Gutes",
        "icon": "🎨",
        "color": "#00f59b",
        "xp": 50,
        "boardData": {
          "headline": "Die Deklination der substantivierten Adjektive",
          "subtitleUz": "Otlashgan sifatlarning turlanishi: der Deutsche, ein Deutscher, etwas Gutes",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Die Deklination der substantivierten Adjektive asoslari",
              "Das Beispiel zu Die Deklination der substantivierten Adjektive",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Die Deklination der substantivierten Adjektive",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Die Deklination der substantivierten Adjektive — Nazariy Asoslar va Qoidalar",
              "color": "#00f59b",
              "formula": "Struktur: Die Deklination der substantivierten Adjektive ➔ Aniq grammatik tizim",
              "explanation": "Otlashgan sifatlarning turlanishi: der Deutsche, ein Deutscher, etwas Gutes. Nemis tilining B1 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Die Deklination der substantivierten Adjektive.",
                  "uz": "Bu yerda Die Deklination der substantivierten Adjektive bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Die Deklination der substantivierten Adjektive qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Die Deklination der substantivierten Adjektive mavzusini batafsil o'rganamiz. Otlashgan sifatlarning turlanishi: der Deutsche, ein Deutscher, etwas Gutes. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Die Deklination der substantivierten Adjektive. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Die Deklination der substantivierten Adjektive' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida B1 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 21,
        "globalId": "B1_21",
        "level": "B1",
        "title": "Die Pronominaladverbien",
        "titleUz": "Olmoshli ravishlar: worauf/darauf, wovon/davon",
        "icon": "🇩🇪",
        "color": "#f59e0b",
        "xp": 50,
        "boardData": {
          "headline": "Die Pronominaladverbien",
          "subtitleUz": "Olmoshli ravishlar: worauf/darauf, wovon/davon",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Die Pronominaladverbien asoslari",
              "Das Beispiel zu Die Pronominaladverbien",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Die Pronominaladverbien",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Die Pronominaladverbien — Nazariy Asoslar va Qoidalar",
              "color": "#f59e0b",
              "formula": "Struktur: Die Pronominaladverbien ➔ Aniq grammatik tizim",
              "explanation": "Olmoshli ravishlar: worauf/darauf, wovon/davon. Nemis tilining B1 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Die Pronominaladverbien.",
                  "uz": "Bu yerda Die Pronominaladverbien bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Die Pronominaladverbien qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Die Pronominaladverbien mavzusini batafsil o'rganamiz. Olmoshli ravishlar: worauf/darauf, wovon/davon. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Die Pronominaladverbien. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Die Pronominaladverbien' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida B1 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 22,
        "globalId": "B1_22",
        "level": "B1",
        "title": "Die Attributsätze",
        "titleUz": "Aniqlashuvchi ergash gaplar: der, die, das, dessen, deren nisbiy olmoshlari bilan",
        "icon": "📐",
        "color": "#c084fc",
        "xp": 50,
        "boardData": {
          "headline": "Die Attributsätze",
          "subtitleUz": "Aniqlashuvchi ergash gaplar: der, die, das, dessen, deren nisbiy olmoshlari bilan",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Die Attributsätze asoslari",
              "Das Beispiel zu Die Attributsätze",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Die Attributsätze",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Die Attributsätze — Nazariy Asoslar va Qoidalar",
              "color": "#c084fc",
              "formula": "Struktur: Die Attributsätze ➔ Aniq grammatik tizim",
              "explanation": "Aniqlashuvchi ergash gaplar: der, die, das, dessen, deren nisbiy olmoshlari bilan. Nemis tilining B1 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Die Attributsätze.",
                  "uz": "Bu yerda Die Attributsätze bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Die Attributsätze qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Die Attributsätze mavzusini batafsil o'rganamiz. Aniqlashuvchi ergash gaplar: der, die, das, dessen, deren nisbiy olmoshlari bilan. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Die Attributsätze. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Die Attributsätze' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida B1 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 23,
        "globalId": "B1_23",
        "level": "B1",
        "title": "Die Temporalsätze",
        "titleUz": "Vaqt ergash gaplar: wenn, als, während, bevor, nachdem",
        "icon": "⏳",
        "color": "#ec4899",
        "xp": 50,
        "boardData": {
          "headline": "Die Temporalsätze",
          "subtitleUz": "Vaqt ergash gaplar: wenn, als, während, bevor, nachdem",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Die Temporalsätze asoslari",
              "Das Beispiel zu Die Temporalsätze",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Die Temporalsätze",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Die Temporalsätze — Nazariy Asoslar va Qoidalar",
              "color": "#ec4899",
              "formula": "Struktur: Die Temporalsätze ➔ Aniq grammatik tizim",
              "explanation": "Vaqt ergash gaplar: wenn, als, während, bevor, nachdem. Nemis tilining B1 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Die Temporalsätze.",
                  "uz": "Bu yerda Die Temporalsätze bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Die Temporalsätze qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Die Temporalsätze mavzusini batafsil o'rganamiz. Vaqt ergash gaplar: wenn, als, während, bevor, nachdem. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Die Temporalsätze. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Die Temporalsätze' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida B1 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 24,
        "globalId": "B1_24",
        "level": "B1",
        "title": "Die Finalsätze",
        "titleUz": "Maqsad ergash gaplar: damit va um...zu",
        "icon": "🎯",
        "color": "#38bdf8",
        "xp": 50,
        "boardData": {
          "headline": "Die Finalsätze",
          "subtitleUz": "Maqsad ergash gaplar: damit va um...zu",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Die Finalsätze asoslari",
              "Das Beispiel zu Die Finalsätze",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Die Finalsätze",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Die Finalsätze — Nazariy Asoslar va Qoidalar",
              "color": "#38bdf8",
              "formula": "Struktur: Die Finalsätze ➔ Aniq grammatik tizim",
              "explanation": "Maqsad ergash gaplar: damit va um...zu. Nemis tilining B1 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Die Finalsätze.",
                  "uz": "Bu yerda Die Finalsätze bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Die Finalsätze qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Die Finalsätze mavzusini batafsil o'rganamiz. Maqsad ergash gaplar: damit va um...zu. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Die Finalsätze. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Die Finalsätze' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida B1 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      }
    ]
  },
  "B2": {
    "title": "B2 — MITTELSTUFE II (Professional nemis tili)",
    "desc": "Yuqori daraja: Kengaytirilgan aniqlovchilar, Zustandspassiv, Konjunktiv I va murakkab ilmiy grammatika.",
    "icon": "🎓",
    "color": "#c084fc",
    "badge": "B2 Nemis tili mutaxassisi",
    "topics": [
      {
        "id": 1,
        "globalId": "B2_1",
        "level": "B2",
        "title": "Das erweiterte Attribut",
        "titleUz": "Kengaytirilgan aniqlovchi: Partizipialkonstruktionen",
        "icon": "📐",
        "color": "#00d2ff",
        "xp": 50,
        "boardData": {
          "headline": "Das erweiterte Attribut",
          "subtitleUz": "Kengaytirilgan aniqlovchi: Partizipialkonstruktionen",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Das erweiterte Attribut asoslari",
              "Das Beispiel zu Das erweiterte Attribut",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Das erweiterte Attribut",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Das erweiterte Attribut — Nazariy Asoslar va Qoidalar",
              "color": "#00d2ff",
              "formula": "Struktur: Das erweiterte Attribut ➔ Aniq grammatik tizim",
              "explanation": "Kengaytirilgan aniqlovchi: Partizipialkonstruktionen. Nemis tilining B2 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Das erweiterte Attribut.",
                  "uz": "Bu yerda Das erweiterte Attribut bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Das erweiterte Attribut qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Das erweiterte Attribut mavzusini batafsil o'rganamiz. Kengaytirilgan aniqlovchi: Partizipialkonstruktionen. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Das erweiterte Attribut. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Das erweiterte Attribut' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida B2 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 2,
        "globalId": "B2_2",
        "level": "B2",
        "title": "Die substantivierten Partizipien",
        "titleUz": "Otlashgan sifatdoshlar: der Reisende, die Studierenden",
        "icon": "🧩",
        "color": "#00f59b",
        "xp": 50,
        "boardData": {
          "headline": "Die substantivierten Partizipien",
          "subtitleUz": "Otlashgan sifatdoshlar: der Reisende, die Studierenden",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Die substantivierten Partizipien asoslari",
              "Das Beispiel zu Die substantivierten Partizipien",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Die substantivierten Partizipien",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Die substantivierten Partizipien — Nazariy Asoslar va Qoidalar",
              "color": "#00f59b",
              "formula": "Struktur: Die substantivierten Partizipien ➔ Aniq grammatik tizim",
              "explanation": "Otlashgan sifatdoshlar: der Reisende, die Studierenden. Nemis tilining B2 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Die substantivierten Partizipien.",
                  "uz": "Bu yerda Die substantivierten Partizipien bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Die substantivierten Partizipien qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Die substantivierten Partizipien mavzusini batafsil o'rganamiz. Otlashgan sifatdoshlar: der Reisende, die Studierenden. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Die substantivierten Partizipien. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Die substantivierten Partizipien' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida B2 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 3,
        "globalId": "B2_3",
        "level": "B2",
        "title": "Die substantivierten Partizipien (II)",
        "titleUz": "Otlashgan sifatdoshlar (chuqurlashtirilgan tahlil va kontekst)",
        "icon": "🧩",
        "color": "#f59e0b",
        "xp": 50,
        "boardData": {
          "headline": "Die substantivierten Partizipien (II)",
          "subtitleUz": "Otlashgan sifatdoshlar (chuqurlashtirilgan tahlil va kontekst)",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Die substantivierten Partizipien (II) asoslari",
              "Das Beispiel zu Die substantivierten Partizipien (II)",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Die substantivierten Partizipien (II)",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Die substantivierten Partizipien (II) — Nazariy Asoslar va Qoidalar",
              "color": "#f59e0b",
              "formula": "Struktur: Die substantivierten Partizipien (II) ➔ Aniq grammatik tizim",
              "explanation": "Otlashgan sifatdoshlar (chuqurlashtirilgan tahlil va kontekst). Nemis tilining B2 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Die substantivierten Partizipien (II).",
                  "uz": "Bu yerda Die substantivierten Partizipien (II) bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Die substantivierten Partizipien (II) qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Die substantivierten Partizipien (II) mavzusini batafsil o'rganamiz. Otlashgan sifatdoshlar (chuqurlashtirilgan tahlil va kontekst). Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Die substantivierten Partizipien (II). Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Die substantivierten Partizipien (II)' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida B2 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 4,
        "globalId": "B2_4",
        "level": "B2",
        "title": "Das unpersönliche Passiv",
        "titleUz": "Shaxssiz majhul nisbat: Es wird getanzt / Hier wird nicht geraucht",
        "icon": "⚙️",
        "color": "#c084fc",
        "xp": 50,
        "boardData": {
          "headline": "Das unpersönliche Passiv",
          "subtitleUz": "Shaxssiz majhul nisbat: Es wird getanzt / Hier wird nicht geraucht",
          "tableHeaders": [
            "Zamon",
            "Aktiv Shakl",
            "Passiv Shakl (Vorgangspassiv)",
            "O'zbekcha Tarjima"
          ],
          "tableRows": [
            [
              "Präsens",
              "Der Arzt operiert den Patienten.",
              "Der Patient wird operiert.",
              "Bemor operatsiya qilinmoqda."
            ],
            [
              "Präteritum",
              "Der Arzt operierte den Patienten.",
              "Der Patient wurde operiert.",
              "Bemor operatsiya qilindi."
            ],
            [
              "Perfekt",
              "Der Arzt hat den Patienten operiert.",
              "Der Patient ist operiert worden.",
              "Bemor operatsiya qilindi (so'zlashuv)."
            ],
            [
              "Modalverb",
              "Man muss den Patienten operieren.",
              "Der Patient muss operiert werden.",
              "Bemor operatsiya qilinishi kerak."
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Vorgangspassiv formulasi va mohiyati",
              "color": "#c084fc",
              "formula": "werden (tuslangan) + Partizip II (gap oxirida)",
              "explanation": "Majhul nisbatda (Passiv) ish-harakatni kim bajargani emas, balki harakatning o'zi va natijasi muhim bo'ladi. Bajaruvchi shaxs ko'rsatilsa 'von + Dativ', vosita bo'lsa 'durch + Akkusativ' bilan beriladi.",
              "examples": [
                {
                  "de": "Das Haus wird gebaut.",
                  "uz": "Uy qurilmoqda (Hozirgi zamon passiv)."
                },
                {
                  "de": "Das Auto wurde repariert.",
                  "uz": "Mashina ta'mirlandi (Präteritum passiv)."
                },
                {
                  "de": "Der Brief wird von mir geschrieben.",
                  "uz": "Xat men tomonimdan yozilmoqda."
                }
              ]
            },
            {
              "title": "2. Zustandspassiv (Holat passivi)",
              "color": "#00f59b",
              "formula": "sein (tuslangan) + Partizip II",
              "explanation": "Agar jarayon emas, balki tayyor natija yoki holat ifodalansa, 'sein + Partizip II' ishlatiladi.",
              "examples": [
                {
                  "de": "Das Geschäft ist geöffnet.",
                  "uz": "Do'kon ochiq (holat)."
                },
                {
                  "de": "Die Tür war geschlossen.",
                  "uz": "Eshik yopiq edi."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Das unpersönliche Passiv qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Passiv nisbatda harakatning o'zi markazda turadi. Eng asosiy formula: werden yordamchi fe'li shaxsga qarab tuslanadi, asosiy fe'l esa Partizip II shaklida gap oxiriga o'tadi.",
          "voiceScriptDe": "Das Gesetz wird vom Parlament verabschiedet. Das neue Museum wurde gestern feierlich eröffnet."
        },
        "vocabulary": [
          {
            "word": "werden",
            "article": "",
            "plural": "wird, wurde, geworden",
            "uz": "bo'lmoq (passiv yordamchi fe'li)",
            "example": "Das Haus wird gebaut."
          },
          {
            "word": "bauen",
            "article": "",
            "plural": "baute, gebaut",
            "uz": "qurmoq",
            "example": "Hier wird eine Brücke gebaut."
          },
          {
            "word": "schließen",
            "article": "",
            "plural": "schloss, geschlossen",
            "uz": "yopmoq",
            "example": "Die Tür wird geschlossen."
          },
          {
            "word": "öffnen",
            "article": "",
            "plural": "öffnete, geöffnet",
            "uz": "ochmoq",
            "example": "Das Fenster wird geöffnet."
          },
          {
            "word": "reparieren",
            "article": "",
            "plural": "reparierte, repariert",
            "uz": "tuzatmoq",
            "example": "Das Auto wird repariert."
          }
        ],
        "questions": [
          {
            "q": "Präsens Passivning asosiy formulasi qaysi?",
            "opts": [
              "haben + Partizip II",
              "sein + Infinitiv",
              "werden + Partizip II",
              "werden + Infinitiv"
            ],
            "ans": 2,
            "hint": "werden + Partizip II."
          },
          {
            "q": "'Das Buch ... gelesen.' Präsens Passiv uchun to'g'ri fe'lni toping:",
            "opts": [
              "wird",
              "wurde",
              "ist",
              "hat"
            ],
            "ans": 0,
            "hint": "Uchinchi shaxs birlikda: wird."
          },
          {
            "q": "Präteritum Passivda 'Das Auto ... repariert':",
            "opts": [
              "wird",
              "wurde",
              "worden",
              "geworden"
            ],
            "ans": 1,
            "hint": "Präteritumda werden -> wurde."
          },
          {
            "q": "Passiv gapda harakat bajaruvchi shaxs qaysi predlog bilan ifodalanadi?",
            "opts": [
              "mit",
              "durch",
              "von (+Dat)",
              "ohne"
            ],
            "ans": 2,
            "hint": "von + Dativ shaxs uchun ishlatiladi."
          },
          {
            "q": "'Die Tür ist geöffnet' gapida qaysi grammatik shakl qo'llangan?",
            "opts": [
              "Vorgangspassiv",
              "Zustandspassiv (Holat passivi)",
              "Aktiv Präsens",
              "Futur I"
            ],
            "ans": 1,
            "hint": "sein + Partizip II = Zustandspassiv."
          }
        ]
      },
      {
        "id": 5,
        "globalId": "B2_5",
        "level": "B2",
        "title": "Die Konstruktion sein+Partizip II",
        "titleUz": "Zustandspassiv: holat majhul nisbati",
        "icon": "🧩",
        "color": "#ec4899",
        "xp": 50,
        "boardData": {
          "headline": "Die Konstruktion sein+Partizip II",
          "subtitleUz": "Zustandspassiv: holat majhul nisbati",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Die Konstruktion sein+Partizip II asoslari",
              "Das Beispiel zu Die Konstruktion sein+Partizip II",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Die Konstruktion sein+Partizip II",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Die Konstruktion sein+Partizip II — Nazariy Asoslar va Qoidalar",
              "color": "#ec4899",
              "formula": "Struktur: Die Konstruktion sein+Partizip II ➔ Aniq grammatik tizim",
              "explanation": "Zustandspassiv: holat majhul nisbati. Nemis tilining B2 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Die Konstruktion sein+Partizip II.",
                  "uz": "Bu yerda Die Konstruktion sein+Partizip II bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Die Konstruktion sein+Partizip II qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Die Konstruktion sein+Partizip II mavzusini batafsil o'rganamiz. Zustandspassiv: holat majhul nisbati. Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Die Konstruktion sein+Partizip II. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Die Konstruktion sein+Partizip II' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida B2 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      },
      {
        "id": 6,
        "globalId": "B2_6",
        "level": "B2",
        "title": "Der Gebrauch des Konjunktivs in der indirekten Rede",
        "titleUz": "O'zlashtirma gapda Konjunktiv I qo'llanishi",
        "icon": "❄️",
        "color": "#38bdf8",
        "xp": 50,
        "boardData": {
          "headline": "Der Gebrauch des Konjunktivs in der indirekten Rede",
          "subtitleUz": "O'zlashtirma gapda Konjunktiv I qo'llanishi",
          "tableHeaders": [
            "Shakl",
            "Oddiy fe'llar",
            "sein fe'li",
            "haben fe'li",
            "Modalfe'llar"
          ],
          "tableRows": [
            [
              "Infinitiv",
              "machen / gehen",
              "sein",
              "haben",
              "können / müssen"
            ],
            [
              "Konjunktiv II",
              "würde machen / ginge",
              "wäre",
              "hätte",
              "könnte / müsste"
            ],
            [
              "Misol jumlasi",
              "Ich würde gerne reisen.",
              "Wenn ich reich wäre...",
              "Ich hätte mehr Zeit.",
              "Ich könnte dir helfen."
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Konjunktiv II: Orzu, istak va noaniq shart",
              "color": "#ec4899",
              "formula": "würde + Infinitiv YOKI wäre / hätte / könnte",
              "explanation": "Konjunktiv II haqiqatga to'g'ri kelmaydigan orzular ('Koshki edi...', 'Agar boy bo'lganimda...'), xushmuomala iltimoslar ('Yordam bera olmaysizmi?') uchun xizmat qiladi.",
              "examples": [
                {
                  "de": "Wenn ich viel Geld hätte, würde ich um die Welt reisen.",
                  "uz": "Agar menda ko'p pul bo'lganida edi, dunyo bo'ylab sayohat qilgan bo'lardim."
                },
                {
                  "de": "Könnten Sie mir bitte helfen?",
                  "uz": "Iltimos, menga yordam bera olarmidingiz?"
                },
                {
                  "de": "Ich hätte gerne einen Kaffee.",
                  "uz": "Men mamnuniyat bilan bir kofe ichgan bo'lardim (xushmuomala buyurtma)."
                }
              ]
            },
            {
              "title": "2. O'tgan zamondagi Konjunktiv II (Afsus/Armon)",
              "color": "#f59e0b",
              "formula": "wäre / hätte + Partizip II",
              "explanation": "O'tib ketgan, endi o'zgartirib bo'lmaydigan voqeaga nisbatan afsus bildirish: 'Koshki kecha kelganingda edi...'",
              "examples": [
                {
                  "de": "Wenn ich das gewusst hätte, wäre ich gekommen.",
                  "uz": "Agar buni bilganimda edi, kelgan bo'lardim."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Der Gebrauch des Konjunktivs in der indirekten Rede qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Konjunktiv II nemis tilining eng nozik va chiroyli mavzusi. U orzu-istaklar, xayoliy shartlar va yuksak xushmuomalalik ifodasi uchun ishlatiladi. Masalan: 'Ich hätte gern' yoki 'Könnten Sie'.",
          "voiceScriptDe": "Wenn ich ein Vogel wäre, flöge ich zu dir. Ich würde mich sehr freuen, Sie bald wiederzusehen."
        },
        "vocabulary": [
          {
            "word": "wäre",
            "article": "",
            "plural": "",
            "uz": "bo'lganimda/bo'lsa edi (sein Konj. II)",
            "example": "Wenn ich dort wäre."
          },
          {
            "word": "hätte",
            "article": "",
            "plural": "",
            "uz": "bo'lganida edi (haben Konj. II)",
            "example": "Ich hätte gern Zeit."
          },
          {
            "word": "könnte",
            "article": "",
            "plural": "",
            "uz": "qila olganida edi",
            "example": "Könnten Sie mir helfen?"
          },
          {
            "word": "würde",
            "article": "",
            "plural": "",
            "uz": "...gan bo'lardim",
            "example": "Ich würde Deutsch lernen."
          },
          {
            "word": "der Wunsch",
            "article": "der",
            "plural": "die Wünsche",
            "uz": "orzu, tilak",
            "example": "Mein größter Wunsch."
          }
        ],
        "questions": [
          {
            "q": "'haben' fe'lining Konjunktiv II shakli qaysi?",
            "opts": [
              "hatte",
              "hätte",
              "habe",
              "gehabt"
            ],
            "ans": 1,
            "hint": "haben -> hätte."
          },
          {
            "q": "'sein' fe'lining Konjunktiv II shakli qaysi?",
            "opts": [
              "war",
              "wäre",
              "sei",
              "gewesen"
            ],
            "ans": 1,
            "hint": "sein -> wäre."
          },
          {
            "q": "Xushmuomala iltimos: '... Sie mir bitte das Salz geben?'",
            "opts": [
              "Können",
              "Könnten",
              "Müssen",
              "Wollen"
            ],
            "ans": 1,
            "hint": "Könnten Sie bitte..."
          },
          {
            "q": "'Ich würde gern ein Auto ...' fe'l qaysi shaklda bo'ladi?",
            "opts": [
              "kaufe",
              "kaufte",
              "kaufen (Infinitiv)",
              "gekauft"
            ],
            "ans": 2,
            "hint": "würde + Infinitiv."
          },
          {
            "q": "O'tgan zamon Konjunktiv II formulasi qaysi?",
            "opts": [
              "wäre/hätte + Partizip II",
              "wird + Partizip II",
              "hatte + Infinitiv",
              "wurde + Partizip II"
            ],
            "ans": 0,
            "hint": "wäre/hätte + Partizip II."
          }
        ]
      },
      {
        "id": 7,
        "globalId": "B2_7",
        "level": "B2",
        "title": "Der Gebrauch des Konjunktivs im Satzgefüge",
        "titleUz": "Murakkab qo'shma gaplarda Konjunktiv II",
        "icon": "📝",
        "color": "#00d2ff",
        "xp": 50,
        "boardData": {
          "headline": "Der Gebrauch des Konjunktivs im Satzgefüge",
          "subtitleUz": "Murakkab qo'shma gaplarda Konjunktiv II",
          "tableHeaders": [
            "Shakl",
            "Oddiy fe'llar",
            "sein fe'li",
            "haben fe'li",
            "Modalfe'llar"
          ],
          "tableRows": [
            [
              "Infinitiv",
              "machen / gehen",
              "sein",
              "haben",
              "können / müssen"
            ],
            [
              "Konjunktiv II",
              "würde machen / ginge",
              "wäre",
              "hätte",
              "könnte / müsste"
            ],
            [
              "Misol jumlasi",
              "Ich würde gerne reisen.",
              "Wenn ich reich wäre...",
              "Ich hätte mehr Zeit.",
              "Ich könnte dir helfen."
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Konjunktiv II: Orzu, istak va noaniq shart",
              "color": "#ec4899",
              "formula": "würde + Infinitiv YOKI wäre / hätte / könnte",
              "explanation": "Konjunktiv II haqiqatga to'g'ri kelmaydigan orzular ('Koshki edi...', 'Agar boy bo'lganimda...'), xushmuomala iltimoslar ('Yordam bera olmaysizmi?') uchun xizmat qiladi.",
              "examples": [
                {
                  "de": "Wenn ich viel Geld hätte, würde ich um die Welt reisen.",
                  "uz": "Agar menda ko'p pul bo'lganida edi, dunyo bo'ylab sayohat qilgan bo'lardim."
                },
                {
                  "de": "Könnten Sie mir bitte helfen?",
                  "uz": "Iltimos, menga yordam bera olarmidingiz?"
                },
                {
                  "de": "Ich hätte gerne einen Kaffee.",
                  "uz": "Men mamnuniyat bilan bir kofe ichgan bo'lardim (xushmuomala buyurtma)."
                }
              ]
            },
            {
              "title": "2. O'tgan zamondagi Konjunktiv II (Afsus/Armon)",
              "color": "#f59e0b",
              "formula": "wäre / hätte + Partizip II",
              "explanation": "O'tib ketgan, endi o'zgartirib bo'lmaydigan voqeaga nisbatan afsus bildirish: 'Koshki kecha kelganingda edi...'",
              "examples": [
                {
                  "de": "Wenn ich das gewusst hätte, wäre ich gekommen.",
                  "uz": "Agar buni bilganimda edi, kelgan bo'lardim."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Der Gebrauch des Konjunktivs im Satzgefüge qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Konjunktiv II nemis tilining eng nozik va chiroyli mavzusi. U orzu-istaklar, xayoliy shartlar va yuksak xushmuomalalik ifodasi uchun ishlatiladi. Masalan: 'Ich hätte gern' yoki 'Könnten Sie'.",
          "voiceScriptDe": "Wenn ich ein Vogel wäre, flöge ich zu dir. Ich würde mich sehr freuen, Sie bald wiederzusehen."
        },
        "vocabulary": [
          {
            "word": "wäre",
            "article": "",
            "plural": "",
            "uz": "bo'lganimda/bo'lsa edi (sein Konj. II)",
            "example": "Wenn ich dort wäre."
          },
          {
            "word": "hätte",
            "article": "",
            "plural": "",
            "uz": "bo'lganida edi (haben Konj. II)",
            "example": "Ich hätte gern Zeit."
          },
          {
            "word": "könnte",
            "article": "",
            "plural": "",
            "uz": "qila olganida edi",
            "example": "Könnten Sie mir helfen?"
          },
          {
            "word": "würde",
            "article": "",
            "plural": "",
            "uz": "...gan bo'lardim",
            "example": "Ich würde Deutsch lernen."
          },
          {
            "word": "der Wunsch",
            "article": "der",
            "plural": "die Wünsche",
            "uz": "orzu, tilak",
            "example": "Mein größter Wunsch."
          }
        ],
        "questions": [
          {
            "q": "'haben' fe'lining Konjunktiv II shakli qaysi?",
            "opts": [
              "hatte",
              "hätte",
              "habe",
              "gehabt"
            ],
            "ans": 1,
            "hint": "haben -> hätte."
          },
          {
            "q": "'sein' fe'lining Konjunktiv II shakli qaysi?",
            "opts": [
              "war",
              "wäre",
              "sei",
              "gewesen"
            ],
            "ans": 1,
            "hint": "sein -> wäre."
          },
          {
            "q": "Xushmuomala iltimos: '... Sie mir bitte das Salz geben?'",
            "opts": [
              "Können",
              "Könnten",
              "Müssen",
              "Wollen"
            ],
            "ans": 1,
            "hint": "Könnten Sie bitte..."
          },
          {
            "q": "'Ich würde gern ein Auto ...' fe'l qaysi shaklda bo'ladi?",
            "opts": [
              "kaufe",
              "kaufte",
              "kaufen (Infinitiv)",
              "gekauft"
            ],
            "ans": 2,
            "hint": "würde + Infinitiv."
          },
          {
            "q": "O'tgan zamon Konjunktiv II formulasi qaysi?",
            "opts": [
              "wäre/hätte + Partizip II",
              "wird + Partizip II",
              "hatte + Infinitiv",
              "wurde + Partizip II"
            ],
            "ans": 0,
            "hint": "wäre/hätte + Partizip II."
          }
        ]
      },
      {
        "id": 8,
        "globalId": "B2_8",
        "level": "B2",
        "title": "Die Präpositionen bei den Adjektiven",
        "titleUz": "Sifatlarning predloglar bilan boshqaruvi: stolz auf, zufrieden mit...",
        "icon": "📍",
        "color": "#00f59b",
        "xp": 50,
        "boardData": {
          "headline": "Die Präpositionen bei den Adjektiven",
          "subtitleUz": "Sifatlarning predloglar bilan boshqaruvi: stolz auf, zufrieden mit...",
          "tableHeaders": [
            "Grammatik Qoida",
            "Nemischa Strukturasi",
            "Jonli Misol",
            "O'zbekcha Sharhi"
          ],
          "tableRows": [
            [
              "Boshlang'ich shakl",
              "Die Präpositionen bei den Adjektiven asoslari",
              "Das Beispiel zu Die Präpositionen bei den Adjektiven",
              "Mavzuga oid standart shakl"
            ],
            [
              "Qo'llanish doirasi",
              "Strukturaviy o'zgarish",
              "In der Praxis: Die Präpositionen bei den Adjektiven",
              "Gapdagi roli va o'rni"
            ],
            [
              "E'tibor berish lozim",
              "Istisnolar / Besonderheiten",
              "Achten Sie auf die Endung!",
              "Imtihonlarda eng ko'p tushadigan holat"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Die Präpositionen bei den Adjektiven — Nazariy Asoslar va Qoidalar",
              "color": "#00f59b",
              "formula": "Struktur: Die Präpositionen bei den Adjektiven ➔ Aniq grammatik tizim",
              "explanation": "Sifatlarning predloglar bilan boshqaruvi: stolz auf, zufrieden mit.... Nemis tilining B2 bosqichida ushbu mavzu to'g'ri va ravon gapirish uchun poydevor hisoblanadi. Formulani daftaringizga yozib oling va misollarni tahlil qiling.",
              "examples": [
                {
                  "de": "Hier sehen wir ein typisches Beispiel für Die Präpositionen bei den Adjektiven.",
                  "uz": "Bu yerda Die Präpositionen bei den Adjektiven bo'yicha namunaviy misolni ko'ramiz."
                },
                {
                  "de": "Die richtige Anwendung ist im Alltag sehr wichtig.",
                  "uz": "Kundalik muloqotda to'g'ri qo'llash juda muhimdir."
                }
              ]
            },
            {
              "title": "2. C1/C2 Darajadagi Mutaxassis Tahlili",
              "color": "#00f59b",
              "formula": "Tavsiya: Nutqda faol qo'llash va kontekstda mustahkamlash",
              "explanation": "Ushbu qoidani shunchaki yodlab qolmasdan, uning boshqa kelishik va zamonlar bilan bog'liqligini tushuning. Nemis tili matematik mantiqqa asoslangan!",
              "examples": [
                {
                  "de": "Übung macht den Meister.",
                  "uz": "Mashq qilgan ustoz bo'ladi (Nemis xalq maqoli)."
                }
              ]
            }
          ],
          "notebookNote": "📖 Daftaringizga ko'chirib oling: Die Präpositionen bei den Adjektiven qoidasi va jadvallarini yozib boring!",
          "voiceScriptUz": "Bugungi darsimizda Die Präpositionen bei den Adjektiven mavzusini batafsil o'rganamiz. Sifatlarning predloglar bilan boshqaruvi: stolz auf, zufrieden mit.... Doskadagi jadvalga diqqat bilan qarang va har bir misolni baland ovozda takrorlang.",
          "voiceScriptDe": "Heute lernen wir Die Präpositionen bei den Adjektiven. Hören Sie bitte aufmerksam zu und wiederholen Sie die Beispiele."
        },
        "vocabulary": [
          {
            "word": "das Beispiel",
            "article": "das",
            "plural": "die Beispiele",
            "uz": "misol",
            "example": "Ein gutes Beispiel."
          },
          {
            "word": "die Übung",
            "article": "die",
            "plural": "die Übungen",
            "uz": "mashq",
            "example": "Wir machen die Übung."
          },
          {
            "word": "die Sprache",
            "article": "die",
            "plural": "die Sprachen",
            "uz": "til",
            "example": "Deutsche Sprache, schwere Sprache."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq",
            "example": "Ich verstehe die Grammatik."
          },
          {
            "word": "wichtig",
            "article": "",
            "plural": "",
            "uz": "muhim",
            "example": "Das ist sehr wichtig."
          }
        ],
        "questions": [
          {
            "q": "'Die Präpositionen bei den Adjektiven' mavzusida eng asosiy e'tibor qaratiladigan jihat nima?",
            "opts": [
              "Grammatik qoida va qo'shimchalar",
              "So'zning uzunligi",
              "Faqat talaffuz",
              "Hech qanday qoidasi yo'q"
            ],
            "ans": 0,
            "hint": "Grammatik struktura va aniq formulalar."
          },
          {
            "q": "Nemis tilida B2 darajasida ushbu qoida qanday qo'llaniladi?",
            "opts": [
              "Faqat yozma nutqda",
              "Ham og'zaki, ham yozma nutqda",
              "Faqat she'riyatda",
              "Ishlatilmaydi"
            ],
            "ans": 1,
            "hint": "Kundalik va rasmiy muloqotda keng qo'llaniladi."
          },
          {
            "q": "Quyidagi jumlalardan qaysi biri grammatik jihatdan to'g'ri?",
            "opts": [
              "Ich lerne jeden Tag fleißig.",
              "Ich jeden Tag fleißig lerne.",
              "Lerne ich jeden Tag fleißig.",
              "Jeden Tag lerne fleißig ich."
            ],
            "ans": 0,
            "hint": "Fe'l 2-o'rinda: Ich lerne..."
          },
          {
            "q": "Nemis tilida rodlar (artikllar) nechta?",
            "opts": [
              "1 ta",
              "2 ta",
              "3 ta (der, die, das)",
              "4 ta"
            ],
            "ans": 2,
            "hint": "der (erkak), die (ayol), das (o'rta)."
          },
          {
            "q": "Ushbu mavzuni mustahkamlash uchun nima qilish tavsiya etiladi?",
            "opts": [
              "Mashqlarni yechish va doskaga ko'chirish",
              "Faqat ko'rib chiqish",
              "Unutib yuborish",
              "Hech narsa"
            ],
            "ans": 0,
            "hint": "Doimiy amaliyot va daftarga yozish."
          }
        ]
      }
    ]
  }
};


// Helper to get total topics count
function getDeutschTotalTopics() {
  let count = 0;
  for (let k in DEUTSCH_LEVELS) {
    count += (DEUTSCH_LEVELS[k].topics || []).length;
  }
  return count;
}

// Helper to get all topics flat
function getAllDeutschTopics() {
  let list = [];
  for (let k in DEUTSCH_LEVELS) {
    list = list.concat(DEUTSCH_LEVELS[k].topics || []);
  }
  return list;
}

// Progress helper
function getDeutschProgress() {
  try {
    return JSON.parse(localStorage.getItem('edubot_deutsch_prog') || '{}');
  } catch (e) {
    return {};
  }
}

function saveDeutschProgress(prog) {
  try {
    localStorage.setItem('edubot_deutsch_prog', JSON.stringify(prog));
  } catch (e) {}
}
