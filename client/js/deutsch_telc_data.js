// ==========================================================================
// TELC DEUTSCH A1 - A2 - B1 - B2 SPRECHEN IMTIHON BANKI VA REDEMITTEL
// Rasmiy telc Mündliche Prüfung tuzilishi (Teil 1, Teil 2, Teil 3 + Erkin Suhbat)
// ==========================================================================

const DEUTSCH_TELC_DATA = {
  A1: {
    examTitle: 'telc Deutsch A1 (Start Deutsch 1)',
    duration: '15 daqiqa',
    maxPoints: 15,
    passNote: 'Sodda gaplar, aniq talaffuz, savol berish va iltimoslarga to‘g‘ri reaksiya.',
    defaultRate: '-15%',
    parts: [
      {
        id: 'teil1',
        tabLabel: 'Teil 1: Tanishuv',
        officialName: 'Teil 1: Sich vorstellen, Buchstabieren & Zahlen',
        descUz: 'O‘zingizni 7 ta kalit so‘z bo‘yicha tanishtirasiz. So‘ngra imtihonchi ism/shaharingizni harflab (buchstabieren) va telefon/uy raqamingizni aytib berishni so‘raydi.',
        tasks: [
          {
            id: 'a1_t1_1',
            title: 'Sich vorstellen (O‘zini tanishtirish)',
            badge: 'telc A1 • Teil 1',
            partnerRole: 'Prüferin / Prüfer (telc imtihonchisi)',
            situationDe: 'Bitte stellen Sie sich kurz vor. Sprechen Sie über alle Punkte auf der Karte.',
            situationUz: 'O‘zingizni qisqacha tanishtiring. Kartochkadagi barcha 7 nuqta haqida gapiring va oxirida savolga javob bering.',
            points: [
              'Name? (Ism)',
              'Alter? (Yosh)',
              'Land? (Davlat)',
              'Wohnort? (Yashash joyi)',
              'Sprachen? (Tillar)',
              'Beruf / Studium? (Kasb / O‘qish)',
              'Hobby? (Sevimli mashg‘ulot)'
            ],
            extraPromptDe: 'Danach: Bitte buchstabieren Sie Ihren Familiennamen und nennen Sie Ihre Telefonnummer!',
            starterDe: 'Guten Tag! Willkommen zur telc Prüfung Deutsch A1. Ich bin Ihre Prüferin. Können Sie sich bitte kurz vorstellen? Wie heißen Sie und woher kommen Sie?',
            starterUz: 'Xayrli kun! telc Deutsch A1 imtihoniga xush kelibsiz. Men sizning imtihonchingizman. O‘zingizni qisqacha tanishtira olasizmi? Ismingiz nima va qayerdansiz?',
            redemittel: [
              { de: 'Hallo! Ich heiße ... und komme aus Usbekistan.', uz: 'Salom! Mening ismim ... va men O‘zbekistondanman.' },
              { de: 'Ich bin ... Jahre alt und wohne in Taschkent.', uz: 'Men ... yoshdaman va Toshkentda yashayman.' },
              { de: 'Ich spreche Usbekisch, Russisch und ein bisschen Deutsch.', uz: 'Men o‘zbek, rus va biroz nemis tilida gapiraman.' },
              { de: 'Mein Hobby ist Fußball / Lesen / Musik hören.', uz: 'Mening sevimli mashg‘ulotim futbol / kitob o‘qish / musiqa.' },
              { de: 'Mein Name wird ... buchstabiert.', uz: 'Mening ismim ... deb harflab aytiladi.' }
            ]
          }
        ]
      },
      {
        id: 'teil2',
        tabLabel: 'Teil 2: Savol so‘rash',
        officialName: 'Teil 2: Um Informationen bitten und Informationen geben',
        descUz: 'Berilgan mavzu va so‘z kartochkalari bo‘yicha suhbatdoshingizga savol berasiz va uning savollariga javob berasiz.',
        tasks: [
          {
            id: 'a1_t2_essen',
            title: 'Thema: Essen und Trinken',
            badge: 'telc A1 • Teil 2',
            partnerRole: 'Prüfungspartner/in',
            situationDe: 'Wählen Sie ein Wort und stellen Sie Ihrem Partner eine Frage zum Thema «Essen und Trinken».',
            situationUz: 'Pastdagi so‘zlardan birini tanlab nemischa savol bering va imtihon hamkoringizning savoliga javob qaytaring.',
            points: [
              'Frühstück (Nonushta)',
              'Lieblingsessen (Sevimli taom)',
              'Kaffee oder Tee (Qahva yoki choy)',
              'Restaurant (Restoran)',
              'Obst & Gemüse (Meva va sabzavot)'
            ],
            starterDe: 'Wir machen jetzt Teil zwei: Thema «Essen und Trinken». Bitte stellen Sie mir zuerst eine Frage! Zum Beispiel über das Frühstück oder Ihr Lieblingsessen.',
            starterUz: 'Endi 2-qismga o‘tamiz: mavzu «Ovqat va ichimliklar». Avval menga savol bering! Masalan, nonushta yoki sevimli taom haqida.',
            redemittel: [
              { de: 'Was isst du gern zum Frühstück?', uz: 'Nonushtaga nima yeyishni yoqtirasiz?' },
              { de: 'Trinkst du lieber Kaffee oder Tee?', uz: 'Qahva ichishni yoqtirasizmi yoki choy?' },
              { de: 'Was ist dein Lieblingsessen?', uz: 'Sevimli taomingiz nima?' },
              { de: 'Gehst du oft ins Restaurant?', uz: 'Tez-tez restoranga borasizmi?' }
            ]
          },
          {
            id: 'a1_t2_freizeit',
            title: 'Thema: Wochenende & Freizeit',
            badge: 'telc A1 • Teil 2',
            partnerRole: 'Prüfungspartner/in',
            situationDe: 'Fragen Sie Ihren Partner über seine Freizeit am Wochenende.',
            situationUz: 'Hamkoringizdan dam olish kunlari va bo‘sh vaqti haqida savollar so‘rang.',
            points: [
              'Samstag / Sonntag',
              'Sport (Sport)',
              'Kino / Fernsehen',
              'Freunde treffen',
              'Musik'
            ],
            starterDe: 'Unser Thema im Teil zwei ist «Wochenende und Freizeit». Möchten Sie mir eine Frage über Sport oder das Wochenende stellen?',
            starterUz: '2-qismdagi mavzumuz «Dam olish kunlari va bo‘sh vaqt». Menga sport yoki dam olish kuni haqida savol berasizmi?',
            redemittel: [
              { de: 'Was machst du am Wochenende?', uz: 'Dam olish kunlari nima qilasiz?' },
              { de: 'Machst du gern Sport?', uz: 'Sport bilan shug‘ullanishni yoqtirasizmi?' },
              { de: 'Wann triffst du deine Freunde?', uz: 'Do‘stlaringiz bilan qachon uchrashasiz?' },
              { de: 'Gehst du am Sonntag ins Kino?', uz: 'Yakshanba kuni kinoga borasizmi?' }
            ]
          }
        ]
      },
      {
        id: 'teil3',
        tabLabel: 'Teil 3: Iltimos bildirish',
        officialName: 'Teil 3: Bitten formulieren und darauf reagieren',
        descUz: 'Kartochkadagi rasm/vaziyatga qarab xushmuomalalik bilan iltimos bildirasiz («Können Sie bitte...») va javob berasiz.',
        tasks: [
          {
            id: 'a1_t3_1',
            title: 'Alltagsbitten (Kundalik iltimoslar)',
            badge: 'telc A1 • Teil 3',
            partnerRole: 'Prüfungspartner/in',
            situationDe: 'Formulieren Sie zu den Bildkarten eine höfliche Bitte und reagieren Sie auf die Bitte des Partners.',
            situationUz: 'Berilgan holatlar bo‘yicha muloyim iltimos bildiring va sherigingiz iltimosiga javob bering.',
            points: [
              '🪟 Fenster öffnen (Derazani ochish)',
              '🧂 Salz geben (Tuzni uzatish)',
              '📷 Ein Foto machen (Suratga olish)',
              '📖 Das Buch leihen (Kitobni berib turish)',
              '🔇 Bitte leiser sprechen (Sekinroq gapirish)'
            ],
            starterDe: 'Im Teil drei üben wir Bitten! Hier ist eine Karte mit einem geschlossenen Fenster und mir ist sehr warm. Wie bitten Sie mich um Hilfe? Oder stellen Sie mir zuerst eine Bitte!',
            starterUz: '3-qismda iltimos bildirishni mashq qilamiz! Tasavvur qiling, xona issiq va deraza yopiq. Menga qanday iltimos qilasiz?',
            redemittel: [
              { de: 'Können Sie bitte das Fenster aufmachen?', uz: 'Iltimos, derazani ochib bera olasizmi?' },
              { de: 'Geben Sie mir bitte das Salz!', uz: 'Mengatuzni uzating, iltimos!' },
              { de: 'Könnten Sie bitte ein Foto von mir machen?', uz: 'Meni suratga olib qo‘ya olasizmi?' },
              { de: 'Ja, natürlich! Hier, bitte schön!', uz: 'Ha, albatta! Marhamat!' },
              { de: 'Es tut mir leid, das geht leider nicht.', uz: 'Kechirasiz, afsuski buning iloji yo‘q.' }
            ]
          }
        ]
      },
      {
        id: 'free',
        tabLabel: '💬 Erkin Suhbat',
        officialName: 'Alltagsdialoge (Kundalik hayotiy suhbatlar)',
        descUz: 'Kafe, do‘kon, shifokor yoki yangi do‘st bilan real nemischa suhbat.',
        tasks: [
          {
            id: 'a1_free_cafe',
            title: 'Im Café bestellen (Kafeda buyurtma)',
            badge: 'A1 • Jonli Suhbat',
            partnerRole: 'Kellner/in im Café (Ofitsiant)',
            situationDe: 'Sie sitzen in einem Café in Berlin und möchten etwas trinken und essen.',
            situationUz: 'Berlindagi kafedasiz. Ofitsiantdan ichimlik, shirinlik buyurtma qiling va oxirida hisob so‘rang.',
            points: [
              'Begrüßen (Salomlashish)',
              'Getränk bestellen (Ichimlik)',
              'Essen / Kuchen wählen (Ovqat/pirog)',
              'Nach dem Preis fragen & bezahlen (Narx va to‘lov)'
            ],
            starterDe: 'Guten Tag! Herzlich willkommen in unserem Café. Was möchten Sie heute trinken oder essen?',
            starterUz: 'Xayrli kun! Kafemizga xush kelibsiz. Bugun nima ichishni yoki yeyishni xohlaysiz?',
            redemittel: [
              { de: 'Ich hätte gern einen Kaffee mit Milch, bitte.', uz: 'Mengasutli bitta qahva bering, iltimos.' },
              { de: 'Was kostet der Apfelkuchen?', uz: 'Olmalik pirog necha pul?' },
              { de: 'Zahlen, bitte! Zusammen oder getrennt?', uz: 'Hisobni bering, iltimos!' }
            ]
          }
        ]
      }
    ]
  },

  A2: {
    examTitle: 'telc Deutsch A2 (Start Deutsch 2)',
    duration: '15 daqiqa',
    maxPoints: 15,
    passNote: 'Perfekt (o‘tgan zamon), modal fe’llar (möchte, kann, muss) va fikr bildirish (weil).',
    defaultRate: '-10%',
    parts: [
      {
        id: 'teil1',
        tabLabel: 'Teil 1: Tanishuv (3 ball)',
        officialName: 'Teil 1: Über sich sprechen & Angaben zur Person',
        descUz: 'O‘zingiz haqingizda batafsil gapirasiz va imtihonchining o‘tgan zamon (Perfekt) bo‘yicha savollariga javob berasiz.',
        tasks: [
          {
            id: 'a2_t1_1',
            title: 'Persönliche Vorstellung + Perfekt',
            badge: 'telc A2 • Teil 1 (3 Punkte)',
            partnerRole: 'Prüferin / Prüfer',
            situationDe: 'Erzählen Sie über sich und beantworten Sie die Anschlussfragen des Prüfers (auch in der Vergangenheit).',
            situationUz: 'O‘zingiz haqingizda gapirib bering va imtihonchining o‘tgan zamondagi savollariga javob bering.',
            points: [
              'Name & Herkunft',
              'Wohnort & Wohnung',
              'Familie',
              'Arbeit / Schule / Studium',
              'Fremdsprachen & Deutschkurs',
              'Was haben Sie gestern / am Wochenende gemacht? (Perfekt)'
            ],
            starterDe: 'Hallo und herzlich willkommen zur telc Deutsch A2 Prüfung! Bitte erzählen Sie zuerst etwas über sich: Wie heißen Sie, wo wohnen Sie und warum lernen Sie Deutsch?',
            starterUz: 'Salom va telc Deutsch A2 imtihoniga xush kelibsiz! Avval o‘zingiz haqingizda gapirib bering: ismingiz, yashash joyingiz va nega nemis tilini o‘rganyapsiz?',
            redemittel: [
              { de: 'Ich heiße ..., ich komme aus ... und wohne seit ... in ...', uz: 'Ismim ..., ... danman va ... yildan beri ... da yashayman.' },
              { de: 'Ich lerne Deutsch, weil ich in Deutschland studieren/arbeiten möchte.', uz: 'Germaniyada o‘qish/ishlashni xohlaganim uchun nemis tilini o‘rganyapman.' },
              { de: 'Am Wochenende habe ich meine Freunde getroffen und Sport gemacht.', uz: 'Dam olish kuni do‘stlarim bilan ko‘rishdim va sport bilan shug‘ullandim.' }
            ]
          }
        ]
      },
      {
        id: 'teil2',
        tabLabel: 'Teil 2: Kundalik fikr (6 ball)',
        officialName: 'Teil 2: Ein Alltagsgespräch führen (Meinung begründen)',
        descUz: 'Ikkita variantdan birini tanlab, nimaga uni ma’qul ko‘rishingizni «weil / denn» bilan asoslaysiz.',
        tasks: [
          {
            id: 'a2_t2_urlaub',
            title: 'Urlaub: Am Meer oder in den Bergen?',
            badge: 'telc A2 • Teil 2 (6 Punkte)',
            partnerRole: 'Prüfungspartner/in',
            situationDe: 'Machen Sie lieber Urlaub am Meer oder in den Bergen? Begründen Sie Ihre Meinung und fragen Sie Ihren Partner.',
            situationUz: 'Ta’tilni dengiz bo‘yida o‘tkazishni yoqtirasizmi yoki tog‘larda? Sababini tushuntiring va hamkoringizdan ham so‘rang.',
            points: [
              'Meine Wahl (Mening tanlovim)',
              'Warum? (weil / denn)',
              'Aktivitäten dort (U yerdagi mashg‘ulotlar)',
              'Letzter Urlaub (Oxirgi ta’til - Perfekt)',
              'Gegenfrage an Partner (Sherikka savol)'
            ],
            starterDe: 'Im Teil zwei sprechen wir über Urlaub. Fahren Sie im Sommer lieber ans Meer oder in die Berge? Und warum?',
            starterUz: '2-qismda ta’til haqida gaplashamiz. Yozda dengizga borishni yoqtirasizmi yoki tog‘largami? Nega?',
            redemittel: [
              { de: 'Ich fahre lieber ans Meer, weil ich gern schwimme und in der Sonne liege.', uz: 'Dengizga borishni afzal ko‘raman, chunki suzishni va quyoshda toblanishni yoqtiraman.' },
              { de: 'In den Bergen ist die Luft sehr frisch und man kann wandern.', uz: 'Tog‘larda havo juda toza va piyoda sayr qilish mumkin.' },
              { de: 'Letztes Jahr war ich mit meiner Familie in ...', uz: 'O‘tgan yili oilam bilan ... da bo‘lgan edim.' },
              { de: 'Und wie siehst du das? Wohin fährst du gern?', uz: 'Siz-chi? Qayerga borishni yoqtirasiz?' }
            ]
          },
          {
            id: 'a2_t2_stadt',
            title: 'Wohnen: In der Stadt oder auf dem Land?',
            badge: 'telc A2 • Teil 2 (6 Punkte)',
            partnerRole: 'Prüfungspartner/in',
            situationDe: 'Wo möchten Sie lieber wohnen: in einer großen Stadt oder auf dem Land? Sprechen Sie über Vor- und Nachteile.',
            situationUz: 'Katta shaharda yashash yaxshimi yoki qishloqdamii? Afzallik va kamchiliklarini ayting.',
            points: [
              'Stadt oder Land?',
              'Verkehr & Einkaufen (Transport va xarid)',
              'Ruhe vs. Lärm (Sokinlik vs Shovqin)',
              'Meine Situation heute'
            ],
            starterDe: 'Wo wohnen Sie lieber: in einer großen Stadt wie Berlin oder auf dem Land in einem Dorf? Warum finden Sie das besser?',
            starterUz: 'Qayerda yashashni yoqtirasiz: Berlin kabi katta shahardami yoki sokin qishloqdami? Nega u yaxshiroq?',
            redemittel: [
              { de: 'Ich wohne lieber in der Stadt, denn hier gibt es gute Schulen und Busse.', uz: 'Shaharda yashashni afzal ko‘raman, chunki bu yerda yaxshi maktablar va avtobuslar bor.' },
              { de: 'Auf dem Land ist es ruhig und die Natur ist schön.', uz: 'Qishloqda tinch va tabiat go‘zal.' }
            ]
          }
        ]
      },
      {
        id: 'teil3',
        tabLabel: 'Teil 3: Birga rejalash (6 ball)',
        officialName: 'Teil 3: Gemeinsam etwas aushandeln / planen',
        descUz: 'Hamkoringiz bilan birgalikda dam olish kuni sayri yoki tug‘ilgan kun sovg‘asini kelishib rejalashtirasiz.',
        tasks: [
          {
            id: 'a2_t3_ausflug',
            title: 'Wochenendausflug zusammen planen',
            badge: 'telc A2 • Teil 3 (6 Punkte)',
            partnerRole: 'Kurskollege/in',
            situationDe: 'Sie möchten am nächsten Wochenende zusammen einen Ausflug machen. Planen Sie gemeinsam alle Punkte!',
            situationUz: 'Kelasi dam olish kuni birgalikda sayohatga chiqmoqchisiz. Barcha nuqtalarni hamkoringiz bilan kelishib oling!',
            points: [
              'Wann? (Tag und Uhrzeit — Qachon?)',
              'Wohin? (Ziel — Qayerga?)',
              'Wie fahren? (Zug / Bus / Fahrrad — Qaysi transportda?)',
              'Was mitbringen? (Essen & Trinken)',
              'Treffpunkt? (Qayerda uchrashamiz?)'
            ],
            starterDe: 'Hallo! Wir wollen am Wochenende zusammen einen Ausflug machen. Hast du am Samstag oder am Sonntag Zeit? Und wohin sollen wir fahren?',
            starterUz: 'Salom! Dam olish kuni birga sayrga chiqmoqchimiz. Shanba kuni vaqting bormi yoki yakshanba? Qayerga boramiz?',
            redemittel: [
              { de: 'Am Samstag habe ich leider keine Zeit, wie wäre es am Sonntag?', uz: 'Shanba kuni afsuski vaqtim yo‘q, yakshanba qanday bo‘ladi?' },
              { de: 'Wollen wir um 10 Uhr am Bahnhof treffen?', uz: 'Soat 10 da vokzalda uchrashamizmi?' },
              { de: 'Wir können mit dem Zug fahren und ein Picknick machen.', uz: 'Poyezdda borib piknik qilishimiz mumkin.' },
              { de: 'Ich bringe Obst und Getränke mit. Was meinst du?', uz: 'Men meva va ichimliklar olib kelaman. Nima deysan?' }
            ]
          }
        ]
      },
      {
        id: 'free',
        tabLabel: '💬 Erkin Suhbat',
        officialName: 'Alltags- und Arbeitssituationen',
        descUz: 'Shifokor qabuli, uy ijarasi yoki do‘kondagi vaziyatlarda jonli muloqot.',
        tasks: [
          {
            id: 'a2_free_arzt',
            title: 'Termin beim Arzt machen',
            badge: 'A2 • Jonli Suhbat',
            partnerRole: 'Praxismitarbeiter/in (Klinika xodimi)',
            situationDe: 'Sie haben Halsschmerzen und Fieber. Rufen Sie in der Arztpraxis an und vereinbaren Sie einen Termin.',
            situationUz: 'Tomog‘ingiz og‘riyapti va isitmangiz bor. Shifoxonaga qo‘ng‘iroq qilib qabulga yoziling.',
            points: [
              'Beschwerden erklären (Shikoyatni aytish)',
              'Nach einem Termin fragen (Vaqt so‘rash)',
              'Versichertenkarte & Adresse nennen',
              'Sich verabschieden'
            ],
            starterDe: 'Arztpraxis Dr. Weber, guten Tag! Wie kann ich Ihnen helfen?',
            starterUz: 'Doktor Veber klinikasi, xayrli kun! Sizga qanday yordam bera olaman?',
            redemittel: [
              { de: 'Ich habe seit gestern Fieber und Halsschmerzen.', uz: 'Kechadan beri isitmam va tomoq og‘rig‘im bor.' },
              { de: 'Kann ich heute Nachmittag einen Termin bekommen?', uz: 'Bugun tushdan keyin qabulga yozila olamanmi?' },
              { de: 'Um 15 Uhr passt mir sehr gut. Vielen Dank!', uz: 'Soat 15:00 menga juda mos keladi. Katta rahmat!' }
            ]
          }
        ]
      }
    ]
  },

  B1: {
    examTitle: 'telc Deutsch B1 (Zertifikat Deutsch)',
    duration: '15 daqiqa (20 daqiqa tayyorgarlik)',
    maxPoints: 75,
    passNote: 'Bog‘lovchilar (weil, obwohl, dass, wenn), tajriba bayoni, taklif va murosa (Kompromiss).',
    defaultRate: '-5%',
    parts: [
      {
        id: 'teil1',
        tabLabel: 'Teil 1: Tanishuv (15 ball)',
        officialName: 'Teil 1: Kontaktaufnahme (Einander kennenlernen)',
        descUz: 'Sherigingiz bilan erkin savol-javob tarzida tanishasiz: oila, kasb, tillar, kelajak rejalar.',
        tasks: [
          {
            id: 'b1_t1_1',
            title: 'Kennenlerngespräch B1',
            badge: 'telc B1 • Teil 1 (15 Punkte)',
            partnerRole: 'Prüfungspartner/in',
            situationDe: 'Lernen Sie Ihren Prüfungspartner kennen und stellen Sie auch selbst interessante Rückfragen.',
            situationUz: 'Imtihon sherigingiz bilan tanishing, o‘z tajribalaringizni ayting va unga ham tabiiy savollar bering.',
            points: [
              'Name & Wohnort (wie lange schon?)',
              'Beruf / Studium / Zukunftspläne',
              'Wie und warum Deutsch lernen?',
              'Familie & Freizeit',
              'Aktive Rückfrage an Partner!'
            ],
            starterDe: 'Hallo! Schön, dass wir heute zusammen die B1-Prüfung machen. Ich heiße Katja und lerne seit einem Jahr Spanisch neben meiner Arbeit. Erzähl mal ein bisschen von dir: Was machst du beruflich oder was studierst du?',
            starterUz: 'Salom! Bugun B1 imtihonini birga topshirayotganimizdan xursandman. O‘zingiz haqingizda gapirib bering: nima ish qilasiz yoki qayerda o‘qiysiz?',
            redemittel: [
              { de: 'Ich arbeite / studiere derzeit als ... und möchte bald ...', uz: 'Men hozirda ... bo‘lib ishlayman/o‘qiyman va yaqinda ... qilmoqchiman.' },
              { de: 'Ich lerne Deutsch, weil ich beruflich weiterkommen möchte.', uz: 'Kasbiy o‘sishni xohlaganim uchun nemis tilini o‘rganyapman.' },
              { de: 'Und wie sieht es bei dir aus? Seit wann wohnst du hier?', uz: 'O‘zingda-chi? Qachondan beri bu yerda yashaysan?' }
            ]
          }
        ]
      },
      {
        id: 'teil2',
        tabLabel: 'Teil 2: Mavzu tahlili (30 ball)',
        officialName: 'Teil 2: Gespräch über ein Thema (Erfahrungen & Meinung)',
        descUz: 'Berilgan mavzu bo‘yicha shaxsiy tajriba, vataningizdagi holat, ijobiy/salbiy tomonlar va fikringizni bildirasiz.',
        tasks: [
          {
            id: 'b1_t2_handy',
            title: 'Das Smartphone im Alltag',
            badge: 'telc B1 • Teil 2 (30 Punkte)',
            partnerRole: 'Prüfungspartner/in & Prüfer',
            situationDe: 'Sprechen Sie über «Smartphones im Alltag»: Ihre eigene Nutzung, Vor- und Nachteile sowie Ihre Meinung dazu.',
            situationUz: '«Kundalik hayotda smartfon» mavzusida gapiring: shaxsiy tajribangiz, foyda va zararlari hamda fikringiz.',
            points: [
              'Eigene Nutzung (Siz qanday ishlatasiz?)',
              'Vorteile (Kommunikation, Lernen, Arbeit)',
              'Nachteile (Zeitverlust, Sucht, wenig echte Gespräche)',
              'Meinung: Wie viel ist gesund?'
            ],
            starterDe: 'Jetzt beginnen wir mit Teil zwei. Dein Thema lautet: «Das Smartphone im Alltag — Fluch oder Segen?». Welche Erfahrungen hast du persönlich damit und was findest du gut oder schlecht daran?',
            starterUz: 'Endi 2-qismga o‘tamiz. Mavzuyingiz: «Kundalik hayotda smartfon». Shaxsiy tajribangiz qanday va uning qaysi tomonlari yaxshi yoki yomon?',
            redemittel: [
              { de: 'Meiner Meinung nach ist das Smartphone heute unverzichtbar, obwohl es auch Nachteile hat.', uz: 'Mening fikrimcha, kamchiliklari bo‘lsa-da, smartfon bugun ajralmas vosita.' },
              { de: 'Ein großer Vorteil ist, dass man überall Deutsch lernen und kommunizieren kann.', uz: 'Katta afzalligi shundaki, hamma joyda nemis tilini o‘rganish va muloqot qilish mumkin.' },
              { de: 'Andererseits verbringen viele junge Leute zu viel Zeit damit.', uz: 'Boshqa tomondan, ko‘pchilik yoshlar unda juda ko‘p vaqt o‘tkazadi.' }
            ]
          },
          {
            id: 'b1_t2_sport',
            title: 'Sport und gesunde Ernährung',
            badge: 'telc B1 • Teil 2 (30 Punkte)',
            partnerRole: 'Prüfungspartner/in',
            situationDe: 'Berichten Sie über Sport und gesunde Ernährung in Ihrem Alltag und beantworten Sie Rückfragen.',
            situationUz: 'Kundalik hayotingizda sport va sog‘lom ovqatlanish haqida so‘zlab bering.',
            points: [
              'Wie oft Sport machen?',
              'Lieblingssportart',
              'Gesundes Essen vs. Fast Food',
              'Empfehlung an andere'
            ],
            starterDe: 'Im Teil zwei geht es um das Thema «Sport und gesunde Ernährung». Treibst du regelmäßig Sport und achtest du darauf, was du isst?',
            starterUz: '2-qism mavzusi «Sport va sog‘lom ovqatlanish». Muntazam sport bilan shug‘ullanasizmi va nima yeyishga e’tibor berasizmi?',
            redemittel: [
              { de: 'Ich versuche dreimal pro Woche Sport zu treiben, weil ich fit bleiben möchte.', uz: 'Sog‘lom qolish uchun haftasiga uch marta sport qilishga harakat qilaman.' },
              { de: 'Obwohl ich manchmal wenig Zeit habe, koche ich meistens selbst.', uz: 'Ba’zan vaqtim kam bo‘lsa-da, ko‘pincha o‘zim ovqat pishiraman.' }
            ]
          }
        ]
      },
      {
        id: 'teil3',
        tabLabel: 'Teil 3: Birga rejalash (30 ball)',
        officialName: 'Teil 3: Gemeinsam etwas planen',
        descUz: 'Hamkoringiz bilan muhim tadbirni rejalashtirasiz: taklif berasiz, e’tiroz bildirasiz va umumiy qarorga kelasiz.',
        tasks: [
          {
            id: 'b1_t3_krankenhaus',
            title: 'Kranken Kurskollegen im Krankenhaus besuchen',
            badge: 'telc B1 • Teil 3 (30 Punkte)',
            partnerRole: 'Kurskollege/in',
            situationDe: 'Ihr gemeinsamer Kurskollege Lukas liegt im Krankenhaus. Planen Sie zusammen einen Besuch und ein kleines Geschenk.',
            situationUz: 'Guruhdoshingiz Lukas kasalxonada yotibdi. Hamkoringiz bilan birga uni ko‘rishga borish va sovg‘a olishni rejalashtiring.',
            points: [
              'Wann besuchen? (Besuchszeiten beachten)',
              'Wie hinkommen? (Bus / Auto / U-Bahn)',
              'Was mitbringen? (Blumen? Buch? Obst?)',
              'Wer informiert die anderen Kursteilnehmer?'
            ],
            starterDe: 'Oh je, hast du gehört? Unser Kurskollege Lukas hat sich das Bein gebrochen und liegt im Krankenhaus! Wir sollten ihn unbedingt besuchen. Wann hättest du Zeit und was könnten wir mitbringen?',
            starterUz: 'Eshitdingmi, guruhdoshimiz Lukas oyog‘ini sindirib kasalxonaga tushib qolibdi! Uni albatta borib ko‘rishimiz kerak. Qachon vaqting bor va nima olib boramiz?',
            redemittel: [
              { de: 'Ich schlage vor, dass wir ihn am Donnerstag nach dem Kurs besuchen.', uz: 'Uni payshanba kuni darsdan keyin borib ko‘rishni taklif qilaman.' },
              { de: 'Was hältst du davon, wenn wir ihm ein interessantes Buch und frisches Obst mitbringen?', uz: 'Unga qiziqarli kitob va yangi mevalar olib borsak nima deysan?' },
              { de: 'Da bin ich ganz deiner Meinung! Ich kann den anderen in der WhatsApp-Gruppe Bescheid sagen.', uz: 'Fikringga to‘liq qo‘shilaman! Boshqalarga guruhda xabar beraman.' }
            ]
          },
          {
            id: 'b1_t3_abschied',
            title: 'Abschiedsfest für die Deutschlehrerin',
            badge: 'telc B1 • Teil 3 (30 Punkte)',
            partnerRole: 'Kurskollege/in',
            situationDe: 'Ihre Deutschlehrerin geht in eine andere Stadt. Planen Sie zusammen ein Überraschungsfest.',
            situationUz: 'Nemis tili o‘qituvchingiz boshqa shaharga ko‘chib ketyapti. Unga xayrlashuv bazmini birga rejalashtiring.',
            points: [
              'Wann & Wo feiern? (Kursraum / Café / Park)',
              'Essen & Getränke (Wer bringt was?)',
              'Gemeinsames Geschenk (Fotoalbum? Gutschein?)',
              'Musik / Programm'
            ],
            starterDe: 'Unsere Lehrerin Frau Becker verlässt nächste Woche die Sprachschule. Ich finde, wir müssen ein tolles Abschiedsfest organisieren! Wo könnten wir das machen?',
            starterUz: 'O‘qituvchimiz Frau Beker keyingi hafta maktabdan ketadi. Zo‘r xayrlashuv bazmi uyushtirishimiz kerak! Qayerda qilsak bo‘ladi?',
            redemittel: [
              { de: 'Wie wäre es, wenn wir den Kursraum schön dekorieren?', uz: 'Dars xonasini chiroyli bezatsak qanday bo‘ladi?' },
              { de: 'Ich bin nicht sicher, ob wir im Park feiern können, weil es regnen könnte.', uz: 'Parkda qila olamizmi-yo‘qmi aniq emas, chunki yomg‘ir yog‘ishi mumkin.' }
            ]
          }
        ]
      },
      {
        id: 'free',
        tabLabel: '💬 Erkin Suhbat',
        officialName: 'Vorstellungsgespräch & Reales Leben B1',
        descUz: 'Ish suhbati, shikoyat bildirish yoki hayotiy bahslar bo‘yicha B1 suhbat.',
        tasks: [
          {
            id: 'b1_free_job',
            title: 'Vorstellungsgespräch (Ish suhbati B1)',
            badge: 'B1 • Jonli Suhbat',
            partnerRole: 'Personalleiter/in (HR menejer)',
            situationDe: 'Sie bewerben sich um eine Stelle oder ein Praktikum. Antworten Sie höflich auf die Fragen des Personalchefs.',
            situationUz: 'Ish yoki amaliyot (Praktikum) uchun suhbat topshiryapsiz. Kadrlar bo‘limi boshlig‘i savollariga asosli javob bering.',
            points: [
              'Berufserfahrung & Ausbildung',
              'Stärken & Schwächen',
              'Warum diese Firma?',
              'Wann können Sie anfangen?'
            ],
            starterDe: 'Guten Tag und vielen Dank für Ihre Bewerbung! Bitte nehmen Sie Platz. Erzählen Sie uns zunächst kurz: Warum interessieren Sie sich für diese Stelle bei uns?',
            starterUz: 'Xayrli kun va arizangiz uchun rahmat! Avval qisqacha ayting-chi: nega aynan bizdagi ushbu lavozimga qiziqdingiz?',
            redemittel: [
              { de: 'Ich interessiere mich für diese Stelle, weil ich meine Kenntnisse praktisch anwenden möchte.', uz: 'Bu ishga qiziqaman, chunki bilimlarimni amalda qo‘llashni xohlayman.' },
              { de: 'Zu meinen Stärken zählen Zuverlässigkeit und Teamfähigkeit.', uz: 'Kuchli tomonlarimga ishonchlilik va jamoada ishlash kiradi.' }
            ]
          }
        ]
      }
    ]
  },

  B2: {
    examTitle: 'telc Deutsch B2 (Allgemein & Beruf)',
    duration: '16 daqiqa (20 daqiqa tayyorgarlik)',
    maxPoints: 75,
    passNote: 'Murakkab gap tuzilmalari (Konjunktiv II, Passiv, Relativsätze), chuqur argumentatsiya va diplomatik kelishuv.',
    defaultRate: '+0%',
    parts: [
      {
        id: 'teil1',
        tabLabel: 'Teil 1: Präsentation',
        officialName: 'Teil 1: Präsentation (Strukturierter Kurzvortrag)',
        descUz: 'Aniq tuzilishda (Kirish → Shaxsiy tajriba → Afzallik/Kamchilik → Xulosa) nutq so‘zlaysiz va qiyin savollarga javob berasiz.',
        tasks: [
          {
            id: 'b2_t1_homeoffice',
            title: 'Homeoffice und digitale Arbeitswelt',
            badge: 'telc B2 • Teil 1',
            partnerRole: 'Prüfer & Gesprächspartner',
            situationDe: 'Halten Sie eine kurze strukturierte Präsentation über «Vor- und Nachteile von Homeoffice» und antworten Sie auf kritische Nachfragen.',
            situationUz: '«Masofaviy ish (Homeoffice)ning afzallik va kamchiliklari» mavzusida tizimli qisqa taqdimot qiling va qo‘shimcha savollarga javob bering.',
            points: [
              'Einleitung & Thema nennen',
              'Situation in Usbekistan / Deutschland',
              'Pro-Argumente (Flexibilität, kein Arbeitsweg)',
              'Contra-Argumente (Isolation, Trennung Arbeit/Freizeit)',
              'Eigene Stellungnahme & Fazit'
            ],
            starterDe: 'Willkommen zur mündlichen Prüfung telc Deutsch B2! Im Teil 1 bitten wir Sie um Ihre Kurzpräsentation zum Thema «Homeoffice — Arbeitsmodell der Zukunft?». Bitte beginnen Sie mit Ihrer Einleitung.',
            starterUz: 'telc Deutsch B2 og‘zaki imtihoniga xush kelibsiz! 1-qismda «Homeoffice — kelajak ish modelimi?» mavzusida qisqa taqdimot qilishingizni so‘raymiz. Marhamat, kirish qismidan boshlang.',
            redemittel: [
              { de: 'In meinem Kurzvortrag möchte ich auf die Vor- und Nachteile von Homeoffice eingehen.', uz: 'Qisqa nutqimda Homeoffice’ning afzallik va kamchiliklariga to‘xtalmoqchiman.' },
              { de: 'Einerseits spart man viel Zeit durch den wegfallenden Arbeitsweg, andererseits fehlt der persönliche Austausch.', uz: 'Bir tomondan yo‘lga ketadigan vaqt tejaladi, boshqa tomondan jonli muloqot yetishmaydi.' },
              { de: 'Zusammenfassend lässt sich sagen, dass ein hybrides Modell ideal wäre.', uz: 'Xulosa qilib aytganda, gibrid model eng maqbuli bo‘lar edi.' }
            ]
          },
          {
            id: 'b2_t1_ausland',
            title: 'Studium oder Berufserfahrung im Ausland',
            badge: 'telc B2 • Teil 1',
            partnerRole: 'Prüfer & Gesprächspartner',
            situationDe: 'Stellen Sie Chancen und Herausforderungen eines Auslandsaufenthalts für Studium oder Karriere dar.',
            situationUz: 'Xorijda ta’lim olish yoki ishlashning imkoniyatlari va qiyinchiliklari haqida tahliliy chiqish qiling.',
            points: [
              'Gründe für Auslandsaufenthalt',
              'Persönliche & berufliche Vorteile',
              'Herausforderungen (Kulturschock, Sprache, Bürokratie)',
              'Fazit & Zukunftsplan'
            ],
            starterDe: 'Bitte halten Sie nun Ihren Vortrag zum Thema «Chancen und Herausforderungen eines Studiums oder Berufslebens im Ausland». Ich höre Ihnen aufmerksam zu.',
            starterUz: 'Endi «Xorijda o‘qish yoki ishlash imkoniyatlari va qiyinchiliklari» mavzusida chiqishingizni tinglaymiz.',
            redemittel: [
              { de: 'Das Thema meines Vortrags gewinnt angesichts der Globalisierung zunehmend an Bedeutung.', uz: 'Nutqim mavzusi globallashuv sharoitida tobora ko‘proq ahamiyat kasb etmoqda.' },
              { de: 'Nicht zu unterschätzen ist jedoch die anfängliche sprachliche und kulturelle Anpassung.', uz: 'Biroq dastlabki til va madaniy moslashuvni ham e’tibordan chetda qoldirib bo‘lmaydi.' }
            ]
          }
        ]
      },
      {
        id: 'teil2',
        tabLabel: 'Teil 2: Diskussion',
        officialName: 'Teil 2: Diskussion (Argumente austauschen)',
        descUz: 'Munozarali mavzuda kuchli dalillar keltirasiz, hamkor fikriga ehtiyotkorona e’tiroz bildirasiz va bahslashasiz.',
        tasks: [
          {
            id: 'b2_t2_ki',
            title: 'Künstliche Intelligenz in Schule & Beruf',
            badge: 'telc B2 • Teil 2',
            partnerRole: 'Diskussionspartner/in',
            situationDe: 'Diskutieren Sie kontrovers: «Künstliche Intelligenz ersetzt kritisches Denken — oder macht sie uns produktiver?»',
            situationUz: 'Bahsli mavzu bo‘yicha fikr almashing: «Sun’iy intellekt tanqidiy fikrlashni yo‘qotadimi yoki samaradorlikni oshiradimi?»',
            points: [
              'Position beziehen (O‘z pozitsiyangiz)',
              'Argumente mit Beispielen belegen',
              'Auf Gegenargumente eingehen («Zwar ..., aber ...»)',
              'Bedingungen / Regeln vorschlagen'
            ],
            starterDe: 'Im Teil 2 diskutieren wir über das Thema «Künstliche Intelligenz im Bildungswesen». Ich bin etwas skeptisch: Wenn Schülerinnen und Schüler alles von der KI schreiben lassen, verlernen sie doch das selbstständige Denken. Wie sehen Sie das?',
            starterUz: '2-qismda «Ta’limda sun’iy intellekt» mavzusida bahslashamiz. Men biroz shubha bilan qarayman: o‘quvchilar hammasini AIga yozdirsa, mustaqil fikrlashni yo‘qotmaydimi? Siz qanday qaraysiz?',
            redemittel: [
              { de: 'Das sehe ich etwas differenzierter: Zwar besteht das Risiko der Bequemlichkeit, jedoch bietet KI enorme Lernchancen.', uz: 'Bunga biroz boshqacharoq qarayman: dangasalik xavfi bor-ku, lekin AI ulkan ta’lim imkoniyatlarini beradi.' },
              { de: 'Entscheidend ist meines Erachtens, wie wir den Umgang damit regulieren.', uz: 'Mening nazarimda eng muhimi — undan foydalanish qoidalarini qanday yo‘lga qo‘yishimizdir.' },
              { de: 'Da muss ich Ihnen teilweise widersprechen, denn...', uz: 'Bu borada sizga qisman e’tiroz bildirishga majburman, chunki...' }
            ]
          },
          {
            id: 'b2_t2_oepnv',
            title: 'Kostenloser Nahverkehr gegen Umweltverschmutzung?',
            badge: 'telc B2 • Teil 2',
            partnerRole: 'Diskussionspartner/in',
            situationDe: 'Diskutieren Sie: «Sollte der öffentliche Nahverkehr in Großstädten kostenlos sein?»',
            situationUz: 'Bahs: «Katta shaharlarda jamoat transporti bepul bo‘lishi kerakmi?»',
            points: [
              'Umwelt & Stau-Reduzierung',
              'Finanzierung durch Steuern',
              'Qualität & Pünktlichkeit der Bahnen',
              'Alternative Lösungen'
            ],
            starterDe: 'Unser Diskussionsthema: «Kostenloser öffentlicher Nahverkehr in Großstädten». Würden die Menschen Ihrer Meinung nach dann wirklich auf ihr Auto verzichten, oder wäre das zu teuer für den Staat?',
            starterUz: 'Bahs mavzumiz: «Katta shaharlarda bepul jamoat transporti». Odamlar shunda mashinalaridan voz kechisharmidi yoki bu davlatga juda qimmatga tushadimi?',
            redemittel: [
              { de: 'Aus ökologischer Sicht wäre das zweifellos ein wichtiger Schritt, allerdings stellt sich die Finanzierungsfrage.', uz: 'Ekologik nuqtai nazardan bu shubhasiz muhim qadam bo‘lardi, biroq moliyalashtirish masalasi tug‘iladi.' },
              { de: 'Solange die Züge nicht zuverlässig sind, steigen Autofahrer kaum um.', uz: 'Poyezdlar aniq va ishonchli ishlamaguncha, haydovchilar kamdan-kam o‘tadi.' }
            ]
          }
        ]
      },
      {
        id: 'teil3',
        tabLabel: 'Teil 3: Problemlösung',
        officialName: 'Teil 3: Gemeinsam eine Lösung finden / Projekt planen',
        descUz: 'Murakkab tashkiliy yoki ish joyidagi muammoni hal qilasiz, byudjet va mezonlarni solishtirib murosa topasiz.',
        tasks: [
          {
            id: 'b2_t3_firmenevent',
            title: 'Planung einer internationalen Firmenkonferenz',
            badge: 'telc B2 • Teil 3',
            partnerRole: 'Projektpartner/in im Team',
            situationDe: 'Ihre Firma plant ein zweitägiges internationales Treffen mit 40 Gästen. Begrenztes Budget! Einigen Sie sich auf konkrete Lösungen.',
            situationUz: 'Kompaniyangiz 40 nafar xorijiy mehmon uchun ikki kunlik xalqaro uchrashuv rejalashtirmoqda. Byudjet cheklangan! Aniq yechimga keling.',
            points: [
              'Veranstaltungsort (Hotel vs. Firmengebäude)',
              'Unterkunft & Transfer',
              'Rahmenprogramm (Kultur / Stadtführung)',
              'Catering (Vegetarisch / Regional)',
              'Aufgabenverteilung & Kompromiss'
            ],
            starterDe: 'Wir müssen bis morgen das Konzept für unsere internationale Firmenveranstaltung mit 40 Gästen fertigstellen. Unser Budget ist knapp bemessen. Ich würde vorschlagen, ein schickes Tagungshotel zu mieten — oder hieltest du unser eigenes Firmengebäude für sinnvoller?',
            starterUz: 'Ertagacha 40 mehmonli xalqaro tadbirimiz konsepsiyasini tayyorlashimiz kerak. Byudjetimiz cheklangan. Men mehmonxona ijaraga olishni taklif qilaman — yoki o‘z binoyimiz ma’qulmi?',
            redemittel: [
              { de: 'Angesichts des begrenzten Budgets hielte ich es für sinnvoller, unsere eigenen Konferenzräume zu nutzen.', uz: 'Cheklangan byudjetni hisobga olsak, o‘z konferensiya xonalarimizdan foydalanish mantiqliroq bo‘lar edi.' },
              { de: 'Wie ließe sich das am besten mit einem attraktiven Abendprogramm kombinieren?', uz: 'Buni qiziqarli kechki dastur bilan qanday qilib eng yaxshi uyg‘unlashtirish mumkin?' },
              { de: 'Könnten wir uns darauf einigen, dass du das Catering übernimmst und ich mich um das Programm kümmere?', uz: 'Ovqatlanishni siz, dasturni esa men olishimga kelisha olamizmi?' }
            ]
          }
        ]
      },
      {
        id: 'free',
        tabLabel: '💬 Erkin B2 Debat',
        officialName: 'Freies Gespräch & Akademische / Berufliche Themen',
        descUz: 'B2 darajada har qanday zamonaviy mavzuda erkin, ravon va ishontiruvchi muloqot.',
        tasks: [
          {
            id: 'b2_free_karriere',
            title: 'Karriereberatung / Deutsch im Beruf',
            badge: 'B2 • Jonli Suhbat',
            partnerRole: 'Berufsberater / Teamleiter',
            situationDe: 'Führen Sie ein anspruchsvolles Beratungsgespräch über berufliche Ziele in Deutschland, Weiterbildung und Work-Life-Balance.',
            situationUz: 'Germaniyadagi karyera maqsadlari, malaka oshirish va ish-hayot muvozanati haqida B2 darajada erkin suhbat olib boring.',
            points: [
              'Karriereziele in den nächsten 5 Jahren',
              'Anerkennung von Abschlüssen',
              'Work-Life-Balance',
              'Sprachkompetenz im Alltag'
            ],
            starterDe: 'Guten Tag! Schön, dass Sie heute Zeit für unser Beratungsgespräch haben. Welche beruflichen Ziele verfolgen Sie in den nächsten Jahren und welche Rolle spielt dabei die deutsche Sprache?',
            starterUz: 'Xayrli kun! Maslahat suhbatimizga vaqt topganingizdan xursandman. Keyingi yillarda qanday kasbiy maqsadlarni ko‘zlayapsiz va nemis tili bunda qanday rol o‘ynaydi?',
            redemittel: [
              { de: 'Langfristig strebe ich eine Position an, in der ich sowohl fachlich als auch interkulturell arbeiten kann.', uz: 'Uzoq muddatda ham kasbiy, ham madaniyatlararo ishlay oladigan lavozimni maqsad qilganman.' },
              { de: 'Besonderen Wert lege ich auf eine ausgewogene Work-Life-Balance.', uz: 'Ish va shaxsiy hayot muvozanatiga alohida ahamiyat beraman.' }
            ]
          }
        ]
      }
    ]
  }
};
