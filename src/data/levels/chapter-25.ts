import type { Level } from "../types.ts";

/**
 * Chapter 25: Damals & nebenan.
 *
 * Meeting new people, showing someone your neighbourhood, and childhood memories: fairy tales and school days.
 * Friends are addressed with "tumi", strangers and elders with "apni".
 *
 * Phonetics: as in chapter 1.
 */
export const chapter25: Level[] = [
  {
    kind: "teach",
    number: 121,
    title: "Schön, dich kennenzulernen",
    situation: "Auf einer Feier kennst du niemanden. Noch nicht! Ein Gast lächelt dir zu.",
    words: [
      { id: "l121-w1", germanPhonetic: "**po**-ri-tscho-i", bangla: "পরিচয়", german: "Bekanntschaft / Identität", tip: "„Po-ri-tscho-i ho-lo“: Wir haben uns kennengelernt.", register: "neutral" },
      { id: "l121-w2", germanPhonetic: "**pe**-scha", bangla: "পেশা", german: "Beruf", tip: "Förmlicher als „Was machst du?“, passt zu Älteren.", register: "neutral" },
      { id: "l121-w3", germanPhonetic: "**ah**-lap", bangla: "আলাপ", german: "Gespräch", tip: "Ein erstes, freundliches Gespräch. „Ad-da“ kommt später.", register: "neutral" },
      { id: "l121-w4", germanPhonetic: "**tschat**-tro", bangla: "ছাত্র", german: "Schüler / Student", tip: "Eine Studentin heißt „tschat-tri“.", register: "neutral" },
      { id: "l121-w5", germanPhonetic: "**scho**-ho-kor-mi", bangla: "সহকর্মী", german: "Kollege / Kollegin", tip: "Wörtlich „Mit-Arbeiter“.", register: "neutral" },
      { id: "l121-w6", germanPhonetic: "**bo**-josch", bangla: "বয়স", german: "Alter", tip: "Danach wird oft gefragt, damit man dich richtig anreden kann.", register: "neutral" },
      { id: "l121-w7", germanPhonetic: "**o**-tsche-na", bangla: "অচেনা", german: "fremd / unbekannt", tip: "Das „o-“ am Anfang heißt „un-“.", register: "neutral" },
    ],
    phrases: [
      { id: "l121-p1", germanPhonetic: "**po**-ri-tscho-i **ho**-je **bha**-lo **lag**-lo", bangla: "পরিচয় হয়ে ভালো লাগলো", german: "Schön, Sie kennenzulernen.", tip: "Am Ende des ersten Gesprächs, mit einem Lächeln.", register: "neutral" },
      { id: "l121-p2", germanPhonetic: "**ap**-nar **pe**-scha **ki**?", bangla: "আপনার পেশা কী?", german: "Was sind Sie von Beruf?", tip: "Gehört hier zu den ersten Fragen.", register: "apni" },
      { id: "l121-p3", germanPhonetic: "**to**-mar **bo**-josch **ko**-to?", bangla: "তোমার বয়স কত?", german: "Wie alt bist du?", tip: "Unter jungen Leuten ganz normal.", register: "tumi" },
      { id: "l121-p4", germanPhonetic: "**o** **ah**-mar **scho**-ho-kor-mi", bangla: "ও আমার সহকর্মী", german: "Das ist mein Kollege.", tip: "Auch für Kolleginnen.", register: "neutral" },
    ],
    sentences: [
      { id: "l121-s1", germanPhonetic: "**ah**-mi **tschat**-tro **ar** **bang**-la **schikh**-tschi", bangla: "আমি ছাত্র আর বাংলা শিখছি", german: "Ich bin Student und lerne Bangla.", tip: "Frauen sagen „tschat-tri“.", register: "neutral" },
      { id: "l121-s2", germanPhonetic: "**tscha** **khe**-te **khe**-te **ah**-lap **ho**-lo", bangla: "চা খেতে খেতে আলাপ হলো", german: "Beim Teetrinken kamen wir ins Gespräch.", tip: "„Khe-te khe-te“: doppelt heißt „während“.", register: "neutral" },
      { id: "l121-s3", germanPhonetic: "**e**-i-kha-ne **o**-tsche-na **ma**-nusch-o **gol**-po **ko**-re", bangla: "এইখানে অচেনা মানুষও গল্প করে", german: "Hier plaudern auch Fremde miteinander.", tip: "Im Bus, im Zug, an der Kasse.", register: "neutral" },
    ],
    dialogue: {
      scene: "Auf einer Feier, neben dem Tisch mit den Snacks",
      lines: [
        { id: "l121-d1", speaker: "gast", germanPhonetic: "**as**-ssa-la-mu **a**-la-i-kum! **ap**-nar **nam** **ki**?", bangla: "আসসালামু আলাইকুম! আপনার নাম কী?", german: "Friede sei mit dir! Wie heißen Sie?" },
        { id: "l121-d2", speaker: "learner", germanPhonetic: "**ah**-mar **nam** {name}. **ap**-nar **pe**-scha **ki**?", bangla: "আমার নাম {name}। আপনার পেশা কী?", german: "Ich heiße {name}. Was sind Sie von Beruf?", wrongReplies: ["l46-p1", "l27-p2"] },
        { id: "l121-d3", speaker: "gast", germanPhonetic: "**ah**-mi **schik**-khok. **ap**-nar **ba**-ri **ko**-tha-i?", bangla: "আমি শিক্ষক। আপনার বাড়ি কোথায়?", german: "Ich bin Lehrer. Woher kommen Sie?" },
        { id: "l121-d4", speaker: "learner", germanPhonetic: "Germany. **po**-ri-tscho-i **ho**-je **bha**-lo **lag**-lo!", bangla: "জার্মানি। পরিচয় হয়ে ভালো লাগলো!", german: "Aus Deutschland. Schön, Sie kennenzulernen!", wrongReplies: ["l21-p4", "l49-p1"] },
        { id: "l121-d5", speaker: "gast", germanPhonetic: "**ah**-mar-o! **tscho**-len, **tscha** **khe**-te **khe**-te **ah**-lap **ko**-ri.", bangla: "আমারও! চলেন, চা খেতে খেতে আলাপ করি।", german: "Gleichfalls! Kommen Sie, wir unterhalten uns beim Tee." },
      ],
    },
  },
  {
    kind: "teach",
    number: 122,
    title: "Meine Gegend",
    situation: "Deine Nachbarin zeigt dir das Viertel: den Teich, das Spielfeld und den besten Tee an der Ecke.",
    words: [
      { id: "l122-w1", germanPhonetic: "**e**-la-ka", bangla: "এলাকা", german: "Gegend / Viertel", tip: "„Ah-mar e-la-ka“ sagt man mit Stolz.", register: "neutral" },
      { id: "l122-w2", germanPhonetic: "**math**", bangla: "মাঠ", german: "Spielfeld / Wiese", tip: "Hier wird nachmittags Cricket gespielt.", register: "neutral" },
      { id: "l122-w3", germanPhonetic: "**pu**-kur", bangla: "পুকুর", german: "Teich", tip: "Im Dorf fast vor jedem Haus.", register: "neutral" },
      { id: "l122-w4", germanPhonetic: "**la**-i-bre-ri", bangla: "লাইব্রেরি", german: "Bibliothek / Buchladen", tip: "Vom englischen „library“.", register: "neutral" },
      { id: "l122-w5", germanPhonetic: "**pu**-ra-no", bangla: "পুরানো", german: "alt (Dinge)", tip: "Für Häuser und Bücher. Für Menschen sagt man es nicht.", register: "neutral", similar: ["l109-w3"] },
      { id: "l122-w6", germanPhonetic: "**ah**-dhu-nik", bangla: "আধুনিক", german: "modern", tip: "Das Gegenteil von „pu-ra-no“.", register: "neutral" },
      { id: "l122-w7", germanPhonetic: "**ka**-tscha-ka-tschi", bangla: "কাছাকাছি", german: "in der Nähe", tip: "Kommt von „ka-tsche“, nah.", register: "neutral" },
    ],
    phrases: [
      { id: "l122-p1", germanPhonetic: "**ah**-mar **e**-la-ka **khub** **schan**-to", bangla: "আমার এলাকা খুব শান্ত", german: "Meine Gegend ist sehr ruhig.", tip: "In Dhaka eine echte Seltenheit.", register: "neutral" },
      { id: "l122-p2", germanPhonetic: "**ka**-tscha-ka-tschi **math** **ah**-tsche?", bangla: "কাছাকাছি মাঠ আছে?", german: "Gibt es in der Nähe ein Spielfeld?", tip: "Statt „math“ passt jeder Ort.", register: "neutral" },
      { id: "l122-p3", germanPhonetic: "**mo**-rer **do**-ka-ne **tscha** **bha**-lo", bangla: "মোড়ের দোকানে চা ভালো", german: "Im Laden an der Ecke ist der Tee gut.", tip: "„Mor“: die Straßenecke, die Kreuzung.", register: "neutral" },
      { id: "l122-p4", germanPhonetic: "**e**-i-kha-ne **scho**-ba-i **scho**-ba-i-ke **tsche**-ne", bangla: "এইখানে সবাই সবাইকে চেনে", german: "Hier kennt jeder jeden.", tip: "Stimmt, und jeder weiß alles.", register: "neutral" },
    ],
    sentences: [
      { id: "l122-s1", germanPhonetic: "**ah**-mar **ba**-schar **pa**-sche **ek**-ta **pu**-ra-no **pu**-kur **ah**-tsche", bangla: "আমার বাসার পাশে একটা পুরানো পুকুর আছে", german: "Neben meiner Wohnung ist ein alter Teich.", tip: "„… pa-sche“: neben etwas.", register: "neutral" },
      { id: "l122-s2", germanPhonetic: "**la**-i-bre-ri-ta **ah**-dhu-nik, **kin**-tu **mosch**-dschid-ta **pu**-ra-no", bangla: "লাইব্রেরিটা আধুনিক, কিন্তু মসজিদটা পুরানো", german: "Die Bibliothek ist modern, aber die Moschee ist alt.", tip: "Alt und neu stehen oft nebeneinander.", register: "neutral" },
      { id: "l122-s3", germanPhonetic: "**bi**-ka-le **bat**-tscha-ra **ma**-the **khe**-le", bangla: "বিকালে বাচ্চারা মাঠে খেলে", german: "Nachmittags spielen die Kinder auf dem Feld.", tip: "Bis der Ruf zum Abendgebet kommt.", register: "neutral" },
    ],
    dialogue: {
      scene: "Vor dem Haus, die Nachbarin gießt ihre Blumen",
      lines: [
        { id: "l122-d1", speaker: "nachbarin", germanPhonetic: "**ah**-ma-der **e**-la-ka **ke**-mon **la**-ge?", bangla: "আমাদের এলাকা কেমন লাগে?", german: "Wie gefällt dir unsere Gegend?" },
        { id: "l122-d2", speaker: "learner", germanPhonetic: "**khub** **schan**-to! **ka**-tscha-ka-tschi **math** **ah**-tsche?", bangla: "খুব শান্ত! কাছাকাছি মাঠ আছে?", german: "Sehr ruhig! Gibt es in der Nähe ein Spielfeld?", wrongReplies: ["l33-p1", "l27-p2"] },
        { id: "l122-d3", speaker: "nachbarin", germanPhonetic: "**hä**, **pu**-ku-rer **pa**-sche. **ar** **la**-i-bre-ri-o **ah**-tsche!", bangla: "হ্যাঁ, পুকুরের পাশে। আর লাইব্রেরিও আছে!", german: "Ja, neben dem Teich. Und eine Bibliothek gibt es auch!" },
        { id: "l122-d4", speaker: "learner", germanPhonetic: "**da**-run! **ar** **bha**-lo **tscha** **ko**-tha-i?", bangla: "দারুণ! আর ভালো চা কোথায়?", german: "Super! Und wo gibt es guten Tee?", wrongReplies: ["l46-p1", "l12-p4"] },
        { id: "l122-d5", speaker: "nachbarin", germanPhonetic: "**mo**-rer **do**-ka-ne! **e**-i-kha-ne **scho**-ba-i **scho**-ba-i-ke **tsche**-ne!", bangla: "মোড়ের দোকানে! এইখানে সবাই সবাইকে চেনে!", german: "Im Laden an der Ecke! Hier kennt jeder jeden!" },
      ],
    },
  },
  {
    kind: "teach",
    number: 123,
    title: "Es war einmal ein König",
    situation: "Stromausfall, eine Kerze, und Meem fragt nach den Märchen deiner Kindheit.",
    words: [
      { id: "l123-w1", germanPhonetic: "**rup**-ko-tha", bangla: "রূপকথা", german: "Märchen", tip: "„Ko-tha“ sind Worte. Schöne Worte also.", register: "neutral" },
      { id: "l123-w2", germanPhonetic: "**ra**-dscha", bangla: "রাজা", german: "König", tip: "Kennst du vielleicht als „Radscha“.", register: "neutral" },
      { id: "l123-w3", germanPhonetic: "**ra**-ni", bangla: "রানি", german: "Königin", tip: "Auch ein Kosename für Töchter.", register: "neutral" },
      { id: "l123-w4", germanPhonetic: "**bhut**", bangla: "ভূত", german: "Geist / Gespenst", tip: "Wohnt angeblich gern in alten Bäumen.", register: "neutral" },
      { id: "l123-w5", germanPhonetic: "**rak**-khosch", bangla: "রাক্ষস", german: "Menschenfresser / Ungeheuer", tip: "Der Bösewicht fast aller Märchen hier.", register: "neutral" },
      { id: "l123-w6", germanPhonetic: "**dscha**-du", bangla: "জাদু", german: "Zauber", tip: "Auch für besonders gutes Essen: „Das ist Dscha-du!“", register: "neutral" },
      { id: "l123-w7", germanPhonetic: "**schi**-al", bangla: "শিয়াল", german: "Fuchs", tip: "In den Geschichten immer der Schlaueste.", register: "neutral" },
    ],
    phrases: [
      { id: "l123-p1", germanPhonetic: "**ek** **de**-sche **ek** **ra**-dscha **tschi**-lo", bangla: "এক দেশে এক রাজা ছিলো", german: "Es war einmal ein König.", tip: "Wörtlich „in einem Land war ein König“.", register: "neutral" },
      { id: "l123-p2", germanPhonetic: "**tar**-por **ki** **ho**-lo?", bangla: "তারপর কী হলো?", german: "Und was passierte dann?", tip: "Der wichtigste Satz beim Zuhören.", register: "neutral" },
      { id: "l123-p3", germanPhonetic: "**ah**-mi **bhu**-ter **bho**-i **pa**-i", bangla: "আমি ভূতের ভয় পাই", german: "Ich habe Angst vor Geistern.", tip: "„Bho-i pa-i“: ich bekomme Angst.", register: "neutral" },
      { id: "l123-p4", germanPhonetic: "**rak**-khosch-ta **khub** **ra**-gi", bangla: "রাক্ষসটা খুব রাগী", german: "Das Ungeheuer ist sehr wütend.", tip: "Sagt man auch über manche Lehrer.", register: "neutral" },
    ],
    sentences: [
      { id: "l123-s1", germanPhonetic: "**tscho**-to-be-la-i **na**-ni **rup**-ko-tha **bol**-ten", bangla: "ছোটবেলায় নানি রূপকথা বলতেন", german: "Als ich klein war, erzählte Oma Märchen.", tip: "„Bol-ten“: sie erzählte früher immer.", register: "neutral" },
      { id: "l123-s2", germanPhonetic: "**rak**-khosch **ra**-ni-ke **tschu**-ri **ko**-re-tsche", bangla: "রাক্ষস রানিকে চুরি করেছে", german: "Das Ungeheuer hat die Königin geraubt.", tip: "„-ke“ zeigt, wen es trifft.", register: "neutral" },
      { id: "l123-s3", germanPhonetic: "**gol**-per **schi**-al **khub** **tscha**-lak", bangla: "গল্পের শিয়াল খুব চালাক", german: "Der Fuchs in der Geschichte ist sehr schlau.", tip: "„Tscha-lak“: schlau, manchmal zu schlau.", register: "neutral" },
    ],
    dialogue: {
      scene: "Bei Kerzenschein auf dem Boden, draußen ist alles dunkel",
      lines: [
        { id: "l123-d1", speaker: "meem", germanPhonetic: "**tscho**-to-be-la-i **kon** **rup**-ko-tha **schun**-te?", bangla: "ছোটবেলায় কোন রূপকথা শুনতে?", german: "Welches Märchen hast du als Kind gehört?" },
        { id: "l123-d2", speaker: "learner", germanPhonetic: "**ek** **de**-sche **ek** **ra**-dscha **tschi**-lo … **ar** **ek**-ta **rak**-khosch!", bangla: "এক দেশে এক রাজা ছিলো … আর একটা রাক্ষস!", german: "Es war einmal ein König … und ein Ungeheuer!", wrongReplies: ["l33-p1", "l18-p1"] },
        { id: "l123-d3", speaker: "meem", germanPhonetic: "**tar**-por **ki** **ho**-lo?", bangla: "তারপর কী হলো?", german: "Und was passierte dann?" },
        { id: "l123-d4", speaker: "learner", germanPhonetic: "**rak**-khosch **ra**-ni-ke **tschu**-ri **ko**-re-tsche!", bangla: "রাক্ষস রানিকে চুরি করেছে!", german: "Das Ungeheuer hat die Königin geraubt!", wrongReplies: ["l49-p1", "l31-p4"] },
        { id: "l123-d5", speaker: "meem", germanPhonetic: "**uf**! **ra**-te **ah**-mi **bhu**-ter **bho**-i **pa**-i!", bangla: "উফ! রাতে আমি ভূতের ভয় পাই!", german: "Uff! Nachts habe ich Angst vor Geistern!" },
      ],
    },
  },
  {
    kind: "teach",
    number: 124,
    title: "Damals in der Schule",
    situation: "Sadman und du kommt an einer Schule vorbei. Die Glocke läutet, und schon seid ihr wieder zehn.",
    words: [
      { id: "l124-w1", germanPhonetic: "**klahs**", bangla: "ক্লাস", german: "Klasse / Unterricht", tip: "Vom englischen „class“. „Klahs na-in“ ist die neunte Klasse.", register: "neutral" },
      { id: "l124-w2", germanPhonetic: "**kha**-ta", bangla: "খাতা", german: "Schreibheft", tip: "Hinten immer voller Kritzeleien.", register: "neutral" },
      { id: "l124-w3", germanPhonetic: "**ko**-lom", bangla: "কলম", german: "Stift / Kuli", tip: "Leiht man dir gern, und du siehst ihn nie wieder zurückgehen.", register: "neutral" },
      { id: "l124-w4", germanPhonetic: "**ti**-fin", bangla: "টিফিন", german: "Pausenbrot / Pause", tip: "Das Essen in der Dose und auch die Pause selbst.", register: "neutral" },
      { id: "l124-w5", germanPhonetic: "**ong**-ko", bangla: "অঙ্ক", german: "Mathe / Rechenaufgabe", tip: "Weltweit ähnlich beliebt.", register: "neutral" },
      { id: "l124-w6", germanPhonetic: "**schas**-ti", bangla: "শাস্তি", german: "Strafe", tip: "Früher: auf der Bank stehen, vor allen.", register: "neutral" },
      { id: "l124-w7", germanPhonetic: "**hom**-o-ark", bangla: "হোমওয়ার্ক", german: "Hausaufgaben", tip: "Vom englischen „homework“.", register: "neutral" },
    ],
    phrases: [
      { id: "l124-p1", germanPhonetic: "**hom**-o-ark **ko**-re-tscho?", bangla: "হোমওয়ার্ক করেছো?", german: "Hast du die Hausaufgaben gemacht?", tip: "Diese Frage verfolgt einen ein Leben lang.", register: "tumi" },
      { id: "l124-p2", germanPhonetic: "**ah**-mar **kha**-ta **ko**-tha-i?", bangla: "আমার খাতা কোথায়?", german: "Wo ist mein Heft?", tip: "Die klassische Ausrede.", register: "neutral" },
      { id: "l124-p3", germanPhonetic: "**ong**-ko **bha**-lo **lag**-to **na**", bangla: "অঙ্ক ভালো লাগতো না", german: "Mathe mochte ich nicht.", tip: "„Lag-to“: es gefiel früher.", register: "neutral" },
      { id: "l124-p4", germanPhonetic: "**tscho**-lo **ti**-fin **kha**-i", bangla: "চলো টিফিন খাই", german: "Komm, wir essen unser Pausenbrot.", tip: "Geteilt wird immer.", register: "tumi" },
    ],
    sentences: [
      { id: "l124-s1", germanPhonetic: "**klah**-sche **ah**-mi **pitsch**-ne **bosch**-tam", bangla: "ক্লাসে আমি পিছনে বসতাম", german: "In der Klasse saß ich immer hinten.", tip: "„Bosch-tam“: ich saß früher immer.", register: "neutral" },
      { id: "l124-s2", germanPhonetic: "**ghon**-ta **badsch**-le **scho**-ba-i **ma**-the **dsche**-to", bangla: "ঘণ্টা বাজলে সবাই মাঠে যেতো", german: "Wenn es läutete, liefen alle aufs Spielfeld.", tip: "„Ghon-ta“ ist die Stunde und auch die Glocke.", register: "neutral" },
      { id: "l124-s3", germanPhonetic: "**hom**-o-ark **na** **kor**-le **schas**-ti **tschi**-lo", bangla: "হোমওয়ার্ক না করলে শাস্তি ছিলো", german: "Ohne Hausaufgaben gab es eine Strafe.", tip: "„Na kor-le“: wenn man nicht macht.", register: "neutral" },
    ],
    dialogue: {
      scene: "Vor dem Tor einer Schule, Kinder in Uniform laufen heraus",
      lines: [
        { id: "l124-d1", speaker: "sadman", germanPhonetic: "**s**-ku-le **tu**-mi **ke**-mon **tschi**-le?", bangla: "স্কুলে তুমি কেমন ছিলে?", german: "Wie warst du in der Schule?" },
        { id: "l124-d2", speaker: "learner", germanPhonetic: "**khub** **dusch**-tu! **ah**-mi **pitsch**-ne **bosch**-tam.", bangla: "খুব দুষ্টু! আমি পিছনে বসতাম।", german: "Sehr frech! Ich saß immer hinten.", wrongReplies: ["l46-p1", "l21-p4"] },
        { id: "l124-d3", speaker: "sadman", germanPhonetic: "**ah**-mi-o! **ar** **ong**-ko **bha**-lo **lag**-to **na**.", bangla: "আমিও! আর অঙ্ক ভালো লাগতো না।", german: "Ich auch! Und Mathe mochte ich nicht." },
        { id: "l124-d4", speaker: "learner", germanPhonetic: "**hom**-o-ark **na** **kor**-le **schas**-ti **tschi**-lo!", bangla: "হোমওয়ার্ক না করলে শাস্তি ছিলো!", german: "Ohne Hausaufgaben gab es eine Strafe!", wrongReplies: ["l33-p1", "l49-p1"] },
        { id: "l124-d5", speaker: "sadman", germanPhonetic: "**ha** **ha**! **kin**-tu **ti**-fin **schob**-scho-mo-i **mo**-dschar **tschi**-lo!", bangla: "হা হা! কিন্তু টিফিন সবসময় মজার ছিলো!", german: "Haha! Aber das Pausenbrot war immer lecker!" },
      ],
    },
  },
  {
    kind: "boss",
    number: 125,
    title: "Der alte Teich",
    situation: "Deine Nachbarin zeigt euch das Viertel ihrer Kindheit. Am Teich soll es spuken, sagt Meem.",
    dialogue: {
      scene: "Am Ufer eines alten Teichs, die Sonne geht unter",
      lines: [
        { id: "l125-d1", speaker: "nachbarin", germanPhonetic: "**e**-i-ta **ah**-mar **tscho**-to-be-lar **e**-la-ka. **pu**-ra-no **pu**-kur-ta **de**-kho!", bangla: "এইটা আমার ছোটবেলার এলাকা। পুরানো পুকুরটা দেখো!", german: "Das ist die Gegend meiner Kindheit. Schau, der alte Teich!" },
        { id: "l125-d2", speaker: "learner", germanPhonetic: "**khub** **schun**-dor! **ar** **s**-kul **ko**-tha-i **tschi**-lo?", bangla: "খুব সুন্দর! আর স্কুল কোথায় ছিলো?", german: "Sehr schön! Und wo war die Schule?", wrongReplies: ["l121-p4", "l124-p4"] },
        { id: "l125-d3", speaker: "nachbarin", germanPhonetic: "**ma**-ther **pa**-sche. **ah**-ma-der **schik**-khok **khub** **ra**-gi **tschi**-len!", bangla: "মাঠের পাশে। আমাদের শিক্ষক খুব রাগী ছিলেন!", german: "Neben dem Spielfeld. Unser Lehrer war sehr streng!" },
        { id: "l125-d4", speaker: "learner", germanPhonetic: "**hom**-o-ark **na** **kor**-le **schas**-ti **tschi**-lo?", bangla: "হোমওয়ার্ক না করলে শাস্তি ছিলো?", german: "Gab es ohne Hausaufgaben eine Strafe?", wrongReplies: ["l121-p2", "l122-p2"] },
        { id: "l125-d5", speaker: "sadman", germanPhonetic: "**ha** **ha**, **rak**-kho-scher **mo**-to **ra**-gi!", bangla: "হা হা, রাক্ষসের মতো রাগী!", german: "Haha, streng wie ein Ungeheuer!" },
        { id: "l125-d6", speaker: "meem", germanPhonetic: "**ra**-te **e**-i **pu**-ku-re **bhut** **ah**-sche!", bangla: "রাতে এই পুকুরে ভূত আসে!", german: "Nachts kommt an diesen Teich ein Geist!" },
        { id: "l125-d7", speaker: "learner", germanPhonetic: "**uf**! **ah**-mi **bhu**-ter **bho**-i **pa**-i!", bangla: "উফ! আমি ভূতের ভয় পাই!", german: "Uff! Ich habe Angst vor Geistern!", wrongReplies: ["l122-p3", "l121-p3"] },
        { id: "l125-d8", speaker: "nachbarin", germanPhonetic: "**tschin**-ta **ko**-ro **na**, **e**-i-ta **rup**-ko-tha!", bangla: "চিন্তা করো না, এইটা রূপকথা!", german: "Keine Sorge, das ist nur ein Märchen!" },
        { id: "l125-d9", speaker: "sadman", germanPhonetic: "**tscho**-lo, **mo**-rer **do**-ka-ne **tscha** **kha**-i!", bangla: "চলো, মোড়ের দোকানে চা খাই!", german: "Kommt, wir trinken im Laden an der Ecke Tee!" },
        { id: "l125-d10", speaker: "learner", germanPhonetic: "**hä**, **ar** **scha**-ra-rat **ad**-da **de**-i!", bangla: "হ্যাঁ, আর সারারাত আড্ডা দেই!", german: "Ja, und wir plaudern die ganze Nacht!" },
      ],
    },
  },
];
