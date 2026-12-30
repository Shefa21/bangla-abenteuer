import type { Level } from "../types.ts";

/**
 * Chapter 13: Essen & Cha II.
 *
 * Breakfast, cooking with Shefa's mother, fruit from the market, the sweets of Bangladesh and an iftar table.
 * Elders and sellers are addressed with "apni", friends with "tumi".
 *
 * Phonetics: as in chapter 1.
 */
export const chapter13: Level[] = [
  {
    kind: "teach",
    number: 61,
    title: "Frühstück!",
    situation: "Morgens bei Shefa: Auf dem Tisch dampfen Paratha und Khichuri. Die Tante fragt, ob du schon gegessen hast.",
    words: [
      { id: "l61-w1", germanPhonetic: "**nahs**-ta", bangla: "নাস্তা", german: "Frühstück / Snack", tip: "Morgens das Frühstück, nachmittags der Snack zum Tee.", register: "neutral" },
      { id: "l61-w2", germanPhonetic: "**ru**-ti", bangla: "রুটি", german: "Fladenbrot", tip: "Dünn, rund, aus der Pfanne. Wird mit der Hand gegessen.", register: "neutral" },
      { id: "l61-w3", germanPhonetic: "**po**-ro-ta", bangla: "পরোটা", german: "Paratha (Fladenbrot mit Fett)", tip: "Die knusprige, fettige Schwester der Ruti. Gefährlich lecker.", register: "neutral" },
      { id: "l61-w4", germanPhonetic: "**khi**-tschu-ri", bangla: "খিচুড়ি", german: "Khichuri (Reis mit Linsen)", tip: "Das Lieblingsessen an Regentagen.", register: "neutral" },
      { id: "l61-w5", germanPhonetic: "**ma**-khon", bangla: "মাখন", german: "Butter", tip: "Klingt fast wie „ma-khon“, machen. Mit Butter macht man alles besser.", register: "neutral" },
      { id: "l61-w6", germanPhonetic: "**mo**-dhu", bangla: "মধু", german: "Honig", tip: "Der beste kommt aus den Sundarbans, sagt man.", register: "neutral" },
      { id: "l61-w7", germanPhonetic: "**ko**-fi", bangla: "কফি", german: "Kaffee", tip: "Wird immer beliebter. Aber Tee bleibt die Nummer eins.", register: "neutral" },
    ],
    phrases: [
      { id: "l61-p1", germanPhonetic: "**nahs**-ta **ko**-re-tscho?", bangla: "নাস্তা করেছো?", german: "Hast du schon gefrühstückt?", tip: "Eine Begrüßung, keine Frage. Die richtige Antwort ist „noch nicht“.", register: "tumi" },
      { id: "l61-p2", germanPhonetic: "**ah**-rek-ta **po**-ro-ta **da**-o", bangla: "আরেকটা পরোটা দাও", german: "Gib mir noch ein Paratha.", tip: "„Ah-rek-ta“ heißt „noch eins“. Sehr nützlich am Frühstückstisch.", register: "tumi" },
      { id: "l61-p3", germanPhonetic: "**tscha** **na** **ko**-fi?", bangla: "চা না কফি?", german: "Tee oder Kaffee?", tip: "Hier heißt „na“ einmal nicht „nein“, sondern „oder“.", register: "neutral" },
      { id: "l61-p4", germanPhonetic: "**ru**-tir **scha**-the **mo**-dhu", bangla: "রুটির সাথে মধু", german: "Brot mit Honig", tip: "„Scha-the“ heißt „mit“.", register: "neutral" },
    ],
    sentences: [
      { id: "l61-s1", germanPhonetic: "**ah**-mi **scho**-ka-le **khi**-tschu-ri **khe**-te **bha**-lo-ba-schi", bangla: "আমি সকালে খিচুড়ি খেতে ভালোবাসি", german: "Ich esse morgens gern Khichuri.", tip: "„Bha-lo-ba-schi“ heißt „ich liebe“. Beim Essen darf man das sagen.", register: "neutral", alsoCorrect: ["সকালে আমি খিচুড়ি খেতে ভালোবাসি"] },
      { id: "l61-s2", germanPhonetic: "**brisch**-tir **di**-ne **khi**-tschu-ri **schob**-tsche-je **mo**-dscha", bangla: "বৃষ্টির দিনে খিচুড়ি সবচেয়ে মজা", german: "An Regentagen schmeckt Khichuri am besten.", tip: "Sobald es regnet, kocht ganz Bangladesch Khichuri.", register: "neutral" },
      { id: "l61-s3", germanPhonetic: "**po**-ro-ta-i **ek**-tu **ma**-khon **da**-o", bangla: "পরোটায় একটু মাখন দাও", german: "Mach etwas Butter aufs Paratha.", tip: "Als ob da nicht schon genug Fett dran wäre.", register: "tumi" },
    ],
    dialogue: {
      scene: "Morgens bei Shefa, auf dem Tisch dampft es",
      lines: [
        { id: "l61-d1", speaker: "tante", germanPhonetic: "**nahs**-ta **ko**-re-tscho?", bangla: "নাস্তা করেছো?", german: "Hast du schon gefrühstückt?" },
        { id: "l61-d2", speaker: "learner", germanPhonetic: "**na**, **e**-kho-no **na**", bangla: "না, এখনো না", german: "Nein, noch nicht.", wrongReplies: ["l46-p1", "l26-p2"] },
        { id: "l61-d3", speaker: "tante", germanPhonetic: "**bo**-scho! **po**-ro-ta, **khi**-tschu-ri, **dim** **ah**-tsche.", bangla: "বসো! পরোটা, খিচুড়ি, ডিম আছে।", german: "Setz dich! Es gibt Paratha, Khichuri und Eier." },
        { id: "l61-d4", speaker: "shefa", germanPhonetic: "**tscha** **na** **ko**-fi?", bangla: "চা না কফি?", german: "Tee oder Kaffee?" },
        { id: "l61-d5", speaker: "learner", germanPhonetic: "**tscha**, **plis**! **ar** **ah**-rek-ta **po**-ro-ta **da**-o.", bangla: "চা, প্লিজ! আর আরেকটা পরোটা দাও।", german: "Tee, bitte! Und gib mir noch ein Paratha.", wrongReplies: ["l27-p2", "l23-p3"] },
        { id: "l61-d6", speaker: "tante", germanPhonetic: "**kha**-o, **kha**-o!", bangla: "খাও, খাও!", german: "Iss, iss!" },
      ],
    },
  },
  {
    kind: "teach",
    number: 62,
    title: "Kochen mit Ammu",
    situation: "Shefas Mutter kocht Curry und lässt dich mithelfen. In der Küche zischt das Öl.",
    words: [
      { id: "l62-w1", germanPhonetic: "**ro**-schun", bangla: "রসুন", german: "Knoblauch", tip: "Ohne Knoblauch kein Curry.", register: "neutral" },
      { id: "l62-w2", germanPhonetic: "**ah**-da", bangla: "আদা", german: "Ingwer", tip: "Knoblauch und Ingwer werden zusammen zu einer Paste zerrieben.", register: "neutral" },
      { id: "l62-w3", germanPhonetic: "**tel**", bangla: "তেল", german: "Öl", tip: "Senföl gibt bengalischem Essen den typischen scharfen Duft.", register: "neutral" },
      { id: "l62-w4", germanPhonetic: "**mosch**-la", bangla: "মশলা", german: "Gewürz", tip: "Kurkuma, Kreuzkümmel, Chili, Koriander: die Grundausstattung.", register: "neutral" },
      { id: "l62-w5", germanPhonetic: "**tschu**-la", bangla: "চুলা", german: "Herd", tip: "Oft ein Gasherd mit zwei Flammen. Mehr braucht man nicht.", register: "neutral" },
      { id: "l62-w6", germanPhonetic: "**ha**-ri", bangla: "হাঁড়ি", german: "Topf", tip: "In einer großen „ha-ri“ kocht man Biryani für die ganze Familie.", register: "neutral" },
      { id: "l62-w7", germanPhonetic: "**ka**-to", bangla: "কাটো", german: "schneide!", tip: "Zu Freunden. Wenn Ammu es sagt, solltest du sofort anfangen.", register: "tumi" },
    ],
    phrases: [
      { id: "l62-p1", germanPhonetic: "**pe**-adsch **ka**-to", bangla: "পেঁয়াজ কাটো", german: "Schneide die Zwiebeln.", tip: "Die Tränen gehören dazu.", register: "tumi" },
      { id: "l62-p2", germanPhonetic: "**tschu**-la **bon**-dho **ko**-ro", bangla: "চুলা বন্ধ করো", german: "Mach den Herd aus.", tip: "„Bon-dho ko-ro“ macht alles aus: Herd, Tür, Fernseher.", register: "tumi" },
      { id: "l62-p3", germanPhonetic: "**tel** **go**-rom **ho**-je-tsche", bangla: "তেল গরম হয়েছে", german: "Das Öl ist heiß.", tip: "Jetzt kommen die Gewürze rein. Vorsicht, es spritzt!", register: "neutral" },
      { id: "l62-p4", germanPhonetic: "**mosch**-la **kom** **da**-o", bangla: "মশলা কম দাও", german: "Nimm wenig Gewürz.", tip: "Sag es freundlich. Sonst wird es extra scharf.", register: "tumi" },
    ],
    sentences: [
      { id: "l62-s1", germanPhonetic: "**ah**-ge **ro**-schun **ar** **ah**-da **da**-o", bangla: "আগে রসুন আর আদা দাও", german: "Erst Knoblauch und Ingwer rein.", tip: "Die Reihenfolge ist heilig.", register: "tumi" },
      { id: "l62-s2", germanPhonetic: "**ha**-ri-te **pa**-ni **da**-o", bangla: "হাঁড়িতে পানি দাও", german: "Gib Wasser in den Topf.", tip: "„-te“ am Ende heißt „in“.", register: "tumi" },
      { id: "l62-s3", germanPhonetic: "**am**-mur **ran**-na **schob**-tsche-je **bha**-lo", bangla: "আম্মুর রান্না সবচেয়ে ভালো", german: "Mamas Essen ist das beste.", tip: "„Am-mu“ ist das liebevolle Wort für Mama. Und dieser Satz stimmt immer.", register: "neutral" },
    ],
    dialogue: {
      scene: "In Shefas Küche, es zischt und duftet",
      lines: [
        { id: "l62-d1", speaker: "tante", germanPhonetic: "**pe**-adsch **ka**-to, **ah**-mi **mosch**-la **dit**-tschi.", bangla: "পেঁয়াজ কাটো, আমি মশলা দিচ্ছি।", german: "Schneide die Zwiebeln, ich mache die Gewürze." },
        { id: "l62-d2", speaker: "learner", germanPhonetic: "**at**-tscha! **ko**-i-ta **pe**-adsch?", bangla: "আচ্ছা! কয়টা পেঁয়াজ?", german: "Okay! Wie viele Zwiebeln?", wrongReplies: ["l31-p4", "l49-p1"] },
        { id: "l62-d3", speaker: "tante", germanPhonetic: "**tin**-ta. **tel** **go**-rom **ho**-je-tsche!", bangla: "তিনটা। তেল গরম হয়েছে!", german: "Drei. Das Öl ist heiß!" },
        { id: "l62-d4", speaker: "shefa", germanPhonetic: "**ah**-ge **ro**-schun **ar** **ah**-da **da**-o!", bangla: "আগে রসুন আর আদা দাও!", german: "Erst Knoblauch und Ingwer rein!" },
        { id: "l62-d5", speaker: "learner", germanPhonetic: "**mosch**-la **ek**-tu **kom**, **plis**!", bangla: "মশলা একটু কম, প্লিজ!", german: "Bitte etwas weniger Gewürz!", wrongReplies: ["l29-p1", "l13-p1"] },
        { id: "l62-d6", speaker: "tante", germanPhonetic: "**thik** **ah**-tsche! **ah**-mar **ran**-na **ek**-dom **ma**-pa!", bangla: "ঠিক আছে! আমার রান্না একদম মাপা!", german: "In Ordnung! Bei mir ist alles genau abgemessen!" },
      ],
    },
  },
  {
    kind: "teach",
    number: 63,
    title: "Obst vom Markt",
    situation: "Im Juni türmen sich auf dem Markt Litschis, Mangos und riesige Jackfrüchte. Der Händler preist alles laut an.",
    words: [
      { id: "l63-w1", germanPhonetic: "**ah**-na-rosch", bangla: "আনারস", german: "Ananas", tip: "Aus Sylhet. Wird mit Salz und Chili gegessen, probier mal!", register: "neutral" },
      { id: "l63-w2", germanPhonetic: "**ka**-thal", bangla: "কাঁঠাল", german: "Jackfrucht", tip: "Die Nationalfrucht. Eine einzige kann 30 Kilo wiegen.", register: "neutral" },
      { id: "l63-w3", germanPhonetic: "**pe**-pe", bangla: "পেঁপে", german: "Papaya", tip: "Reif als Obst, grün als Gemüse im Curry.", register: "neutral" },
      { id: "l63-w4", germanPhonetic: "**li**-tschu", bangla: "লিচু", german: "Litschi", tip: "Im Juni gibt es sie bündelweise. Die aus Rajshahi sind berühmt.", register: "neutral" },
      { id: "l63-w5", germanPhonetic: "**tor**-mudsch", bangla: "তরমুজ", german: "Wassermelone", tip: "Im heißen April das beste Mittel gegen Durst.", register: "neutral" },
      { id: "l63-w6", germanPhonetic: "**ang**-gur", bangla: "আঙ্গুর", german: "Trauben", tip: "Werden meist eingeführt und sind deshalb teurer.", register: "neutral" },
      { id: "l63-w7", germanPhonetic: "**ah**-pel", bangla: "আপেল", german: "Apfel", tip: "Fast wie auf Deutsch. Ein typisches Mitbringsel für Kranke.", register: "neutral" },
    ],
    phrases: [
      { id: "l63-p1", germanPhonetic: "**ek** **ke**-dschi **li**-tschu **den**", bangla: "এক কেজি লিচু দেন", german: "Ein Kilo Litschis, bitte.", tip: "„Den“ ist das höfliche „geben Sie“.", register: "apni" },
      { id: "l63-p2", germanPhonetic: "**tor**-mudsch-ta **misch**-ti **to**?", bangla: "তরমুজটা মিষ্টি তো?", german: "Die Wassermelone ist doch süß, oder?", tip: "„To“ am Ende heißt „doch, oder?“. Klopf dabei auf die Melone, wie ein Profi.", register: "neutral" },
      { id: "l63-p3", germanPhonetic: "**ang**-gur **ko**-to **ko**-re?", bangla: "আঙ্গুর কত করে?", german: "Was kosten die Trauben?", literal: "Trauben wie viel je", tip: "„Ko-to ko-re“ fragt nach dem Preis pro Kilo oder Stück.", register: "neutral" },
      { id: "l63-p4", germanPhonetic: "**pe**-pe **pa**-ka?", bangla: "পেঁপে পাকা?", german: "Ist die Papaya reif?", tip: "„Pa-ka“ heißt reif. Bei Haaren heißt es übrigens grau.", register: "neutral" },
    ],
    sentences: [
      { id: "l63-s1", germanPhonetic: "**ka**-thal **bang**-la-de-scher **dscha**-ti-o **fol**", bangla: "কাঁঠাল বাংলাদেশের জাতীয় ফল", german: "Die Jackfrucht ist die Nationalfrucht von Bangladesch.", tip: "„Fol“ heißt Frucht.", register: "neutral" },
      { id: "l63-s2", germanPhonetic: "**go**-ro-me **li**-tschu **ar** **ahm** **schob**-tsche-je **mo**-dscha", bangla: "গরমে লিচু আর আম সবচেয়ে মজা", german: "Im Sommer sind Litschis und Mangos am leckersten.", tip: "Der Sommer ist heiß, aber das Obst entschädigt für alles.", register: "neutral" },
      { id: "l63-s3", germanPhonetic: "**ah**-pel **e**-kha-ne **ek**-tu **da**-mi", bangla: "আপেল এখানে একটু দামি", german: "Äpfel sind hier etwas teuer.", tip: "„Da-mi“ kommt von „dam“, Preis. Also: preisig.", register: "neutral" },
    ],
    dialogue: {
      scene: "Am Obststand, Berge von Litschis",
      lines: [
        { id: "l63-d1", speaker: "haendler", germanPhonetic: "**ah**-schen! **ahdsch**-ke **li**-tschu **khub** **misch**-ti!", bangla: "আসেন! আজকে লিচু খুব মিষ্টি!", german: "Kommen Sie! Heute sind die Litschis sehr süß!" },
        { id: "l63-d2", speaker: "learner", germanPhonetic: "**ek** **ke**-dschi **li**-tschu **den**", bangla: "এক কেজি লিচু দেন", german: "Ein Kilo Litschis, bitte.", wrongReplies: ["l27-p2", "l46-p1"] },
        { id: "l63-d3", speaker: "haendler", germanPhonetic: "**ar** **ki**-tschu? **ka**-thal, **pe**-pe, **ah**-na-rosch …", bangla: "আর কিছু? কাঁঠাল, পেঁপে, আনারস …", german: "Sonst noch was? Jackfrucht, Papaya, Ananas …" },
        { id: "l63-d4", speaker: "learner", germanPhonetic: "**ang**-gur **ko**-to **ko**-re?", bangla: "আঙ্গুর কত করে?", german: "Was kosten die Trauben?", wrongReplies: ["l32-p3", "l12-p4"] },
        { id: "l63-d5", speaker: "haendler", germanPhonetic: "**tin**-scho **ta**-ka **ke**-dschi.", bangla: "তিনশো টাকা কেজি।", german: "Dreihundert Taka das Kilo." },
        { id: "l63-d6", speaker: "learner", germanPhonetic: "**ba**-pre! **thik** **ah**-tsche, **ah**-dha **ke**-dschi **den**.", bangla: "বাপরে! ঠিক আছে, আধা কেজি দেন।", german: "Oha! Na gut, ein halbes Kilo, bitte." },
      ],
    },
  },
  {
    kind: "teach",
    number: 64,
    title: "Süßes zum Schluss",
    situation: "Shefa nimmt dich mit in ihren Lieblingsladen für Süßigkeiten. Hinter dem Glas glänzen Roshogollas.",
    words: [
      { id: "l64-w1", germanPhonetic: "**rosch**-gol-la", bangla: "রসগোল্লা", german: "Roshogolla (Käsebällchen in Sirup)", tip: "Weich, schwammig, triefend süß. Man isst sie in einem Bissen.", register: "neutral" },
      { id: "l64-w2", germanPhonetic: "**schon**-desch", bangla: "সন্দেশ", german: "Shondesh (Frischkäse-Konfekt)", tip: "„Schon-desch“ heißt auch „Nachricht“. Gute Nachrichten bringt man mit Süßem.", register: "neutral" },
      { id: "l64-w3", germanPhonetic: "**dschi**-la-pi", bangla: "জিলাপি", german: "Jilapi (frittierte Sirup-Spirale)", tip: "Orange, klebrig und am besten direkt aus dem Öl.", register: "neutral" },
      { id: "l64-w4", germanPhonetic: "**pi**-tha", bangla: "পিঠা", german: "Pitha (Reiskuchen)", tip: "Im Winter gibt es Dutzende Sorten, manche gefüllt, manche frittiert.", register: "neutral" },
      { id: "l64-w5", germanPhonetic: "**pa**-esch", bangla: "পায়েস", german: "Milchreis", tip: "Mit Kardamom und Rosinen. Zu jedem Geburtstag.", register: "neutral" },
      { id: "l64-w6", germanPhonetic: "**gur**", bangla: "গুড়", german: "Palmzucker", tip: "Brauner, karamelliger Zucker aus Dattelpalmen-Saft.", register: "neutral" },
      { id: "l64-w7", germanPhonetic: "**tschom**-tschom", bangla: "চমচম", german: "Chomchom (längliche Süßigkeit)", tip: "Die aus Tangail sind berühmt im ganzen Land.", register: "neutral" },
    ],
    phrases: [
      { id: "l64-p1", germanPhonetic: "**ah**-mar **misch**-ti **khub** **po**-tschon-do", bangla: "আমার মিষ্টি খুব পছন্দ", german: "Ich mag Süßes sehr.", literal: "mein Süßes sehr Wahl", tip: "„Po-tschon-do“ heißt „Lieblings-“ oder „gefällt mir“.", register: "neutral" },
      { id: "l64-p2", germanPhonetic: "**ar** **ek**-ta **kha**-i?", bangla: "আর একটা খাই?", german: "Darf ich noch einen?", tip: "Die Antwort ist immer „ja“.", register: "neutral" },
      { id: "l64-p3", germanPhonetic: "**pa**-esch **ke** **ran**-na **ko**-re-tsche?", bangla: "পায়েস কে রান্না করেছে?", german: "Wer hat den Milchreis gekocht?", tip: "Eine versteckte Komplimentfrage. Die Köchin weiß das.", register: "neutral" },
      { id: "l64-p4", germanPhonetic: "**tschi**-ni **na**, **gur** **di**-je", bangla: "চিনি না, গুড় দিয়ে", german: "Nicht mit Zucker, mit Palmzucker.", tip: "Mit Palmzucker schmeckt fast alles nach Winter.", register: "neutral" },
    ],
    sentences: [
      { id: "l64-s1", germanPhonetic: "**i**-de **am**-ra **pa**-esch **ran**-na **ko**-ri", bangla: "ঈদে আমরা পায়েস রান্না করি", german: "An Eid kochen wir Milchreis.", tip: "An Eid geht man von Haus zu Haus und bekommt überall Süßes.", register: "neutral", alsoCorrect: ["আমরা ঈদে পায়েস রান্না করি"] },
      { id: "l64-s2", germanPhonetic: "**rosch**-gol-la **khub** **no**-rom **ar** **misch**-ti", bangla: "রসগোল্লা খুব নরম আর মিষ্টি", german: "Roshogolla ist sehr weich und süß.", tip: "„No-rom“ heißt weich.", register: "neutral" },
      { id: "l64-s3", germanPhonetic: "**dschi**-la-pi **go**-rom **go**-rom **khe**-te **ho**-i", bangla: "জিলাপি গরম গরম খেতে হয়", german: "Jilapi muss man ganz heiß essen.", tip: "Doppelt gesagt heißt „go-rom go-rom“: frisch und heiß.", register: "neutral" },
    ],
    dialogue: {
      scene: "Im Süßwarenladen, hinter Glas glänzen Roshogollas",
      lines: [
        { id: "l64-d1", speaker: "shefa", germanPhonetic: "**kon**-ta **kha**-be? **rosch**-gol-la **na** **tschom**-tschom?", bangla: "কোনটা খাবে? রসগোল্লা না চমচম?", german: "Was möchtest du? Roshogolla oder Chomchom?" },
        { id: "l64-d2", speaker: "learner", germanPhonetic: "**du**-i-ta-i! **ah**-mar **misch**-ti **khub** **po**-tschon-do.", bangla: "দুইটাই! আমার মিষ্টি খুব পছন্দ।", german: "Beides! Ich mag Süßes sehr.", wrongReplies: ["l26-p2", "l31-p4"] },
        { id: "l64-d3", speaker: "shefa", germanPhonetic: "**ar** **dschi**-la-pi **go**-rom **go**-rom **khe**-te **ho**-i!", bangla: "আর জিলাপি গরম গরম খেতে হয়!", german: "Und Jilapi muss man ganz heiß essen!" },
        { id: "l64-d4", speaker: "learner", germanPhonetic: "**ar** **ek**-ta **kha**-i?", bangla: "আর একটা খাই?", german: "Darf ich noch einen?", wrongReplies: ["l49-p1", "l23-p3"] },
        { id: "l64-d5", speaker: "shefa", germanPhonetic: "**ha** **ha**! **kha**-o, **kha**-o!", bangla: "হা হা! খাও, খাও!", german: "Haha! Iss nur, iss!" },
      ],
    },
  },
  {
    kind: "boss",
    number: 65,
    title: "Der Iftar-Tisch",
    situation: "Im Ramadan wartet die ganze Familie auf den Sonnenuntergang. Auf dem Tisch steht alles, was du in diesem Kapitel gelernt hast.",
    dialogue: {
      scene: "Bei Shefa, kurz vor Sonnenuntergang",
      lines: [
        { id: "l65-d1", speaker: "tante", germanPhonetic: "**scho**-ba-i **bo**-scho! **ar** **ek**-tu!", bangla: "সবাই বসো! আর একটু!", german: "Alle hinsetzen! Gleich ist es so weit!" },
        { id: "l65-d2", speaker: "learner", germanPhonetic: "**ah**-mi **ki** **scha**-hadsch-dscho **kor**-bo?", bangla: "আমি কি সাহায্য করবো?", german: "Soll ich helfen?", wrongReplies: ["l46-p1", "l32-p3"] },
        { id: "l65-d3", speaker: "tante", germanPhonetic: "**hä**, **plet**-gu-lo **da**-o.", bangla: "হ্যাঁ, প্লেটগুলো দাও।", german: "Ja, gib mir die Teller." },
        { id: "l65-d4", speaker: "shefa", germanPhonetic: "**dschi**-la-pi, **pi**-tha **ar** **khi**-tschu-ri **ah**-tsche!", bangla: "জিলাপি, পিঠা আর খিচুড়ি আছে!", german: "Es gibt Jilapi, Pitha und Khichuri!" },
        { id: "l65-d5", speaker: "fahim", germanPhonetic: "**ah**-mar **khub** **khi**-da **lag**-tsche!", bangla: "আমার খুব খিদা লাগছে!", german: "Ich habe riesigen Hunger!" },
        { id: "l65-d6", speaker: "learner", germanPhonetic: "**ah**-mar-o! **ah**-ge **pa**-ni **kha**-bo.", bangla: "আমারও! আগে পানি খাবো।", german: "Ich auch! Erst trinke ich Wasser.", wrongReplies: ["l29-p1", "l21-p4"] },
        { id: "l65-d7", speaker: "tante", germanPhonetic: "**e**-khon **kha**-bo! **ah**-rek-ta **po**-ro-ta **na**-o.", bangla: "এখন খাবো! আরেকটা পরোটা নাও।", german: "Jetzt wird gegessen! Nimm noch ein Paratha." },
        { id: "l65-d8", speaker: "learner", germanPhonetic: "**khub** **mo**-dscha! **ke** **ran**-na **ko**-re-tsche?", bangla: "খুব মজা! কে রান্না করেছে?", german: "Sehr lecker! Wer hat das gekocht?", wrongReplies: ["l13-p1", "l26-p2"] },
        { id: "l65-d9", speaker: "shefa", germanPhonetic: "**am**-mur **ran**-na! **schob**-tsche-je **bha**-lo!", bangla: "আম্মুর রান্না! সবচেয়ে ভালো!", german: "Mama hat gekocht! Das Beste überhaupt!" },
        { id: "l65-d10", speaker: "fahim", germanPhonetic: "**pa**-esch **ko**-tha-i?", bangla: "পায়েস কোথায়?", german: "Wo ist der Milchreis?" },
        { id: "l65-d11", speaker: "tante", germanPhonetic: "**ran**-na-gho-re **ah**-tsche!", bangla: "রান্নাঘরে আছে!", german: "In der Küche!" },
      ],
    },
  },
];
