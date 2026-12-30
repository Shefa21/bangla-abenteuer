import type { Level } from "../types.ts";

/**
 * Chapter 19: Schöne Worte II.
 *
 * Saying thank you properly, congratulating, paying real compliments and comforting a friend.
 * The neighbour and elders are addressed with "apni", friends with "tumi".
 *
 * Phonetics: as in chapter 1.
 */
export const chapter19: Level[] = [
  {
    kind: "teach",
    number: 91,
    title: "Von Herzen danke",
    situation: "Die Nachbarin hat dir beim Umzug geholfen. Du bringst ihr Süßes und willst dich richtig bedanken.",
    words: [
      { id: "l91-w1", germanPhonetic: "**kri**-tog-go", bangla: "কৃতজ্ঞ", german: "dankbar", tip: "Ein feierliches Wort. Wer es benutzt, meint es ernst.", register: "neutral" },
      { id: "l91-w2", germanPhonetic: "**u**-po-kar", bangla: "উপকার", german: "Gefallen / Hilfe", tip: "„U-po-kar ko-ra“: jemandem einen Gefallen tun.", register: "neutral" },
      { id: "l91-w3", germanPhonetic: "**khe**-al", bangla: "খেয়াল", german: "Fürsorge / Acht", tip: "„Khe-al ra-kha“: auf jemanden achtgeben.", register: "neutral" },
      { id: "l91-w4", germanPhonetic: "**schom**-man", bangla: "সম্মান", german: "Respekt", tip: "Älteren gegenüber das Wichtigste überhaupt.", register: "neutral" },
      { id: "l91-w5", germanPhonetic: "**bho**-ro-scha", bangla: "ভরসা", german: "Verlass / Zuversicht", tip: "Wer „bho-ro-scha“ ist, auf den kann man zählen.", register: "neutral" },
      { id: "l91-w6", germanPhonetic: "**o**-scha-dha-ron", bangla: "অসাধারণ", german: "außergewöhnlich / großartig", tip: "Wörtlich „nicht gewöhnlich“. Ein großes Lob.", register: "neutral" },
      { id: "l91-w7", germanPhonetic: "**u**-dar", bangla: "উদার", german: "großzügig", tip: "Für Menschen mit einem großen Herzen.", register: "neutral" },
    ],
    phrases: [
      { id: "l91-p1", germanPhonetic: "**ah**-mi **khub** **kri**-tog-go", bangla: "আমি খুব কৃতজ্ঞ", german: "Ich bin sehr dankbar.", tip: "Stärker als „dhon-no-bad“.", register: "neutral" },
      { id: "l91-p2", germanPhonetic: "**ap**-ni **o**-nek **u**-po-kar **kor**-len", bangla: "আপনি অনেক উপকার করলেন", german: "Sie haben mir sehr geholfen.", tip: "„Kor-len“: Sie haben getan.", register: "apni" },
      { id: "l91-p3", germanPhonetic: "**ni**-dscher **khe**-al **re**-kho", bangla: "নিজের খেয়াল রেখো", german: "Pass auf dich auf.", literal: "auf dich selbst Acht halte", tip: "Ein liebevoller Abschiedssatz.", register: "tumi" },
      { id: "l91-p4", germanPhonetic: "**ap**-ni **o**-scha-dha-ron", bangla: "আপনি অসাধারণ", german: "Sie sind großartig.", tip: "Mit einem Lächeln gesagt, freut es jeden.", register: "apni" },
    ],
    sentences: [
      { id: "l91-s1", germanPhonetic: "**scho**-ba-i-ke **schom**-man **ko**-ro", bangla: "সবাইকে সম্মান করো", german: "Respektiere alle.", tip: "Ein Rat, den Omas gern geben.", register: "tumi" },
      { id: "l91-s2", germanPhonetic: "**to**-mar **u**-por **ah**-mar **bho**-ro-scha **ah**-tsche", bangla: "তোমার উপর আমার ভরসা আছে", german: "Ich verlasse mich auf dich.", tip: "„U-por“: auf.", register: "tumi", alsoCorrect: ["আমার তোমার উপর ভরসা আছে"] },
      { id: "l91-s3", germanPhonetic: "**ah**-mar **bon**-dhu **khub** **u**-dar **ma**-nusch", bangla: "আমার বন্ধু খুব উদার মানুষ", german: "Mein Freund ist ein sehr großzügiger Mensch.", tip: "Er zahlt immer den Tee.", register: "neutral" },
    ],
    dialogue: {
      scene: "An der Tür der Nachbarin, mit einer Schachtel Süßigkeiten",
      lines: [
        { id: "l91-d1", speaker: "learner", germanPhonetic: "**an**-ti, **e**-i-ta **ap**-nar **dschon**-no!", bangla: "আন্টি, এইটা আপনার জন্য!", german: "Das ist für Sie!" },
        { id: "l91-d2", speaker: "nachbarin", germanPhonetic: "**ah**-re, **ke**-no? **misch**-ti **ke**-no?", bangla: "আরে, কেন? মিষ্টি কেন?", german: "Ach, wieso? Wieso Süßes?" },
        { id: "l91-d3", speaker: "learner", germanPhonetic: "**ap**-ni **o**-nek **u**-po-kar **kor**-len. **ah**-mi **khub** **kri**-tog-go.", bangla: "আপনি অনেক উপকার করলেন। আমি খুব কৃতজ্ঞ।", german: "Sie haben mir sehr geholfen. Ich bin sehr dankbar.", wrongReplies: ["l13-p1", "l12-p4"] },
        { id: "l91-d4", speaker: "nachbarin", germanPhonetic: "**ki** **dsche** **bo**-lo! **tu**-mi **khub** **bhod**-dro.", bangla: "কী যে বলো! তুমি খুব ভদ্র।", german: "Ach, was du sagst! Du bist sehr höflich." },
        { id: "l91-d5", speaker: "learner", germanPhonetic: "**ap**-ni **o**-scha-dha-ron, **an**-ti!", bangla: "আপনি অসাধারণ, আন্টি!", german: "Sie sind großartig!", wrongReplies: ["l27-p2", "l32-p3"] },
        { id: "l91-d6", speaker: "nachbarin", germanPhonetic: "**ni**-dscher **khe**-al **re**-kho!", bangla: "নিজের খেয়াল রেখো!", german: "Pass auf dich auf!" },
      ],
    },
  },
  {
    kind: "teach",
    number: 92,
    title: "Herzlichen Glückwunsch!",
    situation: "Meem hat Geburtstag und ihre Prüfung bestanden. Zeit für eine Überraschungsparty!",
    words: [
      { id: "l92-w1", germanPhonetic: "**dschon**-mo-din", bangla: "জন্মদিন", german: "Geburtstag", literal: "Geburt-Tag", tip: "„Dschon-mo“ heißt Geburt, „din“ kennst du schon.", register: "neutral" },
      { id: "l92-w2", germanPhonetic: "**o**-bhi-non-don", bangla: "অভিনন্দন", german: "Glückwunsch (zum Erfolg)", tip: "Für bestandene Prüfungen, neue Jobs und Hochzeiten.", register: "neutral" },
      { id: "l92-w3", germanPhonetic: "**kek**", bangla: "কেক", german: "Kuchen / Torte", tip: "Vom englischen „cake“. Meist mit sehr viel Sahne.", register: "neutral" },
      { id: "l92-w4", germanPhonetic: "**po**-rik-kha", bangla: "পরীক্ষা", german: "Prüfung", tip: "In der Prüfungszeit ist das ganze Haus still.", register: "neutral" },
      { id: "l92-w5", germanPhonetic: "**pass**", bangla: "পাস", german: "bestanden", tip: "Vom englischen „pass“. „Pass ko-re-tschi!“ – Ich hab bestanden!", register: "neutral" },
      { id: "l92-w6", germanPhonetic: "**scho**-fol", bangla: "সফল", german: "erfolgreich", tip: "Der Wunsch aller Eltern für ihre Kinder.", register: "neutral" },
      { id: "l92-w7", germanPhonetic: "**mom**-ba-ti", bangla: "মোমবাতি", german: "Kerze", literal: "Wachs-Licht", tip: "„Mom“ heißt Wachs.", register: "neutral" },
    ],
    phrases: [
      { id: "l92-p1", germanPhonetic: "**schu**-bho **dschon**-mo-din!", bangla: "শুভ জন্মদিন!", german: "Alles Gute zum Geburtstag!", tip: "„Schu-bho“ wie bei „Guten Morgen“.", register: "neutral" },
      { id: "l92-p2", germanPhonetic: "**o**-bhi-non-don! **pass** **ko**-re-tscho!", bangla: "অভিনন্দন! পাস করেছো!", german: "Glückwunsch! Du hast bestanden!", tip: "Danach gibt es traditionell Süßes für alle.", register: "tumi" },
      { id: "l92-p3", germanPhonetic: "**mom**-ba-ti **ne**-bha-o", bangla: "মোমবাতি নেভাও", german: "Blas die Kerzen aus.", tip: "„Ne-bha-o“ heißt „lösch aus“.", register: "tumi" },
      { id: "l92-p4", germanPhonetic: "**kek** **ka**-to!", bangla: "কেক কাটো!", german: "Schneid den Kuchen an!", tip: "„Ka-to“ kennst du aus der Küche.", register: "tumi" },
    ],
    sentences: [
      { id: "l92-s1", germanPhonetic: "**kal**-ke **ah**-mar **po**-rik-kha, **do**-a **ko**-ro", bangla: "কালকে আমার পরীক্ষা, দোয়া করো", german: "Morgen ist meine Prüfung, drück mir die Daumen.", literal: "morgen meine Prüfung, Gebet mach", tip: "Statt Daumendrücken wird hier gebetet.", register: "tumi" },
      { id: "l92-s2", germanPhonetic: "**tu**-mi **dschi**-bo-ne **o**-nek **scho**-fol **ho**-be", bangla: "তুমি জীবনে অনেক সফল হবে", german: "Du wirst im Leben sehr erfolgreich sein.", tip: "„Dschi-bon“ heißt Leben.", register: "tumi" },
      { id: "l92-s3", germanPhonetic: "**dschon**-mo-di-ne **ma** **pa**-esch **ran**-na **ko**-ren", bangla: "জন্মদিনে মা পায়েস রান্না করেন", german: "Zum Geburtstag kocht Mama Milchreis.", tip: "Der Geburtstags-Payesh gehört dazu.", register: "neutral" },
    ],
    dialogue: {
      scene: "Überraschungsparty bei Meem, Luftballons an der Decke",
      lines: [
        { id: "l92-d1", speaker: "shaira", germanPhonetic: "**schu**-bho **dschon**-mo-din, **mim**!", bangla: "শুভ জন্মদিন, মীম!", german: "Alles Gute zum Geburtstag, Meem!" },
        { id: "l92-d2", speaker: "meem", germanPhonetic: "**dhon**-no-bad! **ar** **ah**-mi **po**-rik-kha-i **pass** **ko**-re-tschi!", bangla: "ধন্যবাদ! আর আমি পরীক্ষায় পাস করেছি!", german: "Danke! Und ich habe die Prüfung bestanden!" },
        { id: "l92-d3", speaker: "learner", germanPhonetic: "**o**-bhi-non-don! **tu**-mi **o**-nek **scho**-fol **ho**-be.", bangla: "অভিনন্দন! তুমি অনেক সফল হবে।", german: "Glückwunsch! Du wirst sehr erfolgreich sein.", wrongReplies: ["l46-p1", "l23-p3"] },
        { id: "l92-d4", speaker: "shaira", germanPhonetic: "**mom**-ba-ti **ne**-bha-o! **kek** **ka**-to!", bangla: "মোমবাতি নেভাও! কেক কাটো!", german: "Kerzen auspusten! Kuchen anschneiden!" },
        { id: "l92-d5", speaker: "learner", germanPhonetic: "**ah**-ma-ke **ek**-tu **kek** **di**-o!", bangla: "আমাকে একটু কেক দিও!", german: "Gib mir ein Stück Kuchen!", wrongReplies: ["l26-p2", "l27-p2"] },
        { id: "l92-d6", speaker: "meem", germanPhonetic: "**ha** **ha**, **scho**-ba-i-ke **di**-bo!", bangla: "হা হা, সবাইকে দিবো!", german: "Haha, alle bekommen was!" },
      ],
    },
  },
  {
    kind: "teach",
    number: 93,
    title: "Ein echtes Kompliment",
    situation: "Shaira hat eine neue Brille und ist unsicher. Du findest die richtigen Worte.",
    words: [
      { id: "l93-w1", germanPhonetic: "**rup**", bangla: "রূপ", german: "Schönheit / Aussehen", tip: "Ein poetisches Wort, oft in Liedern.", register: "neutral" },
      { id: "l93-w2", germanPhonetic: "**ha**-schi-khu-schi", bangla: "হাসিখুশি", german: "fröhlich", literal: "Lachen-Freude", tip: "Aus „ha-schi“ und „khu-schi“. Doppelt gute Laune.", register: "neutral" },
      { id: "l93-w3", germanPhonetic: "**po**-ri-pa-ti", bangla: "পরিপাটি", german: "gepflegt / ordentlich", tip: "Für Menschen und Zimmer, die immer tipptopp sind.", register: "neutral" },
      { id: "l93-w4", germanPhonetic: "**ma**-a-bi", bangla: "মায়াবী", german: "bezaubernd", tip: "Besonders für Augen: „ma-a-bi tschokh“.", register: "neutral" },
      { id: "l93-w5", germanPhonetic: "**tscho**-mot-kar", bangla: "চমৎকার", german: "wunderbar", tip: "Ein elegantes Wort für „toll“.", register: "neutral" },
      { id: "l93-w6", germanPhonetic: "**udsch**-dschol", bangla: "উজ্জ্বল", german: "strahlend / hell", tip: "Für Gesichter, Farben und Zukunftsaussichten.", register: "neutral" },
      { id: "l93-w7", germanPhonetic: "**s**-mart", bangla: "স্মার্ট", german: "schick / klug", tip: "Vom Englischen. Hier heißt es vor allem „gut angezogen“.", register: "neutral" },
    ],
    phrases: [
      { id: "l93-p1", germanPhonetic: "**to**-mar **ha**-schi-ta **khub** **schun**-dor", bangla: "তোমার হাসিটা খুব সুন্দর", german: "Dein Lächeln ist sehr schön.", tip: "Danach lächelt jeder noch mehr.", register: "tumi" },
      { id: "l93-p2", germanPhonetic: "**tscho**-mot-kar **lag**-tsche!", bangla: "চমৎকার লাগছে!", german: "Du siehst wunderbar aus!", literal: "wunderbar fühlt sich an", tip: "„Lag-tsche“: wirkt gerade so.", register: "neutral" },
      { id: "l93-p3", germanPhonetic: "**tu**-mi **schob**-scho-mo-i **ha**-schi-khu-schi", bangla: "তুমি সবসময় হাসিখুশি", german: "Du bist immer fröhlich.", tip: "Ein schönes Lob für gute Freunde.", register: "tumi" },
      { id: "l93-p4", germanPhonetic: "**ki** **ma**-a-bi **tschokh**!", bangla: "কী মায়াবী চোখ!", german: "Was für bezaubernde Augen!", tip: "Am besten bei Babys und Katzen.", register: "neutral" },
    ],
    sentences: [
      { id: "l93-s1", germanPhonetic: "**to**-mar **ghor** **schob**-scho-mo-i **po**-ri-pa-ti", bangla: "তোমার ঘর সবসময় পরিপাটি", german: "Dein Zimmer ist immer ordentlich.", tip: "Das hört man gern, besonders von der Tante.", register: "tumi" },
      { id: "l93-s2", germanPhonetic: "**no**-tun **tschosch**-ma-i **to**-ma-ke **khub** **s**-mart **lag**-tsche", bangla: "নতুন চশমায় তোমাকে খুব স্মার্ট লাগছে", german: "Mit der neuen Brille siehst du sehr schick aus.", tip: "„Tschosch-ma“ kennst du aus Kapitel 9.", register: "tumi" },
      { id: "l93-s3", germanPhonetic: "**or** **mukh**-ta **khub** **udsch**-dschol", bangla: "ওর মুখটা খুব উজ্জ্বল", german: "Ihr Gesicht strahlt richtig.", tip: "„Or“ heißt „sein“ oder „ihr“.", register: "neutral" },
    ],
    dialogue: {
      scene: "Vor dem Spiegel im Flur",
      lines: [
        { id: "l93-d1", speaker: "shaira", germanPhonetic: "**ah**-ma-ke **ke**-mon **lag**-tsche?", bangla: "আমাকে কেমন লাগছে?", german: "Wie sehe ich aus?" },
        { id: "l93-d2", speaker: "learner", germanPhonetic: "**tscho**-mot-kar **lag**-tsche!", bangla: "চমৎকার লাগছে!", german: "Wunderbar!", wrongReplies: ["l13-p1", "l12-p4"] },
        { id: "l93-d3", speaker: "shaira", germanPhonetic: "**schot**-ti? **no**-tun **tschosch**-ma …", bangla: "সত্যি? নতুন চশমা …", german: "Echt? Die neue Brille …" },
        { id: "l93-d4", speaker: "learner", germanPhonetic: "**khub** **s**-mart **lag**-tsche! **ar** **to**-mar **ha**-schi-ta **khub** **schun**-dor.", bangla: "খুব স্মার্ট লাগছে! আর তোমার হাসিটা খুব সুন্দর।", german: "Sehr schick! Und dein Lächeln ist sehr schön.", wrongReplies: ["l46-p1", "l31-p4"] },
        { id: "l93-d5", speaker: "shaira", germanPhonetic: "**ah**, **lodsch**-dscha **di**-o **na**!", bangla: "আহ, লজ্জা দিও না!", german: "Ach, mach mich nicht verlegen!" },
      ],
    },
  },
  {
    kind: "teach",
    number: 94,
    title: "Kopf hoch!",
    situation: "Tanvir hat seine Prüfung nicht bestanden und sitzt traurig auf der Treppe. Du setzt dich zu ihm.",
    words: [
      { id: "l94-w1", germanPhonetic: "**dhoi**-dscho", bangla: "ধৈর্য", german: "Geduld", tip: "„Dhoi-dscho dho-ro“: Hab Geduld. Wörtlich: Halt die Geduld fest.", register: "neutral" },
      { id: "l94-w2", germanPhonetic: "**schok**-to", bangla: "শক্ত", german: "stark / fest", tip: "Auch für harte Dinge, etwa altes Brot.", register: "neutral" },
      { id: "l94-w3", germanPhonetic: "**kan**-na", bangla: "কান্না", german: "Weinen", tip: "Weinen ist erlaubt. Danach gibt es Tee.", register: "neutral" },
      { id: "l94-w4", germanPhonetic: "**schan**-ti", bangla: "শান্তি", german: "Frieden / innere Ruhe", tip: "Verwandt mit „schan-to“, ruhig.", register: "neutral" },
      { id: "l94-w5", germanPhonetic: "**ah**-scha", bangla: "আশা", german: "Hoffnung", tip: "Auch ein beliebter Mädchenname.", register: "neutral" },
      { id: "l94-w6", germanPhonetic: "**kadh**", bangla: "কাঁধ", german: "Schulter", tip: "Zum Anlehnen da.", register: "neutral" },
      { id: "l94-w7", germanPhonetic: "**bi**-pod", bangla: "বিপদ", german: "Not / Gefahr", tip: "„Bi-po-de“: in der Not. Da zeigen sich echte Freunde.", register: "neutral" },
    ],
    phrases: [
      { id: "l94-p1", germanPhonetic: "**dhoi**-dscho **dho**-ro", bangla: "ধৈর্য ধরো", german: "Hab Geduld.", tip: "Der Satz für Stau, Amt und Liebeskummer.", register: "tumi" },
      { id: "l94-p2", germanPhonetic: "**schok**-to **ho**-o", bangla: "শক্ত হও", german: "Sei stark.", tip: "„Ho-o“ heißt „werde“ oder „sei“.", register: "tumi" },
      { id: "l94-p3", germanPhonetic: "**ah**-scha **tsche**-ro **na**", bangla: "আশা ছেড়ো না", german: "Gib die Hoffnung nicht auf.", literal: "Hoffnung lass nicht los", tip: "„Tsche-ro na“: Lass nicht los.", register: "tumi" },
      { id: "l94-p4", germanPhonetic: "**schob** **thik** **ho**-je **dscha**-be", bangla: "সব ঠিক হয়ে যাবে", german: "Alles wird gut.", tip: "Der wichtigste Trostsatz der Welt.", register: "neutral" },
    ],
    sentences: [
      { id: "l94-s1", germanPhonetic: "**bi**-po-de **bon**-dhu-ra **pa**-sche **tha**-ke", bangla: "বিপদে বন্ধুরা পাশে থাকে", german: "In der Not stehen Freunde einem bei.", tip: "Ein echtes Sprichwort-Gefühl.", register: "neutral" },
      { id: "l94-s2", germanPhonetic: "**ah**-mar **ka**-dhe **ma**-tha **ra**-kho", bangla: "আমার কাঁধে মাথা রাখো", german: "Leg deinen Kopf auf meine Schulter.", tip: "Für sehr gute Freunde.", register: "tumi" },
      { id: "l94-s3", germanPhonetic: "**ek**-tu **kan**-na **kor**-le **mo**-ne **schan**-ti **ah**-sche", bangla: "একটু কান্না করলে মনে শান্তি আসে", german: "Ein bisschen weinen bringt Ruhe ins Herz.", tip: "„Mo-ne“: im Herzen, im Gemüt.", register: "neutral" },
    ],
    dialogue: {
      scene: "Auf der Treppe vor dem Haus, es dämmert",
      lines: [
        { id: "l94-d1", speaker: "tanvir", germanPhonetic: "**ah**-mi **po**-rik-kha-i **pass** **ko**-ri-ni …", bangla: "আমি পরীক্ষায় পাস করিনি …", german: "Ich habe die Prüfung nicht bestanden …" },
        { id: "l94-d2", speaker: "learner", germanPhonetic: "**dhoi**-dscho **dho**-ro. **schob** **thik** **ho**-je **dscha**-be.", bangla: "ধৈর্য ধরো। সব ঠিক হয়ে যাবে।", german: "Hab Geduld. Alles wird gut.", wrongReplies: ["l33-p1", "l13-p1"] },
        { id: "l94-d3", speaker: "tanvir", germanPhonetic: "**kin**-tu **ah**-mi **khub** **tschesch**-ta **ko**-re-tschi!", bangla: "কিন্তু আমি খুব চেষ্টা করেছি!", german: "Aber ich habe mich so angestrengt!" },
        { id: "l94-d4", speaker: "learner", germanPhonetic: "**ah**-scha **tsche**-ro **na**. **schok**-to **ho**-o!", bangla: "আশা ছেড়ো না। শক্ত হও!", german: "Gib die Hoffnung nicht auf. Sei stark!", wrongReplies: ["l12-p4", "l38-p4"] },
        { id: "l94-d5", speaker: "tanvir", germanPhonetic: "**dhon**-no-bad, **dost**. **tu**-mi **schob**-scho-mo-i **pa**-sche **tha**-ko.", bangla: "ধন্যবাদ, দোস্ত। তুমি সবসময় পাশে থাকো।", german: "Danke, Kumpel. Du bist immer für mich da." },
      ],
    },
  },
  {
    kind: "boss",
    number: 95,
    title: "Ein schwerer Tag, ein guter Abend",
    situation: "Tanvir ist niedergeschlagen. Aber seine Freunde haben eine Überraschung vorbereitet.",
    dialogue: {
      scene: "Auf dem Dach, die Lichterketten sind noch aus",
      lines: [
        { id: "l95-d1", speaker: "tanvir", germanPhonetic: "**ah**-mi **pass** **ko**-ri-ni. **mon** **khub** **kha**-rap.", bangla: "আমি পাস করিনি। মন খুব খারাপ।", german: "Ich habe nicht bestanden. Ich bin richtig traurig." },
        { id: "l95-d2", speaker: "learner", germanPhonetic: "**dhoi**-dscho **dho**-ro. **schob** **thik** **ho**-je **dscha**-be.", bangla: "ধৈর্য ধরো। সব ঠিক হয়ে যাবে।", german: "Hab Geduld. Alles wird gut.", wrongReplies: ["l46-p1", "l31-p4"] },
        { id: "l95-d3", speaker: "shefa", germanPhonetic: "**ah**-scha **tsche**-ro **na**! **am**-ra **scho**-ba-i **to**-mar **pa**-sche **ah**-tschi.", bangla: "আশা ছেড়ো না! আমরা সবাই তোমার পাশে আছি।", german: "Gib die Hoffnung nicht auf! Wir sind alle für dich da." },
        { id: "l95-d4", speaker: "meem", germanPhonetic: "**schu**-bho **dschon**-mo-din, **tan**-bhir **bha**-i!", bangla: "শুভ জন্মদিন, তানভীর ভাই!", german: "Alles Gute zum Geburtstag, Tanvir!" },
        { id: "l95-d5", speaker: "tanvir", germanPhonetic: "**ah**-re! **ahdsch**-ke **ah**-mar **dschon**-mo-din? **ah**-mi **bhu**-le **ge**-tschi!", bangla: "আরে! আজকে আমার জন্মদিন? আমি ভুলে গেছি!", german: "Was! Heute ist mein Geburtstag? Das habe ich vergessen!" },
        { id: "l95-d6", speaker: "learner", germanPhonetic: "**mom**-ba-ti **ne**-bha-o! **kek** **ka**-to!", bangla: "মোমবাতি নেভাও! কেক কাটো!", german: "Kerzen auspusten! Kuchen anschneiden!", wrongReplies: ["l27-p2", "l23-p3"] },
        { id: "l95-d7", speaker: "tanvir", germanPhonetic: "**to**-ma-ra **o**-scha-dha-ron! **ah**-mi **khub** **kri**-tog-go.", bangla: "তোমরা অসাধারণ! আমি খুব কৃতজ্ঞ।", german: "Ihr seid großartig! Ich bin so dankbar." },
        { id: "l95-d8", speaker: "shefa", germanPhonetic: "**to**-mar **ha**-schi-ta **khub** **schun**-dor. **schob**-scho-mo-i **ha**-schi-khu-schi **tha**-ko!", bangla: "তোমার হাসিটা খুব সুন্দর। সবসময় হাসিখুশি থাকো!", german: "Dein Lächeln ist so schön. Bleib immer fröhlich!" },
        { id: "l95-d9", speaker: "learner", germanPhonetic: "**hä**! **tu**-mi **o**-nek **scho**-fol **ho**-be, **in**-scha-al-lah.", bangla: "হ্যাঁ! তুমি অনেক সফল হবে, ইনশাআল্লাহ।", german: "Ja! Du wirst sehr erfolgreich sein, so Gott will.", wrongReplies: ["l29-p1", "l12-p4"] },
        { id: "l95-d10", speaker: "tanvir", germanPhonetic: "**al**-ham-du-lil-lah! **tscho**-mot-kar **ek**-ta **din**!", bangla: "আলহামদুলিল্লাহ! চমৎকার একটা দিন!", german: "Gott sei Dank! Was für ein wunderbarer Tag!" },
      ],
    },
  },
];
