// ===== DEUTSCH AI LEHRER — S. SAIDOV GRAMMATIKA (A1–C1) =====
// Jami: 100 ta mavzu — A1, A2, B1, B2 va C1 yo'nalishlari bo'yicha.

const DEUTSCH_LEVELS = {
  "A1": {
    "title": "A1 — Boshlang'ich daraja",
    "desc": "Nemis tilining poydevori: oddiy darak gap tuzilishi, ega, kesim va V2 so'z tartibi (S. Saidov §1).",
    "icon": "🌱",
    "color": "#0284c7",
    "badge": "1-bosqich • A1",
    "topics": [
      {
        "id": 1,
        "globalId": "A1_1",
        "level": "A1",
        "title": "Der einfache Satz",
        "titleUz": "Oddiy gap tuzilishi: Ega (Subjekt) va Kesim (Prädikat)",
        "icon": "📝",
        "color": "#0284c7",
        "xp": 50,
        "saidovRef": {
          "section": "§ 1. Der einfache Satz (Oddiy gap)",
          "summary": "Nemis tilida darak gapda ega albatta bo'lishi shart va tuslangan fe'l (kesim) DOIM 2-o'rinda turadi.",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Der einfache Satz",
          "subtitleUz": "Oddiy gap tuzilishi: Ega (Subjekt) va Kesim (Prädikat)",
          "tableHeaders": [
            "Gap turi",
            "1-o'rin",
            "2-o'rin (Kesim)",
            "Keyingi bo'lak",
            "Tarjimasi"
          ],
          "tableRows": [
            [
              "Yoyiqsiz gap",
              "Das Kind",
              "schläft.",
              "—",
              "Bola uxlamoqda."
            ],
            [
              "Yoyiqsiz gap",
              "Die Sonne",
              "scheint.",
              "—",
              "Quyosh charoqlamoqda."
            ],
            [
              "To'g'ri tartib (Yoyiq)",
              "Der Schüler",
              "lernt",
              "fleißig Deutsch.",
              "O'quvchi tirishqoqlik bilan nemis tilini o'rganmoqda."
            ],
            [
              "Teskari tartib (Inversiya)",
              "Heute",
              "lesen",
              "wir ein Buch.",
              "Bugun biz kitob o'qiyapmiz."
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Oddiy gapning asosi (Ega + Kesim)",
              "color": "#0284c7",
              "formula": "Ega (Subjekt) + Tuslangan Fe'l (Prädikat)",
              "explanation": "S. Saidov darsligiga ko'ra, oddiy gap bitta tugal fikrni bildiradi. O'zbek tilidan farqli ravishda nemis tilida egani tushirib qoldirish mumkin emas (masalan: «Keldim» emas, albatta «Ich komme» deyiladi).",
              "examples": [
                {
                  "de": "Der Student schreibt.",
                  "uz": "Talaba yozmoqda. (Ega: Der Student, Kesim: schreibt)"
                },
                {
                  "de": "Die Sonne scheint.",
                  "uz": "Quyosh charoqlamoqda. (Yoyiqsiz oddiy gap)"
                }
              ]
            },
            {
              "title": "2. V2 qoidasi — Kesim doim 2-o'rinda!",
              "color": "#0284c7",
              "formula": "1-bo'lak | 2-O'RIN: KESIM | 3-bo'lak ...",
              "explanation": "Darak gap boshida ega kelsa ham, vaqt/o'rin holi kelsa ham tuslangan fe'l 2-o'rinni tark etmaydi. Agar gap boshiga vaqt kelsa, ega 3-o'ringa (fe'ldan keyinga) o'tadi.",
              "examples": [
                {
                  "de": "Wir fahren heute nach Hause.",
                  "uz": "Biz bugun uyga ketyapmiz."
                },
                {
                  "de": "Heute fahren wir nach Hause.",
                  "uz": "Bugun biz uyga ketyapmiz (fahren 2-o'rinda!)."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 1. Der einfache Satz (Oddiy gap)): Nemis tilida darak gapda ega albatta bo'lishi shart va tuslangan fe'l (kesim) DOIM 2-o'rinda turadi.",
          "voiceScriptUz": "Der einfache Satz (Oddiy gap tuzilishi: Ega (Subjekt) va Kesim (Prädikat)). S. Saidov darsligi bo'yicha: Nemis tilida darak gapda ega albatta bo'lishi shart va tuslangan fe'l (kesim) DOIM 2-o'rinda turadi.",
          "voiceScriptDe": "Der Student schreibt."
        },
        "vocabulary": [
          {
            "word": "Schüler",
            "article": "der",
            "plural": "die Schüler",
            "uz": "o'quvchi",
            "example": "Der Schüler lernt fleißig."
          },
          {
            "word": "Kind",
            "article": "das",
            "plural": "die Kinder",
            "uz": "bola",
            "example": "Das Kind schläft ruhig."
          },
          {
            "word": "Sonne",
            "article": "die",
            "plural": "die Sonnen",
            "uz": "quyosh",
            "example": "Die Sonne scheint hell."
          },
          {
            "word": "Buch",
            "article": "das",
            "plural": "die Bücher",
            "uz": "kitob",
            "example": "Wir lesen ein Buch."
          },
          {
            "word": "lernen",
            "article": "",
            "plural": "lernt, lernte, gelernt",
            "uz": "o'rganmoq",
            "example": "Ich lerne Deutsch."
          },
          {
            "word": "schreiben",
            "article": "",
            "plural": "schreibt, schrieb, geschrieben",
            "uz": "yozmoq",
            "example": "Er schreibt einen Brief."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«O'quvchi» so'zining to'g'ri artiklini toping: ___ Schüler",
              "options": [
                "der",
                "die",
                "das"
              ],
              "ans": 0,
              "explain": "Erkak jinsi shaxs — der Schüler (ko'k)."
            },
            {
              "prompt": "«Heute ___ wir Deutsch.» qaysi shakl 2-o'rinda to'g'ri?",
              "options": [
                "lernt",
                "lernen",
                "lerne"
              ],
              "ans": 1,
              "explain": "Ega «wir» bo'lgani uchun fe'l ko'plikda: lernen."
            },
            {
              "prompt": "«Quyosh» so'zining artikli qaysi?",
              "options": [
                "der",
                "die",
                "das"
              ],
              "ans": 1,
              "explain": "Nemis tilida quyosh ayol jinsi: die Sonne (qizil)."
            },
            {
              "prompt": "«Bola» so'zining artiklini tanlang: ___ Kind",
              "options": [
                "der",
                "die",
                "das"
              ],
              "ans": 2,
              "explain": "O'rta jins: das Kind (yashil)."
            }
          ],
          "puzzle": {
            "uz": "Quyosh charoqlamoqda (Yoyiqsiz oddiy gap)",
            "target": "Die Sonne scheint.",
            "words": [
              "scheint.",
              "Sonne",
              "Die"
            ],
            "explanation": "«Die Sonne» — Ega (1-o'rin), «scheint» — Kesim (2-o'rin)."
          },
          "gapFill": {
            "sentence": "Heute ______ der Lehrer die Regel.",
            "options": [
              "erklärt",
              "erklären",
              "erklärst",
              "erkläre"
            ],
            "correct": 0,
            "explanation": "«Heute» 1-o'rinda, fe'l «erklärt» 2-o'rinda va ega «der Lehrer» (3-shaxs birlik) 3-o'rinda turadi."
          },
          "dialog": {
            "titleUz": "Sinf xonasida qisqa suhbat",
            "speakerDe": "Guten Tag! Was lernst du heute?",
            "speakerUz": "Salom! Bugun nima o'rganyapsan?",
            "taskUz": "Oddiy darak gap bilan javob yozing (1-o'rin Ega yoki Bugun, 2-o'rin tuslangan fe'l).",
            "sampleDe": "Ich lerne heute Deutsch."
          },
          "writingPrompt": {
            "uz": "«O'qituvchi bugun darsni tushuntirmoqda» ma'nosida 1 ta oddiy nemischa gap yozing.",
            "hint": "Der Lehrer (ega) + erklärt (2-o'rin fe'l) + heute die Regel.",
            "sampleDe": "Der Lehrer erklärt heute die Regel."
          }
        },
        "questions": [
          {
            "q": "S. Saidov bo'yicha darak gapda tuslangan fe'l nechanchi o'rinda turadi?",
            "opts": [
              "1-o'rinda",
              "2-o'rinda",
              "Gap oxirida",
              "Ixtiyoriy"
            ],
            "ans": 1,
            "hint": "V2 qoidasi: darak gapda kesim doim 2-o'rinda."
          },
          {
            "q": "Qaysi gap to'g'ri tuzilgan?",
            "opts": [
              "Heute wir lernen Deutsch.",
              "Heute lernen wir Deutsch.",
              "Lernen heute wir Deutsch.",
              "Wir heute lernen Deutsch."
            ],
            "ans": 1,
            "hint": "Heute (1) + lernen (2) + wir (3)..."
          },
          {
            "q": "Yoyiqsiz oddiy gap qaysi?",
            "opts": [
              "Die Sonne scheint.",
              "Das Kind spielt im Garten.",
              "Wir kaufen ein Buch.",
              "Er liest laut."
            ],
            "ans": 0,
            "hint": "Faqat ega va kesimdan iborat gap yoyiqsiz gap deyiladi."
          },
          {
            "q": "«Bola uxlamoqda» tarjimasini toping.",
            "opts": [
              "Die Kind schläft.",
              "Der Kind schläft.",
              "Das Kind schläft.",
              "Das Kind schlafen."
            ],
            "ans": 2,
            "hint": "das Kind — o'rta jins, schläft — 3-shaxs birlik."
          },
          {
            "q": "«Wir ___ ein Buch» gapida qaysi fe'l mos?",
            "opts": [
              "liest",
              "lese",
              "lesen",
              "lest"
            ],
            "ans": 2,
            "hint": "wir bilan fe'l -en qo'shimchasini oladi: lesen."
          }
        ]
      }
    ]
  },
  "A2": {
    "title": "A2 — Asosiy grammatika va kelishiklar",
    "desc": "O'zlik fe'llari, artiklsiz holatlar, otlar/sifatlar turlanishi, o'tgan va kelasi zamonlar hamda qo'shma gaplar (S. Saidov §2–§24).",
    "icon": "📘",
    "color": "#10b981",
    "badge": "2-bosqich • A2",
    "topics": [
      {
        "id": 1,
        "globalId": "A2_1",
        "level": "A2",
        "title": "Die sich-Verben",
        "titleUz": "O'zlik fe'llari (Reflexive Verben): mich / mir, sich",
        "icon": "🪞",
        "color": "#0284c7",
        "xp": 50,
        "saidovRef": {
          "section": "§ 2. Die sich-Verben (O'zlik fe'llari)",
          "summary": "O'zlik fe'li harakat bajaruvchining o'ziga qaytishini bildiradi. Boshqa to'ldiruvchi bo'lmasa «mich/dich/sich», tana a'zosi kelsa «mir/dir/sich» ishlatiladi.",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Die sich-Verben",
          "subtitleUz": "O'zlik fe'llari (Reflexive Verben): mich / mir, sich",
          "tableHeaders": [
            "Shaxs",
            "Akkusativ (o'zini)",
            "Dativ (+tana a'zosi)",
            "Misol gap"
          ],
          "tableRows": [
            [
              "ich",
              "mich",
              "mir",
              "Ich wasche mich. / Ich wasche mir die Hände."
            ],
            [
              "du",
              "dich",
              "dir",
              "Du kämmst dich. / Du kämmst dir das Haar."
            ],
            [
              "er / sie / es",
              "sich",
              "sich",
              "Er zieht sich an."
            ],
            [
              "wir / sie / Sie",
              "uns / sich",
              "uns / sich",
              "Wir freuen uns auf die Ferien."
            ],
            [
              "ihr",
              "euch",
              "euch",
              "Beeilt euch bitte!"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Harakat o'ziga qaytishi (Akkusativ vs Oddiy fe'l)",
              "color": "#0284c7",
              "formula": "Ich wasche das Kind (o'tishli) ↔ Ich wasche mich (o'zlik)",
              "explanation": "S. Saidov kitobida tushuntirilishicha: agar ish-harakat boshqa odam yoki buyumga qaratilsa oddiy to'ldiruvchi (das Kind), agar odam o'zi ustida bajarsa sich (mich, dich, sich, uns, euch) qo'yiladi.",
              "examples": [
                {
                  "de": "Karim wäscht sich.",
                  "uz": "Karim yuvinmoqda (o'zini yuvmoqda)."
                },
                {
                  "de": "Ich interessiere mich für Deutsch.",
                  "uz": "Men nemis tiliga qiziqaman."
                }
              ]
            },
            {
              "title": "2. Qachon «mir / dir» (Dativ) ishlatiladi?",
              "color": "#0284c7",
              "formula": "Fe'l + Dativ (mir/dir) + Akkusativ (narsa/tana a'zosi)",
              "explanation": "Agar gapda allaqachon boshqa to'g'ri to'ldiruvchi (masalan: die Hände, das Gesicht, die Zähne) qatnashsa, o'zlik olmoshi Dativda (mir, dir) turadi!",
              "examples": [
                {
                  "de": "Ich putze mir die Zähne.",
                  "uz": "Men tishlarimni tozalayapman (die Zähne — Akkusativ)."
                },
                {
                  "de": "Wäschst du dir das Gesicht?",
                  "uz": "Yuzingni yuvyapsanmi?"
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 2. Die sich-Verben (O'zlik fe'llari)): O'zlik fe'li harakat bajaruvchining o'ziga qaytishini bildiradi. Boshqa to'ldiruvchi bo'lmasa «mich/dich/sich», tana a'zosi kelsa «mir/dir/sich» ishlatiladi.",
          "voiceScriptUz": "Die sich-Verben (O'zlik fe'llari (Reflexive Verben): mich / mir, sich). S. Saidov darsligi bo'yicha: O'zlik fe'li harakat bajaruvchining o'ziga qaytishini bildiradi. Boshqa to'ldiruvchi bo'lmasa «mich/dich/sich», tana a'zosi kelsa «mir/dir/sich» ishlatiladi.",
          "voiceScriptDe": "Karim wäscht sich."
        },
        "vocabulary": [
          {
            "word": "sich waschen",
            "article": "",
            "plural": "wäscht sich, wusch sich",
            "uz": "yuvinmoq",
            "example": "Ich wasche mich kalt."
          },
          {
            "word": "sich freuen",
            "article": "",
            "plural": "freut sich, freute sich",
            "uz": "xursand bo'lmoq",
            "example": "Wir freuen uns sehr."
          },
          {
            "word": "sich anziehen",
            "article": "",
            "plural": "zieht sich an, zog sich an",
            "uz": "kiyinmoq",
            "example": "Er zieht sich schnell an."
          },
          {
            "word": "Hand",
            "article": "die",
            "plural": "die Hände",
            "uz": "qo'l",
            "example": "Ich wasche mir die Hände."
          },
          {
            "word": "Zahn",
            "article": "der",
            "plural": "die Zähne",
            "uz": "tish",
            "example": "Du putzt dir die Zähne."
          },
          {
            "word": "Gesicht",
            "article": "das",
            "plural": "die Gesichter",
            "uz": "yuz",
            "example": "Sie wäscht sich das Gesicht."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "Ich interessiere ___ für Musik.",
              "options": [
                "mir",
                "mich",
                "sich"
              ],
              "ans": 1,
              "explain": "Boshqa to'ldiruvchi yo'q — Akkusativ: mich."
            },
            {
              "prompt": "Ich wasche ___ die Hände.",
              "options": [
                "mich",
                "mir",
                "dich"
              ],
              "ans": 1,
              "explain": "«die Hände» (Akkusativ) borligi uchun Dativ: mir."
            },
            {
              "prompt": "Er beeilt ___ zur Schule.",
              "options": [
                "mich",
                "ihn",
                "sich"
              ],
              "ans": 2,
              "explain": "3-shaxs birlik va ko'plikda doim: sich."
            },
            {
              "prompt": "Wir freuen ___ auf den Sommer.",
              "options": [
                "euch",
                "uns",
                "sich"
              ],
              "ans": 1,
              "explain": "«wir» shaxsi uchun o'zlik olmoshi: uns."
            }
          ],
          "puzzle": {
            "uz": "Men nemis tiliga qiziqaman",
            "target": "Ich interessiere mich für Deutsch.",
            "words": [
              "mich",
              "interessiere",
              "für",
              "Deutsch.",
              "Ich"
            ],
            "explanation": "«Ich» bilan «sich interessieren» fe'li «mich» shaklini oladi."
          },
          "gapFill": {
            "sentence": "Am Morgen putze ich ______ die Zähne.",
            "options": [
              "mich",
              "mir",
              "sich",
              "dir"
            ],
            "correct": 1,
            "explanation": "S. Saidov qoidasi: «die Zähne» aniq tana a'zosi bo'lgani uchun «ich» bilan Dativ «mir» qo'yiladi."
          },
          "dialog": {
            "titleUz": "Ertalabki kun tartibi",
            "speakerDe": "Wann stehst du auf und wäschst dich morgens?",
            "speakerUz": "Ertalab qachon turasan va yuvasan?",
            "taskUz": "Javobingizda kamida bitta o'zlik fe'li (ich wasche mich / ich ziehe mich an / ich beeile mich) ishlating.",
            "sampleDe": "Ich stehe um sieben Uhr auf und wasche mich."
          },
          "writingPrompt": {
            "uz": "«Do'stim bugun juda xursand» yoki «Men sochimni tarayapman» gapini yozing.",
            "hint": "Masalan: Mein Freund freut sich heute sehr.",
            "sampleDe": "Mein Freund freut sich heute sehr."
          }
        },
        "questions": [
          {
            "q": "«sich freuen» fe'li «du» shaxsida qanday tuslanadi?",
            "opts": [
              "du freust sich",
              "du freust dich",
              "du freust dir",
              "du freust mich"
            ],
            "ans": 1,
            "hint": "du bilan Akkusativ o'zlik olmoshi: dich."
          },
          {
            "q": "Qaysi gapda Dativ o'zlik olmoshi (mir/dir) to'g'ri ishlatilgan?",
            "opts": [
              "Ich freue mir.",
              "Ich kämme mich.",
              "Ich kämme mir das Haar.",
              "Du setzt dir."
            ],
            "ans": 2,
            "hint": "Gapda «das Haar» to'ldiruvchisi borligi uchun «mir» kerak."
          },
          {
            "q": "«Ular tez kiyinishyapti» gapini toping.",
            "opts": [
              "Sie ziehen mich an.",
              "Sie ziehen sich schnell an.",
              "Sie ziehen euch an.",
              "Sie ziehst sich an."
            ],
            "ans": 1,
            "hint": "sie (ular) uchun o'zlik olmoshi — sich."
          },
          {
            "q": "«sich interessieren für» nimani anglatadi?",
            "opts": [
              "shoshilmoq",
              "qiziqmoq",
              "yuvinmoq",
              "uxlamoq"
            ],
            "ans": 1,
            "hint": "sich interessieren für — biror narsaga qiziqmoq."
          },
          {
            "q": "«ihr» (sizlar) uchun o'zlik olmoshi qaysi?",
            "opts": [
              "uns",
              "euch",
              "sich",
              "dich"
            ],
            "ans": 1,
            "hint": "ihr -> euch."
          }
        ]
      },
      {
        "id": 2,
        "globalId": "A2_2",
        "level": "A2",
        "title": "Das Fehlen des Artikels",
        "titleUz": "Artikl ishlatilmaydigan holatlar (Nullartikel)",
        "icon": "🚫",
        "color": "#0ea5e9",
        "xp": 50,
        "saidovRef": {
          "section": "§ 3. Das Fehlen des Artikels (Artiklning tushib qolishi)",
          "summary": "Ko'plikdagi noaniq otlar, kasb-hunar/millat (sein/werden bilan), sanalmaydigan moddalar va olmosh/son kelgan otlar oldidan artikl QO'YILMAYDI.",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Das Fehlen des Artikels",
          "subtitleUz": "Artikl ishlatilmaydigan holatlar (Nullartikel)",
          "tableHeaders": [
            "Qachon artikl yo'q?",
            "Misol (Nemischa)",
            "Tarjimasi"
          ],
          "tableRows": [
            [
              "1. Ko'plikda noaniq ot",
              "Dort liegen Bücher.",
              "U yerda kitoblar yotibdi (ein ning ko'pligi yo'q!)."
            ],
            [
              "2. Kasb va millat (sein/werden)",
              "Mein Vater ist Lehrer. Er ist Usbeke.",
              "Otam o'qituvchi. U o'zbek."
            ],
            [
              "3. Modda va ichimlik otlari",
              "Ich trinke gern Kaffee mit Milch.",
              "Men sutli qahva ichishni yoqtiraman."
            ],
            [
              "4. Olmosh va sondan keyin",
              "Mein Bruder hat zwei Hefte.",
              "Akamning ikkita daftari bor."
            ],
            [
              "5. Shahar va ko'p davlat nomlari",
              "Taschkent liegt in Usbekistan.",
              "Toshkent O'zbekistonda joylashgan."
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Noaniq artiklning ko'plik shakli yo'q!",
              "color": "#0ea5e9",
              "formula": "Birlik: ein Buch → Ko'plik: Bücher (artiklsiz!)",
              "explanation": "S. Saidov kitobida asosiy qoida shuki: birlikda «ein/eine» olgan ot ko'plikka o'tganda artiklini yo'qotadi. Shuningdek egalik olmoshi (mein) yoki son (drei) tursa ham artikl tushadi.",
              "examples": [
                {
                  "de": "Ich sehe einen Baum. → Ich sehe Bäume.",
                  "uz": "Men daraxt ko'ryapman. → Men daraxtlar ko'ryapman."
                },
                {
                  "de": "Meine Schwester hat drei Bücher.",
                  "uz": "Singlimning uchta kitobi bor."
                }
              ]
            },
            {
              "title": "2. Kasb, millat va modda nomlari",
              "color": "#0ea5e9",
              "formula": "ist / wird + kasb/millat (Nullartikel)",
              "explanation": "«sein», «werden», «bleiben» fe'llaridan keyin kasb yoki millat aytilsa artikl qo'yilmaydi. Lekin oldida sifat bo'lsa («ein guter Lehrer») artikl qaytadi! Suv, choy, shakar, vaqt kabi modda/mavhum otlarda ham ko'pincha artiklsiz aytiladi.",
              "examples": [
                {
                  "de": "Sein Bruder ist Arzt.",
                  "uz": "Uning akasi shifokor (sifat yo'q → artiklsiz)."
                },
                {
                  "de": "Er ist ein erfahrener Arzt.",
                  "uz": "U tajribali shifokor (sifat bor → ein!)."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 3. Das Fehlen des Artikels (Artiklning tushib qolishi)): Ko'plikdagi noaniq otlar, kasb-hunar/millat (sein/werden bilan), sanalmaydigan moddalar va olmosh/son kelgan otlar oldidan artikl QO'YILMAYDI.",
          "voiceScriptUz": "Das Fehlen des Artikels (Artikl ishlatilmaydigan holatlar (Nullartikel)). S. Saidov darsligi bo'yicha: Ko'plikdagi noaniq otlar, kasb-hunar/millat (sein/werden bilan), sanalmaydigan moddalar va olmosh/son kelgan otlar oldidan artikl QO'YILMAYDI.",
          "voiceScriptDe": "Ich sehe einen Baum. → Ich sehe Bäume."
        },
        "vocabulary": [
          {
            "word": "Arzt",
            "article": "der",
            "plural": "die Ärzte",
            "uz": "shifokor",
            "example": "Mein Onkel ist Arzt."
          },
          {
            "word": "Ingenieur",
            "article": "der",
            "plural": "die Ingenieure",
            "uz": "muhandis",
            "example": "Sie wird Ingenieurin."
          },
          {
            "word": "Kaffee",
            "article": "der",
            "plural": "—",
            "uz": "qahva",
            "example": "Trinken Sie Kaffee oder Tee?"
          },
          {
            "word": "Milch",
            "article": "die",
            "plural": "—",
            "uz": "sut",
            "example": "Die Katze trinkt Milch."
          },
          {
            "word": "Zeit",
            "article": "die",
            "plural": "die Zeiten",
            "uz": "vaqt",
            "example": "Ich habe heute keine Zeit."
          },
          {
            "word": "Geld",
            "article": "das",
            "plural": "die Gelder",
            "uz": "pul",
            "example": "Brauchst du Geld?"
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«Mein Vater ist ___ Lehrer.» qaysi variant to'g'ri?",
              "options": [
                "der",
                "ein",
                "artiklsiz (—)"
              ],
              "ans": 2,
              "explain": "Kasb nomi «ist» bilan yakka kelsa artikl qo'yilmaydi."
            },
            {
              "prompt": "«Auf dem Tisch liegen ___ Zeitungen.»",
              "options": [
                "eine",
                "die",
                "artiklsiz (—)"
              ],
              "ans": 2,
              "explain": "Ko'plikdagi noaniq ot oldida «eine» ishlatilmaydi."
            },
            {
              "prompt": "«Er ist ___ guter Arzt.» (oldida sifat bor!)",
              "options": [
                "artiklsiz",
                "ein",
                "das"
              ],
              "ans": 1,
              "explain": "Kasb oldida sifat («guter») kelsa, «ein» qo'yiladi!"
            },
            {
              "prompt": "«Ich trinke morgens ___ Tee.»",
              "options": [
                "einen",
                "das",
                "artiklsiz (—)"
              ],
              "ans": 2,
              "explain": "Ichimlik modda nomi umumiy ma'noda artiklsiz keladi."
            }
          ],
          "puzzle": {
            "uz": "Uning opasi shifokor",
            "target": "Seine Schwester ist Ärztin.",
            "words": [
              "ist",
              "Schwester",
              "Ärztin.",
              "Seine"
            ],
            "explanation": "Kasb nomi «ist» bilan kelganda nemis tilida artikl qo'yilmaydi."
          },
          "gapFill": {
            "sentence": "Im Zimmer stehen ______ Stühle und ein Tisch.",
            "options": [
              "ein",
              "eine",
              "— (artiklsiz)",
              "der"
            ],
            "correct": 2,
            "explanation": "«Stühle» ko'plikdagi noaniq ot bo'lgani uchun artikl ishlatilmaydi."
          },
          "dialog": {
            "titleUz": "Kafeda buyurtma berish",
            "speakerDe": "Möchten Sie Tee oder Kaffee trinken?",
            "speakerUz": "Choy yoki qahva ichishni xohlaysizmi?",
            "taskUz": "Modda nomini artiklsiz ishlatib javob bering.",
            "sampleDe": "Ich möchte bitte Kaffee mit Zucker trinken."
          },
          "writingPrompt": {
            "uz": "Oila a'zongiz kasbini artiklsiz yozing (masalan: Mein Bruder ist Programmierer).",
            "hint": "Olmosh + ot + ist + kasb (artiklsiz!).",
            "sampleDe": "Meine Mutter ist Lehrerin."
          }
        },
        "questions": [
          {
            "q": "Qaysi holatda artikl QO'YILMAYDI?",
            "opts": [
              "Aniq ko'rsatilgan ot oldidan",
              "Kasb-hunar ist/werden bilan kelganda",
              "Ko'rsatish olmoshi o'rnida",
              "Birinchi bor sanaluvchi birlik ot oldidan"
            ],
            "ans": 1,
            "hint": "Kasb va millat nomi sifat qo'shilmasa artiklsiz keladi."
          },
          {
            "q": "«ein Apfel» ning ko'pligi qanday?",
            "opts": [
              "ein Äpfel",
              "eine Äpfel",
              "Äpfel",
              "der Äpfel"
            ],
            "ans": 2,
            "hint": "Noaniq ko'plikda artikl tushib qoladi: Äpfel."
          },
          {
            "q": "Qaysi gap to'g'ri?",
            "opts": [
              "Ich kaufe ein Brot und eine Milch.",
              "Er ist ein Student in Berlin.",
              "Karim wird Ingenieur.",
              "Wir haben ein Geld."
            ],
            "ans": 2,
            "hint": "«wird Ingenieur» kasb bilan artiklsiz to'g'ri shakl."
          },
          {
            "q": "Agar kasb oldidan sifat kelsa («yaxshi o'qituvchi») nima bo'ladi?",
            "opts": [
              "Artikl baribir tushadi",
              "Noaniq artikl (ein/eine) ishlatiladi",
              "Faqat die qo'yiladi",
              "Ko'plikka o'tadi"
            ],
            "ans": 1,
            "hint": "Er ist ein guter Lehrer."
          },
          {
            "q": "«Taschkent liegt in Usbekistan» da nega artikl yo'q?",
            "opts": [
              "Xato yozilgan",
              "Shahar va neytral davlat nomlari artiklsiz keladi",
              "Faqat yozma tilda tushadi",
              "Dativ bo'lgani uchun"
            ],
            "ans": 1,
            "hint": "Shahar va ko'pchilik davlat nomlari artiklsiz ishlatiladi."
          }
        ]
      },
      {
        "id": 3,
        "globalId": "A2_3",
        "level": "A2",
        "title": "Das unbestimmt-persönliche Pronomen man",
        "titleUz": "Noaniq shaxs olmoshi «man»",
        "icon": "👥",
        "color": "#6366f1",
        "xp": 50,
        "saidovRef": {
          "section": "§ 4. Das Pronomen man",
          "summary": "«man» umumiy harakatni bildiradi («odamlar», «aytiladiki», «mumkin»). Unga fe'l DOIM 3-shaxs birlikda (er/sie/es kabi) tuslanadi!",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Das unbestimmt-persönliche Pronomen man",
          "subtitleUz": "Noaniq shaxs olmoshi «man»",
          "tableHeaders": [
            "Olmosh",
            "Fe'l shakli",
            "Misol gap",
            "O'zbekcha tarjimasi"
          ],
          "tableRows": [
            [
              "man + hozirgi fe'l",
              "3-shaxs birlik (-t)",
              "In Berlin spricht man Deutsch.",
              "Berlinda nemischa gapirishadi."
            ],
            [
              "man + modal fe'l",
              "kann / darf / muss",
              "Hier darf man nicht rauchen.",
              "Bu yerda chekish mumkin emas."
            ],
            [
              "man + o'tgan zamon",
              "hat / ist ... P.II",
              "Man hat mir geholfen.",
              "Menga yordam berishdi."
            ],
            [
              "man (gapda boshqa joyda)",
              "fe'ldan keyin",
              "Heute lernt man viel Online.",
              "Bugun onlayn ko'p narsa o'rganiladi."
            ]
          ],
          "ruleSections": [
            {
              "title": "1. «man» — fe'l DOIM 3-shaxs birlik!",
              "color": "#6366f1",
              "formula": "man + fe'l (er/sie/es shakli: -t / kann / muss / ist)",
              "explanation": "O'zbek tiliga ko'pincha ko'plikda («o'qishadi», «yozishadi») yoki majhul shaklda tarjima qilinsa-da, nemis tilida «man» faqat Bosh kelishikda (Nominativ) keladi va fe'l har doim 3-shaxs birlikda bo'ladi!",
              "examples": [
                {
                  "de": "Wie schreibt man dieses Wort?",
                  "uz": "Bu so'z qanday yoziladi?"
                },
                {
                  "de": "Man lernt hier viele Sprachen.",
                  "uz": "Bu yerda ko'p tillar o'rganiladi."
                }
              ]
            },
            {
              "title": "2. «man» va «der Mann» ni adashtirmang!",
              "color": "#6366f1",
              "formula": "man (1 ta 'n', kichik harf = olmosh) ≠ der Mann (2 ta 'n' = erkak)",
              "explanation": "S. Saidov bu farqqa alohida urg'u beradi: «man» umumiy shaxs olmoshi, «der Mann» esa aniq ot (erkak kishi).",
              "examples": [
                {
                  "de": "Man kann das leicht verstehen.",
                  "uz": "Buni oson tushunish mumkin."
                },
                {
                  "de": "Der Mann versteht das.",
                  "uz": "Bu erkak buni tushunmoqda."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 4. Das Pronomen man): «man» umumiy harakatni bildiradi («odamlar», «aytiladiki», «mumkin»). Unga fe'l DOIM 3-shaxs birlikda (er/sie/es kabi) tuslanadi!",
          "voiceScriptUz": "Das unbestimmt-persönliche Pronomen man (Noaniq shaxs olmoshi «man»). S. Saidov darsligi bo'yicha: «man» umumiy harakatni bildiradi («odamlar», «aytiladiki», «mumkin»). Unga fe'l DOIM 3-shaxs birlikda (er/sie/es kabi) tuslanadi!",
          "voiceScriptDe": "Wie schreibt man dieses Wort?"
        },
        "vocabulary": [
          {
            "word": "man",
            "article": "",
            "plural": "— (faqat Nominativ)",
            "uz": "odamlar / -ishadi",
            "example": "Man spricht hier Usbekisch."
          },
          {
            "word": "sprechen",
            "article": "",
            "plural": "spricht, sprach, gesprochen",
            "uz": "gapirmoq",
            "example": "Man spricht laut."
          },
          {
            "word": "dürfen",
            "article": "",
            "plural": "darf, durfte, gedurft",
            "uz": "ruxsat bo'lmoq",
            "example": "Darf man hier sitzen?"
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "versteht, verstand",
            "uz": "tushunmoq",
            "example": "Man versteht dich gut."
          },
          {
            "word": "übersetzen",
            "article": "",
            "plural": "übersetzt, übersetzte",
            "uz": "tarjima qilmoq",
            "example": "Wie übersetzt man das?"
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "In der Bibliothek ___ man leise sprechen.",
              "options": [
                "müssen",
                "muss",
                "musst"
              ],
              "ans": 1,
              "explain": "«man» bilan modal fe'l 3-shaxs birlik: muss."
            },
            {
              "prompt": "In Österreich ___ man Deutsch.",
              "options": [
                "sprechen",
                "sprecht",
                "spricht"
              ],
              "ans": 2,
              "explain": "sprechen 3-shaxs birlikda «i» ga o'zgaradi: spricht!"
            },
            {
              "prompt": "«Bu yerda suratga olish mumkin emas»:",
              "options": [
                "Hier darf man nicht fotografieren.",
                "Hier dürfen man nicht fotografieren.",
                "Hier man darf nicht fotografieren."
              ],
              "ans": 0,
              "explain": "Hier (1) + darf (2) + man (3)..."
            },
            {
              "prompt": "«man» olmoshi qaysi kelishiklarda turlanadi?",
              "options": [
                "4 kelishikda",
                "Faqat Nominativda",
                "Faqat Dativda"
              ],
              "ans": 1,
              "explain": "«man» faqat Bosh kelishik (Nominativ) da keladi."
            }
          ],
          "puzzle": {
            "uz": "Bu yerda nemis tilida gaplashishadi",
            "target": "Hier spricht man Deutsch.",
            "words": [
              "man",
              "spricht",
              "Deutsch.",
              "Hier"
            ],
            "explanation": "«Hier» (1) + «spricht» (2-o'rin, birlik) + «man» (3) + «Deutsch»."
          },
          "gapFill": {
            "sentence": "Wie ______ man das auf Deutsch?",
            "options": [
              "sagen",
              "sagst",
              "sagt",
              "sage"
            ],
            "correct": 2,
            "explanation": "«man» bilan «sagen» 3-shaxs birlik shaklini oladi: sagt."
          },
          "dialog": {
            "titleUz": "Kutubxona qoidalari",
            "speakerDe": "Was darf man in einer Bibliothek nicht machen?",
            "speakerUz": "Kutubxonada nima qilish mumkin emas?",
            "taskUz": "«man darf nicht ...» tuzilmasidan foydalanib nemischa javob bering.",
            "sampleDe": "In einer Bibliothek darf man nicht laut sprechen."
          },
          "writingPrompt": {
            "uz": "«Shahrimizda chiroyli bog'larni ko'rish mumkin» gapini «man kann» bilan yozing.",
            "hint": "In unserer Stadt kann man schöne Parks sehen.",
            "sampleDe": "In unserer Stadt kann man schöne Parks sehen."
          }
        },
        "questions": [
          {
            "q": "«man» bilan fe'l qaysi shaxsda turadi?",
            "opts": [
              "3-shaxs ko'plik",
              "3-shaxs birlik",
              "1-shaxs birlik",
              "2-shaxs birlik"
            ],
            "ans": 1,
            "hint": "Doim er/sie/es kabi 3-shaxs birlik."
          },
          {
            "q": "«In Usbekistan ___ man Pilaw sehr gern.»",
            "opts": [
              "essen",
              "esst",
              "isst",
              "esse"
            ],
            "ans": 2,
            "hint": "essen 3-shaxs birlik: isst!"
          },
          {
            "q": "Qaysi so'z noaniq shaxs olmoshi?",
            "opts": [
              "der Mann",
              "man",
              "mein",
              "wir"
            ],
            "ans": 1,
            "hint": "Kichik harf va bitta 'n' bilan: man."
          },
          {
            "q": "«Bu yerda kirish mumkinmi?» tarjimasi:",
            "opts": [
              "Darf man hier eintreten?",
              "Dürfen man hier eintreten?",
              "Man darfst hier eintreten?",
              "Darf er Mann eintreten?"
            ],
            "ans": 0,
            "hint": "So'roq gapda fe'l 1-o'ringa chiqadi: Darf man...?"
          },
          {
            "q": "«man» ga nisbatan egalik shakli kerak bo'lsa qaysi kelishikda boshqa olmosh olinadi?",
            "opts": [
              "man Dativ/Akkusativda ishlamaydi (einem/einen olinadi)",
              "man -> mans",
              "man -> men",
              "O'zgarmaydi"
            ],
            "ans": 0,
            "hint": "Dativda «einem», Akkusativda «einen» ishlatiladi."
          }
        ]
      },
      {
        "id": 4,
        "globalId": "A2_4",
        "level": "A2",
        "title": "Die besondere Fälle der Pluralbildung",
        "titleUz": "Otlarda ko'plik yasashning maxsus holatlari",
        "icon": "🔢",
        "color": "#10b981",
        "xp": 50,
        "saidovRef": {
          "section": "§ 5. Besondere Fälle der Pluralbildung",
          "summary": "Ba'zi otlar ko'plikda -leute/-en oladi, ayrimlari esa faqat birlikda (Singulariatantum) yoki faqat ko'plikda (Pluraliatantum) ishlatiladi.",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Die besondere Fälle der Pluralbildung",
          "subtitleUz": "Otlarda ko'plik yasashning maxsus holatlari",
          "tableHeaders": [
            "Xususiy guruh",
            "Birlik",
            "Ko'plik (Plural)",
            "Izoh"
          ],
          "tableRows": [
            [
              "-mann → -leute (kasblar)",
              "der Kaufmann",
              "die Kaufleute",
              "savdogar → savdogarlar (lekin der Ehemann → die Ehemänner)"
            ],
            [
              "Chet so'zlar (-um/-us/-a)",
              "das Museum / das Thema",
              "die Museen / die Themen",
              "-um/-a o'rniga -en qo'yiladi"
            ],
            [
              "Faqat birlik (Singulariatantum)",
              "das Obst, die Milch, die Liebe",
              "— (ko'pligi yo'q!)",
              "Mevalar, sut, sevgi — fe'l doim birlikda"
            ],
            [
              "Faqat ko'plik (Pluraliatantum)",
              "—",
              "die Eltern, die Ferien, die Leute",
              "Ota-ona, ta'til, odamlar — fe'l doim ko'plikda!"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. «-mann» va lotincha «-um / -a» tugashli otlar",
              "color": "#10b981",
              "formula": "-mann → -leute | -um/-a → -en",
              "explanation": "S. Saidov darsligida kasb bildiruvchi ko'plab otlarda «-mann» ko'plikda «-leute» ga aylanadi (der Fachmann → die Fachleute). «das Museum, das Zentrum, das Thema» kabi chet so'zlar esa «-en» oladi.",
              "examples": [
                {
                  "de": "Der Seemann → die Seeleute.",
                  "uz": "Dengizchi → dengizchilar."
                },
                {
                  "de": "Wir besuchen zwei Museen.",
                  "uz": "Biz ikkita muzeyga tashrif buyuramiz."
                }
              ]
            },
            {
              "title": "2. Faqat birlik va faqat ko'plikdagi otlar!",
              "color": "#10b981",
              "formula": "Obst = birlik (schmeckt) | Eltern / Ferien = ko'plik (sind)",
              "explanation": "O'zbekchada «mevalar» ko'plik bo'lsa ham, nemischada «das Obst» doim birlikda («Das Obst ist frisch»). Aksincha «die Eltern» (ota-ona), «die Leute» (odamlar), «die Ferien» (ta'til) doim ko'plikda tuslanadi!",
              "examples": [
                {
                  "de": "Meine Eltern wohnen in Samarkand.",
                  "uz": "Ota-onam Samarqandda yashaydilar (wohnen!)."
                },
                {
                  "de": "Auf dem Tisch liegt frisches Obst.",
                  "uz": "Stolda yangi mevalar turibdi (liegt!)."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 5. Besondere Fälle der Pluralbildung): Ba'zi otlar ko'plikda -leute/-en oladi, ayrimlari esa faqat birlikda (Singulariatantum) yoki faqat ko'plikda (Pluraliatantum) ishlatiladi.",
          "voiceScriptUz": "Die besondere Fälle der Pluralbildung (Otlarda ko'plik yasashning maxsus holatlari). S. Saidov darsligi bo'yicha: Ba'zi otlar ko'plikda -leute/-en oladi, ayrimlari esa faqat birlikda (Singulariatantum) yoki faqat ko'plikda (Pluraliatantum) ishlatiladi.",
          "voiceScriptDe": "Der Seemann → die Seeleute."
        },
        "vocabulary": [
          {
            "word": "Kaufmann",
            "article": "der",
            "plural": "die Kaufleute",
            "uz": "savdogar",
            "example": "Die Kaufleute arbeiten hier."
          },
          {
            "word": "Museum",
            "article": "das",
            "plural": "die Museen",
            "uz": "muzey",
            "example": "In Berlin gibt es viele Museen."
          },
          {
            "word": "Thema",
            "article": "das",
            "plural": "die Themen",
            "uz": "mavzu",
            "example": "Alle Themen sind klar."
          },
          {
            "word": "Eltern",
            "article": "die (Pl.)",
            "plural": "die Eltern",
            "uz": "ota-ona (faqat ko'plik)",
            "example": "Meine Eltern sind zu Hause."
          },
          {
            "word": "Obst",
            "article": "das",
            "plural": "— (faqat birlik)",
            "uz": "meva-cheva",
            "example": "Das Obst ist sehr süß."
          },
          {
            "word": "Ferien",
            "article": "die (Pl.)",
            "plural": "die Ferien",
            "uz": "ta'til",
            "example": "Die Ferien beginnen bald."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«das Museum» ning to'g'ri ko'plik shaklini toping:",
              "options": [
                "die Museums",
                "die Museen",
                "die Müseume"
              ],
              "ans": 1,
              "explain": "-um qo'shimchasi -en ga almashadi: die Museen."
            },
            {
              "prompt": "«Meine Eltern ___ heute nach Buchara.»",
              "options": [
                "fährt",
                "fahren",
                "fahre"
              ],
              "ans": 1,
              "explain": "die Eltern faqat ko'plikda keladi → fahren!"
            },
            {
              "prompt": "«Das Obst ___ sehr gut.»",
              "options": [
                "schmeckt",
                "schmecken",
                "schmeckst"
              ],
              "ans": 0,
              "explain": "das Obst faqat birlikda → schmeckt!"
            },
            {
              "prompt": "«der Fachmann» (mutaxassis) ning ko'pligi:",
              "options": [
                "die Fachmänner",
                "die Fachleute",
                "die Fachmanns"
              ],
              "ans": 1,
              "explain": "Kasb ma'nosida -mann → -leute: die Fachleute."
            }
          ],
          "puzzle": {
            "uz": "Ota-onam bu shaharda yashaydilar",
            "target": "Meine Eltern wohnen in dieser Stadt.",
            "words": [
              "wohnen",
              "Eltern",
              "in",
              "dieser",
              "Stadt.",
              "Meine"
            ],
            "explanation": "«die Eltern» faqat ko'plik bo'lgani uchun fe'l «wohnen» shaklida keladi."
          },
          "gapFill": {
            "sentence": "Im Juli ______ die Sommerferien in Usbekistan.",
            "options": [
              "beginnt",
              "beginnst",
              "beginnen",
              "begonnen"
            ],
            "correct": 2,
            "explanation": "«die Sommerferien» faqat ko'plik ot bo'lgani uchun fe'l «beginnen» bo'ladi."
          },
          "dialog": {
            "titleUz": "Ta'til va muzeylar haqida",
            "speakerDe": "Wohin fahren deine Eltern in den Ferien?",
            "speakerUz": "Ta'tilda ota-onang qayerga boradilar?",
            "taskUz": "«Meine Eltern ...» bilan ko'plikdagi fe'ldan foydalanib javob bering.",
            "sampleDe": "Meine Eltern fahren in den Ferien in die Berge."
          },
          "writingPrompt": {
            "uz": "«Bugun darsda ikkita muhim mavzu bor» gapini yozing («Themen» ko'pligi bilan).",
            "hint": "Heute haben wir im Unterricht zwei wichtige Themen.",
            "sampleDe": "Heute haben wir zwei wichtige Themen."
          }
        },
        "questions": [
          {
            "q": "«das Datum» (sana) ning ko'pligi qaysi?",
            "opts": [
              "die Datums",
              "die Daten",
              "die Däten",
              "die Date"
            ],
            "ans": 1,
            "hint": "-um → -en: die Daten."
          },
          {
            "q": "Qaysi ot faqat ko'plikda (Pluraliatantum) ishlatiladi?",
            "opts": [
              "das Obst",
              "die Milch",
              "die Leute",
              "der Zucker"
            ],
            "ans": 2,
            "hint": "die Leute — faqat ko'plik."
          },
          {
            "q": "«der Zimmermann» (duradgor) ko'pligi:",
            "opts": [
              "die Zimmermänner",
              "die Zimmerleute",
              "die Zimmers",
              "die Zimmer"
            ],
            "ans": 1,
            "hint": "-mann → -leute: die Zimmerleute."
          },
          {
            "q": "«Meva stolda yotibdi» gapining to'g'ri shakli:",
            "opts": [
              "Die Öbste liegen...",
              "Das Obst liegen...",
              "Das Obst liegt auf dem Tisch.",
              "Das Obst liegst..."
            ],
            "ans": 2,
            "hint": "das Obst doim birlikda: liegt."
          },
          {
            "q": "«das Thema» ko'pligi qaysi?",
            "opts": [
              "die Themas",
              "die Themen",
              "die Themä",
              "die Theme"
            ],
            "ans": 1,
            "hint": "-a → -en: die Themen."
          }
        ]
      },
      {
        "id": 5,
        "globalId": "A2_5",
        "level": "A2",
        "title": "Die zusammengesetzten Substantive",
        "titleUz": "Qo'shma otlarning yasalishi va jinsi",
        "icon": "🧱",
        "color": "#8b5cf6",
        "xp": 50,
        "saidovRef": {
          "section": "§ 6. Zusammengesetzte Substantive",
          "summary": "Qo'shma ot (aniqlovchi + asosiy so'z) yasalishida ARTIKL va KO'PLIKni har doim OXIRGI asosiy so'z (Grundwort) belgilaydi!",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Die zusammengesetzten Substantive",
          "subtitleUz": "Qo'shma otlarning yasalishi va jinsi",
          "tableHeaders": [
            "1-so'z (Aniqlovchi)",
            "Bog'lovchi",
            "2-so'z (Asosiy — ARTIKL!)",
            "Yangi qo'shma ot"
          ],
          "tableRows": [
            [
              "das Haus",
              "—",
              "die Tür",
              "die Haustür (ko'pligi: die Haustüren)"
            ],
            [
              "die Sprache",
              "—",
              "der Unterricht",
              "der Sprachunterricht"
            ],
            [
              "der Arbeit",
              "-s-",
              "das Zimmer",
              "das Arbeitszimmer"
            ],
            [
              "die Blume",
              "-n-",
              "der Garten",
              "der Blumengarten"
            ],
            [
              "der Freund",
              "-es-",
              "der Kreis",
              "der Freundeskreis"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Oltin qoida: Oxirgi so'z qirol!",
              "color": "#8b5cf6",
              "formula": "Artikl(so'z1 + so'z2) = Artikl(so'z2)",
              "explanation": "S. Saidov bo'yicha qo'shma otning boshi qaysi artiklda bo'lishidan qat'i nazar, yangi qo'shma otning jinsi va ko'pligi FAQAT oxirgi so'zga (Grundwort) qarab belgilanadi!",
              "examples": [
                {
                  "de": "die Arbeit + der Tisch = der Arbeitstisch",
                  "uz": "Ish stoli (chunki der Tisch erkak jinsi)."
                },
                {
                  "de": "das Deutsch + die Stunde = die Deutschstunde",
                  "uz": "Nemis tili darsi (chunki die Stunde)."
                }
              ]
            },
            {
              "title": "2. Bog'lovchi harflar (-s-, -n-, -er-)",
              "color": "#8b5cf6",
              "formula": "Fugenelemente: -s- / -es- / -n- / -er-",
              "explanation": "Talaffuzni ravon qilish uchun ba'zi qo'shma otlar o'rtasiga «-s-» (masalan: der Geburtstag, das Arbeitszimmer) yoki «-n-» (der Blumengarten) qo'shiladi; sifat+ot da esa bog'lovchi bo'lmaydi (die Großstadt).",
              "examples": [
                {
                  "de": "die Geburtstagsparty",
                  "uz": "Tug'ilgan kun ziyofati (-s- bilan)."
                },
                {
                  "de": "die Hauptstadt",
                  "uz": "Poytaxt (sifat haupt + die Stadt)."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 6. Zusammengesetzte Substantive): Qo'shma ot (aniqlovchi + asosiy so'z) yasalishida ARTIKL va KO'PLIKni har doim OXIRGI asosiy so'z (Grundwort) belgilaydi!",
          "voiceScriptUz": "Die zusammengesetzten Substantive (Qo'shma otlarning yasalishi va jinsi). S. Saidov darsligi bo'yicha: Qo'shma ot (aniqlovchi + asosiy so'z) yasalishida ARTIKL va KO'PLIKni har doim OXIRGI asosiy so'z (Grundwort) belgilaydi!",
          "voiceScriptDe": "die Arbeit + der Tisch = der Arbeitstisch"
        },
        "vocabulary": [
          {
            "word": "Haustür",
            "article": "die",
            "plural": "die Haustüren",
            "uz": "uy eshigi",
            "example": "Öffne bitte die Haustür!"
          },
          {
            "word": "Arbeitszimmer",
            "article": "das",
            "plural": "die Arbeitszimmer",
            "uz": "ish xonasi",
            "example": "Mein Arbeitszimmer ist hell."
          },
          {
            "word": "Wörterbuch",
            "article": "das",
            "plural": "die Wörterbücher",
            "uz": "lug'at",
            "example": "Ich brauche ein Wörterbuch."
          },
          {
            "word": "Hauptstadt",
            "article": "die",
            "plural": "die Hauptstädte",
            "uz": "poytaxt",
            "example": "Taschkent ist die Hauptstadt."
          },
          {
            "word": "Geburtstag",
            "article": "der",
            "plural": "die Geburtstage",
            "uz": "tug'ilgan kun",
            "example": "Wann hast du Geburtstag?"
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«das Haus + die Tür» qo'shma otining artikli qaysi?",
              "options": [
                "das",
                "die",
                "der"
              ],
              "ans": 1,
              "explain": "Oxirgi so'z «die Tür» bo'lgani uchun: die Haustür!"
            },
            {
              "prompt": "«die Arbeit + der Tag» to'g'ri birikmasi:",
              "options": [
                "die Arbeittag",
                "der Arbeitstag",
                "das Arbeitstag"
              ],
              "ans": 1,
              "explain": "Oxirgi so'z der Tag va o'rtada bog'lovchi -s-: der Arbeitstag."
            },
            {
              "prompt": "«das Wort + das Buch» → «lug'at» artikli:",
              "options": [
                "der Wörterbuch",
                "die Wörterbuch",
                "das Wörterbuch"
              ],
              "ans": 2,
              "explain": "Oxirgi so'z «das Buch» → das Wörterbuch."
            },
            {
              "prompt": "«der Freund + der Kreis»:",
              "options": [
                "der Freundeskreis",
                "die Freundkreis",
                "das Freundeskreis"
              ],
              "ans": 0,
              "explain": "Oxirgi so'z der Kreis → der Freundeskreis."
            }
          ],
          "puzzle": {
            "uz": "Bu mening yangi lug'atim",
            "target": "Das ist mein neues Wörterbuch.",
            "words": [
              "mein",
              "ist",
              "neues",
              "Wörterbuch.",
              "Das"
            ],
            "explanation": "«Wörterbuch» oxirgi so'zi «das Buch» bo'lgani uchun «neues» o'rta jinsda keldi."
          },
          "gapFill": {
            "sentence": "Berlin ist ______ Hauptstadt von Deutschland.",
            "options": [
              "der",
              "die",
              "das",
              "den"
            ],
            "correct": 1,
            "explanation": "«die Stadt» ayol jinsi bo'lgani uchun «die Hauptstadt» bo'ladi."
          },
          "dialog": {
            "titleUz": "Uy va xonalar haqida",
            "speakerDe": "Hast du ein eigenes Arbeitszimmer zu Hause?",
            "speakerUz": "Uyda o'z ish xonang bormi?",
            "taskUz": "Qo'shma ot («Arbeitszimmer», «Schlafzimmer», «Wohnzimmer») dan foydalanib javob yozing.",
            "sampleDe": "Ja, ich habe ein helles Arbeitszimmer."
          },
          "writingPrompt": {
            "uz": "Ikki so'zdan tuzilgan bitta nemischa qo'shma ot bilan gap tuzing (masalan: Wörterbuch yoki Geburtstag).",
            "hint": "Masalan: Ich habe heute ein neues Wörterbuch gekauft.",
            "sampleDe": "Ich brauche heute ein deutsches Wörterbuch."
          }
        },
        "questions": [
          {
            "q": "Qo'shma otning artikli qaysi qismiga bog'liq?",
            "opts": [
              "Birinchi so'zga",
              "Ikkinchi (oxirgi) so'zga",
              "Ikkalasiga ham",
              "Doim das bo'ladi"
            ],
            "ans": 1,
            "hint": "Har doim oxirgi asosiy so'z (Grundwort) artiklini belgilaydi."
          },
          {
            "q": "«der Sommer + die Ferien» qo'shilganda qaysi maqomda bo'ladi?",
            "opts": [
              "Birlik (das)",
              "Ko'plik (die Sommerferien)",
              "Erkak jinsi",
              "O'zgarmaydi"
            ],
            "ans": 1,
            "hint": "Oxirgi so'z «die Ferien» ko'plik bo'lgani uchun ko'plik!"
          },
          {
            "q": "«das Schlaf + das Zimmer» artikli:",
            "opts": [
              "der Schlafzimmer",
              "die Schlafzimmer",
              "das Schlafzimmer",
              "den Schlafzimmer"
            ],
            "ans": 2,
            "hint": "das Zimmer → das Schlafzimmer."
          },
          {
            "q": "Qaysi qo'shma otda «-s-» bog'lovchisi bor?",
            "opts": [
              "Haustür",
              "Geburtstag",
              "Großstadt",
              "Schreibtisch"
            ],
            "ans": 1,
            "hint": "Geburt + s + Tag."
          },
          {
            "q": "«die Klasse + der Raum» (sinfxona) artikli:",
            "opts": [
              "die Klassenraum",
              "der Klassenraum",
              "das Klassenraum",
              "eine Klassenraum"
            ],
            "ans": 1,
            "hint": "Oxirgi so'z der Raum → der Klassenraum."
          }
        ]
      },
      {
        "id": 6,
        "globalId": "A2_6",
        "level": "A2",
        "title": "Die Deklination der Substantive",
        "titleUz": "Otlarning turlanishi: 4 ta kelishik (Kasus) tizimi",
        "icon": "📊",
        "color": "#0284c7",
        "xp": 50,
        "saidovRef": {
          "section": "§ 7. Die Deklination der Substantive (Umumiy kelishiklar)",
          "summary": "Nemis tilida otning turlanishi asosan uning ARTIKLI o'zgarishi orqali ko'rsatiladi: Nominativ, Genitiv, Dativ, Akkusativ.",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Die Deklination der Substantive",
          "subtitleUz": "Otlarning turlanishi: 4 ta kelishik (Kasus) tizimi",
          "tableHeaders": [
            "Kelishik",
            "So'roqlari",
            "der (Erkak)",
            "das (O'rta)",
            "die (Ayol)",
            "die (Ko'plik)"
          ],
          "tableRows": [
            [
              "Nominativ (Bosh)",
              "Wer? Was?",
              "der Freund",
              "das Kind",
              "die Frau",
              "die Freunde"
            ],
            [
              "Genitiv (Qaratqich)",
              "Wessen?",
              "des Freundes",
              "des Kindes",
              "der Frau",
              "der Freunde"
            ],
            [
              "Dativ (Jo'nalish)",
              "Wem? Wo?",
              "dem Freund",
              "dem Kind",
              "der Frau",
              "den Freunden"
            ],
            [
              "Akkusativ (Tushum)",
              "Wen? Was?",
              "den Freund",
              "das Kind",
              "die Frau",
              "die Freunde"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. 4 ta kelishik va ularning savollari",
              "color": "#0284c7",
              "formula": "Nom (Wer/Was?) • Gen (Wessen?) • Dat (Wem?) • Akk (Wen/Was?)",
              "explanation": "S. Saidov darsligida otlar 3 xil turlanadi: Kuchli (erkak/o'rta), Kuchsiz (ba'zi jonli erkak otlar), Ayol (o'zgarmas). Har bir kelishikda otning vazifasini birinchi navbatda uning artikli ko'rsatadi.",
              "examples": [
                {
                  "de": "Der Lehrer (Nom.) fragt den Schüler (Akk.).",
                  "uz": "O'qituvchi o'quvchidan so'rayapti."
                },
                {
                  "de": "Ich gebe dem Freund (Dat.) das Buch des Bruders (Gen.).",
                  "uz": "Men do'stimga akamning kitobini beryapman."
                }
              ]
            },
            {
              "title": "2. Eslab qolish siri",
              "color": "#0284c7",
              "formula": "Akk: faqat der→den! | Dat: der/das→dem, die→der, Pl→den +n!",
              "explanation": "Akkusativda faqat erkak jinsi (der → den) o'zgaradi. Dativda esa der va das «dem» ga, ayol «die» «der» ga, ko'plik «die» esa «den» (+ot oxirida -n) ga o'tadi.",
              "examples": [
                {
                  "de": "Ich sehe den Tisch (Akk.).",
                  "uz": "Men stolni ko'ryapman."
                },
                {
                  "de": "Ich danke der Mutter (Dat.).",
                  "uz": "Men onamga rahmat aytaman."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 7. Die Deklination der Substantive (Umumiy kelishiklar)): Nemis tilida otning turlanishi asosan uning ARTIKLI o'zgarishi orqali ko'rsatiladi: Nominativ, Genitiv, Dativ, Akkusativ.",
          "voiceScriptUz": "Die Deklination der Substantive (Otlarning turlanishi: 4 ta kelishik (Kasus) tizimi). S. Saidov darsligi bo'yicha: Nemis tilida otning turlanishi asosan uning ARTIKLI o'zgarishi orqali ko'rsatiladi: Nominativ, Genitiv, Dativ, Akkusativ.",
          "voiceScriptDe": "Der Lehrer (Nom.) fragt den Schüler (Akk.)."
        },
        "vocabulary": [
          {
            "word": "Freund",
            "article": "der",
            "plural": "die Freunde",
            "uz": "do'st",
            "example": "Ich helfe dem Freund."
          },
          {
            "word": "Lehrer",
            "article": "der",
            "plural": "die Lehrer",
            "uz": "o'qituvchi",
            "example": "Das Buch des Lehrers liegt hier."
          },
          {
            "word": "Frau",
            "article": "die",
            "plural": "die Frauen",
            "uz": "ayol",
            "example": "Er schenkt der Frau Blumen."
          },
          {
            "word": "Kind",
            "article": "das",
            "plural": "die Kinder",
            "uz": "bola",
            "example": "Wir spielen mit den Kindern."
          },
          {
            "word": "fragen (+Akk)",
            "article": "",
            "plural": "fragt, fragte, gefragt",
            "uz": "so'ramoq",
            "example": "Ich frage den Lehrer."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«Wessen Buch ist das?» savoli qaysi kelishikniki?",
              "options": [
                "Nominativ",
                "Genitiv",
                "Dativ"
              ],
              "ans": 1,
              "explain": "Wessen? (Kimning?) — Genitiv kelishigi."
            },
            {
              "prompt": "«Ich danke ___ Lehrer.» (danken + Dativ!)",
              "options": [
                "den",
                "dem",
                "des"
              ],
              "ans": 1,
              "explain": "Dativda erkak jinsi «der» → «dem» bo'ladi."
            },
            {
              "prompt": "«Wir besuchen ___ Freund.» (besuchen + Akkusativ)",
              "options": [
                "dem",
                "den",
                "des"
              ],
              "ans": 1,
              "explain": "Akkusativda «der» → «den» bo'ladi."
            },
            {
              "prompt": "«Das Zimmer ___ Mutter» (Genitiv ayol jinsi)",
              "options": [
                "die",
                "dem",
                "der"
              ],
              "ans": 2,
              "explain": "Genitiv va Dativda ayol jinsi «die» → «der»."
            }
          ],
          "puzzle": {
            "uz": "Men o'qituvchiga savol beryapman",
            "target": "Ich frage den Lehrer.",
            "words": [
              "den",
              "frage",
              "Lehrer.",
              "Ich"
            ],
            "explanation": "«fragen» fe'li Akkusativ talab qiladi, shuning uchun «der Lehrer» → «den Lehrer»."
          },
          "gapFill": {
            "sentence": "Der Schüler antwortet ______ Lehrerin höflich.",
            "options": [
              "die",
              "dem",
              "der",
              "den"
            ],
            "correct": 2,
            "explanation": "«antworten» fe'li Dativ talab qiladi; «die Lehrerin» Dativda «der Lehrerin» ga o'zgaradi."
          },
          "dialog": {
            "titleUz": "Kitob qaytarish",
            "speakerDe": "Wem gibst du heute das Buch?",
            "speakerUz": "Bugun kitobni kimga beryapsan?",
            "taskUz": "Javobda «dem Freund» yoki «der Freundin» (Dativ!) ishlating.",
            "sampleDe": "Ich gebe das Buch heute dem Freund."
          },
          "writingPrompt": {
            "uz": "«Men do'stimning kitobini o'qiyapman» (Genitiv: des Freundes) gapini yozing.",
            "hint": "Ich lese das Buch des Freundes.",
            "sampleDe": "Ich lese das Buch des Freundes."
          }
        },
        "questions": [
          {
            "q": "«Wem?» so'rog'iga qaysi kelishik javob beradi?",
            "opts": [
              "Nominativ",
              "Genitiv",
              "Dativ",
              "Akkusativ"
            ],
            "ans": 2,
            "hint": "Wem? (Kimga?) — Dativ."
          },
          {
            "q": "Akkusativda qaysi jins artikli o'zgaradi?",
            "opts": [
              "Faqat die",
              "Faqat das",
              "Faqat der (→ den)",
              "Hammasi o'zgaradi"
            ],
            "ans": 2,
            "hint": "Faqat erkak jinsi birlik: der → den."
          },
          {
            "q": "Dativ ko'plikda «die Kinder» qanday shaklga kiradi?",
            "opts": [
              "dem Kinder",
              "den Kinder",
              "den Kindern",
              "der Kinder"
            ],
            "ans": 2,
            "hint": "Dativ ko'plikda «den» + ot oxiriga «-n»: den Kindern."
          },
          {
            "q": "Genitivda «das Haus» qanday yoziladi?",
            "opts": [
              "dem Haus",
              "des Hauses",
              "den Haus",
              "der Hauses"
            ],
            "ans": 1,
            "hint": "Kuchli turlanish Genitiv: des Hauses."
          },
          {
            "q": "«Ich helfe ___ Kind.» (helfen + Dativ)",
            "opts": [
              "das",
              "des",
              "dem",
              "den"
            ],
            "ans": 2,
            "hint": "das Kind → Dativda dem Kind."
          }
        ]
      },
      {
        "id": 7,
        "globalId": "A2_7",
        "level": "A2",
        "title": "Die starke Deklination der Substantive",
        "titleUz": "Otlarning kuchli turlanishi (Genitiv: -s / -es)",
        "icon": "💪",
        "color": "#059669",
        "xp": 50,
        "saidovRef": {
          "section": "§ 8. Die starke Deklination (Kuchli turlanish)",
          "summary": "Ko'pchilik erkak (der) va DEYARLI BARCHA o'rta (das) otlar kuchli turlanadi: asosiy belgisi — Genitivda ot oxiriga -s yoki -es qo'shilishi!",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Die starke Deklination der Substantive",
          "subtitleUz": "Otlarning kuchli turlanishi (Genitiv: -s / -es)",
          "tableHeaders": [
            "Kelishik",
            "Bir bo'g'inli (-es)",
            "Ko'p bo'g'inli (-s)",
            "-s/-ß/-x/-z bilan (-es)"
          ],
          "tableRows": [
            [
              "Nominativ",
              "der Tag / das Kind",
              "der Lehrer / das Fenster",
              "das Haus / der Tisch"
            ],
            [
              "Genitiv",
              "des Tages / des Kindes",
              "des Lehrers / des Fensters",
              "des Hauses / des Tisches"
            ],
            [
              "Dativ",
              "dem Tag(e) / dem Kind(e)",
              "dem Lehrer / dem Fenster",
              "dem Haus / dem Tisch"
            ],
            [
              "Akkusativ",
              "den Tag / das Kind",
              "den Lehrer / das Fenster",
              "das Haus / der -> das"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Kuchli turlanish belgisi: Genitivda «-s» yoki «-es»",
              "color": "#059669",
              "formula": "des + ot + -(e)s",
              "explanation": "S. Saidov qoidasiga ko'ra: «-s, -ß, -z, -tz, -sch» tovushlari bilan tugagan otlar hamda ko'pincha bir bo'g'inli otlar Genitivda talaffuz qulayligi uchun «-es» oladi (des Hauses, des Tages, des Platzes). Ko'p bo'g'inli «-er, -el, -en» otlar esa «-s» oladi (des Bruders, des Zimmers).",
              "examples": [
                {
                  "de": "Das Dach des Hauses ist rot.",
                  "uz": "Uyning tomi qizil (das Haus → des Hauses)."
                },
                {
                  "de": "Die Tasche des Bruders liegt hier.",
                  "uz": "Akamning sumkasi shu yerda (der Bruder → des Bruders)."
                }
              ]
            },
            {
              "title": "2. Qadimgi Dativ «-e» izi",
              "color": "#059669",
              "formula": "zu Hause, im Grunde, am Tage",
              "explanation": "Hozirgi zamonda Dativda qo'shimcha tushib qolgan, lekin «zu Hause» (uyda), «im Laufe» (davomida) kabi turg'un iboralarda saqlangan.",
              "examples": [
                {
                  "de": "Mein Vater ist zu Hause.",
                  "uz": "Otam uyda (turg'un Dativ -e shakli)."
                },
                {
                  "de": "Wir bleiben den ganzen Tag.",
                  "uz": "Biz kun bo'yi qolamiz."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 8. Die starke Deklination (Kuchli turlanish)): Ko'pchilik erkak (der) va DEYARLI BARCHA o'rta (das) otlar kuchli turlanadi: asosiy belgisi — Genitivda ot oxiriga -s yoki -es qo'shilishi!",
          "voiceScriptUz": "Die starke Deklination der Substantive (Otlarning kuchli turlanishi (Genitiv: -s / -es)). S. Saidov darsligi bo'yicha: Ko'pchilik erkak (der) va DEYARLI BARCHA o'rta (das) otlar kuchli turlanadi: asosiy belgisi — Genitivda ot oxiriga -s yoki -es qo'shilishi!",
          "voiceScriptDe": "Das Dach des Hauses ist rot."
        },
        "vocabulary": [
          {
            "word": "Tag",
            "article": "der",
            "plural": "die Tage",
            "uz": "kun",
            "example": "Am Anfang des Tages."
          },
          {
            "word": "Haus",
            "article": "das",
            "plural": "die Häuser",
            "uz": "uy",
            "example": "Die Tür des Hauses."
          },
          {
            "word": "Zimmer",
            "article": "das",
            "plural": "die Zimmer",
            "uz": "xona",
            "example": "Die Fenster des Zimmers."
          },
          {
            "word": "Platz",
            "article": "der",
            "plural": "die Plätze",
            "uz": "maydon / joy",
            "example": "In der Mitte des Platzes."
          },
          {
            "word": "Tisch",
            "article": "der",
            "plural": "die Tische",
            "uz": "stol",
            "example": "Die Farbe des Tisches."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«der Lehrer» Genitiv birlikda qanday?",
              "options": [
                "des Lehrer",
                "des Lehrers",
                "des Lehreres"
              ],
              "ans": 1,
              "explain": "-er bilan tugagani uchun faqat -s: des Lehrers."
            },
            {
              "prompt": "«das Haus» Genitivda:",
              "options": [
                "des Hauss",
                "des Haus",
                "des Hauses"
              ],
              "ans": 2,
              "explain": "-s bilan tugagani uchun -es shart: des Hauses!"
            },
            {
              "prompt": "«der Platz» (maydon) Genitivda:",
              "options": [
                "des Platzes",
                "des Platzs",
                "dem Platzes"
              ],
              "ans": 0,
              "explain": "-z bilan tugagani uchun -es oladi: des Platzes."
            },
            {
              "prompt": "Qaysi jinsdagi barcha otlar (das Herz dan tashqari) kuchli turlanadi?",
              "options": [
                "Ayol (die)",
                "O'rta (das)",
                "Ko'plik"
              ],
              "ans": 1,
              "explain": "O'rta jins otlari kuchli turlanadi."
            }
          ],
          "puzzle": {
            "uz": "Bu xonaning derazasi katta",
            "target": "Das Fenster des Zimmers ist groß.",
            "words": [
              "des",
              "Fenster",
              "Zimmers",
              "ist",
              "groß.",
              "Das"
            ],
            "explanation": "«das Zimmer» Genitivda «des Zimmers» bo'ladi (-er → -s)."
          },
          "gapFill": {
            "sentence": "Wir stehen in der Mitte ______.",
            "options": [
              "des Platz",
              "des Platzes",
              "dem Platz",
              "der Platzes"
            ],
            "correct": 1,
            "explanation": "«der Platz» -z bilan tugagani uchun Genitivda «des Platzes» oladi."
          },
          "dialog": {
            "titleUz": "Uy va xona tavsifi",
            "speakerDe": "Wie groß ist die Tür deines Hauses?",
            "speakerUz": "Uyingning eshigi qanchalik katta?",
            "taskUz": "Genitivda (-s/-es) bitta misol keltirib javob bering.",
            "sampleDe": "Die Tür des Hauses ist groß und braun."
          },
          "writingPrompt": {
            "uz": "«Akamning stoli juda toza» gapini Genitiv (des Bruders) bilan yozing.",
            "hint": "Der Tisch des Bruders ist sehr sauber.",
            "sampleDe": "Der Tisch des Bruders ist sehr sauber."
          }
        },
        "questions": [
          {
            "q": "Kuchli turlanishning bosh belgisi qaysi kelishikda ko'rinadi?",
            "opts": [
              "Nominativda",
              "Genitivda (-s / -es)",
              "Akkusativda",
              "Faqat ko'plikda"
            ],
            "ans": 1,
            "hint": "Genitiv birlikda -s/-es qo'shimchasi."
          },
          {
            "q": "Qaysi ot Genitivda albatta «-es» oladi?",
            "opts": [
              "der Vater",
              "das Messer",
              "der Tisch",
              "das Mädchen"
            ],
            "ans": 2,
            "hint": "Bir bo'g'inli va -sch bilan tugagan «der Tisch» → des Tisches."
          },
          {
            "q": "«der Garten» (bog') Genitiv shakli:",
            "opts": [
              "des Gartens",
              "des Gartenes",
              "dem Gartens",
              "der Garten"
            ],
            "ans": 0,
            "hint": "-en bilan tugagan otga faqat -s: des Gartens."
          },
          {
            "q": "«zu Hause» iborasi nimani ko'rsatadi?",
            "opts": [
              "Ko'plikni",
              "Turg'un Dativ -e izini",
              "Akkusativni",
              "Fe'lni"
            ],
            "ans": 1,
            "hint": "Qadimgi Dativ -e qoldig'i."
          },
          {
            "q": "«das Buch» Genitivda:",
            "opts": [
              "des Buchs / des Buches",
              "dem Buch",
              "den Buches",
              "der Buches"
            ],
            "ans": 0,
            "hint": "Bir bo'g'inli so'zda des Buches (yoki des Buchs)."
          }
        ]
      },
      {
        "id": 8,
        "globalId": "A2_8",
        "level": "A2",
        "title": "Die weibliche Deklination der Substantive",
        "titleUz": "Ayol jinsli otlarning turlanishi",
        "icon": "👩",
        "color": "#ec4899",
        "xp": 50,
        "saidovRef": {
          "section": "§ 9. Die weibliche Deklination",
          "summary": "Ayol jinsli (die) otlar birlikda HECH QANDAY kelishik qo'shimchasi OLMAYDI! Faqat artikl «die → der → der → die» bo'lib o'zgaradi.",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Die weibliche Deklination der Substantive",
          "subtitleUz": "Ayol jinsli otlarning turlanishi",
          "tableHeaders": [
            "Kelishik",
            "Aniq artikl",
            "Noaniq / inkor",
            "Misol (die Frau / die Schule)"
          ],
          "tableRows": [
            [
              "Nominativ",
              "die",
              "eine / keine",
              "Die Frau arbeitet. / Die Schule ist neu."
            ],
            [
              "Genitiv",
              "der",
              "einer / keiner",
              "Die Tasche der Frau / Das Dach der Schule"
            ],
            [
              "Dativ",
              "der",
              "einer / keiner",
              "Ich helfe der Frau / Ich bin in der Schule"
            ],
            [
              "Akkusativ",
              "die",
              "eine / keine",
              "Ich sehe die Frau / Ich liebe die Schule"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Eng oson qoida: Ayol jinsida otga qo'shimcha yo'q!",
              "color": "#ec4899",
              "formula": "Ot oxiri O'ZGARMAYDI — faqat die ↔ der!",
              "explanation": "S. Saidov darsligida ayol turlanishi eng ixcham turlanish sifatida berilgan: Nominativ va Akkusativda «die» («eine»), Genitiv va Dativda esa «der» («einer») turadi. Otning o'ziga hech qachon -s yoki -n qo'shilmaydi (birlikda!).",
              "examples": [
                {
                  "de": "Der Brief der Schwester (Genitiv — der!).",
                  "uz": "Singilning xati."
                },
                {
                  "de": "Ich gebe der Schwester das Buch (Dativ — der!).",
                  "uz": "Singilga kitob beryapman."
                }
              ]
            },
            {
              "title": "2. Genitiv va Dativ bir xil («der» / «einer»)",
              "color": "#ec4899",
              "formula": "Ma'noni gapdagi o'rin va predlog ajratadi",
              "explanation": "«der Frau» ikki xil vazifada keladi: ot oldidan egalik bo'lsa Genitiv («die Tasche der Frau»), fe'l yoki predlogdan keyin kelsa Dativ («mit der Frau», «ich helfe der Frau»).",
              "examples": [
                {
                  "de": "Sie spricht mit einer Freundin.",
                  "uz": "U dugonasi bilan gaplashyapti (Dativ)."
                },
                {
                  "de": "Sie liest den Brief einer Freundin.",
                  "uz": "U dugonasining xatini o'qiyapti (Genitiv)."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 9. Die weibliche Deklination): Ayol jinsli (die) otlar birlikda HECH QANDAY kelishik qo'shimchasi OLMAYDI! Faqat artikl «die → der → der → die» bo'lib o'zgaradi.",
          "voiceScriptUz": "Die weibliche Deklination der Substantive (Ayol jinsli otlarning turlanishi). S. Saidov darsligi bo'yicha: Ayol jinsli (die) otlar birlikda HECH QANDAY kelishik qo'shimchasi OLMAYDI! Faqat artikl «die → der → der → die» bo'lib o'zgaradi.",
          "voiceScriptDe": "Der Brief der Schwester (Genitiv — der!)."
        },
        "vocabulary": [
          {
            "word": "Schwester",
            "article": "die",
            "plural": "die Schwestern",
            "uz": "opa / singil",
            "example": "Ich rufe die Schwester."
          },
          {
            "word": "Schule",
            "article": "die",
            "plural": "die Schulen",
            "uz": "maktab",
            "example": "Er lernt in der Schule."
          },
          {
            "word": "Tasche",
            "article": "die",
            "plural": "die Taschen",
            "uz": "sumka",
            "example": "Die Tasche der Lehrerin ist neu."
          },
          {
            "word": "Zeitung",
            "article": "die",
            "plural": "die Zeitungen",
            "uz": "gazeta",
            "example": "Er liest eine Zeitung."
          },
          {
            "word": "Stadt",
            "article": "die",
            "plural": "die Städte",
            "uz": "shahar",
            "example": "Die Straßen der Stadt sind breit."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "Ayol jinsi otlari birlikda Genitivda oxiriga «-s» oladimi?",
              "options": [
                "Ha, oladi",
                "Yo'q, hech qachon olmaydi",
                "Faqat ko'p bo'g'inlida"
              ],
              "ans": 1,
              "explain": "Birlikdagi ayol otlar oxiri o'zgarmaydi!"
            },
            {
              "prompt": "«Ich danke ___ Mutter.» (danken + Dativ)",
              "options": [
                "die",
                "eine",
                "der"
              ],
              "ans": 2,
              "explain": "Dativ ayol jinsi: der Mutter."
            },
            {
              "prompt": "«Die Straßen ___ Stadt sind schön.» (Genitiv)",
              "options": [
                "die",
                "der",
                "dem"
              ],
              "ans": 1,
              "explain": "Genitiv ayol jinsi: der Stadt."
            },
            {
              "prompt": "«Ich kaufe ___ Tasche.» (Akkusativ)",
              "options": [
                "der",
                "einer",
                "eine"
              ],
              "ans": 2,
              "explain": "Akkusativ ayol jinsi: die / eine."
            }
          ],
          "puzzle": {
            "uz": "Bu mening singlimning xonasi",
            "target": "Das ist das Zimmer der Schwester.",
            "words": [
              "das",
              "ist",
              "Zimmer",
              "der",
              "Schwester.",
              "Das"
            ],
            "explanation": "«die Schwester» Genitivda «der Schwester» bo'ladi, otga qo'shimcha qo'shilmaydi."
          },
          "gapFill": {
            "sentence": "Die Lehrerin steht vor ______ Tafel.",
            "options": [
              "die",
              "der",
              "dem",
              "den"
            ],
            "correct": 1,
            "explanation": "«vor» + «Wo?» (Dativ) → «die Tafel» Dativda «der Tafel» bo'ladi."
          },
          "dialog": {
            "titleUz": "Maktab va dugona haqida",
            "speakerDe": "Wem schreibst du heute eine Nachricht?",
            "speakerUz": "Bugun kimga xabar yozyapsan?",
            "taskUz": "Javobingizda ayol jinsi Dativ («der Schwester» / «einer Freundin») ishlating.",
            "sampleDe": "Ich schreibe heute einer Freundin eine Nachricht."
          },
          "writingPrompt": {
            "uz": "«Shaharning ko'chalari juda chiroyli» gapini nemis tilida yozing (der Stadt).",
            "hint": "Die Straßen der Stadt sind sehr schön.",
            "sampleDe": "Die Straßen der Stadt sind sehr schön."
          }
        },
        "questions": [
          {
            "q": "Ayol jinsli otning birlikda necha kelishik qo'shimchasi bor?",
            "opts": [
              "2 ta",
              "4 ta",
              "0 ta (qo'shimcha olmaydi)",
              "Faqat -en"
            ],
            "ans": 2,
            "hint": "Birlikda ayol jinsi otlariga qo'shimcha qo'shilmaydi."
          },
          {
            "q": "«der Lehrerin» qaysi kelishiklarda uchrashi mumkin?",
            "opts": [
              "Nom va Akk",
              "Genitiv va Dativ",
              "Faqat Akkusativ",
              "Faqat Nominativ"
            ],
            "ans": 1,
            "hint": "Genitiv va Dativda die → der."
          },
          {
            "q": "«U onasiga yordam beryapti» gapini toping.",
            "opts": [
              "Er hilft die Mutter.",
              "Er hilft der Mutter.",
              "Er hilft dem Mutter.",
              "Er hilft der Mutters."
            ],
            "ans": 1,
            "hint": "helfen + Dativ → der Mutter."
          },
          {
            "q": "«Eine Zeitung» Akkusativda qanday bo'ladi?",
            "opts": [
              "einer Zeitung",
              "einen Zeitung",
              "eine Zeitung",
              "ein Zeitung"
            ],
            "ans": 2,
            "hint": "Ayol jinsida Nominativ va Akkusativ bir xil: eine."
          },
          {
            "q": "«in der Schule» qaysi savolga javob?",
            "opts": [
              "Wohin?",
              "Wo? (Dativ)",
              "Wessen?",
              "Wen?"
            ],
            "ans": 1,
            "hint": "«in + der» = Wo? (Dativ)."
          }
        ]
      },
      {
        "id": 9,
        "globalId": "A2_9",
        "level": "A2",
        "title": "Die Deklination der Substantive im Plural",
        "titleUz": "Otlarning ko'plikda turlanishi (Dativ: -n)",
        "icon": "👨‍👩‍👧‍👦",
        "color": "#14b8a6",
        "xp": 50,
        "saidovRef": {
          "section": "§ 10. Deklination im Plural",
          "summary": "Ko'plikda barcha jinslar bir xil turlanadi: Nom/Akk «die», Genitiv «der», Dativ «den» VA Dativda ot oxiriga «-n» qo'shiladi!",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Die Deklination der Substantive im Plural",
          "subtitleUz": "Otlarning ko'plikda turlanishi (Dativ: -n)",
          "tableHeaders": [
            "Kelishik",
            "Aniq artikl",
            "Ot (-er/-e/-el)",
            "Ot (oxiri -n yoki -s bo'lsa!)"
          ],
          "tableRows": [
            [
              "Nominativ",
              "die",
              "die Kinder / die Tische",
              "die Frauen / die Autos"
            ],
            [
              "Genitiv",
              "der",
              "der Kinder / der Tische",
              "der Frauen / der Autos"
            ],
            [
              "Dativ",
              "den (+ -n!)",
              "den Kindern / den Tischen",
              "den Frauen / den Autos (qo'shilmaydi!)"
            ],
            [
              "Akkusativ",
              "die",
              "die Kinder / die Tische",
              "die Frauen / die Autos"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Dativ ko'plik qoidasi: den + ot + «-n»",
              "color": "#14b8a6",
              "formula": "Dativ ko'plik = den ...-n",
              "explanation": "S. Saidov kitobida alohida ta'kidlanadi: agar otning ko'plik shakli «-e», «-er» yoki «-el» bilan tugasa, Dativda albatta yana «-n» qo'shiladi (mit den Freunden, vor den Häusern, auf den Stühlen).",
              "examples": [
                {
                  "de": "Die Kinder spielen. → Ich spiele mit den Kindern.",
                  "uz": "Bolalar o'ynamoqda. → Men bolalar bilan o'ynayapman."
                },
                {
                  "de": "Die Bücher → In den Büchern stehen Regeln.",
                  "uz": "Kitoblarda qoidalar yozilgan."
                }
              ]
            },
            {
              "title": "2. Qachon «-n» qo'shilmaydi?",
              "color": "#14b8a6",
              "formula": "-n / -en / -s tugashlariga ikkinchi -n QO'SHILMAYDI!",
              "explanation": "Agar ko'plik shakli o'zi «-n» bilan tugasa (die Frauen, die Studenten) yoki «-s» bilan tugasa (die Autos, die Parks, die Kinos), Dativda yangi -n qo'shilmaydi: «in den Parks», «mit den Autos».",
              "examples": [
                {
                  "de": "Wir fahren mit den Autos.",
                  "uz": "Biz mashinalar bilan ketyapmiz (Auton emas!)."
                },
                {
                  "de": "Er spricht mit den Studentinnen.",
                  "uz": "U talaba qizlar bilan gaplashmoqda."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 10. Deklination im Plural): Ko'plikda barcha jinslar bir xil turlanadi: Nom/Akk «die», Genitiv «der», Dativ «den» VA Dativda ot oxiriga «-n» qo'shiladi!",
          "voiceScriptUz": "Die Deklination der Substantive im Plural (Otlarning ko'plikda turlanishi (Dativ: -n)). S. Saidov darsligi bo'yicha: Ko'plikda barcha jinslar bir xil turlanadi: Nom/Akk «die», Genitiv «der», Dativ «den» VA Dativda ot oxiriga «-n» qo'shiladi!",
          "voiceScriptDe": "Die Kinder spielen. → Ich spiele mit den Kindern."
        },
        "vocabulary": [
          {
            "word": "Kinder",
            "article": "die (Pl.)",
            "plural": "die Kinder",
            "uz": "bolalar",
            "example": "Ich helfe den Kindern."
          },
          {
            "word": "Freunde",
            "article": "die (Pl.)",
            "plural": "die Freunde",
            "uz": "do'stlar",
            "example": "Wir treffen uns mit den Freunden."
          },
          {
            "word": "Bücher",
            "article": "die (Pl.)",
            "plural": "die Bücher",
            "uz": "kitoblar",
            "example": "In den Büchern gibt es Übungen."
          },
          {
            "word": "Autos",
            "article": "die (Pl.)",
            "plural": "die Autos",
            "uz": "mashinalar",
            "example": "Die Farbe der Autos ist weiß."
          },
          {
            "word": "Schüler",
            "article": "die (Pl.)",
            "plural": "die Schüler",
            "uz": "o'quvchilar",
            "example": "Der Lehrer erklärt es den Schülern."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«Ich spiele mit ___ Kindern.» to'g'ri shakli?",
              "options": [
                "die Kinder",
                "den Kinder",
                "den Kindern"
              ],
              "ans": 2,
              "explain": "Dativ ko'plik: den + Kindern (-n!)."
            },
            {
              "prompt": "«Wir wohnen in großen ___ (die Stadt -> Pl. die Städte).»",
              "options": [
                "Städten",
                "Städte",
                "Städtes"
              ],
              "ans": 0,
              "explain": "die Städte + Dativ = den Städten!"
            },
            {
              "prompt": "«Die Eltern fahren mit zwei ___ (das Auto -> Pl. die Autos).»",
              "options": [
                "Auton",
                "Autosn",
                "Autos"
              ],
              "ans": 2,
              "explain": "-s bilan tugagan ko'plikka -n qo'shilmaydi: Autos!"
            },
            {
              "prompt": "«Die Taschen ___ Schüler» (Genitiv ko'plik)",
              "options": [
                "den",
                "der",
                "die"
              ],
              "ans": 1,
              "explain": "Genitiv ko'plikda artikl: der."
            }
          ],
          "puzzle": {
            "uz": "O'qituvchi o'quvchilarga yordam bermoqda",
            "target": "Der Lehrer hilft den Schülern.",
            "words": [
              "hilft",
              "Lehrer",
              "den",
              "Schülern.",
              "Der"
            ],
            "explanation": "«die Schüler» Dativ ko'plikda «den Schülern» (-n bilan!) bo'ladi."
          },
          "gapFill": {
            "sentence": "Auf den ______ liegen viele Hefte.",
            "options": [
              "Tische",
              "Tisch",
              "Tischen",
              "Tisches"
            ],
            "correct": 2,
            "explanation": "«auf + Wo?» (Dativ) → «die Tische» ko'pligi Dativda «den Tischen» bo'ladi."
          },
          "dialog": {
            "titleUz": "Do'stlar bilan uchrashuv",
            "speakerDe": "Mit wem gehst du heute ins Kino?",
            "speakerUz": "Bugun kinoga kimlar bilan boryapsan?",
            "taskUz": "«mit den Freunden» yoki «mit meinen Eltern» deb Dativ ko'plik bilan javob yozing.",
            "sampleDe": "Ich gehe heute mit den Freunden ins Kino."
          },
          "writingPrompt": {
            "uz": "«Kitoblarda ko'p mashqlar bor» (In den Büchern...) gapini yozing.",
            "hint": "In den Büchern gibt es viele Übungen.",
            "sampleDe": "In den Büchern gibt es viele Übungen."
          }
        },
        "questions": [
          {
            "q": "Dativ ko'plikda «die Häuser» qanday o'zgaradi?",
            "opts": [
              "dem Häuser",
              "den Häuser",
              "den Häusern",
              "der Häusern"
            ],
            "ans": 2,
            "hint": "den + Häusern (-n qo'shiladi)."
          },
          {
            "q": "Qaysi so'zga Dativ ko'plikda «-n» QO'SHILMAYDI?",
            "opts": [
              "die Tage",
              "die Bücher",
              "die Parks",
              "die Kinder"
            ],
            "ans": 2,
            "hint": "-s bilan tugagan so'zga (Parks) qo'shilmaydi."
          },
          {
            "q": "Genitiv ko'plikda barcha jinslarning artikli nima?",
            "opts": [
              "dem",
              "den",
              "des",
              "der"
            ],
            "ans": 3,
            "hint": "Genitiv ko'plikda hamma otlar «der» oladi."
          },
          {
            "q": "«U do'stlariga rahmat aytdi»:",
            "opts": [
              "Er dankt die Freunde.",
              "Er dankt den Freunden.",
              "Er dankt der Freunde.",
              "Er dankt den Freundes."
            ],
            "ans": 1,
            "hint": "danken + Dativ → den Freunden."
          },
          {
            "q": "«der Tisch» ning Akkusativ ko'pligi:",
            "opts": [
              "den Tischen",
              "die Tische",
              "der Tische",
              "den Tische"
            ],
            "ans": 1,
            "hint": "Akkusativ ko'plik o'zgarmaydi: die Tische."
          }
        ]
      },
      {
        "id": 10,
        "globalId": "A2_10",
        "level": "A2",
        "title": "Die Deklination der Eigennamen",
        "titleUz": "Atoqli otlar (ism, shahar, davlat) turlanishi",
        "icon": "🏷️",
        "color": "#f59e0b",
        "xp": 50,
        "saidovRef": {
          "section": "§ 11. Deklination der Eigennamen",
          "summary": "Kishi ismlari va shahar/davlat nomlari Genitivda «-s» oladi va ot oldida turadi (Karims Heft, Taschkents Straßen) — Dativ va Akkusativda o'zgarmaydi!",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Die Deklination der Eigennamen",
          "subtitleUz": "Atoqli otlar (ism, shahar, davlat) turlanishi",
          "tableHeaders": [
            "Turi",
            "Genitivda (Qaratqich)",
            "Dativ / Akkusativ",
            "Misol"
          ],
          "tableRows": [
            [
              "Kishi ismi (oddiy)",
              "+s (ot oldida)",
              "o'zgarmaydi",
              "Karims Buch / Ich sehe Karim."
            ],
            [
              "-s, -ß, -z, -x bilan tugagan ism",
              "apostrof (') yoki von",
              "o'zgarmaydi",
              "Max' Tasche / die Tasche von Hans"
            ],
            [
              "Shahar / Neytral davlat",
              "+s yoki von",
              "artiklsiz!",
              "Berlins Straßen / die Straßen von Taschkent"
            ],
            [
              "Oldida sifat kelsa!",
              "artikl qaytadi!",
              "der/die/das bilan",
              "das schöne Samarkand / der kluge Karim"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Kishi ismlarida «-s» yoki «von + ism»",
              "color": "#f59e0b",
              "formula": "Karims Vater = der Vater von Karim",
              "explanation": "S. Saidov darsligida atoqli otlarda Genitiv ikki xil beriladi: ismlar ot oldida «-s» oladi (Annas Heft), yoki og'zaki nutqda «von + Dativ» qo'llanadi. Agar ism -s/-z/-x bilan tugasa yozuvda apostrof (’) qo'yiladi (Max’ Buch).",
              "examples": [
                {
                  "de": "Annas Schwester lernt in Berlin.",
                  "uz": "Annaning singlisi Berlinda o'qiydi."
                },
                {
                  "de": "Ich gebe Karim (Dativ) einen Brief.",
                  "uz": "Men Karimga xat beryapman (ism o'zgarmaydi)."
                }
              ]
            },
            {
              "title": "2. Davlat va shahar nomlari artikli",
              "color": "#f59e0b",
              "formula": "Ko'pchiligi artiklsiz, lekin die Schweiz, die Türkei, die USA!",
              "explanation": "Germaniya, O'zbekiston, Fransiya (Deutschland, Usbekistan) kabi neytral davlatlar artiklsiz keladi. Biroq «die Schweiz» (Shveysariya), «die Türkei» (Turkiya), «die USA» (ko'plik!) doim artiklli va turlanadi (in die Türkei / in der Türkei).",
              "examples": [
                {
                  "de": "Wir fahren nach Usbekistan.",
                  "uz": "Biz O'zbekistonga ketyapmiz (artiklsiz + nach)."
                },
                {
                  "de": "Er fliegt in die Türkei.",
                  "uz": "U Turkiyaga uchyapti (artiklli + in)."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 11. Deklination der Eigennamen): Kishi ismlari va shahar/davlat nomlari Genitivda «-s» oladi va ot oldida turadi (Karims Heft, Taschkents Straßen) — Dativ va Akkusativda o'zgarmaydi!",
          "voiceScriptUz": "Die Deklination der Eigennamen (Atoqli otlar (ism, shahar, davlat) turlanishi). S. Saidov darsligi bo'yicha: Kishi ismlari va shahar/davlat nomlari Genitivda «-s» oladi va ot oldida turadi (Karims Heft, Taschkents Straßen) — Dativ va Akkusativda o'zgarmaydi!",
          "voiceScriptDe": "Annas Schwester lernt in Berlin."
        },
        "vocabulary": [
          {
            "word": "Usbekistan",
            "article": "das (artiklsiz)",
            "plural": "—",
            "uz": "O'zbekiston",
            "example": "Samarkand liegt in Usbekistan."
          },
          {
            "word": "Deutschland",
            "article": "das (artiklsiz)",
            "plural": "—",
            "uz": "Germaniya",
            "example": "Er studiert in Deutschland."
          },
          {
            "word": "Schweiz",
            "article": "die (doim artiklli!)",
            "plural": "—",
            "uz": "Shveysariya",
            "example": "Wir reisen in die Schweiz."
          },
          {
            "word": "Türkei",
            "article": "die (doim artiklli!)",
            "plural": "—",
            "uz": "Turkiya",
            "example": "Sie waren in der Türkei."
          },
          {
            "word": "USA",
            "article": "die (ko'plik)",
            "plural": "—",
            "uz": "AQSh",
            "example": "Mein Freund lebt in den USA."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«Alining kitobi» nemis tilida qanday?",
              "options": [
                "Ali Buch",
                "Alis Buch",
                "des Ali Buch"
              ],
              "ans": 1,
              "explain": "Ismlar Genitivda ot oldidan -s oladi: Alis Buch."
            },
            {
              "prompt": "«U Berlindan kelyapti»:",
              "options": [
                "aus der Berlin",
                "aus Berlin",
                "von das Berlin"
              ],
              "ans": 1,
              "explain": "Shahar nomlari artiklsiz: aus Berlin."
            },
            {
              "prompt": "«Biz Shveysariyaga ketyapmiz» (die Schweiz — artiklli!):",
              "options": [
                "nach Schweiz",
                "in die Schweiz",
                "nach die Schweiz"
              ],
              "ans": 1,
              "explain": "Artiklli davlatga «in + Akkusativ» ishlatiladi: in die Schweiz!"
            },
            {
              "prompt": "«Chiroyli Toshkent» (sifat bor!):",
              "options": [
                "schöne Taschkent",
                "das schöne Taschkent",
                "die schöne Taschkent"
              ],
              "ans": 1,
              "explain": "Sifat kelganda shaharlar «das» oladi: das schöne Taschkent."
            }
          ],
          "puzzle": {
            "uz": "Bu Berlindagi eng katta ko'cha",
            "target": "Das ist eine große Straße von Berlin.",
            "words": [
              "eine",
              "ist",
              "große",
              "Straße",
              "von",
              "Berlin.",
              "Das"
            ],
            "explanation": "«von Berlin» — shahar nomlari Genitivda «Berlins» yoki «von Berlin» shaklida keladi."
          },
          "gapFill": {
            "sentence": "Mein Freund wohnt jetzt in ______ USA.",
            "options": [
              "die",
              "das",
              "den",
              "artiklsiz"
            ],
            "correct": 2,
            "explanation": "«die USA» ko'plik bo'lgani uchun «in + Wo?» (Dativ) da «in den USA» bo'ladi!"
          },
          "dialog": {
            "titleUz": "Sayohat haqida suhbat",
            "speakerDe": "Wohin möchtest du nächstes Jahr reisen?",
            "speakerUz": "Kelasi yil qayerga sayohat qilishni xohlaysan?",
            "taskUz": "Artiklsiz (nach Deutschland) yoki artiklli (in die Türkei / in die Schweiz) davlat bilan javob bering.",
            "sampleDe": "Ich möchte nächstes Jahr nach Deutschland reisen."
          },
          "writingPrompt": {
            "uz": "Do'stingiz ismini Genitiv (-s) da ishlatib 1 ta gap yozing (masalan: Malikas Heft).",
            "hint": "Ism + s + narsa (artiklsiz!).",
            "sampleDe": "Karims Laptop liegt auf dem Tisch."
          }
        },
        "questions": [
          {
            "q": "«Lola» ismining Genitivda ot oldida kelishi:",
            "opts": [
              "Lola's Buch",
              "Lolas Buch",
              "der Lola Buch",
              "Lolen Buch"
            ],
            "ans": 1,
            "hint": "Nemis tilida apostrofsiz -s qo'shiladi: Lolas Buch."
          },
          {
            "q": "Qaysi davlat DOIM aniq artikl bilan ishlatiladi?",
            "opts": [
              "Deutschland",
              "Usbekistan",
              "die Schweiz",
              "Frankreich"
            ],
            "ans": 2,
            "hint": "die Schweiz, die Türkei, die USA artikl bilan keladi."
          },
          {
            "q": "«Max» ismidan Genitiv yozilganda nima qilinadi?",
            "opts": [
              "Maxs Buch",
              "Maxes Buch",
              "Max' Buch (yoki das Buch von Max)",
              "Maxen Buch"
            ],
            "ans": 2,
            "hint": "-x/-s bilan tugagan ismda apostrof yoki «von» olinadi."
          },
          {
            "q": "«Men Samarqanddanman»:",
            "opts": [
              "Ich komme aus das Samarkand.",
              "Ich komme aus Samarkand.",
              "Ich komme von der Samarkand.",
              "Ich komme aus dem Samarkand."
            ],
            "ans": 1,
            "hint": "Shahar nomlari artiklsiz: aus Samarkand."
          },
          {
            "q": "Sifat kelsa «das alte Samarkand» da nega «das» keldi?",
            "opts": [
              "Xato",
              "Shahar va neytral davlatlar sifat oldida «das» artiklini oladi",
              "Barcha ismlar das",
              "Genitiv bo'lgani uchun"
            ],
            "ans": 1,
            "hint": "Sifat bilan shahar/davlat «das» artiklini oladi."
          }
        ]
      },
      {
        "id": 11,
        "globalId": "A2_11",
        "level": "A2",
        "title": "Die Grundformen des Verbs",
        "titleUz": "Fe'lning 3 asosiy shakli: Infinitiv – Präteritum – Partizip II",
        "icon": "⚙️",
        "color": "#0284c7",
        "xp": 50,
        "saidovRef": {
          "section": "§ 12. Die Grundformen des Verbs",
          "summary": "Har bir zamonni yasash uchun fe'lning 3 shaklini bilish shart: kuchsiz (o'zgarmas: machen-machte-gemacht) va kuchli (unli almashadi: lesen-las-gelesen).",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Die Grundformen des Verbs",
          "subtitleUz": "Fe'lning 3 asosiy shakli: Infinitiv – Präteritum – Partizip II",
          "tableHeaders": [
            "Fe'l turi",
            "Infinitiv (1-shakl)",
            "Präteritum (2-shakl)",
            "Partizip II (3-shakl)",
            "Tarjimasi"
          ],
          "tableRows": [
            [
              "Kuchsiz (to'g'ri)",
              "lernen",
              "lernte (-te)",
              "gelernt (ge-...-t)",
              "o'rganmoq"
            ],
            [
              "Kuchli (Ablaut)",
              "lesen",
              "las",
              "gelesen (ge-...-en)",
              "o'qimoq"
            ],
            [
              "Kuchli (Ablaut)",
              "trinken",
              "trank",
              "getrunken (ge-...-en)",
              "ichmoq"
            ],
            [
              "Noto'g'ri (aralash)",
              "gehen",
              "ging",
              "gegangen",
              "bormoq"
            ],
            [
              "-ieren / ajralmas (ge- yo'q!)",
              "studieren / besuchen",
              "studierte / besuchte",
              "studiert / besucht",
              "o'qimoq / bormoq"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Kuchsiz vs Kuchli fe'llar farqi",
              "color": "#0284c7",
              "formula": "Kuchsiz: -te / ge-...-t | Kuchli: o'zak unlisi o'zgaradi / ge-...-en",
              "explanation": "S. Saidov darsligida fe'llar uch shaklini yodlash tizimli berilgan: kuchsiz fe'llarda o'zak saqlanadi (kaufen – kaufte – gekauft), kuchli fe'llarda esa o'zak unlisi o'zgaradi (schreiben – schrieb – geschrieben) va Partizip II «-en» bilan tugaydi.",
              "examples": [
                {
                  "de": "Ich habe viel gelernt.",
                  "uz": "Men ko'p o'rgandim (kuchsiz: gelernt)."
                },
                {
                  "de": "Er hat einen Brief geschrieben.",
                  "uz": "U xat yozdi (kuchli: geschrieben)."
                }
              ]
            },
            {
              "title": "2. Qachon «ge-» qo'yilmaydi?!",
              "color": "#0284c7",
              "formula": "be-, ge-, er-, ver-, zer-, ent-, emp-, miss- va -ieren fe'llarida ge- YO'Q!",
              "explanation": "Ajralmaydigan old qo'shimchalar (verstehen → verstanden, besuchen → besucht) hamda oxiri «-ieren» bilan tugagan fe'llar (studieren → studiert, telefonieren → telefoniert) Partizip II da «ge-» olmaydi!",
              "examples": [
                {
                  "de": "Ich habe Deutsch studiert (gestudiert EMAS!).",
                  "uz": "Men nemis tilini o'rgandim."
                },
                {
                  "de": "Wir haben das Museum besucht.",
                  "uz": "Biz muzeyga bordik."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 12. Die Grundformen des Verbs): Har bir zamonni yasash uchun fe'lning 3 shaklini bilish shart: kuchsiz (o'zgarmas: machen-machte-gemacht) va kuchli (unli almashadi: lesen-las-gelesen).",
          "voiceScriptUz": "Die Grundformen des Verbs (Fe'lning 3 asosiy shakli: Infinitiv – Präteritum – Partizip II). S. Saidov darsligi bo'yicha: Har bir zamonni yasash uchun fe'lning 3 shaklini bilish shart: kuchsiz (o'zgarmas: machen-machte-gemacht) va kuchli (unli almashadi: lesen-las-gelesen).",
          "voiceScriptDe": "Ich habe viel gelernt."
        },
        "vocabulary": [
          {
            "word": "machen",
            "article": "",
            "plural": "machte, gemacht",
            "uz": "qilmoq (kuchsiz)",
            "example": "Was hast du gemacht?"
          },
          {
            "word": "schreiben",
            "article": "",
            "plural": "schrieb, geschrieben",
            "uz": "yozmoq (kuchli)",
            "example": "Sie schrieb einen Text."
          },
          {
            "word": "trinken",
            "article": "",
            "plural": "trank, getrunken",
            "uz": "ichmoq (kuchli)",
            "example": "Er hat Tee getrunken."
          },
          {
            "word": "gehen",
            "article": "",
            "plural": "ging, gegangen",
            "uz": "bormoq",
            "example": "Wir sind nach Hause gegangen."
          },
          {
            "word": "studieren",
            "article": "",
            "plural": "studierte, studiert",
            "uz": "o'qimoq (ge- yo'q!)",
            "example": "Sie hat in Berlin studiert."
          },
          {
            "word": "verstehen",
            "article": "",
            "plural": "verstand, verstanden",
            "uz": "tushunmoq (ge- yo'q!)",
            "example": "Hast du alles verstanden?"
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«lernen» fe'lining Partizip II shakli qaysi?",
              "options": [
                "gelernen",
                "gelernt",
                "lernt"
              ],
              "ans": 1,
              "explain": "Kuchsiz fe'l: ge + lern + t = gelernt."
            },
            {
              "prompt": "«studieren» fe'lining Partizip II shakli:",
              "options": [
                "gestudiert",
                "studiert",
                "studierte"
              ],
              "ans": 1,
              "explain": "-ieren fe'llari «ge-» olmaydi: studiert!"
            },
            {
              "prompt": "«trinken» ning 3-shakli (Partizip II):",
              "options": [
                "getrinkt",
                "getrankt",
                "getrunken"
              ],
              "ans": 2,
              "explain": "trinken – trank – getrunken (kuchli)."
            },
            {
              "prompt": "«besuchen» (ayrilmas «be-») Partizip II:",
              "options": [
                "gebesucht",
                "besucht",
                "besuchen"
              ],
              "ans": 1,
              "explain": "be- qo'shimchasi borligi uchun «ge-» yo'q: besucht."
            }
          ],
          "puzzle": {
            "uz": "Talaba bugun yangi matn o'qidi",
            "target": "Der Student hat einen Text gelesen.",
            "words": [
              "hat",
              "Student",
              "einen",
              "Text",
              "gelesen.",
              "Der"
            ],
            "explanation": "«lesen» kuchli fe'l, Partizip II shakli «gelesen»."
          },
          "gapFill": {
            "sentence": "Gestern habe ich meinen Freund im Krankenhaus ______.",
            "options": [
              "gebesucht",
              "besucht",
              "besuchte",
              "besuchen"
            ],
            "correct": 1,
            "explanation": "«besuchen» fe'li ayrilmas «be-» old qo'shimchasiga ega, shuning uchun Partizip II da «ge-» qo'yilmaydi: besucht."
          },
          "dialog": {
            "titleUz": "Kecha nimalar qildingiz?",
            "speakerDe": "Was hast du gestern Abend studiert oder gelesen?",
            "speakerUz": "Kecha kechqurun nima o'qidingiz?",
            "taskUz": "Javobda «studiert» yoki «gelesen» Partizip II shaklini ishlating.",
            "sampleDe": "Ich habe gestern Abend ein Buch gelesen."
          },
          "writingPrompt": {
            "uz": "«trinken» (ichmoq) va «machen» fe'llarining 3 ta shaklini bitta misol gapda ko'rsating.",
            "hint": "Masalan: Ich habe Tee getrunken.",
            "sampleDe": "Ich habe am Morgen Tee getrunken."
          }
        },
        "questions": [
          {
            "q": "Kuchsiz fe'l Partizip II qanday tugaydi?",
            "opts": [
              "-en bilan",
              "-t bilan (-ge...-t)",
              "-st bilan",
              "-ing bilan"
            ],
            "ans": 1,
            "hint": "Kuchsiz fe'llar: ge-...-t (masalan: gemacht)."
          },
          {
            "q": "Qaysi fe'l Partizip II da «ge-» OLMAYDI?",
            "opts": [
              "spielen",
              "kommen",
              "telefonieren",
              "fragen"
            ],
            "ans": 2,
            "hint": "-ieren bilan tugagani uchun: telefoniert."
          },
          {
            "q": "«schreiben» ning 3 asosiy shakli to'g'ri berilgan qator:",
            "opts": [
              "schreiben – schreibte – geschreibt",
              "schreiben – schrieb – geschrieben",
              "schreiben – schrob – geschroben",
              "schreiben – schrieb – geschreibt"
            ],
            "ans": 1,
            "hint": "schreiben – schrieb – geschrieben."
          },
          {
            "q": "«gehen» fe'li Perfektda qaysi yordamchi fe'l bilan keladi?",
            "opts": [
              "haben",
              "sein",
              "werden",
              "wollen"
            ],
            "ans": 1,
            "hint": "Harakat fe'li bo'lgani uchun: ist gegangen."
          },
          {
            "q": "«verstehen» ning Partizip II shakli:",
            "opts": [
              "geverstanden",
              "versteht",
              "verstanden",
              "verstand"
            ],
            "ans": 2,
            "hint": "ver- ajralmas old qo'shimcha → verstanden."
          }
        ]
      },
      {
        "id": 12,
        "globalId": "A2_12",
        "level": "A2",
        "title": "Das Präteritum",
        "titleUz": "O'tgan hikoya zamoni (yozma hikoya va kitob tili)",
        "icon": "📜",
        "color": "#0ea5e9",
        "xp": 50,
        "saidovRef": {
          "section": "§ 13. Das Präteritum",
          "summary": "Präteritum hikoya va yozma nutqda ishlatiladi. ENG MUHIM QOIDA: «ich» va «er/sie/es» shakllari DOIM BIR XIL va oxirida qo'shimchasiz (ich/er lernte, ich/er las)!",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Das Präteritum",
          "subtitleUz": "O'tgan hikoya zamoni (yozma hikoya va kitob tili)",
          "tableHeaders": [
            "Shaxs",
            "Kuchsiz (lernen → -te)",
            "Kuchli (lesen → o'zak o'zg.)",
            "haben / sein (juda muhim!)"
          ],
          "tableRows": [
            [
              "ich",
              "lernte",
              "las",
              "hatte / war"
            ],
            [
              "du",
              "lerntest",
              "lasest / last",
              "hattest / warst"
            ],
            [
              "er / sie / es",
              "lernte (bir xil!)",
              "las (bir xil!)",
              "hatte / war"
            ],
            [
              "wir / sie / Sie",
              "lernten",
              "lasen",
              "hatten / waren"
            ],
            [
              "ihr",
              "lerntet",
              "last",
              "hattet / wart"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. 1-shaxs (ich) = 3-shaxs (er/sie/es)!",
              "color": "#0ea5e9",
              "formula": "ich machte = er machte | ich ging = er ging | ich war = er war",
              "explanation": "S. Saidov darsligida talabalar ko'pincha 3-shaxsda «er lernet / er last» deb adashmasligi uqtiriladi: Präteritumda 1- va 3-shaxs birlikda OXIRGI QO'SHIMCHA YO'Q, ular doim bir xil!",
              "examples": [
                {
                  "de": "Ich wohnte in Taschkent. Er wohnte auch dort.",
                  "uz": "Men Toshkentda yashardim. U ham o'sha yerda yashardi."
                },
                {
                  "de": "Ich ging ins Kino und sah einen Film.",
                  "uz": "Men kinoga bordim va film ko'rdim."
                }
              ]
            },
            {
              "title": "2. «sein», «haben» va modal fe'llar so'zlashuvda ham Präteritum!",
              "color": "#0ea5e9",
              "formula": "war, hatte, konnte, musste, wollte",
              "explanation": "Oddiy suhbatda o'tgan zamon uchun Perfekt ishlatilsa-da, «sein» (war), «haben» (hatte) va barcha modal fe'llar (konnte, musste) og'zaki nutqda ham doim Präteritumda aytiladi!",
              "examples": [
                {
                  "de": "Gestern war ich müde und hatte viel Arbeit.",
                  "uz": "Kecha charchagan edim va ko'p ishim bor edi."
                },
                {
                  "de": "Ich konnte leider nicht kommen.",
                  "uz": "Afsuski kela olmadim."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 13. Das Präteritum): Präteritum hikoya va yozma nutqda ishlatiladi. ENG MUHIM QOIDA: «ich» va «er/sie/es» shakllari DOIM BIR XIL va oxirida qo'shimchasiz (ich/er lernte, ich/er las)!",
          "voiceScriptUz": "Das Präteritum (O'tgan hikoya zamoni (yozma hikoya va kitob tili)). S. Saidov darsligi bo'yicha: Präteritum hikoya va yozma nutqda ishlatiladi. ENG MUHIM QOIDA: «ich» va «er/sie/es» shakllari DOIM BIR XIL va oxirida qo'shimchasiz (ich/er lernte, ich/er las)!",
          "voiceScriptDe": "Ich wohnte in Taschkent. Er wohnte auch dort."
        },
        "vocabulary": [
          {
            "word": "war",
            "article": "",
            "plural": "sein → war (Präteritum)",
            "uz": "edi",
            "example": "Gestern war das Wetter schön."
          },
          {
            "word": "hatte",
            "article": "",
            "plural": "haben → hatte",
            "uz": "bor edi",
            "example": "Wir hatten viel Zeit."
          },
          {
            "word": "ging",
            "article": "",
            "plural": "gehen → ging",
            "uz": "bordi",
            "example": "Sie ging früh nach Hause."
          },
          {
            "word": "las",
            "article": "",
            "plural": "lesen → las",
            "uz": "o'qidi",
            "example": "Er las ein spannendes Buch."
          },
          {
            "word": "konnte",
            "article": "",
            "plural": "können → konnte",
            "uz": "qila oldi",
            "example": "Ich konnte das lösen."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«er» shaxsida «machen» ning Präteritumi qaysi?",
              "options": [
                "macht",
                "machtete",
                "machte"
              ],
              "ans": 2,
              "explain": "ich/er machte (qo'shimchasiz bir xil!)."
            },
            {
              "prompt": "«Gestern ___ ich zu Hause.» (sein Präteritum)",
              "options": [
                "bin",
                "war",
                "hatte"
              ],
              "ans": 1,
              "explain": "«sein» Präteritumda: ich war."
            },
            {
              "prompt": "«wir» shaxsida «kommen» (kam):",
              "options": [
                "kamen",
                "kommt",
                "kam"
              ],
              "ans": 0,
              "explain": "wir kamen."
            },
            {
              "prompt": "«können» ning Präteritumi (ich):",
              "options": [
                "gekonnt",
                "könnte",
                "konnte"
              ],
              "ans": 2,
              "explain": "Präteritumda umlaut YO'Q: konnte!"
            }
          ],
          "puzzle": {
            "uz": "Kecha ob-havo juda yaxshi edi",
            "target": "Gestern war das Wetter sehr schön.",
            "words": [
              "das",
              "war",
              "Wetter",
              "sehr",
              "schön.",
              "Gestern"
            ],
            "explanation": "Og'zaki nutqda ham «sein» uchun Präteritum «war» ishlatiladi."
          },
          "gapFill": {
            "sentence": "Am Sonntag ______ wir zusammen ein interessantes Buch.",
            "options": [
              "lesen",
              "lasen",
              "gelesen",
              "liest"
            ],
            "correct": 1,
            "explanation": "O'tgan hikoya zamoni: «wir» bilan kuchli «lesen» → «lasen» bo'ladi."
          },
          "dialog": {
            "titleUz": "Kecha nima bo'ldi?",
            "speakerDe": "Wo warst du gestern Nachmittag?",
            "speakerUz": "Kecha tushdan keyin qayerda eding?",
            "taskUz": "«war» yoki «hatte» (Präteritum) yordamida javob bering.",
            "sampleDe": "Gestern war ich bei meinen Großeltern."
          },
          "writingPrompt": {
            "uz": "«Men kecha ko'p ishladim (arbeitete) va charchadim» gapini Präteritumda yozing.",
            "hint": "Ich arbeitete gestern viel und war müde.",
            "sampleDe": "Ich arbeitete gestern viel und war müde."
          }
        },
        "questions": [
          {
            "q": "Präteritumda qaysi ikki shaxs shakli doim bir xil?",
            "opts": [
              "du va ihr",
              "ich va er/sie/es",
              "ich va wir",
              "wir va ihr"
            ],
            "ans": 1,
            "hint": "ich va er/sie/es da qo'shimcha yo'q."
          },
          {
            "q": "«haben» fe'li «sie» (ular) da Präteritumda:",
            "opts": [
              "haben",
              "hatte",
              "hatten",
              "waren"
            ],
            "ans": 2,
            "hint": "wir/sie hatten."
          },
          {
            "q": "Modal fe'llarda Präteritumda umlaut nima bo'ladi?",
            "opts": [
              "Saqlanadi (könnte)",
              "Tushib qoladi (konnte, musste, wollte)",
              "Ikkilanadi",
              "Faqat du da"
            ],
            "ans": 1,
            "hint": "Präteritumda umlaut yo'q: konnte, musste, durfte."
          },
          {
            "q": "Kuchsiz fe'lda «arbeiten» Präteritumi (-t bilan tugagan):",
            "opts": [
              "arbeitte",
              "arbeitete",
              "gearbeitet",
              "arbeitest"
            ],
            "ans": 1,
            "hint": "t/d bilan tugaganda -ete qo'shiladi: arbeitete."
          },
          {
            "q": "«U kinoga bordi» (hikoya zamoni):",
            "opts": [
              "Er geht ins Kino.",
              "Er ging ins Kino.",
              "Er gehte ins Kino.",
              "Er gang ins Kino."
            ],
            "ans": 1,
            "hint": "gehen → ging."
          }
        ]
      },
      {
        "id": 13,
        "globalId": "A2_13",
        "level": "A2",
        "title": "Das Perfekt",
        "titleUz": "So'zlashuv o'tgan zamoni: haben / sein + Partizip II",
        "icon": "🗣️",
        "color": "#10b981",
        "xp": 50,
        "saidovRef": {
          "section": "§ 14. Das Perfekt (Murakkab o'tgan zamon)",
          "summary": "Perfekt = 2-o'rinda tuslangan «haben» yoki «sein» + gap oxirida «Partizip II». Harakat (joy o'zgarishi) va holat o'zgarishida «sein», qolganida «haben» olinadi!",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Das Perfekt",
          "subtitleUz": "So'zlashuv o'tgan zamoni: haben / sein + Partizip II",
          "tableHeaders": [
            "Yordamchi fe'l",
            "Qachon ishlatiladi?",
            "Fe'llar",
            "Misol gap"
          ],
          "tableRows": [
            [
              "haben",
              "Ko'pchilik fe'llar (+o'tishli va sich-fe'llar)",
              "machen, lesen, essen, schlafen",
              "Ich habe einen Film gesehen."
            ],
            [
              "sein",
              "Joy/makon o'zgarishi (A → B)",
              "gehen, fahren, fliegen, kommen",
              "Er ist nach Berlin geflogen."
            ],
            [
              "sein",
              "Holat o'zgarishi",
              "aufstehen, einschlafen, wachsen",
              "Ich bin früh aufgestanden."
            ],
            [
              "sein (maxsus)",
              "Harakatsiz ham sein oladiganlar!",
              "sein, werden, bleiben, passieren",
              "Wir sind zu Hause geblieben."
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Ramka qoidasi (Satzklammer)",
              "color": "#10b981",
              "formula": "haben / sein (2-o'rin) ... Partizip II (OXIRIDA!)",
              "explanation": "S. Saidov ta'kidlaydi: Perfektda yordamchi fe'l 2-o'rinda tuslanadi, ma'no beruvchi Partizip II esa o'zgarmas holatda gapning eng oxiriga ketadi.",
              "examples": [
                {
                  "de": "Wir haben gestern einen Brief geschrieben.",
                  "uz": "Biz kecha xat yozdik (haben ... geschrieben)."
                },
                {
                  "de": "Bist du schon angekommen?",
                  "uz": "Allaqachon yetib keldingmi?"
                }
              ]
            },
            {
              "title": "2. Qachon «sein» qo'yiladi?",
              "color": "#10b981",
              "formula": "Harakat (A → B) + Holat o'zgarishi + sein/werden/bleiben",
              "explanation": "«bleiben» (qolmoq) harakatsiz bo'lsa ham DOIM «sein» oladi: «Ich bin geblieben»! O'zlik fe'llari (sich freuen) esa DOIM «haben» oladi.",
              "examples": [
                {
                  "de": "Der Zug ist pünktlich abgefahren.",
                  "uz": "Poyezd o'z vaqtida jo'nab ketdi (sein!)."
                },
                {
                  "de": "Wie lange seid ihr dort geblieben?",
                  "uz": "U yerda qancha qoldingiz?"
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 14. Das Perfekt (Murakkab o'tgan zamon)): Perfekt = 2-o'rinda tuslangan «haben» yoki «sein» + gap oxirida «Partizip II». Harakat (joy o'zgarishi) va holat o'zgarishida «sein», qolganida «haben» olinadi!",
          "voiceScriptUz": "Das Perfekt (So'zlashuv o'tgan zamoni: haben / sein + Partizip II). S. Saidov darsligi bo'yicha: Perfekt = 2-o'rinda tuslangan «haben» yoki «sein» + gap oxirida «Partizip II». Harakat (joy o'zgarishi) va holat o'zgarishida «sein», qolganida «haben» olinadi!",
          "voiceScriptDe": "Wir haben gestern einen Brief geschrieben."
        },
        "vocabulary": [
          {
            "word": "gefahren",
            "article": "",
            "plural": "fahren → ist gefahren",
            "uz": "bormoq (transportda)",
            "example": "Er ist nach Samarkand gefahren."
          },
          {
            "word": "geblieben",
            "article": "",
            "plural": "bleiben → ist geblieben",
            "uz": "qolmoq (DOIM sein!)",
            "example": "Ich bin gestern zu Hause geblieben."
          },
          {
            "word": "gegessen",
            "article": "",
            "plural": "essen → hat gegessen",
            "uz": "yemoq",
            "example": "Hast du schon gegessen?"
          },
          {
            "word": "getroffen",
            "article": "",
            "plural": "treffen → hat getroffen",
            "uz": "uchratmoq",
            "example": "Ich habe meine Freunde getroffen."
          },
          {
            "word": "aufgestanden",
            "article": "",
            "plural": "aufstehen → ist aufgestanden",
            "uz": "uyg'onib turmoq",
            "example": "Sie ist um 6 Uhr aufgestanden."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«Wir ___ gestern ins Theater gegangen.»",
              "options": [
                "haben",
                "sind",
                "werden"
              ],
              "ans": 1,
              "explain": "gehen joy o'zgarish fe'li → sind!"
            },
            {
              "prompt": "«Ich ___ ein Buch gelesen.»",
              "options": [
                "bin",
                "habe",
                "hat"
              ],
              "ans": 1,
              "explain": "lesen + Akkusativ → haben!"
            },
            {
              "prompt": "«Er ___ den ganzen Tag im Bett geblieben.» (bleiben!)",
              "options": [
                "hat",
                "ist",
                "wird"
              ],
              "ans": 1,
              "explain": "bleiben harakatsiz bo'lsa ham istisno: ist geblieben!"
            },
            {
              "prompt": "«Mein Bruder hat sich sehr ___.»",
              "options": [
                "gefreuen",
                "gefreut",
                "freute"
              ],
              "ans": 1,
              "explain": "sich freuen kuchsiz fe'l → gefreut (va haben bilan!)."
            }
          ],
          "puzzle": {
            "uz": "Biz kecha samolyotda uchib keldik",
            "target": "Wir sind gestern angekommen.",
            "words": [
              "gestern",
              "sind",
              "angekommen.",
              "Wir"
            ],
            "explanation": "«ankommen» harakat/yetib kelish fe'li bo'lgani uchun «sind» va «angekommen» ishlatiladi."
          },
          "gapFill": {
            "sentence": "Meine Schwester ______ im Sommer in Bukhara gewesen.",
            "options": [
              "hat",
              "ist",
              "wird",
              "war"
            ],
            "correct": 1,
            "explanation": "«sein» fe'li Perfektda o'z-o'zi bilan yasaladi: ist gewesen!"
          },
          "dialog": {
            "titleUz": "Kecha nimalar qildingiz?",
            "speakerDe": "Was hast du am Wochenende gemacht?",
            "speakerUz": "Dam olish kunlari nima qilding?",
            "taskUz": "Perfekt («habe ... gemacht» yoki «bin ... gefahren») shaklida javob bering.",
            "sampleDe": "Ich habe am Wochenende meine Oma besucht."
          },
          "writingPrompt": {
            "uz": "«Men uyga qaytdim va dars qildim» gapini Perfektda yozing (zurückkommen / lernen).",
            "hint": "Ich bin nach Hause gekommen und habe gelernt.",
            "sampleDe": "Ich bin nach Hause zurückgekommen und habe gelernt."
          }
        },
        "questions": [
          {
            "q": "Qaysi fe'l Perfektda «sein» oladi?",
            "opts": [
              "arbeiten",
              "schlafen",
              "bleiben",
              "kaufen"
            ],
            "ans": 2,
            "hint": "bleiben har doim sein oladi: ist geblieben."
          },
          {
            "q": "Perfektda Partizip II gapning qayerida turadi?",
            "opts": [
              "1-o'rinda",
              "2-o'rinda",
              "Darak gap oxirida",
              "Egadan keyin"
            ],
            "ans": 2,
            "hint": "Satzklammer: yordamchi fe'l 2-o'rinda, Partizip II oxirida."
          },
          {
            "q": "«O'zlik fe'llari» (sich freuen) Perfektda nima bilan keladi?",
            "opts": [
              "Faqat sein",
              "Faqat haben",
              "werden",
              "Modal fe'l"
            ],
            "ans": 1,
            "hint": "Barcha sich-fe'llar «haben» oladi."
          },
          {
            "q": "«Sie ist heute sehr früh ___.» (aufstehen)",
            "opts": [
              "geaufsteht",
              "aufgestanden",
              "aufgesteht",
              "aufstehen"
            ],
            "ans": 1,
            "hint": "Ajraladigan fe'l: ge- qo'shimcha bilan o'zak o'rtasiga tushadi: aufgestanden."
          },
          {
            "q": "«Ich habe den Text ___.» (schreiben)",
            "opts": [
              "geschreibt",
              "schrieb",
              "geschrieben",
              "geschreiben"
            ],
            "ans": 2,
            "hint": "schreiben → geschrieben."
          }
        ]
      },
      {
        "id": 14,
        "globalId": "A2_14",
        "level": "A2",
        "title": "Die Präpositionen mit dem Dativ und Akkusativ",
        "titleUz": "Ikki kelishikli ko'makchilar (Wechselpräpositionen)",
        "icon": "📍",
        "color": "#059669",
        "xp": 50,
        "saidovRef": {
          "section": "§ 15. Wechselpräpositionen (an, auf, hinter, in, neben, über, unter, vor, zwischen)",
          "summary": "9 ta ko'makchi: JOY (Wo? — qayerda?) bo'lsa **DATIV**, YO'NALISH/HARAKAT (Wohin? — qayerga?) bo'lsa **AKKUSATIV** talab qiladi!",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Die Präpositionen mit dem Dativ und Akkusativ",
          "subtitleUz": "Ikki kelishikli ko'makchilar (Wechselpräpositionen)",
          "tableHeaders": [
            "Ko'makchi",
            "Wo? (Joy — DATIV)",
            "Wohin? (Harakat — AKKUSATIV)",
            "Qisqartmalar"
          ],
          "tableRows": [
            [
              "in (ichida)",
              "Das Buch liegt in der Tasche.",
              "Ich lege das Buch in die Tasche.",
              "in dem = im | in das = ins"
            ],
            [
              "auf (ustida)",
              "Die Vase steht auf dem Tisch.",
              "Ich stelle die Vase auf den Tisch.",
              "auf das = aufs"
            ],
            [
              "an (yonida/devorda)",
              "Das Bild hängt an der Wand.",
              "Ich hänge das Bild an die Wand.",
              "an dem = am | an das = ans"
            ],
            [
              "unter / über / vor / hinter",
              "Der Hund liegt unter dem Tisch.",
              "Der Hund läuft unter den Tisch.",
              "unter dem, vor das = vors"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Oltin savol: Wo? (Dativ) vs Wohin? (Akkusativ)",
              "color": "#059669",
              "formula": "Wo? + sitzen, liegen, stehen, hängen (DATIV) ↔ Wohin? + setzen, legen, stellen (AKKUSATIV)",
              "explanation": "S. Saidov bu farqni juft fe'llar bilan tushuntiradi: «stehen» (turibdi — Wo? Dativ) va «stellen» (qo'ymoq — Wohin? Akkusativ); «liegen» (yotibdi — Dativ) va «legen» (yotqizmoq — Akkusativ).",
              "examples": [
                {
                  "de": "Der Stuhl steht neben dem Schrank (Wo? Dativ).",
                  "uz": "Stul shkafning yonida turibdi."
                },
                {
                  "de": "Ich stelle den Stuhl neben den Schrank (Wohin? Akkusativ).",
                  "uz": "Men stulni shkafning yoniga qo'yyapman."
                }
              ]
            },
            {
              "title": "2. Qisqa shakllar (Verschmelzungen)",
              "color": "#059669",
              "formula": "in + dem = im | in + das = ins | an + dem = am | an + das = ans | auf + das = aufs",
              "explanation": "So'zlashuv va yozuvda ko'makchi va artikl birlashib ketadi.",
              "examples": [
                {
                  "de": "Wir gehen ins Kino (in das Kino — Wohin?).",
                  "uz": "Biz kinoga boryapmiz."
                },
                {
                  "de": "Wir sind im Kino (in dem Kino — Wo?).",
                  "uz": "Biz kinodamiz."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 15. Wechselpräpositionen (an, auf, hinter, in, neben, über, unter, vor, zwischen)): 9 ta ko'makchi: JOY (Wo? — qayerda?) bo'lsa **DATIV**, YO'NALISH/HARAKAT (Wohin? — qayerga?) bo'lsa **AKKUSATIV** talab qiladi!",
          "voiceScriptUz": "Die Präpositionen mit dem Dativ und Akkusativ (Ikki kelishikli ko'makchilar (Wechselpräpositionen)). S. Saidov darsligi bo'yicha: 9 ta ko'makchi: JOY (Wo? — qayerda?) bo'lsa **DATIV**, YO'NALISH/HARAKAT (Wohin? — qayerga?) bo'lsa **AKKUSATIV** talab qiladi!",
          "voiceScriptDe": "Der Stuhl steht neben dem Schrank (Wo? Dativ)."
        },
        "vocabulary": [
          {
            "word": "legen / liegen",
            "article": "",
            "plural": "legen (Wohin) / liegen (Wo)",
            "uz": "yotqizmoq / yotmoq",
            "example": "Es liegt auf dem Tisch."
          },
          {
            "word": "stellen / stehen",
            "article": "",
            "plural": "stellen (Wohin) / stehen (Wo)",
            "uz": "tik qo'ymoq / turmoq",
            "example": "Ich stelle es auf den Tisch."
          },
          {
            "word": "hängen",
            "article": "",
            "plural": "hängte (Wohin) / hing (Wo)",
            "uz": "ilmoq / osilib turmoq",
            "example": "Das Bild hängt an der Wand."
          },
          {
            "word": "Wand",
            "article": "die",
            "plural": "die Wände",
            "uz": "devor",
            "example": "Häng das Bild an die Wand!"
          },
          {
            "word": "Schrank",
            "article": "der",
            "plural": "die Schränke",
            "uz": "shkaf",
            "example": "Im Schrank liegen Kleider."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "Das Heft liegt auf ___ Tisch. (Wo?)",
              "options": [
                "den",
                "dem",
                "das"
              ],
              "ans": 1,
              "explain": "liegen = joy (Wo?) → Dativ: dem Tisch!"
            },
            {
              "prompt": "Ich lege das Heft auf ___ Tisch. (Wohin?)",
              "options": [
                "dem",
                "der",
                "den"
              ],
              "ans": 2,
              "explain": "legen = harakat (Wohin?) → Akkusativ: den Tisch!"
            },
            {
              "prompt": "Wir gehen heute ___ Theater. (Wohin? das Theater)",
              "options": [
                "im",
                "ins",
                "in der"
              ],
              "ans": 1,
              "explain": "in + das = ins!"
            },
            {
              "prompt": "Das Auto steht vor ___ Haus. (Wo? das Haus)",
              "options": [
                "das",
                "dem",
                "den"
              ],
              "ans": 1,
              "explain": "stehen = Wo? (Dativ) → dem Haus!"
            }
          ],
          "puzzle": {
            "uz": "Kitob stolning ustida yotibdi",
            "target": "Das Buch liegt auf dem Tisch.",
            "words": [
              "liegt",
              "Buch",
              "auf",
              "dem",
              "Tisch.",
              "Das"
            ],
            "explanation": "«liegen» harakatsiz holat (Wo?) bo'lgani uchun Dativ «dem Tisch» olinadi."
          },
          "gapFill": {
            "sentence": "Bitte hänge deinen Mantel in ______ Schrank!",
            "options": [
              "dem",
              "der",
              "den",
              "das"
            ],
            "correct": 2,
            "explanation": "«hängen» bu yerda ilib qo'ymoq (Wohin? Akkusativ) → «der Schrank» → «den Schrank»."
          },
          "dialog": {
            "titleUz": "Xonani tartibga solish",
            "speakerDe": "Wo steht dein Computer und wohin stellst du deine Tasche?",
            "speakerUz": "Kompyutering qayerda turibdi va sumkangni qayerga qo'yasan?",
            "taskUz": "Bittasida Dativ (auf dem Tisch), ikkinchisida Akkusativ (neben den Stuhl) ishlating.",
            "sampleDe": "Mein Computer steht auf dem Tisch, und ich stelle meine Tasche neben den Stuhl."
          },
          "writingPrompt": {
            "uz": "«Rasmni devorga os» (an die Wand) va «Rasm devorda osilib turibdi» (an der Wand) farqini bitta gapda yozing.",
            "hint": "Ich hänge das Bild an die Wand.",
            "sampleDe": "Ich hänge das Bild an die Wand."
          }
        },
        "questions": [
          {
            "q": "Wechselpräpositionen nechta va qaysilar?",
            "opts": [
              "4 ta",
              "9 ta (an, auf, hinter, in, neben, über, unter, vor, zwischen)",
              "2 ta",
              "6 ta"
            ],
            "ans": 1,
            "hint": "Shu 9 ta ko'makchi ikkala kelishikni boshqaradi."
          },
          {
            "q": "«Wohin?» savoliga javob beruvchi harakat fe'li qaysi?",
            "opts": [
              "liegen",
              "stehen",
              "sitzen",
              "stellen"
            ],
            "ans": 3,
            "hint": "stellen (qo'ymoq) — Wohin? (Akkusativ)."
          },
          {
            "q": "«im Kino» qaysi ikki so'zning qisqarmasi?",
            "opts": [
              "in das",
              "in dem",
              "in den",
              "an dem"
            ],
            "ans": 1,
            "hint": "in + dem = im (Dativ)."
          },
          {
            "q": "«Bolalar bog'da o'ynashyapti» (der Park):",
            "opts": [
              "Die Kinder spielen in den Park.",
              "Die Kinder spielen im Park.",
              "Die Kinder spielen ins Park.",
              "Die Kinder spielen in der Park."
            ],
            "ans": 1,
            "hint": "Wo? bog'da → in dem = im Park."
          },
          {
            "q": "«Men kitobni sumkaga solyapman» (die Tasche):",
            "opts": [
              "Ich lege das Buch in der Tasche.",
              "Ich lege das Buch in die Tasche.",
              "Ich lege das Buch im Tasche.",
              "Ich lege das Buch an der Tasche."
            ],
            "ans": 1,
            "hint": "Wohin? → Akkusativ: in die Tasche."
          }
        ]
      },
      {
        "id": 15,
        "globalId": "A2_15",
        "level": "A2",
        "title": "Die Steigerungsstufen der Adjektive",
        "titleUz": "Sifat darajalari: Positiv, Komparativ va Superlativ",
        "icon": "📈",
        "color": "#8b5cf6",
        "xp": 50,
        "saidovRef": {
          "section": "§ 16. Steigerungsstufen der Adjektive",
          "summary": "Qiyosiy daraja «-er + als» bilan, orttirma daraja esa «am ...-sten» (yoki ot oldidan «der/die/das ...-ste») bilan yasaladi!",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Die Steigerungsstufen der Adjektive",
          "subtitleUz": "Sifat darajalari: Positiv, Komparativ va Superlativ",
          "tableHeaders": [
            "Positiv (Oddiy)",
            "Komparativ (Qiyosiy)",
            "Superlativ (Orttirma)",
            "Qoida / Istisno"
          ],
          "tableRows": [
            [
              "klein (kichik)",
              "kleiner",
              "am kleinsten / der kleinste",
              "Oddiy: -er va -sten"
            ],
            [
              "alt / groß / kalt",
              "älter / größer / kälter",
              "am ältesten / am größten",
              "1 bo'g'inlida a/o/u → ä/ö/ü (t/d/s da -esten)"
            ],
            [
              "gut (yaxshi)",
              "besser",
              "am besten",
              "O'zakdan o'zgaruvchi istisno!"
            ],
            [
              "viel (ko'p) / hoch",
              "mehr / höher",
              "am meisten / am höchsten",
              "Muhim istisnolar!"
            ],
            [
              "gern (jon deb)",
              "lieber",
              "am liebsten",
              "Afzal ko'rishda qo'llanadi"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Tenglik va qiyoslash: so ... wie vs -er + als",
              "color": "#8b5cf6",
              "formula": "so + Positiv + wie (teng) ↔ Komparativ + als (-ga qaraganda)",
              "explanation": "S. Saidov kitobida teng qiyoslashda «so ... wie» («xuddi ...dek»), farqli qiyosda esa «...er als» («...ga qaraganda ...roq») ishlatilishi alohida ajratiladi!",
              "examples": [
                {
                  "de": "Taschkent ist so schön wie Samarkand.",
                  "uz": "Toshkent Samarqanddek chiroyli."
                },
                {
                  "de": "Berlin ist größer als München.",
                  "uz": "Berlin Myunxendan kattaroq."
                }
              ]
            },
            {
              "title": "2. Muhim istisnolar va Umlaut!",
              "color": "#8b5cf6",
              "formula": "gut → besser → am besten | viel → mehr → am meisten | gern → lieber → am liebsten",
              "explanation": "Bir bo'g'inli qisqa sifatlarning ko'pida (jung → jünger, warm → wärmer, lang → länger, stark → stärker) qiyosiy va orttirma darajada umlaut paydo bo'ladi.",
              "examples": [
                {
                  "de": "Tee trinke ich gern, Kaffee aber lieber.",
                  "uz": "Choyni yoqtiraman, qahvani esa undan ham ko'proq."
                },
                {
                  "de": "Heute ist es kälter als gestern.",
                  "uz": "Bugun kechagidan sovuqroq."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 16. Steigerungsstufen der Adjektive): Qiyosiy daraja «-er + als» bilan, orttirma daraja esa «am ...-sten» (yoki ot oldidan «der/die/das ...-ste») bilan yasaladi!",
          "voiceScriptUz": "Die Steigerungsstufen der Adjektive (Sifat darajalari: Positiv, Komparativ va Superlativ). S. Saidov darsligi bo'yicha: Qiyosiy daraja «-er + als» bilan, orttirma daraja esa «am ...-sten» (yoki ot oldidan «der/die/das ...-ste») bilan yasaladi!",
          "voiceScriptDe": "Taschkent ist so schön wie Samarkand."
        },
        "vocabulary": [
          {
            "word": "besser / am besten",
            "article": "",
            "plural": "gut – besser – am besten",
            "uz": "yaxshiroq / eng yaxshi",
            "example": "Dieses Buch ist besser."
          },
          {
            "word": "lieber / am liebsten",
            "article": "",
            "plural": "gern – lieber – am liebsten",
            "uz": "ko'proq yoqtirib",
            "example": "Am liebsten lese ich Romane."
          },
          {
            "word": "mehr / am meisten",
            "article": "",
            "plural": "viel – mehr – am meisten",
            "uz": "ko'proq / eng ko'p",
            "example": "Er lernt mehr als ich."
          },
          {
            "word": "höher / am höchsten",
            "article": "",
            "plural": "hoch – höher – am höchsten",
            "uz": "balandroq / eng baland",
            "example": "Der Berg ist am höchsten."
          },
          {
            "word": "größer / am größten",
            "article": "",
            "plural": "groß – größer – am größten",
            "uz": "kattaroq / eng katta",
            "example": "Dieses Haus ist am größten."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«gut» sifatining qiyosiy darajasi qaysi?",
              "options": [
                "guter",
                "besser",
                "am besten"
              ],
              "ans": 1,
              "explain": "Istisno: gut – besser – am besten!"
            },
            {
              "prompt": "«Mein Bruder ist älter ___ ich.»",
              "options": [
                "wie",
                "als",
                "am"
              ],
              "ans": 1,
              "explain": "Qiyosiy darajadan (-er) keyin DOIM «als» keladi!"
            },
            {
              "prompt": "«Er läuft so schnell ___ ein Sportler.» (teng qiyos!)",
              "options": [
                "als",
                "wie",
                "am"
              ],
              "ans": 1,
              "explain": "Tenglikda: so + sifat + wie."
            },
            {
              "prompt": "«hoch» sifatining Komparativ shakli (c tushadi!):",
              "options": [
                "hocher",
                "höcher",
                "höher"
              ],
              "ans": 2,
              "explain": "hoch → höher → am höchsten."
            }
          ],
          "puzzle": {
            "uz": "Bu mashina undan ko'ra tezroq",
            "target": "Dieses Auto ist schneller als jenes.",
            "words": [
              "ist",
              "Auto",
              "schneller",
              "als",
              "jenes.",
              "Dieses"
            ],
            "explanation": "«schneller» (qiyosiy) bilan «als» bog'lovchisi ishlatiladi."
          },
          "gapFill": {
            "sentence": "Von allen Jahreszeiten gefällt mir der Frühling ______.",
            "options": [
              "gut",
              "besser",
              "am besten",
              "lieber"
            ],
            "correct": 2,
            "explanation": "Hammasidan ustun qo'yish (Orttirma daraja) uchun «am besten» qo'yiladi."
          },
          "dialog": {
            "titleUz": "Sevimli mashg'ulotlar",
            "speakerDe": "Was machst du in deiner Freizeit am liebsten?",
            "speakerUz": "Bo'sh vaqtingda eng ko'p nimani qilishni yoqtirasan?",
            "taskUz": "«Am liebsten ...» bilan javob yozing.",
            "sampleDe": "In meiner Freizeit lese ich am liebsten deutsche Bücher."
          },
          "writingPrompt": {
            "uz": "Ikki shaharni yoki faslni «-er als» bilan solishtirib gap yozing.",
            "hint": "Masalan: Im Sommer ist es wärmer als im Frühling.",
            "sampleDe": "Der Sommer ist wärmer als der Frühling."
          }
        },
        "questions": [
          {
            "q": "Qiyosiy darajadan keyin qaysi so'z keladi?",
            "opts": [
              "wie",
              "als",
              "dass",
              "weil"
            ],
            "ans": 1,
            "hint": "Komparativ + als."
          },
          {
            "q": "«viel» (ko'p) ning orttirma darajasi:",
            "opts": [
              "am vielsten",
              "am besten",
              "am meisten",
              "mehrsten"
            ],
            "ans": 2,
            "hint": "viel – mehr – am meisten."
          },
          {
            "q": "«kalt» qiyosiy darajada qanday yoziladi?",
            "opts": [
              "kalter",
              "kälter",
              "kalteste",
              "am kältsten"
            ],
            "ans": 1,
            "hint": "a → ä umlaut oladi: kälter."
          },
          {
            "q": "Qaysi qatorda xato bor?",
            "opts": [
              "gut – besser",
              "gern – lieber",
              "teuer – teuerer",
              "nah – näher"
            ],
            "ans": 2,
            "hint": "teuer da -e- tushadi: teurer!"
          },
          {
            "q": "«am höchsten» qaysi sifatdan yasalgan?",
            "opts": [
              "gut",
              "hoch",
              "groß",
              "lang"
            ],
            "ans": 1,
            "hint": "hoch → höher → am höchsten."
          }
        ]
      },
      {
        "id": 16,
        "globalId": "A2_16",
        "level": "A2",
        "title": "Die Deklination der Adjektive. Die schwache Deklination",
        "titleUz": "Sifatning kuchsiz turlanishi (der / die / das dan keyin)",
        "icon": "🎨",
        "color": "#38bdf8",
        "xp": 50,
        "saidovRef": {
          "section": "§ 17. Schwache Deklination der Adjektive",
          "summary": "Aniq artikl (der, die, das, dieser, jeder) dan keyin sifat FAQAT «-e» yoki «-en» oladi! Nominativ birlik (3 jins) va Akkusativ ayol/o'rta = «-e», qolgan hamma joy = «-en»!",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Die Deklination der Adjektive. Die schwache Deklination",
          "subtitleUz": "Sifatning kuchsiz turlanishi (der / die / das dan keyin)",
          "tableHeaders": [
            "Kelishik",
            "der (Erkak)",
            "die (Ayol)",
            "das (O'rta)",
            "die (Ko'plik — HAMMASI -en!)"
          ],
          "tableRows": [
            [
              "Nominativ",
              "der alte Mann (-e)",
              "die junge Frau (-e)",
              "das neue Buch (-e)",
              "die alten Bücher (-en)"
            ],
            [
              "Genitiv",
              "des alten Mannes (-en)",
              "der jungen Frau (-en)",
              "des neuen Buches (-en)",
              "der alten Bücher (-en)"
            ],
            [
              "Dativ",
              "dem alten Mann (-en)",
              "der jungen Frau (-en)",
              "dem neuen Buch (-en)",
              "den alten Büchern (-en)"
            ],
            [
              "Akkusativ",
              "den alten Mann (-en!)",
              "die junge Frau (-e)",
              "das neue Buch (-e)",
              "die alten Bücher (-en)"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. «Qozon qopqog'i» (5 ta katakda «-e», qolganida «-en»!)",
              "color": "#38bdf8",
              "formula": "Nom: der/die/das -e | Akk: die/das -e | Qolgan 11 katak = -en",
              "explanation": "S. Saidov bu jadvalni oson eslab qolish yo'lini beradi: faqat artikl asl shaklida turgan 5 ta joyda sifat «-e» oladi (Nom. birlik m/f/n va Akk. birlik f/n). Artikl o'zgargan yoki ko'plikda bo'lsa DOIM «-en»!",
              "examples": [
                {
                  "de": "Der neue Student versteht alles.",
                  "uz": "Yangi talaba hammasini tushunmoqda (Nom → -e)."
                },
                {
                  "de": "Wir fragen den neuen Studenten.",
                  "uz": "Biz yangi talabadan so'rayapmiz (Akk erkak → -en!)."
                }
              ]
            },
            {
              "title": "2. Qaysi so'zlardan keyin kuchsiz turlanish keladi?",
              "color": "#38bdf8",
              "formula": "der/die/das, dieser, jener, jeder, welcher, derselbe, alle (Pl.)",
              "explanation": "«dieser» (bu), «jeder» (har bir), «welcher?» (qaysi?) va ko'plikdagi «alle» dan keyin sifat xuddi aniq artikldek turlanadi: «alle guten Freunde» (-en!).",
              "examples": [
                {
                  "de": "Jeder kluge Mensch liest Bücher.",
                  "uz": "Har bir aqlli inson kitob o'qiydi."
                },
                {
                  "de": "Ich spreche mit dieser netten Frau.",
                  "uz": "Men bu muloyim ayol bilan gaplashyapman (-en!)."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 17. Schwache Deklination der Adjektive): Aniq artikl (der, die, das, dieser, jeder) dan keyin sifat FAQAT «-e» yoki «-en» oladi! Nominativ birlik (3 jins) va Akkusativ ayol/o'rta = «-e», qolgan hamma joy = «-en»!",
          "voiceScriptUz": "Die Deklination der Adjektive. Die schwache Deklination (Sifatning kuchsiz turlanishi (der / die / das dan keyin)). S. Saidov darsligi bo'yicha: Aniq artikl (der, die, das, dieser, jeder) dan keyin sifat FAQAT «-e» yoki «-en» oladi! Nominativ birlik (3 jins) va Akkusativ ayol/o'rta = «-e», qolgan hamma joy = «-en»!",
          "voiceScriptDe": "Der neue Student versteht alles."
        },
        "vocabulary": [
          {
            "word": "neu",
            "article": "",
            "plural": "der neue / die neuen",
            "uz": "yangi",
            "example": "Ich kaufe das neue Heft."
          },
          {
            "word": "alt",
            "article": "",
            "plural": "älter / am ältesten",
            "uz": "eski / qari",
            "example": "Der alte Baum steht im Garten."
          },
          {
            "word": "klug",
            "article": "",
            "plural": "klüger / am klügsten",
            "uz": "aqlli",
            "example": "Das kluge Mädchen antwortet schnell."
          },
          {
            "word": "interessant",
            "article": "",
            "plural": "interessanter",
            "uz": "qiziqarli",
            "example": "Wir lesen den interessanten Artikel."
          },
          {
            "word": "nett",
            "article": "",
            "plural": "netter",
            "uz": "muloyim / yaxshi",
            "example": "Er hilft der netten Nachbarin."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«Der ___ Lehrer erklärt die Regel.» (neu)",
              "options": [
                "neuen",
                "neue",
                "neuer"
              ],
              "ans": 1,
              "explain": "Nominativ erkak aniq artikl → -e: der neue Lehrer."
            },
            {
              "prompt": "«Ich sehe den ___ Wagen.» (alt, Akkusativ!)",
              "options": [
                "alte",
                "alten",
                "altes"
              ],
              "ans": 1,
              "explain": "Akkusativ erkak (den!) → -en: den alten Wagen."
            },
            {
              "prompt": "«Die ___ Bücher liegen auf dem Tisch.» (Ko'plik!)",
              "options": [
                "neue",
                "neuen",
                "neuer"
              ],
              "ans": 1,
              "explain": "Ko'plikda aniq artikldan keyin DOIM -en: die neuen Bücher!"
            },
            {
              "prompt": "«Mit dem ___ Zug fahren wir.» (schnell, Dativ)",
              "options": [
                "schnelle",
                "schneller",
                "schnellen"
              ],
              "ans": 2,
              "explain": "Dativda DOIM -en: dem schnellen Zug."
            }
          ],
          "puzzle": {
            "uz": "Yangi o'quvchi xonaga kirdi",
            "target": "Der neue Schüler betritt das Zimmer.",
            "words": [
              "Schüler",
              "neue",
              "betritt",
              "das",
              "Zimmer.",
              "Der"
            ],
            "explanation": "Aniq artikl «der» bilan Nominativda sifat «-e» oladi: der neue."
          },
          "gapFill": {
            "sentence": "Wir diskutieren heute über das ______ Thema.",
            "options": [
              "interessanten",
              "interessante",
              "interessantes",
              "interessanter"
            ],
            "correct": 1,
            "explanation": "«über + das» (Akkusativ o'rta jins) 5 ta «-e» qolipiga kiradi: das interessante Thema!"
          },
          "dialog": {
            "titleUz": "Yangi xarid haqida",
            "speakerDe": "Wie findest du das neue Lehrbuch von Saidov?",
            "speakerUz": "Saidovning yangi darsligi senga qanday yoqdi?",
            "taskUz": "Aniq artikl + sifat («das neue Buch» yoki «die klaren Regeln») bilan javob bering.",
            "sampleDe": "Ich finde das neue Lehrbuch sehr nützlich und klar."
          },
          "writingPrompt": {
            "uz": "«Men aqlli do'stimga (der kluge Freund → Dativ) yordam berdim» gapini aniq artikl bilan yozing.",
            "hint": "Ich habe dem klugen Freund geholfen.",
            "sampleDe": "Ich habe dem klugen Freund geholfen."
          }
        },
        "questions": [
          {
            "q": "Aniq artikldan keyin Dativ va Genitivda sifat qo'shimchasi nima?",
            "opts": [
              "-e",
              "-er",
              "-en",
              "-es"
            ],
            "ans": 2,
            "hint": "Dativ va Genitivda istisnosiz doim -en."
          },
          {
            "q": "«Die ___ Kinder spielen im Hof.» (klein — ko'plik!)",
            "opts": [
              "kleine",
              "kleinen",
              "kleiner",
              "kleines"
            ],
            "ans": 1,
            "hint": "Ko'plikda barcha kelishikda: -en → die kleinen Kinder."
          },
          {
            "q": "«Ich lese den ___ Brief.» (lang)",
            "opts": [
              "lange",
              "langen",
              "langer",
              "langes"
            ],
            "ans": 1,
            "hint": "Akkusativ maskulin (den): -en → den langen Brief."
          },
          {
            "q": "«Jeder» so'zidan keyin sifat qanday turlanadi?",
            "opts": [
              "Kuchli",
              "Kuchsiz (der/die/das kabi)",
              "Turlanmaydi",
              "Faqat -es"
            ],
            "ans": 1,
            "hint": "dieser, jeder, welcher kuchsiz turlanish beradi."
          },
          {
            "q": "«Das ___ Wasser ist kalt.» (frisch)",
            "opts": [
              "frischen",
              "frisches",
              "frische",
              "frischer"
            ],
            "ans": 2,
            "hint": "das frische Wasser (Nom. o'rta jins → -e)."
          }
        ]
      },
      {
        "id": 17,
        "globalId": "A2_17",
        "level": "A2",
        "title": "Die starke Deklination",
        "titleUz": "Sifatning kuchli turlanishi (artiklsiz kelganda)",
        "icon": "⚡",
        "color": "#f59e0b",
        "xp": 50,
        "saidovRef": {
          "section": "§ 18. Starke Deklination der Adjektive",
          "summary": "Ot oldida ARTIKL BO'LMASA (ko'plik, moddalar, sonlardan keyin), sifat jinsni ko'rsatish uchun o'zi aniq artikl qo'shimchasini oladi (-er / -e / -es / -em / -en)!",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Die starke Deklination",
          "subtitleUz": "Sifatning kuchli turlanishi (artiklsiz kelganda)",
          "tableHeaders": [
            "Kelishik",
            "Erkak (der → -er)",
            "Ayol (die → -e)",
            "O'rta (das → -es)",
            "Ko'plik (die → -e!)"
          ],
          "tableRows": [
            [
              "Nominativ",
              "kalter Tee (-er)",
              "warme Milch (-e)",
              "frisches Brot (-es)",
              "gute Bücher (-e)"
            ],
            [
              "Genitiv",
              "kalten Tees (-en!)",
              "warmer Milch (-er)",
              "frischen Brotes (-en!)",
              "guter Bücher (-er)"
            ],
            [
              "Dativ",
              "kaltem Tee (-em)",
              "warmer Milch (-er)",
              "frischem Brot (-em)",
              "guten Büchern (-en)"
            ],
            [
              "Akkusativ",
              "kalten Tee (-en)",
              "warme Milch (-e)",
              "frisches Brot (-es)",
              "gute Bücher (-e)"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Sifat artikl o'rnini bosadi!",
              "color": "#f59e0b",
              "formula": "Artikl yo'q → sifat der=-er, die=-e, das=-es, dem=-em oladi!",
              "explanation": "S. Saidov qoidasiga ko'ra: «ein» ning ko'pligi bo'lmagani uchun ko'plikdagi artiklsiz otlar oldida va ichimlik/moddalar (Tee, Brot, Wasser, Musik) oldida kuchli turlanish ishlaydi.",
              "examples": [
                {
                  "de": "Ich trinke gern grünen Tee (Akk. erkak → -en).",
                  "uz": "Men ko'k choy ichishni yoqtiraman."
                },
                {
                  "de": "Auf dem Tisch liegt frisches Brot (Nom. o'rta → -es).",
                  "uz": "Stolda yangi non turibdi."
                }
              ]
            },
            {
              "title": "2. Bitta istisno — Genitiv erkak/o'rta «-en»",
              "color": "#f59e0b",
              "formula": "kalten Tees, frischen Brotes (-es EMAS, chunki otning o'zida -s bor!)",
              "explanation": "Genitivda erkak va o'rta otlar oxirida «-s/-es» bo'lgani uchun sifat «-en» oladi. Dativda esa «mit kaltem Wasser», «mit großer Freude» kabi «-em / -er» bo'ladi!",
              "examples": [
                {
                  "de": "Mit großem Vergnügen! (das Vergnügen, Dativ → -em)",
                  "uz": "Bajonidil / Katta mamnuniyat bilan!"
                },
                {
                  "de": "Hier verkaufen sie frische Äpfel (Pl. Akk → -e).",
                  "uz": "Bu yerda yangi olmalar sotishadi."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 18. Starke Deklination der Adjektive): Ot oldida ARTIKL BO'LMASA (ko'plik, moddalar, sonlardan keyin), sifat jinsni ko'rsatish uchun o'zi aniq artikl qo'shimchasini oladi (-er / -e / -es / -em / -en)!",
          "voiceScriptUz": "Die starke Deklination (Sifatning kuchli turlanishi (artiklsiz kelganda)). S. Saidov darsligi bo'yicha: Ot oldida ARTIKL BO'LMASA (ko'plik, moddalar, sonlardan keyin), sifat jinsni ko'rsatish uchun o'zi aniq artikl qo'shimchasini oladi (-er / -e / -es / -em / -en)!",
          "voiceScriptDe": "Ich trinke gern grünen Tee (Akk. erkak → -en)."
        },
        "vocabulary": [
          {
            "word": "grün",
            "article": "",
            "plural": "grüner Tee / grüne Blätter",
            "uz": "yashil / ko'k (choy)",
            "example": "Wir trinken grünen Tee."
          },
          {
            "word": "frisch",
            "article": "",
            "plural": "frisches Brot / frische Luft",
            "uz": "yangi / toza",
            "example": "Ich esse gern frisches Brot."
          },
          {
            "word": "groß",
            "article": "",
            "plural": "mit großem Interesse",
            "uz": "katta",
            "example": "Er hört mit großem Interesse zu."
          },
          {
            "word": "kalt",
            "article": "",
            "plural": "kaltes Wasser",
            "uz": "sovuq",
            "example": "Sie trinkt kaltes Wasser."
          },
          {
            "word": "zwei / viele",
            "article": "",
            "plural": "zwei neue Freunde",
            "uz": "ikki / ko'p (kuchli Pl.!)",
            "example": "Dort stehen zwei neue Häuser."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«Ich trinke morgens ___ Kaffee.» (schwarz, Akk. erkak)",
              "options": [
                "schwarzer",
                "schwarzen",
                "schwarzes"
              ],
              "ans": 1,
              "explain": "der Kaffee → Akkusativda -en: schwarzen Kaffee."
            },
            {
              "prompt": "«Sie liest ___ Bücher.» (interessant, ko'plik artiklsiz!)",
              "options": [
                "interessanten",
                "interessante",
                "interessanter"
              ],
              "ans": 1,
              "explain": "Artiklsiz ko'plik Nom/Akk → -e: interessante Bücher!"
            },
            {
              "prompt": "«Mit ___ Freude (die Freude, Dativ) helfe ich dir.»",
              "options": [
                "große",
                "großem",
                "großer"
              ],
              "ans": 2,
              "explain": "die Freude Dativda (der) → -er: mit großer Freude."
            },
            {
              "prompt": "«Auf dem Teller liegt ___ Obst.» (frisch, das Obst)",
              "options": [
                "frische",
                "frisches",
                "frischem"
              ],
              "ans": 1,
              "explain": "das Obst Nominativ → -es: frisches Obst."
            }
          ],
          "puzzle": {
            "uz": "Men juda katta qiziqish bilan o'qiyman",
            "target": "Ich lese mit großem Interesse.",
            "words": [
              "mit",
              "lese",
              "großem",
              "Interesse.",
              "Ich"
            ],
            "explanation": "«das Interesse» artiklsiz Dativda (-em) bo'ladi: mit großem Interesse."
          },
          "gapFill": {
            "sentence": "In unserem Garten wachsen ______ Blumen.",
            "options": [
              "schönen",
              "schöne",
              "schöner",
              "schönes"
            ],
            "correct": 1,
            "explanation": "Artiklsiz ko'plik Nominativ (die Blumen → -e): schöne Blumen!"
          },
          "dialog": {
            "titleUz": "Nonushtada nima ichasiz?",
            "speakerDe": "Was isst und trinkst du am liebsten zum Frühstück?",
            "speakerUz": "Nonushtaga eng ko'p nima yeb-ichasan?",
            "taskUz": "Artiklsiz sifat+ot («schwarzen Tee», «frisches Brot», «heißen Kaffee») ishlating.",
            "sampleDe": "Ich trinke grünen Tee und esse frisches Brot."
          },
          "writingPrompt": {
            "uz": "«Do'konda arzon kitoblar (billige Bücher) bor» gapini yozing.",
            "hint": "Im Geschäft gibt es billige Bücher.",
            "sampleDe": "Im Geschäft gibt es billige Bücher."
          }
        },
        "questions": [
          {
            "q": "Qachon sifat KUCHLI turlanadi?",
            "opts": [
              "Aniq artikl bo'lganda",
              "Artikl mutlaqo bo'lmaganda (yoki son/viele dan keyin)",
              "Faqat meine dan keyin",
              "Hech qachon"
            ],
            "ans": 1,
            "hint": "Artiklsiz holatda kuchli turlanish ishlaydi."
          },
          {
            "q": "«Drei ___ Häuser» (alt, ko'plik!)",
            "opts": [
              "alten",
              "alte",
              "altes",
              "alter"
            ],
            "ans": 1,
            "hint": "Sonlardan (zwei, drei) keyin artiklsiz ko'plik → -e: drei alte Häuser."
          },
          {
            "q": "«mit ___ Wasser» (kalt, das Wasser → Dativ):",
            "opts": [
              "kalte",
              "kaltes",
              "kaltem",
              "kalten"
            ],
            "ans": 2,
            "hint": "das Wasser Dativda (dem) → -em: mit kaltem Wasser."
          },
          {
            "q": "«Ich kaufe ___ Milch.» (frisch, die Milch → Akkusativ):",
            "opts": [
              "frischer",
              "frische",
              "frisches",
              "frischen"
            ],
            "ans": 1,
            "hint": "die Milch Akkusativ → -e: frische Milch."
          },
          {
            "q": "Genitivda «kalten Tees» da nega «-en» kelgan?",
            "opts": [
              "Kuchsiz bo'lgani uchun",
              "Ot oxirida -s bo'lgani uchun sifat -en oladi",
              "Xato",
              "Ko'plik bo'lgani uchun"
            ],
            "ans": 1,
            "hint": "S. Saidov qoidasi: otda -s borligi sabab sifat -en oladi."
          }
        ]
      },
      {
        "id": 18,
        "globalId": "A2_18",
        "level": "A2",
        "title": "Die Deklination der Adjektive mit ein / mein / kein",
        "titleUz": "Noaniq artikl va egalik olmoshlari bilan sifat (Aralash turlanish)",
        "icon": "🔀",
        "color": "#6366f1",
        "xp": 50,
        "saidovRef": {
          "section": "§ 19. Gemischte Deklination",
          "summary": "«ein, kein, mein, dein, sein, ihr, unser» dan keyin sifat aralash turlanadi: artiklda jins ko'rinmasa (ein/mein) → «-er / -es», qolgan joyda kuchsiz («-e» yoki «-en»)!",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Die Deklination der Adjektive mit ein / mein / kein",
          "subtitleUz": "Noaniq artikl va egalik olmoshlari bilan sifat (Aralash turlanish)",
          "tableHeaders": [
            "Kelishik",
            "Erkak (ein...)",
            "Ayol (eine...)",
            "O'rta (ein...)",
            "Ko'plik (meine / keine...)"
          ],
          "tableRows": [
            [
              "Nominativ",
              "ein guter Freund (-er)",
              "eine gute Freundin (-e)",
              "ein gutes Buch (-es)",
              "meine guten Freunde (-en!)"
            ],
            [
              "Genitiv",
              "eines guten Freundes (-en)",
              "einer guten Freundin (-en)",
              "eines guten Buches (-en)",
              "meiner guten Freunde (-en)"
            ],
            [
              "Dativ",
              "einem guten Freund (-en)",
              "einer guten Freundin (-en)",
              "einem guten Buch (-en)",
              "meinen guten Freunden (-en)"
            ],
            [
              "Akkusativ",
              "einen guten Freund (-en)",
              "eine gute Freundin (-e)",
              "ein gutes Buch (-es)",
              "meine guten Freunde (-en!)"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. S. Saidovning «Ko'rinmas jins» siri!",
              "color": "#6366f1",
              "formula": "ein/mein jinsni yashiradi → sifat «-er» (m) yoki «-es» (n) bilan ochib beradi!",
              "explanation": "«ein Mann» va «ein Buch» da «ein» so'zi bir xil — jinsi ko'rinmaydi. Shuning uchun sifat jinsni bildirib beradi: «ein alter Mann» (-er) va «ein altes Buch» (-es)! Ayolda esa «eine» oxiri «-e» ni ko'rsatib turgani uchun «eine alte Frau» (-e) bo'ladi.",
              "examples": [
                {
                  "de": "Er hat einen klugen Hund.",
                  "uz": "Uning aqlli iti bor (Akkusativ → einen → -en)."
                },
                {
                  "de": "Das ist mein neues Telefon.",
                  "uz": "Bu mening yangi telefonim (o'rta jins → -es)."
                }
              ]
            },
            {
              "title": "2. Ko'plikda «meine / keine» dan keyin DOIM «-en»!",
              "color": "#6366f1",
              "formula": "viele alte Freunde (-e) ↔ meine alten Freunde (-en!)",
              "explanation": "Juda ko'p talaba shu yerda adashadi: artiklsiz «gute Freunde» (-e), lekin «meine» yoki «keine» qo'shilsa DOIM kuchsiz «-en» bo'ladi: «meine guten Freunde», «keine neuen Bücher»!",
              "examples": [
                {
                  "de": "Ich habe keine schweren Fehler gemacht.",
                  "uz": "Men og'ir xatolar qilmadim (-en!)."
                },
                {
                  "de": "Meine lieben Eltern helfen mir.",
                  "uz": "Mening mehribon ota-onam menga yordam beradilar."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 19. Gemischte Deklination): «ein, kein, mein, dein, sein, ihr, unser» dan keyin sifat aralash turlanadi: artiklda jins ko'rinmasa (ein/mein) → «-er / -es», qolgan joyda kuchsiz («-e» yoki «-en»)!",
          "voiceScriptUz": "Die Deklination der Adjektive mit ein / mein / kein (Noaniq artikl va egalik olmoshlari bilan sifat (Aralash turlanish)). S. Saidov darsligi bo'yicha: «ein, kein, mein, dein, sein, ihr, unser» dan keyin sifat aralash turlanadi: artiklda jins ko'rinmasa (ein/mein) → «-er / -es», qolgan joyda kuchsiz («-e» yoki «-en»)!",
          "voiceScriptDe": "Er hat einen klugen Hund."
        },
        "vocabulary": [
          {
            "word": "mein / kein",
            "article": "",
            "plural": "mein lieber Freund / keine neuen Bücher",
            "uz": "mening / yo'q",
            "example": "Das ist mein guter Freund."
          },
          {
            "word": "schwer",
            "article": "",
            "plural": "schwerer / am schwersten",
            "uz": "og'ir / qiyin",
            "example": "Das ist eine schwere Übung."
          },
          {
            "word": "schön",
            "article": "",
            "plural": "ein schönes Land",
            "uz": "chiroyli",
            "example": "Usbekistan ist ein schönes Land."
          },
          {
            "word": "liebevoll / lieb",
            "article": "",
            "plural": "meine lieben Eltern",
            "uz": "azizi / mehribon",
            "example": "Liebe Freunde!"
          },
          {
            "word": "modern",
            "article": "",
            "plural": "ein moderner Computer",
            "uz": "zamonaviy",
            "example": "Ich brauche einen modernen Laptop."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«Das ist mein ___ Bruder.» (klein)",
              "options": [
                "kleine",
                "kleines",
                "kleiner"
              ],
              "ans": 2,
              "explain": "mein jinsni ko'rsatmaydi → erkak Nominativ -er: mein kleiner Bruder."
            },
            {
              "prompt": "«Wir wohnen in einem ___ Haus.» (groß, Dativ)",
              "options": [
                "großes",
                "großen",
                "großem"
              ],
              "ans": 1,
              "explain": "einem o'zi -em olgani uchun sifat kuchsiz -en oladi!"
            },
            {
              "prompt": "«Ich habe keine ___ Zeitungen.» (neu, ko'plik)",
              "options": [
                "neue",
                "neuen",
                "neuer"
              ],
              "ans": 1,
              "explain": "keine + ko'plikda DOIM -en: keine neuen Zeitungen!"
            },
            {
              "prompt": "«Er kauft ein ___ Heft.» (dünn, Akk. o'rta)",
              "options": [
                "dünne",
                "dünnen",
                "dünnes"
              ],
              "ans": 2,
              "explain": "ein jinsni yashirgani uchun -es: ein dünnes Heft."
            }
          ],
          "puzzle": {
            "uz": "Bu mening yangi do'stim",
            "target": "Das ist mein neuer Freund.",
            "words": [
              "mein",
              "ist",
              "neuer",
              "Freund.",
              "Das"
            ],
            "explanation": "«der Freund» Nominativ birlikda «mein» bilan «-er» oladi."
          },
          "gapFill": {
            "sentence": "Sie schenkt ihrer ______ Tochter ein Kleid.",
            "options": [
              "klein",
              "kleine",
              "kleines",
              "kleinen"
            ],
            "correct": 3,
            "explanation": "«ihrer» Dativ shakli jinsni ko'rsatgani uchun sifat «-en» oladi: ihrer kleinen Tochter."
          },
          "dialog": {
            "titleUz": "Oilaviy sovg'a haqida",
            "speakerDe": "Was kaufst du für deinen besten Freund?",
            "speakerUz": "Eng yaqin do'sting uchun nima sotib olyapsan?",
            "taskUz": "«einen ...en» yoki «ein ...es» (aralash turlanish!) bilan javob bering.",
            "sampleDe": "Ich kaufe ein interessantes Buch für meinen besten Freund."
          },
          "writingPrompt": {
            "uz": "«U mening kichik singlim» (meine kleine Schwester) va «U mening kichik ukam» (mein kleiner Bruder) ni yozing.",
            "hint": "Ikkisining ham farqini ko'rsating (-e vs -er).",
            "sampleDe": "Das ist mein kleiner Bruder und meine kleine Schwester."
          }
        },
        "questions": [
          {
            "q": "«ein altes Haus» da nega «-es» qo'shilgan?",
            "opts": [
              "Dativ bo'lgani uchun",
              "ein o'rta jinsni ko'rsatmagani uchun sifat -es oladi",
              "Ko'plik bo'lgani uchun",
              "Qisqa so'z bo'lgani uchun"
            ],
            "ans": 1,
            "hint": "das Haus → ein altes Haus."
          },
          {
            "q": "«keine ___ Fehler» (groß, ko'plik!)",
            "opts": [
              "große",
              "großen",
              "großes",
              "großer"
            ],
            "ans": 1,
            "hint": "keine dan keyin ko'plikda har doim -en."
          },
          {
            "q": "«Ich helfe meinem ___ Vater.» (krank, Dativ)",
            "opts": [
              "kranker",
              "kranke",
              "kranken",
              "krankes"
            ],
            "ans": 2,
            "hint": "Dativda barcha jinsda sifat -en oladi."
          },
          {
            "q": "«Das ist eine ___ Idee.» (gut)",
            "opts": [
              "guter",
              "gute",
              "gutes",
              "guten"
            ],
            "ans": 1,
            "hint": "eine ayol jinsini -e bilan ko'rsatgan: eine gute Idee."
          },
          {
            "q": "«ein» dan keyin sifat qachon «-er» oladi?",
            "opts": [
              "Nominativ erkak jinsda",
              "Akkusativ erkak jinsda",
              "Dativda",
              "Ko'plikda"
            ],
            "ans": 0,
            "hint": "Nom. maskulin: ein + sifat + -er."
          }
        ]
      },
      {
        "id": 19,
        "globalId": "A2_19",
        "level": "A2",
        "title": "Das Futur",
        "titleUz": "Kelasi zamon (Futur I): werden + Infinitiv",
        "icon": "🚀",
        "color": "#0284c7",
        "xp": 50,
        "saidovRef": {
          "section": "§ 20. Das Futur I",
          "summary": "Futur I = 2-o'rinda tuslangan «werden» + gap oxirida Infinitiv! Shuningdek reja aniq bo'lsa, kelajakni bildiruvchi so'z («morgen») bilan Präsens ham ishlatiladi.",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Das Futur",
          "subtitleUz": "Kelasi zamon (Futur I): werden + Infinitiv",
          "tableHeaders": [
            "Shaxs",
            "werden (2-o'rin)",
            "Oxiridagi Infinitiv",
            "Misol gap"
          ],
          "tableRows": [
            [
              "ich",
              "werde",
              "lernen",
              "Ich werde morgen fleißig lernen."
            ],
            [
              "du",
              "wirst (!)",
              "kommen",
              "Du wirst bestimmt kommen."
            ],
            [
              "er / sie / es",
              "wird (!)",
              "reisen",
              "Er wird nach Berlin reisen."
            ],
            [
              "wir / sie / Sie",
              "werden",
              "schreiben",
              "Wir werden einen Test schreiben."
            ],
            [
              "ihr",
              "werdet",
              "verstehen",
              "Ihr werdet die Regel verstehen."
            ]
          ],
          "ruleSections": [
            {
              "title": "1. «werden» tuslanishiga e'tibor bering!",
              "color": "#0284c7",
              "formula": "du wirst | er/sie/es wird (tushib qoladigan harflarga diqqat!)",
              "explanation": "S. Saidov kitobida «werden» fe'lining 2- va 3-shaxslari «du wirdst» emas «du wirst» va «er wirdt» emas «er wird» ekani alohida ogohlantiriladi!",
              "examples": [
                {
                  "de": "Wann wirst du das Buch lesen?",
                  "uz": "Kitobni qachon o'qiysan?"
                },
                {
                  "de": "Nächstes Jahr wird sie Ärztin werden.",
                  "uz": "Kelasi yil u shifokor bo'ladi."
                }
              ]
            },
            {
              "title": "2. Futur I ning 2 ta ma'nosi",
              "color": "#0284c7",
              "formula": "1) Kelajak reja / va'da | 2) Hozirgi taxmin (wohl/sicher bilan)",
              "explanation": "«Er wird wohl zu Hause sein» deganda «U hozir uyda bo'lsa kerak» degan taxmin anglashiladi!",
              "examples": [
                {
                  "de": "Wir werden diese Prüfung bestehen.",
                  "uz": "Biz bu imtihondan albatta o'tamiz (ishonchli reja)."
                },
                {
                  "de": "Er wird wahrscheinlich schon schlafen.",
                  "uz": "U ehtimol allaqachon uxlayotgandir (taxmin)."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 20. Das Futur I): Futur I = 2-o'rinda tuslangan «werden» + gap oxirida Infinitiv! Shuningdek reja aniq bo'lsa, kelajakni bildiruvchi so'z («morgen») bilan Präsens ham ishlatiladi.",
          "voiceScriptUz": "Das Futur (Kelasi zamon (Futur I): werden + Infinitiv). S. Saidov darsligi bo'yicha: Futur I = 2-o'rinda tuslangan «werden» + gap oxirida Infinitiv! Shuningdek reja aniq bo'lsa, kelajakni bildiruvchi so'z («morgen») bilan Präsens ham ishlatiladi.",
          "voiceScriptDe": "Wann wirst du das Buch lesen?"
        },
        "vocabulary": [
          {
            "word": "werden",
            "article": "",
            "plural": "wird, wurde, geworden",
            "uz": "-moqchi / bo'lmoq",
            "example": "Ich werde Lehrer werden."
          },
          {
            "word": "morgen",
            "article": "",
            "plural": "— (ravish)",
            "uz": "ertaga",
            "example": "Morgen werde ich früh aufstehen."
          },
          {
            "word": "bald",
            "article": "",
            "plural": "— (ravish)",
            "uz": "tez orada",
            "example": "Bald werden wir uns sehen."
          },
          {
            "word": "bestehen",
            "article": "",
            "plural": "besteht, bestand, bestanden",
            "uz": "imtihondan o'tmoq",
            "example": "Du wirst den Test bestehen!"
          },
          {
            "word": "wahrscheinlich",
            "article": "",
            "plural": "— (taxmin so'zi)",
            "uz": "ehtimol",
            "example": "Er wird wohl müde sein."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«du» shaxsida «werden» qanday tuslanadi?",
              "options": [
                "werdest",
                "wirdst",
                "wirst"
              ],
              "ans": 2,
              "explain": "To'g'ri shakli: du wirst!"
            },
            {
              "prompt": "«er» shaxsida «werden»:",
              "options": [
                "werdet",
                "wird",
                "werdt"
              ],
              "ans": 1,
              "explain": "er / sie / es wird!"
            },
            {
              "prompt": "Futur I da asosiy fe'l qayerda turadi?",
              "options": [
                "2-o'rinda",
                "Gap oxirida Infinitiv bo'lib",
                "Partizip II bo'lib"
              ],
              "ans": 1,
              "explain": "werden (2-o'rin) ... Infinitiv (oxirida)!"
            },
            {
              "prompt": "«Er wird wohl krank sein.» bu gap nimani bildiradi?",
              "options": [
                "O'tgan zamonni",
                "Hozirgi zamondagi taxminni",
                "Buyruqni"
              ],
              "ans": 1,
              "explain": "Futur I ba'zan taxmin bildiradi."
            }
          ],
          "puzzle": {
            "uz": "Ertaga biz nemis tilini o'rganamiz",
            "target": "Morgen werden wir Deutsch lernen.",
            "words": [
              "wir",
              "werden",
              "Deutsch",
              "lernen.",
              "Morgen"
            ],
            "explanation": "«Morgen» (1) + «werden» (2) + «wir» (3) + «Deutsch lernen» (oxirida Infinitiv)."
          },
          "gapFill": {
            "sentence": "Mein Freund ______ im Sommer nach Taschkent kommen.",
            "options": [
              "werde",
              "wirst",
              "wird",
              "werden"
            ],
            "correct": 2,
            "explanation": "«Mein Freund» = 3-shaxs birlik (er) → «wird» ishlatiladi!"
          },
          "dialog": {
            "titleUz": "Kelajak rejalari",
            "speakerDe": "Was wirst du am nächsten Wochenende machen?",
            "speakerUz": "Kelasi dam olish kunlari nima qilmoqchisan?",
            "taskUz": "«Ich werde ... (+ Infinitiv)» yordamida javob yozing.",
            "sampleDe": "Ich werde am nächsten Wochenende meine Familie besuchen."
          },
          "writingPrompt": {
            "uz": "«U tez orada nemis tilida erkin gapiradi» gapini Futur I da yozing (sprechen).",
            "hint": "Bald wird er fließend Deutsch sprechen.",
            "sampleDe": "Bald wird er gut Deutsch sprechen."
          }
        },
        "questions": [
          {
            "q": "Futur I formulasi qaysi?",
            "opts": [
              "haben + Partizip II",
              "werden + Partizip II",
              "werden + Infinitiv",
              "sein + Infinitiv"
            ],
            "ans": 2,
            "hint": "werden (tuslangan) + Infinitiv."
          },
          {
            "q": "Qaysi tuslanish XATO?",
            "opts": [
              "ich werde",
              "du wirst",
              "er wirdt",
              "ihr werdet"
            ],
            "ans": 2,
            "hint": "To'g'ri shakl «er wird» (oxirida -t yo'q!)."
          },
          {
            "q": "«Wir ___ bald nach Berlin fliegen.»",
            "opts": [
              "wirst",
              "werdet",
              "werden",
              "wird"
            ],
            "ans": 2,
            "hint": "wir werden ... fliegen."
          },
          {
            "q": "Agar gap oxirida fe'l Infinitivda bo'lsa va 2-o'rinda «wirst» tursa, bu qaysi zamon?",
            "opts": [
              "Perfekt",
              "Präteritum",
              "Futur I",
              "Plusquamperfekt"
            ],
            "ans": 2,
            "hint": "wirst + Infinitiv = Futur I."
          },
          {
            "q": "«Er wird sicher im Büro sein.» gapining ma'nosi:",
            "opts": [
              "U albatta ofisda edi",
              "U aniq ofisda bo'lsa kerak (taxmin)",
              "U ofisga bormaydi",
              "U ofis qurmoqchi"
            ],
            "ans": 1,
            "hint": "wohl/sicher + Futur I = hozirgi taxmin."
          }
        ]
      },
      {
        "id": 20,
        "globalId": "A2_20",
        "level": "A2",
        "title": "Der zusammengesetzte Satz. Die Satzreihe",
        "titleUz": "Bog'langan qo'shma gap (Satzreihe): und, aber, denn vs deshalb",
        "icon": "🔗",
        "color": "#10b981",
        "xp": 50,
        "saidovRef": {
          "section": "§ 21. Die Satzreihe (Bog'langan qo'shma gap)",
          "summary": "Qo'shma gapdagi «ADUSO» bog'lovchilari (aber, denn, und, sondern, oder) 0-o'rinda turadi — fe'l o'rni O'ZGARMAYDI! «deshalb, dann, trotzdem» esa 1-o'rinda turib inversiya qiladi.",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Der zusammengesetzte Satz. Die Satzreihe",
          "subtitleUz": "Bog'langan qo'shma gap (Satzreihe): und, aber, denn vs deshalb",
          "tableHeaders": [
            "Guruh",
            "Bog'lovchilar",
            "Fe'lning o'rni (2-gapda)",
            "Misol gap"
          ],
          "tableRows": [
            [
              "0-o'rin (ADUSO)",
              "aber, denn, und, sondern, oder",
              "Ega (1) + Fe'l (2) — o'zgarmaydi!",
              "Ich bleibe hier, denn ich bin müde."
            ],
            [
              "1-o'rin (Bog'lovchi-ravish)",
              "deshalb, dann, trotzdem, danach",
              "Bog'lovchi (1) + Fe'l (2) + Ega (3)!",
              "Ich bin müde, deshalb bleibe ich hier."
            ],
            [
              "und / oder",
              "va / yoki",
              "Vergul shart emas (ega umumiy bo'lsa)",
              "Wir lesen und (wir) schreiben."
            ],
            [
              "aber / sondern",
              "lekin / aksincha (inkordan keyin!)",
              "Doim vergul qo'yiladi",
              "Er wohnt nicht in Bonn, sondern in Köln."
            ]
          ],
          "ruleSections": [
            {
              "title": "1. «ADUSO» — 0-o'rinli bog'lovchilar!",
              "color": "#10b981",
              "formula": "aber, denn, und, sondern, oder + Ega + Fe'l",
              "explanation": "S. Saidov kitobida so'z tartibiga qat'iy e'tibor beriladi: «denn» (chunki) va «aber» (lekin) 0-o'rinni egallagani uchun undan keyin odatdagidek avval Ega, keyin Fe'l keladi! Lekin «denn» oldidan albatta vergul qo'yiladi.",
              "examples": [
                {
                  "de": "Ich lerne Deutsch, denn ich möchte in Deutschland studieren.",
                  "uz": "Nemis tilini o'rganyapman, chunki Germaniyada o'qimoqchiman."
                },
                {
                  "de": "Das Zimmer ist klein, aber es ist sehr hell.",
                  "uz": "Xona kichkina, lekin juda yorug'."
                }
              ]
            },
            {
              "title": "2. «deshalb / dann / trotzdem» da Inversiya + «aber vs sondern»",
              "color": "#10b981",
              "formula": "deshalb (1) + Fe'l (2) + Ega (3) | inkor (nicht) → sondern!",
              "explanation": "«nicht ... sondern» faqat inkorni to'g'rilab, aksini aytganda qo'llanadi («u bugun emas, balki ertaga keladi»). «deshalb» (shuning uchun) esa gapning 1-o'rnini band qilib fe'lni darhol o'zidan keyin tortadi!",
              "examples": [
                {
                  "de": "Es regnet stark, deshalb nehmen wir einen Schirm.",
                  "uz": "Qattiq yomg'ir yog'yapti, shuning uchun soyabon olyapmiz."
                },
                {
                  "de": "Ich trinke keinen Kaffee, sondern grünen Tee.",
                  "uz": "Qahva emas, balki ko'k choy ichaman."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 21. Die Satzreihe (Bog'langan qo'shma gap)): Qo'shma gapdagi «ADUSO» bog'lovchilari (aber, denn, und, sondern, oder) 0-o'rinda turadi — fe'l o'rni O'ZGARMAYDI! «deshalb, dann, trotzdem» esa 1-o'rinda turib inversiya qiladi.",
          "voiceScriptUz": "Der zusammengesetzte Satz. Die Satzreihe (Bog'langan qo'shma gap (Satzreihe): und, aber, denn vs deshalb). S. Saidov darsligi bo'yicha: Qo'shma gapdagi «ADUSO» bog'lovchilari (aber, denn, und, sondern, oder) 0-o'rinda turadi — fe'l o'rni O'ZGARMAYDI! «deshalb, dann, trotzdem» esa 1-o'rinda turib inversiya qiladi.",
          "voiceScriptDe": "Ich lerne Deutsch, denn ich möchte in Deutschland studieren."
        },
        "vocabulary": [
          {
            "word": "denn",
            "article": "",
            "plural": "0-o'rin",
            "uz": "chunki (to'g'ri tartib)",
            "example": "Ich bleibe hier, denn es ist kalt."
          },
          {
            "word": "deshalb",
            "article": "",
            "plural": "1-o'rin (inversiya!)",
            "uz": "shuning uchun",
            "example": "Es ist kalt, deshalb bleibe ich hier."
          },
          {
            "word": "sondern",
            "article": "",
            "plural": "inkordan keyin",
            "uz": "balki / aksincha",
            "example": "Nicht heute, sondern morgen."
          },
          {
            "word": "trotzdem",
            "article": "",
            "plural": "1-o'rin (inversiya!)",
            "uz": "shunga qaramay",
            "example": "Es regnet, trotzdem gehen wir."
          },
          {
            "word": "oder",
            "article": "",
            "plural": "0-o'rin",
            "uz": "yoki",
            "example": "Fahren wir mit dem Bus oder gehen wir zu Fuß?"
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«Ich bin krank, deshalb ___ ich heute im Bett.»",
              "options": [
                "ich bleibe",
                "bleibe ich",
                "ich bin"
              ],
              "ans": 1,
              "explain": "«deshalb» 1-o'rinda → 2-o'rinda fe'l: bleibe ich!"
            },
            {
              "prompt": "«Ich komme nicht mit, denn ich ___ keine Zeit.»",
              "options": [
                "habe",
                "hat",
                "ich habe"
              ],
              "ans": 0,
              "explain": "«denn» 0-o'rin → denn + ich (1) + habe (2)!"
            },
            {
              "prompt": "«Das ist kein Buch, ___ ein Wörterbuch.»",
              "options": [
                "aber",
                "denn",
                "sondern"
              ],
              "ans": 2,
              "explain": "Inkorni (kein) bekor qilib to'g'ri narsani aytishda: sondern!"
            },
            {
              "prompt": "«ADUSO» guruhiga qaysi bog'lovchi KIRMAYDI?",
              "options": [
                "aber",
                "denn",
                "deshalb"
              ],
              "ans": 2,
              "explain": "deshalb 1-o'rinli bog'lovchi-ravishdir."
            }
          ],
          "puzzle": {
            "uz": "Men charchadim, shuning uchun ertaroq uxlayman",
            "target": "Ich bin müde, deshalb schlafe ich früh.",
            "words": [
              "müde,",
              "bin",
              "deshalb",
              "schlafe",
              "ich",
              "früh.",
              "Ich"
            ],
            "explanation": "«deshalb» (1) darhol «schlafe» (2-o'rin) fe'lini o'zidan keyin tortadi."
          },
          "gapFill": {
            "sentence": "Mein Bruder wohnt nicht in Berlin, ______ in Hamburg.",
            "options": [
              "aber",
              "denn",
              "sondern",
              "deshalb"
            ],
            "correct": 2,
            "explanation": "Birinchi qismda inkor («nicht») bo'lib, ikkinchisi uni to'g'rilasa DOIM «sondern» keladi."
          },
          "dialog": {
            "titleUz": "Kun rejasi haqida suhbat",
            "speakerDe": "Warum fährst du heute mit dem Taxi zur Arbeit?",
            "speakerUz": "Bugun nega ishga taksida ketyapsan?",
            "taskUz": "«... denn ...» (to'g'ri tartib) yoki «... deshalb + fe'l ...» bilan javob yozing.",
            "sampleDe": "Ich habe verschlafen, deshalb fahre ich mit dem Taxi."
          },
          "writingPrompt": {
            "uz": "«U darsni o'qimadi, shuning uchun testni yecha olmadi» gapini «deshalb» bilan yozing.",
            "hint": "Er hat nicht gelernt, deshalb konnte er den Test nicht machen.",
            "sampleDe": "Er hat nicht gelernt, deshalb konnte er den Test nicht lösen."
          }
        },
        "questions": [
          {
            "q": "Qaysi bog'lovchi 0-o'rinda turib so'z tartibini O'ZGARTIRMAYDI?",
            "opts": [
              "deshalb",
              "trotzdem",
              "denn",
              "danach"
            ],
            "ans": 2,
            "hint": "ADUSO (aber, denn, und, sondern, oder) 0-o'rinda."
          },
          {
            "q": "«Er arbeitet viel, trotzdem ___ er oft Pausen.»",
            "opts": [
              "er macht",
              "macht er",
              "machte",
              "machen er"
            ],
            "ans": 1,
            "hint": "trotzdem (1) + macht (2) + er (3)."
          },
          {
            "q": "«nicht ...» bilan keladigan «balki» bog'lovchisi:",
            "opts": [
              "aber",
              "denn",
              "sondern",
              "oder"
            ],
            "ans": 2,
            "hint": "sondern faqat inkor (nicht/kein) dan keyin keladi."
          },
          {
            "q": "«Es ist spät, ___ gehen wir nach Hause.»",
            "opts": [
              "denn",
              "aber",
              "deshalb",
              "und"
            ],
            "ans": 2,
            "hint": "«deshalb» fe'lni 2-o'ringa tortgan (gehen wir)."
          },
          {
            "q": "«Ich lese ein Buch ___ höre Musik.»",
            "opts": [
              "und",
              "deshalb",
              "sondern",
              "denn"
            ],
            "ans": 0,
            "hint": "«und» bilan bir xil ega tushib qolishi mumkin."
          }
        ]
      },
      {
        "id": 21,
        "globalId": "A2_21",
        "level": "A2",
        "title": "Das Satzgefüge. Die Wortfolge im Nebensatz",
        "titleUz": "Ergashgan qo'shma gap: ergash gapda fe'l OXIRIDA!",
        "icon": "🎯",
        "color": "#8b5cf6",
        "xp": 50,
        "saidovRef": {
          "section": "§ 22. Das Satzgefüge (Ergashgan qo'shma gap)",
          "summary": "Ergash gapda (Nebensatz) bog'lovchi 1-o'rinda keladi, tuslangan fe'l esa GAPNING ENG OXIRIGA ketadi! Ajraladigan fe'l oxirida qo'shilib ketadi!",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Das Satzgefüge. Die Wortfolge im Nebensatz",
          "subtitleUz": "Ergashgan qo'shma gap: ergash gapda fe'l OXIRIDA!",
          "tableHeaders": [
            "Gap o'rni",
            "Tuzilishi",
            "Misol",
            "Tarjimasi"
          ],
          "tableRows": [
            [
              "Bosh gap oldinda",
              "Bosh gap, bog'lovchi + Ega + ... + FE'L.",
              "Ich weiß, dass er heute gut lernt.",
              "Bilamanki, u bugun yaxshi o'qiyapti."
            ],
            [
              "Ergash gap oldinda!",
              "Bog'lovchi + ... + FE'L, FE'L + Ega ...!",
              "Wenn ich Zeit habe, komme ich.",
              "Vaqtim bo'lsa, kelaman (2 ta fe'l vergul yonida!)."
            ],
            [
              "Ajraladigan fe'l oxirida",
              "qo'shimcha + o'zak BIRLASHADI!",
              "Ich weiß, dass der Zug um 8 abfährt.",
              "Poyezd 8 da jo'nashini bilaman (fährt ab → abfährt!)."
            ],
            [
              "Perfekt ergash gapda",
              "Partizip II + haben/sein (eng oxirida)",
              "Er sagt, dass er das Buch gelesen hat.",
              "U kitobni o'qiganini aytmoqda."
            ]
          ],
          "ruleSections": [
            {
              "title": "1. «Nebensatz = Verbletzt» (Fe'l eng oxirida!)",
              "color": "#8b5cf6",
              "formula": "dass / weil / wenn / obwohl ... + Ega + ... + tuslangan fe'l.",
              "explanation": "S. Saidov darsligida bosh gap va ergash gap farqi juda aniq berilgan: bosh gapda fe'l 2-o'rinda, ergash gapda (Nebensatz) esa tuslangan fe'l eng oxiriga tashlanadi. Bosh gap bilan ergash gap orasida ALBATTA vergul qo'yiladi!",
              "examples": [
                {
                  "de": "Ich freue mich, weil du mich besuchst.",
                  "uz": "Sen meni ko'rgani kelganing uchun xursandman."
                },
                {
                  "de": "Er fragt, wann der Film beginnt.",
                  "uz": "U film qachon boshlanishini so'rayapti."
                }
              ]
            },
            {
              "title": "2. Ergash gap birinchi kelsa: «Fe'l + Vergul + Fe'l»!",
              "color": "#8b5cf6",
              "formula": "Wenn ..., komme ich. (Butun ergash gap = 1-o'rin!)",
              "explanation": "Agar ergash gap boshida kelsa, butun ergash gap bosh gap uchun 1-bo'lak bo'lib xizmat qiladi. Shuning uchun verguldan darhol keyin bosh gapning FE'Li keladi!",
              "examples": [
                {
                  "de": "Wenn das Wetter gut ist, gehen wir spazieren.",
                  "uz": "Ob-havo yaxshi bo'lsa, sayrga chiqamiz (ist, gehen!)."
                },
                {
                  "de": "Dass er pünktlich ankommt, freut uns.",
                  "uz": "Uning o'z vaqtida kelishi bizni xursand qiladi."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 22. Das Satzgefüge (Ergashgan qo'shma gap)): Ergash gapda (Nebensatz) bog'lovchi 1-o'rinda keladi, tuslangan fe'l esa GAPNING ENG OXIRIGA ketadi! Ajraladigan fe'l oxirida qo'shilib ketadi!",
          "voiceScriptUz": "Das Satzgefüge. Die Wortfolge im Nebensatz (Ergashgan qo'shma gap: ergash gapda fe'l OXIRIDA!). S. Saidov darsligi bo'yicha: Ergash gapda (Nebensatz) bog'lovchi 1-o'rinda keladi, tuslangan fe'l esa GAPNING ENG OXIRIGA ketadi! Ajraladigan fe'l oxirida qo'shilib ketadi!",
          "voiceScriptDe": "Ich freue mich, weil du mich besuchst."
        },
        "vocabulary": [
          {
            "word": "dass",
            "article": "",
            "plural": "bog'lovchi",
            "uz": "-ki / ekanligini",
            "example": "Ich weiß, dass Deutsch logisch ist."
          },
          {
            "word": "wenn",
            "article": "",
            "plural": "bog'lovchi",
            "uz": "agar / -ganda",
            "example": "Wenn ich Zeit habe, lese ich."
          },
          {
            "word": "abfährt",
            "article": "",
            "plural": "abfahren (ergashda)",
            "uz": "jo'nab ketadi (qo'shiladi)",
            "example": "Er sagt, dass der Bus abfährt."
          },
          {
            "word": "ankommt",
            "article": "",
            "plural": "ankommen (ergashda)",
            "uz": "yetib keladi",
            "example": "Wann der Zug ankommt, weiß ich nicht."
          },
          {
            "word": "Nebensatz",
            "article": "der",
            "plural": "die Nebensätze",
            "uz": "ergash gap",
            "example": "Im Nebensatz steht das Verb am Ende."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "Ergash gapda (Nebensatz) tuslangan fe'l qayerda turadi?",
              "options": [
                "1-o'rinda",
                "2-o'rinda",
                "Gap oxirida"
              ],
              "ans": 2,
              "explain": "Nebensatz = fe'l eng oxirida (Verbletzt)!"
            },
            {
              "prompt": "«Ich weiß, dass er heute früh ___.» (aufstehen)",
              "options": [
                "steht auf",
                "aufsteht",
                "aufstehen"
              ],
              "ans": 1,
              "explain": "Ergash gap oxirida ajraladigan fe'l birlashadi: aufsteht!"
            },
            {
              "prompt": "«Wenn es regnet, ___ wir zu Hause.»",
              "options": [
                "wir bleiben",
                "bleiben wir",
                "geblieben"
              ],
              "ans": 1,
              "explain": "Ergash gap 1-o'rinda bo'lgani uchun verguldan keyin FE'L: bleiben wir!"
            },
            {
              "prompt": "Ergash gap va bosh gap orasida nima qo'yiladi?",
              "options": [
                "Nuqta",
                "Vergul (,)",
                "Hech narsa"
              ],
              "ans": 1,
              "explain": "Nemis tilida bosh va ergash gap orasida doim vergul bor."
            }
          ],
          "puzzle": {
            "uz": "Men bilamanki, u bugun ertaroq turadi",
            "target": "Ich weiß, dass er heute früh aufsteht.",
            "words": [
              "dass",
              "weiß,",
              "er",
              "heute",
              "früh",
              "aufsteht.",
              "Ich"
            ],
            "explanation": "«dass» ergash gapida «aufstehen» oxirida qo'shilib «aufsteht» bo'ladi."
          },
          "gapFill": {
            "sentence": "Wenn du viel übst, ______ du bald perfekt Deutsch.",
            "options": [
              "du sprichst",
              "sprichst du",
              "sprechen",
              "du wirst"
            ],
            "correct": 1,
            "explanation": "Ergash gap oldinda turganda, bosh gap darhol tuslangan fe'l («sprichst du») bilan boshlanadi!"
          },
          "dialog": {
            "titleUz": "Rejalar haqida",
            "speakerDe": "Was machst du, wenn du am Sonntag frei hast?",
            "speakerUz": "Yakshanba kuni bo'sh bo'lsang nima qilasan?",
            "taskUz": "«Wenn ich frei habe, ...» deb fe'llarni to'g'ri qo'yib javob bering.",
            "sampleDe": "Wenn ich am Sonntag frei habe, besuche ich meine Freunde."
          },
          "writingPrompt": {
            "uz": "«Men bilamanki, do'stim ertaga Toshkentga boradi» gapini «dass» bilan yozing.",
            "hint": "Ich weiß, dass mein Freund morgen nach Taschkent fährt.",
            "sampleDe": "Ich weiß, dass mein Freund morgen nach Taschkent fährt."
          }
        },
        "questions": [
          {
            "q": "Qaysi ergash gap to'g'ri tuzilgan?",
            "opts": [
              "Ich glaube, dass er kommt heute.",
              "Ich glaube, dass heute er kommt.",
              "Ich glaube, dass er heute kommt.",
              "Ich glaube, dass kommt er heute."
            ],
            "ans": 2,
            "hint": "Ergash gapda fe'l eng oxirida: ... heute kommt."
          },
          {
            "q": "Ajraladigan «einkaufen» fe'li «weil» dan keyin oxirida qanday yoziladi?",
            "opts": [
              "kauft ein",
              "einkauft",
              "kaufen ein",
              "eingekauft"
            ],
            "ans": 1,
            "hint": "Ergash gap oxirida qo'shimcha ajralmaydi: einkauft!"
          },
          {
            "q": "«Wenn du kommst, ___ wir zusammen.»",
            "opts": [
              "wir lernen",
              "lernen wir",
              "lernt wir",
              "wir lernt"
            ],
            "ans": 1,
            "hint": "Fe'l + vergul + fe'l qoidasi: lernen wir!"
          },
          {
            "q": "Perfekt «hat gelesen» ergash gap oxirida qanday turadi?",
            "opts": [
              "hat gelesen",
              "gelesen hat",
              "lesen hat",
              "hat lesen"
            ],
            "ans": 1,
            "hint": "Tuslangan yordamchi fe'l «hat» eng oxirida: gelesen hat."
          },
          {
            "q": "«dass» va «das» farqi nimada?",
            "opts": [
              "Farqi yo'q",
              "dass — bog'lovchi (-ki), das — artikl/olmosh",
              "dass ko'plik",
              "das faqat oxirida"
            ],
            "ans": 1,
            "hint": "dass (ikkita s) = bog'lovchi."
          }
        ]
      },
      {
        "id": 22,
        "globalId": "A2_22",
        "level": "A2",
        "title": "Die Objektsätze",
        "titleUz": "To'ldiruvchi ergash gaplar: dass, ob, was/wo/wann",
        "icon": "💬",
        "color": "#0284c7",
        "xp": 50,
        "saidovRef": {
          "section": "§ 23. Die Objektsätze (To'ldiruvchi ergash gaplar)",
          "summary": "To'ldiruvchi ergash gap «Was? (Nima?)» savoliga javob bo'ladi: aniq faktda «dass», noaniqlik/so'roqda «ob» («-mi?») va so'roq so'zlar «wann/wo/wie» ishlatiladi.",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Die Objektsätze",
          "subtitleUz": "To'ldiruvchi ergash gaplar: dass, ob, was/wo/wann",
          "tableHeaders": [
            "Bog'lovchi",
            "Qachon ishlatiladi?",
            "Misol gap",
            "Tarjimasi"
          ],
          "tableRows": [
            [
              "dass",
              "Aniq xabar / fikr / ishonch",
              "Ich weiß, dass er Deutsch gut kann.",
              "U nemis tilini yaxshi bilishini bilaman."
            ],
            [
              "ob",
              "Bilmaslik / shubha («-mi?»)",
              "Ich weiß nicht, ob er heute kommt.",
              "U bugun keladimi-yo'qmi, bilmayman."
            ],
            [
              "wann / wo / wer / wie",
              "Bilvosita W-so'roqlar",
              "Sag mir, wann der Zug abfährt.",
              "Poyezd qachon jo'nashini ayt."
            ],
            [
              "was",
              "Nima haqida (narsaga)",
              "Ich verstehe nicht, was du meinst.",
              "Nima nazarda tutayotganingni tushunmayapman."
            ]
          ],
          "ruleSections": [
            {
              "title": "1. «dass» (-ki) vs «ob» (-mi?)",
              "color": "#0284c7",
              "formula": "Bilaman/ishonaman → dass | Bilmayman/so'rayman → ob",
              "explanation": "S. Saidov bu ikki bog'lovchini juft qilib mashq qildiradi: agar bosh gapda ishonch/ma'lumot bo'lsa «dass», agar ikkilanish yoki yashirin ha/yo'q savol bo'lsa («keladimi?», «ochiqmi?») «ob» qo'yiladi!",
              "examples": [
                {
                  "de": "Er sagt, dass der Test leicht ist.",
                  "uz": "U test oson ekanligini aytmoqda."
                },
                {
                  "de": "Er fragt, ob der Test leicht ist.",
                  "uz": "U test osonmi deb so'rayapti."
                }
              ]
            },
            {
              "title": "2. W-so'roq so'zlari ham fe'lni oxiriga suradi!",
              "color": "#0284c7",
              "formula": "Wann kommt er? (mustaqil) → Ich weiß nicht, wann er kommt (ergash!).",
              "explanation": "Oddiy so'roq gapda «wann» dan keyin darhol fe'l turardi. Lekin ergash gapga aylanganda fe'l yana gapning oxiriga ketadi!",
              "examples": [
                {
                  "de": "Wo wohnst du? → Sag mir, wo du wohnst.",
                  "uz": "Qayerda yashaysan? → Qayerda yashashingni ayt."
                },
                {
                  "de": "Warum lacht er? → Niemand weiß, warum er lacht.",
                  "uz": "Nega kulyapti? → Hech kim bilmaydi."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 23. Die Objektsätze (To'ldiruvchi ergash gaplar)): To'ldiruvchi ergash gap «Was? (Nima?)» savoliga javob bo'ladi: aniq faktda «dass», noaniqlik/so'roqda «ob» («-mi?») va so'roq so'zlar «wann/wo/wie» ishlatiladi.",
          "voiceScriptUz": "Die Objektsätze (To'ldiruvchi ergash gaplar: dass, ob, was/wo/wann). S. Saidov darsligi bo'yicha: To'ldiruvchi ergash gap «Was? (Nima?)» savoliga javob bo'ladi: aniq faktda «dass», noaniqlik/so'roqda «ob» («-mi?») va so'roq so'zlar «wann/wo/wie» ishlatiladi.",
          "voiceScriptDe": "Er sagt, dass der Test leicht ist."
        },
        "vocabulary": [
          {
            "word": "ob",
            "article": "",
            "plural": "bog'lovchi",
            "uz": "-mi / -mikan",
            "example": "Ich frage ihn, ob er Zeit hat."
          },
          {
            "word": "wissen",
            "article": "",
            "plural": "weiß, wusste, gewusst",
            "uz": "bilmoq",
            "example": "Weißt du, wo mein Buch ist?"
          },
          {
            "word": "glauben",
            "article": "",
            "plural": "glaubt, glaubte",
            "uz": "ishonmoq / o'ylamoq",
            "example": "Ich glaube, dass es klappt."
          },
          {
            "word": "meinen",
            "article": "",
            "plural": "meint, meinte",
            "uz": "nazarda tutmoq",
            "example": "Was meinst du damit?"
          },
          {
            "word": "hoffen",
            "article": "",
            "plural": "hofft, hoffte",
            "uz": "umid qilmoq",
            "example": "Wir hoffen, dass du kommst."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«Ich weiß nicht, ___ das Geschäft heute offen ist.»",
              "options": [
                "dass",
                "ob",
                "weil"
              ],
              "ans": 1,
              "explain": "Shubha/so'roq («ochiqmi?»): ob!"
            },
            {
              "prompt": "«Der Lehrer sagt, ___ wir fleißig sind.»",
              "options": [
                "ob",
                "dass",
                "wann"
              ],
              "ans": 1,
              "explain": "Aniq xabar: dass!"
            },
            {
              "prompt": "«Können Sie mir sagen, wie spät es ___?»",
              "options": [
                "ist",
                "sei",
                "sind"
              ],
              "ans": 0,
              "explain": "Ergash gap oxirida tuslangan fe'l: ist."
            },
            {
              "prompt": "«Wo wohnt Karim?» → «Ich weiß nicht, ___»",
              "options": [
                "wo wohnt Karim.",
                "wo Karim wohnt.",
                "ob Karim wohnt."
              ],
              "ans": 1,
              "explain": "W-so'zli ergash gapda fe'l oxirida: wo Karim wohnt."
            }
          ],
          "puzzle": {
            "uz": "U menga bugun keladimi-yo'qmi, bilmayman",
            "target": "Ich weiß nicht, ob er heute kommt.",
            "words": [
              "nicht,",
              "weiß",
              "ob",
              "er",
              "heute",
              "kommt.",
              "Ich"
            ],
            "explanation": "«keladimi?» noaniq savolida «ob» va gap oxirida «kommt» keladi."
          },
          "gapFill": {
            "sentence": "Sag mir bitte, ______ der Unterricht heute beginnt!",
            "options": [
              "ob",
              "dass",
              "wann",
              "weil"
            ],
            "correct": 2,
            "explanation": "Vaqtni bilish uchun «wann» (qachon) bog'lovchisi va oxirida fe'l «beginnt» turadi."
          },
          "dialog": {
            "titleUz": "Do'stdan xabar olish",
            "speakerDe": "Weißt du, ob unser Freund morgen zur Party kommt?",
            "speakerUz": "Do'stimiz ertaga ziyofatga keladimi, bilasanmi?",
            "taskUz": "«Ich glaube, dass ...» yoki «Ich weiß nicht, ob ...» bilan javob yozing.",
            "sampleDe": "Ich glaube, dass er morgen bestimmt kommt."
          },
          "writingPrompt": {
            "uz": "«U so'rayapti, kutubxona qayerda joylashgan» (wo ... liegt) gapini yozing.",
            "hint": "Er fragt, wo die Bibliothek liegt.",
            "sampleDe": "Er fragt, wo die Bibliothek liegt."
          }
        },
        "questions": [
          {
            "q": "Shubha yoki «-mi?» savolini beruvchi bog'lovchi qaysi?",
            "opts": [
              "dass",
              "ob",
              "weil",
              "denn"
            ],
            "ans": 1,
            "hint": "ob — ha/yo'q javobli ergash gap bog'lovchisi."
          },
          {
            "q": "«Ich hoffe, ___ alles gut geht.»",
            "opts": [
              "ob",
              "dass",
              "wo",
              "wer"
            ],
            "ans": 1,
            "hint": "Umid/ishonchdan keyin «dass» keladi."
          },
          {
            "q": "Bilvosita so'roqda fe'l qayerda turadi?",
            "opts": [
              "2-o'rinda",
              "Bog'lovchidan darhol keyin",
              "Gap oxirida",
              "1-o'rinda"
            ],
            "ans": 2,
            "hint": "Ergash gap qoidasi: fe'l oxirida."
          },
          {
            "q": "«Kannst du mir sagen, ___ du gestern warst?» (qayerda)",
            "opts": [
              "wann",
              "wo",
              "ob",
              "dass"
            ],
            "ans": 1,
            "hint": "O'rin uchun «wo» ishlatiladi."
          },
          {
            "q": "Qaysi gap noto'g'ri?",
            "opts": [
              "Ich weiß, dass er hier wohnt.",
              "Ich frage, ob hast du Zeit.",
              "Ich weiß nicht, was er liest.",
              "Sie sagt, dass sie müde ist."
            ],
            "ans": 1,
            "hint": "«ob» dan keyin «du Zeit hast» (fe'l oxirida!) bo'lishi kerak."
          }
        ]
      },
      {
        "id": 23,
        "globalId": "A2_23",
        "level": "A2",
        "title": "Die Kausalsätze",
        "titleUz": "Sabab ergash gaplari: weil, da va denn farqi",
        "icon": "❓",
        "color": "#ef4444",
        "xp": 50,
        "saidovRef": {
          "section": "§ 24. Die Kausalsätze (Sabab ergash gaplari)",
          "summary": "«Warum?» (Nima uchun?) savoliga «weil» va «da» javob beradi (fe'l oxirida!). «da» ko'pincha gap boshida keladi; «denn» esa fe'l o'rnini o'zgartirmaydi!",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Die Kausalsätze",
          "subtitleUz": "Sabab ergash gaplari: weil, da va denn farqi",
          "tableHeaders": [
            "Bog'lovchi",
            "O'rni",
            "Fe'l joyi",
            "Misol gap"
          ],
          "tableRows": [
            [
              "weil (chunki)",
              "Odatda 2-qismda (javobda)",
              "Ergash gap OXIRIDA",
              "Ich bleibe hier, weil es draußen regnet."
            ],
            [
              "da (sababli / -gani uchun)",
              "Odatda gap BOSHIDA",
              "Ergash gap OXIRIDA",
              "Da ich keine Zeit habe, gehe ich nicht."
            ],
            [
              "denn (chunki)",
              "Faqat 2-qismda",
              "2-O'RINDA (o'zgarmaydi!)",
              "Ich bleibe hier, denn es regnet draußen."
            ],
            [
              "deshalb (shuning uchun)",
              "Natijani aytadi (2-qism)",
              "Darhol 1-dan keyin!",
              "Es regnet, deshalb bleibe ich hier."
            ]
          ],
          "ruleSections": [
            {
              "title": "1. «weil» vs «denn» — bitta ma'no, ikki xil tartib!",
              "color": "#ef4444",
              "formula": "weil ... FE'L (oxiri) ↔ denn + Ega + FE'L (2-o'rin)",
              "explanation": "S. Saidov eng ko'p tekshiradigan qoida: «Warum?» savoliga qisqa javob berilganda faqat «Weil...» ishlatiladi («Denn...» bilan mustaqil javob berilmaydi!).",
              "examples": [
                {
                  "de": "Warum lernst du Deutsch? — Weil es mir Spaß macht!",
                  "uz": "Nega nemischa o'rganyapsan? — Menga yoqqani uchun!"
                },
                {
                  "de": "Ich gehe ins Bett, weil ich müde bin.",
                  "uz": "Yotishga ketyapman, chunki charchaganman."
                }
              ]
            },
            {
              "title": "2. Gap boshida «da» (chunki/sababli)",
              "color": "#ef4444",
              "formula": "Da ..., FE'L + Ega ... (ma'lum sabab birinchi aytiladi)",
              "explanation": "Tinglovchiga sabab oldindan ma'lum yoki asosiy fikrdan oldin qo'yilsa, chiroyli uslubda gap «Da ...» bilan boshlanadi.",
              "examples": [
                {
                  "de": "Da der Bus verspätet war, kamen wir zu spät.",
                  "uz": "Avtobus kechikkani sababli biz kech qoldik."
                },
                {
                  "de": "Da es kalt ist, schließe ich das Fenster.",
                  "uz": "Sovuq bo'lgani uchun derazani yopaman."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 24. Die Kausalsätze (Sabab ergash gaplari)): «Warum?» (Nima uchun?) savoliga «weil» va «da» javob beradi (fe'l oxirida!). «da» ko'pincha gap boshida keladi; «denn» esa fe'l o'rnini o'zgartirmaydi!",
          "voiceScriptUz": "Die Kausalsätze (Sabab ergash gaplari: weil, da va denn farqi). S. Saidov darsligi bo'yicha: «Warum?» (Nima uchun?) savoliga «weil» va «da» javob beradi (fe'l oxirida!). «da» ko'pincha gap boshida keladi; «denn» esa fe'l o'rnini o'zgartirmaydi!",
          "voiceScriptDe": "Warum lernst du Deutsch? — Weil es mir Spaß macht!"
        },
        "vocabulary": [
          {
            "word": "weil",
            "article": "",
            "plural": "ergash bog'lovchi",
            "uz": "chunki (fe'l oxirida)",
            "example": "Sie lacht, weil der Witz gut ist."
          },
          {
            "word": "da",
            "article": "",
            "plural": "sabab bog'lovchisi",
            "uz": "-gani uchun / sababli",
            "example": "Da wir lernen müssen, bleiben wir."
          },
          {
            "word": "Grund",
            "article": "der",
            "plural": "die Gründe",
            "uz": "sabab",
            "example": "Das ist der wichtigste Grund."
          },
          {
            "word": "müde",
            "article": "",
            "plural": "sifat",
            "uz": "charchagan",
            "example": "Ich bin müde, weil ich viel gearbeitet habe."
          },
          {
            "word": "spät",
            "article": "",
            "plural": "später / zu spät",
            "uz": "kech",
            "example": "Wir kommen heute später."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«Warum lernst du?» — «___ es interessant ist.»",
              "options": [
                "Denn",
                "Weil",
                "Deshalb"
              ],
              "ans": 1,
              "explain": "«Warum?» ga to'g'ridan-to'g'ri javobda «Weil» ishlatiladi."
            },
            {
              "prompt": "«Er kommt nicht, weil er krank ___.»",
              "options": [
                "ist",
                "sein",
                "er ist"
              ],
              "ans": 0,
              "explain": "«weil» dan keyin fe'l eng oxirida: krank ist."
            },
            {
              "prompt": "«___ es heute stark schneit, bleiben die Kinder zu Hause.» (gap boshi)",
              "options": [
                "Denn",
                "Da",
                "Aber"
              ],
              "ans": 1,
              "explain": "Gap boshida sabab uchun «Da» eng to'g'ri tanlov."
            },
            {
              "prompt": "«Er kauft nichts, ___ er kein Geld hat.» (fe'l oxirida!)",
              "options": [
                "denn",
                "weil",
                "deshalb"
              ],
              "ans": 1,
              "explain": "«hat» oxirida turgani uchun bu yerda «weil» kerak!"
            }
          ],
          "puzzle": {
            "uz": "Men uyda qolaman, chunki bugun yomg'ir yog'yapti",
            "target": "Ich bleibe zu Hause, weil es heute regnet.",
            "words": [
              "zu",
              "bleibe",
              "Hause,",
              "weil",
              "es",
              "heute",
              "regnet.",
              "Ich"
            ],
            "explanation": "«weil» bog'lovchisidan keyin «regnet» fe'li ergash gap oxiriga boradi."
          },
          "gapFill": {
            "sentence": "______ das Wörterbuch sehr teuer war, hat er es nicht gekauft.",
            "options": [
              "Denn",
              "Da",
              "Sondern",
              "Deshalb"
            ],
            "correct": 1,
            "explanation": "Gap boshida fe'lni oxiriga suradigan sabab bog'lovchisi — «Da»!"
          },
          "dialog": {
            "titleUz": "Nega nemis tili?",
            "speakerDe": "Warum lernst du eigentlich Deutsch?",
            "speakerUz": "Aslida nega nemis tilini o'rganyapsan?",
            "taskUz": "«Weil ...» bilan boshlab, fe'lni gap oxiriga qo'yib javob yozing.",
            "sampleDe": "Weil ich in Deutschland an der Universität studieren möchte."
          },
          "writingPrompt": {
            "uz": "Bitta fikrni ham «weil», ham «denn» bilan yozib ko'rsating (fe'l o'rni farqi bilan).",
            "hint": "Masalan: ... weil ich müde bin / ... denn ich bin müde.",
            "sampleDe": "Ich gehe schlafen, weil ich sehr müde bin."
          }
        },
        "questions": [
          {
            "q": "«Warum?» savoliga yakka holda qaysi so'z bilan javob beriladi?",
            "opts": [
              "Denn ...",
              "Weil ...",
              "Da ...",
              "Ob ..."
            ],
            "ans": 1,
            "hint": "Mustaqil javobda «Weil» ishlatiladi."
          },
          {
            "q": "«Ich trinke Wasser, ___ ich Durst habe.»",
            "opts": [
              "denn",
              "weil",
              "deshalb",
              "aber"
            ],
            "ans": 1,
            "hint": "«habe» oxirida → weil."
          },
          {
            "q": "«Ich trinke Wasser, ___ ich habe Durst.»",
            "opts": [
              "weil",
              "da",
              "denn",
              "ob"
            ],
            "ans": 2,
            "hint": "Fe'l «habe» 2-o'rinda → denn!"
          },
          {
            "q": "«Da er kein Auto hat, ___ er mit dem Zug.»",
            "opts": [
              "er fährt",
              "fährt er",
              "fahren er",
              "fuhr"
            ],
            "ans": 1,
            "hint": "«Da ...» 1-o'rin → verguldan darhol keyin fe'l: fährt er!"
          },
          {
            "q": "«weil» va «da» umumiy xususiyati nima?",
            "opts": [
              "Ikkalasi ham 0-o'rin",
              "Ikkalasi ham ergash gapda fe'lni oxiriga suradi",
              "Ikkisida ham vergul qo'yilmaydi",
              "Faqat o'tgan zamonda"
            ],
            "ans": 1,
            "hint": "Har ikkalasi Kausalsatz (Nebensatz) yasaydi."
          }
        ]
      }
    ]
  },
  "B1": {
    "title": "B1 — O'rta daraja: Passiv, Konjunktiv va Ergash gaplar",
    "desc": "n-Deklination, Plusquamperfekt, zu-Infinitiv, Majhul nisbat (Passiv), Konjunktiv I/II va barcha ergash gap turlari (S. Saidov §25–§48).",
    "icon": "🏆",
    "color": "#6366f1",
    "badge": "3-bosqich • B1",
    "topics": [
      {
        "id": 1,
        "globalId": "B1_1",
        "level": "B1",
        "title": "Das unpersönliche Pronomen es",
        "titleUz": "Shaxssiz olmosh «es»: ob-havo, vaqt va «es gibt»",
        "icon": "🌦️",
        "color": "#0284c7",
        "xp": 60,
        "saidovRef": {
          "section": "§ 25. Das unpersönliche Pronomen es",
          "summary": "«es» shaxssiz olmoshi ob-havo/tabiat (Es regnet), vaqt/holat (Es ist spät), «Es gibt + Akkusativ» (bor/mavjud) hamda soxta ega vazifasida ishlatiladi.",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Das unpersönliche Pronomen es",
          "subtitleUz": "Shaxssiz olmosh «es»: ob-havo, vaqt va «es gibt»",
          "tableHeaders": [
            "Vazifasi",
            "Namuna gap",
            "Muhim qoida",
            "Tarjimasi"
          ],
          "tableRows": [
            [
              "Tabiat / ob-havo",
              "Es regnet / Es schneit / Es donnert.",
              "Faqat 3-shaxs birlik; shaxssiz fe'l!",
              "Yomg'ir/qor yog'yapti / Momaqaldiroq."
            ],
            [
              "Es ist / Es wird (+vaqt/holat)",
              "Es ist kalt. Es ist schon 10 Uhr.",
              "Sifat/ot bilan holat aytiladi",
              "Sovuq. Soat allaqachon 10."
            ],
            [
              "Es gibt + Akkusativ!",
              "Hier gibt es einen guten Park.",
              "DOIM Akkusativ (der→den, ein→einen)!",
              "Bu yerda yaxshi bog' bor."
            ],
            [
              "Soxta ega (Platzhalter)",
              "Es kommt heute ein Gast.",
              "Ega ko'p bo'lsa fe'l egaga moslashadi: Es kommen Gäste!",
              "Bugun mehmon(lar) kelyapti."
            ]
          ],
          "ruleSections": [
            {
              "title": "1. «es gibt + AKKUSATIV» — Doim yodda tuting!",
              "color": "#0284c7",
              "formula": "Es gibt einen Tisch / eine Schule / viele Bücher (Nominativ EMAS!)",
              "explanation": "S. Saidov kitobida eng ko'p uchraydigan xato sifatida ko'rsatiladi: «es gibt» dan keyingi ot gapning egasi EMAS, balki Akkusativ to'ldiruvchisi! Shuning uchun «Es gibt ein Park» emas, «Es gibt einen Park» deyiladi.",
              "examples": [
                {
                  "de": "In unserer Stadt gibt es einen neuen Park.",
                  "uz": "Shahrimizda yangi bog' bor (einen — Akkusativ!)."
                },
                {
                  "de": "Gibt es hier eine Bibliothek?",
                  "uz": "Bu yerda kutubxona bormi?"
                }
              ]
            },
            {
              "title": "2. Soxta ega «es» — so'z boshqa o'ringa ko'chsa TUSHIB QOLADI!",
              "color": "#0284c7",
              "formula": "Es sitzen zwei Kinder dort. ↔ Dort sitzen zwei Kinder. («es» ketdi!)",
              "explanation": "Agar «es» faqat 1-o'rinni band qilib turgan bo'lsa (soxta ega), boshqa bo'lak 1-o'ringa chiqishi bilan «es» yo'qoladi va fe'l haqiqiy ega bilan moslashadi! Lekin «Es regnet» (haqiqiy shaxssiz) da «es» hech qachon tushmaydi: «Heute regnet es».",
              "examples": [
                {
                  "de": "Es tanzen viele Leute. → Im Saal tanzen viele Leute.",
                  "uz": "Ko'p odamlar raqsga tushmoqda."
                },
                {
                  "de": "Heute regnet es stark.",
                  "uz": "Bugun qattiq yomg'ir yog'yapti («es» qoldi!)."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 25. Das unpersönliche Pronomen es): «es» shaxssiz olmoshi ob-havo/tabiat (Es regnet), vaqt/holat (Es ist spät), «Es gibt + Akkusativ» (bor/mavjud) hamda soxta ega vazifasida ishlatiladi.",
          "voiceScriptUz": "Das unpersönliche Pronomen es (Shaxssiz olmosh «es»: ob-havo, vaqt va «es gibt»). S. Saidov darsligi bo'yicha: «es» shaxssiz olmoshi ob-havo/tabiat (Es regnet), vaqt/holat (Es ist spät), «Es gibt + Akkusativ» (bor/mavjud) hamda soxta ega vazifasida ishlatiladi.",
          "voiceScriptDe": "In unserer Stadt gibt es einen neuen Park."
        },
        "vocabulary": [
          {
            "word": "regnen",
            "article": "",
            "plural": "es regnet, regnete",
            "uz": "yomg'ir yog'moq",
            "example": "Es regnet den ganzen Tag."
          },
          {
            "word": "schneien",
            "article": "",
            "plural": "es schneit, schneite",
            "uz": "qor yog'moq",
            "example": "Im Winter schneit es."
          },
          {
            "word": "es gibt",
            "article": "",
            "plural": "es gab, es hat gegeben (+Akk)",
            "uz": "bor / mavjud",
            "example": "Hier gibt es viele Cafés."
          },
          {
            "word": "gefällt",
            "article": "",
            "plural": "es gefällt mir (+Dat)",
            "uz": "menga yoqadi",
            "example": "Es gefällt mir hier sehr."
          },
          {
            "word": "Gast",
            "article": "der",
            "plural": "die Gäste",
            "uz": "mehmon",
            "example": "Es kommen heute viele Gäste."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«In diesem Dorf gibt es ___ schönen Fluss.» (der Fluss)",
              "options": [
                "ein",
                "einer",
                "einen"
              ],
              "ans": 2,
              "explain": "es gibt + Akkusativ → einen schönen Fluss!"
            },
            {
              "prompt": "«Es ___ zwei Studenten im Zimmer.»",
              "options": [
                "steht",
                "stehen",
                "stehst"
              ],
              "ans": 1,
              "explain": "Haqiqiy ega «zwei Studenten» ko'plik → stehen!"
            },
            {
              "prompt": "«Im Park spielen viele Kinder.» gapida «es» nega yo'q?",
              "options": [
                "Xato",
                "Im Park 1-o'ringa chiqqani uchun soxta «es» tushdi",
                "Es bo'lishi shart"
              ],
              "ans": 1,
              "explain": "Platzhalter «es» faqat 1-o'rinda turadi."
            },
            {
              "prompt": "«Bugun ob-havo issiq»:",
              "options": [
                "Heute ist warm.",
                "Heute ist es warm.",
                "Es sind heute warm."
              ],
              "ans": 1,
              "explain": "Ob-havo «es» tushmaydi: Heute ist es warm."
            }
          ],
          "puzzle": {
            "uz": "Bu shaharda ko'plab eski muzeylar bor",
            "target": "In dieser Stadt gibt es viele alte Museen.",
            "words": [
              "Stadt",
              "dieser",
              "gibt",
              "es",
              "viele",
              "alte",
              "Museen.",
              "In"
            ],
            "explanation": "«es gibt + Akkusativ»: darak gapda «In dieser Stadt» (1) + «gibt» (2) + «es» (3)."
          },
          "gapFill": {
            "sentence": "In unserem Garten gibt es ______ großen Baum.",
            "options": [
              "ein",
              "eine",
              "einen",
              "einem"
            ],
            "correct": 2,
            "explanation": "«der Baum» «es gibt» dan keyin Akkusativda «einen großen Baum» bo'ladi."
          },
          "dialog": {
            "titleUz": "Shahar va ob-havo haqida",
            "speakerDe": "Wie ist das Wetter heute bei euch und was gibt es Neues?",
            "speakerUz": "Sizlarda bugun ob-havo qanday va qanday yangiliklar bor?",
            "taskUz": "«Es ist ...» va «Es gibt ... (+Akk)» tuzilmalaridan foydalanib javob bering.",
            "sampleDe": "Heute ist es sonnig und warm. Bei uns gibt es ein neues Projekt."
          },
          "writingPrompt": {
            "uz": "«Bugun qattiq shamol esyapti» va «Xonada katta stol bor» (es gibt einen...) gaplarini yozing.",
            "hint": "Es gibt + Akkusativ (einen großen Tisch) qoidasini qo'llang.",
            "sampleDe": "In meinem Zimmer gibt es einen großen Tisch."
          }
        },
        "questions": [
          {
            "q": "«es gibt» dan keyin ot qaysi kelishikda keladi?",
            "opts": [
              "Nominativ",
              "Dativ",
              "Akkusativ",
              "Genitiv"
            ],
            "ans": 2,
            "hint": "es gibt + Akkusativ."
          },
          {
            "q": "«Dort ___ viele Bücher.» — «es» qo'shilsa qanday bo'ladi?",
            "opts": [
              "Es liegt dort viele Bücher.",
              "Es liegen dort viele Bücher.",
              "Es sind dort gelegen.",
              "Dort gibt es liegen."
            ],
            "ans": 1,
            "hint": "Soxta «es» da fe'l haqiqiy ko'plik egaga (Bücher → liegen) moslashadi."
          },
          {
            "q": "Qaysi gapda «es» ni tashlab yuborish MUMKIN EMAS?",
            "opts": [
              "Es stehen Kinder draußen.",
              "Heute regnet es.",
              "Es kommt ein Bus.",
              "Es spielt Musik."
            ],
            "ans": 1,
            "hint": "Haqiqiy shaxssiz fe'llar (regnen, schneien) da «es» doim qoladi!"
          },
          {
            "q": "«Menga bu kino yoqdi»:",
            "opts": [
              "Es gefallt mir.",
              "Es hat mir gefallen.",
              "Ich gefalle es.",
              "Es gibt mir gefallen."
            ],
            "ans": 1,
            "hint": "gefallen + Dativ: Es hat mir gefallen."
          },
          {
            "q": "«Es ist 8 Uhr» dagi «es» nimani bildiradi?",
            "opts": [
              "Vaqtni",
              "Shaxssiz to'ldiruvchini",
              "Soxta ko'plikni",
              "Akkusativni"
            ],
            "ans": 0,
            "hint": "Aniq vaqt va ob-havoni ifodalaydi."
          }
        ]
      },
      {
        "id": 2,
        "globalId": "B1_2",
        "level": "B1",
        "title": "Die schwache Deklination der Substantive",
        "titleUz": "Otlarning kuchsiz turlanishi (n-Deklination): -n / -en",
        "icon": "🎓",
        "color": "#6366f1",
        "xp": 60,
        "saidovRef": {
          "section": "§ 26. Schwache Deklination (n-Deklination)",
          "summary": "Faqat ERKAK JINSI (der) otlari kuchsiz turlanadi! Nominativ birlikdan tashqari BARCHA kelishiklarda (Gen, Dat, Akk) va ko'plikda oxiriga «-n / -en» oladi.",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Die schwache Deklination der Substantive",
          "subtitleUz": "Otlarning kuchsiz turlanishi (n-Deklination): -n / -en",
          "tableHeaders": [
            "Kelishik",
            "der Student (-en)",
            "der Junge (-n)",
            "der Mensch (-en)",
            "Misol"
          ],
          "tableRows": [
            [
              "Nominativ (birlik)",
              "der Student",
              "der Junge",
              "der Mensch",
              "Der Student lernt fleißig."
            ],
            [
              "Genitiv (birlik)",
              "des Studenten",
              "des Jungen",
              "des Menschen",
              "Die Frage des Studenten"
            ],
            [
              "Dativ (birlik)",
              "dem Studenten",
              "dem Jungen",
              "dem Menschen",
              "Ich helfe dem Studenten."
            ],
            [
              "Akkusativ (birlik!)",
              "den Studenten",
              "den Jungen",
              "den Menschen",
              "Wir fragen den Studenten!"
            ],
            [
              "Ko'plik (hammasi)",
              "die Studenten",
              "die Jungen",
              "die Menschen",
              "Mit den Studenten"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Qaysi otlar «n-Deklination» ga kiradi? (Faqat erkak jinsi!)",
              "color": "#6366f1",
              "formula": "-e tugashli jonli + -ant, -ent, -ist, -oge, -at + der Mensch, der Herr, der Nachbar!",
              "explanation": "S. Saidov bu guruhni juda aniq ajratib beradi:\n1) «-e» bilan tugagan erkak otlar: der Junge, der Kollege, der Löwe, der Neffe.\n2) Xalqaro kasb/shaxs otlari (-ent, -ant, -ist, -oge, -at): der Student, der Präsident, der Polizist, der Biologe, der Soldat.\n3) Bir bo'g'inli muhim otlar: der Mensch, der Herr (des Herrn / die Herren), der Bär, der Held.",
              "examples": [
                {
                  "de": "Ich kenne diesen netten Kollegen.",
                  "uz": "Men bu yaxshi hamkasbimni taniyman (-n Akkusativda!)."
                },
                {
                  "de": "Er spricht mit dem Polizisten.",
                  "uz": "U politsiyachi bilan gaplashmoqda (-en Dativda!)."
                }
              ]
            },
            {
              "title": "2. Diqqat: Genitivda «-s» YO'Q, faqat «-n / -en»!",
              "color": "#6366f1",
              "formula": "des Studentens EMAS → des Studenten!",
              "explanation": "Ko'pchilik xato qilib «des Studentens» deb «-s» qo'shib yuboradi. Kuchsiz turlanishda Genitivda faqat «-n» yoki «-en» qo'yiladi!",
              "examples": [
                {
                  "de": "Die Tasche des Jungen ist blau.",
                  "uz": "Bolakayning sumkasi ko'k (des Jungen!)."
                },
                {
                  "de": "Guten Tag, Herr Karimov! / Ich begrüße Herrn Karimov.",
                  "uz": "Salom, janob! / Janob Karimov bilan salomlashaman."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 26. Schwache Deklination (n-Deklination)): Faqat ERKAK JINSI (der) otlari kuchsiz turlanadi! Nominativ birlikdan tashqari BARCHA kelishiklarda (Gen, Dat, Akk) va ko'plikda oxiriga «-n / -en» oladi.",
          "voiceScriptUz": "Die schwache Deklination der Substantive (Otlarning kuchsiz turlanishi (n-Deklination): -n / -en). S. Saidov darsligi bo'yicha: Faqat ERKAK JINSI (der) otlari kuchsiz turlanadi! Nominativ birlikdan tashqari BARCHA kelishiklarda (Gen, Dat, Akk) va ko'plikda oxiriga «-n / -en» oladi.",
          "voiceScriptDe": "Ich kenne diesen netten Kollegen."
        },
        "vocabulary": [
          {
            "word": "Student",
            "article": "der",
            "plural": "die Studenten",
            "uz": "talaba (n-Dekl.)",
            "example": "Ich frage den Studenten."
          },
          {
            "word": "Kollege",
            "article": "der",
            "plural": "die Kollegen",
            "uz": "hamkasb (n-Dekl.)",
            "example": "Er hilft dem Kollegen."
          },
          {
            "word": "Junge",
            "article": "der",
            "plural": "die Jungen",
            "uz": "o'g'il bola (n-Dekl.)",
            "example": "Das Spielzeug des Jungen."
          },
          {
            "word": "Mensch",
            "article": "der",
            "plural": "die Menschen",
            "uz": "inson (n-Dekl.)",
            "example": "Man muss jedem Menschen helfen."
          },
          {
            "word": "Herr",
            "article": "der",
            "plural": "die Herren (birlikda: Herrn!)",
            "uz": "janob",
            "example": "Ich spreche mit Herrn Alimov."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«Wir besuchen heute unseren ___ (der Kollege).»",
              "options": [
                "Kollege",
                "Kolleges",
                "Kollegen"
              ],
              "ans": 2,
              "explain": "Akkusativ birlikda -e → -n: unseren Kollegen!"
            },
            {
              "prompt": "«Die Antwort des ___ war richtig.» (der Student)",
              "options": [
                "Students",
                "Studenten",
                "Studentens"
              ],
              "ans": 1,
              "explain": "n-Deklination Genitiv: des Studenten (-s yo'q!)."
            },
            {
              "prompt": "«Ich danke ___ (der Polizist) für die Hilfe.»",
              "options": [
                "dem Polizist",
                "den Polizisten",
                "dem Polizisten"
              ],
              "ans": 2,
              "explain": "Dativda «dem» VA otga «-en»: dem Polizisten!"
            },
            {
              "prompt": "«der Herr» Dativ/Akkusativ birlikda qanday yoziladi?",
              "options": [
                "dem Herre",
                "dem Herrn",
                "dem Herren (birlik)"
              ],
              "ans": 1,
              "explain": "S. Saidov eslatmasi: birlikda Herrn, ko'plikda Herren!"
            }
          ],
          "puzzle": {
            "uz": "O'qituvchi yangi talabadan so'ramoqda",
            "target": "Der Lehrer fragt den neuen Studenten.",
            "words": [
              "fragt",
              "Lehrer",
              "den",
              "neuen",
              "Studenten.",
              "Der"
            ],
            "explanation": "«der Student» Akkusativ birlikda «den Studenten» shakliga kiradi."
          },
          "gapFill": {
            "sentence": "Alle kennen diesen berühmten ______ aus Berlin.",
            "options": [
              "Fotograf",
              "Fotografs",
              "Fotografen",
              "Fotografe"
            ],
            "correct": 2,
            "explanation": "«der Fotograf» kuchsiz turlanishga kirgani uchun Akkusativda «Fotografen» bo'ladi."
          },
          "dialog": {
            "titleUz": "Universitet va hamkasblar haqida",
            "speakerDe": "Mit welchem Kollegen oder Studenten arbeitest du gern?",
            "speakerUz": "Qaysi hamkasbing yoki talaba bilan ishlashni yoqtirasan?",
            "taskUz": "«mit dem Kollegen» yoki «mit einem Studenten» (-n/-en qo'shimchasi bilan!) javob yozing.",
            "sampleDe": "Ich arbeite am liebsten mit meinem Kollegen Karim zusammen."
          },
          "writingPrompt": {
            "uz": "«Men qo'shnimizga (der Nachbar → dem Nachbarn) yordam berdim» gapini yozing.",
            "hint": "der Nachbar birlikda Dat/Akk da -n oladi: dem Nachbarn.",
            "sampleDe": "Ich habe gestern dem Nachbarn geholfen."
          }
        },
        "questions": [
          {
            "q": "Kuchsiz turlanish (n-Deklination) qaysi jinsga xos?",
            "opts": [
              "Ayol (die)",
              "O'rta (das)",
              "Faqat erkak jinsi (der)",
              "Hammasi"
            ],
            "ans": 2,
            "hint": "Faqat ma'lum erkak jinsli otlar kiradi."
          },
          {
            "q": "«der Junge» ning Genitiv birlik shakli:",
            "opts": [
              "des Junges",
              "des Jungen",
              "des Jungens",
              "dem Jungen"
            ],
            "ans": 1,
            "hint": "des Jungen (-n bilan)."
          },
          {
            "q": "Qaysi ot n-Deklination ga KIRADI?",
            "opts": [
              "der Lehrer",
              "der Bruder",
              "der Präsident",
              "der Tisch"
            ],
            "ans": 2,
            "hint": "-ent tugashli shaxs oti: der Präsident → den Präsidenten."
          },
          {
            "q": "«Ich sehe einen Löwen» — nega «Löwen»da -n bor?",
            "opts": [
              "Ko'plik",
              "Akkusativ birlikda kuchsiz turlanish",
              "Dativ",
              "Xato"
            ],
            "ans": 1,
            "hint": "der Löwe (-e bilan tugagan erkak ot) → Akkusativda einen Löwen."
          },
          {
            "q": "«der Herr» ko'plikda va birlikda qanday farqlanadi?",
            "opts": [
              "Birlikda: Herrn, ko'plikda: Herren",
              "Farqi yo'q",
              "Birlikda: Herrs",
              "Faqat die Herrn"
            ],
            "ans": 0,
            "hint": "des/dem/den Herrn (birlik) ↔ die Herren (ko'plik)."
          }
        ]
      },
      {
        "id": 3,
        "globalId": "B1_3",
        "level": "B1",
        "title": "Die besondere Deklination der Substantive",
        "titleUz": "Aralash (maxsus) turlanish: der Name, das Herz, der Gedanke",
        "icon": "💎",
        "color": "#0284c7",
        "xp": 60,
        "saidovRef": {
          "section": "§ 27. Besonderheiten der Deklination (Gemischte Gruppe)",
          "summary": "8–10 ta muhim ot aralash turlanadi: Nom.da -n yo'q, Dativ va Akkusativda «-n/-en», GENITIVDA esa «-ns / -ens» oladi (des Namens, des Herzens)!",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Die besondere Deklination der Substantive",
          "subtitleUz": "Aralash (maxsus) turlanish: der Name, das Herz, der Gedanke",
          "tableHeaders": [
            "Kelishik",
            "der Name (ism)",
            "der Gedanke (fikr)",
            "das Herz (yurak — O'RTA!)",
            "der Frieden (tinchlik)"
          ],
          "tableRows": [
            [
              "Nominativ",
              "der Name",
              "der Gedanke",
              "das Herz",
              "der Frieden"
            ],
            [
              "Genitiv (!)",
              "des Namens",
              "des Gedankens",
              "des Herzens",
              "des Friedens"
            ],
            [
              "Dativ",
              "dem Namen",
              "dem Gedanken",
              "dem Herzen",
              "dem Frieden"
            ],
            [
              "Akkusativ",
              "den Namen",
              "den Gedanken",
              "das Herz (!)",
              "den Frieden"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Kuchsiz + Kuchlining qo'shilishi: Genitivda «-ns / -ens»!",
              "color": "#0284c7",
              "formula": "Name → des Namens | Wille → des Willens | Buchstabe → des Buchstabens",
              "explanation": "S. Saidov bu guruhni «maxsus / aralash turlanish» deb beradi: ularda n-Deklination kabi Dativ/Akkusativda «-n» bor, lekin kuchli turlanishdan meros bo'lib Genitivda «-s» ham qo'shiladi → «-ns»!",
              "examples": [
                {
                  "de": "Wie lautet die Schreibweise des Namens?",
                  "uz": "Ismning yozilishi qanday? (des Namens)"
                },
                {
                  "de": "Ich habe seinen Namen vergessen.",
                  "uz": "Men uning ismini unutdim (Akk → den Namen)."
                }
              ]
            },
            {
              "title": "2. Yagona o'rta jinsli istisno: «das Herz»!",
              "color": "#0284c7",
              "formula": "das Herz – des Herzens – dem Herzen – das Herz",
              "explanation": "«das Herz» (yurak) — n-turlanish elementini saqlab qolgan yagona o'rta jinsli ot! Akkusativda «das Herz» (o'zgarmaydi), Dativda «dem Herzen», Genitivda esa «des Herzens»!",
              "examples": [
                {
                  "de": "Aus tiefstem Herzen danke ich dir!",
                  "uz": "Chuqur qalbimdan senga rahmat aytaman (Dativ → Herzen!)."
                },
                {
                  "de": "Die Gesundheit des Herzens ist wichtig.",
                  "uz": "Yurak salomatligi muhim."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 27. Besonderheiten der Deklination (Gemischte Gruppe)): 8–10 ta muhim ot aralash turlanadi: Nom.da -n yo'q, Dativ va Akkusativda «-n/-en», GENITIVDA esa «-ns / -ens» oladi (des Namens, des Herzens)!",
          "voiceScriptUz": "Die besondere Deklination der Substantive (Aralash (maxsus) turlanish: der Name, das Herz, der Gedanke). S. Saidov darsligi bo'yicha: 8–10 ta muhim ot aralash turlanadi: Nom.da -n yo'q, Dativ va Akkusativda «-n/-en», GENITIVDA esa «-ns / -ens» oladi (des Namens, des Herzens)!",
          "voiceScriptDe": "Wie lautet die Schreibweise des Namens?"
        },
        "vocabulary": [
          {
            "word": "Name",
            "article": "der",
            "plural": "die Namen (Gen: des Namens)",
            "uz": "ism / nom",
            "example": "Schreiben Sie Ihren Namen auf!"
          },
          {
            "word": "Buchstabe",
            "article": "der",
            "plural": "die Buchstaben (Gen: des Buchstabens)",
            "uz": "harf",
            "example": "Dieser Buchstabe fehlt."
          },
          {
            "word": "Gedanke",
            "article": "der",
            "plural": "die Gedanken (Gen: des Gedankens)",
            "uz": "fikr / o'y",
            "example": "Ein guter Gedanke!"
          },
          {
            "word": "Herz",
            "article": "das",
            "plural": "die Herzen (Gen: des Herzens)",
            "uz": "yurak / qalb",
            "example": "Von ganzem Herzen!"
          },
          {
            "word": "Glaube",
            "article": "der",
            "plural": "— (Gen: des Glaubens)",
            "uz": "ishonch / e'tiqod",
            "example": "Die Kraft des Glaubens."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«Ich habe seinen ___ vergessen.» (der Name, Akkusativ)",
              "options": [
                "Name",
                "Names",
                "Namen"
              ],
              "ans": 2,
              "explain": "Akkusativda «-n»: seinen Namen!"
            },
            {
              "prompt": "«Die Bedeutung dieses ___ kenne ich nicht.» (der Gedanke, Genitiv)",
              "options": [
                "Gedanken",
                "Gedankes",
                "Gedankens"
              ],
              "ans": 2,
              "explain": "Genitiv aralash guruh: des Gedankens!"
            },
            {
              "prompt": "«Ich danke dir von ganzem ___.» (das Herz, Dativ!)",
              "options": [
                "Herz",
                "Herzens",
                "Herzen"
              ],
              "ans": 2,
              "explain": "Dativ: von ganzem Herzen!"
            },
            {
              "prompt": "«das Herz» ning Akkusativ shakli:",
              "options": [
                "den Herzen",
                "das Herz",
                "das Herzen"
              ],
              "ans": 1,
              "explain": "O'rta jins Nominativ/Akkusativ bir xil: das Herz."
            }
          ],
          "puzzle": {
            "uz": "Bu harfning talaffuzi juda oson",
            "target": "Die Aussprache des Buchstabens ist sehr leicht.",
            "words": [
              "des",
              "Aussprache",
              "Buchstabens",
              "ist",
              "sehr",
              "leicht.",
              "Die"
            ],
            "explanation": "«der Buchstabe» Genitivda «des Buchstabens» bo'ladi."
          },
          "gapFill": {
            "sentence": "Wir wünschen Ihnen alles Gute von ganzem ______!",
            "options": [
              "Herz",
              "Herzes",
              "Herzens",
              "Herzen"
            ],
            "correct": 3,
            "explanation": "«von» + Dativ: «das Herz» Dativda «Herzen» shaklini oladi."
          },
          "dialog": {
            "titleUz": "Tanishuv va tilaklar",
            "speakerDe": "Wie schreibt man deinen Namen genau?",
            "speakerUz": "Isming aniq qanday harflar bilan yoziladi?",
            "taskUz": "«Meinen Namen ...» (Akkusativ!) yoki «Der letzte Buchstabe meines Namens ...» bilan javob yozing.",
            "sampleDe": "Man schreibt meinen Namen mit sieben Buchstaben."
          },
          "writingPrompt": {
            "uz": "«Bu fikr (der Gedanke) menga yoqdi va men do'stimning ismini (des Namens) yozdim» gapini tuzing.",
            "hint": "Genitivda «-ns» qo'shimchasini qo'llang.",
            "sampleDe": "Ich merke mir jeden Buchstaben seines Namens."
          }
        },
        "questions": [
          {
            "q": "«der Name» Genitivda qanday yoziladi?",
            "opts": [
              "des Name",
              "des Names",
              "des Namens",
              "der Namen"
            ],
            "ans": 2,
            "hint": "Maxsus guruh Genitivi: des Namens."
          },
          {
            "q": "«das Herz» guruhiga nega alohida qaraladi?",
            "opts": [
              "Chunki ayol jinsi",
              "Chunki aralash turlanadigan yagona o'rta jins oti",
              "Ko'pligi yo'q",
              "Doim artiklsiz"
            ],
            "ans": 1,
            "hint": "das Herz – des Herzens – dem Herzen – das Herz."
          },
          {
            "q": "«aus tiefstem ___» (Dativ):",
            "opts": [
              "Herz",
              "Herzens",
              "Herzen",
              "Herzes"
            ],
            "ans": 2,
            "hint": "Dativ: dem Herzen."
          },
          {
            "q": "Qaysi so'z shu maxsus guruhga kirmaydi?",
            "opts": [
              "der Name",
              "der Wille",
              "der Frieden",
              "der Tisch"
            ],
            "ans": 3,
            "hint": "der Tisch oddiy kuchli turlanish (des Tisches)."
          },
          {
            "q": "«Ich kenne jeden ___ dieses Wortes.» (der Buchstabe, Akk.)",
            "opts": [
              "Buchstabe",
              "Buchstabens",
              "Buchstaben",
              "Buchstabes"
            ],
            "ans": 2,
            "hint": "Akkusativ birlikda -n: jeden Buchstaben."
          }
        ]
      },
      {
        "id": 4,
        "globalId": "B1_4",
        "level": "B1",
        "title": "Das Plusquamperfekt",
        "titleUz": "Uzoq o'tgan zamon (oldinroq bo'lgan ish): hatte / war + Partizip II",
        "icon": "⏪",
        "color": "#0ea5e9",
        "xp": 60,
        "saidovRef": {
          "section": "§ 28. Das Plusquamperfekt",
          "summary": "Plusquamperfekt — o'tgan zamondagi BOSHQA voqeadan OLDIN sodir bo'lib tugagan harakatni bildiradi! «had done» ga o'xshaydi: «hatte / war» + Partizip II.",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Das Plusquamperfekt",
          "subtitleUz": "Uzoq o'tgan zamon (oldinroq bo'lgan ish): hatte / war + Partizip II",
          "tableHeaders": [
            "Zamon / Shaxs",
            "haben (hatte)",
            "sein (war)",
            "Ma'nosi va juftligi"
          ],
          "tableRows": [
            [
              "ich",
              "hatte gelernt",
              "war gegangen",
              "O'qib bo'lgan edim / Ketib bo'lgan edim"
            ],
            [
              "du",
              "hattest gelernt",
              "warst gegangen",
              "Oldinroq bajargan eding"
            ],
            [
              "er / sie / es",
              "hatte gelernt",
              "war gegangen",
              "Präteritumdan OLDINGI ish!"
            ],
            [
              "wir / sie / Sie",
              "hatten gelernt",
              "waren gegangen",
              "«Nachdem» bilan ko'p keladi"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Qachon ishlatiladi? (Oldinlik qoidasi!)",
              "color": "#0ea5e9",
              "formula": "1-voqea (oldin): Plusquamperfekt ↔ 2-voqea (keyin): Präteritum!",
              "explanation": "S. Saidov darsligida ikki voqea ketma-ketligi bilan tushuntiriladi: avval uchrashuv tugadi (Plusquamperfekt: «war zu Ende gegangen»), keyin biz uyga qaytdik (Präteritum: «fuhren wir nach Hause»).",
              "examples": [
                {
                  "de": "Als ich ankam, war der Zug schon abgefahren.",
                  "uz": "Men yetib kelganimda, poyezd allaqachon ketib bo'lgan edi."
                },
                {
                  "de": "Nachdem ich gefrühstückt hatte, ging ich zur Uni.",
                  "uz": "Nonushta qilib bo'lganimdan keyin universitetga bordim."
                }
              ]
            },
            {
              "title": "2. «haben / sein» tanlovi Perfektdagi bilan bir xil!",
              "color": "#0ea5e9",
              "formula": "hatte + Partizip II ↔ war + Partizip II",
              "explanation": "Perfektda «haben» oladigan fe'llar Plusquamperfektda «hatte» (masalan: hatte gemacht), «sein» oladigan harakat fe'llari esa «war» oladi (war gefahren, war geblieben)!",
              "examples": [
                {
                  "de": "Er hatte die Aufgabe schon gelöst.",
                  "uz": "U masalani allaqachon yechib bo'lgan edi."
                },
                {
                  "de": "Sie waren im Sommer in die Berge gefahren.",
                  "uz": "Ular yozda tog'larga borib kelishgan edi."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 28. Das Plusquamperfekt): Plusquamperfekt — o'tgan zamondagi BOSHQA voqeadan OLDIN sodir bo'lib tugagan harakatni bildiradi! «had done» ga o'xshaydi: «hatte / war» + Partizip II.",
          "voiceScriptUz": "Das Plusquamperfekt (Uzoq o'tgan zamon (oldinroq bo'lgan ish): hatte / war + Partizip II). S. Saidov darsligi bo'yicha: Plusquamperfekt — o'tgan zamondagi BOSHQA voqeadan OLDIN sodir bo'lib tugagan harakatni bildiradi! «had done» ga o'xshaydi: «hatte / war» + Partizip II.",
          "voiceScriptDe": "Als ich ankam, war der Zug schon abgefahren."
        },
        "vocabulary": [
          {
            "word": "nachdem",
            "article": "",
            "plural": "ergash bog'lovchi",
            "uz": "-gandan keyin (+Plusq.)",
            "example": "Nachdem wir gegessen hatten, gingen wir."
          },
          {
            "word": "bereits / schon",
            "article": "",
            "plural": "ravish",
            "uz": "allaqachon",
            "example": "Er war schon eingeschlafen."
          },
          {
            "word": "hatte ... gelesen",
            "article": "",
            "plural": "Plusquamperfekt",
            "uz": "o'qib bo'lgan edi",
            "example": "Ich hatte das Buch gelesen."
          },
          {
            "word": "war ... geblieben",
            "article": "",
            "plural": "Plusquamperfekt (sein!)",
            "uz": "qolgan edi",
            "example": "Sie war allein geblieben."
          },
          {
            "word": "abfahren",
            "article": "",
            "plural": "war abgefahren",
            "uz": "jo'nab ketgan edi",
            "example": "Der Bus war abgefahren."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«Nachdem ich die Hausaufgabe ___, sah ich fern.» (machen)",
              "options": [
                "gemacht habe",
                "gemacht hatte",
                "machte"
              ],
              "ans": 1,
              "explain": "«sah» Präteritum bo'lgani uchun oldingi harakat Plusquamperfekt: gemacht hatte!"
            },
            {
              "prompt": "«Als wir kamen, ___ der Film schon begonnen.» (haben!)",
              "options": [
                "war",
                "hat",
                "hatte"
              ],
              "ans": 2,
              "explain": "beginnen haben bilan keladi → hatte begonnen!"
            },
            {
              "prompt": "«Der Gast ___ nach Berlin abgereist.» (abreisen → sein)",
              "options": [
                "hatte",
                "war",
                "ist"
              ],
              "ans": 1,
              "explain": "Harakat fe'li Plusquamperfektda: war abgereist."
            },
            {
              "prompt": "«war geblieben» qaysi zamon?",
              "options": [
                "Perfekt",
                "Präteritum",
                "Plusquamperfekt"
              ],
              "ans": 2,
              "explain": "war + Partizip II = Plusquamperfekt."
            }
          ],
          "puzzle": {
            "uz": "Men uyga kelganimda u allaqachon uxlab qolgan edi",
            "target": "Als ich nach Hause kam, war er schon eingeschlafen.",
            "words": [
              "nach",
              "ich",
              "Hause",
              "kam,",
              "war",
              "er",
              "schon",
              "eingeschlafen.",
              "Als"
            ],
            "explanation": "«einschlafen» holat o'zgarishi → Plusquamperfektda «war eingeschlafen»."
          },
          "gapFill": {
            "sentence": "Nachdem er den Brief ______, brachte er ihn zur Post.",
            "options": [
              "geschrieben hat",
              "schrieb",
              "geschrieben hatte",
              "schreibt"
            ],
            "correct": 2,
            "explanation": "«brachte» Präteritumidan oldin bo'lgan ish → ergash gap oxirida «geschrieben hatte»."
          },
          "dialog": {
            "titleUz": "Kechikish tarixi",
            "speakerDe": "Was war schon passiert, als du gestern am Bahnhof ankamst?",
            "speakerUz": "Kecha vokzalga kelganingda nima bo'lib bo'lgan edi?",
            "taskUz": "«Der Zug war schon ...» yoki «Meine Freunde hatten schon ...» (Plusquamperfekt) yozing.",
            "sampleDe": "Als ich ankam, war der Zug leider schon abgefahren."
          },
          "writingPrompt": {
            "uz": "«Nachdem» bilan Plusquamperfekt + Präteritum juft gap tuzing.",
            "hint": "Nachdem ich Deutsch gelernt hatte, machte ich eine Pause.",
            "sampleDe": "Nachdem ich den Text gelesen hatte, beantwortete ich die Fragen."
          }
        },
        "questions": [
          {
            "q": "Plusquamperfekt formulasi qaysi?",
            "opts": [
              "haben/sein (hozirgi) + P.II",
              "hatte/war + Partizip II",
              "werden + Partizip II",
              "hatte + Infinitiv"
            ],
            "ans": 1,
            "hint": "hatte / war (Präteritum shakllari) + Partizip II."
          },
          {
            "q": "«Nachdem er gegessen ___, trank er Tee.»",
            "opts": [
              "hat",
              "hatte",
              "war",
              "ist"
            ],
            "ans": 1,
            "hint": "Asosiy gap Präteritum («trank») → «hatte»!"
          },
          {
            "q": "Qaysi fe'l Plusquamperfektda «war» oladi?",
            "opts": [
              "arbeiten",
              "vergessen",
              "einschlafen",
              "lesen"
            ],
            "ans": 2,
            "hint": "einschlafen (uxlab qolmoq) holat o'zgarishi → war eingeschlafen."
          },
          {
            "q": "Plusquamperfekt qachon qo'llanadi?",
            "opts": [
              "Kelajak reja uchun",
              "O'tmishdagi boshqa voqeadan OLDIN tugagan ish uchun",
              "Doimiy odat uchun",
              "Buyruq uchun"
            ],
            "ans": 1,
            "hint": "O'tmishdan oldingi o'tmish (Vorvergangenheit)."
          },
          {
            "q": "«Als ich ins Zimmer trat, ___ alle schon weg.»",
            "opts": [
              "waren ... gegangen",
              "sind ... gegangen",
              "hatten ... gegangen",
              "werden ... gehen"
            ],
            "ans": 0,
            "hint": "gehen harakat fe'li → waren ... gegangen."
          }
        ]
      },
      {
        "id": 5,
        "globalId": "B1_5",
        "level": "B1",
        "title": "Der Gebrauch des Infinitivs im Satz",
        "titleUz": "Gapda Infinitivning ishlatilishi: «zu» bilan va «zu» siz!",
        "icon": "⛓️",
        "color": "#8b5cf6",
        "xp": 60,
        "saidovRef": {
          "section": "§ 29. Der Gebrauch des Infinitivs (mit zu / ohne zu)",
          "summary": "Modal fe'llar, werden, harakat (gehen, kommen), sezgi (sehen, hören) hamda lassen/lernen/helfen dan keyin «zu» YO'Q! Boshqa fe'l va sifatlarda «zu + Infinitiv» qo'yiladi.",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Der Gebrauch des Infinitivs im Satz",
          "subtitleUz": "Gapda Infinitivning ishlatilishi: «zu» bilan va «zu» siz!",
          "tableHeaders": [
            "Turi",
            "Qaysi fe'llardan keyin?",
            "Misol gap",
            "Ajraladigan fe'lda!"
          ],
          "tableRows": [
            [
              "«zu» SIZ Infinitiv",
              "können, müssen, wollen, dürfen, sollen, mögen, werden",
              "Ich kann gut schwimmen.",
              "Ich muss früh aufstehen."
            ],
            [
              "«zu» SIZ (maxsus)",
              "sehen, hören, gehen, kommen, fahren, bleiben, lassen, lernen, helfen",
              "Wir gehen heute spazieren. Ich lerne Auto fahren.",
              "Ich lasse ihn arbeiten."
            ],
            [
              "«zu» BILAN Infinitiv",
              "beginnen, versuchen, hoffen, vergessen, bitten, raten, empfehlen",
              "Es beginnt zu regnen. Ich hoffe, dich zu sehen.",
              "Ich bitte dich, das Fenster aufzumachen! («auf»+zu+machen!)"
            ],
            [
              "Sifat + «es ist ...»",
              "Es ist wichtig / leicht / schwer / gesund ...",
              "Es ist wichtig, viel Deutsch zu üben.",
              "Es ist Zeit anzufangen."
            ]
          ],
          "ruleSections": [
            {
              "title": "1. «zu» QO'YILMAYDIGAN 4 ta oltin guruh!",
              "color": "#8b5cf6",
              "formula": "Modal + werden + Harakat (gehen/kommen/bleiben) + Sezgi/lassen (sehen/hören/lernen/helfen)",
              "explanation": "S. Saidov eng muhim qoidani ajratib ko'rsatadi: modal fe'llardan tashqari «gehen, kommen, fahren, bleiben» va «sehen, hören, lassen, lernen» dan keyin ham ikkinchi fe'l «zu» siz keladi: «Ich sehe ihn kommen»!",
              "examples": [
                {
                  "de": "Er hilft mir das Buch tragen (yoki zu tragen).",
                  "uz": "U menga kitob ko'tarishga yordam bermoqda."
                },
                {
                  "de": "Wir bleiben im Park sitzen.",
                  "uz": "Biz bog'da o'tirib qoldik («zu» yo'q!)."
                }
              ]
            },
            {
              "title": "2. Ajraladigan fe'llarda «zu» QAYERGA tushadi?",
              "color": "#8b5cf6",
              "formula": "Qo'shimcha + ZU + o'zak (BIR SO'Z!): aufzumachen, einzukaufen, anzufangen",
              "explanation": "Ajraladigan fe'llarda «zu» zarrachasi qo'shimcha bilan asosiy fe'l O'RTASIGA kiradi va hammasi qo'shilib yoziladi! Ajralmaydigan fe'llarda (verstehen) esa oldidan alohida yoziladi: «zu verstehen».",
              "examples": [
                {
                  "de": "Vergiss nicht, die Tür zuzumachen!",
                  "uz": "Eshikni yopishni unutma (zu+zu+machen)!"
                },
                {
                  "de": "Er versucht, den Text zu verstehen.",
                  "uz": "U matnni tushunishga harakat qilyapti."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 29. Der Gebrauch des Infinitivs (mit zu / ohne zu)): Modal fe'llar, werden, harakat (gehen, kommen), sezgi (sehen, hören) hamda lassen/lernen/helfen dan keyin «zu» YO'Q! Boshqa fe'l va sifatlarda «zu + Infinitiv» qo'yiladi.",
          "voiceScriptUz": "Der Gebrauch des Infinitivs im Satz (Gapda Infinitivning ishlatilishi: «zu» bilan va «zu» siz!). S. Saidov darsligi bo'yicha: Modal fe'llar, werden, harakat (gehen, kommen), sezgi (sehen, hören) hamda lassen/lernen/helfen dan keyin «zu» YO'Q! Boshqa fe'l va sifatlarda «zu + Infinitiv» qo'yiladi.",
          "voiceScriptDe": "Er hilft mir das Buch tragen (yoki zu tragen)."
        },
        "vocabulary": [
          {
            "word": "versuchen",
            "article": "",
            "plural": "versucht (+ zu + Inf.)",
            "uz": "harakat qilmoq",
            "example": "Ich versuche, pünktlich zu kommen."
          },
          {
            "word": "vergessen",
            "article": "",
            "plural": "vergisst (+ zu + Inf.)",
            "uz": "unutmoq",
            "example": "Vergiss nicht anzurufen!"
          },
          {
            "word": "aufzumachen",
            "article": "",
            "plural": "aufmachen + zu",
            "uz": "ochish (zu o'rtada)",
            "example": "Ich bitte dich, das Buch aufzumachen."
          },
          {
            "word": "lassen",
            "article": "",
            "plural": "lässt (zu YO'Q!)",
            "uz": "qo'ymoq / qildirmoq",
            "example": "Er lässt das Auto reparieren."
          },
          {
            "word": "empfehlen",
            "article": "",
            "plural": "empfiehlt (+ zu + Inf.)",
            "uz": "tavsiya qilmoq",
            "example": "Ich empfehle, viel zu lesen."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«Ich kann sehr schnell ___.» (Modal → zu bormi?)",
              "options": [
                "zu laufen",
                "laufen",
                "gelaufen"
              ],
              "ans": 1,
              "explain": "Modal fe'ldan keyin «zu» YO'Q: laufen."
            },
            {
              "prompt": "«Er hofft, seine Freunde bald ___.» (treffen)",
              "options": [
                "treffen",
                "zu treffen",
                "getroffen"
              ],
              "ans": 1,
              "explain": "«hoffen» dan keyin «zu» SHART: zu treffen!"
            },
            {
              "prompt": "«Es ist schwer, früh ___.» (aufstehen — ajraladigan!)",
              "options": [
                "zu aufstehen",
                "aufzustehen",
                "aufstehen"
              ],
              "ans": 1,
              "explain": "Ajraladigan fe'lda «zu» o'rtasiga tushadi: aufzustehen!"
            },
            {
              "prompt": "«Wir gehen im Park ___.» (spazieren — harakat fe'li)",
              "options": [
                "zu spazieren",
                "spazieren",
                "gespaziert"
              ],
              "ans": 1,
              "explain": "gehen dan keyin «zu» qo'yilmaydi: spazieren!"
            }
          ],
          "puzzle": {
            "uz": "Har kuni nemis tilini o'rganish muhimdir",
            "target": "Es ist wichtig, jeden Tag Deutsch zu lernen.",
            "words": [
              "wichtig,",
              "ist",
              "jeden",
              "Tag",
              "Deutsch",
              "zu",
              "lernen.",
              "Es"
            ],
            "explanation": "«Es ist wichtig» tuzilmasidan keyin Infinitiv «zu lernen» shaklida keladi."
          },
          "gapFill": {
            "sentence": "Ich habe leider vergessen, meinem Bruder heute ______.",
            "options": [
              "anrufen",
              "zu anrufen",
              "anzurufen",
              "angerufen"
            ],
            "correct": 2,
            "explanation": "«vergessen» + «zu», ajraladigan «anrufen» da «zu» o'rtada: anzurufen!"
          },
          "dialog": {
            "titleUz": "Yaxshi odatlar haqida",
            "speakerDe": "Was empfiehlst du mir, um Deutsch besser zu lernen?",
            "speakerUz": "Nemis tilini yaxshiroq o'rganish uchun menga nima tavsiya qilasan?",
            "taskUz": "«Ich empfehle dir, ... zu + Infinitiv» bilan javob yozing.",
            "sampleDe": "Ich empfehle dir, jeden Tag neue Wörter zu wiederholen."
          },
          "writingPrompt": {
            "uz": "«Men erta turishga harakat qilaman» (versuchen + aufstehen → aufzustehen) gapini yozing.",
            "hint": "Ich versuche, jeden Morgen früh aufzustehen.",
            "sampleDe": "Ich versuche, früh aufzustehen."
          }
        },
        "questions": [
          {
            "q": "Qaysi fe'ldan keyin «zu» ISHLATILMAYDI?",
            "opts": [
              "hoffen",
              "beginnen",
              "gehen",
              "vergessen"
            ],
            "ans": 2,
            "hint": "gehen (harakat fe'li) dan keyin «zu» qo'yilmaydi."
          },
          {
            "q": "«einkaufen» fe'liga «zu» qo'shilsa qanday yoziladi?",
            "opts": [
              "zu einkaufen",
              "einzukaufen",
              "einkaufenzu",
              "gezu-einkauft"
            ],
            "ans": 1,
            "hint": "Qo'shimcha va fe'l orasida: einzukaufen."
          },
          {
            "q": "«Ich höre die Vögel ___.» (singen)",
            "opts": [
              "zu singen",
              "singen",
              "gesungen",
              "singt"
            ],
            "ans": 1,
            "hint": "Sezgi fe'llari (hören, sehen) dan keyin «zu» YO'Q!"
          },
          {
            "q": "«Es ist gesund, viel Wasser ___.»",
            "opts": [
              "trinken",
              "zu trinken",
              "trinkt",
              "getrunken"
            ],
            "ans": 1,
            "hint": "«Es ist + sifat» → zu trinken."
          },
          {
            "q": "«verstehen» fe'liga «zu» qo'shilganda:",
            "opts": [
              "verzu-stehen",
              "zu verstehen",
              "verstehenzu",
              "gezuverstehen"
            ],
            "ans": 1,
            "hint": "ver- ajralmaydigan bo'lgani uchun «zu verstehen»."
          }
        ]
      },
      {
        "id": 6,
        "globalId": "B1_6",
        "level": "B1",
        "title": "Die Infinitivgruppen",
        "titleUz": "Infinitiv guruhlari: um ... zu, ohne ... zu, (an)statt ... zu",
        "icon": "🎯",
        "color": "#10b981",
        "xp": 60,
        "saidovRef": {
          "section": "§ 30. Infinitivkonstruktionen (um/ohne/statt ... zu)",
          "summary": "Bitta EGA bir vaqtda ikki harakat qilsa: «um ... zu» (maqsad: -ish uchun), «ohne ... zu» (-masdan turib), «statt ... zu» (o'rniga) ishlatiladi!",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Die Infinitivgruppen",
          "subtitleUz": "Infinitiv guruhlari: um ... zu, ohne ... zu, (an)statt ... zu",
          "tableHeaders": [
            "Konstruksiya",
            "Ma'nosi",
            "Misol gap",
            "Eslatma!"
          ],
          "tableRows": [
            [
              "um ... zu + Inf.",
              "Maqsad (-ish uchun, Wozu?)",
              "Ich lerne Deutsch, um in Berlin zu studieren.",
              "Ega IKKI qismda BIR XIL (ich = ich)!"
            ],
            [
              "ohne ... zu + Inf.",
              "Inkor holat (-masdan)",
              "Er ging weg, ohne ein Wort zu sagen.",
              "Hech narsa demasdan ketdi."
            ],
            [
              "(an)statt ... zu + Inf.",
              "Almashtirish (-ish o'rniga)",
              "Statt zu arbeiten, spielt er am Handy.",
              "Ishlash o'rniga telefon o'ynayapti."
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Ega BIR XIL bo'lishi SHART!",
              "color": "#10b981",
              "formula": "Ega 1 = Ega 2 → um/ohne/statt ... zu | Ega boshqa → damit / ohne dass / statt dass!",
              "explanation": "S. Saidov eng muhim qoidani ta'kidlaydi: «Men Germaniyaga borish uchun o'qiyapman» (Men o'qiyman, Men boraman = bitta ega → «um ... zu»). Agar «Otam meni tushunishi uchun...» bo'lsa (2 ta har xil ega!) «um ... zu» EMAS, «damit» qo'yiladi!",
              "examples": [
                {
                  "de": "Er spart Geld, um ein Auto zu kaufen.",
                  "uz": "U mashina sotib olish uchun pul yig'yapti (um ... zu)."
                },
                {
                  "de": "Sie lernt ohne Pause zu machen.",
                  "uz": "U tanaffus qilmasdan o'rganmoqda (ohne ... zu)."
                }
              ]
            },
            {
              "title": "2. Vergul va ajraladigan fe'l o'rni",
              "color": "#10b981",
              "formula": "Vergul doim um / ohne / statt dan OLDIN qo'yiladi!",
              "explanation": "Infinitiv guruhlari boshqa gapdan vergul bilan ajratiladi. Ajraladigan fe'l bo'lsa «um ... anzufangen» kabi «zu» o'rtada turadi!",
              "examples": [
                {
                  "de": "Ich stehe früh auf, um den Zug nicht zu verpassen.",
                  "uz": "Poyezddan kech qolmaslik uchun erta turaman."
                },
                {
                  "de": "Anstatt zu lernen, schläfst du!",
                  "uz": "O'qish o'rniga uxlayapsan!"
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 30. Infinitivkonstruktionen (um/ohne/statt ... zu)): Bitta EGA bir vaqtda ikki harakat qilsa: «um ... zu» (maqsad: -ish uchun), «ohne ... zu» (-masdan turib), «statt ... zu» (o'rniga) ishlatiladi!",
          "voiceScriptUz": "Die Infinitivgruppen (Infinitiv guruhlari: um ... zu, ohne ... zu, (an)statt ... zu). S. Saidov darsligi bo'yicha: Bitta EGA bir vaqtda ikki harakat qilsa: «um ... zu» (maqsad: -ish uchun), «ohne ... zu» (-masdan turib), «statt ... zu» (o'rniga) ishlatiladi!",
          "voiceScriptDe": "Er spart Geld, um ein Auto zu kaufen."
        },
        "vocabulary": [
          {
            "word": "um ... zu",
            "article": "",
            "plural": "maqsad",
            "uz": "-ish uchun",
            "example": "Wir üben, um gut zu sprechen."
          },
          {
            "word": "ohne ... zu",
            "article": "",
            "plural": "inkor holat",
            "uz": "-masdan turib",
            "example": "Er ging, ohne sich zu verabschieden."
          },
          {
            "word": "(an)statt ... zu",
            "article": "",
            "plural": "o'rniga",
            "uz": "-ish o'rniga",
            "example": "Statt fernzusehen, liest sie."
          },
          {
            "word": "verpassen",
            "article": "",
            "plural": "verpasst, verpasste",
            "uz": "o'tkazib yubormoq / kechikmoq",
            "example": "Um nichts zu verpassen."
          },
          {
            "word": "sparen",
            "article": "",
            "plural": "spart, sparte",
            "uz": "tejamoq / yig'moq",
            "example": "Ich spare Geld, um zu reisen."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«Ich gehe in die Bibliothek, ___ ein Buch auszuleihen.»",
              "options": [
                "ohne ... zu",
                "um ... zu",
                "statt ... zu"
              ],
              "ans": 1,
              "explain": "Maqsad (Wozu? Nima uchun?) → um ... zu!"
            },
            {
              "prompt": "«Er verließ das Zimmer, ___ sich zu bedanken.» (-masdan!)",
              "options": [
                "um",
                "ohne",
                "statt"
              ],
              "ans": 1,
              "explain": "«rahmat aytmasdan» = ohne ... zu!"
            },
            {
              "prompt": "«___ zu lernen, spielt Karim Computerspiele.» (o'rniga)",
              "options": [
                "Um",
                "Ohne",
                "Anstatt"
              ],
              "ans": 2,
              "explain": "O'qish o'rniga = Anstatt ... zu."
            },
            {
              "prompt": "Qachon «um ... zu» ISHLATILMAYDI?",
              "options": [
                "Ega bitta bo'lsa",
                "Ikki qismda egalar har xil bo'lsa (damit kerak!)",
                "Gap oxirida"
              ],
              "ans": 1,
              "explain": "Turli egalarda faqat «damit» ishlatiladi."
            }
          ],
          "puzzle": {
            "uz": "Men Germaniyada o'qish uchun ko'p ishlayapman",
            "target": "Ich arbeite viel, um in Deutschland zu studieren.",
            "words": [
              "viel,",
              "arbeite",
              "um",
              "in",
              "Deutschland",
              "zu",
              "studieren.",
              "Ich"
            ],
            "explanation": "Bitta ega (ich), maqsad → «um in Deutschland zu studieren»."
          },
          "gapFill": {
            "sentence": "Er ging aus dem Haus, ______ seinen Regenschirm mitzunehmen.",
            "options": [
              "um",
              "ohne",
              "statt",
              "damit"
            ],
            "correct": 1,
            "explanation": "«soyabonini olmasdan chiqib ketdi» → «ohne ... mitzunehmen»."
          },
          "dialog": {
            "titleUz": "Maqsadlar haqida",
            "speakerDe": "Wozu lernst du jeden Tag deutsche Grammatik?",
            "speakerUz": "Nima uchun har kuni nemis grammatikasini o'rganyapsan?",
            "taskUz": "«Ich lerne Grammatik, um ... zu + Infinitiv» bilan javob yozing.",
            "sampleDe": "Ich lerne Grammatik, um die Prüfung erfolgreich zu bestehen."
          },
          "writingPrompt": {
            "uz": "«Telefon o'ynash o'rniga (statt ... zu) biz mashq yechamiz» gapini yozing.",
            "hint": "Statt am Handy zu spielen, lösen wir Übungen.",
            "sampleDe": "Statt am Handy zu spielen, machen wir Übungen."
          }
        },
        "questions": [
          {
            "q": "Maqsadni bildiruvchi infinitiv guruhi qaysi?",
            "opts": [
              "ohne ... zu",
              "um ... zu",
              "statt ... zu",
              "zu ... um"
            ],
            "ans": 1,
            "hint": "um ... zu = -ish uchun."
          },
          {
            "q": "«ohne ... zu» o'zbekchaga qanday tarjima qilinadi?",
            "opts": [
              "-ish uchun",
              "-ish o'rniga",
              "-masdan (turib)",
              "-ganidan keyin"
            ],
            "ans": 2,
            "hint": "Inkor ma'no: gapirmasdan, qaramasdan."
          },
          {
            "q": "«Statt ins Kino ___ (gehen), blieben wir zu Hause.»",
            "opts": [
              "gehen",
              "zu gehen",
              "gegangen",
              "gingen"
            ],
            "ans": 1,
            "hint": "Statt ... zu + Infinitiv → zu gehen."
          },
          {
            "q": "«um ... abzuschließen» da nega «zu» o'rtada?",
            "opts": [
              "Xato",
              "abschließen ajraladigan fe'l bo'lgani uchun",
              "Perfekt bo'lgani uchun",
              "Ohne bo'lgani uchun"
            ],
            "ans": 1,
            "hint": "ab + zu + schließen."
          },
          {
            "q": "«Men do'stlarim ko'p o'qishi uchun kitob beraman» da qaysi shakl to'g'ri?",
            "opts": [
              "um viel zu lesen",
              "damit meine Freunde viel lesen",
              "ohne viel zu lesen",
              "statt zu lesen"
            ],
            "ans": 1,
            "hint": "Egalar har xil (Men ≠ do'stlarim) → damit!"
          }
        ]
      },
      {
        "id": 7,
        "globalId": "B1_7",
        "level": "B1",
        "title": "Das Partizip",
        "titleUz": "Sifatdoshlar: Partizip I (-end) vs Partizip II (ge-...-t/-en)",
        "icon": "🦋",
        "color": "#0284c7",
        "xp": 60,
        "saidovRef": {
          "section": "§ 31. Das Partizip (Partizip I va Partizip II)",
          "summary": "Partizip I = «Infinitiv + -d» (hozirgi davom etayotgan, FAOL holat: «schlafend»). Partizip II = o'tgan/tugallangan va MAJHUL natija («gelesen», «geschrieben»).",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Das Partizip",
          "subtitleUz": "Sifatdoshlar: Partizip I (-end) vs Partizip II (ge-...-t/-en)",
          "tableHeaders": [
            "Turi",
            "Yasalishi",
            "Ma'nosi",
            "Ot oldida sifatdek turlanishi!"
          ],
          "tableRows": [
            [
              "Partizip I (faol, hozirgi)",
              "Infinitiv + -d (lachend, lesend)",
              "Ayni paytda bajarayotgan (-ayotgan)",
              "das schlafende Kind (uxlayotgan bola)"
            ],
            [
              "Partizip II (tugallangan/majhul)",
              "ge-...-t / ge-...-en",
              "Bajarilgan, tugagan (-ilgan / -gan)",
              "das gelesene Buch (o'qilgan kitob)"
            ],
            [
              "«sein» li harakat P.II",
              "angekommen, gefallen",
              "Tugagan lekin faol holat",
              "der angekommene Zug (yetib kelgan poyezd)"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Ikki sifatdosh orasidagi katta ma'no farqi!",
              "color": "#0284c7",
              "formula": "Partizip I = o'zi qilyapti (faol) ↔ Partizip II = ustida qilingan (majhul/natija)",
              "explanation": "S. Saidov bu farqni klassik juftlik bilan beradi: «der prüfende Lehrer» (imtihon olayotgan o'qituvchi — Partizip I) va «der geprüfte Student» (imtihondan o'tgan/tekshirilgan talaba — Partizip II)!",
              "examples": [
                {
                  "de": "das weinende Kind (P.I: yig'layotgan)",
                  "uz": "Yig'layotgan bola (o'zi yig'layapti)."
                },
                {
                  "de": "der geschriebene Brief (P.II: yozilgan)",
                  "uz": "Yozilgan xat (kimdir uni yozib bo'ldi)."
                }
              ]
            },
            {
              "title": "2. Ot oldidan kelsa — XUDDI SIFATDEK TURLANADI!",
              "color": "#0284c7",
              "formula": "ein schlafender Hund | mit dem gekauften Buch",
              "explanation": "Partizip I ham, Partizip II ham aniqlovchi bo'lib ot oldidan kelsa, artiklga qarab sifat turlanishi qo'shimchalarini (-e, -er, -es, -en, -em) oladi!",
              "examples": [
                {
                  "de": "Ich begrüße die angekommenen Gäste.",
                  "uz": "Men yetib kelgan mehmonlarni kutib olyapman (-en ko'plik!)."
                },
                {
                  "de": "Wir hören den singenden Mädchen zu.",
                  "uz": "Biz kuylayotgan qizlarni tinglayapmiz."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 31. Das Partizip (Partizip I va Partizip II)): Partizip I = «Infinitiv + -d» (hozirgi davom etayotgan, FAOL holat: «schlafend»). Partizip II = o'tgan/tugallangan va MAJHUL natija («gelesen», «geschrieben»).",
          "voiceScriptUz": "Das Partizip (Sifatdoshlar: Partizip I (-end) vs Partizip II (ge-...-t/-en)). S. Saidov darsligi bo'yicha: Partizip I = «Infinitiv + -d» (hozirgi davom etayotgan, FAOL holat: «schlafend»). Partizip II = o'tgan/tugallangan va MAJHUL natija («gelesen», «geschrieben»).",
          "voiceScriptDe": "das weinende Kind (P.I: yig'layotgan)"
        },
        "vocabulary": [
          {
            "word": "lachend",
            "article": "",
            "plural": "Partizip I (lachen + d)",
            "uz": "kulayotgan",
            "example": "Das lachende Kind freut sich."
          },
          {
            "word": "schlafend",
            "article": "",
            "plural": "Partizip I (schlafen + d)",
            "uz": "uxlayotgan",
            "example": "Wecke den schlafenden Hund nicht!"
          },
          {
            "word": "gekocht",
            "article": "",
            "plural": "Partizip II (kochen)",
            "uz": "pishirilgan",
            "example": "Ich trinke gekochtes Wasser."
          },
          {
            "word": "verloren",
            "article": "",
            "plural": "Partizip II (verlieren)",
            "uz": "yo'qolgan",
            "example": "Der verlorene Schlüssel ist wieder da!"
          },
          {
            "word": "repariert",
            "article": "",
            "plural": "Partizip II (reparieren)",
            "uz": "ta'mirlangan",
            "example": "Das reparierte Auto fährt gut."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«___ Kinder spielen im Hof.» (lachen — hozir kulayotgan!)",
              "options": [
                "Gelachte",
                "Lachende",
                "Gelachende"
              ],
              "ans": 1,
              "explain": "Faol hozirgi jarayon = Partizip I: lachen + d + -e = Lachende!"
            },
            {
              "prompt": "«Ich lese den ___ Artikel.» (schreiben — yozib bo'lingan)",
              "options": [
                "schreibenden",
                "geschriebenen",
                "geschreibten"
              ],
              "ans": 1,
              "explain": "Tugagan natija = Partizip II: geschriebenen."
            },
            {
              "prompt": "Partizip I qanday yasaladi?",
              "options": [
                "ge- + Infinitiv",
                "Infinitiv + -d",
                "Präteritum + -t"
              ],
              "ans": 1,
              "explain": "Har doim Infinitiv + d (hatto sein → seiend)!"
            },
            {
              "prompt": "«das ___ Fenster» (ochilgan — öffnen)",
              "options": [
                "öffnende",
                "geöffnete",
                "geöffnende"
              ],
              "ans": 1,
              "explain": "Ochilgan (natija) = Partizip II: das geöffnete Fenster."
            }
          ],
          "puzzle": {
            "uz": "Stolda o'qib bo'lingan kitob yotibdi",
            "target": "Auf dem Tisch liegt das gelesene Buch.",
            "words": [
              "Tisch",
              "dem",
              "liegt",
              "das",
              "gelesene",
              "Buch.",
              "Auf"
            ],
            "explanation": "«das gelesene Buch» — Partizip II sifat kabi turlangan (-e)."
          },
          "gapFill": {
            "sentence": "Wir hören den ______ Vögeln im Garten gern zu.",
            "options": [
              "gesungenen",
              "singenden",
              "gesingten",
              "singen"
            ],
            "correct": 1,
            "explanation": "Hozir sayrayotgan qushlar (faol, Dativ ko'plik) → Partizip I: singenden!"
          },
          "dialog": {
            "titleUz": "Tabiat va rasmlar tasviri",
            "speakerDe": "Was siehst du auf dem Bild im Park?",
            "speakerUz": "Bog'dagi rasmda nimalarni ko'ryapsan?",
            "taskUz": "Partizip I (masalan: spielende Kinder) yoki Partizip II (geöffnete Blumen) bilan javob yozing.",
            "sampleDe": "Auf dem Bild sehe ich spielende Kinder und blühende Bäume."
          },
          "writingPrompt": {
            "uz": "«Tuzatilgan mashina» (das reparierte Auto) va «o'qiydigan/o'qiyotgan talaba» (der lesende Student) ni gapda ishlating.",
            "hint": "Partizip II (repariert) va Partizip I (lesend) farqini saqlang.",
            "sampleDe": "Der lesende Student fährt später mit dem reparierten Auto."
          }
        },
        "questions": [
          {
            "q": "Partizip I barcha fe'llardan (sein dan ham!) qanday yasaladi?",
            "opts": [
              "ge-...-t",
              "Infinitiv + -d",
              "O'zak + -en",
              "Präteritum + -e"
            ],
            "ans": 1,
            "hint": "Infinitiv + -d (machen → machend, sein → seiend)."
          },
          {
            "q": "«Tekshirilgan nazorat ishi» nemischa qaysi?",
            "opts": [
              "die kontrollierende Arbeit",
              "die kontrollierte Arbeit",
              "die gekontrollierte Arbeit",
              "die kontrollenden Arbeit"
            ],
            "ans": 1,
            "hint": "Majhul natija + -ieren → kontrollierte Arbeit."
          },
          {
            "q": "«Uxlayotgan bola» (das Kind):",
            "opts": [
              "das geschlafene Kind",
              "das schlafende Kind",
              "das schlafendes Kind",
              "der schlafende Kind"
            ],
            "ans": 1,
            "hint": "Hozir uxlayapti = Partizip I: das schlafende Kind."
          },
          {
            "q": "Partizip ot oldida kelsa nima qiladi?",
            "opts": [
              "O'zgarmaydi",
              "Sifat kabi artikl va kelishikka qarab turlanadi",
              "Gap oxiriga ketadi",
              "zu oladi"
            ],
            "ans": 1,
            "hint": "Huddi sifatdek (-e, -er, -es, -en, -em) turlanadi."
          },
          {
            "q": "«der angekommene Gast» nimani bildiradi?",
            "opts": [
              "Kelayotgan mehmon",
              "Yetib kelgan mehmon",
              "Ketadigan mehmon",
              "Mezbon"
            ],
            "ans": 1,
            "hint": "Harakat fe'li Partizip II bilan tugagan faol holatni bildiradi."
          }
        ]
      },
      {
        "id": 8,
        "globalId": "B1_8",
        "level": "B1",
        "title": "Das Passiv",
        "titleUz": "Majhul nisbat (Vorgangspassiv) asoslari: werden + Partizip II",
        "icon": "🔄",
        "color": "#0ea5e9",
        "xp": 60,
        "saidovRef": {
          "section": "§ 32. Das Passiv (Aniq va Majhul nisbat)",
          "summary": "Aktivda EGA ishni qiladi («O'quvchi xatni yozadi»). Passivda esa EGA ustida ish bajariladi («Xat yoziladi»): werden + Partizip II!",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Das Passiv",
          "subtitleUz": "Majhul nisbat (Vorgangspassiv) asoslari: werden + Partizip II",
          "tableHeaders": [
            "Nisbat",
            "Tuzilishi",
            "Ega (Subjekt)",
            "Misol gap"
          ],
          "tableRows": [
            [
              "Aktiv (Aniq)",
              "Ega (ish qiluvchi) + Fe'l + Akk.",
              "Kim qildi? (Der Arzt)",
              "Der Arzt untersucht den Patienten."
            ],
            [
              "Passiv (Majhul)",
              "Ega (narsa) + werden + ... + Partizip II",
              "Nima bo'lyapti? (Der Patient)",
              "Der Patient wird (vom Arzt) untersucht."
            ],
            [
              "Shaxs (kim tomonidan)",
              "von + Dativ",
              "Jonli shaxs / tashkilot",
              "Die Regel wird vom Lehrer erklärt."
            ],
            [
              "Vosita / sabab",
              "durch + Akkusativ",
              "Narsa / hodisa / xat",
              "Das Fenster wurde durch den Wind geöffnet."
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Aktiv → Passiv aylantirish formulasi",
              "color": "#0ea5e9",
              "formula": "Aktivdagi Akkusativ → Passivda NOMINATIV (Ega) ga aylanadi!",
              "explanation": "S. Saidov bu o'tishni 3 qadamda tushuntiradi:\n1) Aktivdagi Akkusativni (den Brief) olib boshiga Nominativ (Der Brief) qilib qo'yamiz.\n2) «werden» ni yangi egaga moslab 2-o'ringa qo'yamiz (wird).\n3) Asosiy fe'lning Partizip II shaklini oxiriga qo'yamiz (geschrieben)!",
              "examples": [
                {
                  "de": "Aktiv: Der Koch kocht die Suppe. → Passiv: Die Suppe wird gekocht.",
                  "uz": "Oshpaz sho'rvani pishiryapti → Sho'rva pishirilmoqda."
                },
                {
                  "de": "Die Hausaufgabe wird von den Schülern gemacht.",
                  "uz": "Uy vazifasi o'quvchilar tomonidan bajarilmoqda."
                }
              ]
            },
            {
              "title": "2. «von» (+Dativ) vs «durch» (+Akkusativ)",
              "color": "#0ea5e9",
              "formula": "Jonli ijrochi = von | Vosita / tabiat kuchi = durch",
              "explanation": "Agar ishni inson yoki muassasa bajarsa «von (+Dativ)» (vom Arzt, von meiner Mutter), agar vosita, xabar yoki tabiat hodisasi orqali bo'lsa «durch (+Akkusativ)» ishlatiladi.",
              "examples": [
                {
                  "de": "Der Brief wurde durch einen Boten gebracht.",
                  "uz": "Xat kuryer orqali keltirildi (vosita → durch)."
                },
                {
                  "de": "Die Stadt wird von Touristen besucht.",
                  "uz": "Shaharga sayyohlar tashrif buyuradi (odamlar → von)."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 32. Das Passiv (Aniq va Majhul nisbat)): Aktivda EGA ishni qiladi («O'quvchi xatni yozadi»). Passivda esa EGA ustida ish bajariladi («Xat yoziladi»): werden + Partizip II!",
          "voiceScriptUz": "Das Passiv (Majhul nisbat (Vorgangspassiv) asoslari: werden + Partizip II). S. Saidov darsligi bo'yicha: Aktivda EGA ishni qiladi («O'quvchi xatni yozadi»). Passivda esa EGA ustida ish bajariladi («Xat yoziladi»): werden + Partizip II!",
          "voiceScriptDe": "Aktiv: Der Koch kocht die Suppe. → Passiv: Die Suppe wird gekocht."
        },
        "vocabulary": [
          {
            "word": "untersuchen",
            "article": "",
            "plural": "wird untersucht",
            "uz": "tekshirmoq / tekshirilmoq",
            "example": "Der Patient wird untersucht."
          },
          {
            "word": "bauen",
            "article": "",
            "plural": "wird gebaut",
            "uz": "qurilmoq",
            "example": "Hier wird eine neue Schule gebaut."
          },
          {
            "word": "reparieren",
            "article": "",
            "plural": "wird repariert",
            "uz": "ta'mirlanmoq",
            "example": "Das Dach wird heute repariert."
          },
          {
            "word": "von (+Dat)",
            "article": "",
            "plural": "vom (= von dem)",
            "uz": "tomonidan (shaxs)",
            "example": "Das Lied wird vom Chor gesungen."
          },
          {
            "word": "durch (+Akk)",
            "article": "",
            "plural": "ko'makchi",
            "uz": "orqali (vosita)",
            "example": "Das Feuer wurde durch Wasser gelöscht."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«Der Lehrer lobt den Schüler.» Passivda qanday bo'ladi?",
              "options": [
                "Der Lehrer wird gelobt.",
                "Der Schüler wird vom Lehrer gelobt.",
                "Den Schüler wird gelobt."
              ],
              "ans": 1,
              "explain": "Aktivdagi Akkusativ («den Schüler») Passivda Nominativ Ega («Der Schüler») bo'ladi!"
            },
            {
              "prompt": "«Das Haus ___ von Arbeitern gebaut.» (Präsens Passiv)",
              "options": [
                "ist",
                "hat",
                "wird"
              ],
              "ans": 2,
              "explain": "Vorgangspassiv = werden (wird) + Partizip II!"
            },
            {
              "prompt": "Jonli bajaruvchini ko'rsatish uchun qaysi predlog kerak?",
              "options": [
                "durch + Akk",
                "von + Dat",
                "mit + Gen"
              ],
              "ans": 1,
              "explain": "Shaxs / tashkilot = von (+Dativ)."
            },
            {
              "prompt": "«Die Nachricht wurde ___ ein Telegramm übermittelt.» (vosita!)",
              "options": [
                "von",
                "durch",
                "zu"
              ],
              "ans": 1,
              "explain": "Vosita orqali → durch (+Akkusativ)."
            }
          ],
          "puzzle": {
            "uz": "Yangi maktab bizning shaharda qurilmoqda",
            "target": "Eine neue Schule wird in unserer Stadt gebaut.",
            "words": [
              "Schule",
              "neue",
              "wird",
              "in",
              "unserer",
              "Stadt",
              "gebaut.",
              "Eine"
            ],
            "explanation": "Präsens Passiv: Ega (Eine neue Schule) + wird (2-o'rin) + gebaut (oxirida Partizip II)."
          },
          "gapFill": {
            "sentence": "Dieser interessante Roman wird ______ vielen Menschen gelesen.",
            "options": [
              "durch",
              "von",
              "mit",
              "bei"
            ],
            "correct": 1,
            "explanation": "«odamlar» jonli bajaruvchi bo'lgani uchun «von» (+Dativ: vielen Menschen) ishlatiladi."
          },
          "dialog": {
            "titleUz": "Shahardagi o'zgarishlar",
            "speakerDe": "Was wird gerade in deiner Stadt gebaut oder renoviert?",
            "speakerUz": "Hozir sening shahringda nima qurilyapti yoki ta'mirlanmoqda?",
            "taskUz": "Passivda «... wird (werden) ... gebaut / renoviert» yozib javob bering.",
            "sampleDe": "In meiner Stadt werden viele neue Straßen und Schulen gebaut."
          },
          "writingPrompt": {
            "uz": "«O'qituvchi qoidani tushuntiryapti» Aktiv gapini Passivga aylantirib yozing (Die Regel wird...).",
            "hint": "Die Regel + wird + vom Lehrer + erklärt.",
            "sampleDe": "Die Regel wird vom Lehrer erklärt."
          }
        },
        "questions": [
          {
            "q": "Vorgangspassiv (jarayon passivi) qaysi yordamchi fe'l bilan yasaladi?",
            "opts": [
              "haben",
              "sein",
              "werden",
              "bleiben"
            ],
            "ans": 2,
            "hint": "Vorgangspassiv = werden + Partizip II."
          },
          {
            "q": "Aktivdagi qaysi bo'lak Passivda EGAGA (Nominativ) aylanadi?",
            "opts": [
              "Dativ to'ldiruvchi",
              "Akkusativ to'ldiruvchi",
              "Vaqt holi",
              "Ega"
            ],
            "ans": 1,
            "hint": "Aktiv Akkusativi Passivning Nominativ egasiga aylanadi."
          },
          {
            "q": "«durch» predlogi qaysi kelishikni talab qiladi?",
            "opts": [
              "Dativ",
              "Genitiv",
              "Akkusativ",
              "Nominativ"
            ],
            "ans": 2,
            "hint": "durch doim Akkusativ boshqaradi."
          },
          {
            "q": "«Die Aufgaben ___ von den Schülern gelöst.» (ko'plik!)",
            "opts": [
              "wird",
              "werden",
              "seid",
              "sind"
            ],
            "ans": 1,
            "hint": "«Die Aufgaben» ko'plik → werden!"
          },
          {
            "q": "«vom» nimaning qisqarmasi?",
            "opts": [
              "von den",
              "von der",
              "von dem",
              "vor dem"
            ],
            "ans": 2,
            "hint": "von + dem = vom."
          }
        ]
      },
      {
        "id": 9,
        "globalId": "B1_9",
        "level": "B1",
        "title": "Die Bildung der Zeitformen des Passivs",
        "titleUz": "Passivning barcha zamonlari (Präsens, Präteritum, Perfekt, Futur)",
        "icon": "⏳",
        "color": "#6366f1",
        "xp": 60,
        "saidovRef": {
          "section": "§ 33. Die Zeitformen des Passivs",
          "summary": "Passivning zamonini FAQAT «werden» fe'li o'zgartiradi! Asosiy fe'l esa doim Partizip II da qoladi. Perfektda «geworden» EMAS — «worden» ishlatiladi!",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Die Bildung der Zeitformen des Passivs",
          "subtitleUz": "Passivning barcha zamonlari (Präsens, Präteritum, Perfekt, Futur)",
          "tableHeaders": [
            "Zamon",
            "Formula (werden o'zgarishi)",
            "Misol: «Uy qurildi / quriladi»"
          ],
          "tableRows": [
            [
              "Präsens (Hozirgi)",
              "wird / werden + Partizip II",
              "Das Haus wird gebaut."
            ],
            [
              "Präteritum (O'tgan hikoya)",
              "wurde / wurden + Partizip II",
              "Das Haus wurde 2020 gebaut."
            ],
            [
              "Perfekt (O'tgan so'zlashuv!)",
              "ist / sind + Partizip II + WORDEN",
              "Das Haus ist schon gebaut worden."
            ],
            [
              "Plusquamperfekt",
              "war / waren + Partizip II + WORDEN",
              "Das Haus war schon gebaut worden."
            ],
            [
              "Futur I (Kelasi)",
              "wird / werden + Partizip II + werden",
              "Das Haus wird bald gebaut werden."
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Oltin farq: «geworden» emas → «worden»!",
              "color": "#6366f1",
              "formula": "Passiv Perfekt = ist + P.II + worden (HECH QACHON geworden EMAS!)",
              "explanation": "S. Saidov eng muhim qoidani ta'kidlaydi: «werden» mustaqil fe'l bo'lsa «Er ist Arzt geworden» (bo'ldi) deyiladi. Lekin Passivda «ge-» tushib qolib faqat «worden» bo'ladi: «Der Brief ist geschrieben worden»!",
              "examples": [
                {
                  "de": "Die Arbeit ist rechtzeitig abgegeben worden.",
                  "uz": "Ish o'z vaqtida topshirildi (Perfekt Passiv)."
                },
                {
                  "de": "Das Museum wurde im 19. Jahrhundert gegründet.",
                  "uz": "Muzey 19-asrda tashkil etilgan (Präteritum Passiv)."
                }
              ]
            },
            {
              "title": "2. Futur I Passivda ikkita «werden»!",
              "color": "#6366f1",
              "formula": "wird (2-o'rinda tuslanadi) ... Partizip II + werden (oxirida!)",
              "explanation": "Kelasi zamon passivida gap boshida «wird», gap oxirida esa «... gebaut werden» turadi.",
              "examples": [
                {
                  "de": "Die Brücke wird im nächsten Jahr eröffnet werden.",
                  "uz": "Ko'prik kelasi yili ochiladi."
                },
                {
                  "de": "Bevor wir kamen, war alles vorbereitet worden.",
                  "uz": "Biz kelishimizdan oldin hamma narsa tayyorlab bo'lingan edi (Plusquamperfekt Passiv)."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 33. Die Zeitformen des Passivs): Passivning zamonini FAQAT «werden» fe'li o'zgartiradi! Asosiy fe'l esa doim Partizip II da qoladi. Perfektda «geworden» EMAS — «worden» ishlatiladi!",
          "voiceScriptUz": "Die Bildung der Zeitformen des Passivs (Passivning barcha zamonlari (Präsens, Präteritum, Perfekt, Futur)). S. Saidov darsligi bo'yicha: Passivning zamonini FAQAT «werden» fe'li o'zgartiradi! Asosiy fe'l esa doim Partizip II da qoladi. Perfektda «geworden» EMAS — «worden» ishlatiladi!",
          "voiceScriptDe": "Die Arbeit ist rechtzeitig abgegeben worden."
        },
        "vocabulary": [
          {
            "word": "wurde",
            "article": "",
            "plural": "werden → wurde (Prät. Passiv)",
            "uz": "qilindi",
            "example": "Das Buch wurde 1995 gedruckt."
          },
          {
            "word": "worden",
            "article": "",
            "plural": "Passiv Perfekt qismi",
            "uz": "-ilgan / bo'lgan",
            "example": "Der Fehler ist korrigiert worden."
          },
          {
            "word": "gründen",
            "article": "",
            "plural": "wurde gegründet",
            "uz": "tashkil etilmoq",
            "example": "Die Universität wurde 1920 gegründet."
          },
          {
            "word": "drucken",
            "article": "",
            "plural": "ist gedruckt worden",
            "uz": "chop etilmoq",
            "example": "Die Zeitung ist heute gedruckt worden."
          },
          {
            "word": "vorbereiten",
            "article": "",
            "plural": "war vorbereitet worden",
            "uz": "tayyorlanmoq",
            "example": "Alles war gut vorbereitet worden."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«Das Buch ___ im vorigen Jahr übersetzt.» (Präteritum Passiv)",
              "options": [
                "wird",
                "wurde",
                "worden"
              ],
              "ans": 1,
              "explain": "O'tgan hikoya zamoni Präteritum: wurde + übersetzt."
            },
            {
              "prompt": "«Der Test ist gestern geschrieben ___.» (Perfekt Passiv)",
              "options": [
                "geworden",
                "werden",
                "worden"
              ],
              "ans": 2,
              "explain": "Passiv Perfektda har doim «worden»!"
            },
            {
              "prompt": "Perfekt Passivda qaysi yordamchi fe'l keladi (hat yoki ist)?",
              "options": [
                "hat",
                "ist",
                "wird"
              ],
              "ans": 1,
              "explain": "«werden» doim «sein» bilan tuslanadi → ist ... worden!"
            },
            {
              "prompt": "«Das Projekt wird morgen ___ werden.» (prüfen)",
              "options": [
                "geprüft",
                "prüfen",
                "geprüfte"
              ],
              "ans": 0,
              "explain": "Futur Passiv = wird + Partizip II (geprüft) + werden!"
            }
          ],
          "puzzle": {
            "uz": "Bu eski qal'a ko'p asrlar oldin qurilgan",
            "target": "Diese alte Burg wurde vor vielen Jahrhunderten gebaut.",
            "words": [
              "Burg",
              "alte",
              "wurde",
              "vor",
              "vielen",
              "Jahrhunderten",
              "gebaut.",
              "Diese"
            ],
            "explanation": "O'tgan tarixiy voqea → Präteritum Passiv: wurde ... gebaut."
          },
          "gapFill": {
            "sentence": "Alle Fragen sind vom Lehrer schon ausführlich erklärt ______.",
            "options": [
              "geworden",
              "werden",
              "worden",
              "wurden"
            ],
            "correct": 2,
            "explanation": "«sind ... erklärt worden» — Perfekt Passivda «geworden» emas «worden» olinadi!"
          },
          "dialog": {
            "titleUz": "Tarixiy bino va reja",
            "speakerDe": "Wann wurde deine Schule gebaut und was wird bald gemacht werden?",
            "speakerUz": "Maktabing qachon qurilgan va tez orada nima qilinadi?",
            "taskUz": "Präteritum Passiv («wurde gebaut») yoki Perfekt Passiv («ist renoviert worden») bilan javob bering.",
            "sampleDe": "Meine Schule wurde im Jahr 2010 gebaut und ist schon renoviert worden."
          },
          "writingPrompt": {
            "uz": "«Xat kecha yuborildi» gapini ham Präteritum Passivda (wurde), ham Perfekt Passivda (ist...worden) yozing.",
            "hint": "Der Brief wurde gestern geschickt. / Der Brief ist gestern geschickt worden.",
            "sampleDe": "Der Brief ist gestern geschickt worden."
          }
        },
        "questions": [
          {
            "q": "Perfekt Passivda nega «hat» emas «ist» ishlatiladi?",
            "opts": [
              "Chunki werden «sein» oladi",
              "Tasodifiy",
              "Faqat birlikda",
              "Akkusativ borligi uchun"
            ],
            "ans": 0,
            "hint": "werden → ist ... worden."
          },
          {
            "q": "«Er ___ krank geworden» va «Das Haus ist gebaut ___» da farq qaysi?",
            "opts": [
              "geworden / worden",
              "worden / geworden",
              "Ikkisida worden",
              "Ikkisida geworden"
            ],
            "ans": 0,
            "hint": "Mustaqil fe'l = geworden, Passiv = worden!"
          },
          {
            "q": "Präteritum Passivda ko'plik shakli nima?",
            "opts": [
              "wurde",
              "wurden",
              "worden",
              "werdet"
            ],
            "ans": 1,
            "hint": "Die Häuser wurden gebaut."
          },
          {
            "q": "«Das Zimmer war vor der Party aufgeräumt ___.» (Plusquamperfekt Passiv)",
            "opts": [
              "worden",
              "geworden",
              "werden",
              "wurde"
            ],
            "ans": 0,
            "hint": "war + Partizip II + worden."
          },
          {
            "q": "Futur I Passivda gapning eng oxirida qaysi so'z turadi?",
            "opts": [
              "worden",
              "wurde",
              "werden",
              "sein"
            ],
            "ans": 2,
            "hint": "wird + P.II + werden."
          }
        ]
      },
      {
        "id": 10,
        "globalId": "B1_10",
        "level": "B1",
        "title": "Der Gebrauch des Passivs",
        "titleUz": "Passivning qo'llanishi (qachon Passiv, ikki to'ldiruvchi, egasiz shakl)",
        "icon": "🏛️",
        "color": "#10b981",
        "xp": 60,
        "saidovRef": {
          "section": "§ 34. Der Gebrauch des Passivs",
          "summary": "Passiv harakat bajaruvchisi noma'lum yoki muhim bo'lmaganda qo'llanadi. Aktivdagi Dativ (dem Freund) Passivda ham DATIVDA QOLADI (ihm wird geholfen)!",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Der Gebrauch des Passivs",
          "subtitleUz": "Passivning qo'llanishi (qachon Passiv, ikki to'ldiruvchi, egasiz shakl)",
          "tableHeaders": [
            "Holat",
            "Aktiv",
            "Passiv",
            "Izoh"
          ],
          "tableRows": [
            [
              "Bajaruvchi noma'lum/umumiy",
              "Man baut hier ein Kino.",
              "Hier wird ein Kino gebaut.",
              "«man» Passivda tushib ketadi!"
            ],
            [
              "«von» kerak emas hollar",
              "Die Polizei fand den Schlüssel.",
              "Der Schlüssel wurde gefunden.",
              "Matbuot/ilmiy uslubda harakat muhim"
            ],
            [
              "Dativ fe'llar (helfen/danken)!",
              "Wir helfen dem alten Mann.",
              "Dem alten Mann wird geholfen.",
              "Dativ EGA BO'LMAYDI — «dem» saqlanadi (wird birlik)!"
            ],
            [
              "«Es wird...» boshda",
              "—",
              "Es wird dem Schüler gedankt.",
              "«Dem Schüler» boshga chiqsa «Es» tushadi!"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Dativ fe'llarda («helfen, danken, antworten, gratulieren») Passiv!",
              "color": "#10b981",
              "formula": "Aktivdagi Dativ Passivda ham DATIVda qoladi va fe'l DOIM 3-shaxs birlik («wird») bo'ladi!",
              "explanation": "S. Saidov eng nozik qoidani tushuntiradi: «Wir helfen den Freunden» (ko'plik Dativ!) Passivga o'tganda «Die Freunde werden geholfen» deb yozish QAT'IY XATO! To'g'risi: «Den Freunden wird geholfen» («wird» birlikda qoladi!).",
              "examples": [
                {
                  "de": "Dem Kind wird von der Mutter geholfen.",
                  "uz": "Bolaga onasi yordam bermoqda (Dem Kind → wird!)."
                },
                {
                  "de": "Ihm wurde zum Geburtstag gratuliert.",
                  "uz": "Uni tug'ilgan kuni bilan tabriklashdi."
                }
              ]
            },
            {
              "title": "2. «man» li gaplarni Passivga o'tkazish",
              "color": "#10b981",
              "formula": "Man spricht Deutsch. → Es wird Deutsch gesprochen / Deutsch wird gesprochen.",
              "explanation": "Agar Aktivda ega «man» bo'lsa, Passivda «von man» DEB YOZILMAYDI! «man» butunlay tushirib qoldiriladi.",
              "examples": [
                {
                  "de": "Man arbeitet hier viel. → Hier wird viel gearbeitet.",
                  "uz": "Bu yerda ko'p ishlanadi."
                },
                {
                  "de": "Man übersetzt den Text. → Der Text wird übersetzt.",
                  "uz": "Matn tarjima qilinmoqda."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 34. Der Gebrauch des Passivs): Passiv harakat bajaruvchisi noma'lum yoki muhim bo'lmaganda qo'llanadi. Aktivdagi Dativ (dem Freund) Passivda ham DATIVDA QOLADI (ihm wird geholfen)!",
          "voiceScriptUz": "Der Gebrauch des Passivs (Passivning qo'llanishi (qachon Passiv, ikki to'ldiruvchi, egasiz shakl)). S. Saidov darsligi bo'yicha: Passiv harakat bajaruvchisi noma'lum yoki muhim bo'lmaganda qo'llanadi. Aktivdagi Dativ (dem Freund) Passivda ham DATIVDA QOLADI (ihm wird geholfen)!",
          "voiceScriptDe": "Dem Kind wird von der Mutter geholfen."
        },
        "vocabulary": [
          {
            "word": "helfen (+Dat)",
            "article": "",
            "plural": "Dem ... wird geholfen",
            "uz": "yordam berilmoqda",
            "example": "Dem Nachbarn wird geholfen."
          },
          {
            "word": "danken (+Dat)",
            "article": "",
            "plural": "Ihnen wird gedankt",
            "uz": "minnatdorchilik bildirildi",
            "example": "Den Lehrern wird herzlich gedankt."
          },
          {
            "word": "gratulieren (+Dat)",
            "article": "",
            "plural": "Mir wurde gratuliert",
            "uz": "tabriklashdi",
            "example": "Ihm wurde zum Sieg gratuliert."
          },
          {
            "word": "empfehlen (+Dat)",
            "article": "",
            "plural": "Uns wird empfohlen",
            "uz": "tavsiya etilmoqda",
            "example": "Dem Patienten wird Ruhe empfohlen."
          },
          {
            "word": "schweigen",
            "article": "",
            "plural": "Hier wird geschwiegen",
            "uz": "jim turilmoqda",
            "example": "Im Lesesaal wird nicht gesprochen."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«Man hjälpt/hilft den Studenten.» Passivda to'g'risi qaysi?",
              "options": [
                "Die Studenten werden geholfen.",
                "Den Studenten wird geholfen.",
                "Den Studenten werden geholfen."
              ],
              "ans": 1,
              "explain": "Dativ saqlanadi («Den Studenten») va fe'l birlikda qoladi («wird»)!"
            },
            {
              "prompt": "«Man spricht hier viel Deutsch.» Passivda «von man» qo'yiladimi?",
              "options": [
                "Ha",
                "Yo'q, «man» butunlay tushadi",
                "durch man bo'ladi"
              ],
              "ans": 1,
              "explain": "Passivda «von man» hech qachon yozilmaydi!"
            },
            {
              "prompt": "«Dem Freund ___ gedankt.» (Präteritum Passiv)",
              "options": [
                "wurde",
                "wurden",
                "worden"
              ],
              "ans": 0,
              "explain": "Ega yo'q (Dativ to'ldiruvchi) → doim 3-shaxs birlik: wurde!"
            },
            {
              "prompt": "«Es wird mir geholfen.» da «mir» boshga chiqsa nima bo'ladi?",
              "options": [
                "Mir es wird geholfen.",
                "Mir wird geholfen.",
                "Ich wird geholfen."
              ],
              "ans": 1,
              "explain": "«Mir» 1-o'ringa chiqsa «Es» tushib qoladi!"
            }
          ],
          "puzzle": {
            "uz": "Ota-onamga doim rahmat aytiladi",
            "target": "Meinen Eltern wird immer gedankt.",
            "words": [
              "wird",
              "Eltern",
              "immer",
              "gedankt.",
              "Meinen"
            ],
            "explanation": "«danken» + Dativ («Meinen Eltern») bo'lgani uchun fe'l 3-shaxs birlik «wird» bo'ladi!"
          },
          "gapFill": {
            "sentence": "Den kranken Tieren ______ vom Tierarzt schnell geholfen.",
            "options": [
              "werden",
              "wird",
              "sind",
              "wurden"
            ],
            "correct": 1,
            "explanation": "«Den kranken Tieren» ko'plik bo'lsa ham Dativda turibdi — Passiv fe'li DOIM birlikda («wird») bo'ladi!"
          },
          "dialog": {
            "titleUz": "Yordam va minnatdorchilik",
            "speakerDe": "Wem wurde gestern in der Klasse geholfen oder gratuliert?",
            "speakerUz": "Kecha sinfda kimga yordam berildi yoki kim tabriklandi?",
            "taskUz": "Dativ + «wurde geholfen / wurde gratuliert» shaklida javob yozing.",
            "sampleDe": "Dem neuen Schüler wurde gestern bei den Aufgaben geholfen."
          },
          "writingPrompt": {
            "uz": "«Man antwortet den Gästen höflich» gapini Passivga aylantiring (Den Gästen wird...).",
            "hint": "Den Gästen + wird (birlik!) + höflich + geantwortet.",
            "sampleDe": "Den Gästen wird höflich geantwortet."
          }
        },
        "questions": [
          {
            "q": "Dativ talab qiladigan fe'l Passivga o'tganda nima sodir bo'ladi?",
            "opts": [
              "Dativ Nominativga o'tadi",
              "Dativ o'zgarmaydi va Passiv fe'li 3-shaxs birlikda turadi",
              "Passiv yasalmaydi",
              "Akkusativ bo'ladi"
            ],
            "ans": 1,
            "hint": "Dem Freund wird geholfen."
          },
          {
            "q": "«Man baut eine Brücke» Passivda:",
            "opts": [
              "Eine Brücke wird von man gebaut.",
              "Eine Brücke wird gebaut.",
              "Man wird eine Brücke gebaut.",
              "Eine Brücke ist gebaut."
            ],
            "ans": 1,
            "hint": "«man» Passivda tushib ketadi."
          },
          {
            "q": "Qaysi gap GRAMMATIK XATO?",
            "opts": [
              "Ihm wird geholfen.",
              "Es wird ihm geholfen.",
              "Er wird geholfen.",
              "Uns wurde gedankt."
            ],
            "ans": 2,
            "hint": "helfen Akkusativ olmaydi, shuning uchun «Er wird geholfen» xato!"
          },
          {
            "q": "«Den Kindern wird ein Märchen erzählt.» — nega «wird»?",
            "opts": [
              "ein Märchen (birlik) ega bo'lgani uchun",
              "Kinder birlik",
              "wird ko'plik",
              "Tasodifiy"
            ],
            "ans": 0,
            "hint": "Akkusativ «ein Märchen» Passivda ega (birlik) bo'lgan."
          },
          {
            "q": "Passiv qaysi uslubda eng ko'p ishlatiladi?",
            "opts": [
              "Faqat she'riyatda",
              "Ilmiy, rasmiy matnlar va yangiliklarda",
              "Faqat buyruqda",
              "Hech qayerda"
            ],
            "ans": 1,
            "hint": "Harakat va natijaga urg'u beriladigan uslublarda."
          }
        ]
      },
      {
        "id": 11,
        "globalId": "B1_11",
        "level": "B1",
        "title": "Passiv mit Modalverben",
        "titleUz": "Modal fe'llar bilan Passiv (muss/kann + ... + P.II + werden)",
        "icon": "🔑",
        "color": "#f59e0b",
        "xp": 60,
        "saidovRef": {
          "section": "§ 35. Passiv mit Modalverben",
          "summary": "Modal fe'lli Passivda: 2-o'rinda tuslangan MODAL FE'L, gap oxirida esa «Partizip II + werden» (Infinitiv Passiv!) turadi.",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Passiv mit Modalverben",
          "subtitleUz": "Modal fe'llar bilan Passiv (muss/kann + ... + P.II + werden)",
          "tableHeaders": [
            "Zamon",
            "Formulasi",
            "Misol gap",
            "Tarjimasi"
          ],
          "tableRows": [
            [
              "Präsens (Hozirgi)",
              "muss / kann / soll + ... + P.II + werden",
              "Die Übung muss heute gemacht werden.",
              "Mashq bugun bajarilishi kerak."
            ],
            [
              "Präteritum (O'tgan)",
              "musste / konnte + ... + P.II + werden",
              "Der Brief musste schnell geschrieben werden.",
              "Xat tez yozilishi kerak edi."
            ],
            [
              "Ergash gap (dass/weil)",
              "..., dass ... + P.II + werden + muss",
              "Er sagt, dass das Auto repariert werden muss.",
              "Mashina ta'mirlanishi kerakligini aytmoqda."
            ],
            [
              "Inkor (nicht dürfen)",
              "darf nicht + ... + P.II + werden",
              "Hier darf nicht geparkt werden.",
              "Bu yerda mashina qo'yish mumkin emas."
            ]
          ],
          "ruleSections": [
            {
              "title": "1. «Partizip II + werden» — oxiridagi ajralmas juftlik!",
              "color": "#f59e0b",
              "formula": "Modal (2-o'rin) + ... + Partizip II + werden (OXIRIDA!)",
              "explanation": "S. Saidov bu strukturani «Infinitiv Passiv» deb beradi: oddiy Passivda oxirida faqat Partizip II turardi («wird gemacht»), modal fe'l qo'shilishi bilan «werden» oxiriga Infinitiv bo'lib ko'chadi: «muss gemacht werden»!",
              "examples": [
                {
                  "de": "Dieses Problem kann leicht gelöst werden.",
                  "uz": "Bu muammo oson hal qilinishi mumkin."
                },
                {
                  "de": "Die Regel soll gut gelernt werden.",
                  "uz": "Qoida yaxshi o'rganilishi lozim."
                }
              ]
            },
            {
              "title": "2. Ergash gapda 3 ta fe'l ketma-ketligi!",
              "color": "#f59e0b",
              "formula": "weil / dass ... + Partizip II + werden + Modalverb!",
              "explanation": "Ergash gapda («weil», «dass») tuslangan modal fe'l eng oxiriga ketadi: «weil die Aufgabe heute gemacht werden muss»!",
              "examples": [
                {
                  "de": "Ich weiß, dass der Text übersetzt werden muss.",
                  "uz": "Matn tarjima qilinishi kerakligini bilaman."
                },
                {
                  "de": "Im Museum darf nicht fotografiert werden.",
                  "uz": "Muzeyda suratga olish mumkin emas."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 35. Passiv mit Modalverben): Modal fe'lli Passivda: 2-o'rinda tuslangan MODAL FE'L, gap oxirida esa «Partizip II + werden» (Infinitiv Passiv!) turadi.",
          "voiceScriptUz": "Passiv mit Modalverben (Modal fe'llar bilan Passiv (muss/kann + ... + P.II + werden)). S. Saidov darsligi bo'yicha: Modal fe'lli Passivda: 2-o'rinda tuslangan MODAL FE'L, gap oxirida esa «Partizip II + werden» (Infinitiv Passiv!) turadi.",
          "voiceScriptDe": "Dieses Problem kann leicht gelöst werden."
        },
        "vocabulary": [
          {
            "word": "gelöst werden",
            "article": "",
            "plural": "kann gelöst werden",
            "uz": "hal qilinishi mumkin",
            "example": "Die Aufgabe kann gelöst werden."
          },
          {
            "word": "bezahlt werden",
            "article": "",
            "plural": "muss bezahlt werden",
            "uz": "to'lanishi kerak",
            "example": "Die Rechnung muss bezahlt werden."
          },
          {
            "word": "geöffnet werden",
            "article": "",
            "plural": "soll geöffnet werden",
            "uz": "ochilishi lozim",
            "example": "Das Fenster soll geöffnet werden."
          },
          {
            "word": "geparkt werden",
            "article": "",
            "plural": "darf nicht geparkt werden",
            "uz": "parkovka mumkin emas",
            "example": "Hier darf nicht geparkt werden."
          },
          {
            "word": "unterschrieben werden",
            "article": "",
            "plural": "musste unterschrieben werden",
            "uz": "imzolanishi kerak edi",
            "example": "Der Vertrag musste unterschrieben werden."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«Die Tür muss sofort ___.» (schließen)",
              "options": [
                "geschlossen",
                "geschlossen werden",
                "zu schließen"
              ],
              "ans": 1,
              "explain": "Modal fe'lli Passiv oxiri: Partizip II + werden = geschlossen werden!"
            },
            {
              "prompt": "«Hier ___ nicht geraucht werden.» (mumkin emas!)",
              "options": [
                "muss",
                "darf",
                "will"
              ],
              "ans": 1,
              "explain": "Ruxsat yo'q / taqiq: darf nicht ... werden!"
            },
            {
              "prompt": "«Gestern ___ das Zimmer aufgeräumt werden.» (Präteritum)",
              "options": [
                "muss",
                "musste",
                "wird"
              ],
              "ans": 1,
              "explain": "O'tgan zamon modal fe'li: musste ... aufgeräumt werden."
            },
            {
              "prompt": "Ergash gap: «Ich weiß, dass der Plan ___.»",
              "options": [
                "geändert muss werden",
                "geändert werden muss",
                "werden geändert muss"
              ],
              "ans": 1,
              "explain": "Ergash gap oxiri: P.II + werden + Modalverb!"
            }
          ],
          "puzzle": {
            "uz": "Bu xato zudlik bilan tuzatilishi kerak",
            "target": "Dieser Fehler muss sofort korrigiert werden.",
            "words": [
              "muss",
              "Fehler",
              "sofort",
              "korrigiert",
              "werden.",
              "Dieser"
            ],
            "explanation": "Modal fe'l «muss» 2-o'rinda, «korrigiert werden» oxirida."
          },
          "gapFill": {
            "sentence": "Die neuen Wörter sollen vor der Prüfung gut ______.",
            "options": [
              "wiederholen",
              "wiederholt werden",
              "worden wiederholt",
              "wiederholt sind"
            ],
            "correct": 1,
            "explanation": "«sollen» bilan Infinitiv Passiv: «wiederholt werden» (-iert fe'llarda ge- yo'q!)."
          },
          "dialog": {
            "titleUz": "Maktab va kutubxona qoidalari",
            "speakerDe": "Was muss in einer Bibliothek gemacht werden und was darf nicht gemacht werden?",
            "speakerUz": "Kutubxonada nima qilinishi kerak va nima mumkin emas?",
            "taskUz": "«Hier muss ... werden» va «Hier darf nicht ... werden» yozing.",
            "sampleDe": "In einer Bibliothek muss leise gelesen werden und die Bücher dürfen nicht beschädigt werden."
          },
          "writingPrompt": {
            "uz": "«Vazifa bugun tugatilishi mumkin» (kann beendet werden) gapini yozing.",
            "hint": "Die Aufgabe kann + heute + beendet werden.",
            "sampleDe": "Die Aufgabe kann heute beendet werden."
          }
        },
        "questions": [
          {
            "q": "Modal fe'lli Passiv oxirida nima turadi?",
            "opts": [
              "Faqat Infinitiv",
              "Partizip II + werden",
              "Partizip II + worden",
              "hat + Partizip II"
            ],
            "ans": 1,
            "hint": "muss + ... + Partizip II + werden."
          },
          {
            "q": "«Das Fenster kann nicht ___» (ochilmoq):",
            "opts": [
              "öffnen werden",
              "geöffnet werden",
              "geöffnet worden",
              "geöffnet sein"
            ],
            "ans": 1,
            "hint": "geöffnet werden."
          },
          {
            "q": "Ergash gapda («weil ...») to'g'ri fe'l tartibi qaysi?",
            "opts": [
              "... gemacht muss werden.",
              "... muss gemacht werden.",
              "... gemacht werden muss.",
              "... werden muss gemacht."
            ],
            "ans": 2,
            "hint": "P.II + werden + tuslangan modal fe'l (muss)."
          },
          {
            "q": "«Die Rechnung musste bezahlt werden» qaysi zamonda?",
            "opts": [
              "Präsens Passiv",
              "Präteritum Passiv (Modal bilan)",
              "Perfekt Passiv",
              "Futur Passiv"
            ],
            "ans": 1,
            "hint": "musste — modal fe'lning Präteritum shakli."
          },
          {
            "q": "«Taqiq» bildirishda Passiv bilan qaysi modal fe'l qo'llanadi?",
            "opts": [
              "müssen",
              "nicht dürfen",
              "wollen",
              "mögen"
            ],
            "ans": 1,
            "hint": "nicht dürfen = mumkin emas."
          }
        ]
      },
      {
        "id": 12,
        "globalId": "B1_12",
        "level": "B1",
        "title": "Der Konjunktiv",
        "titleUz": "Mayl turlari: Indikativ vs Konjunktiv I va Konjunktiv II",
        "icon": "✨",
        "color": "#8b5cf6",
        "xp": 60,
        "saidovRef": {
          "section": "§ 36. Der Konjunktiv (Umumiy tushuncha)",
          "summary": "Indikativ — haqiqat. Konjunktiv II — orzu, nereal shart va xushmuomala iltimos («Ich hätte gern...»). Konjunktiv I — birovning gapini yetkazish (Indirekte Rede)!",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Der Konjunktiv",
          "subtitleUz": "Mayl turlari: Indikativ vs Konjunktiv I va Konjunktiv II",
          "tableHeaders": [
            "Mayl turi",
            "Maqsadi",
            "Kalit shakllari",
            "Misol gap"
          ],
          "tableRows": [
            [
              "Indikativ (Haqiqiy)",
              "Real fakt va voqealar",
              "ich habe, ich bin, er kommt",
              "Ich habe Zeit und komme heute."
            ],
            [
              "Konjunktiv II (Nereal/Xushmuomala)",
              "Orzu, shart, xushmuomala iltimos",
              "ich hätte, ich wäre, ich würde + Inf.",
              "Ich hätte gern einen Kaffee. / Wenn ich Zeit hätte!"
            ],
            [
              "Konjunktiv I (O'zga gap)",
              "Matbuot va o'zga so'zni yetkazish",
              "er habe, er sei, er komme",
              "Er sagt, er sei heute sehr beschäftigt."
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Nima uchun Konjunktiv II kerak?",
              "color": "#8b5cf6",
              "formula": "1) Xushmuomalalik («Könnten Sie...?») | 2) Nereal orzu («Wenn ich Zeit hätte...»)",
              "explanation": "S. Saidov bu mavzuga kirishda ikki maylni taqqoslaydi: «Gib mir Wasser» (buyruq) qo'polroq, «Könntest du mir bitte Wasser geben?» yoki «Ich hätte gern ein Glas Wasser» (Konjunktiv II) esa madaniyatli nemis tili me'yori!",
              "examples": [
                {
                  "de": "Ich wäre jetzt gern am Meer.",
                  "uz": "Hozir bajonidil dengiz bo'yida bo'lardim (orzu)."
                },
                {
                  "de": "Könnten Sie mir bitte helfen?",
                  "uz": "Menga yordam bera olasizmi (xushmuomala)?"
                }
              ]
            },
            {
              "title": "2. Konjunktiv I vs Konjunktiv II — adashtirmang!",
              "color": "#8b5cf6",
              "formula": "Konjunktiv I = Indirekte Rede (habar berish) | Konjunktiv II = Irrealis (shart/orzu)",
              "explanation": "Gazeta va yangiliklarda jurnalist birovning so'ziga kafolat bermasa Konjunktiv I ishlatadi («Der Minister sagt, die Arbeit sei wichtig» — «...muhim emish / muhimligini aytdi»).",
              "examples": [
                {
                  "de": "Sie sagt, sie habe keine Zeit.",
                  "uz": "U vaqti yo'qligini aytmoqda (Konjunktiv I)."
                },
                {
                  "de": "Wenn ich reich wäre, würde ich reisen.",
                  "uz": "Boy bo'lganimda sayohat qilardim (Konjunktiv II)."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 36. Der Konjunktiv (Umumiy tushuncha)): Indikativ — haqiqat. Konjunktiv II — orzu, nereal shart va xushmuomala iltimos («Ich hätte gern...»). Konjunktiv I — birovning gapini yetkazish (Indirekte Rede)!",
          "voiceScriptUz": "Der Konjunktiv (Mayl turlari: Indikativ vs Konjunktiv I va Konjunktiv II). S. Saidov darsligi bo'yicha: Indikativ — haqiqat. Konjunktiv II — orzu, nereal shart va xushmuomala iltimos («Ich hätte gern...»). Konjunktiv I — birovning gapini yetkazish (Indirekte Rede)!",
          "voiceScriptDe": "Ich wäre jetzt gern am Meer."
        },
        "vocabulary": [
          {
            "word": "hätte",
            "article": "",
            "plural": "haben → Konjunktiv II",
            "uz": "bo'lardi / xohlardim",
            "example": "Ich hätte gern einen Tee."
          },
          {
            "word": "wäre",
            "article": "",
            "plural": "sein → Konjunktiv II",
            "uz": "bo'lar edi",
            "example": "Das wäre wunderbar!"
          },
          {
            "word": "könnte",
            "article": "",
            "plural": "können → Konjunktiv II",
            "uz": "qila olar edi",
            "example": "Könnten Sie langsamer sprechen?"
          },
          {
            "word": "würde",
            "article": "",
            "plural": "werden → Konjunktiv II",
            "uz": "-ar edim",
            "example": "Ich würde gern kommen."
          },
          {
            "word": "sei",
            "article": "",
            "plural": "sein → Konjunktiv I",
            "uz": "ekan / emish",
            "example": "Er meint, es sei kalt."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "Restoranda xushmuomala buyurtma qaysi?",
              "options": [
                "Ich will Kaffee.",
                "Ich hätte gern einen Kaffee.",
                "Ich habe Kaffee."
              ],
              "ans": 1,
              "explain": "Konjunktiv II («Ich hätte gern...») xushmuomala shakl!"
            },
            {
              "prompt": "«Wenn ich ein Vogel ___, würde ich fliegen.» (orzu)",
              "options": [
                "bin",
                "war",
                "wäre"
              ],
              "ans": 2,
              "explain": "Nereal orzu = Konjunktiv II: wäre!"
            },
            {
              "prompt": "«Er sagt, er ___ krank.» (o'zga gap — Konjunktiv I)",
              "options": [
                "ist",
                "wäre",
                "sei"
              ],
              "ans": 2,
              "explain": "sein → Konjunktiv I 3-shaxsda «sei»!"
            },
            {
              "prompt": "Konjunktiv II nimani bildirmaydi?",
              "options": [
                "Orzu va xayolni",
                "Xushmuomala iltimosni",
                "Aniq o'tgan tarixiy faktni"
              ],
              "ans": 2,
              "explain": "Aniq fakt bu Indikativ."
            }
          ],
          "puzzle": {
            "uz": "Men bir chashka ko'k choy xohlardim",
            "target": "Ich hätte gern eine Tasse grünen Tee.",
            "words": [
              "gern",
              "hätte",
              "eine",
              "Tasse",
              "grünen",
              "Tee.",
              "Ich"
            ],
            "explanation": "Xushmuomala istakda «Ich hätte gern (+ Akkusativ)» qo'llanadi."
          },
          "gapFill": {
            "sentence": "______ Sie mir bitte den Weg zum Bahnhof zeigen?",
            "options": [
              "Konnten",
              "Können",
              "Könnten",
              "Werden"
            ],
            "correct": 2,
            "explanation": "Xushmuomala iltimosda Konjunktiv II («Könnten Sie...?») ishlatiladi."
          },
          "dialog": {
            "titleUz": "Kafeda va orzular",
            "speakerDe": "Was hätten Sie gern und was würden Sie am Wochenende gern machen?",
            "speakerUz": "Nima xohlardingiz va dam olish kunlari nima qilishni yoqtirardingiz?",
            "taskUz": "«Ich hätte gern ...» yoki «Ich würde gern ...» bilan javob yozing.",
            "sampleDe": "Ich hätte gern einen heißen Tee und würde gern im Park spazieren gehen."
          },
          "writingPrompt": {
            "uz": "«Bu juda ajoyib bo'lar edi» gapini «wäre» (Konjunktiv II) bilan yozing.",
            "hint": "Das + wäre + wunderbar / toll / super.",
            "sampleDe": "Das wäre wirklich wunderbar!"
          }
        },
        "questions": [
          {
            "q": "Xushmuomala iltimosda qaysi shakl eng to'g'ri?",
            "opts": [
              "Mach das Fenster auf!",
              "Könntest du bitte das Fenster aufmachen?",
              "Du machst das Fenster auf.",
              "Er macht es."
            ],
            "ans": 1,
            "hint": "Konjunktiv II: Könntest / Würdest..."
          },
          {
            "q": "Konjunktiv I asosan qayerda qo'llanadi?",
            "opts": [
              "Buyruq berishda",
              "O'zga gapni (Indirekte Rede) yetkazishda",
              "Sanashda",
              "Kelishikda"
            ],
            "ans": 1,
            "hint": "Yangilik va birovning gapini yetkazishda."
          },
          {
            "q": "«Das ___ sehr nett von dir!» (bo'lar edi)",
            "opts": [
              "ist",
              "war",
              "wäre",
              "sei"
            ],
            "ans": 2,
            "hint": "sein → Konjunktiv II: wäre."
          },
          {
            "q": "«ich» shaxsida «haben» ning Konjunktiv II shakli:",
            "opts": [
              "habe",
              "hatte",
              "hätte",
              "hättest"
            ],
            "ans": 2,
            "hint": "ich hätte (umlaut bilan!)."
          },
          {
            "q": "«Ich ___ dir gern helfen, aber ich habe keine Zeit.»",
            "opts": [
              "würde",
              "werde",
              "wurde",
              "worden"
            ],
            "ans": 0,
            "hint": "Nereal istak: Ich würde ... helfen."
          }
        ]
      },
      {
        "id": 13,
        "globalId": "B1_13",
        "level": "B1",
        "title": "Bildung der einfachen Zeitformen des Konjunktivs",
        "titleUz": "Konjunktivning sodda shakllarini yasash: Präteritum + Umlaut / würde",
        "icon": "🔨",
        "color": "#0284c7",
        "xp": 60,
        "saidovRef": {
          "section": "§ 37. Bildung der einfachen Konjunktivformen",
          "summary": "Konjunktiv I: fe'l o'zagi + `-e, -est, -e, -en, -et, -en`. Konjunktiv II: Präteritumga UMLAUT (a→ä, o→ö, u→ü) + `-e`! Kuchsiz fe'llarda esa aniq bo'lishi uchun «würde + Infinitiv» ishlatiladi!",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Bildung der einfachen Zeitformen des Konjunktivs",
          "subtitleUz": "Konjunktivning sodda shakllarini yasash: Präteritum + Umlaut / würde",
          "tableHeaders": [
            "Fe'l (Infinitiv)",
            "Präteritum",
            "Konjunktiv II (sodda)",
            "Amalda eng ko'p qo'llanishi"
          ],
          "tableRows": [
            [
              "sein / haben",
              "war / hatte",
              "ich wäre / ich hätte",
              "HAR DOIM sodda shakli ishlatiladi!"
            ],
            [
              "werden / müssen / können",
              "wurde / musste / konnte",
              "ich würde / müsste / könnte",
              "HAR DOIM modal umlautli shakli ishlatiladi!"
            ],
            [
              "kommen / gehen / geben",
              "kam / ging / gab",
              "ich käme / ginge / gäbe",
              "Yozmada «käme», nutqda «würde kommen»"
            ],
            [
              "kaufen / machen (kuchsiz!)",
              "kaufte / machte",
              "ich kaufte (Ind. bilan bir xil!)",
              "Farq yo'qligi uchun «ich würde kaufen» olinadi!"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Qachon «würde + Infinitiv», qachon sodda Konjunktiv II?",
              "color": "#0284c7",
              "formula": "sein, haben, werden, modal fe'llar → wäre, hätte, müsste, könnte | Kuchsiz fe'llar → würde + Infinitiv!",
              "explanation": "S. Saidov kitobida bu oltin qoida aniq berilgan: kuchsiz fe'lda «ich lernte» ham Präteritum, ham Konjunktiv II bo'lib qoladi — farq bilinmaydi! Shuning uchun «ich würde lernen» deb aytiladi. Lekin «ich wäre, ich hätte, ich könnte» o'zlari aniq bo'lgani uchun «würde haben» EMAS, «hätte» deyiladi!",
              "examples": [
                {
                  "de": "Ich würde ein Haus kaufen (kuchsiz → würde!).",
                  "uz": "Men uy sotib olgan bo'lardim."
                },
                {
                  "de": "Wenn ich mehr Zeit hätte (würde haben emas!).",
                  "uz": "Menda ko'proq vaqt bo'lganda edi."
                }
              ]
            },
            {
              "title": "2. Konjunktiv I yasalishi (barcha fe'lda -e bilan!)",
              "color": "#0284c7",
              "formula": "sein: ich sei, du sei(e)st, er sei | haben: er habe | kommen: er komme",
              "explanation": "Konjunktiv I da 3-shaxs birlikda «-t» BO'LMAYDI, faqat «-e» turadi: «er kommt» (Indikativ) → «er komme» (Konjunktiv I); «er geht» → «er gehe»!",
              "examples": [
                {
                  "de": "Der Arzt sagt, der Patient sei gesund.",
                  "uz": "Shifokor bemor sog'lom ekanini aytmoqda."
                },
                {
                  "de": "Er meint, sie komme später.",
                  "uz": "U keyinroq kelishini aytdi."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 37. Bildung der einfachen Konjunktivformen): Konjunktiv I: fe'l o'zagi + `-e, -est, -e, -en, -et, -en`. Konjunktiv II: Präteritumga UMLAUT (a→ä, o→ö, u→ü) + `-e`! Kuchsiz fe'llarda esa aniq bo'lishi uchun «würde + Infinitiv» ishlatiladi!",
          "voiceScriptUz": "Bildung der einfachen Zeitformen des Konjunktivs (Konjunktivning sodda shakllarini yasash: Präteritum + Umlaut / würde). S. Saidov darsligi bo'yicha: Konjunktiv I: fe'l o'zagi + `-e, -est, -e, -en, -et, -en`. Konjunktiv II: Präteritumga UMLAUT (a→ä, o→ö, u→ü) + `-e`! Kuchsiz fe'llarda esa aniq bo'lishi uchun «würde + Infinitiv» ishlatiladi!",
          "voiceScriptDe": "Ich würde ein Haus kaufen (kuchsiz → würde!)."
        },
        "vocabulary": [
          {
            "word": "wäre / hätte",
            "article": "",
            "plural": "sein / haben Konj. II",
            "uz": "bo'lardi / ega bo'lardi",
            "example": "Wäre er nur hier!"
          },
          {
            "word": "müsste / dürfte",
            "article": "",
            "plural": "müssen / dürfen Konj. II",
            "uz": "kerak bo'lardi / mumkin bo'lardi",
            "example": "Du müsstest mehr schlafen."
          },
          {
            "word": "käme / gäbe",
            "article": "",
            "plural": "kommen / geben Konj. II",
            "uz": "kelardi / berardi",
            "example": "Es gäbe keine Probleme."
          },
          {
            "word": "würde + Inf.",
            "article": "",
            "plural": "Konjunktiv II muqobili",
            "uz": "-ar edi",
            "example": "Ich würde das sofort machen."
          },
          {
            "word": "komme / habe",
            "article": "",
            "plural": "3-shaxs Konjunktiv I",
            "uz": "kelar emish / bor emish",
            "example": "Sie sagt, sie habe Fieber."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«kommen» fe'lining 3-shaxs birlik Konjunktiv II shakli:",
              "options": [
                "komme",
                "kam",
                "käme"
              ],
              "ans": 2,
              "explain": "Präteritum «kam» + umlaut + -e = käme!"
            },
            {
              "prompt": "Kuchsiz «arbeiten» fe'lidan nutqda qaysi Konjunktiv II ma'qul?",
              "options": [
                "ich arbeitete",
                "ich würde arbeiten",
                "ich ärbeitete"
              ],
              "ans": 1,
              "explain": "Präteritum bilan bir xil bo'lgani uchun: ich würde arbeiten."
            },
            {
              "prompt": "«er haben» ning Konjunktiv I shakli:",
              "options": [
                "er hat",
                "er habe",
                "er hätte"
              ],
              "ans": 1,
              "explain": "Konjunktiv I 3-shaxsda -t tushib «-e» qoladi: er habe!"
            },
            {
              "prompt": "«müssen» Konjunktiv II shakli (umlaut bormi?):",
              "options": [
                "musste",
                "müsste",
                "müsse"
              ],
              "ans": 1,
              "explain": "müssen, können, dürfen Konjunktiv II da umlaut oladi: müsste!"
            }
          ],
          "puzzle": {
            "uz": "Vaqtim bo'lsa men seni tez-tez ko'rgani kelardim",
            "target": "Wenn ich Zeit hätte, würde ich dich oft besuchen.",
            "words": [
              "Zeit",
              "ich",
              "hätte,",
              "würde",
              "ich",
              "dich",
              "oft",
              "besuchen.",
              "Wenn"
            ],
            "explanation": "«haben» → «hätte», kuchsiz «besuchen» → «würde ... besuchen»."
          },
          "gapFill": {
            "sentence": "Ohne deine Hilfe ______ ich diese Aufgabe allein nicht lösen.",
            "options": [
              "konnte",
              "könnte",
              "kann",
              "käme"
            ],
            "correct": 1,
            "explanation": "Nereal vaziyatda modal fe'l umlautli Konjunktiv II shaklida: könnte!"
          },
          "dialog": {
            "titleUz": "Maslahat va orzu",
            "speakerDe": "Was würdest du tun, wenn du eine Woche Urlaub hättest?",
            "speakerUz": "Bir hafta ta'tiling bo'lganida nima qilgan bo'larding?",
            "taskUz": "«Wenn ich Urlaub hätte, würde ich ... (+ Infinitiv)» bilan javob yozing.",
            "sampleDe": "Wenn ich eine Woche Urlaub hätte, würde ich in die Berge fahren."
          },
          "writingPrompt": {
            "uz": "«Men sening o'rningda ko'proq o'qirdim» (An deiner Stelle würde ich...) gapini yozing.",
            "hint": "An deiner Stelle + würde + ich + mehr lernen.",
            "sampleDe": "An deiner Stelle würde ich mehr Deutsch lernen."
          }
        },
        "questions": [
          {
            "q": "Kuchsiz fe'lda Konjunktiv II o'rniga nega «würde + Infinitiv» ishlatiladi?",
            "opts": [
              "Chunki sodda Konjunktiv Präteritum bilan bir xil chiqadi",
              "Qisqa bo'lgani uchun",
              "Chunki modal fe'l",
              "Xato emas"
            ],
            "ans": 0,
            "hint": "Masalan «machte» ikkala maylda ham bir xil."
          },
          {
            "q": "«geben» (es gibt) ning Konjunktiv II shakli:",
            "opts": [
              "es gab",
              "es gäbe",
              "es gebe",
              "es gebte"
            ],
            "ans": 1,
            "hint": "gab + umlaut + -e = es gäbe!"
          },
          {
            "q": "«sein» ning 3-shaxs birlik Konjunktiv I shakli:",
            "opts": [
              "ist",
              "wäre",
              "sei",
              "würde sein"
            ],
            "ans": 2,
            "hint": "er/sie/es sei."
          },
          {
            "q": "«sollen» va «wollen» fe'llari Konjunktiv II da umlaut OLADIMI?",
            "opts": [
              "Ha (söllte)",
              "Yo'q (sollte, wollte — umlautsiz!)",
              "Faqat ich da",
              "Ha (wöllte)"
            ],
            "ans": 1,
            "hint": "sollen va wollen umlaut olmaydi!"
          },
          {
            "q": "«Wenn ich du ___, ginge ich sofort.»",
            "opts": [
              "bin",
              "war",
              "wäre",
              "sei"
            ],
            "ans": 2,
            "hint": "Wenn ich du wäre (sening o'rningda bo'lsam)!"
          }
        ]
      },
      {
        "id": 14,
        "globalId": "B1_14",
        "level": "B1",
        "title": "Bildung der zusammengesetzten Zeitformen des Konjunktivs",
        "titleUz": "O'tgan zamon Konjunktivi (amalga oshmagan): hätte / wäre + Partizip II",
        "icon": "🕰️",
        "color": "#0ea5e9",
        "xp": 60,
        "saidovRef": {
          "section": "§ 38. Plusquamperfekt Konjunktiv (Zusammengesetzte Formen)",
          "summary": "O'tmishda AMALGA OSHMAY QOLGAN ish/pushaymonlikni aytishda: «hätte» yoki «wäre» + Partizip II! Buni o'tmishga qaytib tuzatib bo'lmaydi («...qilgan bo'lardim»).",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Bildung der zusammengesetzten Zeitformen des Konjunktivs",
          "subtitleUz": "O'tgan zamon Konjunktivi (amalga oshmagan): hätte / wäre + Partizip II",
          "tableHeaders": [
            "Yordamchi fe'l",
            "Formula",
            "Misol gap",
            "Tarjimasi"
          ],
          "tableRows": [
            [
              "haben guruhi",
              "hätte / hättest / hätten + Partizip II",
              "Ich hätte das Buch gern gelesen.",
              "Kitobni bajonidil o'qigan bo'lardim (lekin o'qimadim)."
            ],
            [
              "sein guruhi (harakat)",
              "wäre / wärst / wären + Partizip II",
              "Wir wären pünktlich gekommen.",
              "O'z vaqtida kelgan bo'lardik (lekin kechikdik)."
            ],
            [
              "Modal fe'l o'tgan Konj.!",
              "hätte + Infinitiv + Modal-Infinitiv!",
              "Du hättest mehr lernen müssen!",
              "Ko'proq o'qishing KERAK EDI (tepadagi qoidaga diqqat!)."
            ],
            [
              "Passiv o'tgan Konj.",
              "wäre + Partizip II + worden",
              "Das Haus wäre fast verkauft worden.",
              "Uy deyarli sotilib ketgan bo'lardi."
            ]
          ],
          "ruleSections": [
            {
              "title": "1. O'tmish sharti: «hätte / wäre + Partizip II»",
              "color": "#0ea5e9",
              "formula": "Kecha / O'tmishda bo'lmagan narsa → faqat hätte/wäre + P.II (would have done)!",
              "explanation": "S. Saidov bu shaklning hozirgi Konjunktiv II bilan farqini aniq ajratadi: «Wenn ich Zeit hätte...» (HOZIR vaqtim bo'lsa) ↔ «Wenn ich gestern Zeit gehabt hätte...» (KECHA vaqtim bo'lganida edi)!",
              "examples": [
                {
                  "de": "Wenn du mich angerufen hättest, hätte ich dir geholfen.",
                  "uz": "Kecha qo'ng'iroq qilganingda, yordam bergan bo'lardim."
                },
                {
                  "de": "Beinahe wäre ich hingefallen!",
                  "uz": "Deyarli yiqilib tushishimga sal qoldi (wäre hingefallen)!"
                }
              ]
            },
            {
              "title": "2. Modal fe'l bilan «hätte ... müssen / können» (Ikki Infinitiv!)",
              "color": "#0ea5e9",
              "formula": "hätte (2-o'rinda) + ... + Infinitiv + Modal-Infinitiv (oxirida!)",
              "explanation": "«Buni qila olar eding» yoki «aytishing kerak edi» deganda «hättest ... gekonnt» EMAS, balki oxirida ikki Infinitiv turadi: «Du hättest das sagen können / müssen!»",
              "examples": [
                {
                  "de": "Wir hätten früher losfahren sollen.",
                  "uz": "Ertaroq yo'lga chiqishimiz kerak edi."
                },
                {
                  "de": "Er hätte die Prüfung bestehen können.",
                  "uz": "U imtihondan o'ta olar edi."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 38. Plusquamperfekt Konjunktiv (Zusammengesetzte Formen)): O'tmishda AMALGA OSHMAY QOLGAN ish/pushaymonlikni aytishda: «hätte» yoki «wäre» + Partizip II! Buni o'tmishga qaytib tuzatib bo'lmaydi («...qilgan bo'lardim»).",
          "voiceScriptUz": "Bildung der zusammengesetzten Zeitformen des Konjunktivs (O'tgan zamon Konjunktivi (amalga oshmagan): hätte / wäre + Partizip II). S. Saidov darsligi bo'yicha: O'tmishda AMALGA OSHMAY QOLGAN ish/pushaymonlikni aytishda: «hätte» yoki «wäre» + Partizip II! Buni o'tmishga qaytib tuzatib bo'lmaydi («...qilgan bo'lardim»).",
          "voiceScriptDe": "Wenn du mich angerufen hättest, hätte ich dir geholfen."
        },
        "vocabulary": [
          {
            "word": "hätte ... gewusst",
            "article": "",
            "plural": "wissen o'tgan Konj.",
            "uz": "bilgan bo'lardim",
            "example": "Wenn ich das gewusst hätte!"
          },
          {
            "word": "wäre ... geblieben",
            "article": "",
            "plural": "bleiben o'tgan Konj.",
            "uz": "qolgan bo'lardim",
            "example": "Ich wäre länger geblieben."
          },
          {
            "word": "beinahe / fast",
            "article": "",
            "plural": "ravish",
            "uz": "deyarli / sal qoldi",
            "example": "Beinahe hätte ich den Bus verpasst!"
          },
          {
            "word": "hätte ... müssen",
            "article": "",
            "plural": "modal o'tgan Konj.",
            "uz": "kerak edi (qilmadim)",
            "example": "Du hättest fragen müssen."
          },
          {
            "word": "wäre ... passiert",
            "article": "",
            "plural": "passieren o'tgan Konj.",
            "uz": "sodir bo'lgan bo'lardi",
            "example": "Ohne dich wäre nichts passiert."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«Wenn du gestern ___, hättest du ihn gesehen.» (kommen → sein!)",
              "options": [
                "gekommen hättest",
                "gekommen wärst",
                "kamst"
              ],
              "ans": 1,
              "explain": "kommen → sein bilan o'tgan Konjunktiv: gekommen wärst!"
            },
            {
              "prompt": "«Beinahe ___ ich meinen Schlüssel vergessen!» (vergessen → haben)",
              "options": [
                "wäre",
                "hatte",
                "hätte"
              ],
              "ans": 2,
              "explain": "vergessen haben oladi → hätte ... vergessen!"
            },
            {
              "prompt": "«Du hättest mir das früher ___.» (sagen + müssen)",
              "options": [
                "gesagt gemusst",
                "sagen müssen",
                "sagen gemusst"
              ],
              "ans": 1,
              "explain": "Modal fe'l o'tgan Konjunktivida qo'sh Infinitiv: sagen müssen!"
            },
            {
              "prompt": "«Wenn es nicht geregnet hätte, ___ wir gewandert.» (wandern → sein)",
              "options": [
                "hätten",
                "wären",
                "würden"
              ],
              "ans": 1,
              "explain": "wandern (sayohat/yurish) → wären gewandert!"
            }
          ],
          "puzzle": {
            "uz": "Agar buni oldinroq bilganimda boshqacha qilgan bo'lardim",
            "target": "Wenn ich das gewusst hätte, hätte ich es anders gemacht.",
            "words": [
              "das",
              "ich",
              "gewusst",
              "hätte,",
              "hätte",
              "ich",
              "es",
              "anders",
              "gemacht.",
              "Wenn"
            ],
            "explanation": "O'tmish shartida ikki qismda ham «hätte + Partizip II» keladi."
          },
          "gapFill": {
            "sentence": "Ohne deine schnelle Hilfe ______ wir gestern zu spät angekommen.",
            "options": [
              "hätten",
              "wären",
              "würden",
              "sind"
            ],
            "correct": 1,
            "explanation": "«ankommen» harakat fe'li bo'lgani uchun o'tgan zamon Konjunktivi «wären ... angekommen» bo'ladi!"
          },
          "dialog": {
            "titleUz": "Kecha sal qolgan voqea",
            "speakerDe": "Was wäre gestern fast passiert, wenn du nicht aufgepasst hättest?",
            "speakerUz": "Kecha e'tibor bermaganingda nima bo'lishiga sal qolardi?",
            "taskUz": "«Beinahe hätte/wäre ich ... (+ P.II)» bilan javob yozing.",
            "sampleDe": "Beinahe hätte ich gestern meinen Zug verpasst!"
          },
          "writingPrompt": {
            "uz": "«Agar ob-havo yaxshi bo'lganida, biz bog'ga borgan bo'lardik» gapini yozing.",
            "hint": "Wenn das Wetter gut + gewesen wäre, + wären wir in den Park gegangen.",
            "sampleDe": "Wenn das Wetter schön gewesen wäre, wären wir in den Park gegangen."
          }
        },
        "questions": [
          {
            "q": "O'tgan zamon Konjunktivi (amalga oshmagan) qanday yasaladi?",
            "opts": [
              "würde + Infinitiv",
              "hätte / wäre + Partizip II",
              "hatte / war + P.II",
              "sei + P.II"
            ],
            "ans": 1,
            "hint": "hätte / wäre + Partizip II."
          },
          {
            "q": "«Wenn ich es gewusst ___, ___ ich nicht gegangen.»",
            "opts": [
              "hätte / wäre",
              "wäre / hätte",
              "hatte / war",
              "würde / würde"
            ],
            "ans": 0,
            "hint": "wissen → hätte gewusst; gehen → wäre gegangen!"
          },
          {
            "q": "«Er hätte früher ___» (kelishi mumkin edi — kommen + können):",
            "opts": [
              "gekommen gekonnt",
              "kommen können",
              "gekommen können",
              "kommen gekonnt"
            ],
            "ans": 1,
            "hint": "Qo'sh Infinitiv: hätte + kommen + können!"
          },
          {
            "q": "«Sal qoldi» ma'nosida o'tgan Konjunktiv bilan qaysi so'zlar ko'p keladi?",
            "opts": [
              "morgen / bald",
              "fast / beinahe",
              "deshalb / dann",
              "immer"
            ],
            "ans": 1,
            "hint": "fast / beinahe = deyarli (yaxshi hamki bo'lmadi)."
          },
          {
            "q": "«Das Buch ___ gedruckt worden» (o'tgan Passiv Konjunktiv):",
            "opts": [
              "hätte",
              "wäre",
              "würde",
              "hatte"
            ],
            "ans": 1,
            "hint": "Passivda doim «sein» → wäre ... worden!"
          }
        ]
      },
      {
        "id": 15,
        "globalId": "B1_15",
        "level": "B1",
        "title": "Der Gebrauch der Zeitformen des Konjunktivs (Präsens/Perfekt K.I)",
        "titleUz": "Konjunktiv I ning o'zga gapda ishlatilishi (Hozirgi va O'tgan)",
        "icon": "🗞️",
        "color": "#10b981",
        "xp": 60,
        "saidovRef": {
          "section": "§ 39. Die präsentalen Zeitformen des Konjunktivs (K.I)",
          "summary": "Konjunktiv I birovning gapini yetkazishda (Indirekte Rede) zamon munosabatini ko'rsatadi: bir vaqtda → K.I Präsens (er komme/sei); oldin bo'lgan → K.I Perfekt (er habe/sei + P.II)!",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Der Gebrauch der Zeitformen des Konjunktivs (Präsens/Perfekt K.I)",
          "subtitleUz": "Konjunktiv I ning o'zga gapda ishlatilishi (Hozirgi va O'tgan)",
          "tableHeaders": [
            "Vaqti",
            "Indikativ (To'g'ridan-to'g'ri gap)",
            "Konjunktiv I (O'zga gap — Indirekte Rede)"
          ],
          "tableRows": [
            [
              "Bir vaqtda (Präsens K.I)",
              "Er sagt: «Ich habe keine Zeit.»",
              "Er sagt, er habe keine Zeit."
            ],
            [
              "Bir vaqtda (sein → sei)",
              "Sie sagt: «Ich bin sehr müde.»",
              "Sie sagt, sie sei sehr müde."
            ],
            [
              "Oldin bo'lgan (Perfekt K.I!)",
              "Er sagte: «Ich habe das Buch gelesen.»",
              "Er sagte, er habe das Buch gelesen."
            ],
            [
              "Kelajak (Futur K.I)",
              "Sie sagt: «Ich werde morgen kommen.»",
              "Sie sagt, sie werde morgen kommen."
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Bosh gap O'tgan zamonda bo'lsa ham — Konjunktiv zamoni O'ZGARMAYDI!",
              "color": "#10b981",
              "formula": "Er sagte (Präteritum!), er sei krank (K.I Präsens — o'sha payt kasal edi!).",
              "explanation": "S. Saidov ingliz tilidan (Sequence of Tenses) farqni alohida ko'rsatadi: nemischada bosh gap «Er sagte» (o'tgan zamonda) bo'lsa ham, agar ikki ish bir vaqtda bo'lgan bo'lsa K.I Präsens (sei, habe, komme) saqlanadi! O'tmishda tugagan ish uchun esa K.I Perfekt (er habe ... gemacht / er sei ... gefahren) olinadi.",
              "examples": [
                {
                  "de": "Der Zeuge sagte, er kenne den Mann nicht.",
                  "uz": "Guvoh bu kishini tanimasligini aytdi."
                },
                {
                  "de": "Der Reporter berichtete, es habe gestern stark geregnet.",
                  "uz": "Muxbir kecha qattiq yomg'ir yog'ganini xabar qildi."
                }
              ]
            },
            {
              "title": "2. Qachon Konjunktiv I o'rniga Konjunktiv II olinadi?",
              "color": "#10b981",
              "formula": "Agar K.I Indikativ bilan 100% bir xil chiqsa (masalan «sie kommen») → K.II («sie kämen» / «sie würden kommen»)!",
              "explanation": "«Sie sagen, sie haben Zeit» gapida «haben» oddiy Indikativdan farq qilmaydi! Shuning uchun S. Saidov qoidasiga ko'ra o'rniga aniq K.II shakli («sie hätten Zeit») qo'yiladi (buni almashtirish qoidasi — Ersatzregel deyiladi!).",
              "examples": [
                {
                  "de": "Die Schüler sagen, sie hätten (haben emas!) viel gelernt.",
                  "uz": "O'quvchilar ko'p o'rganganliklarini aytishmoqda."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 39. Die präsentalen Zeitformen des Konjunktivs (K.I)): Konjunktiv I birovning gapini yetkazishda (Indirekte Rede) zamon munosabatini ko'rsatadi: bir vaqtda → K.I Präsens (er komme/sei); oldin bo'lgan → K.I Perfekt (er habe/sei + P.II)!",
          "voiceScriptUz": "Der Gebrauch der Zeitformen des Konjunktivs (Präsens/Perfekt K.I) (Konjunktiv I ning o'zga gapda ishlatilishi (Hozirgi va O'tgan)). S. Saidov darsligi bo'yicha: Konjunktiv I birovning gapini yetkazishda (Indirekte Rede) zamon munosabatini ko'rsatadi: bir vaqtda → K.I Präsens (er komme/sei); oldin bo'lgan → K.I Perfekt (er habe/sei + P.II)!",
          "voiceScriptDe": "Der Zeuge sagte, er kenne den Mann nicht."
        },
        "vocabulary": [
          {
            "word": "habe / sei",
            "article": "",
            "plural": "3-shaxs K.I",
            "uz": "bor emish / ekan",
            "example": "Er behauptet, er sei unschuldig."
          },
          {
            "word": "habe ... gemacht",
            "article": "",
            "plural": "Perfekt K.I",
            "uz": "qilgan emish",
            "example": "Sie meint, sie habe alles bezahlt."
          },
          {
            "word": "werde + Inf.",
            "article": "",
            "plural": "Futur K.I",
            "uz": "-ar emish",
            "example": "Er kündigt an, er werde bald reisen."
          },
          {
            "word": "berichten",
            "article": "",
            "plural": "berichtet, berichtete",
            "uz": "xabar bermoq",
            "example": "Die Zeitung berichtet, der Preis steige."
          },
          {
            "word": "behaupten",
            "article": "",
            "plural": "behauptet, behauptete",
            "uz": "da'vo qilmoq",
            "example": "Er behauptet, er wisse nichts."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«Karim sagt: Ich bin krank.» → Indirekte Rede:",
              "options": [
                "Karim sagt, er ist krank.",
                "Karim sagt, er sei krank.",
                "Karim sagt, er sein krank."
              ],
              "ans": 1,
              "explain": "sein → 3-shaxs Konjunktiv I: er sei!"
            },
            {
              "prompt": "«Sie sagte: Ich habe gearbeitet.» → O'zga gapda:",
              "options": [
                "Sie sagte, sie hätte gearbeitet.",
                "Sie sagte, sie habe gearbeitet.",
                "Sie sagte, sie hatte gearbeitet."
              ],
              "ans": 1,
              "explain": "Oldingi ish K.I Perfekt: sie habe gearbeitet!"
            },
            {
              "prompt": "Nega «Sie sagen, sie hätten keine Zeit» da «hätten» ishlatildi?",
              "options": [
                "Xato",
                "«sie haben» Indikativ bilan bir xil bo'lgani uchun K.II ga almashtirildi",
                "Orzu bo'lgani uchun"
              ],
              "ans": 1,
              "explain": "Ersatzregel: K.I == Indikativ bo'lsa K.II olinadi!"
            },
            {
              "prompt": "«Er meint: Ich werde das prüfen.» → Indirekte Rede:",
              "options": [
                "Er meint, er wird das prüfen.",
                "Er meint, er werde das prüfen.",
                "Er meint, er wurde das prüfen."
              ],
              "ans": 1,
              "explain": "werden 3-shaxs K.I: er werde!"
            }
          ],
          "puzzle": {
            "uz": "Shifokor bemor yaxshi uxlaganini aytdi",
            "target": "Der Arzt sagte, der Patient habe gut geschlafen.",
            "words": [
              "sagte,",
              "Arzt",
              "der",
              "Patient",
              "habe",
              "gut",
              "geschlafen.",
              "Der"
            ],
            "explanation": "Oldin sodir bo'lgan harakat → Konjunktiv I Perfekt: habe gut geschlafen."
          },
          "gapFill": {
            "sentence": "Die Lehrerin erklärte uns, die Prüfung ______ gar nicht so schwer.",
            "options": [
              "ist",
              "sei",
              "bist",
              "seien"
            ],
            "correct": 1,
            "explanation": "O'zga gapda «die Prüfung» (3-shaxs birlik) bilan Konjunktiv I: sei!"
          },
          "dialog": {
            "titleUz": "Yangilikni yetkazish",
            "speakerDe": "Was hat dein Freund gestern über die Prüfung gesagt?",
            "speakerUz": "Kecha do'sting imtihon haqida nima dedi?",
            "taskUz": "«Er sagte, die Prüfung sei ...» (yoki «er habe ...») deb Konjunktiv I da yozing.",
            "sampleDe": "Er sagte, die Prüfung sei leicht und er habe alles geschrieben."
          },
          "writingPrompt": {
            "uz": "«U aytdiki, u Berlinda yashar ekan» (er wohne in Berlin) gapini Konjunktiv I bilan yozing.",
            "hint": "Er sagt, + er wohne (yoki dass er ... wohne).",
            "sampleDe": "Er sagt, er wohne schon lange in Berlin."
          }
        },
        "questions": [
          {
            "q": "«Sie sagt: Ich komme morgen.» — eng to'g'ri Konjunktiv I:",
            "opts": [
              "Sie sagt, sie kommt morgen.",
              "Sie sagt, sie komme morgen.",
              "Sie sagt, sie kam morgen.",
              "Sie sagt, sie kommtet morgen."
            ],
            "ans": 1,
            "hint": "3-shaxs K.I: o'zak + -e → sie komme."
          },
          {
            "q": "Bosh gap «Er erzählte» (o'tgan) bo'lsa ham, bir vaqtdagi ish uchun qaysi shakl olinadi?",
            "opts": [
              "Faqat Plusquamperfekt",
              "Konjunktiv I Präsens (er sei/habe/komme)",
              "Buyruq",
              "Futur II"
            ],
            "ans": 1,
            "hint": "Nemis tilida bosh gap zamoni ergash Konjunktivni orqaga surmaydi!"
          },
          {
            "q": "«Die Kinder sagten, sie ___ Hunger.» (haben — ko'plik!)",
            "opts": [
              "haben",
              "habe",
              "hätten",
              "habt"
            ],
            "ans": 2,
            "hint": "«sie haben» Indikativ bilan bir xil → K.II: sie hätten!"
          },
          {
            "q": "«Er behauptete, er ___ den Brief schon gestern abgeschickt.»",
            "opts": [
              "habe",
              "hat",
              "ist",
              "wäre"
            ],
            "ans": 0,
            "hint": "abschicken → haben → K.I Perfekt: habe ... abgeschickt."
          },
          {
            "q": "Konjunktiv I Perfekt nimani bildiradi?",
            "opts": [
              "Hozirgi holatni",
              "O'zga gapdagi TUGAGAN o'tgan ishni",
              "Kelajakni",
              "Shartni"
            ],
            "ans": 1,
            "hint": "Birovning gapidagi oldingi/o'tgan voqeani."
          }
        ]
      },
      {
        "id": 16,
        "globalId": "B1_16",
        "level": "B1",
        "title": "Die präteritalen Zeitformen des Konjunktivs",
        "titleUz": "Shart va nereal qiyosda Konjunktiv II: wenn ..., als ob ...",
        "icon": "💭",
        "color": "#8b5cf6",
        "xp": 60,
        "saidovRef": {
          "section": "§ 40. Die präteritalen Zeitformen des Konjunktivs",
          "summary": "Nereal shart (Wenn ... hätte/wäre), xohish (Wenn ... doch nur!) va nereal o'xshatish (als ob ... wäre/hätte — «go'yo ...dek») da faqat Konjunktiv II ishlatiladi!",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Die präteritalen Zeitformen des Konjunktivs",
          "subtitleUz": "Shart va nereal qiyosda Konjunktiv II: wenn ..., als ob ...",
          "tableHeaders": [
            "Tuzilma",
            "Bog'lovchi / Qoida",
            "Misol gap",
            "Tarjimasi"
          ],
          "tableRows": [
            [
              "Nereal shart (Hozir)",
              "Wenn + K.II ..., (so) K.II / würde ...",
              "Wenn ich Flügel hätte, flöge ich.",
              "Qanotim bo'lsa, uchardim."
            ],
            [
              "«Wenn» siz shart!",
              "Fe'l 1-o'ringa chiqadi! (K.II ... , so ...)",
              "Hätte ich Zeit, käme ich zu dir.",
              "Vaqtim bo'lsa edi, oldingga kelardim."
            ],
            [
              "Nereal istak",
              "Wenn ... doch / nur + K.II + !",
              "Wenn er doch pünktlich käme!",
              "Qaniydi u o'z vaqtida kelsa!"
            ],
            [
              "Nereal o'xshatish",
              "als ob + ... + K.II (oxirida!)",
              "Er tut so, als ob er alles wüsste.",
              "U o'zini hamma narsani biladigandek tutadi."
            ]
          ],
          "ruleSections": [
            {
              "title": "1. «Wenn» li va «Wenn» siz shart gaplar!",
              "color": "#8b5cf6",
              "formula": "Wenn ich reich wäre, ... ↔ Wäre ich reich, ... (so würde ich ...)",
              "explanation": "S. Saidov bu chiroyli uslubni alohida mashq qildiradi: agar «Wenn» tushirib qoldirilsa, Konjunktiv II fe'li gapning 1-o'rniga chiqadi va bosh gap «so» yoki fe'l bilan boshlanadi!",
              "examples": [
                {
                  "de": "Hättest du mehr geübt, hättest du gewonnen.",
                  "uz": "Ko'proq mashq qilganingda, yutgan bo'larding."
                },
                {
                  "de": "Wenn es nicht so kalt wäre, gingen wir schwimmen.",
                  "uz": "Shunchalik sovuq bo'lmaganida suzishga borardik."
                }
              ]
            },
            {
              "title": "2. «als ob» (go'yoki ...dek) tuzilmasida fe'l oxirida K.II!",
              "color": "#8b5cf6",
              "formula": "Er sieht aus, als ob er nicht geschlafen hätte.",
              "explanation": "«als ob» dan keyin xuddi oddiy ergash gapdek tuslangan Konjunktiv II («wäre», «hätte», «wüsste», «könnte») gapning oxiriga ketadi! Agar «ob» tushib «als» yakka kelsa, fe'l darhol «als» dan keyin keladi: «als hätte er nicht geschlafen»!",
              "examples": [
                {
                  "de": "Sie spricht Deutsch, als ob sie in Berlin geboren wäre.",
                  "uz": "U xuddi Berlinda tug'ilgandek nemischa gapiradi."
                },
                {
                  "de": "Tu nicht so, als wüsstest du nichts!",
                  "uz": "Go'yo hech narsa bilmaydigandek o'zingni tutma (als + fe'l!)."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 40. Die präteritalen Zeitformen des Konjunktivs): Nereal shart (Wenn ... hätte/wäre), xohish (Wenn ... doch nur!) va nereal o'xshatish (als ob ... wäre/hätte — «go'yo ...dek») da faqat Konjunktiv II ishlatiladi!",
          "voiceScriptUz": "Die präteritalen Zeitformen des Konjunktivs (Shart va nereal qiyosda Konjunktiv II: wenn ..., als ob ...). S. Saidov darsligi bo'yicha: Nereal shart (Wenn ... hätte/wäre), xohish (Wenn ... doch nur!) va nereal o'xshatish (als ob ... wäre/hätte — «go'yo ...dek») da faqat Konjunktiv II ishlatiladi!",
          "voiceScriptDe": "Hättest du mehr geübt, hättest du gewonnen."
        },
        "vocabulary": [
          {
            "word": "als ob",
            "article": "",
            "plural": "ergash bog'lovchi (+K.II)",
            "uz": "go'yo ...-dek",
            "example": "Er tut, als ob er der Chef wäre."
          },
          {
            "word": "wüsste",
            "article": "",
            "plural": "wissen → K.II",
            "uz": "bilardi / bilgandek",
            "example": "Wenn ich die Antwort wüsste!"
          },
          {
            "word": "doch / nur",
            "article": "",
            "plural": "istak kuchaytiruvchi",
            "uz": "qaniydi",
            "example": "Wäre doch schon Sommer!"
          },
          {
            "word": "so (shartda)",
            "article": "",
            "plural": "bosh gap boshida",
            "uz": "u holda",
            "example": "Wäre er hier, so hülfe er uns."
          },
          {
            "word": "fast / beinahe",
            "article": "",
            "plural": "natija yaqinligi",
            "uz": "sal qolishiga",
            "example": "Er fiel fast hin."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«___ ich viel Geld hätte, würde ich ein Haus bauen.»",
              "options": [
                "Ob",
                "Wenn",
                "Als"
              ],
              "ans": 1,
              "explain": "Shart gap: Wenn ... hätte."
            },
            {
              "prompt": "«Wäre ich doch jünger!» — bu yerda nega «wenn» yo'q?",
              "options": [
                "Xato",
                "Wenn tushsa K.II fe'li 1-o'ringa chiqadi (istak/shart)",
                "Indikativ"
              ],
              "ans": 1,
              "explain": "K.II 1-o'rinda → kuchli istak/shart."
            },
            {
              "prompt": "«Er tut so, als ob er sehr reich ___.»",
              "options": [
                "ist",
                "war",
                "wäre"
              ],
              "ans": 2,
              "explain": "«als ob» nereal qiyoslashda Konjunktiv II: wäre!"
            },
            {
              "prompt": "«Sie sprach, ___ sie eine Königin wäre.» (als ob bilan bir xil)",
              "options": [
                "weil",
                "als ob",
                "damit"
              ],
              "ans": 1,
              "explain": "als ob = go'yoki ...dek."
            }
          ],
          "puzzle": {
            "uz": "U o'zini xuddi hamma narsani biladigandek tutadi",
            "target": "Er tut so, als ob er alles wüsste.",
            "words": [
              "so,",
              "tut",
              "als",
              "ob",
              "er",
              "alles",
              "wüsste.",
              "Er"
            ],
            "explanation": "«als ob» dan keyin «wüsste» (wissen ning K.II shakli) gap oxirida keladi."
          },
          "gapFill": {
            "sentence": "______ ich doch gestern nicht so spät ins Bett gegangen!",
            "options": [
              "Wäre",
              "Hätte",
              "Bin",
              "Würde"
            ],
            "correct": 0,
            "explanation": "«ins Bett gehen» harakat fe'li + «Wenn» siz istak → 1-o'rinda «Wäre»!"
          },
          "dialog": {
            "titleUz": "Tasavvur va orzu",
            "speakerDe": "Was würdest du tun, als ob du schon perfekt Deutsch könntest?",
            "speakerUz": "Go'yo nemis tilini mukammal biladigandek o'zingni tutib, nima qilarding?",
            "taskUz": "«Wenn ich ... könnte, würde ich ...» yoki «Ich würde so sprechen, als ob ...» bilan yozing.",
            "sampleDe": "Wenn ich perfekt Deutsch könnte, würde ich als Übersetzer arbeiten."
          },
          "writingPrompt": {
            "uz": "«Qaniydi hozir ta'til bo'lsa!» (Wäre doch...!) yoki «Wenn ... wäre!» gapini yozing.",
            "hint": "Wenn doch jetzt schon Ferien wären!",
            "sampleDe": "Wären doch jetzt schon die Sommerferien!"
          }
        },
        "questions": [
          {
            "q": "«als ob» bog'lovchisi nimani bildiradi?",
            "opts": [
              "Sababni",
              "Vaqtni",
              "Nereal o'xshatishni («go'yoki»)",
              "Maqsadni"
            ],
            "ans": 2,
            "hint": "als ob = go'yoki (+ Konjunktiv II)."
          },
          {
            "q": "Agar shart gapda «wenn» tushib qolsa, fe'l qayerda turadi?",
            "opts": [
              "Gap oxirida",
              "1-o'rinda",
              "3-o'rinda",
              "Tushib ketadi"
            ],
            "ans": 1,
            "hint": "Hätte ich..., Wäre ich... (1-o'rinda)."
          },
          {
            "q": "«Er lacht, als ob nichts passiert ___.»",
            "opts": [
              "ist",
              "war",
              "wäre",
              "sei"
            ],
            "ans": 2,
            "hint": "O'tmishda bo'lmagandek → wäre passiert (K.II)."
          },
          {
            "q": "«wissen» fe'lining Konjunktiv II shakli:",
            "opts": [
              "wusste",
              "wüsste",
              "wisse",
              "würde gewusst"
            ],
            "ans": 1,
            "hint": "wusste + umlaut = wüsste!"
          },
          {
            "q": "Nereal istakni qaysi zarra bilan kuchaytiramiz?",
            "opts": [
              "nicht",
              "doch / nur",
              "aber",
              "denn"
            ],
            "ans": 1,
            "hint": "Wenn ich doch nur ... hätte!"
          }
        ]
      },
      {
        "id": 17,
        "globalId": "B1_17",
        "level": "B1",
        "title": "Die Präpositionen mit dem Genitiv",
        "titleUz": "Genitiv talab qiluvchi predloglar: während, wegen, trotz, statt",
        "icon": "⚖️",
        "color": "#0284c7",
        "xp": 60,
        "saidovRef": {
          "section": "§ 41. Präpositionen mit dem Genitiv",
          "summary": "4 ta eng asosiy predlog DOIM GENITIV (des/der) talab qiladi: «während» (davomida), «wegen» (sababli), «trotz» (-ga qaramay), «(an)statt» (o'rniga)!",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Die Präpositionen mit dem Genitiv",
          "subtitleUz": "Genitiv talab qiluvchi predloglar: während, wegen, trotz, statt",
          "tableHeaders": [
            "Predlog",
            "Ma'nosi",
            "Misol gap",
            "Genitiv o'zgarishi"
          ],
          "tableRows": [
            [
              "während (+Gen)",
              "davomida (paytda)",
              "Während des Unterrichts sprechen wir Deutsch.",
              "der Unterricht → des Unterrichts"
            ],
            [
              "wegen (+Gen)",
              "sababli / tufayli",
              "Wegen des starken Regens bleiben wir hier.",
              "der Regen → des Regens"
            ],
            [
              "trotz (+Gen)",
              "-ga qaramay (qarama-qarshi)",
              "Trotz der Kälte gehen wir spazieren.",
              "die Kälte → der Kälte"
            ],
            [
              "(an)statt (+Gen)",
              "o'rniga",
              "Statt eines Briefes schrieb er eine E-Mail.",
              "ein Brief → eines Briefes"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Eslab qolish: «Wä-We-Tro-St» + Genitiv (des / der / eines / einer)",
              "color": "#0284c7",
              "formula": "der/das → des ...-(e)s | die / Ko'plik → der!",
              "explanation": "S. Saidov darsligida ushbu 4 predlogdan keyingi otning albatta Genitivga o'tishi mashq qilinadi: «während des Sommers» (yoz davomida), «wegen der Prüfung» (imtihon tufayli), «trotz des Lärms» (shovqinga qaramay)!",
              "examples": [
                {
                  "de": "Während der Ferien besuche ich meine Oma.",
                  "uz": "Ta'til davomida buvimnikiga boraman (die Ferien ko'plik → der Ferien!)."
                },
                {
                  "de": "Wegen meiner Arbeit habe ich wenig Zeit.",
                  "uz": "Ishim sababli vaqtim kam (die Arbeit → meiner Arbeit)."
                }
              ]
            },
            {
              "title": "2. E'tibor: Ko'plik va «-s» yo'qligi!",
              "color": "#0284c7",
              "formula": "trotz meiner Fehler / wegen vieler Probleme (Ko'plikda «-s» yo'q, faqat «der/meiner»!)",
              "explanation": "Ko'plikda «während der Tage», «wegen der Kinder» shakllarida ot oxiriga «-s» qo'yilmaydi; «-s/-es» faqat birlikdagi erkak va o'rta jinsda qo'shiladi!",
              "examples": [
                {
                  "de": "Trotz vieler Schwierigkeiten hat er es geschafft.",
                  "uz": "Ko'p qiyinchiliklarga qaramay u buni uddaladi."
                },
                {
                  "de": "Statt des Tees trinke ich Wasser.",
                  "uz": "Choy o'rniga suv ichaman."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 41. Präpositionen mit dem Genitiv): 4 ta eng asosiy predlog DOIM GENITIV (des/der) talab qiladi: «während» (davomida), «wegen» (sababli), «trotz» (-ga qaramay), «(an)statt» (o'rniga)!",
          "voiceScriptUz": "Die Präpositionen mit dem Genitiv (Genitiv talab qiluvchi predloglar: während, wegen, trotz, statt). S. Saidov darsligi bo'yicha: 4 ta eng asosiy predlog DOIM GENITIV (des/der) talab qiladi: «während» (davomida), «wegen» (sababli), «trotz» (-ga qaramay), «(an)statt» (o'rniga)!",
          "voiceScriptDe": "Während der Ferien besuche ich meine Oma."
        },
        "vocabulary": [
          {
            "word": "während (+Gen)",
            "article": "",
            "plural": "vaqt predlogi",
            "uz": "davomida / paytida",
            "example": "Während der Stunde hören wir zu."
          },
          {
            "word": "wegen (+Gen)",
            "article": "",
            "plural": "sabab predlogi",
            "uz": "sababli / tufayli",
            "example": "Wegen des Schnees fährt der Bus langsam."
          },
          {
            "word": "trotz (+Gen)",
            "article": "",
            "plural": "to'siq predlogi",
            "uz": "-ga qaramay",
            "example": "Trotz des Regens sind wir gelaufen."
          },
          {
            "word": "(an)statt (+Gen)",
            "article": "",
            "plural": "almashtirish",
            "uz": "o'rniga",
            "example": "Statt des Buches nahm er das Heft."
          },
          {
            "word": "außerhalb / innerhalb",
            "article": "",
            "plural": "o'rin/vaqt (+Gen)",
            "uz": "tashqarisida / ichida",
            "example": "Innerhalb einer Woche."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«Während ___ Unterrichts (der Unterricht) ist es still.»",
              "options": [
                "dem",
                "den",
                "des"
              ],
              "ans": 2,
              "explain": "während + Genitiv erkak → des Unterrichts!"
            },
            {
              "prompt": "«Trotz ___ schlechten Wetters (das Wetter) fahren wir los.»",
              "options": [
                "das",
                "dem",
                "des"
              ],
              "ans": 2,
              "explain": "trotz + Genitiv o'rta → des schlechten Wetters!"
            },
            {
              "prompt": "«___ der Krankheit konnte er nicht kommen.» (sababli!)",
              "options": [
                "Trotz",
                "Wegen",
                "Statt"
              ],
              "ans": 1,
              "explain": "Sabab bildirishda: Wegen!"
            },
            {
              "prompt": "«___ des Fußballs spielt er heute Schach.» (o'rniga!)",
              "options": [
                "Während",
                "Trotz",
                "Statt"
              ],
              "ans": 2,
              "explain": "O'rniga = Statt (+Genitiv)!"
            }
          ],
          "puzzle": {
            "uz": "Sovuq ob-havoga qaramay biz uzoq sayr qildik",
            "target": "Trotz des kalten Wetters gingen wir lange spazieren.",
            "words": [
              "kalten",
              "des",
              "Wetters",
              "gingen",
              "wir",
              "lange",
              "spazieren.",
              "Trotz"
            ],
            "explanation": "«das kalte Wetter» → Genitivda «des kalten Wetters» (trotz + Genitiv)."
          },
          "gapFill": {
            "sentence": "Wegen ______ starken Windes konnten wir kein Feuer machen.",
            "options": [
              "der",
              "dem",
              "des",
              "den"
            ],
            "correct": 2,
            "explanation": "«der Wind» «wegen» dan keyin Genitivda «des ... Windes» bo'ladi."
          },
          "dialog": {
            "titleUz": "Sabab va qaramaslik",
            "speakerDe": "Was machst du trotz des schlechten Wetters oder während der Ferien?",
            "speakerUz": "Yomon ob-havoga qaramay yoki ta'til davomida nima qilasan?",
            "taskUz": "«Während der Ferien ...» yoki «Trotz des Regens ...» (+Genitiv!) bilan yozing.",
            "sampleDe": "Während der Ferien reise ich gern und lese trotz der Hitze im Garten."
          },
          "writingPrompt": {
            "uz": "«Dars davomida telefon ishlatish mumkin emas» gapini «Während des Unterrichts...» bilan yozing.",
            "hint": "Während des Unterrichts + darf man + kein Handy benutzen.",
            "sampleDe": "Während des Unterrichts darf man kein Handy benutzen."
          }
        },
        "questions": [
          {
            "q": "Qaysi predloglar guruhi GENITIV talab qiladi?",
            "opts": [
              "mit, nach, aus",
              "für, ohne, durch",
              "während, wegen, trotz, statt",
              "in, an, auf"
            ],
            "ans": 2,
            "hint": "Shu 4 ta asosiy predlog Genitiv boshqaradi."
          },
          {
            "q": "«Wegen ___ (die Arbeit) bin ich spät gekommen.»",
            "opts": [
              "der Arbeit",
              "die Arbeit",
              "dem Arbeit",
              "des Arbeits"
            ],
            "ans": 0,
            "hint": "die Arbeit Genitivda: der Arbeit."
          },
          {
            "q": "«Trotz ___ (das Problem — ko'plik!)»:",
            "opts": [
              "des Probleme",
              "der Probleme",
              "den Problemen",
              "die Probleme"
            ],
            "ans": 1,
            "hint": "Genitiv ko'plik artikli: der Probleme."
          },
          {
            "q": "«Statt ___ (ein Apfel) isst er eine Birne.»",
            "opts": [
              "eines Apfels",
              "einem Apfel",
              "einen Apfel",
              "einer Apfel"
            ],
            "ans": 0,
            "hint": "der Apfel → eines Apfels!"
          },
          {
            "q": "«Innerhalb ___ Monats» (der Monat):",
            "opts": [
              "dem",
              "den",
              "des",
              "der"
            ],
            "ans": 2,
            "hint": "innerhalb + Genitiv: des Monats."
          }
        ]
      },
      {
        "id": 18,
        "globalId": "B1_18",
        "level": "B1",
        "title": "Die Rektion der Verben mit und ohne Präposition",
        "titleUz": "Fe'llarning predlogli va predlogsiz boshqaruvi (Rektion der Verben)",
        "icon": "🧲",
        "color": "#059669",
        "xp": 60,
        "saidovRef": {
          "section": "§ 42. Rektion der Verben",
          "summary": "Har bir fe'l o'zbek tilidan farqli ravishda o'z predlogi va kelishigini talab qiladi: «warten auf (+Akk)», «denken an (+Akk)», «träumen von (+Dat)», «danken für (+Akk)»!",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Die Rektion der Verben mit und ohne Präposition",
          "subtitleUz": "Fe'llarning predlogli va predlogsiz boshqaruvi (Rektion der Verben)",
          "tableHeaders": [
            "Fe'l",
            "Predlog + Kelishik",
            "Misol gap",
            "O'zbekcha farqi (diqqat!)"
          ],
          "tableRows": [
            [
              "warten",
              "auf + AKKUSATIV",
              "Ich warte auf den Bus.",
              "O'zbekchada «avtobusNI» → nemischada «auf den Bus»!"
            ],
            [
              "sich interessieren",
              "für + AKKUSATIV",
              "Er interessiert sich für Mathematik.",
              "MatematikaGA → für + Akkusativ!"
            ],
            [
              "denken / glauben",
              "an + AKKUSATIV",
              "Ich denke oft an meine Freunde.",
              "Do'stlarim HAQIDA → an + Akkusativ!"
            ],
            [
              "träumen / erzählen",
              "von + DATIV",
              "Sie träumt von einer Reise.",
              "Sayohat HAQIDA → von + Dativ!"
            ],
            [
              "helfen / danken / gehören",
              "PREDLOGSIZ DATIV!",
              "Ich helfe dem Freund. Das gehört mir.",
              "«für mir» EMAS — to'g'ridan-to'g'ri Dativ!"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. S. Saidov usuli: Fe'lni PREDLOGI va KELISHIGI bilan yodlang!",
              "color": "#059669",
              "formula": "warten + auf + Akk | sich freuen + auf + Akk (kelajak) vs über + Akk (hozir/o'tgan)",
              "explanation": "«Ich freue mich auf den Urlaub» (ta'til hali kelmadi — kutib quvonyapman!) va «Ich freue mich über das Geschenk» (sovg'ani hozir oldim — xursandman!). Bu nozik farqni faqat boshqaruv orqali tushunamiz!",
              "examples": [
                {
                  "de": "Wir warten auf unseren Lehrer (auf + Akk!).",
                  "uz": "Biz o'qituvchimizni kutyapmiz."
                },
                {
                  "de": "Ich danke dir für deine Hilfe (Dativ + für Akk!).",
                  "uz": "Yordaming uchun senga rahmat aytaman."
                }
              ]
            },
            {
              "title": "2. Predlogsiz Dativ yoki Genitiv oluvchi muhim fe'llar!",
              "color": "#059669",
              "formula": "helfen, danken, gehören, gefallen, antworten (+DATIV) | brauchen, fragen, besuchen (+AKKUSATIV)",
              "explanation": "O'zbekchada «o'qituvchidan so'rayman» (chiqish kelishigi) deyiladi, nemischada esa «fragen» to'g'ridan-to'g'ri AKKUSATIV oladi: «Ich frage den Lehrer» («vom Lehrer» EMAS!). «helfen» esa Dativ: «Ich helfe dem Bruder».",
              "examples": [
                {
                  "de": "Dieses Lehrbuch gehört dem Studenten (Dativ).",
                  "uz": "Bu darslik talabaga tegishli."
                },
                {
                  "de": "Ich besuche meine Großeltern (Akkusativ).",
                  "uz": "Bobom va buvimnikiga boraman (auf/zu yo'q!)."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 42. Rektion der Verben): Har bir fe'l o'zbek tilidan farqli ravishda o'z predlogi va kelishigini talab qiladi: «warten auf (+Akk)», «denken an (+Akk)», «träumen von (+Dat)», «danken für (+Akk)»!",
          "voiceScriptUz": "Die Rektion der Verben mit und ohne Präposition (Fe'llarning predlogli va predlogsiz boshqaruvi (Rektion der Verben)). S. Saidov darsligi bo'yicha: Har bir fe'l o'zbek tilidan farqli ravishda o'z predlogi va kelishigini talab qiladi: «warten auf (+Akk)», «denken an (+Akk)», «träumen von (+Dat)», «danken für (+Akk)»!",
          "voiceScriptDe": "Wir warten auf unseren Lehrer (auf + Akk!)."
        },
        "vocabulary": [
          {
            "word": "warten auf (+Akk)",
            "article": "",
            "plural": "wartet auf + Akk",
            "uz": "kutmoq",
            "example": "Ich warte auf deine Antwort."
          },
          {
            "word": "teilnehmen an (+Dat)",
            "article": "",
            "plural": "nimmt teil an + Dat",
            "uz": "qatnashmoq",
            "example": "Er nimmt am Kurs teil."
          },
          {
            "word": "träumen von (+Dat)",
            "article": "",
            "plural": "träumt von + Dat",
            "uz": "orzu qilmoq",
            "example": "Wir träumen vom Erfolg."
          },
          {
            "word": "sich ärgern über (+Akk)",
            "article": "",
            "plural": "ärgert sich über + Akk",
            "uz": "jahli chiqmoq",
            "example": "Sie ärgert sich über den Fehler."
          },
          {
            "word": "bitten um (+Akk)",
            "article": "",
            "plural": "bittet um + Akk",
            "uz": "iltimos qilmoq",
            "example": "Ich bitte um Entschuldigung."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«Ich warte schon 10 Minuten ___ meinen Freund.»",
              "options": [
                "an",
                "für",
                "auf"
              ],
              "ans": 2,
              "explain": "warten + auf + Akkusativ!"
            },
            {
              "prompt": "«Er nimmt ___ der Konferenz (die Konferenz) teil.» (teilnehmen an + DATIV!)",
              "options": [
                "an die",
                "an der",
                "auf der"
              ],
              "ans": 1,
              "explain": "teilnehmen an + Dativ → an der Konferenz!"
            },
            {
              "prompt": "«Ich danke Ihnen ___ das schöne Geschenk.»",
              "options": [
                "über",
                "für",
                "von"
              ],
              "ans": 1,
              "explain": "danken + Dativ + für + Akkusativ!"
            },
            {
              "prompt": "«Ich frage ___ Lehrer.» («O'qituvchidan so'rayman» — predlogsiz Akkusativ!)",
              "options": [
                "vom",
                "dem",
                "den"
              ],
              "ans": 2,
              "explain": "fragen + AKKUSATIV: den Lehrer!"
            }
          ],
          "puzzle": {
            "uz": "Talabalar ko'rik-tanlovda ishtirok etishmoqda",
            "target": "Die Studenten nehmen am Wettbewerb teil.",
            "words": [
              "nehmen",
              "Studenten",
              "am",
              "Wettbewerb",
              "teil.",
              "Die"
            ],
            "explanation": "«teilnehmen an + Dativ»: an dem = am Wettbewerb, «teil» gap oxiriga ketadi!"
          },
          "gapFill": {
            "sentence": "Meine Schwester träumt schon lange ______ einem Studium in München.",
            "options": [
              "über",
              "für",
              "von",
              "an"
            ],
            "correct": 2,
            "explanation": "«träumen» DOIM «von + Dativ» boshqaradi: von einem Studium."
          },
          "dialog": {
            "titleUz": "Qiziqishlar va rejalar",
            "speakerDe": "Wofür interessierst du dich und worauf freust du dich?",
            "speakerUz": "Nimalarga qiziqasan va nimani intizorlik bilan kutyapsan?",
            "taskUz": "«Ich interessiere mich für ...» va «Ich freue mich auf ...» (+Akk) bilan javob bering.",
            "sampleDe": "Ich interessiere mich für Sprachen und freue mich auf den Sommer."
          },
          "writingPrompt": {
            "uz": "«Men do'stimning qo'ng'irog'ini kutyapman» (warten auf + den Anruf) gapini yozing.",
            "hint": "Ich warte + auf + den Anruf + meines Freundes.",
            "sampleDe": "Ich warte auf den Anruf meines Freundes."
          }
        },
        "questions": [
          {
            "q": "«warten» fe'li qaysi predlog va kelishik bilan keladi?",
            "opts": [
              "für + Akk",
              "an + Dat",
              "auf + Akk",
              "von + Dat"
            ],
            "ans": 2,
            "hint": "warten auf + Akkusativ."
          },
          {
            "q": "Kelajakdagi voqea uchun xursand bo'lish:",
            "opts": [
              "sich freuen über",
              "sich freuen auf (+Akk)",
              "sich freuen von",
              "sich freuen mit"
            ],
            "ans": 1,
            "hint": "auf (+Akk) = kelajakda kutilayotgan quvonch!"
          },
          {
            "q": "«Er interessiert sich ___ moderne Musik.»",
            "opts": [
              "über",
              "von",
              "für",
              "an"
            ],
            "ans": 2,
            "hint": "sich interessieren für + Akk."
          },
          {
            "q": "Qaysi fe'l predlogsiz AKKUSATIV oladi (chiqish kelishigida emas!)?",
            "opts": [
              "helfen",
              "danken",
              "fragen",
              "gehören"
            ],
            "ans": 2,
            "hint": "fragen + Akk (Ich frage den Mann)."
          },
          {
            "q": "«Wir nehmen ___ Kurs teil.» (der Kurs, Dativ!)",
            "opts": [
              "am",
              "im",
              "auf den",
              "für den"
            ],
            "ans": 0,
            "hint": "teilnehmen an + dem = am Kurs."
          }
        ]
      },
      {
        "id": 19,
        "globalId": "B1_19",
        "level": "B1",
        "title": "Undeklinierbare Adjektive",
        "titleUz": "Turlanmaydigan sifatlar (-er shahar sifatlari, ranglar, ganz/viel)",
        "icon": "🎨",
        "color": "#f59e0b",
        "xp": 60,
        "saidovRef": {
          "section": "§ 43. Undeklinierbare Adjektive (Turlanmaydigan sifatlar)",
          "summary": "Ba'zi sifatlar ot oldida tursa ham HECH QACHON qo'shimcha (-e, -er, -en) olmaydi: shahar nomidan yasalgan «-er» sifatlar (Berliner, Taschkenter) va «lila, rosa, prima, super, extra»!",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Undeklinierbare Adjektive",
          "subtitleUz": "Turlanmaydigan sifatlar (-er shahar sifatlari, ranglar, ganz/viel)",
          "tableHeaders": [
            "Turi",
            "Misollar",
            "Gapdagi ko'rinishi (o'zgarmaydi!)",
            "Tarjimasi"
          ],
          "tableRows": [
            [
              "Shahar + «-er» (doim BOSH harf!)",
              "Berliner, Taschkenter, Pariser, Londoner",
              "das Berliner Museum / mit dem Taschkenter Zug",
              "Qo'shimcha OLMAYDI (-e/-en qo'yilmaydi!)"
            ],
            [
              "Zamonaviy rang va chet so'zlar",
              "lila, rosa, orange, beige, prima, super, extra",
              "ein rosa Kleid / eine prima Idee / ein lila Heft",
              "Sifat kabi turlanmaydi (ba'zan rosafarben)"
            ],
            [
              "Sonlar (2 dan yuqori)",
              "zwei, drei, zehn, hundert",
              "zwei neue Bücher / mit fünf Freunden",
              "Turlanmaydi (faqat eins turlanishi mumkin)"
            ],
            [
              "«ganz, viel, wenig» (artiklsiz modda oldida)",
              "viel Wasser, wenig Zeit, ganz Usbekistan",
              "Wir trinken viel grünen Tee.",
              "Artiklsiz modda oldida viel/wenig turlanmaydi!"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Shahar sifatlarining 2 qoidasi: BOSH HARF + O'ZGARMAS «-er»!",
              "color": "#f59e0b",
              "formula": "Berliner Straße (berliner EMAS, Berlinerer EMAS!)",
              "explanation": "S. Saidov bu xatoni doim tekshiradi: mamlakat nomlari kichik harfda yozilib turlanadi («ein deutsches Buch»), SHAHAR nomlaridan «-er» bilan yasalgan sifatlar esa har doim KATTA harf bilan yoziladi va kelishikda ham O'ZGARMAYDI: «in den Taschkenter Straßen»!",
              "examples": [
                {
                  "de": "Wir besuchen das Berliner Schloss.",
                  "uz": "Biz Berlin qasriga boramiz (das Berlinere EMAS!)."
                },
                {
                  "de": "Die Schweizer Berge sind hoch.",
                  "uz": "Shveysariya tog'lari baland (Schweizer — katta harf, o'zgarmas!)."
                }
              ]
            },
            {
              "title": "2. «rosa, lila, prima» va «viel / wenig»",
              "color": "#f59e0b",
              "formula": "eine rosa Bluse / viel Zeit ↔ viele Freunde (ko'plikda turlanadi!)",
              "explanation": "«lila», «rosa», «super», «extra» ot oldida qo'shimcha olmaydi. «viel» va «wenig» birlikdagi sanalmaydigan ot oldida turlanmaydi («viel Geld»), sanaluvchi ko'plikda esa turlanadi («viele Bücher», «mit vielen Freunden»)!",
              "examples": [
                {
                  "de": "Sie trägt ein lila Kleid.",
                  "uz": "U binafsha rang ko'ylak kiygan."
                },
                {
                  "de": "Ich habe viel Zeit, aber wenige Fehler.",
                  "uz": "Vaqtim ko'p, lekin xatolarim kam (ko'plikda -e!)."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 43. Undeklinierbare Adjektive (Turlanmaydigan sifatlar)): Ba'zi sifatlar ot oldida tursa ham HECH QACHON qo'shimcha (-e, -er, -en) olmaydi: shahar nomidan yasalgan «-er» sifatlar (Berliner, Taschkenter) va «lila, rosa, prima, super, extra»!",
          "voiceScriptUz": "Undeklinierbare Adjektive (Turlanmaydigan sifatlar (-er shahar sifatlari, ranglar, ganz/viel)). S. Saidov darsligi bo'yicha: Ba'zi sifatlar ot oldida tursa ham HECH QACHON qo'shimcha (-e, -er, -en) olmaydi: shahar nomidan yasalgan «-er» sifatlar (Berliner, Taschkenter) va «lila, rosa, prima, super, extra»!",
          "voiceScriptDe": "Wir besuchen das Berliner Schloss."
        },
        "vocabulary": [
          {
            "word": "Berliner",
            "article": "",
            "plural": "shahar sifati (o'zgarmas)",
            "uz": "Berlinga oid",
            "example": "Das Berliner Rathaus ist alt."
          },
          {
            "word": "Schweizer",
            "article": "",
            "plural": "davlat/shahar sifati (o'zgarmas)",
            "uz": "Shveysariyaga oid",
            "example": "Schweizer Käse ist bekannt."
          },
          {
            "word": "rosa / lila",
            "article": "",
            "plural": "ranglar (turlanmaydi)",
            "uz": "pushti / binafsha",
            "example": "Sie kauft eine rosa Tasche."
          },
          {
            "word": "prima / super",
            "article": "",
            "plural": "baholovchi (turlanmaydi)",
            "uz": "ajoyib / a'lo",
            "example": "Das war eine prima Idee!"
          },
          {
            "word": "viel / wenig",
            "article": "",
            "plural": "miqdor (birlikda o'zgarmas)",
            "uz": "ko'p / kam",
            "example": "Viel Erfolg! / Viele Grüße!"
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«Wir essen gern ___ Schokolade.» (die Schweiz → Schweizer)",
              "options": [
                "schweizerische",
                "Schweizer",
                "Schweizere"
              ],
              "ans": 1,
              "explain": "Shahar/Schweizer -er shakli katta harf va turlanmaydi: Schweizer!"
            },
            {
              "prompt": "«Ich bin in den ___ Parks spazieren gegangen.» (Taschkent)",
              "options": [
                "taschkenteren",
                "Taschkenter",
                "Taschkente"
              ],
              "ans": 1,
              "explain": "Shahar sifatiga kelishik qo'shimchasi QO'SHILMAYDI: Taschkenter!"
            },
            {
              "prompt": "«Sie hat ein ___ Kleid gekauft.» (lila)",
              "options": [
                "lilanes",
                "lilaes",
                "lila"
              ],
              "ans": 2,
              "explain": "lila, rosa turlanmaydi: ein lila Kleid!"
            },
            {
              "prompt": "«Ich habe heute ___ Arbeit, aber ___ Fragen.»",
              "options": [
                "viele / viel",
                "viel / viele",
                "vielen / viel"
              ],
              "ans": 1,
              "explain": "die Arbeit (sanalmaydi → viel), die Fragen (ko'plik → viele)!"
            }
          ],
          "puzzle": {
            "uz": "Berlin metrosi juda tez va qulay",
            "target": "Die Berliner U-Bahn ist sehr schnell.",
            "words": [
              "U-Bahn",
              "Berliner",
              "ist",
              "sehr",
              "schnell.",
              "Die"
            ],
            "explanation": "«Berliner» katta harf bilan yoziladi va oxiri o'zgarmaydi."
          },
          "gapFill": {
            "sentence": "Meine Schwester trägt heute eine ______ Bluse und graue Schuhe.",
            "options": [
              "rosae",
              "rosa",
              "rosane",
              "rosas"
            ],
            "correct": 1,
            "explanation": "«rosa» rangi sifat turlanish qo'shimchasini olmaydi."
          },
          "dialog": {
            "titleUz": "Shaharlar va ranglar",
            "speakerDe": "Was gefällt dir an den Taschkenter oder Berliner Straßen am besten?",
            "speakerUz": "Toshkent yoki Berlin ko'chalarida senga eng ko'p nima yoqadi?",
            "taskUz": "Shahar sifati («Taschkenter» / «Berliner» — katta harfda va qo'shimchasiz!) bilan javob yozing.",
            "sampleDe": "Mir gefallen die breiten Taschkenter Straßen und die grünen Parks."
          },
          "writingPrompt": {
            "uz": "«U ajoyib fikr aytdi» (prima Idee) va «Shveysariya soati» (Schweizer Uhr) ni gapda ishlating.",
            "hint": "«prima» ham, «Schweizer» ham turlanmaydi!",
            "sampleDe": "Das ist eine prima Idee mit einer Schweizer Uhr."
          }
        },
        "questions": [
          {
            "q": "Qaysi sifat turida oxiriga HECH QACHON -e, -en qo'shilmaydi?",
            "opts": [
              "alt, neu",
              "Berliner, Pariser",
              "deutsch, usbekisch",
              "groß, klein"
            ],
            "ans": 1,
            "hint": "Shahar nomlaridan yasalgan -er sifatlar turlanmaydi."
          },
          {
            "q": "«Berliner» so'zi qanday harf bilan yoziladi?",
            "opts": [
              "Kichik harf (berliner)",
              "Doim bosh harf (Berliner)",
              "Faqat gap boshida bosh harf",
              "Tire bilan"
            ],
            "ans": 1,
            "hint": "Duden va S. Saidov qoidasiga ko'ra doim bosh harfda!"
          },
          {
            "q": "«ein ___ Projekt» (super — turlanmaydigan):",
            "opts": [
              "superes",
              "supere",
              "super",
              "supern"
            ],
            "ans": 2,
            "hint": "super, prima, extra turlanmaydi."
          },
          {
            "q": "Qaysi birikma TO'G'RI?",
            "opts": [
              "in den Londoner Straßen",
              "in den Londoneren Straßen",
              "eine lilae Blume",
              "viele Geld"
            ],
            "ans": 0,
            "hint": "Londoner turlanmaydi → to'g'ri!"
          },
          {
            "q": "«Ich wünsche dir ___ Glück!»",
            "opts": [
              "vielen",
              "viele",
              "viel",
              "vieles"
            ],
            "ans": 2,
            "hint": "das Glück (mavhum/sanalmaydi) → viel Glück!"
          }
        ]
      },
      {
        "id": 20,
        "globalId": "B1_20",
        "level": "B1",
        "title": "Die Deklination der substantivierten Adjektive",
        "titleUz": "Otlashgan sifatlar: der Kranke / etwas Gutes / nichts Neues",
        "icon": "🩺",
        "color": "#6366f1",
        "xp": 60,
        "saidovRef": {
          "section": "§ 44. Substantivierte Adjektive (Otlashgan sifatlar)",
          "summary": "Sifatlar bosh harf bilan yozilib OTGA aylanadi (der Kranke — bemor, die Bekannte — tanish ayol), ammo BARIBIR SIFATDEK (artiklga qarab) turlanadi!",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Die Deklination der substantivierten Adjektive",
          "subtitleUz": "Otlashgan sifatlar: der Kranke / etwas Gutes / nichts Neues",
          "tableHeaders": [
            "Otlashgan sifat",
            "Aniq artikl (kuchsiz)",
            "Noaniq / -s (aralash)",
            "Tarjimasi"
          ],
          "tableRows": [
            [
              "der Kranke (erkak)",
              "der Kranke / den Kranken",
              "ein Kranker / einen Kranken",
              "bemor erkak"
            ],
            [
              "die Bekannte (ayol)",
              "die Bekannte / mit der Bekannten",
              "eine Bekannte / einer Bekannten",
              "tanish ayol"
            ],
            [
              "ko'plik (odamlar)",
              "die Verwandten (-en!)",
              "meine Verwandten / zwei Verwandte (-e!)",
              "qarindoshlar"
            ],
            [
              "«etwas / nichts / viel + O'rta»",
              "—",
              "etwas Gutes / nichts Neues / viel Interessantes!",
              "yaxshi narsa / yangilik yo'q (-es!)"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Bosh harfi OT, oxiri esa SIFAT!",
              "color": "#6366f1",
              "formula": "der Bekannte ↔ ein Bekannter! (Ikkisida ham jinsga qarab -e vs -er!)",
              "explanation": "S. Saidov bu mavzuning oltin qoidasini tushuntiradi: otlashgan sifat («der Alte» — qariya, «der Deutsche» — nemis, «der Reisende» — sayohatchi) ko'rinishda otga o'xshaydi (BOSH HARFDA yoziladi!), lekin grammatikada xuddi sifatdek turlanadi: aniq artiklda «der Kranke», noaniqda «ein Kranker»!",
              "examples": [
                {
                  "de": "Der Deutsche spricht schnell. ↔ Ein Deutscher kam herein.",
                  "uz": "Nemis tez gapiradi. ↔ Bir nemis kirdi (-er!)."
                },
                {
                  "de": "Wir besuchen unseren Bekannten.",
                  "uz": "Biz tanishimiznikiga boramiz (Akk → -en!)."
                }
              ]
            },
            {
              "title": "2. «etwas / nichts / viel / alles + Otlashgan sifat (-es!)»",
              "color": "#6366f1",
              "formula": "etwas Schönes | nichts Schlechtes | mit etwas Gutem | alles Gute!",
              "explanation": "«etwas» (biror narsa), «nichts» (hech narsa), «viel» (ko'p), «wenig» dan keyin sifat BOSH HARF va «-es» (Dativda «-em») oladi! Lekin «alles» dan keyin «alles Gute» (-e!) bo'ladi!",
              "examples": [
                {
                  "de": "Gibt es heute etwas Neues?",
                  "uz": "Bugun biror yangilik bormi (Neues!)?"
                },
                {
                  "de": "Ich wünsche dir alles Gute! / Nichts Besonderes.",
                  "uz": "Senga barcha yaxshiliklarni tilayman! / Alohida hech narsa."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 44. Substantivierte Adjektive (Otlashgan sifatlar)): Sifatlar bosh harf bilan yozilib OTGA aylanadi (der Kranke — bemor, die Bekannte — tanish ayol), ammo BARIBIR SIFATDEK (artiklga qarab) turlanadi!",
          "voiceScriptUz": "Die Deklination der substantivierten Adjektive (Otlashgan sifatlar: der Kranke / etwas Gutes / nichts Neues). S. Saidov darsligi bo'yicha: Sifatlar bosh harf bilan yozilib OTGA aylanadi (der Kranke — bemor, die Bekannte — tanish ayol), ammo BARIBIR SIFATDEK (artiklga qarab) turlanadi!",
          "voiceScriptDe": "Der Deutsche spricht schnell. ↔ Ein Deutscher kam herein."
        },
        "vocabulary": [
          {
            "word": "Kranke / Kranker",
            "article": "der / ein",
            "plural": "die Kranken",
            "uz": "bemor kishi",
            "example": "Der Arzt hilft dem Kranken."
          },
          {
            "word": "Bekannte / Bekannter",
            "article": "der / die",
            "plural": "die Bekannten",
            "uz": "tanish",
            "example": "Ich treffe einen Bekannten."
          },
          {
            "word": "Verwandte",
            "article": "der / die",
            "plural": "die Verwandten",
            "uz": "qarindosh",
            "example": "Viele Verwandte kommen heute."
          },
          {
            "word": "Deutsche",
            "article": "der / die",
            "plural": "die Deutschen",
            "uz": "nemis (odam)",
            "example": "Ein Deutscher fragt nach dem Weg."
          },
          {
            "word": "etwas Neues",
            "article": "das",
            "plural": "—",
            "uz": "biror yangi narsa",
            "example": "Er erzählte uns viel Interessantes."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«Ein ___ (otlashgan: bekannt) hat mir geholfen.» (erkak)",
              "options": [
                "Bekannte",
                "Bekannter",
                "Bekannten"
              ],
              "ans": 1,
              "explain": "Noaniq artikl «ein» dan keyin erkak Nominativ -er: Ein Bekannter!"
            },
            {
              "prompt": "«Ich wünsche dir alles ___.» (gut)",
              "options": [
                "Gutes",
                "Gute",
                "Guten"
              ],
              "ans": 1,
              "explain": "«alles» aniq ko'rsatkichdan keyin kuchsiz -e: alles Gute!"
            },
            {
              "prompt": "«Gibt es hier etwas ___?» (interessant)",
              "options": [
                "Interessante",
                "Interessantes",
                "Interessanter"
              ],
              "ans": 1,
              "explain": "«etwas» dan keyin DOIM -es va bosh harf: etwas Interessantes!"
            },
            {
              "prompt": "«Wir sprechen mit zwei ___ (deutsch — ko'plik, artiklsiz!).»",
              "options": [
                "Deutschen",
                "Deutsche",
                "Deutscher"
              ],
              "ans": 0,
              "explain": "Artiklsiz Dativ ko'plik → -en: mit zwei Deutschen!"
            }
          ],
          "puzzle": {
            "uz": "Bugun gazeta sahifalarida ko'p qiziqarli narsalar bor",
            "target": "Heute steht in der Zeitung viel Interessantes.",
            "words": [
              "in",
              "steht",
              "der",
              "Zeitung",
              "viel",
              "Interessantes.",
              "Heute"
            ],
            "explanation": "«viel» dan keyin otlashgan sifat bosh harf va «-es» oladi: viel Interessantes."
          },
          "gapFill": {
            "sentence": "Gestern habe ich auf der Straße einen alten ______ getroffen.",
            "options": [
              "Bekannte",
              "Bekannter",
              "Bekannten",
              "Bekannt"
            ],
            "correct": 2,
            "explanation": "«einen» (Akkusativ erkak) dan keyin sifat turlanishiga ko'ra «-en»: Bekannten!"
          },
          "dialog": {
            "titleUz": "Yangiliklar va qarindoshlar",
            "speakerDe": "Hast du deinen Verwandten schon etwas Neues erzählt?",
            "speakerUz": "Qarindoshlaringga allaqachon biror yangilik aytib berdingmi?",
            "taskUz": "«meinen Verwandten» va «etwas Neues / etwas Gutes» bilan javob yozing.",
            "sampleDe": "Ja, ich habe meinen Verwandten heute etwas Gutes erzählt."
          },
          "writingPrompt": {
            "uz": "«Bemor (der Kranke) shifokorga (dem Arzt) minnatdorchilik bildirdi» gapini yozing.",
            "hint": "Der Kranke hat + dem Arzt + gedankt (yoki dankt).",
            "sampleDe": "Der Kranke dankt dem Arzt von Herzen."
          }
        },
        "questions": [
          {
            "q": "Otlashgan sifat («der Kranke») qanday turlanadi?",
            "opts": [
              "Oddiy ot kabi",
              "Sifat turlanishi qoidasi bo'yicha (artiklga qarab)",
              "Turlanmaydi",
              "Faqat Genitivda -s oladi"
            ],
            "ans": 1,
            "hint": "Bosh harfda yozilsa-da, sifat qo'shimchalarini oladi."
          },
          {
            "q": "«Ich habe nichts ___ gehört.» (neu)",
            "opts": [
              "Neue",
              "Neues",
              "Neuen",
              "Neuer"
            ],
            "ans": 1,
            "hint": "nichts / etwas + bosh harf + -es: nichts Neues!"
          },
          {
            "q": "«Der Deutsche» ning noaniq artiklli shakli (erkak Nom.):",
            "opts": [
              "ein Deutsche",
              "ein Deutschen",
              "ein Deutscher",
              "einen Deutscher"
            ],
            "ans": 2,
            "hint": "ein Deutscher!"
          },
          {
            "q": "«Zwei ___ waren im Café.» (bekannt, artiklsiz ko'plik Nom.)",
            "opts": [
              "Bekannten",
              "Bekannte",
              "Bekanntes",
              "Bekannter"
            ],
            "ans": 1,
            "hint": "Artiklsiz ko'plik Nom/Akk: -e → zwei Bekannte!"
          },
          {
            "q": "Qaysi iborada «-e» to'g'ri, «-es» emas?",
            "opts": [
              "etwas Gutes",
              "nichts Gutes",
              "viel Gutes",
              "alles Gute"
            ],
            "ans": 3,
            "hint": "«alles» dan keyin -e: alles Gute!"
          }
        ]
      },
      {
        "id": 21,
        "globalId": "B1_21",
        "level": "B1",
        "title": "Die Pronominaladverbien",
        "titleUz": "Olmosh-ravishlar (worauf / darauf vs auf wen / auf ihn)",
        "icon": "🔗",
        "color": "#0284c7",
        "xp": 60,
        "saidovRef": {
          "section": "§ 45. Pronominaladverbien (da(r)- va wo(r)-)",
          "summary": "NARSA/VOQEA ga ishorada «da(r) + predlog» (darauf, damit, darüber) va «wo(r) + predlog?» ishlatiladi! ODAM (shaxs) ga esa «predlog + olmosh» (mit ihm, auf sie, mit wem?) qo'llanadi!",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Die Pronominaladverbien",
          "subtitleUz": "Olmosh-ravishlar (worauf / darauf vs auf wen / auf ihn)",
          "tableHeaders": [
            "Turi",
            "Narsa / Fikr uchun (da/wo!)",
            "Odam (Shaxs) uchun!",
            "Misol"
          ],
          "tableRows": [
            [
              "Savol",
              "wo(r) + predlog? (wofür? worauf? womit?)",
              "predlog + wen / wem? (auf wen? mit wem?)",
              "Wofür interessierst du dich? ↔ Für wen?"
            ],
            [
              "Javob (ko'rsatish)",
              "da(r) + predlog (dafür, darauf, damit)",
              "predlog + ihn/sie/ihm/ihr (für ihn, mit ihr)",
              "Ich interessiere mich dafür (narsa!)."
            ],
            [
              "«-r-» qo'shilishi",
              "Predlog unli (a, u, ü, i) bilan boshlansa!",
              "—",
              "darauf, darin, darüber, woran, worum"
            ],
            [
              "«-r-» qo'shilMAYDI",
              "Predlog undosh (m, f, z, v, b) bilan boshlansa",
              "—",
              "damit, dafür, dazu, davon, wobei"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. S. Saidovning oltin chegarasi: Narsa = da/wo | Odam = ihn/ihm/wen/wem!",
              "color": "#0284c7",
              "formula": "Avtobusni kutyapsizmi (auf den Bus) → darauf! | Do'stni kutyapsizmi (auf den Freund) → auf ihn!",
              "explanation": "Bu qoidani hech qachon buzmang: odamlarga nisbatan «damit, darauf, wofür» deyish QAT'IY XATO! Shaxsda albatta predlog + kishilik/so'roq olmoshi qo'yiladi («mit wem?», «von ihr», «auf ihn»).",
              "examples": [
                {
                  "de": "Womit schreibst du? — Mit dem Kuli / Damit.",
                  "uz": "Nima bilan yozyapsan? — Ruchka bilan / U bilan."
                },
                {
                  "de": "Mit wem gehst du? — Mit meinem Bruder / Mit ihm.",
                  "uz": "Kim bilan boryapsan? — Akam bilan / U bilan (damit EMAS!)."
                }
              ]
            },
            {
              "title": "2. Qachon o'rtasiga «-r-» kiradi? va Ergash gap oldidan ishora!",
              "color": "#0284c7",
              "formula": "da + R + auf = darauf | wo + R + über = worüber",
              "explanation": "Agar predlog unli bilan boshlansa (an, auf, aus, in, über, um, unter) o'rtasiga «r» qo'shiladi (daran, darauf, worüber). Shuningdek, ergash gapdan («dass» yoki «zu+Inf») oldin bosh gapda ko'pincha «darauf / daran / darüber» tayanch so'zi turadi!",
              "examples": [
                {
                  "de": "Ich freue mich darauf, dich bald zu sehen.",
                  "uz": "Tez orada seni ko'rishimdan xursandman / intizorman."
                },
                {
                  "de": "Ich warte darauf, dass du antwortest.",
                  "uz": "Javob berishingni kutyapman."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 45. Pronominaladverbien (da(r)- va wo(r)-)): NARSA/VOQEA ga ishorada «da(r) + predlog» (darauf, damit, darüber) va «wo(r) + predlog?» ishlatiladi! ODAM (shaxs) ga esa «predlog + olmosh» (mit ihm, auf sie, mit wem?) qo'llanadi!",
          "voiceScriptUz": "Die Pronominaladverbien (Olmosh-ravishlar (worauf / darauf vs auf wen / auf ihn)). S. Saidov darsligi bo'yicha: NARSA/VOQEA ga ishorada «da(r) + predlog» (darauf, damit, darüber) va «wo(r) + predlog?» ishlatiladi! ODAM (shaxs) ga esa «predlog + olmosh» (mit ihm, auf sie, mit wem?) qo'llanadi!",
          "voiceScriptDe": "Womit schreibst du? — Mit dem Kuli / Damit."
        },
        "vocabulary": [
          {
            "word": "dafür / wofür",
            "article": "",
            "plural": "für + narsa",
            "uz": "shuning uchun / nima uchun",
            "example": "Ich danke dir dafür!"
          },
          {
            "word": "darauf / worauf",
            "article": "",
            "plural": "auf + narsa (-r- bilan)",
            "uz": "unga / nimani",
            "example": "Worauf wartest du? — Auf den Zug!"
          },
          {
            "word": "darüber / worüber",
            "article": "",
            "plural": "über + narsa (-r- bilan)",
            "uz": "u haqda / nima haqda",
            "example": "Worüber sprecht ihr?"
          },
          {
            "word": "damit / womit",
            "article": "",
            "plural": "mit + narsa",
            "uz": "u bilan / nima bilan",
            "example": "Womit fährst du? — Mit der U-Bahn."
          },
          {
            "word": "mit ihm / auf sie",
            "article": "",
            "plural": "ODAM uchun!",
            "uz": "u bilan / uni",
            "example": "Ich warte auf sie (dugonamni)."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«___ wartest du?» (Avtobusni kutyapsan — narsa!)",
              "options": [
                "Auf wen",
                "Worauf",
                "Wofür"
              ],
              "ans": 1,
              "explain": "Narsaga savol (warten auf + narsa) → Wo + r + auf = Worauf!"
            },
            {
              "prompt": "«___ wartest du?» (Akangni kutyapsan — ODAM!)",
              "options": [
                "Worauf",
                "Auf wen",
                "Dafür"
              ],
              "ans": 1,
              "explain": "Shaxsga savol (warten auf + Akk) → Auf wen!"
            },
            {
              "prompt": "«Hast du einen Kuli? Ich möchte ___ schreiben.» (mit + Kuli)",
              "options": [
                "mit ihm",
                "damit",
                "daran"
              ],
              "ans": 1,
              "explain": "Qalam = narsa → mit → damit!"
            },
            {
              "prompt": "«Ich denke oft ___ (an + mening do'stim = odam!).»",
              "options": [
                "daran",
                "darauf",
                "an ihn"
              ],
              "ans": 2,
              "explain": "Odam haqida → an ihn (daran EMAS!)."
            }
          ],
          "puzzle": {
            "uz": "Men yaqinlashayotgan ta'tilni intizorlik bilan kutyapman",
            "target": "Ich freue mich sehr darauf.",
            "words": [
              "mich",
              "freue",
              "sehr",
              "darauf.",
              "Ich"
            ],
            "explanation": "Ta'til (narsa/hodisa) + freuen auf → darauf!"
          },
          "gapFill": {
            "sentence": "Meine beste Freundin kommt heute; ich freue mich schon sehr auf ______.",
            "options": [
              "darauf",
              "sie",
              "ihr",
              "ihm"
            ],
            "correct": 1,
            "explanation": "Dugona = ODAM (ayol, Akkusativ) → «auf sie» («darauf» emas!)."
          },
          "dialog": {
            "titleUz": "Narsalar vs odamlar",
            "speakerDe": "Wofür interessierst du dich und mit wem lernst du Deutsch?",
            "speakerUz": "Nimalarga qiziqasan va kim bilan nemis tili o'rganyapsan?",
            "taskUz": "Narsaga «dafür / für ...» va shaxsga «mit ...» bilan javob bering.",
            "sampleDe": "Ich interessiere mich für Geschichte und lerne Deutsch mit meinem Bruder."
          },
          "writingPrompt": {
            "uz": "«Nima bilan (womit) universitetga borasan?» va «Kim bilan (mit wem) borasan?» savollariga 1 ta javob yozing.",
            "hint": "Womit = transport (damit / mit dem Bus), mit wem = odam.",
            "sampleDe": "Ich fahre mit dem Bus zur Uni, und mein Freund fährt mit mir."
          }
        },
        "questions": [
          {
            "q": "Olmosh-ravishlar (darauf, damit) nimalar o'rnida ishlatiladi?",
            "opts": [
              "Faqat odamlar",
              "Narsa, hodisa va butun gaplar o'rnida",
              "Faqat shaharlar",
              "Faqat ko'plik"
            ],
            "ans": 1,
            "hint": "Shaxslar uchun olmosh-ravish qo'llanmaydi!"
          },
          {
            "q": "Qaysi predlogda «da» dan keyin «-r-» qo'shiladi?",
            "opts": [
              "mit",
              "für",
              "über",
              "von"
            ],
            "ans": 2,
            "hint": "Unli bilan boshlanganda: dar + über = darüber."
          },
          {
            "q": "«Wovon träumst du?» — to'g'ri ma'nosi:",
            "opts": [
              "Kim haqida?",
              "Nima haqida orzu qilyapsan?",
              "Qayerda?",
              "Qachon?"
            ],
            "ans": 1,
            "hint": "wo + von = Nima haqida (träumen von)?"
          },
          {
            "q": "«Das ist meine Schwester. Ich bin stolz ___.» (stolz auf + Akk, ODAM!)",
            "opts": [
              "darauf",
              "auf sie",
              "daran",
              "auf ihr"
            ],
            "ans": 1,
            "hint": "Odam (singil) bo'lgani uchun: auf sie!"
          },
          {
            "q": "«Ich erinnere mich ___ (an + bu kun = narsa).»",
            "opts": [
              "an ihn",
              "daran",
              "darauf",
              "dabei"
            ],
            "ans": 1,
            "hint": "erinnern an + narsa → daran!"
          }
        ]
      },
      {
        "id": 22,
        "globalId": "B1_22",
        "level": "B1",
        "title": "Die Attributsätze",
        "titleUz": "Aniqlovchi (nisbiy) ergash gaplar: der, die, das, dessen, deren",
        "icon": "🧩",
        "color": "#10b981",
        "xp": 60,
        "saidovRef": {
          "section": "§ 46. Die Attributsätze (Relativsätze)",
          "summary": "Aniqlovchi ergash gap «Welcher? Was für ein?» savoliga javob beradi. Nisbiy olmosh (der, die, das): JINS va SONni oldingi otdan, KELISHIKni esa ergash gapdagi fe'ldan oladi!",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Die Attributsätze",
          "subtitleUz": "Aniqlovchi (nisbiy) ergash gaplar: der, die, das, dessen, deren",
          "tableHeaders": [
            "Kelishik",
            "Erkak (der)",
            "Ayol (die)",
            "O'rta (das)",
            "Ko'plik (die)"
          ],
          "tableRows": [
            [
              "Nominativ",
              "der",
              "die",
              "das",
              "die"
            ],
            [
              "Genitiv (!)",
              "dessen",
              "deren",
              "dessen",
              "deren"
            ],
            [
              "Dativ (!)",
              "dem",
              "der",
              "dem",
              "denen (! -en!)"
            ],
            [
              "Akkusativ",
              "den",
              "die",
              "das",
              "die"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. S. Saidovning «Ikki tomondan aniqlash» usuli!",
              "color": "#10b981",
              "formula": "Jins va Son ← OLDINGI OTDAN | Kelishik ← ERGASH GAPDAGI FE'LDAN!",
              "explanation": "Masalan: «Der Mann, ___ ich helfe, ist nett.»\n1) Oldingi ot = «Der Mann» (Erkak, Birlik).\n2) Ergash gap fe'li = «helfe» (+DATIV!).\n3) Jadvaldan Erkak + Dativ = «dem»! → «Der Mann, dem ich helfe...»",
              "examples": [
                {
                  "de": "Das Buch, das ich lese, ist spannend.",
                  "uz": "Men o'qiyotgan kitob qiziqarli (o'rta jins + Akk → das)."
                },
                {
                  "de": "Die Freunde, denen ich helfe, danken mir.",
                  "uz": "Men yordam berayotgan do'stlar menga rahmat aytishmoqda (Dativ ko'plik → denen!)."
                }
              ]
            },
            {
              "title": "2. Genitiv («dessen / deren» — «-ning») va Predlog o'rni!",
              "color": "#10b981",
              "formula": "dessen (m/n) | deren (f/ko'plik) + otdan ARTIKL TUSHADI! | Predlog nisbiy olmoshdan OLDIN turadi!",
              "explanation": "«dessen» (erkak/o'rta egasining) va «deren» (ayol/ko'plik egasining) dan keyingi ot artiklsiz keladi: «Der Mann, dessen Auto neu ist» («dessen das Auto» EMAS!).",
              "examples": [
                {
                  "de": "Die Frau, deren Tasche hier liegt, sucht sie.",
                  "uz": "Sumkasi shu yerda turgan ayol uni qidiryapti (deren Tasche!)."
                },
                {
                  "de": "Der Stift, mit dem ich schreibe, ist blau.",
                  "uz": "Men bilan yozayotgan ruchka ko'k (predlog «mit» «dem» dan oldin!)."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 46. Die Attributsätze (Relativsätze)): Aniqlovchi ergash gap «Welcher? Was für ein?» savoliga javob beradi. Nisbiy olmosh (der, die, das): JINS va SONni oldingi otdan, KELISHIKni esa ergash gapdagi fe'ldan oladi!",
          "voiceScriptUz": "Die Attributsätze (Aniqlovchi (nisbiy) ergash gaplar: der, die, das, dessen, deren). S. Saidov darsligi bo'yicha: Aniqlovchi ergash gap «Welcher? Was für ein?» savoliga javob beradi. Nisbiy olmosh (der, die, das): JINS va SONni oldingi otdan, KELISHIKni esa ergash gapdagi fe'ldan oladi!",
          "voiceScriptDe": "Das Buch, das ich lese, ist spannend."
        },
        "vocabulary": [
          {
            "word": "dem / denen",
            "article": "",
            "plural": "Dativ nisbiy olmosh",
            "uz": "kimga / kimlarga",
            "example": "Die Kinder, denen wir helfen."
          },
          {
            "word": "dessen",
            "article": "",
            "plural": "Genitiv (m/n)",
            "uz": "uning (erkak/o'rta)",
            "example": "Der Freund, dessen Vater Arzt ist."
          },
          {
            "word": "deren",
            "article": "",
            "plural": "Genitiv (f/ko'plik)",
            "uz": "uning/ularning",
            "example": "Die Stadt, deren Straßen sauber sind."
          },
          {
            "word": "welcher / der",
            "article": "",
            "plural": "nisbiy olmosh",
            "uz": "qaysiki / -gan",
            "example": "Der Film, den wir gesehen haben."
          },
          {
            "word": "worin / wobei",
            "article": "",
            "plural": "narsa/gapga nisbiy",
            "uz": "qaysiki unda",
            "example": "Alles, was du sagst, stimmt."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«Der Student, ___ du das Buch gibst, lernt gut.» (geben + Dativ!)",
              "options": [
                "der",
                "den",
                "dem"
              ],
              "ans": 2,
              "explain": "Der Student (erkak) + geben (Dativ) = dem!"
            },
            {
              "prompt": "«Die Schüler, mit ___ ich spreche, kommen aus Samarkand.» (Ko'plik + Dativ!)",
              "options": [
                "die",
                "den",
                "denen"
              ],
              "ans": 2,
              "explain": "Ko'plik Dativda nisbiy olmosh: denen!"
            },
            {
              "prompt": "«Die Frau, ___ Bruder hier studiert, heißt Malika.» (ayol → Genitiv!)",
              "options": [
                "dessen",
                "deren",
                "der"
              ],
              "ans": 1,
              "explain": "Die Frau (ayol jinsi birlik) Genitiv nisbiy olmoshi: deren!"
            },
            {
              "prompt": "«Das Haus, in ___ ich wohne, ist modern.» (das Haus + Wo/Dativ)",
              "options": [
                "das",
                "dem",
                "denen"
              ],
              "ans": 1,
              "explain": "das Haus + in (Dativ) = dem!"
            }
          ],
          "puzzle": {
            "uz": "Men kecha ko'rgan film juda qiziq edi",
            "target": "Der Film, den ich gestern sah, war spannend.",
            "words": [
              "den",
              "Film,",
              "ich",
              "gestern",
              "sah,",
              "war",
              "spannend.",
              "Der"
            ],
            "explanation": "«der Film» (erkak) + «sah» (Akkusativ!) → den; ergash gap fe'li «sah» vergul oldida!"
          },
          "gapFill": {
            "sentence": "Die Lehrerin, ______ wir für alles danken, geht heute nach Berlin.",
            "options": [
              "die",
              "deren",
              "der",
              "denen"
            ],
            "correct": 2,
            "explanation": "«Die Lehrerin» (ayol) + «danken» (Dativ) → der!"
          },
          "dialog": {
            "titleUz": "Do'stlar va buyumlar ta'rifi",
            "speakerDe": "Welcher Freund oder welches Buch gefällt dir am meisten?",
            "speakerUz": "Qaysi do'sting yoki qaysi kitob senga eng ko'p yoqadi?",
            "taskUz": "Nisbiy ergash gap bilan («Der Freund, der...» yoki «Das Buch, das ich...») javob yozing.",
            "sampleDe": "Das Buch, das ich gerade von Saidov lese, gefällt mir sehr."
          },
          "writingPrompt": {
            "uz": "«Men bilan yozayotgan qalam (der Stift, mit dem...) stol ustida» gapini tuzing.",
            "hint": "Der Stift, mit dem ich schreibe, liegt auf dem Tisch.",
            "sampleDe": "Der Stift, mit dem ich schreibe, liegt auf dem Tisch."
          }
        },
        "questions": [
          {
            "q": "Nisbiy olmosh jins va sonni qayerdan oladi?",
            "opts": [
              "Ergash gap fe'lidan",
              "Bosh gapdagi o'zi aniqlab kelgan otdan",
              "Doim erkak jinsidan",
              "Oxirgi so'zdan"
            ],
            "ans": 1,
            "hint": "Jins va son → aniqlanmish otdan; kelishik → ergash gap fe'lidan!"
          },
          {
            "q": "Dativ ko'plikdagi nisbiy olmosh qaysi (oddiy «den» dan farqli!)?",
            "opts": [
              "den",
              "der",
              "denen",
              "deren"
            ],
            "ans": 2,
            "hint": "Dativ ko'plikda: denen!"
          },
          {
            "q": "«Der Mann, ___ Auto hier steht, ist mein Onkel.» (Genitiv erkak)",
            "opts": [
              "deren",
              "dessen",
              "dem",
              "denen"
            ],
            "ans": 1,
            "hint": "Erkak va o'rta jinsda Genitiv: dessen!"
          },
          {
            "q": "«dessen/deren» dan keyingi ot artikl oladimi?",
            "opts": [
              "Ha (der/die/das)",
              "Yo'q, artiklsiz keladi!",
              "Faqat ein",
              "Faqat ko'plikda"
            ],
            "ans": 1,
            "hint": "Artiklsiz: dessen Auto, deren Tasche."
          },
          {
            "q": "Aniqlovchi ergash gapda fe'l qayerda turadi?",
            "opts": [
              "2-o'rinda",
              "Verguldan keyin darhol",
              "Ergash gap oxirida",
              "Boshida"
            ],
            "ans": 2,
            "hint": "Har bir Nebensatz kabi fe'l oxirida!"
          }
        ]
      },
      {
        "id": 23,
        "globalId": "B1_23",
        "level": "B1",
        "title": "Die Temporalsätze",
        "titleUz": "Payt ergash gaplari: wenn vs als, während, bevor, nachdem",
        "icon": "⏱️",
        "color": "#0284c7",
        "xp": 60,
        "saidovRef": {
          "section": "§ 47. Die Temporalsätze (Payt ergash gaplari)",
          "summary": "ENG MUHIM FARQ: o'tgan zamonda BIR MARTA bo'lgan ishda «als», HOZIR/KELAJAKDA yoki o'tmishda TAKRORLANADIGAN ishda «wenn» (immer wenn) qo'llanadi!",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Die Temporalsätze",
          "subtitleUz": "Payt ergash gaplari: wenn vs als, während, bevor, nachdem",
          "tableHeaders": [
            "Bog'lovchi",
            "Ma'nosi va Qoidasi",
            "Misol gap"
          ],
          "tableRows": [
            [
              "als (-ganda)",
              "O'tmishda FAQAT BIR MARTA (yoshlik/bir voqea)!",
              "Als ich ein Kind war, wohnte ich im Dorf."
            ],
            [
              "wenn (-ganda)",
              "Hozirgi, kelajak VA o'tmishda KO'P MARTA!",
              "Wenn ich nach Hause komme, esse ich. / Immer wenn er kam, lachte er."
            ],
            [
              "während",
              "Bir vaqtda davom etayotganda (-ayotganda)",
              "Während ich lese, hört er Musik."
            ],
            [
              "nachdem",
              "Oldin tugagan harakat (+ZAMON SURILISHI!)",
              "Nachdem ich gegessen hatte, ging ich spazieren."
            ],
            [
              "bevor / bis",
              "-ishdan oldin / -gunga qadar",
              "Ich warte, bis du fertig bist."
            ]
          ],
          "ruleSections": [
            {
              "title": "1. S. Saidovning №1 imtihon savoli: «als» vs «wenn»!",
              "color": "#0284c7",
              "formula": "O'tmish + 1 marta = als | Hozir/Kelajak YOKI Ko'p marta = wenn",
              "explanation": "«Men Berlinni birinchi marta ko'rganimda» — hayotda bir marta → «Als ich Berlin zum ersten Mal sah». Lekin «Har safar uyga kelganimda» — ko'p marta (hatto o'tgan zamonda ham!) → «(Immer) wenn ich nach Hause kam»!",
              "examples": [
                {
                  "de": "Als ich gestern aufwachte, schien die Sonne.",
                  "uz": "Kecha uyg'onganimda (1 marta) quyosh charoqlardi."
                },
                {
                  "de": "Immer wenn ich nach Samarkand fuhr, besuchte ich das Registan.",
                  "uz": "Har safar Samarqandga borganimda Registonni ko'rardim (takroriy → wenn!)."
                }
              ]
            },
            {
              "title": "2. «nachdem» da zamon mosligi (Tempuswechsel!)",
              "color": "#0284c7",
              "formula": "Plusquamperfekt → Präteritum | Perfekt → Präsens / Futur",
              "explanation": "«nachdem» oldin sodir bo'lib tugagan ishni bildirgani uchun ikki gap bitta zamonda bo'lmaydi: «Nachdem er den Brief geschrieben hatte (Plusq.), brachte er ihn zur Post (Prät.)» yoki «Nachdem er gegessen hat (Perf.), geht er arbeiten (Präs.)»!",
              "examples": [
                {
                  "de": "Nachdem wir die Regel gelernt haben, machen wir Übungen.",
                  "uz": "Qoidani o'rganib bo'lgach (Perfekt), mashq qilamiz (Präsens)."
                },
                {
                  "de": "Bevor du gehst, schließe bitte das Fenster!",
                  "uz": "Ketishingdan oldin derazani yop!"
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 47. Die Temporalsätze (Payt ergash gaplari)): ENG MUHIM FARQ: o'tgan zamonda BIR MARTA bo'lgan ishda «als», HOZIR/KELAJAKDA yoki o'tmishda TAKRORLANADIGAN ishda «wenn» (immer wenn) qo'llanadi!",
          "voiceScriptUz": "Die Temporalsätze (Payt ergash gaplari: wenn vs als, während, bevor, nachdem). S. Saidov darsligi bo'yicha: ENG MUHIM FARQ: o'tgan zamonda BIR MARTA bo'lgan ishda «als», HOZIR/KELAJAKDA yoki o'tmishda TAKRORLANADIGAN ishda «wenn» (immer wenn) qo'llanadi!",
          "voiceScriptDe": "Als ich gestern aufwachte, schien die Sonne."
        },
        "vocabulary": [
          {
            "word": "als",
            "article": "",
            "plural": "payt (1 marta o'tmish)",
            "uz": "-ganida (bir marta)",
            "example": "Als ich 10 Jahre alt war..."
          },
          {
            "word": "wenn",
            "article": "",
            "plural": "payt (hozir/kelajak/takror)",
            "uz": "-ganda / har gal",
            "example": "Wenn der Sommer kommt..."
          },
          {
            "word": "während",
            "article": "",
            "plural": "bir vaqtda",
            "uz": "-ayotgan paytda",
            "example": "Während er arbeitet, telefoniert er nicht."
          },
          {
            "word": "nachdem",
            "article": "",
            "plural": "ketma-ketlik",
            "uz": "-gandan so'ng",
            "example": "Nachdem er ankam → aniqlik uchun hatte/hat!"
          },
          {
            "word": "seit / seitdem",
            "article": "",
            "plural": "boshlanish vaqti",
            "uz": "-dan beri",
            "example": "Seitdem ich Deutsch lerne, lese ich viel."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«___ ich gestern ins Kino ging, traf ich meinen Lehrer.» (1 marta o'tmish)",
              "options": [
                "Wenn",
                "Als",
                "Bis"
              ],
              "ans": 1,
              "explain": "O'tgan zamonda bir martalik voqea = Als!"
            },
            {
              "prompt": "«Immer ___ ich Zeit hatte, ging ich in den Park.» (takroriy!)",
              "options": [
                "als",
                "wenn",
                "nachdem"
              ],
              "ans": 1,
              "explain": "«Immer» (har safar, ko'p marta) → hatto o'tmishda ham «wenn»!"
            },
            {
              "prompt": "«___ er nach Deutschland kam, lernte er schnell Deutsch.» (birinchi kelishi)",
              "options": [
                "Wenn",
                "Als",
                "Während"
              ],
              "ans": 1,
              "explain": "Birinchi kelishi — hayotda bir martalik payt: Als!"
            },
            {
              "prompt": "«Nachdem ich die Prüfung bestanden ___, feiere ich mit Freunden.» (Präsens «feiere»!)",
              "options": [
                "hatte",
                "habe",
                "bin"
              ],
              "ans": 1,
              "explain": "Bosh gap hozirgi («feiere») → nachdem Perfekt «habe» oladi!"
            }
          ],
          "puzzle": {
            "uz": "Bolaligimda bu qishloqda yashar edim",
            "target": "Als ich ein Kind war, wohnte ich in diesem Dorf.",
            "words": [
              "ein",
              "ich",
              "Kind",
              "war,",
              "wohnte",
              "ich",
              "in",
              "diesem",
              "Dorf.",
              "Als"
            ],
            "explanation": "«bola bo'lganimda» o'tmishdagi bir davr → «als» va oxirida «war»."
          },
          "gapFill": {
            "sentence": "______ ich meine Hausaufgaben fertig gemacht habe, spiele ich Fußball.",
            "options": [
              "Als",
              "Während",
              "Nachdem",
              "Bis"
            ],
            "correct": 2,
            "explanation": "«tugatib bo'lganimdan keyin» (Perfekt + Präsens zamon surilishi) → Nachdem!"
          },
          "dialog": {
            "titleUz": "Bolalik va kun tartibi",
            "speakerDe": "Was hast du am liebsten gemacht, als du klein warst?",
            "speakerUz": "Kichikligingda eng ko'p nima qilishni yoqtirarding?",
            "taskUz": "«Als ich klein war, ...» bilan javob yozing.",
            "sampleDe": "Als ich klein war, spielte ich den ganzen Tag Fußball im Hof."
          },
          "writingPrompt": {
            "uz": "«Har safar dam olish kuni kelganda (wenn) biz sayrga chiqamiz» va «Kecha kelganingda (als)...» farqini yozing.",
            "hint": "Takroriy → wenn; bir marta o'tmish → als.",
            "sampleDe": "Immer wenn der Sonntag kommt, gehen wir spazieren."
          }
        },
        "questions": [
          {
            "q": "O'tmishda FAQAT BIR MARTA sodir bo'lgan payt uchun bog'lovchi:",
            "opts": [
              "wenn",
              "als",
              "während",
              "bis"
            ],
            "ans": 1,
            "hint": "als — o'tmishdagi yagona voqea/davr."
          },
          {
            "q": "O'tmishda KO'P MARTA takrorlangan ish uchun qaysi so'z olinadi?",
            "opts": [
              "als",
              "wenn (immer wenn)",
              "bevor",
              "obwohl"
            ],
            "ans": 1,
            "hint": "Takroriy holatda doim «wenn»."
          },
          {
            "q": "«___ du sprichst, höre ich aufmerksam zu.» (bir vaqtda)",
            "opts": [
              "Nachdem",
              "Während",
              "Als",
              "Bis"
            ],
            "ans": 1,
            "hint": "Bir vaqtda davom etuvchi ikki ish: Während."
          },
          {
            "q": "«Nachdem» qanday qoida talab qiladi?",
            "opts": [
              "Ikkala gap ham bir xil zamonda",
              "Zamon surilishi (Plusquamperfekt→Präteritum / Perfekt→Präsens)",
              "Fe'l 1-o'rinda",
              "zu bilan"
            ],
            "ans": 1,
            "hint": "Ergash gap bosh gapdan bir zamon oldin turadi!"
          },
          {
            "q": "«Warte hier, ___ ich zurückkomme!» (-guncha)",
            "opts": [
              "seit",
              "als",
              "bis",
              "nachdem"
            ],
            "ans": 2,
            "hint": "bis = -gunga qadar."
          }
        ]
      },
      {
        "id": 24,
        "globalId": "B1_24",
        "level": "B1",
        "title": "Die Finalsätze",
        "titleUz": "Maqsad ergash gaplari: «damit» vs «um ... zu»",
        "icon": "🏹",
        "color": "#10b981",
        "xp": 60,
        "saidovRef": {
          "section": "§ 48. Die Finalsätze (Maqsad ergash gaplari)",
          "summary": "«Wozu?» (Nima maqsadda?) savoliga ikki xil javob beriladi: ikki qismda EGA BIR XIL bo'lsa «um ... zu + Infinitiv», EGA HAR XIL bo'lsa «damit + ... + tuslangan fe'l»!",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Die Finalsätze",
          "subtitleUz": "Maqsad ergash gaplari: «damit» vs «um ... zu»",
          "tableHeaders": [
            "Bog'lovchi",
            "Ega sharti",
            "Gap oxirida nima?",
            "Misol gap"
          ],
          "tableRows": [
            [
              "um ... zu",
              "Bitta EGA (Ega 1 = Ega 2)",
              "zu + Infinitiv",
              "Ich fahre nach Berlin, um dort zu studieren."
            ],
            [
              "damit",
              "Ikki TURLI EGA (Ega 1 ≠ Ega 2)",
              "Tuslangan fe'l (oxirida!)",
              "Ich erkläre es langsam, damit du alles verstehst."
            ],
            [
              "damit (bir egada ham mumkin)",
              "Ba'zan bitta egada modal ma'nosida",
              "Tuslangan fe'l",
              "Er beeilt sich, damit er nicht zu spät kommt."
            ]
          ],
          "ruleSections": [
            {
              "title": "1. S. Saidov oltin sinovi: Ega 1 vs Ega 2 ni solishtir!",
              "color": "#10b981",
              "formula": "Men o'qiyman, MEN bilaman → um ... zu | Men tushuntiraman, SEN tushunasan → damit!",
              "explanation": "«Ota-onam menga pul berdi, MEN kitob sotib olishim uchun»: 1-ega «ota-onam», 2-ega «men» — Ega HAR XIL! Shuning uchun «um ... zu» QAT'IY XATO, faqat «damit ich ein Buch kaufen kann» to'g'ri!",
              "examples": [
                {
                  "de": "Die Lehrerin spricht laut, damit alle Studenten sie gut hören.",
                  "uz": "O'qituvchi hamma talabalar yaxshi eshitishi uchun baland gapiryapti (O'qituvchi ≠ talabalar)."
                },
                {
                  "de": "Die Studenten schreiben alles auf, um nichts zu vergessen.",
                  "uz": "Talabalar hech narsani unutmaslik uchun hammasini yozib olishmoqda (Talabalar = Talabalar → um...zu!)."
                }
              ]
            },
            {
              "title": "2. «damit» da modal fe'l qo'ymasa ham maqsad chiqadi!",
              "color": "#10b981",
              "formula": "Ich helfe dir, damit du schnell fertig wirst (kuchli va tabiiy nemischa).",
              "explanation": "«damit» ning o'zi maqsadni bildirgani uchun gap oxirida «können/sollen» ni qayta yozish shart emas, oddiy tuslangan fe'l yetarli!",
              "examples": [
                {
                  "de": "Mach das Licht an, damit ich besser lesen kann.",
                  "uz": "Yaxshiroq o'qishim uchun chiroqni yoq."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 48. Die Finalsätze (Maqsad ergash gaplari)): «Wozu?» (Nima maqsadda?) savoliga ikki xil javob beriladi: ikki qismda EGA BIR XIL bo'lsa «um ... zu + Infinitiv», EGA HAR XIL bo'lsa «damit + ... + tuslangan fe'l»!",
          "voiceScriptUz": "Die Finalsätze (Maqsad ergash gaplari: «damit» vs «um ... zu»). S. Saidov darsligi bo'yicha: «Wozu?» (Nima maqsadda?) savoliga ikki xil javob beriladi: ikki qismda EGA BIR XIL bo'lsa «um ... zu + Infinitiv», EGA HAR XIL bo'lsa «damit + ... + tuslangan fe'l»!",
          "voiceScriptDe": "Die Lehrerin spricht laut, damit alle Studenten sie gut hören."
        },
        "vocabulary": [
          {
            "word": "damit",
            "article": "",
            "plural": "maqsad bog'lovchisi",
            "uz": "-ishi uchun (har xil ega)",
            "example": "Ich wiederhole das, damit ihr es merkt."
          },
          {
            "word": "um ... zu",
            "article": "",
            "plural": "infinitiv guruhi",
            "uz": "-ish uchun (bitta ega)",
            "example": "Wir lernen, um Erfolg zu haben."
          },
          {
            "word": "wozu?",
            "article": "",
            "plural": "so'roq so'z",
            "uz": "nima maqsadda?",
            "example": "Wozu brauchst du ein Wörterbuch?"
          },
          {
            "word": "erklären",
            "article": "",
            "plural": "erklärt, erklärte",
            "uz": "tushuntirmoq",
            "example": "Ich erkläre es, damit alle es verstehen."
          },
          {
            "word": "bemerken",
            "article": "",
            "plural": "bemerkt, bemerkte",
            "uz": "payqamoq / sezmoq",
            "example": "Damit niemand es bemerkt."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«Der Vater arbeitet viel, ___ seine Kinder gut studieren.» (Ota ≠ bolalar!)",
              "options": [
                "um ... zu",
                "damit",
                "ohne ... zu"
              ],
              "ans": 1,
              "explain": "Egalar har xil (Der Vater ≠ seine Kinder) → faqat damit!"
            },
            {
              "prompt": "«Ich stehe um 6 Uhr auf, ___ pünktlich zur Arbeit zu kommen.» (Men = Men!)",
              "options": [
                "damit",
                "um",
                "weil"
              ],
              "ans": 1,
              "explain": "Bitta ega (ich) → um ... zu!"
            },
            {
              "prompt": "«Ich gebe dir mein Buch, ___ du für den Test übst.»",
              "options": [
                "um",
                "damit",
                "damit zu"
              ],
              "ans": 1,
              "explain": "Men ≠ Sen → damit + tuslangan fe'l!"
            },
            {
              "prompt": "«damit» dan keyin gap oxirida fe'l qanday shaklda turadi?",
              "options": [
                "Infinitivda",
                "Tuslangan shaklda",
                "zu bilan"
              ],
              "ans": 1,
              "explain": "damit ergash gap yaratadi → oxirida tuslangan fe'l!"
            }
          ],
          "puzzle": {
            "uz": "Men buni hamma tushunishi uchun sodda tushuntiraman",
            "target": "Ich erkläre es einfach, damit alle es verstehen.",
            "words": [
              "es",
              "erkläre",
              "einfach,",
              "damit",
              "alle",
              "es",
              "verstehen.",
              "Ich"
            ],
            "explanation": "Men ≠ hamma → «damit» va oxirida tuslangan «verstehen»."
          },
          "gapFill": {
            "sentence": "Karim fährt nach Deutschland, ______ an einer Universität zu studieren.",
            "options": [
              "damit",
              "um",
              "obwohl",
              "als"
            ],
            "correct": 1,
            "explanation": "Ikki harakatni ham Karim bajaradi (bitta ega!) va oxirida «zu studieren» turibdi → um!"
          },
          "dialog": {
            "titleUz": "Yordam va maqsad",
            "speakerDe": "Wozu lernst du jeden Tag fleißig und wie hilfst du deinen Freunden?",
            "speakerUz": "Nima uchun har kuni o'qiysan va do'stlaringga qanday yordam berasan?",
            "taskUz": "Bitta gapda «um ... zu», ikkinchisida «damit ...» qo'llab javob yozing.",
            "sampleDe": "Ich lerne Deutsch, um gut zu sprechen, und erkläre meinen Freunden die Regeln, damit sie den Test bestehen."
          },
          "writingPrompt": {
            "uz": "«Onam menga issiq choy berdi, men isinib olishim uchun» (damit ich mich aufwärmen...) gapini yozing.",
            "hint": "Egalar har xil: Meine Mutter ≠ ich → damit!",
            "sampleDe": "Meine Mutter gibt mir heißen Tee, damit ich mich aufwärme."
          }
        },
        "questions": [
          {
            "q": "«damit» qaysi holatda «um ... zu» dan afzal yoki majburiy?",
            "opts": [
              "Bitta ega bo'lganda",
              "Ikki qismda EGALAR HAR XIL bo'lganda",
              "Fe'l bo'lmaganda",
              "O'tmishda"
            ],
            "ans": 1,
            "hint": "Turli egalarda faqat «damit» ishlatiladi."
          },
          {
            "q": "«Wir öffnen das Fenster, ___ frische Luft ins Zimmer kommt.»",
            "opts": [
              "um",
              "damit",
              "statt",
              "ohne"
            ],
            "ans": 1,
            "hint": "Ega 1 = Wir, Ega 2 = frische Luft → har xil → damit!"
          },
          {
            "q": "«Ich beeile mich, ___ den Zug zu erreichen.»",
            "opts": [
              "damit",
              "um",
              "dass",
              "als"
            ],
            "ans": 1,
            "hint": "Bitta ega + «zu erreichen» → um!"
          },
          {
            "q": "«damit» gapida fe'l qayerda turadi?",
            "opts": [
              "2-o'rinda",
              "Bog'lovchi yonida",
              "Ergash gap oxirida tuslangan holda",
              "Gap boshida"
            ],
            "ans": 2,
            "hint": "Nebensatz → Verbletzt."
          },
          {
            "q": "«Wozu?» savoli nimani so'raydi?",
            "opts": [
              "Sababni (Warum)",
              "Maqsadni (Nima uchun / maqsadda)",
              "O'rinni (Wo)",
              "Vaqtni (Wann)"
            ],
            "ans": 1,
            "hint": "Wozu? — Maqsad (Finalsatz)."
          }
        ]
      }
    ]
  },
  "B2": {
    "title": "B2 — Yuqori daraja: Akademik uslub va murakkab tuzilmalar",
    "desc": "Yoyiq aniqlovchi, otlashgan sifatdoshlar, shaxssiz va holat passivi, o'zga gap hamda sifat boshqaruvi (S. Saidov §49–§56).",
    "icon": "💎",
    "color": "#f59e0b",
    "badge": "4-bosqich • B2",
    "topics": [
      {
        "id": 1,
        "globalId": "B2_1",
        "level": "B2",
        "title": "Das erweiterte Attribut",
        "titleUz": "Yoyiq aniqlovchi: artikl va ot orasidagi kengaytirilgan tuzilma",
        "icon": "📐",
        "color": "#6366f1",
        "xp": 75,
        "saidovRef": {
          "section": "§ 49. Das erweiterte Attribut (Yoyiq aniqlovchi)",
          "summary": "Ilmiy va matbuot nemis tilida ARTIKL bilan OT orasiga butun boshli izoh va Partizip I/II joylanadi: [Artikl] + [hol/to'ldiruvchi] + [Partizip+qo'shimcha] + [Ot]!",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Das erweiterte Attribut",
          "subtitleUz": "Yoyiq aniqlovchi: artikl va ot orasidagi kengaytirilgan tuzilma",
          "tableHeaders": [
            "Bosqich",
            "Yoyiq aniqlovchi (kitob/gazeta tili)",
            "Nisbiy ergash gap muqobili (sodda)"
          ],
          "tableRows": [
            [
              "1. Hozirgi faol (Partizip I)",
              "der [im Garten] spielende Junge",
              "der Junge, der im Garten spielt"
            ],
            [
              "2. O'tgan tugallangan (Partizip II)",
              "das [gestern von uns gelesene] Buch",
              "das Buch, das gestern von uns gelesen wurde"
            ],
            [
              "3. Sifatli yoyiq aniqlovchi",
              "eine [für alle Schüler sehr nützliche] Regel",
              "eine Regel, die für alle Schüler sehr nützlich ist"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Yoyiq aniqlovchini o'qish va tarjima qilish siri!",
              "color": "#6366f1",
              "formula": "Tarjimani doim OXIRIDAGI OTDAN boshlab chapga qarab o'qing (xuddi o'zbek tilidek!)",
              "explanation": "S. Saidov darsligida juda qulay usul berilgan: o'zbek tiliga tarjima qilish nemischada boshqa tillarga qaraganda oson, chunki bizda ham aniqlovchi otdan oldin keladi! Masalan: «der [seit zwei Stunden] [auf mich] [wartende] Freund» = «Ikki soatdan beri meni kutayotgan do'st»!",
              "examples": [
                {
                  "de": "Der gestern aus Berlin angekommene Gast spricht Deutsch.",
                  "uz": "Kecha Berlindan yetib kelgan mehmon nemischa gapiradi."
                },
                {
                  "de": "Das von S. Saidov geschriebene Buch ist sehr bekannt.",
                  "uz": "S. Saidov tomonidan yozilgan kitob juda mashhur."
                }
              ]
            },
            {
              "title": "2. Qanday Partizip tanlanadi? (Partizip I vs II)",
              "color": "#6366f1",
              "formula": "O'zi qilyapti → Partizip I (-end-e) | Ustida qilingan → Partizip II!",
              "explanation": "Artikl bilan ot orasidagi kelishik qo'shimchasi (-e, -en, -er, -es) FAQAT otning oldida turgan sifat/Partizipga qo'shiladi; o'rtadagi boshqa so'zlar o'zgarmaydi.",
              "examples": [
                {
                  "de": "Die auf dem Tisch liegenden Hefte gehören mir.",
                  "uz": "Stol ustida yotgan daftarlar menga tegishli (liegend + -en)."
                },
                {
                  "de": "Wir lesen den vom Lehrer korrigierten Text.",
                  "uz": "O'qituvchi tomonidan tekshirilgan matnni o'qiyapmiz."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 49. Das erweiterte Attribut (Yoyiq aniqlovchi)): Ilmiy va matbuot nemis tilida ARTIKL bilan OT orasiga butun boshli izoh va Partizip I/II joylanadi: [Artikl] + [hol/to'ldiruvchi] + [Partizip+qo'shimcha] + [Ot]!",
          "voiceScriptUz": "Das erweiterte Attribut (Yoyiq aniqlovchi: artikl va ot orasidagi kengaytirilgan tuzilma). S. Saidov darsligi bo'yicha: Ilmiy va matbuot nemis tilida ARTIKL bilan OT orasiga butun boshli izoh va Partizip I/II joylanadi: [Artikl] + [hol/to'ldiruvchi] + [Partizip+qo'shimcha] + [Ot]!",
          "voiceScriptDe": "Der gestern aus Berlin angekommene Gast spricht Deutsch."
        },
        "vocabulary": [
          {
            "word": "geschrieben",
            "article": "",
            "plural": "von ... geschriebene",
            "uz": "tomonidan yozilgan",
            "example": "Das von ihm geschriebene Buch."
          },
          {
            "word": "liegend",
            "article": "",
            "plural": "auf dem Tisch liegend",
            "uz": "...da yotgan / turgan",
            "example": "Die dort liegenden Schlüssel."
          },
          {
            "word": "wartend",
            "article": "",
            "plural": "auf jdn. wartend",
            "uz": "...ni kutayotgan",
            "example": "Der wartende Student."
          },
          {
            "word": "bekannt",
            "article": "",
            "plural": "weltweit bekannt",
            "uz": "mashhur",
            "example": "Der weltweit bekannte Autor."
          },
          {
            "word": "nützlich",
            "article": "",
            "plural": "für ... nützlich",
            "uz": "...uchun foydali",
            "example": "Eine für uns nützliche Übung."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«Der gestern ___ (kommen → yetib kelgan) Gast ist mein Onkel.»",
              "options": [
                "kommende",
                "gekommene",
                "gekommener"
              ],
              "ans": 1,
              "explain": "Kecha kelib bo'lgan + aniq artikl → gekommene!"
            },
            {
              "prompt": "«Die im Park ___ (spazieren — hozir aylanib yurgan!) Kinder lachen.»",
              "options": [
                "gespazierten",
                "spazierenden",
                "spazierende"
              ],
              "ans": 1,
              "explain": "Aniq artikl ko'plik + Partizip I: spazierenden!"
            },
            {
              "prompt": "Yoyiq aniqlovchida kelishik qo'shimchasini qaysi so'z oladi?",
              "options": [
                "Artikl yonidagi birinchi so'z",
                "Ot oldida turgan Partizip/sifat",
                "Hech biri"
              ],
              "ans": 1,
              "explain": "Doim otga bevosita yopishgan Partizip/sifat turlanadi."
            },
            {
              "prompt": "«das von uns übersetzte Wort» ni ergash gapga aylantiring:",
              "options": [
                "das Wort, das von uns übersetzt wurde",
                "das Wort, das wir übersetzt sind",
                "das Wort, wer übersetzt"
              ],
              "ans": 0,
              "explain": "Partizip II Passiv → Passiv ergash gap!"
            }
          ],
          "puzzle": {
            "uz": "Stolda turgan yangi lug'at menga juda kerak",
            "target": "Das auf dem Tisch liegende Wörterbuch ist mir wichtig.",
            "words": [
              "dem",
              "auf",
              "Tisch",
              "liegende",
              "Wörterbuch",
              "ist",
              "mir",
              "wichtig.",
              "Das"
            ],
            "explanation": "Artikl («Das») + o'rin («auf dem Tisch») + P.I («liegende») + Ot («Wörterbuch»)."
          },
          "gapFill": {
            "sentence": "Wir besprechen heute den von Professor Saidov ______ Artikel.",
            "options": [
              "schreibenden",
              "geschriebenen",
              "geschriebene",
              "geschreibt"
            ],
            "correct": 1,
            "explanation": "«den ... Artikel» (Akkusativ erkak) + yozib bo'lingan → Partizip II: geschriebenen!"
          },
          "dialog": {
            "titleUz": "Kitob va matnlarni tavsiflash",
            "speakerDe": "Welches von einem berühmten Autor geschriebene Buch liest du gern?",
            "speakerUz": "Mashhur muallif tomonidan yozilgan qaysi kitobni o'qishni yoqtirasan?",
            "taskUz": "Yoyiq aniqlovchi («Das von ... geschriebene Buch...») bilan javob yozing.",
            "sampleDe": "Das von Saidov geschriebene Lehrbuch ist mein Lieblingsbuch."
          },
          "writingPrompt": {
            "uz": "«Der Brief, der heute angekommen ist» gapini yoyiq aniqlovchi qilib qisqartirib yozing.",
            "hint": "Der + heute angekommene + Brief ...",
            "sampleDe": "Der heute angekommene Brief liegt hier."
          }
        },
        "questions": [
          {
            "q": "Yoyiq aniqlovchi gapning qayerida joylashadi?",
            "opts": [
              "Gap oxirida",
              "Artikl (yoki olmosh) bilan Ot O'RTASIDA",
              "Verguldan keyin",
              "Fe'ldan keyin"
            ],
            "ans": 1,
            "hint": "Artikl + [kengaytiruvchi bo'laklar + Partizip] + Ot."
          },
          {
            "q": "«Der laut ___ (lachen) Junge» (hozir kulayotgan):",
            "opts": [
              "gelachte",
              "lachende",
              "lachenden",
              "gelachende"
            ],
            "ans": 1,
            "hint": "Faol hozirgi holat: lachende."
          },
          {
            "q": "«Das ___ (kaufen) Auto» (sotib olingan — kelishik: Nominativ o'rta):",
            "opts": [
              "kaufende",
              "gekaufte",
              "gekauftes",
              "gekauften"
            ],
            "ans": 1,
            "hint": "das + Partizip II (-e): das gekaufte Auto."
          },
          {
            "q": "«Die in der Schule ___ Aufgaben» (yechilgan — lösen):",
            "opts": [
              "lösenden",
              "gelösten",
              "gelöste",
              "löste"
            ],
            "ans": 1,
            "hint": "Die ... gelösten Aufgaben (ko'plik aniq artikl → -en)."
          },
          {
            "q": "Nega yoyiq aniqlovchini o'zbekchaga tarjima qilish oson?",
            "opts": [
              "Chunki so'zlar bir xil",
              "Chunki o'zbek tilida ham aniqlovchi otdan oldin keladi",
              "Artikl yo'qligi uchun",
              "Fe'l bo'lmagani uchun"
            ],
            "ans": 1,
            "hint": "S. Saidov bu o'xshashlikni alohida ko'rsatadi."
          }
        ]
      },
      {
        "id": 2,
        "globalId": "B2_2",
        "level": "B2",
        "title": "Die substantivierten Partizipien",
        "titleUz": "Otlashgan sifatdoshlar I (Partizip I): der Reisende, die Anwesenden",
        "icon": "🧳",
        "color": "#0284c7",
        "xp": 75,
        "saidovRef": {
          "section": "§ 50. Substantivierte Partizipien (I)",
          "summary": "Partizip I bosh harf bilan yozilib OTGA aylanadi (sayohatchi, ishtirokchi, o'quvchi) va xuddi SIFATDEK (artiklga qarab: der Reisende ↔ ein Reisender) turlanadi!",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Die substantivierten Partizipien",
          "subtitleUz": "Otlashgan sifatdoshlar I (Partizip I): der Reisende, die Anwesenden",
          "tableHeaders": [
            "Otlashgan Partizip I",
            "Aniq artiklda",
            "Noaniq / ko'plikda",
            "Ma'nosi"
          ],
          "tableRows": [
            [
              "reisen + d",
              "der / die Reisende",
              "ein Reisender / zwei Reisende",
              "sayohat qilayotgan shaxs / sayohatchi"
            ],
            [
              "studieren + d",
              "der / die Studierende",
              "ein Studierender / alle Studierenden",
              "talaba / tahsil oluvchi"
            ],
            [
              "anwesend",
              "der Anwesende",
              "alle Anwesenden / viele Anwesende",
              "qatnashuvchi / hozir bo'lganlar"
            ],
            [
              "vorsitzen + d",
              "der Vorsitzende",
              "ein Vorsitzender",
              "rais / boshqaruvchi"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Shaxs nomlari: «-ende» (Aniq) vs «-ender / -endes» (Noaniq)!",
              "color": "#0284c7",
              "formula": "der Reisende ↔ ein Reisender! (Huddi sifatdek turlanadi!)",
              "explanation": "S. Saidov ta'kidlaydi: «der Reisende» oddiy ot («der Student») kabi EMAS, balki sifat kabi turlanadi! Shuning uchun «ein Reisende» deyish XATO — to'g'risi «ein Reisender» (erkak), «eine Reisende» (ayol), «alle Reisenden» (ko'plik aniq), «viele Reisende» (artiklsiz ko'plik)!",
              "examples": [
                {
                  "de": "Der Reisende steigt in den Zug ein.",
                  "uz": "Sayohatchi poyezdga chiqyapti."
                },
                {
                  "de": "Ein Reisender fragte nach der Abfahrtszeit.",
                  "uz": "Bir sayohatchi jo'nash vaqtini so'radi (-er!)."
                }
              ]
            },
            {
              "title": "2. Ko'plik: «die Anwesenden» vs «viele Anwesende»",
              "color": "#0284c7",
              "formula": "Artikl/alle bo'lsa → -en | Artiklsiz / einige / zwei bo'lsa → -e!",
              "explanation": "Majlis va rasmiy xabarlarda juda ko'p uchraydi: «Alle Anwesenden stimmten zu» (-en!), lekin «Einige Anwesende sprachen» (-e!).",
              "examples": [
                {
                  "de": "Die Lehrenden und Studierenden arbeiten zusammen.",
                  "uz": "O'qituvchilar va talabalar hamkorlik qilmoqda."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 50. Substantivierte Partizipien (I)): Partizip I bosh harf bilan yozilib OTGA aylanadi (sayohatchi, ishtirokchi, o'quvchi) va xuddi SIFATDEK (artiklga qarab: der Reisende ↔ ein Reisender) turlanadi!",
          "voiceScriptUz": "Die substantivierten Partizipien (Otlashgan sifatdoshlar I (Partizip I): der Reisende, die Anwesenden). S. Saidov darsligi bo'yicha: Partizip I bosh harf bilan yozilib OTGA aylanadi (sayohatchi, ishtirokchi, o'quvchi) va xuddi SIFATDEK (artiklga qarab: der Reisende ↔ ein Reisender) turlanadi!",
          "voiceScriptDe": "Der Reisende steigt in den Zug ein."
        },
        "vocabulary": [
          {
            "word": "Reisende",
            "article": "der / die",
            "plural": "die Reisenden",
            "uz": "sayohatchi",
            "example": "Alle Reisenden zeigen ihr Ticket."
          },
          {
            "word": "Studierende",
            "article": "der / die",
            "plural": "die Studierenden",
            "uz": "talaba (umumiy)",
            "example": "Die Studierenden bereiten sich vor."
          },
          {
            "word": "Anwesende",
            "article": "der / die",
            "plural": "die Anwesenden",
            "uz": "qatnashuvchi / hozirlar",
            "example": "Ich begrüße alle Anwesenden!"
          },
          {
            "word": "Vorsitzende",
            "article": "der / die",
            "plural": "die Vorsitzenden",
            "uz": "rais",
            "example": "Der Vorsitzende eröffnet die Sitzung."
          },
          {
            "word": "Teilnehmende",
            "article": "der / die",
            "plural": "die Teilnehmenden",
            "uz": "ishtirokchi",
            "example": "Vielen Dank an die Teilnehmenden!"
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«Ein ___ (reisen) hat seinen Koffer vergessen.» (erkak)",
              "options": [
                "Reisende",
                "Reisender",
                "Reisenden"
              ],
              "ans": 1,
              "explain": "Noaniq artikl «ein» dan keyin erkak Nominativ -er: Ein Reisender!"
            },
            {
              "prompt": "«Wir helfen den ___ (studieren — ko'plik Dativ).»",
              "options": [
                "Studierende",
                "Studierender",
                "Studierenden"
              ],
              "ans": 2,
              "explain": "Dativ ko'plik: den Studierenden!"
            },
            {
              "prompt": "«Alle ___ (anwesend) klatschten Beifall.»",
              "options": [
                "Anwesende",
                "Anwesenden",
                "Anwesendes"
              ],
              "ans": 1,
              "explain": "«alle» dan keyin kuchsiz ko'plik → -en: Alle Anwesenden!"
            },
            {
              "prompt": "«Drei ___ (teilnehmend — artiklsiz ko'plik!) bekamen Preise.»",
              "options": [
                "Teilnehmenden",
                "Teilnehmende",
                "Teilnehmender"
              ],
              "ans": 1,
              "explain": "Sonlardan keyin artiklsiz ko'plik → -e: drei Teilnehmende!"
            }
          ],
          "puzzle": {
            "uz": "Barcha qatnashuvchilar diqqat bilan tinglashdi",
            "target": "Alle Anwesenden hörten aufmerksam zu.",
            "words": [
              "hörten",
              "Anwesenden",
              "aufmerksam",
              "zu.",
              "Alle"
            ],
            "explanation": "«alle» dan keyin otlashgan Partizip I «-en» oladi: Alle Anwesenden."
          },
          "gapFill": {
            "sentence": "Auf dem Bahnsteig wartet ein ______ auf den Schnellzug.",
            "options": [
              "Reisende",
              "Reisenden",
              "Reisender",
              "Reisendes"
            ],
            "correct": 2,
            "explanation": "«ein» dan keyin erkak jinsi Nominativ: ein Reisender!"
          },
          "dialog": {
            "titleUz": "Sayohat va konferensiya",
            "speakerDe": "Wen trifft man im Zug oder an der Universität?",
            "speakerUz": "Poyezdda yoki universitetda kimlarni uchratish mumkin?",
            "taskUz": "Otlashgan Partizip I («Reisende», «Studierende», «Lehrende») ishlatib javob bering.",
            "sampleDe": "Im Zug trifft man viele Reisende und an der Uni viele Studierende."
          },
          "writingPrompt": {
            "uz": "«Rais (der Vorsitzende) hamma qatnashuvchilarga (allen Anwesenden) rahmat aytdi» gapini yozing.",
            "hint": "Der Vorsitzende dankt allen Anwesenden.",
            "sampleDe": "Der Vorsitzende dankt allen Anwesenden."
          }
        },
        "questions": [
          {
            "q": "«der Reisende» so'zi noaniq artikl («ein») bilan Nominativda qanday bo'ladi?",
            "opts": [
              "ein Reisende",
              "ein Reisender",
              "ein Reisenden",
              "ein Reisendes"
            ],
            "ans": 1,
            "hint": "Sifat kabi turlanib -er oladi: ein Reisender."
          },
          {
            "q": "«Alle ___ sind zufrieden.» (anwesend):",
            "opts": [
              "Anwesende",
              "Anwesenden",
              "Anwesendes",
              "Anwesender"
            ],
            "ans": 1,
            "hint": "alle + -en → Alle Anwesenden."
          },
          {
            "q": "«Zwei ___» (reisen, artiklsiz ko'plik Nom.):",
            "opts": [
              "Reisenden",
              "Reisende",
              "Reisender",
              "Reisendes"
            ],
            "ans": 1,
            "hint": "Artiklsiz ko'plik → -e: zwei Reisende."
          },
          {
            "q": "Otlashgan Partizip I nimani bildiradi?",
            "opts": [
              "Tugallangan natijani",
              "Shu harakatni bajaruvchi shaxs/narsani",
              "Faqat o'tgan zamonni",
              "Sifat darajasini"
            ],
            "ans": 1,
            "hint": "Harakat egasi (sayohatchi, qatnashuvchi)."
          },
          {
            "q": "«Ich spreche mit einem ___ (studieren, Dativ erkak).»",
            "opts": [
              "Studierender",
              "Studierende",
              "Studierenden",
              "Studierendem"
            ],
            "ans": 2,
            "hint": "einem (Dativ) dan keyin kuchsiz -en: mit einem Studierenden!"
          }
        ]
      },
      {
        "id": 3,
        "globalId": "B2_3",
        "level": "B2",
        "title": "Die substantivierten Partizipien (II)",
        "titleUz": "Otlashgan sifatdoshlar II (Partizip II): der Bekannte, der Verliebte, das Gesagte",
        "icon": "🏛️",
        "color": "#0ea5e9",
        "xp": 75,
        "saidovRef": {
          "section": "§ 51. Substantivierte Partizipien (II)",
          "summary": "Partizip II otlashganda natijaga uchragan shaxs (der Eingeladene — taklif etilgan, der Verletzte — yarador) yoki mavhum narsa (das Geschriebene — yozilgan narsa) ni bildiradi va sifatdek turlanadi!",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Die substantivierten Partizipien (II)",
          "subtitleUz": "Otlashgan sifatdoshlar II (Partizip II): der Bekannte, der Verliebte, das Gesagte",
          "tableHeaders": [
            "Otlashgan P.II",
            "Shaxs / Narsa",
            "Turlanish namunasi",
            "Ma'nosi"
          ],
          "tableRows": [
            [
              "eingeladen → Eingeladene",
              "Shaxs (m/f/Pl)",
              "der Eingeladene / ein Eingeladener",
              "taklif qilingan mehmon"
            ],
            [
              "bekannt → Bekannte",
              "Shaxs",
              "meine Bekannten / ein Bekannter",
              "tanish(lar)"
            ],
            [
              "verletzt → Verletzte",
              "Shaxs",
              "dem Verletzten helfen (Dativ!)",
              "yarador / jarohatlangan kishi"
            ],
            [
              "gesagt / gelesen (O'rta!)",
              "Mavhum narsa (das)",
              "das Gesagte / alles Gelesene / viel Geschriebenes",
              "aytilgan gap / o'qilgan narsa"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. Otlashgan Partizip I vs Partizip II farqi!",
              "color": "#0ea5e9",
              "formula": "der Prüfende (imtihon oluvchi — P.I) ↔ der Geprüfte (imtihon topshirgan/tekshirilgan — P.II)!",
              "explanation": "S. Saidov bu juftliklarni juda chiroyli solishtiradi: «der Einladende» — taklif qiluvchi mezbon (Partizip I), «der Eingeladene» — taklif qilingan mehmon (Partizip II)! Turlanish qoidasi esa bir xil — har doim SIFAT turlanishi!",
              "examples": [
                {
                  "de": "Alle Eingeladenen kamen pünktlich zur Feier.",
                  "uz": "Barcha taklif qilinganlar bazmga o'z vaqtida kelishdi."
                },
                {
                  "de": "Dem Verletzten wurde sofort geholfen.",
                  "uz": "Jarohatlanganga darhol yordam berildi (Dativ → -en!)."
                }
              ]
            },
            {
              "title": "2. O'rta jinsda mavhum otlar: «das Gesagte, das Gelernte, viel Erlebtes»",
              "color": "#0ea5e9",
              "formula": "das Erlebte (-e!) | alles Gesagte (-e!) | etwas Unerwartetes (-es!)",
              "explanation": "«Boshdan kechirilgan narsalar» («das Erlebte»), «aytilgan so'z» («das Gesagte»), «kutilmagan hodisa» («etwas Unerwartetes») BOSH HARF bilan yoziladi va «das» bilan «-e», «etwas/viel» bilan «-es» oladi!",
              "examples": [
                {
                  "de": "Man darf das Gesagte nicht vergessen.",
                  "uz": "Aytilgan gapni unutmaslik kerak."
                },
                {
                  "de": "Wir haben das Gelernte gut wiederholt.",
                  "uz": "O'rganilgan narsalarni yaxshi takrorladik."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 51. Substantivierte Partizipien (II)): Partizip II otlashganda natijaga uchragan shaxs (der Eingeladene — taklif etilgan, der Verletzte — yarador) yoki mavhum narsa (das Geschriebene — yozilgan narsa) ni bildiradi va sifatdek turlanadi!",
          "voiceScriptUz": "Die substantivierten Partizipien (II) (Otlashgan sifatdoshlar II (Partizip II): der Bekannte, der Verliebte, das Gesagte). S. Saidov darsligi bo'yicha: Partizip II otlashganda natijaga uchragan shaxs (der Eingeladene — taklif etilgan, der Verletzte — yarador) yoki mavhum narsa (das Geschriebene — yozilgan narsa) ni bildiradi va sifatdek turlanadi!",
          "voiceScriptDe": "Alle Eingeladenen kamen pünktlich zur Feier."
        },
        "vocabulary": [
          {
            "word": "Eingeladene",
            "article": "der / die",
            "plural": "die Eingeladenen",
            "uz": "taklif etilgan mehmon",
            "example": "Die Eingeladenen nahmen Platz."
          },
          {
            "word": "Verletzte",
            "article": "der / die",
            "plural": "die Verletzten",
            "uz": "jarohatlangan kishi",
            "example": "Der Arzt untersuchte den Verletzten."
          },
          {
            "word": "Verliebte",
            "article": "der / die",
            "plural": "die Verliebten",
            "uz": "oshiq / sevishganlar",
            "example": "Die Verliebten gehen spazieren."
          },
          {
            "word": "Gesagte",
            "article": "das",
            "plural": "—",
            "uz": "aytilgan so'z/fikr",
            "example": "Ich verstehe das Gesagte."
          },
          {
            "word": "Gelernte",
            "article": "das",
            "plural": "—",
            "uz": "o'rganilgan bilim",
            "example": "Wiederhole das Gelernte!"
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«Ein ___ (verletzt) wurde ins Krankenhaus gebracht.» (erkak)",
              "options": [
                "Verletzte",
                "Verletzter",
                "Verletzten"
              ],
              "ans": 1,
              "explain": "Noaniq artikl «ein» + erkak Nom → Ein Verletzter!"
            },
            {
              "prompt": "«Wir müssen das ___ (gelernt) festigen.» (das!)",
              "options": [
                "Gelernte",
                "Gelerntes",
                "Gelernten"
              ],
              "ans": 0,
              "explain": "Aniq artikl «das» dan keyin → -e: das Gelernte!"
            },
            {
              "prompt": "«Er erzählte viel ___ (erlebt).» (viel + o'rta jins!)",
              "options": [
                "Erlebte",
                "Erlebtes",
                "Erlebten"
              ],
              "ans": 1,
              "explain": "artiklsiz «viel» dan keyin → -es: viel Erlebtes!"
            },
            {
              "prompt": "«Ich begrüße alle ___ (eingeladen).»",
              "options": [
                "Eingeladene",
                "Eingeladenen",
                "Eingeladener"
              ],
              "ans": 1,
              "explain": "«alle» dan keyin ko'plikda -en: alle Eingeladenen!"
            }
          ],
          "puzzle": {
            "uz": "O'rganilgan bilimlarni muntazam takrorlash kerak",
            "target": "Man muss das Gelernte regelmäßig wiederholen.",
            "words": [
              "das",
              "muss",
              "Gelernte",
              "regelmäßig",
              "wiederholen.",
              "Man"
            ],
            "explanation": "«das Gelernte» — otlashgan Partizip II o'rta jinsda (-e)."
          },
          "gapFill": {
            "sentence": "Der Arzt kümmert sich sofort um den ______.",
            "options": [
              "Verletzter",
              "Verletzte",
              "Verletzten",
              "Verletztes"
            ],
            "correct": 2,
            "explanation": "«um + Akkusativ erkak (den)» → sifat turlanishida «-en»: den Verletzten!"
          },
          "dialog": {
            "titleUz": "Tadbir va bilimlar",
            "speakerDe": "Was machst du, um das Gelernte nicht zu vergessen?",
            "speakerUz": "O'rganilgan narsalarni unutmaslik uchun nima qilasan?",
            "taskUz": "Otlashgan Partizip II («das Gelernte», «das Geschriebene») bilan javob bering.",
            "sampleDe": "Um das Gelernte nicht zu vergessen, wiederhole ich es jeden Tag."
          },
          "writingPrompt": {
            "uz": "«Barcha taklif qilinganlar (Alle Eingeladenen) aytilgan gaplarni (das Gesagte) eslab qoldi» gapini yozing.",
            "hint": "Alle Eingeladenen + merkten sich + das Gesagte.",
            "sampleDe": "Alle Eingeladenen haben sich das Gesagte gemerkt."
          }
        },
        "questions": [
          {
            "q": "«der Geprüfte» kimni bildiradi?",
            "opts": [
              "Imtihon oluvchini",
              "Imtihondan o'tgan/tekshirilgan talabani",
              "Kuzatuvchini",
              "Ustozni"
            ],
            "ans": 1,
            "hint": "Partizip II otlashuvi = harakat natijasini olgan shaxs."
          },
          {
            "q": "«Das ___» (yozilgan narsa — schreiben):",
            "opts": [
              "Geschriebenes",
              "Geschriebene",
              "Schreibende",
              "Geschrieben"
            ],
            "ans": 1,
            "hint": "das + -e: das Geschriebene."
          },
          {
            "q": "«Etwas ___» (kutilmagan — unerwartet):",
            "opts": [
              "Unerwartete",
              "Unerwarteten",
              "Unerwartetes",
              "Unerwarteter"
            ],
            "ans": 2,
            "hint": "etwas + -es: etwas Unerwartetes!"
          },
          {
            "q": "«Mit einem ___ (bekannt — Dativ erkak)»:",
            "opts": [
              "Bekannte",
              "Bekannter",
              "Bekannten",
              "Bekanntes"
            ],
            "ans": 2,
            "hint": "Dativda -en: mit einem Bekannten."
          },
          {
            "q": "«Die ___» (taklif qilingan ayol — Akkusativ):",
            "opts": [
              "Eingeladene",
              "Eingeladener",
              "Eingeladenen",
              "Eingeladenes"
            ],
            "ans": 0,
            "hint": "die + Akk ayol = -e: Die Eingeladene."
          }
        ]
      },
      {
        "id": 4,
        "globalId": "B2_4",
        "level": "B2",
        "title": "Das unpersönliche Passiv",
        "titleUz": "Shaxssiz passiv (Egasiz harakat): Es wird hier getanzt / Hier wird gearbeitet",
        "icon": "🔕",
        "color": "#10b981",
        "xp": 75,
        "saidovRef": {
          "section": "§ 52. Das unpersönliche Passiv (Egasiz passiv)",
          "summary": "To'ldiruvchisi (Akkusativi) YO'Q fe'llardan ham («arbeiten, schlafen, tanzen, lachen, helfen») passiv yasaladi — faqat EGA bo'lmaydi, fe'l DOIM 3-shaxs birlikda («wird / wurde») qoladi!",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Das unpersönliche Passiv",
          "subtitleUz": "Shaxssiz passiv (Egasiz harakat): Es wird hier getanzt / Hier wird gearbeitet",
          "tableHeaders": [
            "Turi",
            "Misol gap",
            "Muhim qoida"
          ],
          "tableRows": [
            [
              "1-o'rinda «Es» bilan",
              "Es wird hier viel gearbeitet.",
              "«Es» faqat soxta tayanch (Platzhalter)!"
            ],
            [
              "1-o'rinda boshqa so'z!",
              "Hier wird viel gearbeitet. («Es» ketdi!)",
              "Vaqt/o'rin boshga chiqsa «Es» albatta TUSHIB QOLADI!"
            ],
            [
              "Präteritumda",
              "Gestern wurde bis Mitternacht getanzt.",
              "Doim birlik: wurde (wurden EMAS!)"
            ],
            [
              "Modal fe'l bilan",
              "Im Lesesaal darf nicht gesprochen werden.",
              "Bu yerda gaplashish mumkin emas (taqiq)."
            ]
          ],
          "ruleSections": [
            {
              "title": "1. «Es» ni qachon qo'yamiz va qachon olib tashlaymiz?",
              "color": "#10b981",
              "formula": "Gap boshida bo'lak bo'lmasa → «Es wird ...» | Boshqa so'z 1-o'ringa chiqsa → «Es» YO'Q!",
              "explanation": "S. Saidov eng keng tarqalgan xatoni tuzatadi: «Hier wird es gearbeitet» DEB BO'LMAYDI! Agar «Hier / Heute / Im Hof» 1-o'rinda tursa, «es» darhol yo'qoladi: «Heute wird gefeiert!»",
              "examples": [
                {
                  "de": "Es wird im Hof laut gelacht. ↔ Im Hof wird laut gelacht.",
                  "uz": "Hovlida baland kulishmoqda."
                },
                {
                  "de": "Sonntags wird in diesem Geschäft nicht gearbeitet.",
                  "uz": "Yakshanba kunlari bu do'konda ishlanmaydi."
                }
              ]
            },
            {
              "title": "2. Qachon ishlatiladi? — Umumiy qoida va muhit tasviri!",
              "color": "#10b981",
              "formula": "«Man raucht hier nicht» = «Hier wird nicht geraucht»",
              "explanation": "Shaxssiz passiv jamoat joylaridagi qoidalarni (Hier wird nicht geraucht!) va umumiy jarayonni («Kecha to'yda rosa raqsga tushildi») chiroyli ifodalaydi.",
              "examples": [
                {
                  "de": "Jetzt wird gegessen und dann wird gelernt!",
                  "uz": "Hozir ovqatlaniladi, keyin esa o'qiladi!"
                },
                {
                  "de": "Auf dem Fest wurde gesungen und gelacht.",
                  "uz": "Bayramda qo'shiq kuylandi va kulindi."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 52. Das unpersönliche Passiv (Egasiz passiv)): To'ldiruvchisi (Akkusativi) YO'Q fe'llardan ham («arbeiten, schlafen, tanzen, lachen, helfen») passiv yasaladi — faqat EGA bo'lmaydi, fe'l DOIM 3-shaxs birlikda («wird / wurde») qoladi!",
          "voiceScriptUz": "Das unpersönliche Passiv (Shaxssiz passiv (Egasiz harakat): Es wird hier getanzt / Hier wird gearbeitet). S. Saidov darsligi bo'yicha: To'ldiruvchisi (Akkusativi) YO'Q fe'llardan ham («arbeiten, schlafen, tanzen, lachen, helfen») passiv yasaladi — faqat EGA bo'lmaydi, fe'l DOIM 3-shaxs birlikda («wird / wurde») qoladi!",
          "voiceScriptDe": "Es wird im Hof laut gelacht. ↔ Im Hof wird laut gelacht."
        },
        "vocabulary": [
          {
            "word": "wird gearbeitet",
            "article": "",
            "plural": "unpersönliches Passiv",
            "uz": "ishlanmoqda",
            "example": "In diesem Büro wird hart gearbeitet."
          },
          {
            "word": "wird gesprochen",
            "article": "",
            "plural": "unpersönliches Passiv",
            "uz": "gaplashilmoqda",
            "example": "Hier wird nur Deutsch gesprochen."
          },
          {
            "word": "wurde gefeiert",
            "article": "",
            "plural": "Prät. unpers. Passiv",
            "uz": "nishonlandi",
            "example": "Am Abend wurde gefeiert."
          },
          {
            "word": "wird geholfen (+Dat)",
            "article": "",
            "plural": "Dativ bilan egasiz passiv",
            "uz": "yordam beriladi",
            "example": "Den Gästen wird geholfen."
          },
          {
            "word": "Lesesaal",
            "article": "der",
            "plural": "die Lesesäle",
            "uz": "o'quv zali",
            "example": "Im Lesesaal wird geschwiegen."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "Qaysi gap TO'G'RI?",
              "options": [
                "Hier wird es viel gearbeitet.",
                "Hier wird viel gearbeitet.",
                "Hier werden viel gearbeitet."
              ],
              "ans": 1,
              "explain": "«Hier» boshga chiqqanda «es» tushadi va fe'l birlik «wird» qoladi!"
            },
            {
              "prompt": "«Am Wochenende ___ im Club viel getanzt.» (Präteritum)",
              "options": [
                "wurde",
                "wurden",
                "worden"
              ],
              "ans": 0,
              "explain": "Ega yo'q → doim 3-shaxs birlik: wurde!"
            },
            {
              "prompt": "Shaxssiz passivni «es» bilan 1-o'rinda qanday boshlaymiz?",
              "options": [
                "Es wird heute geschrieben.",
                "Wird es heute geschrieben.",
                "Man es wird geschrieben."
              ],
              "ans": 0,
              "explain": "Gap boshida boshqa bo'lak bo'lmasa: Es wird...!"
            },
            {
              "prompt": "«Im Krankenhaus ___ nicht laut gesprochen.» (mumkin emas)",
              "options": [
                "muss",
                "darf",
                "wirden"
              ],
              "ans": 1,
              "explain": "Taqiq: darf nicht ... werden!"
            }
          ],
          "puzzle": {
            "uz": "Bu xonada faqat nemis tilida gaplashiladi",
            "target": "In diesem Raum wird nur Deutsch gesprochen.",
            "words": [
              "Raum",
              "diesem",
              "wird",
              "nur",
              "Deutsch",
              "gesprochen.",
              "In"
            ],
            "explanation": "«In diesem Raum» 1-o'rinda → «es» tushib qoladi, «wird» birlikda!"
          },
          "gapFill": {
            "sentence": "Gestern Abend ______ auf der Hochzeit lange gesungen und getanzt.",
            "options": [
              "wurden",
              "wurde",
              "wird",
              "worden"
            ],
            "correct": 1,
            "explanation": "Shaxssiz passivda bajaruvchilar ko'p bo'lsa ham fe'l birlikda: wurde!"
          },
          "dialog": {
            "titleUz": "Jamoat joyi qoidalari",
            "speakerDe": "Wie sagt man höflich im Museum oder in der Bibliothek, was dort erlaubt oder verboten ist?",
            "speakerUz": "Muzey yoki kutubxonada ruxsat/taqiqni shaxssiz passivda qanday aytiladi?",
            "taskUz": "«Hier wird ...» yoki «Hier darf nicht ... werden» bilan javob yozing.",
            "sampleDe": "Im Museum wird leise gesprochen und es darf nicht fotografiert werden."
          },
          "writingPrompt": {
            "uz": "«Man arbeitet hier bis 18 Uhr» gapini shaxssiz passivga aylantiring («Hier wird...»).",
            "hint": "«man» va «es» ni qo'ymang!",
            "sampleDe": "Hier wird bis achtzehn Uhr gearbeitet."
          }
        },
        "questions": [
          {
            "q": "Shaxssiz passivda fe'l qaysi shaxs va sonda turadi?",
            "opts": [
              "3-shaxs ko'plik",
              "Doim 3-shaxs birlik (wird / wurde)",
              "1-shaxs birlik",
              "Modalga qarab"
            ],
            "ans": 1,
            "hint": "Haqiqiy ega yo'qligi uchun doim 3-shaxs birlik."
          },
          {
            "q": "«Es wird heute viel gelacht» da «Heute» ni 1-o'ringa chiqarsak nima bo'ladi?",
            "opts": [
              "Heute es wird...",
              "Heute wird es...",
              "Heute wird viel gelacht.",
              "Heute werden viel gelacht."
            ],
            "ans": 2,
            "hint": "Soxta «es» yo'qoladi: Heute wird viel gelacht!"
          },
          {
            "q": "Qaysi fe'ldan SHAXSSIZ passiv yasaladi?",
            "opts": [
              "schlafen, tanzen, arbeiten",
              "haben, besitzen, kennen",
              "sein, bleiben",
              "wissen"
            ],
            "ans": 0,
            "hint": "Harakat bildiruvchi o'timsiz (Akkusativsiz) fe'llardan!"
          },
          {
            "q": "«In der Pause ___ viel gelacht und geredet.» (Präteritum):",
            "opts": [
              "wurden",
              "wurde",
              "sind",
              "hat"
            ],
            "ans": 1,
            "hint": "Birlik shakli: wurde."
          },
          {
            "q": "Shaxssiz passivning asosiy ma'nosi:",
            "opts": [
              "Aniq shaxsga urg'u berish",
              "Bajaruvchisiz umumiy harakat va muhit/qoidani aytish",
              "Kelajak reja",
              "Buyruq"
            ],
            "ans": 1,
            "hint": "Kim emas, nima sodir bo'layotgani muhim."
          }
        ]
      },
      {
        "id": 5,
        "globalId": "B2_5",
        "level": "B2",
        "title": "Die Konstruktion sein + Partizip II",
        "titleUz": "Holat passivi (Zustandspassiv): jarayon emas — TAYYOR NATIJA!",
        "icon": "🏪",
        "color": "#f59e0b",
        "xp": 75,
        "saidovRef": {
          "section": "§ 53. Zustandspassiv (sein + Partizip II)",
          "summary": "«werden + P.II» = JARAYON (Vorgangspassiv: eshik ochilyapti). «sein + P.II» = TUGAGAN HOLAT / NATIJA (Zustandspassiv: eshik ALLAQACHON OCHIQ)!",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Die Konstruktion sein + Partizip II",
          "subtitleUz": "Holat passivi (Zustandspassiv): jarayon emas — TAYYOR NATIJA!",
          "tableHeaders": [
            "Solishtirish",
            "Vorgangspassiv (Jarayon: werden)",
            "Zustandspassiv (Holat/Natija: sein)"
          ],
          "tableRows": [
            [
              "Präsens",
              "Das Geschäft wird um 9 Uhr geöffnet (ochilmoqda).",
              "Das Geschäft ist schon geöffnet (allaqachon ochiq!)."
            ],
            [
              "Präteritum",
              "Die Tür wurde geschlossen (yopildi — jarayon).",
              "Die Tür war geschlossen (yopiq edi — holat)."
            ],
            [
              "Ma'nosi",
              "Harakat ayni paytda sodir bo'lyapti",
              "Avval bajarilgan ishning NATIJASI ko'rinib turibdi"
            ],
            [
              "«von» bormi?",
              "Odatda «von ...» bor (bajaruvchi)",
              "«von» deyarli qo'llanmaydi (chunki natija muhim!)"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. S. Saidovning mashhur misoli: Deraza va Do'kon!",
              "color": "#f59e0b",
              "formula": "wird geöffnet (hozir kalit bilan ochyapti) ↔ ist geöffnet (deraza allaqachon ochiq turibdi!)",
              "explanation": "Xatni yozib bo'ldingiz — endi u stol ustida tayyor turibdi: «Der Brief ist geschrieben!» («Der Brief wird geschrieben» emas, chunki yozish tugagan!). Shu kabi «Der Tisch ist gedeckt» (dasturxon tuzalgan), «Das Haus ist zerstört» (uy vayron holatda).",
              "examples": [
                {
                  "de": "Um 8 Uhr wird die Tür aufgeschlossen; um 8:05 ist sie aufgeschlossen.",
                  "uz": "8:00 da eshik ochiladi (jarayon); 8:05 da u ochiq (holat)."
                },
                {
                  "de": "Alle Fenster waren fest geschlossen.",
                  "uz": "Hamma derazalar mahkam yopiq edi (Präteritum Zustandspassiv)."
                }
              ]
            },
            {
              "title": "2. Zustandspassiv Perfekt bilan adashtirmang!",
              "color": "#f59e0b",
              "formula": "harakat fe'li + sein = Perfekt Aktiv (ist gekommen) ↔ o'tishli fe'l + sein = Zustandspassiv (ist gekocht)!",
              "explanation": "«ist» ikki joyda keladi: «Er ist gefahren» (u haydab ketdi — o'tishsiz harakat fe'li Perfekti) ↔ «Die Suppe ist gekocht» (sho'rva pishib tayyor — o'tishli fe'ldan Zustandspassiv!).",
              "examples": [
                {
                  "de": "Die Arbeit ist endlich beendet!",
                  "uz": "Ish nihoyat tugatilgan (tayyor holat)!"
                },
                {
                  "de": "Mein Handy ist leider kaputt / repariert.",
                  "uz": "Telefonim tuzatilgan."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 53. Zustandspassiv (sein + Partizip II)): «werden + P.II» = JARAYON (Vorgangspassiv: eshik ochilyapti). «sein + P.II» = TUGAGAN HOLAT / NATIJA (Zustandspassiv: eshik ALLAQACHON OCHIQ)!",
          "voiceScriptUz": "Die Konstruktion sein + Partizip II (Holat passivi (Zustandspassiv): jarayon emas — TAYYOR NATIJA!). S. Saidov darsligi bo'yicha: «werden + P.II» = JARAYON (Vorgangspassiv: eshik ochilyapti). «sein + P.II» = TUGAGAN HOLAT / NATIJA (Zustandspassiv: eshik ALLAQACHON OCHIQ)!",
          "voiceScriptDe": "Um 8 Uhr wird die Tür aufgeschlossen; um 8:05 ist sie aufgeschlossen."
        },
        "vocabulary": [
          {
            "word": "ist geöffnet",
            "article": "",
            "plural": "Zustandspassiv",
            "uz": "ochiq (holat)",
            "example": "Die Bibliothek ist bis 20 Uhr geöffnet."
          },
          {
            "word": "ist geschlossen",
            "article": "",
            "plural": "Zustandspassiv",
            "uz": "yopiq (holat)",
            "example": "Am Sonntag ist das Büro geschlossen."
          },
          {
            "word": "ist gedeckt",
            "article": "",
            "plural": "decken → Zustandsp.",
            "uz": "tuzalgan (dasturxon)",
            "example": "Der Tisch ist schon gedeckt."
          },
          {
            "word": "ist erledigt",
            "article": "",
            "plural": "erledigen → Zustandsp.",
            "uz": "bajarilgan / bitgan",
            "example": "Alle Aufgaben sind erledigt."
          },
          {
            "word": "ist besetzt",
            "article": "",
            "plural": "besetzen → Zustandsp.",
            "uz": "band (joy/telefon)",
            "example": "Dieser Platz ist leider besetzt."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«Wir stehen vor dem Laden, aber die Tür ___ schon ___.» (yopiq — holat!)",
              "options": [
                "wird / geschlossen",
                "ist / geschlossen",
                "hat / geschlossen"
              ],
              "ans": 1,
              "explain": "Natija/holat (yopiq ekan) → sein + P.II: ist geschlossen!"
            },
            {
              "prompt": "«Punkt 9 Uhr ___ das Geschäft vom Verkäufer ___.» (harakat/jarayon!)",
              "options": [
                "ist / geöffnet",
                "wird / geöffnet",
                "war / geöffnet"
              ],
              "ans": 1,
              "explain": "Sotuvchi tomonidan ochilish jarayoni (9:00 da) → wird geöffnet!"
            },
            {
              "prompt": "«Gestern Abend ___ das Licht im Saal schon ausgeschaltet.» (o'tgan holat)",
              "options": [
                "wurde",
                "war",
                "hatte"
              ],
              "ans": 1,
              "explain": "O'tgan holat passivi (Präteritum) = war + Partizip II!"
            },
            {
              "prompt": "«Dieser Stuhl ist ___.» (band — besetzen)",
              "options": [
                "besetzt",
                "gebesetzt",
                "besetzen"
              ],
              "ans": 0,
              "explain": "be- ajralmas old qo'shimcha → besetzt!"
            }
          ],
          "puzzle": {
            "uz": "Kechirasiz, bu joy allaqachon band",
            "target": "Entschuldigung, dieser Platz ist schon besetzt.",
            "words": [
              "Platz",
              "dieser",
              "ist",
              "schon",
              "besetzt.",
              "Entschuldigung,"
            ],
            "explanation": "«ist besetzt» = holat passivi (Zustandspassiv)."
          },
          "gapFill": {
            "sentence": "Als wir ankamen, ______ das Abendessen zum Glück schon fertig gekocht.",
            "options": [
              "wurde",
              "war",
              "hatte",
              "ist"
            ],
            "correct": 1,
            "explanation": "«als wir ankamen» (o'tgan zamonda tayyor holat!) → Präteritum Zustandspassiv: war ... gekocht!"
          },
          "dialog": {
            "titleUz": "Do'kon va restoran holati",
            "speakerDe": "Ist dein Lieblingsgeschäft sonntags geöffnet oder geschlossen?",
            "speakerUz": "Sevimli do'koning yakshanba kunlari ochiq bo'ladimi yoki yopiqmi?",
            "taskUz": "Zustandspassiv («ist geöffnet» / «ist geschlossen») bilan javob yozing.",
            "sampleDe": "Am Sonntag ist mein Lieblingsgeschäft leider geschlossen."
          },
          "writingPrompt": {
            "uz": "«Dasturxon allaqachon tuzalgan» (Der Tisch ist gedeckt) va «Uyni bo'yashyapti» (Das Haus wird gestrichen) farqini ko'rsatuvchi 1 ta gap yozing.",
            "hint": "Tayyor holatda «ist + P.II», jarayonda «wird + P.II» ishlating.",
            "sampleDe": "Der Tisch ist schon gedeckt, und das Essen wird gerade serviert."
          }
        },
        "questions": [
          {
            "q": "Zustandspassiv (holat passivi) nimani bildiradi?",
            "opts": [
              "Jarayonning boshlanishini",
              "Oldin bajarilgan harakatning tayyor NATIJASI va holatini",
              "Kelajak rejasini",
              "Buyruqni"
            ],
            "ans": 1,
            "hint": "sein + Partizip II = natija / tayyor holat."
          },
          {
            "q": "«Das Fenster ___ den ganzen Tag geöffnet.» (ochiq turdi — o'tgan holat)",
            "opts": [
              "wurde",
              "war",
              "hat",
              "ist"
            ],
            "ans": 1,
            "hint": "Präteritum Zustandspassiv: war geöffnet."
          },
          {
            "q": "Qaysi gap JARAYONni (Vorgangspassiv) bildiradi?",
            "opts": [
              "Die Aufgabe ist gelöst.",
              "Die Aufgabe wird gerade gelöst.",
              "Die Aufgabe war gelöst.",
              "Die Tür ist zu."
            ],
            "ans": 1,
            "hint": "wird ... gelöst (gerade!) = ayni jarayon."
          },
          {
            "q": "«Diese Straße ist ___» (ta'mirlanib bo'lingan — reparieren):",
            "opts": [
              "repariert",
              "gerepariert",
              "reparieren",
              "worden repariert"
            ],
            "ans": 0,
            "hint": "-ieren fe'llarida ge- yo'q: ist repariert."
          },
          {
            "q": "«Die Blätter sind gefallen» nimaga misol?",
            "opts": [
              "Zustandspassiv",
              "Oddiy Perfekt Aktiv (fallen harakat/holat o'zgarishi)",
              "Futur",
              "Konjunktiv"
            ],
            "ans": 1,
            "hint": "fallen o'timsiz harakat fe'li → Perfekt Aktiv!"
          }
        ]
      },
      {
        "id": 6,
        "globalId": "B2_6",
        "level": "B2",
        "title": "Der Gebrauch des Konjunktivs in der indirekten Rede",
        "titleUz": "O'zga gapda Konjunktiv (Indirekte Rede): K.I va almashtirish qoidasi",
        "icon": "📰",
        "color": "#6366f1",
        "xp": 75,
        "saidovRef": {
          "section": "§ 54. Konjunktiv in der indirekten Rede",
          "summary": "O'zga gapni yetkazishda asosiy qoida: 1) Avval Konjunktiv I (er sei, er habe, er wisse); 2) Agar K.I Indikativ bilan bir xil bo'lsa (ich, wir, sie ko'plik) → darhol Konjunktiv II (hätten, kämen, würden + Inf.) olinadi!",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Der Gebrauch des Konjunktivs in der indirekten Rede",
          "subtitleUz": "O'zga gapda Konjunktiv (Indirekte Rede): K.I va almashtirish qoidasi",
          "tableHeaders": [
            "Shaxs / Fe'l",
            "Indikativ",
            "Konjunktiv I",
            "Qaysi biri ishlatiladi? (Saidov qoidasi!)"
          ],
          "tableRows": [
            [
              "er / sie / es (kommen)",
              "kommt",
              "komme",
              "K.I aniq farqlanadi → er komme!"
            ],
            [
              "sie (ko'plik — kommen)",
              "kommen",
              "kommen (BIR XIL!)",
              "Farq yo'q → K.II: sie kämen / würden kommen!"
            ],
            [
              "ich (haben)",
              "habe",
              "habe (BIR XIL!)",
              "Farq yo'q → K.II: ich hätte!"
            ],
            [
              "sein (BARCHA shaxsda aniq!)",
              "bin / bist / ist / sind",
              "sei / seiest / sei / seien",
              "«sein» HAMMA shaxsda aniq → doim K.I (sei, seien)!"
            ],
            [
              "buyruqni yetkazish!",
              "«Kommen Sie bitte!»",
              "solle / möge + Inf.",
              "Er bat mich, ich solle / möge kommen."
            ]
          ],
          "ruleSections": [
            {
              "title": "1. «Ersatzregel» (Almashtirish qoidasi) — 3 qadamli algoritm!",
              "color": "#6366f1",
              "formula": "1) K.I yoz → 2) Indikativ bilan bir xilmi? → 3) Ha bo'lsa K.II (yoki würde + Inf.) qo'y!",
              "explanation": "S. Saidov bu algoritmni juda aniq beradi: «Die Studenten sagen: Wir haben viel Zeit.» Agar «sie haben» desak, u Indikativdan ajralmaydi! Shuning uchun «sie hätten» deyiladi. Agar «ich bin» → «sei» bo'lsa (ich sei ≠ ich bin!), K.I ning o'zi qoladi!",
              "examples": [
                {
                  "de": "Der Zeuge sagte, er sei dort gewesen, seine Freunde hätten nichts gesehen.",
                  "uz": "Guvoh o'sha yerda bo'lganini (sei), do'stlari esa hech narsa ko'rmaganini (hätten!) aytdi."
                },
                {
                  "de": "Sie fragten mich, ob ich käme (yoki kommen würde).",
                  "uz": "Ular mendan kelishimni so'rashdi."
                }
              ]
            },
            {
              "title": "2. Buyruq va so'roq gapni o'zga gapga aylantirish!",
              "color": "#6366f1",
              "formula": "Buyruq → sollen / mögen (K.I: solle, möge) | Ha/yo'q savol → ob | W-savol → W-so'z!",
              "explanation": "To'g'ridan-to'g'ri buyruq «Lern die Wörter!» o'zga gapga o'tganda «Er sagte, ich solle (yoki möge) die Wörter lernen» bo'ladi!",
              "examples": [
                {
                  "de": "Der Arzt riet dem Patienten, er solle mehr spazieren gehen.",
                  "uz": "Shifokor bemorga ko'proq sayr qilishni maslahat berdi."
                },
                {
                  "de": "Er fragte, wann der Unterricht beginne.",
                  "uz": "U dars qachon boshlanishini so'radi."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 54. Konjunktiv in der indirekten Rede): O'zga gapni yetkazishda asosiy qoida: 1) Avval Konjunktiv I (er sei, er habe, er wisse); 2) Agar K.I Indikativ bilan bir xil bo'lsa (ich, wir, sie ko'plik) → darhol Konjunktiv II (hätten, kämen, würden + Inf.) olinadi!",
          "voiceScriptUz": "Der Gebrauch des Konjunktivs in der indirekten Rede (O'zga gapda Konjunktiv (Indirekte Rede): K.I va almashtirish qoidasi). S. Saidov darsligi bo'yicha: O'zga gapni yetkazishda asosiy qoida: 1) Avval Konjunktiv I (er sei, er habe, er wisse); 2) Agar K.I Indikativ bilan bir xil bo'lsa (ich, wir, sie ko'plik) → darhol Konjunktiv II (hätten, kämen, würden + Inf.) olinadi!",
          "voiceScriptDe": "Der Zeuge sagte, er sei dort gewesen, seine Freunde hätten nichts gesehen."
        },
        "vocabulary": [
          {
            "word": "sei / seien",
            "article": "",
            "plural": "sein (K.I birlik/ko'plik)",
            "uz": "ekan / ekanlar",
            "example": "Sie sagten, sie seien bereit."
          },
          {
            "word": "müsse / könne",
            "article": "",
            "plural": "modal K.I (3-shaxs)",
            "uz": "kerak emish / olar emish",
            "example": "Er meint, er müsse gehen."
          },
          {
            "word": "solle / möge",
            "article": "",
            "plural": "buyruqni yetkazish",
            "uz": "...ishi kerakligini",
            "example": "Sie bat ihn, er möge warten."
          },
          {
            "word": "hätten / kämen",
            "article": "",
            "plural": "almashtirish K.II",
            "uz": "bor emish / kelarmish",
            "example": "Sie behaupten, sie hätten Recht."
          },
          {
            "word": "laut (+Dat)",
            "article": "",
            "plural": "matbuot iborasi",
            "uz": "...ga ko'ra",
            "example": "Laut dem Bericht sei alles ruhig."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«Die Eltern sagten: Wir kommen um 6.» → Indirekte Rede (almashtirish!):",
              "options": [
                "... sie kommen um 6.",
                "... sie kämen (yoki würden kommen) um 6.",
                "... sie kamen um 6."
              ],
              "ans": 1,
              "explain": "«sie kommen» Indikativ bilan bir xil → K.II: kämen / würden kommen!"
            },
            {
              "prompt": "«Die Eltern sagten: Wir sind zu Hause.» → sein K.I:",
              "options": [
                "... sie wären zu Hause.",
                "... sie seien zu Hause.",
                "... sie sind zu Hause."
              ],
              "ans": 1,
              "explain": "«sein» ko'plikda (seien ≠ sind) farqlangani uchun K.I «seien» qoladi!"
            },
            {
              "prompt": "«Der Lehrer sagte: Leset / Lest den Text!» → Indirekte Rede:",
              "options": [
                "... wir leset den Text.",
                "... wir sollten / sollten den Text lesen.",
                "... wir sollen."
              ],
              "ans": 1,
              "explain": "Buyruqda sollen/mögen: wir sollten (yoki er solle) + Infinitiv!"
            },
            {
              "prompt": "«Er fragte: Habt ihr Zeit?» → Indirekte Rede:",
              "options": [
                "ob wir hätten Zeit",
                "ob wir Zeit hätten",
                "dass wir Zeit hätten"
              ],
              "ans": 1,
              "explain": "Savolda «ob» + «wir haben» Ind. bilan bir xil → K.II «hätten» oxirida!"
            }
          ],
          "puzzle": {
            "uz": "Ular barcha vazifalarni o'z vaqtida bajarganliklarini aytishdi",
            "target": "Sie sagten, sie hätten alle Aufgaben rechtzeitig gemacht.",
            "words": [
              "sie",
              "sagten,",
              "hätten",
              "alle",
              "Aufgaben",
              "rechtzeitig",
              "gemacht.",
              "Sie"
            ],
            "explanation": "«sie haben» Indikativ bilan bir xil bo'lgani uchun o'rniga K.II «hätten» qo'yiladi!"
          },
          "gapFill": {
            "sentence": "Der Dekan betonte, alle Studenten ______ an der Konferenz teilnehmen.",
            "options": [
              "müssen",
              "müssten",
              "muss",
              "mussten"
            ],
            "correct": 1,
            "explanation": "«alle Studenten» (3-shaxs ko'plik): «müssen» Indikativ bilan bir xil bo'lgani uchun K.II «müssten» olinadi!"
          },
          "dialog": {
            "titleUz": "Jurnalist hisoboti",
            "speakerDe": "Was hat der Lehrer gestern über die neue Prüfung gesagt?",
            "speakerUz": "Kecha o'qituvchi yangi imtihon haqida nima dedi?",
            "taskUz": "Indirekte Rede («Er sagte, die Prüfung sei ... und wir müssten / sollten ...») bilan yozing.",
            "sampleDe": "Er sagte, die Prüfung sei nicht schwer, aber wir müssten fleißig üben."
          },
          "writingPrompt": {
            "uz": "«U mendan: Derazani yop! — deb so'radi» buyrug'ini Indirekte Rede ga aylantiring (er solle / ich solle).",
            "hint": "Er bat mich, ich solle (yoki möge) das Fenster schließen.",
            "sampleDe": "Er bat mich, ich solle das Fenster schließen."
          }
        },
        "questions": [
          {
            "q": "O'zga gapda K.I o'rniga K.II qachon qo'yiladi?",
            "opts": [
              "Hech qachon",
              "K.I shakli Indikativ bilan 100% bir xil bo'lib qolganda",
              "Faqat er/sie birlikda",
              "Faqat sein da"
            ],
            "ans": 1,
            "hint": "Ersatzregel (almashtirish qoidasi)."
          },
          {
            "q": "Qaysi fe'lning K.I ko'pligi (seien) Indikativdan (sind) aniq farqlanadi?",
            "opts": [
              "haben",
              "kommen",
              "sein",
              "lernen"
            ],
            "ans": 2,
            "hint": "sind ≠ seien, shuning uchun «seien» saqlanadi!"
          },
          {
            "q": "Buyruq gap o'zga gapga o'tkazilganda qaysi modal fe'l qo'llanadi?",
            "opts": [
              "wollen",
              "dürfen",
              "sollen / mögen",
              "werden"
            ],
            "ans": 2,
            "hint": "er solle / er möge + Infinitiv."
          },
          {
            "q": "«Sie meinte: Ich habe das Buch verloren.» → K.I:",
            "opts": [
              "Sie meinte, sie hat...",
              "Sie meinte, sie habe das Buch verloren.",
              "Sie meinte, sie haben...",
              "Sie meinte, sie hattest..."
            ],
            "ans": 1,
            "hint": "3-shaxs birlik: sie habe (≠ sie hat)!"
          },
          {
            "q": "«Er fragte: Kommst du?» → Indirekte Rede:",
            "opts": [
              "Er fragte, ob du kommst.",
              "Er fragte, ob ich käme / komme.",
              "Er fragte, dass ich komme.",
              "Er fragte, wann ich komme."
            ],
            "ans": 1,
            "hint": "Ha/yo'q savol → «ob» + fe'l oxirida!"
          }
        ]
      },
      {
        "id": 7,
        "globalId": "B2_7",
        "level": "B2",
        "title": "Der Gebrauch des Konjunktivs im Satzgefüge",
        "titleUz": "Qo'shma gapda Konjunktiv: Irreal Bedingungs-, Vergleichs- va Folgesatz",
        "icon": "🔀",
        "color": "#8b5cf6",
        "xp": 75,
        "saidovRef": {
          "section": "§ 55. Konjunktiv im Satzgefüge (Murakkab gaplarda K.II)",
          "summary": "Murakkab ergash gaplarda Konjunktiv II 3 asosiy vazifada keladi: 1) Shart (wenn); 2) Qiyos (als ob / als wenn); 3) Amalga oshmagan to'siq/natija (ohne dass / als dass)!",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Der Gebrauch des Konjunktivs im Satzgefüge",
          "subtitleUz": "Qo'shma gapda Konjunktiv: Irreal Bedingungs-, Vergleichs- va Folgesatz",
          "tableHeaders": [
            "Ergash gap turi",
            "Bog'lovchi",
            "Misol gap",
            "Ma'nosi"
          ],
          "tableRows": [
            [
              "Nereal shart (Konditional)",
              "wenn ... (yoki wenn siz)",
              "Wenn er aufmerksam gewesen wäre, hätte er keinen Fehler gemacht.",
              "E'tiborli bo'lganida xato qilmasdi."
            ],
            [
              "Nereal qiyos (Komparativ)",
              "als ob / als wenn / als",
              "Sie sah mich an, als ob sie mich nicht gekannt hätte.",
              "U menga go'yo tanimaydigandek qaradi."
            ],
            [
              "Amalga oshmagan natija (Konsekutiv)",
              "zu + sifat + als dass + K.II!",
              "Die Aufgabe ist zu schwer, als dass ein Anfänger sie lösen könnte.",
              "Vazifa boshlovchi yechishi uchun haddan tashqari qiyin."
            ],
            [
              "Inkorsiz natija",
              "ohne dass + K.II",
              "Er ging, ohne dass jemand ihn bemerkt hätte.",
              "Hech kim uni payqamasdan ketib qoldi."
            ]
          ],
          "ruleSections": [
            {
              "title": "1. «zu ... als dass + Konjunktiv II» — «Haddan tashqari ... shuning uchun mumkin emas!»",
              "color": "#8b5cf6",
              "formula": "Es ist zu kalt, als dass wir baden könnten.",
              "explanation": "S. Saidov bu chiroyli B2/C1 konstruksiyasini maxsus mashqlar bilan beradi: bosh gapda inkor yo'q, lekin «zu + sifat» (juda ham) va «als dass + K.II (könnte/würde)» gapga «...qila olmaydigan darajada» ma'nosini beradi!",
              "examples": [
                {
                  "de": "Der Text ist zu lang, als dass wir ihn heute übersetzen könnten.",
                  "uz": "Matn bugun tarjima qila olmaydigan darajada uzun."
                },
                {
                  "de": "Er ist noch zu jung, als dass er allein reisen dürfte.",
                  "uz": "U yolg'iz sayohat qilish uchun hali juda yosh."
                }
              ]
            },
            {
              "title": "2. «ohne dass» (2 ta har xil ega!) va «als» («ob» siz qiyos)",
              "color": "#8b5cf6",
              "formula": "Egalar har xil → ohne dass + K.II | als + K.II (ergashdan darhol keyin fe'l!)",
              "explanation": "Esingizda bo'lsa, bitta ega bo'lganda «ohne ... zu» ishlatardik. Agar harakatni boshqa odam bajarmagan bo'lsa → «ohne dass» + Konjunktiv II! «als ob» da esa «ob» tushsa fe'l darhol «als» yoniga chiqadi.",
              "examples": [
                {
                  "de": "Sie verließ das Zimmer, ohne dass wir es gemerkt hätten.",
                  "uz": "Biz sezmasdan u xonadan chiqib ketdi."
                },
                {
                  "de": "Er spricht, als wäre er schon jahrelang in Berlin gewesen.",
                  "uz": "U go'yo yillab Berlinda yashagandek gapiradi (als + wäre!)."
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 55. Konjunktiv im Satzgefüge (Murakkab gaplarda K.II)): Murakkab ergash gaplarda Konjunktiv II 3 asosiy vazifada keladi: 1) Shart (wenn); 2) Qiyos (als ob / als wenn); 3) Amalga oshmagan to'siq/natija (ohne dass / als dass)!",
          "voiceScriptUz": "Der Gebrauch des Konjunktivs im Satzgefüge (Qo'shma gapda Konjunktiv: Irreal Bedingungs-, Vergleichs- va Folgesatz). S. Saidov darsligi bo'yicha: Murakkab ergash gaplarda Konjunktiv II 3 asosiy vazifada keladi: 1) Shart (wenn); 2) Qiyos (als ob / als wenn); 3) Amalga oshmagan to'siq/natija (ohne dass / als dass)!",
          "voiceScriptDe": "Der Text ist zu lang, als dass wir ihn heute übersetzen könnten."
        },
        "vocabulary": [
          {
            "word": "als dass (+K.II)",
            "article": "",
            "plural": "zu + sifat + als dass",
            "uz": "shunchalik ...ki, ... mumkin emas",
            "example": "Zu schwer, als dass er es schaffte."
          },
          {
            "word": "ohne dass (+K.II)",
            "article": "",
            "plural": "har xil ega + inkor",
            "uz": "-masdan (boshqa shaxs)",
            "example": "Ohne dass du gefragt hättest."
          },
          {
            "word": "als (+K.II)",
            "article": "",
            "plural": "ob tushgan qiyos",
            "uz": "go'yo ...-dek",
            "example": "Als hätte er nichts gehört."
          },
          {
            "word": "aussehen",
            "article": "",
            "plural": "sieht aus, sah aus",
            "uz": "ko'rinmoq",
            "example": "Du siehst aus, als wärst du müde."
          },
          {
            "word": "bemerken",
            "article": "",
            "plural": "hätte bemerkt",
            "uz": "payqamoq",
            "example": "Ohne dass es jemand bemerkte."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«Der Berg ist zu hoch, ___ wir heute hinaufsteigen könnten.»",
              "options": [
                "um ... zu",
                "als dass",
                "damit"
              ],
              "ans": 1,
              "explain": "zu + sifat + als dass + K.II!"
            },
            {
              "prompt": "«Er tat so, als ___ er das Buch schon gelesen.» («ob» tushib qoldi!)",
              "options": [
                "hat",
                "hätte",
                "hätte er"
              ],
              "ans": 1,
              "explain": "«als» dan darhol keyin K.II fe'li: als hätte er...!"
            },
            {
              "prompt": "«Er ging weg, ___ (boshqa odamlar bilmasdan: jemand — har xil ega!).»",
              "options": [
                "ohne ... zu wissen",
                "ohne dass es jemand wusste / wüsste",
                "um dass"
              ],
              "ans": 1,
              "explain": "Turli egalar (Er ≠ jemand) → ohne dass!"
            },
            {
              "prompt": "«Wären wir pünktlich gewesen, ___ wir den Anfang gesehen.»",
              "options": [
                "hätten",
                "wären",
                "würden"
              ],
              "ans": 0,
              "explain": "sehen haben oladi → hätten ... gesehen!"
            }
          ],
          "puzzle": {
            "uz": "Bu masala meni yakka o'zim yechishim uchun juda murakkab",
            "target": "Die Aufgabe ist zu schwer, als dass ich sie allein lösen könnte.",
            "words": [
              "ist",
              "Aufgabe",
              "zu",
              "schwer,",
              "als",
              "dass",
              "ich",
              "sie",
              "allein",
              "lösen",
              "könnte.",
              "Die"
            ],
            "explanation": "«zu schwer, als dass + ich ... lösen könnte» (Konjunktiv II!)."
          },
          "gapFill": {
            "sentence": "Das Kind schläft so ruhig, ______ es den ganzen Tag gespielt hätte.",
            "options": [
              "als dass",
              "als ob",
              "als",
              "damit"
            ],
            "correct": 1,
            "explanation": "Ega «es» birinchi va «hätte» oxirida turgani uchun «als ob» (index 1) qo'yiladi!"
          },
          "dialog": {
            "titleUz": "Murakkab shart va qiyos",
            "speakerDe": "Wie war die letzte Prüfung? War sie zu schwer, als dass man sie leicht bestehen könnte?",
            "speakerUz": "Oxirgi imtihon qanday bo'ldi? Oson topshirib bo'lmaydigan darajada qiyin edimi?",
            "taskUz": "«zu ... als dass ... könnte» yoki «Wenn ..., hätte ...» bilan javob yozing.",
            "sampleDe": "Nein, wenn man Saidovs Regeln gut gelernt hätte, wäre die Prüfung gar nicht schwer gewesen."
          },
          "writingPrompt": {
            "uz": "«U xuddi hamma narsani ko'rgandek gapirdi» gapini «als hätte...» (ob siz!) bilan yozing.",
            "hint": "Er sprach, + als hätte + er alles gesehen.",
            "sampleDe": "Er sprach, als hätte er alles gesehen."
          }
        },
        "questions": [
          {
            "q": "«zu + sifat» dan keyin nereal/imkonsiz natijada qaysi bog'lovchi keladi?",
            "opts": [
              "um ... zu",
              "als dass (+ Konjunktiv II)",
              "obwohl",
              "während"
            ],
            "ans": 1,
            "hint": "zu ... als dass + Konjunktiv II."
          },
          {
            "q": "«als ob er es wüsste» dan «ob» ni olib tashlasak qanday bo'ladi?",
            "opts": [
              "als er es wüsste",
              "als wüsste er es",
              "ob wüsste er es",
              "als dass wüsste er"
            ],
            "ans": 1,
            "hint": "«ob» tushgach fe'l darhol «als» yoniga o'tadi: als wüsste er es!"
          },
          {
            "q": "Qachon «ohne ... zu» o'rniga «ohne dass» qo'yiladi?",
            "opts": [
              "Ega bir xil bo'lganda",
              "Ikki qismda EGALAR HAR XIL bo'lganda",
              "Faqat hozirgi zamonda",
              "Modal fe'l bilan"
            ],
            "ans": 1,
            "hint": "Har xil egalarda «ohne dass»."
          },
          {
            "q": "«Es regnet zu stark, als dass wir ausgehen ___.»",
            "opts": [
              "können",
              "könnten",
              "konnten",
              "gekonnt"
            ],
            "ans": 1,
            "hint": "als dass dan keyin Konjunktiv II: könnten!"
          },
          {
            "q": "«Wenn du mich gefragt hättest, ___ ich dir alles erklärt.»",
            "opts": [
              "wäre",
              "hätte",
              "würde",
              "hatte"
            ],
            "ans": 1,
            "hint": "erklären haben oladi → hätte ... erklärt."
          }
        ]
      },
      {
        "id": 8,
        "globalId": "B2_8",
        "level": "B2",
        "title": "Die Präpositionen bei den Adjektiven",
        "titleUz": "Sifatlarning predlogli boshqaruvi (stolz auf, zufrieden mit, reich an)",
        "icon": "⭐",
        "color": "#059669",
        "xp": 75,
        "saidovRef": {
          "section": "§ 56. Rektion der Adjektive (Sifat boshqaruvi)",
          "summary": "Fe'llar kabi ko'pgina sifatlar ham «sein/werden/bleiben» bilan o'ziga xos PREDLOG va KELISHIK talab qiladi: «stolz auf (+Akk)», «zufrieden mit (+Dat)», «bekannt für (+Akk)»!",
          "source": "S. Saidov — «Deutsche Grammatik in Übungen» (Nemis tili grammatikasi mashqlarda)"
        },
        "boardData": {
          "headline": "Die Präpositionen bei den Adjektiven",
          "subtitleUz": "Sifatlarning predlogli boshqaruvi (stolz auf, zufrieden mit, reich an)",
          "tableHeaders": [
            "Sifat",
            "Predlog + Kelishik",
            "Misol gap",
            "Tarjimasi"
          ],
          "tableRows": [
            [
              "stolz",
              "auf + AKKUSATIV",
              "Wir sind stolz auf unsere Heimat.",
              "Vatanimizdan faxrlanamiz."
            ],
            [
              "zufrieden",
              "mit + DATIV",
              "Der Lehrer ist mit dem Ergebnis zufrieden.",
              "O'qituvchi natijadan mamnun."
            ],
            [
              "interessiert / reich",
              "an + DATIV",
              "Usbekistan ist reich an Bodenschätzen.",
              "O'zbekiston foydali qazilmalarga boy."
            ],
            [
              "bekannt / berühmt",
              "für + AKKUSATIV",
              "Samarkand ist berühmt für seine Baudenkmäler.",
              "Samarqand obidalari bilan mashhur."
            ],
            [
              "fertig / einverstanden",
              "mit + DATIV",
              "Bist du mit dem Plan einverstanden?",
              "Rejaga rozimisan? / Tayyormisan?"
            ]
          ],
          "ruleSections": [
            {
              "title": "1. S. Saidov jadvalidagi eng muhim 8 ta sifat boshqaruvi!",
              "color": "#059669",
              "formula": "stolz auf (+Akk) | böse auf (+Akk) | neugierig auf (+Akk) ↔ zufrieden mit (+Dat) | freundlich zu (+Dat)",
              "explanation": "O'zbekchada «natijadan xursandman» (-dan chiqish kelishigi) desak ham, nemischada «zufrieden MIT dem Ergebnis» (Dativ!) deyiladi; «sendan faxrlanaman» (-dan) → «stolz AUF dich» (Akkusativ!)!",
              "examples": [
                {
                  "de": "Meine Eltern sind sehr stolz auf meinen Erfolg.",
                  "uz": "Ota-onam mening muvaffaqiyatimdan juda faxrlanadi (auf + Akk!)."
                },
                {
                  "de": "Bist du mit deiner Antwort zufrieden?",
                  "uz": "Javobingdan mamnunmisan? (mit + Dat!)."
                }
              ]
            },
            {
              "title": "2. Sifat boshqaruvida ham «darauf / damit / woran?» ishlaydi!",
              "color": "#059669",
              "formula": "Ich bin stolz darauf! (narsa) ↔ Ich bin stolz auf dich! (odam)",
              "explanation": "Xuddi fe'l boshqaruvidek (§45 bilan bog'liq!): agar narsa yoki butun gapga ishora qilinsa «damit einverstanden», «daran interessiert», «stolz darauf», agar odamga aytilsa «auf sie», «mit ihm» ishlatiladi!",
              "examples": [
                {
                  "de": "Bist du damit einverstanden? — Ja, ich bin damit einverstanden!",
                  "uz": "Bunga rozimisan? — Ha, roziman!"
                },
                {
                  "de": "Wofür ist diese Region bekannt?",
                  "uz": "Bu hudud nimasi bilan mashhur?"
                }
              ]
            }
          ],
          "notebookNote": "S. Saidov (§ 56. Rektion der Adjektive (Sifat boshqaruvi)): Fe'llar kabi ko'pgina sifatlar ham «sein/werden/bleiben» bilan o'ziga xos PREDLOG va KELISHIK talab qiladi: «stolz auf (+Akk)», «zufrieden mit (+Dat)», «bekannt für (+Akk)»!",
          "voiceScriptUz": "Die Präpositionen bei den Adjektiven (Sifatlarning predlogli boshqaruvi (stolz auf, zufrieden mit, reich an)). S. Saidov darsligi bo'yicha: Fe'llar kabi ko'pgina sifatlar ham «sein/werden/bleiben» bilan o'ziga xos PREDLOG va KELISHIK talab qiladi: «stolz auf (+Akk)», «zufrieden mit (+Dat)», «bekannt für (+Akk)»!",
          "voiceScriptDe": "Meine Eltern sind sehr stolz auf meinen Erfolg."
        },
        "vocabulary": [
          {
            "word": "stolz auf (+Akk)",
            "article": "",
            "plural": "ist stolz auf + Akk",
            "uz": "faxrlanmoq",
            "example": "Ich bin stolz auf dich."
          },
          {
            "word": "zufrieden mit (+Dat)",
            "article": "",
            "plural": "ist zufrieden mit + Dat",
            "uz": "mamnun / rozi",
            "example": "Er ist mit mir zufrieden."
          },
          {
            "word": "reich an (+Dat)",
            "article": "",
            "plural": "ist reich an + Dat",
            "uz": "...ga boy",
            "example": "Dieses Buch ist reich an Übungen."
          },
          {
            "word": "berühmt für (+Akk)",
            "article": "",
            "plural": "ist berühmt für + Akk",
            "uz": "...bilan mashhur",
            "example": "Das Land ist berühmt für Pilaw."
          },
          {
            "word": "einverstanden mit (+Dat)",
            "article": "",
            "plural": "ist einverstanden mit",
            "uz": "...ga rozi",
            "example": "Ich bin mit deinem Vorschlag einverstanden."
          }
        ],
        "exercises": {
          "trainer": [
            {
              "prompt": "«Die Mutter ist sehr stolz ___ ihren Sohn.»",
              "options": [
                "mit",
                "für",
                "auf"
              ],
              "ans": 2,
              "explain": "stolz + auf + Akkusativ!"
            },
            {
              "prompt": "«Der Chef ist ___ der Arbeit des Teams zufrieden.»",
              "options": [
                "auf",
                "mit",
                "an"
              ],
              "ans": 1,
              "explain": "zufrieden + mit + Dativ!"
            },
            {
              "prompt": "«Saidovs Buch ist reich ___ interessanten Beispielen.»",
              "options": [
                "mit",
                "für",
                "an"
              ],
              "ans": 2,
              "explain": "reich + an + Dativ: an ... Beispielen!"
            },
            {
              "prompt": "«Bist du ___ meinem Vorschlag einverstanden?»",
              "options": [
                "auf",
                "mit",
                "über"
              ],
              "ans": 1,
              "explain": "einverstanden + mit + Dativ!"
            }
          ],
          "puzzle": {
            "uz": "Samarqand o'zining qadimiy obidalari bilan dunyoga mashhur",
            "target": "Samarkand ist berühmt für seine alten Denkmäler.",
            "words": [
              "berühmt",
              "ist",
              "für",
              "seine",
              "alten",
              "Denkmäler.",
              "Samarkand"
            ],
            "explanation": "«berühmt» + «für» (+Akkusativ: seine alten Denkmäler)."
          },
          "gapFill": {
            "sentence": "Unsere Lehrerin war gestern mit ______ Ergebnissen sehr zufrieden.",
            "options": [
              "den",
              "dem",
              "die",
              "der"
            ],
            "correct": 0,
            "explanation": "«zufrieden mit + Dativ»: «die Ergebnisse» ko'pligi Dativda «den Ergebnissen» bo'ladi!"
          },
          "dialog": {
            "titleUz": "Yutuqlar va shahar faxri",
            "speakerDe": "Worauf bist du stolz und wofür ist deine Heimatstadt bekannt?",
            "speakerUz": "Nimadan faxrlanasan va shahring nima bilan mashhur?",
            "taskUz": "«Ich bin stolz auf ...» va «Meine Stadt ist bekannt für ...» (+Akk) bilan javob yozing.",
            "sampleDe": "Ich bin stolz auf meine Familie, und meine Stadt ist bekannt für ihre Gastfreundschaft."
          },
          "writingPrompt": {
            "uz": "«Men natijamdan mamnunman» (zufrieden mit) va «Bu kitob mashqlarga boy» (reich an) gaplarini yozing.",
            "hint": "«mit meinem Ergebnis» va «an Übungen» (Dativ!) qo'llang.",
            "sampleDe": "Ich bin mit meinem Ergebnis zufrieden, denn das Buch ist reich an Übungen."
          }
        },
        "questions": [
          {
            "q": "«stolz» sifati qaysi predlog va kelishikni talab qiladi?",
            "opts": [
              "mit + Dat",
              "auf + Akk",
              "an + Dat",
              "für + Akk"
            ],
            "ans": 1,
            "hint": "stolz auf + Akkusativ."
          },
          {
            "q": "«zufrieden» sifati qaysi predlogni oladi?",
            "opts": [
              "mit (+Dat)",
              "auf (+Akk)",
              "an (+Dat)",
              "von (+Dat)"
            ],
            "ans": 0,
            "hint": "zufrieden mit + Dativ."
          },
          {
            "q": "«Usbekistan ist reich ___ Sonne und Früchten.»",
            "opts": [
              "auf",
              "mit",
              "an",
              "für"
            ],
            "ans": 2,
            "hint": "reich an + Dativ."
          },
          {
            "q": "«Er ist böse ___ mich.» (xafa / jahli chiqqan):",
            "opts": [
              "mit",
              "auf (+Akk)",
              "an",
              "von"
            ],
            "ans": 1,
            "hint": "böse auf (+Akk) = kimdandir jahli chiqqan."
          },
          {
            "q": "«Bist du ___ (mit + taklif = narsa) einverstanden?»",
            "opts": [
              "damit",
              "mit ihm",
              "darauf",
              "dafür"
            ],
            "ans": 0,
            "hint": "mit + narsa → damit!"
          }
        ]
      }
    ]
  }
};

// 100 topic curriculum requested for A1-C1. Existing rich topic objects are
// retained only as UI templates; all visible titles and IDs are rebuilt.
const _newGermanCurriculum = {
  A1: [
    "Nemis tili alifbosini o'rganish", "Sein yordamchi fe'li", "haben yordamchi fe'li",
    "Darak gap", "Hozirgi zamon fe'li", "O'zim haqimda", "So'roq gaplari",
    "Sonlar", "Aniq artikllar", "Noaniq artikllar", "Artikllarsiz holatlar",
    "Egalik olmoshlari", "Modal fe'llar", "Ajraladigan va qo'shimchali fe'llar",
    "Ajralmaydigan qo'shimchali fe'llar", "O'zlik fe'llari", "Buyruq mayli",
    "Nicht/kein inkor qo'llanishi", "man noaniq shaxsi", "es shaxssiz olmoshi",
    "Otlarda ko'plik yasalishi 1-2 tur", "Otlarda ko'plik yasalishi 3-4 tur"
  ],
  A2: [
    "Ko'plik yasalishining maxsus hollari", "Sifat yasalishi", "Otlarning kuchli turlanishi",
    "Otlarning kuchsiz turlanishi", "Otlarning jinsiy turlanishi", "Otlarning maxsus turlanishi",
    "Otlarning ko'plikda turlanishi", "Atoqli otlarning turlanishi", "Qo'shma otlar",
    "Sifatlarning turlanishi", "Sifatlarning kuchli turlanishi", "Sifatlarning aralash turlanishi",
    "Vaqt birliklari", "Gumon olmoshi", "Dativ kelishigi predloglari",
    "Akkuzativ kelishigi predloglari", "Dativ/Akkuzativ kelishigi predloglari",
    "Genitiv kelishigi predloglari", "Predloglarning artikllar bilan birikishi",
    "Sifat darajalari", "Turlanmaydigan sifatlar"
  ],
  B1: [
    "Imperfektning yasalishi", "Nisbiy olmoshi", "Bo'lishsizlik olmoshi",
    "Perfektning yasalishi", "Teng bog'lovchilar", "Teng bog'lovchilar 2-qism",
    "Plusquamperfekt", "Qo'shma gap", "Ergash gap", "Ergash gap 2-qism",
    "Partizip", "Infinitiv guruhlari", "Ko'rsatish olmoshlari", "Yoyiq aniqlovchi",
    "Otlashgan sifatdoshlar", "Passiv", "Passivning qo'llanishi",
    "Shaxssiz passiv va holat passivi", "Der Konjunktiv",
    "Konjunktiv zamon shakllarining qo'llanishi", "Fe'llarning predlogsiz boshqaruvi",
    "Fe'llarning predlogsiz boshqaruvi 2-qism", "Futur I va Futur II",
    "Olmosh ravishlar", "Shart ergash gaplar", "Natija ergash gapli qo'shma gap",
    "Ravish ergash gapli qo'shma gap", "Qiyos ergash gapli qo'shma gap",
    "To'siqsiz ergash gapli qo'shma gap", "Kiritma gap",
    "Ko'chirma va o'zlashtirma gap", "Murakkab qo'shma gap"
  ],
  B2: [
    "Ravish va uning yasalishi", "O'rin-payt ravishi",
    "Maqsad va holat ravishlari", "Miqdor-daraja, sabab va so'roq ravishlari",
    "Ravish darajalari", "Miqdor-daraja ergash gapli qo'shma gap",
    "Auch va fokuspartikellarning o'rni", "Xizmat, tavsiyalar, maslahatlar va takliflar",
    "Istaklar va haqiqiy bo'lmagan istaklar", "Barcha zamonlarda modal fe'llar bilan majhul nisbat",
    "Modal fe'llarning boshqa ma'nolari: hozirgi zamon", "Modal fe'llarning boshqa ma'nolari: o'tmish",
    "O'zgaruvchi predloglar", "Modal yuklamalar", "Og'zaki tilning maxsus shakllari",
    "Nominalisierung", "Nominalisierung 2-qism", "Nominalisierung 3-qism",
    "Infinitiv mit und ohne zu", "Indefinitpronomen: insonlar va narsalar",
    "Lassen fe'lining barcha ma'nolari", "Sprechende Präposition"
  ],
  C1: [
    "Genitiv bilan qo'llanadigan fe'llar",
    "Prepozitsiyali fe'l, ot va sifat birikmalari",
    "Doppelkonnektoren"
  ]
};

const _levelMeta = {
  A1: { title: "A1 — Boshlang'ich daraja", desc: "Asosiy nemis tilining poydevori", icon: "🌱", color: "#0284c7", badge: "A1 • Boshlang'ich" },
  A2: { title: "A2 — Asosiy daraja", desc: "Kundalik nemis tili va grammatika", icon: "🌿", color: "#059669", badge: "A2 • Asosiy" },
  B1: { title: "B1 — O'rta daraja", desc: "Mustaqil fikr, suhbat va gap tuzilmalari", icon: "📘", color: "#4f46e5", badge: "B1 • O'rta" },
  B2: { title: "B2 — Yuqori o'rta daraja", desc: "Murakkab grammatika va akademik ifoda", icon: "🎓", color: "#7c3aed", badge: "B2 • Yuqori" },
  C1: { title: "C1 — Yuqori mustaqil daraja", desc: "Keng va aniq akademik nemis tili", icon: "🏆", color: "#d97706", badge: "C1 • Yuqori" }
};

const _topicTemplates = [
  ...((DEUTSCH_LEVELS.A1 && DEUTSCH_LEVELS.A1.topics) || []),
  ...((DEUTSCH_LEVELS.A2 && DEUTSCH_LEVELS.A2.topics) || []),
  ...((DEUTSCH_LEVELS.B1 && DEUTSCH_LEVELS.B1.topics) || []),
  ...((DEUTSCH_LEVELS.B2 && DEUTSCH_LEVELS.B2.topics) || [])
];

for (const level of ["A1", "A2", "B1", "B2", "C1"]) {
  const titles = _newGermanCurriculum[level];
  const meta = _levelMeta[level];
  const template = _topicTemplates.find((topic) => topic.level === level) || _topicTemplates[0];
  const levelStartId = level === "A1" ? 1 : level === "A2" ? 23 : level === "B1" ? 44 : level === "B2" ? 76 : 98;
  DEUTSCH_LEVELS[level] = {
    title: meta.title,
    desc: meta.desc,
    icon: meta.icon,
    color: meta.color,
    badge: meta.badge,
    topics: titles.map((title, index) => {
      const topic = JSON.parse(JSON.stringify(template));
      const id = levelStartId + index;
      topic.id = id;
      topic.globalId = `${level}_${index + 1}`;
      topic.level = level;
      topic.title = title;
      topic.titleUz = title;
      topic.icon = meta.icon;
      topic.color = meta.color;
      topic.xp = level === "C1" ? 90 : level === "B2" ? 80 : level === "B1" ? 70 : level === "A2" ? 60 : 50;
      topic.saidovRef = {
        section: `§ ${id}. ${title}`,
        summary: "Qoidani misol bilan tahlil qilib, mashq orqali mustahkamlaymiz.",
        source: "S. Saidov — Deutsche Grammatik in Übungen"
      };
      topic.boardData = {
        headline: title,
        subtitleUz: `${level} darajasi: ${title}`,
        tableHeaders: ["Bosqich", "Vazifa", "Maqsad"],
        tableRows: [["1", "Qoidani tushunish", "Asosiy mazmunni anglash"], ["2", "Misolni tahlil qilish", "Qoidani qo'llash"], ["3", "Mustaqil mashq", "Bilimni mustahkamlash"]],
        ruleSections: [{
          title: "Darsni o'rganish tartibi",
          color: meta.color,
          formula: "Qoida → misol → mustaqil mashq",
          explanation: "Avval qoidani tushuning, so'ng nemischa misolda tahlil qiling va mustaqil mashq bajaring.",
          examples: []
        }],
        notebookNote: `${level}: ${title}`,
        voiceScriptUz: "",
        voiceScriptDe: title
      };
      topic.vocabulary = [];
      topic.exercises = {
        trainer: [{
          prompt: "Yangi qoidani qanday tartibda o'rganish samaraliroq?",
          options: ["Qoida → misol → mustaqil mashq", "Faqat sarlavhani yodlash", "Misollarni tahlil qilmaslik"],
          ans: 0,
          explain: "Qoidani avval tushunib, keyin misollarda qo'llash bilimni mustahkamlaydi."
        }],
        puzzle: null,
        gapFill: null,
        writingPrompt: null,
        dialog: {
          titleUz: title,
          speakerDe: "Wie können wir dieses Thema üben?",
          speakerUz: `${title} mavzusi bo'yicha suhbat`,
          taskUz: "AI ustoz bilan mavzu bo'yicha 2-3 jumla gapiring.",
          sampleDe: "Ich übe dieses Thema."
        }
      };
      topic.questions = [{
        q: "Qoidani yaxshiroq eslab qolish uchun nima qilish kerak?",
        opts: ["Misolda qo'llab, mashq bajarish", "Faqat sarlavhani o'qish", "Mavzuni tashlab ketish", "So'zlarni tartibsiz yodlash"],
        ans: 0,
        hint: "Qoidani misol va faol mashq bilan mustahkamlang."
      }];
      return topic;
    })
  };
}

const _alphabetTopic = DEUTSCH_LEVELS.A1.topics[0];
_alphabetTopic.saidovRef = {
  section: "§ 1. Das deutsche Alphabet",
  summary: "Nemis alifbosida 26 asosiy harf bor. Ä, Ö, Ü — umlautli harflar; ß esa Eszett belgisi.",
  source: "S. Saidov — Deutsche Grammatik in Übungen"
};
_alphabetTopic.boardData = {
  headline: "Das deutsche Alphabet",
  subtitleUz: "Asosiy harflar, umlautlar va harf-tovush farqi",
  tableHeaders: ["Harf", "Harf nomi", "So'zdagi tovushi", "Misol va ma'nosi"],
  tableRows: [
    ["W", "ve nomi; so'zda /v/", "Wasser — suv"],
    ["V", "fau nomi; ko'pincha /f/, o'zlashma so'zlarda /v/", "Vater — ota; Vase — guldon"],
    ["J", "yot nomi; so'zda /y/", "Jahr — yil"],
    ["Z", "tset nomi; so'zda /ts/", "Zeit — vaqt"],
    ["ß", "Eszett; uzun unlidan keyin /s/, qisqa unlidan keyin ss", "Straße — ko'cha; Fluss — daryo"]
  ],
  reviewCards: [
    { title: "1. W va V harflari:", text: "W nomi ve, so'zlarda v: Wasser — suv. V nomi fau; Vater so'zida f, Vase kabi o'zlashma so'zda v." },
    { title: "2. J va Z harflari:", text: "J nomi yot, so'zlarda y: Jahr — yil. Z nomi tset, so'zlarda ts: Zeit — vaqt." },
    { title: "3. ß va ss yozilishi:", text: "ß — Eszett, /s/ tovushini beradi. Uzun unli yoki diftongdan keyin ß: Straße. Qisqa unlidan keyin ss: Fluss." }
  ],
  ruleSections: [
    {
      title: "1. Nemis alifbosining tarkibi",
      color: "#0284c7",
      formula: "26 asosiy harf + Ä, Ö, Ü umlautlari + ß",
      explanation: "Nemis tilining asosiy alifbosida 26 ta harf bor. Ä, Ö va Ü umlautli harflar; ß esa Eszett deb ataladigan alohida belgi. ß uzun unli yoki diftongdan keyin yoziladi; qisqa unlidan keyin odatda ss ishlatiladi.",
      examples: [
        { de: "Das Alphabet hat 26 Buchstaben.", uz: "Alifboda 26 ta harf bor." },
        { de: "die Straße, der Fluss", uz: "ko'cha, daryo; Straße'da ß, Fluss'da ss yoziladi." }
      ]
    },
    {
      title: "2. Harf nomi va tovushini farqlang",
      color: "#0284c7",
      formula: "W → v; V → f; J → y; Z → ts",
      explanation: "Harf nomini yodlashning o'zi yetmaydi: so'z ichidagi tovushini ham biling. W odatda v, J — y, Z — ts bo'ladi. V asli nemischa so'zlarda ko'pincha f, lekin Vase kabi o'zlashma so'zlarda v bo'lib eshitiladi.",
      examples: [
        { de: "Wasser, Vater, Vase, Jahr, Zeit", uz: "suv, ota, guldon, yil, vaqt." }
      ]
    }
  ],
  notebookNote: "26 asosiy harf. Ä, Ö, Ü — umlautlar; ß — Eszett. W=v, V ko'pincha f, J=y, Z=ts.",
  voiceScriptUz: "Assalomu alaykum! Bugun nemis alifbosini o'rganamiz. Asosiy alifboda yigirma olti harf bor. Bundan tashqari, [[DE]]Ä, Ö, Ü[[/DE]] umlautlari va [[DE]]ß[[/DE]] belgisi ishlatiladi. Eslab qoling: harfning nomi bilan so'zdagi tovushi bir xil bo'lmasligi mumkin.",
  reviewVoiceScriptUz: "Endi beshta muhim talaffuzni mustahkamlaymiz. W harfining nomi [[DE]]ve[[/DE]], so'zdagi tovushi v: [[DE]]Wasser[[/DE]] — suv. V harfining nomi [[DE]]fau[[/DE]]; asli nemischa so'zlarda ko'pincha f: [[DE]]Vater[[/DE]] — ota. O'zlashma [[DE]]Vase[[/DE]] so'zida esa v eshitiladi. J harfining nomi [[DE]]yot[[/DE]], tovushi y: [[DE]]Jahr[[/DE]] — yil. Z harfining nomi [[DE]]tset[[/DE]], tovushi ts: [[DE]]Zeit[[/DE]] — vaqt. ß [[DE]]Eszett[[/DE]] deb ataladi va s tovushini beradi: [[DE]]Straße[[/DE]] so'zida uzun a dan keyin ß, [[DE]]Fluss[[/DE]] so'zida qisqa u dan keyin ss yoziladi. Xulosa: harf nomi bilan so'zdagi tovushini adashtirmang.",
  voiceScriptDe: "Das Alphabet hat 26 Buchstaben."
};
_alphabetTopic.vocabulary = [
  { word: "das Alphabet", article: "das", plural: "die Alphabete", uz: "alifbo", example: "Das deutsche Alphabet hat 26 Buchstaben." },
  { word: "der Buchstabe", article: "der", plural: "die Buchstaben", uz: "harf", example: "W ist ein Buchstabe." },
  { word: "der Umlaut", article: "der", plural: "die Umlaute", uz: "umlautli harf belgisi", example: "Ä, Ö und Ü sind Umlaute." },
  { word: "das Eszett", article: "das", plural: "", uz: "ß harfining nomi", example: "Straße schreibt man mit ß." }
];
_alphabetTopic.exercises = {
  trainer: [
    { prompt: "W harfi so'z boshida ko'pincha qanday tovush beradi?", options: ["v", "f", "y"], ans: 0, explain: "Wasser so'zida W — v kabi talaffuz qilinadi." },
    { prompt: "V harfi ko'p nemischa so'zlarda qanday tovush beradi?", options: ["f", "v", "ts"], ans: 0, explain: "Vater so'zida V — f tovushiga yaqin aytiladi." },
    { prompt: "Z harfi qanday talaffuz qilinadi?", options: ["z", "ts", "s"], ans: 1, explain: "Zeit so'zidagi Z — ts kabi talaffuz qilinadi." }
  ],
  puzzle: null,
  gapFill: {
    sentence: "___eit (vaqt)",
    options: ["Z", "J", "W"],
    correct: 0,
    explanation: "Zeit so'zida Z harfi ts kabi talaffuz qilinadi."
  },
  writingPrompt: "Nemis alifbosidagi W, V, J va Z harflari qatnashgan bittadan so'z yozing.",
  dialog: {
    titleUz: "Harf va so'zlarni talaffuz qilish",
    speakerDe: "Wie spricht man W, V, J und Z auf Deutsch aus?",
    speakerUz: "W, V, J va Z harflarining talaffuzini mashq qilamiz.",
    taskUz: "Wasser, Vater, Jahr va Zeit so'zlarini ayting. Har birida qaysi tovush o'zgarishini tushuntiring.",
    sampleDe: "Wasser, Vater, Jahr und Zeit."
  }
};
_alphabetTopic.questions = [
  { q: "Wasser so'zida W qanday eshitiladi?", opts: ["v", "f", "y", "ts"], ans: 0, hint: "Nemischa W odatda o'zbekcha v tovushiga yaqin." },
  { q: "Zeit so'zidagi Z qanday talaffuz qilinadi?", opts: ["z", "ts", "s", "ch"], ans: 1, hint: "Z harfi ts tovushini beradi." },
  { q: "Ä, Ö va Ü nima deb ataladi?", opts: ["Umlautlar", "Artikllar", "Fe'llar", "Predloglar"], ans: 0, hint: "Bu uch harf umlautli harflardir." }
];

if (typeof window !== 'undefined') {
  window.DEUTSCH_LEVELS = DEUTSCH_LEVELS;
}

function getDeutschTotalTopics() {
  let count = 0;
  for (let k in DEUTSCH_LEVELS) {
    count += (DEUTSCH_LEVELS[k].topics || []).length;
  }
  return count;
}

function getAllDeutschTopics() {
  let list = [];
  for (let k in DEUTSCH_LEVELS) {
    list = list.concat(DEUTSCH_LEVELS[k].topics || []);
  }
  return list;
}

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
