import type { Level } from "../types.ts";

/**
 * Chapter 11: Hallo & Familie II.
 *
 * Shefa's family up close: parents and siblings, the grandparents, tidying up before guests come, and the
 * little cousins. The 7th word of each level is a day of the week. Elders are addressed with "apni",
 * siblings and children with "tumi".
 *
 * Phonetics: as in chapter 1.
 */
export const chapter11: Level[] = [
  {
    kind: "teach",
    number: 51,
    title: "Die ganze Familie",
    situation: "Shefa zeigt dir auf dem Handy Fotos von ihrer Familie. Zeit, Mutter, Vater und Geschwister kennenzulernen!",
    words: [
      { id: "l51-w1", germanPhonetic: "**ma**", bangla: "মা", german: "Mutter", tip: "Nicht verwechseln: „Ma-ma“ ist der Onkel, „Ma“ allein die Mutter.", register: "neutral" },
      { id: "l51-w2", germanPhonetic: "**ba**-ba", bangla: "বাবা", german: "Vater", tip: "Fast wie auf Deutsch. Babys auf der ganzen Welt sind sich da einig.", register: "neutral" },
      { id: "l51-w3", germanPhonetic: "**bon**", bangla: "বোন", german: "Schwester", tip: "Für jede Schwester, egal ob älter oder jünger.", register: "neutral" },
      { id: "l51-w4", germanPhonetic: "**ah**-pu", bangla: "আপু", german: "große Schwester (auch als Anrede)", tip: "So nennst du auch jede junge Frau, die etwas älter ist als du. Klingt lieb und respektvoll.", register: "neutral", similar: ["l51-w3"] },
      { id: "l51-w5", germanPhonetic: "**tsche**-le", bangla: "ছেলে", german: "Sohn / Junge", tip: "„Ah-mar tsche-le“ ist „mein Sohn“, auf der Straße ist es einfach „ein Junge“.", register: "neutral" },
      { id: "l51-w6", germanPhonetic: "**me**-je", bangla: "মেয়ে", german: "Tochter / Mädchen", tip: "Genauso: „meine Tochter“ oder einfach „ein Mädchen“.", register: "neutral" },
      { id: "l51-w7", germanPhonetic: "**scho**-ni-bar", bangla: "শনিবার", german: "Samstag", tip: "Alle Wochentage enden auf „-bar“. In Bangladesch sind Freitag und Samstag Wochenende.", register: "neutral" },
    ],
    phrases: [
      { id: "l51-p1", germanPhonetic: "**e**-i-ta **ah**-mar **ma**", bangla: "এইটা আমার মা", german: "Das ist meine Mutter.", tip: "Perfekt zum Zeigen von Fotos. Danach kommt garantiert: „Sie sieht aus wie du!“", register: "neutral" },
      { id: "l51-p2", germanPhonetic: "**to**-mar **ko**-i **bha**-i-bon?", bangla: "তোমার কয় ভাইবোন?", german: "Wie viele Geschwister hast du?", literal: "deine wie viele Bruder-Schwester", tip: "„Bha-i-bon“, Bruder-Schwester, ist ein Wort für alle Geschwister.", register: "tumi" },
      { id: "l51-p3", germanPhonetic: "**ah**-mar **ek**-ta **bon** **ah**-tsche", bangla: "আমার একটা বোন আছে", german: "Ich habe eine Schwester.", literal: "mein eine Schwester ist", tip: "„Ah-mar … ah-tsche“ heißt „ich habe“. Das brauchst du ständig.", register: "neutral", alsoCorrect: ["একটা বোন আছে আমার"] },
      { id: "l51-p4", germanPhonetic: "**ba**-schar **scho**-ba-i **ke**-mon **ah**-tsche?", bangla: "বাসার সবাই কেমন আছে?", german: "Wie geht es allen zu Hause?", tip: "Eine Frage, über die sich jede Familie freut. Plane etwas Zeit für die Antwort ein!", register: "neutral" },
    ],
    sentences: [
      { id: "l51-s1", germanPhonetic: "**ah**-mar **ba**-ba **o**-fi-sche **kadsch** **ko**-ren", bangla: "আমার বাবা অফিসে কাজ করেন", german: "Mein Vater arbeitet im Büro.", tip: "„Ko-ren“ ist die höfliche Form. Über die Eltern spricht man respektvoll.", register: "neutral", alsoCorrect: ["আমার বাবা কাজ করেন অফিসে"] },
      { id: "l51-s2", germanPhonetic: "**ah**-mar **bon** **dha**-ka-i **tha**-ke", bangla: "আমার বোন ঢাকায় থাকে", german: "Meine Schwester wohnt in Dhaka.", tip: "„Tha-ke“ heißt „wohnt“ oder „bleibt“.", register: "neutral", alsoCorrect: ["আমার বোন থাকে ঢাকায়"] },
      { id: "l51-s3", germanPhonetic: "**tsche**-le-ta **khub** **dusch**-tu, **me**-je-ta **khub** **schan**-to", bangla: "ছেলেটা খুব দুষ্টু, মেয়েটা খুব শান্ত", german: "Der Junge ist sehr frech, das Mädchen sehr ruhig.", tip: "Mit „-ta“ wird aus „ein Junge“ „der Junge“.", register: "neutral", alsoCorrect: ["মেয়েটা খুব শান্ত, ছেলেটা খুব দুষ্টু"] },
    ],
    dialogue: {
      scene: "Auf Shefas Sofa, das Handy voller Familienfotos",
      lines: [
        { id: "l51-d1", speaker: "shefa", germanPhonetic: "**de**-kho, **e**-i-ta **ah**-mar **ma**!", bangla: "দেখো, এইটা আমার মা!", german: "Schau, das ist meine Mutter!" },
        { id: "l51-d2", speaker: "learner", germanPhonetic: "**khub** **schun**-dor! **ar** **e**-i-ta **ke**?", bangla: "খুব সুন্দর! আর এইটা কে?", german: "Sehr schön! Und wer ist das?", wrongReplies: ["l46-p1", "l12-p4"] },
        { id: "l51-d3", speaker: "shefa", germanPhonetic: "**ah**-mar **ah**-pu. **o** **dha**-ka-i **tha**-ke.", bangla: "আমার আপু। ও ঢাকায় থাকে।", german: "Meine große Schwester. Sie wohnt in Dhaka." },
        { id: "l51-d4", speaker: "shefa", germanPhonetic: "**to**-mar **ko**-i **bha**-i-bon?", bangla: "তোমার কয় ভাইবোন?", german: "Wie viele Geschwister hast du?" },
        { id: "l51-d5", speaker: "learner", germanPhonetic: "**ah**-mar **ek**-ta **bon** **ah**-tsche", bangla: "আমার একটা বোন আছে", german: "Ich habe eine Schwester.", wrongReplies: ["l13-p1", "l18-p1"] },
        { id: "l51-d6", speaker: "shefa", germanPhonetic: "**bah**! **scho**-ni-bar **ba**-scha-i **ah**-scho!", bangla: "বাহ! শনিবার বাসায় আসো!", german: "Toll! Komm am Samstag zu uns!" },
      ],
    },
  },
  {
    kind: "teach",
    number: 52,
    title: "Oma erzählt",
    situation: "Abends sitzen alle bei Shefas Oma auf der Matte. Sie erzählt von früher, und die Kinder wollen immer noch eine Geschichte.",
    words: [
      { id: "l52-w1", germanPhonetic: "**da**-da", bangla: "দাদা", german: "Großvater (Vaters Seite)", tip: "In Bangladesch ist „Da-da“ der Opa. In Kolkata wäre es der große Bruder, Überraschung!", register: "neutral" },
      { id: "l52-w2", germanPhonetic: "**da**-di", bangla: "দাদি", german: "Großmutter (Vaters Seite)", tip: "Die Mutter des Vaters. Für Omas gibt es zwei Wörter, je nach Seite der Familie.", register: "neutral" },
      { id: "l52-w3", germanPhonetic: "**na**-na", bangla: "নানা", german: "Großvater (Mutters Seite)", tip: "Der Vater der Mutter. Merkhilfe: Mutter und Nana, beide mit langem Klang.", register: "neutral", similar: ["l52-w1"] },
      { id: "l52-w4", germanPhonetic: "**na**-ni", bangla: "নানি", german: "Großmutter (Mutters Seite)", tip: "Die Mutter der Mutter. Bei ihr gibt es meistens das beste Essen.", register: "neutral", similar: ["l52-w2"] },
      { id: "l52-w5", germanPhonetic: "**gol**-po", bangla: "গল্প", german: "Geschichte", tip: "„Gol-po ko-ra“ heißt auch einfach plaudern. Ein Abend voller Gol-po ist ein guter Abend.", register: "neutral" },
      { id: "l52-w6", germanPhonetic: "**tscho**-to-be-la", bangla: "ছোটবেলা", german: "Kindheit", literal: "kleine Zeit", tip: "Wörtlich „die kleine Zeit“. Schön, oder?", register: "neutral" },
      { id: "l52-w7", germanPhonetic: "**ro**-bi-bar", bangla: "রবিবার", german: "Sonntag", tip: "„Ro-bi“ ist die Sonne. In Bangladesch ist Sonntag ein normaler Arbeitstag.", register: "neutral" },
    ],
    phrases: [
      { id: "l52-p1", germanPhonetic: "**ek**-ta **gol**-po **bo**-lo", bangla: "একটা গল্প বলো", german: "Erzähl eine Geschichte!", tip: "Funktioniert bei Omas weltweit.", register: "tumi" },
      { id: "l52-p2", germanPhonetic: "**ah**-mi **dscho**-khon **tscho**-to **tschi**-lam", bangla: "আমি যখন ছোট ছিলাম", german: "Als ich klein war …", tip: "So fängt jede gute Familiengeschichte an.", register: "neutral" },
      { id: "l52-p3", germanPhonetic: "**da**-di, **ap**-ni **ke**-mon **ah**-tschen?", bangla: "দাদি, আপনি কেমন আছেন?", german: "Oma, wie geht es Ihnen?", tip: "Zu den Großeltern sagt man „ap-ni“. Respekt gehört dazu.", register: "apni" },
      { id: "l52-p4", germanPhonetic: "**mon** **di**-je **scho**-no", bangla: "মন দিয়ে শোনো", german: "Hör gut zu.", literal: "mit dem Herzen hör zu", tip: "Wörtlich „hör mit dem Herzen zu“. Viel netter als „Pass auf!“", register: "tumi" },
    ],
    sentences: [
      { id: "l52-s1", germanPhonetic: "**ah**-mar **na**-ni **khub** **schun**-dor **gol**-po **bo**-len", bangla: "আমার নানি খুব সুন্দর গল্প বলেন", german: "Meine Oma erzählt sehr schöne Geschichten.", tip: "„Bo-len“: Über Oma spricht man höflich.", register: "neutral", alsoCorrect: ["আমার নানি গল্প বলেন খুব সুন্দর"] },
      { id: "l52-s2", germanPhonetic: "**tscho**-to-be-la-i **ah**-mi **no**-di-te **go**-ssol **kor**-tam", bangla: "ছোটবেলায় আমি নদীতে গোসল করতাম", german: "Als Kind habe ich im Fluss gebadet.", tip: "„-tam“ am Ende heißt „früher immer“. Ideal für Erinnerungen.", register: "neutral", alsoCorrect: ["আমি ছোটবেলায় নদীতে গোসল করতাম"] },
      { id: "l52-s3", germanPhonetic: "**ro**-bi-bar **da**-dir **ba**-scha-i **dscha**-bo", bangla: "রবিবার দাদির বাসায় যাবো", german: "Am Sonntag fahren wir zu Oma.", tip: "„Da-dir“ heißt „von Oma“. Das „-r“ zeigt, wem etwas gehört.", register: "neutral", alsoCorrect: ["দাদির বাসায় রবিবার যাবো"] },
    ],
    dialogue: {
      scene: "Abends auf der Matte bei Oma, alle sitzen im Kreis",
      lines: [
        { id: "l52-d1", speaker: "meem", germanPhonetic: "**ah**-pu, **ek**-ta **gol**-po **bo**-lo!", bangla: "আপু, একটা গল্প বলো!", german: "Große Schwester, erzähl eine Geschichte!" },
        { id: "l52-d2", speaker: "shefa", germanPhonetic: "**at**-tscha, **mon** **di**-je **scho**-no.", bangla: "আচ্ছা, মন দিয়ে শোনো।", german: "Okay, hör gut zu." },
        { id: "l52-d3", speaker: "shefa", germanPhonetic: "**ah**-mi **dscho**-khon **tscho**-to **tschi**-lam, **na**-nir **ba**-scha-i **thak**-tam.", bangla: "আমি যখন ছোট ছিলাম, নানির বাসায় থাকতাম।", german: "Als ich klein war, habe ich bei Oma gewohnt." },
        { id: "l52-d4", speaker: "learner", germanPhonetic: "**schot**-ti? **tar**-por?", bangla: "সত্যি? তারপর?", german: "Echt? Und dann?", wrongReplies: ["l29-p1", "l38-p4"] },
        { id: "l52-d5", speaker: "shefa", germanPhonetic: "**ro**-bi-bar **na**-ni **bi**-ri-ja-ni **ran**-na **kor**-ten!", bangla: "রবিবার নানি বিরিয়ানি রান্না করতেন!", german: "Sonntags hat Oma Biryani gekocht!" },
        { id: "l52-d6", speaker: "learner", germanPhonetic: "**da**-run! **ah**-bar **bo**-lo!", bangla: "দারুণ! আবার বলো!", german: "Toll! Erzähl noch mal!", wrongReplies: ["l21-p4", "l27-p2"] },
      ],
    },
  },
  {
    kind: "teach",
    number: 53,
    title: "Zu Hause mit anpacken",
    situation: "Morgen kommen Gäste, und in der Wohnung liegt alles herum. Shefas Tante verteilt die Aufgaben.",
    words: [
      { id: "l53-w1", germanPhonetic: "**ghor**", bangla: "ঘর", german: "Zimmer / Raum", tip: "Kann auch „Haus“ heißen. „Gho-re“ heißt „im Zimmer“.", register: "neutral" },
      { id: "l53-w2", germanPhonetic: "**ran**-na-ghor", bangla: "রান্নাঘর", german: "Küche", literal: "Kochzimmer", tip: "„Ran-na“ (Kochen) plus „ghor“ (Zimmer). Ganz einfach!", register: "neutral" },
      { id: "l53-w3", germanPhonetic: "**bi**-tscha-na", bangla: "বিছানা", german: "Bett", tip: "Auf dem Bett wird hier auch gegessen, geredet und Tee getrunken.", register: "neutral" },
      { id: "l53-w4", germanPhonetic: "**po**-risch-kar", bangla: "পরিষ্কার", german: "sauber", tip: "Heißt auch „klar“. „Po-risch-kar?“ – „Alles klar?“", register: "neutral" },
      { id: "l53-w5", germanPhonetic: "**ka**-por", bangla: "কাপড়", german: "Wäsche / Stoff", tip: "Alles aus Stoff: Kleidung, Handtücher, Bettlaken.", register: "neutral" },
      { id: "l53-w6", germanPhonetic: "**go**-tscha-no", bangla: "গোছানো", german: "aufgeräumt", tip: "Das Lob jeder Tante: „Khub go-tscha-no!“ Wenn du es hörst, hast du gewonnen.", register: "neutral" },
      { id: "l53-w7", germanPhonetic: "**schom**-bar", bangla: "সোমবার", german: "Montag", tip: "„Schom“ ist der Mond. Montag ist also Mondtag, wie auf Deutsch!", register: "neutral" },
    ],
    phrases: [
      { id: "l53-p1", germanPhonetic: "**ah**-mi **ki** **scha**-hadsch-dscho **kor**-bo?", bangla: "আমি কি সাহায্য করবো?", german: "Soll ich helfen?", tip: "Mit diesem Satz bist du sofort Teil der Familie.", register: "neutral" },
      { id: "l53-p2", germanPhonetic: "**ghor**-ta **khub** **po**-risch-kar", bangla: "ঘরটা খুব পরিষ্কার", german: "Das Zimmer ist sehr sauber.", tip: "Freut jede Gastgeberin, auch wenn sie bescheiden abwinkt.", register: "neutral" },
      { id: "l53-p3", germanPhonetic: "**ran**-na-ghor **ko**-tha-i?", bangla: "রান্নাঘর কোথায়?", german: "Wo ist die Küche?", tip: "Dort ist sowieso immer was los.", register: "neutral", alsoCorrect: ["কোথায় রান্নাঘর"] },
      { id: "l53-p4", germanPhonetic: "**ka**-por-gu-lo **bhadsch** **ko**-ro", bangla: "কাপড়গুলো ভাঁজ করো", german: "Leg die Wäsche zusammen.", tip: "„-gu-lo“ macht aus einem Ding viele: „die Wäsche-Stücke“.", register: "tumi" },
    ],
    sentences: [
      { id: "l53-s1", germanPhonetic: "**kal**-ke **o**-nek **ma**-nusch **ahsch**-be, **ghor** **go**-tscha-te **ho**-be", bangla: "কালকে অনেক মানুষ আসবে, ঘর গোছাতে হবে", german: "Morgen kommen viele Leute, wir müssen aufräumen.", tip: "„… ho-be“ am Ende heißt „muss“.", register: "neutral" },
      { id: "l53-s2", germanPhonetic: "**bi**-tscha-nar **u**-por **ka**-por **re**-kho **na**", bangla: "বিছানার উপর কাপড় রেখো না", german: "Leg keine Wäsche aufs Bett.", tip: "„U-por“ heißt „auf“ oder „oben“.", register: "tumi", alsoCorrect: ["কাপড় বিছানার উপর রেখো না"] },
      { id: "l53-s3", germanPhonetic: "**schom**-bar **the**-ke **ah**-mi **ran**-na **kor**-bo", bangla: "সোমবার থেকে আমি রান্না করবো", german: "Ab Montag koche ich.", tip: "„The-ke“ heißt „ab“ oder „von“.", register: "neutral", alsoCorrect: ["আমি সোমবার থেকে রান্না করবো"] },
    ],
    dialogue: {
      scene: "In Shefas Wohnung, überall liegen Kissen und Wäsche",
      lines: [
        { id: "l53-d1", speaker: "tante", germanPhonetic: "**kal**-ke **ma**-nusch **ahsch**-be, **ghor** **ek**-dom **go**-tscha-no **na**!", bangla: "কালকে মানুষ আসবে, ঘর একদম গোছানো না!", german: "Morgen kommen Gäste, und hier ist gar nichts aufgeräumt!" },
        { id: "l53-d2", speaker: "learner", germanPhonetic: "**ah**-mi **ki** **scha**-hadsch-dscho **kor**-bo?", bangla: "আমি কি সাহায্য করবো?", german: "Soll ich helfen?", wrongReplies: ["l33-p1", "l31-p4"] },
        { id: "l53-d3", speaker: "tante", germanPhonetic: "**hä**, **ka**-por-gu-lo **bhadsch** **ko**-ro.", bangla: "হ্যাঁ, কাপড়গুলো ভাঁজ করো।", german: "Ja, leg die Wäsche zusammen." },
        { id: "l53-d4", speaker: "shefa", germanPhonetic: "**ah**-mi **ran**-na-ghor **po**-risch-kar **kor**-tschi.", bangla: "আমি রান্নাঘর পরিষ্কার করছি।", german: "Ich putze die Küche." },
        { id: "l53-d5", speaker: "learner", germanPhonetic: "**schesch**! **bi**-tscha-na **go**-tscha-no!", bangla: "শেষ! বিছানা গোছানো!", german: "Fertig! Das Bett ist gemacht!", wrongReplies: ["l27-p2", "l13-p1"] },
        { id: "l53-d6", speaker: "tante", germanPhonetic: "**dhon**-no-bad! **ghor**-ta **e**-khon **khub** **po**-risch-kar!", bangla: "ধন্যবাদ! ঘরটা এখন খুব পরিষ্কার!", german: "Danke! Jetzt ist das Zimmer richtig sauber!" },
      ],
    },
  },
  {
    kind: "teach",
    number: 54,
    title: "Kinder im Haus",
    situation: "Die kleine Cousine Afra soll Hausaufgaben machen. Sie will aber viel lieber mit dir Ball spielen.",
    words: [
      { id: "l54-w1", germanPhonetic: "**bat**-tscha", bangla: "বাচ্চা", german: "Kind", tip: "Babys und Schulkinder sind beide „bat-tscha“.", register: "neutral" },
      { id: "l54-w2", germanPhonetic: "**khe**-la", bangla: "খেলা", german: "Spiel / spielen", tip: "Auch für Sport: Cricket ist „khe-la“, und zwar die wichtigste.", register: "neutral" },
      { id: "l54-w3", germanPhonetic: "**bol**", bangla: "বল", german: "Ball", tip: "Klingt fast wie auf Deutsch, nur kürzer.", register: "neutral" },
      { id: "l54-w4", germanPhonetic: "**s**-kul", bangla: "স্কুল", german: "Schule", tip: "Vom englischen „school“. Schuluniformen sind hier Pflicht.", register: "neutral" },
      { id: "l54-w5", germanPhonetic: "**po**-ra", bangla: "পড়া", german: "Lernen / Hausaufgaben", tip: "Heißt auch „lesen“. „Po-ra schesch?“ – „Hausaufgaben fertig?“", register: "neutral" },
      { id: "l54-w6", germanPhonetic: "**schik**-khok", bangla: "শিক্ষক", german: "Lehrer / Lehrerin", tip: "Im Alltag sagen Kinder oft „Sir“ oder „Ma’am“ zu ihren Lehrern.", register: "neutral" },
      { id: "l54-w7", germanPhonetic: "**mong**-gol-bar", bangla: "মঙ্গলবার", german: "Dienstag", tip: "„Mong-gol“ ist der Mars. Und „mong-gol“ heißt auch „Glück“.", register: "neutral" },
    ],
    phrases: [
      { id: "l54-p1", germanPhonetic: "**tscho**-lo **khe**-li!", bangla: "চলো খেলি!", german: "Komm, wir spielen!", tip: "Kinder sagen das ungefähr hundertmal am Tag.", register: "tumi" },
      { id: "l54-p2", germanPhonetic: "**ah**-ge **po**-ra **schesch** **ko**-ro", bangla: "আগে পড়া শেষ করো", german: "Erst die Hausaufgaben fertig machen.", tip: "Der Satz aller Eltern. Jetzt kannst du ihn auch.", register: "tumi", alsoCorrect: ["পড়া আগে শেষ করো"] },
      { id: "l54-p3", germanPhonetic: "**tu**-mi **kon** **klah**-sche **po**-ro?", bangla: "তুমি কোন ক্লাসে পড়ো?", german: "In welche Klasse gehst du?", literal: "du welche Klasse-in liest", tip: "Die Standardfrage an jedes Kind. Danach kommt: „Und was willst du mal werden?“", register: "tumi" },
      { id: "l54-p4", germanPhonetic: "**bol**-ta **da**-o", bangla: "বলটা দাও", german: "Gib mir den Ball.", tip: "„Da-o“ ist „gib“. Mit „plis“ geht es schneller.", register: "tumi" },
    ],
    sentences: [
      { id: "l54-s1", germanPhonetic: "**mong**-gol-bar **s**-kul **bon**-dho", bangla: "মঙ্গলবার স্কুল বন্ধ", german: "Am Dienstag ist keine Schule.", literal: "Dienstag Schule geschlossen", tip: "„Bon-dho“ kennst du von der Tür. Hier ist die Schule zu.", register: "neutral", alsoCorrect: ["স্কুল মঙ্গলবার বন্ধ"] },
      { id: "l54-s2", germanPhonetic: "**bat**-tscha-ra **tscha**-de **bol** **khel**-tsche", bangla: "বাচ্চারা ছাদে বল খেলছে", german: "Die Kinder spielen auf dem Dach Ball.", tip: "In Dhaka ist das Flachdach der Spielplatz. Und abends der Ort für Drachen.", register: "neutral", alsoCorrect: ["ছাদে বাচ্চারা বল খেলছে"] },
      { id: "l54-s3", germanPhonetic: "**ah**-ma-der **schik**-khok **khub** **bha**-lo", bangla: "আমাদের শিক্ষক খুব ভালো", german: "Unser Lehrer ist sehr gut.", tip: "„Ah-ma-der“ heißt „unser“.", register: "neutral" },
    ],
    dialogue: {
      scene: "Im Wohnzimmer. Auf dem Tisch liegen Hefte, unter dem Tisch ein Ball",
      lines: [
        { id: "l54-d1", speaker: "afra", germanPhonetic: "**tscho**-lo **khe**-li! **bol**-ta **da**-o!", bangla: "চলো খেলি! বলটা দাও!", german: "Komm, wir spielen! Gib mir den Ball!" },
        { id: "l54-d2", speaker: "learner", germanPhonetic: "**ah**-ge **po**-ra **schesch** **ko**-ro", bangla: "আগে পড়া শেষ করো", german: "Erst die Hausaufgaben fertig machen.", wrongReplies: ["l46-p1", "l23-p3"] },
        { id: "l54-d3", speaker: "afra", germanPhonetic: "**po**-ra **schesch**! **schot**-ti!", bangla: "পড়া শেষ! সত্যি!", german: "Hausaufgaben fertig! Echt!" },
        { id: "l54-d4", speaker: "learner", germanPhonetic: "**tu**-mi **kon** **klah**-sche **po**-ro?", bangla: "তুমি কোন ক্লাসে পড়ো?", german: "In welche Klasse gehst du?", wrongReplies: ["l27-p2", "l31-p4"] },
        { id: "l54-d5", speaker: "afra", germanPhonetic: "**klahs** **tschar**! **e**-khon **khe**-li?", bangla: "ক্লাস চার! এখন খেলি?", german: "Vierte Klasse! Spielen wir jetzt?" },
        { id: "l54-d6", speaker: "learner", germanPhonetic: "**at**-tscha, **tscho**-lo **khe**-li!", bangla: "আচ্ছা, চলো খেলি!", german: "Na gut, komm, wir spielen!" },
      ],
    },
  },
  {
    kind: "boss",
    number: 55,
    title: "Familientreffen",
    situation: "Samstag bei Shefas Familie: Mutter, Schwester, die Kinder und Oma, alle reden durcheinander. Mittendrin: du.",
    dialogue: {
      scene: "In Shefas Wohnzimmer, es duftet nach Essen",
      lines: [
        { id: "l55-d1", speaker: "shefa", germanPhonetic: "**ah**-scho, **ah**-scho! **e**-i-ta **ah**-mar **ma**, **ar** **e**-i-ta **ah**-mar **ah**-pu.", bangla: "আসো, আসো! এইটা আমার মা, আর এইটা আমার আপু।", german: "Komm rein! Das ist meine Mutter, und das meine große Schwester." },
        { id: "l55-d2", speaker: "learner", germanPhonetic: "**as**-ssa-la-mu **a**-la-i-kum! **ap**-ni **ke**-mon **ah**-tschen?", bangla: "আসসালামু আলাইকুম! আপনি কেমন আছেন?", german: "Friede sei mit Ihnen! Wie geht es Ihnen?", wrongReplies: ["l46-p1", "l49-p1"] },
        { id: "l55-d3", speaker: "tante", germanPhonetic: "**bha**-lo **ah**-tschi. **bo**-scho, **bo**-scho!", bangla: "ভালো আছি। বসো, বসো!", german: "Gut. Setz dich, setz dich!" },
        { id: "l55-d4", speaker: "afra", germanPhonetic: "**ah**-pu, **tscho**-lo **khe**-li! **bol**-ta **da**-o!", bangla: "আপু, চলো খেলি! বলটা দাও!", german: "Große Schwester, komm spielen! Gib mir den Ball!" },
        { id: "l55-d5", speaker: "learner", germanPhonetic: "**ah**-ge **po**-ra **schesch** **ko**-ro!", bangla: "আগে পড়া শেষ করো!", german: "Erst die Hausaufgaben fertig machen!", wrongReplies: ["l33-p1", "l26-p2"] },
        { id: "l55-d6", speaker: "afra", germanPhonetic: "**po**-ra **schesch**! **schot**-ti!", bangla: "পড়া শেষ! সত্যি!", german: "Hausaufgaben fertig! Echt!" },
        { id: "l55-d7", speaker: "shefa", germanPhonetic: "**to**-mar **ba**-schar **scho**-ba-i **ke**-mon **ah**-tsche?", bangla: "তোমার বাসার সবাই কেমন আছে?", german: "Wie geht es allen bei dir zu Hause?" },
        { id: "l55-d8", speaker: "learner", germanPhonetic: "**scho**-ba-i **bha**-lo **ah**-tsche. **ah**-mar **bon** **khub** **khu**-schi.", bangla: "সবাই ভালো আছে। আমার বোন খুব খুশি।", german: "Allen geht es gut. Meine Schwester ist sehr glücklich.", wrongReplies: ["l13-p1", "l21-p4"] },
        { id: "l55-d9", speaker: "tante", germanPhonetic: "**kha**-bar **ho**-je-tsche! **scho**-ba-i **ah**-scho!", bangla: "খাবার হয়েছে! সবাই আসো!", german: "Das Essen ist fertig! Alle herkommen!" },
        { id: "l55-d10", speaker: "shefa", germanPhonetic: "**kha**-o-ar **po**-re **na**-ni **ek**-ta **gol**-po **bol**-ben.", bangla: "খাওয়ার পরে নানি একটা গল্প বলবেন।", german: "Nach dem Essen erzählt Oma eine Geschichte." },
        { id: "l55-d11", speaker: "learner", germanPhonetic: "**da**-run! **ah**-mi **mon** **di**-je **schun**-bo!", bangla: "দারুণ! আমি মন দিয়ে শুনবো!", german: "Toll! Ich höre gut zu!", wrongReplies: ["l18-p1", "l32-p3"] },
      ],
    },
  },
];
