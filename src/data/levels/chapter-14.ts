import type { Level } from "../types.ts";

/**
 * Chapter 14: Alltag & Reaktionen II.
 *
 * The daily routine, the weather, the little words everyone says ("Alhamdulillah", "Inshallah", "Uf!") and
 * the things in a flat. Friends use "tumi".
 *
 * Phonetics: as in chapter 1.
 */
export const chapter14: Level[] = [
  {
    kind: "teach",
    number: 66,
    title: "Mein Tag",
    situation: "Beim Mittagessen erzählt jeder, wie sein Tag aussieht. Alvi steht erstaunlich spät auf.",
    words: [
      { id: "l66-w1", germanPhonetic: "**u**-thi", bangla: "উঠি", german: "ich stehe auf", tip: "Auch: „ich steige ein“. Hauptsache, es geht nach oben.", register: "neutral" },
      { id: "l66-w2", germanPhonetic: "**du**-pur", bangla: "দুপুর", german: "Mittag", tip: "Mittags ist es am heißesten. Danach ist Zeit für ein Nickerchen.", register: "neutral" },
      { id: "l66-w3", germanPhonetic: "**bi**-kal", bangla: "বিকাল", german: "Nachmittag", tip: "Die Zeit für Tee und Snacks, so zwischen drei und sechs.", register: "neutral" },
      { id: "l66-w4", germanPhonetic: "**gho**-ri", bangla: "ঘড়ি", german: "Uhr", tip: "Die Uhr an der Wand und am Handgelenk.", register: "neutral" },
      { id: "l66-w5", germanPhonetic: "**rodsch**", bangla: "রোজ", german: "täglich / jeden Tag", tip: "Kürzer als „pro-ti-din“, und genauso gut.", register: "neutral" },
      { id: "l66-w6", germanPhonetic: "**scha**-dha-ron-to", bangla: "সাধারণত", german: "normalerweise", tip: "Ein langes Wort für einen ganz normalen Tag.", register: "neutral" },
      { id: "l66-w7", germanPhonetic: "**brasch**", bangla: "ব্রাশ", german: "Zahnbürste / Zähne putzen", tip: "Vom englischen „brush“. „Brasch ko-ri“: Ich putze mir die Zähne.", register: "neutral" },
    ],
    phrases: [
      { id: "l66-p1", germanPhonetic: "**ah**-mi **rodsch** **schat**-ta-i **u**-thi", bangla: "আমি রোজ সাতটায় উঠি", german: "Ich stehe jeden Tag um sieben auf.", tip: "„Schat-ta-i“: um sieben. „-ta-i“ steht für die Uhrzeit.", register: "neutral", alsoCorrect: ["রোজ আমি সাতটায় উঠি", "আমি সাতটায় রোজ উঠি"] },
      { id: "l66-p2", germanPhonetic: "**du**-pu-re **ki** **kha**-be?", bangla: "দুপুরে কী খাবে?", german: "Was isst du zu Mittag?", tip: "Die Frage kommt garantiert schon beim Frühstück.", register: "tumi" },
      { id: "l66-p3", germanPhonetic: "**ah**-mar **gho**-ri **nosch**-to", bangla: "আমার ঘড়ি নষ্ট", german: "Meine Uhr ist kaputt.", tip: "Die perfekte Ausrede fürs Zuspätkommen.", register: "neutral" },
      { id: "l66-p4", germanPhonetic: "**bi**-ka-le **de**-kha **ho**-be", bangla: "বিকালে দেখা হবে", german: "Bis heute Nachmittag.", literal: "am Nachmittag Treffen wird sein", tip: "„De-kha ho-be“ heißt „wir sehen uns“.", register: "neutral" },
    ],
    sentences: [
      { id: "l66-s1", germanPhonetic: "**scha**-dha-ron-to **ah**-mi **du**-pu-re **ek**-tu **ghu**-ma-i", bangla: "সাধারণত আমি দুপুরে একটু ঘুমাই", german: "Normalerweise schlafe ich mittags ein bisschen.", tip: "Der Mittagsschlaf ist hier eine ernste Angelegenheit.", register: "neutral", alsoCorrect: ["আমি সাধারণত দুপুরে একটু ঘুমাই"] },
      { id: "l66-s2", germanPhonetic: "**scho**-ka-le **u**-the **ah**-ge **brasch** **ko**-ri", bangla: "সকালে উঠে আগে ব্রাশ করি", german: "Morgens nach dem Aufstehen putze ich zuerst die Zähne.", tip: "„U-the“ heißt „nach dem Aufstehen“.", register: "neutral" },
      { id: "l66-s3", germanPhonetic: "**rodsch** **bi**-ka-le **ah**-mi **hat**-te **dscha**-i", bangla: "রোজ বিকালে আমি হাঁটতে যাই", german: "Jeden Nachmittag gehe ich spazieren.", tip: "„Hat-te dscha-i“: Ich gehe zum Laufen.", register: "neutral", alsoCorrect: ["আমি রোজ বিকালে হাঁটতে যাই"] },
    ],
    dialogue: {
      scene: "Beim Mittagessen in der Mensa",
      lines: [
        { id: "l66-d1", speaker: "tanvir", germanPhonetic: "**tu**-mi **rodsch** **ko**-i-ta-i **o**-tho?", bangla: "তুমি রোজ কয়টায় ওঠো?", german: "Um wie viel Uhr stehst du jeden Tag auf?" },
        { id: "l66-d2", speaker: "learner", germanPhonetic: "**ah**-mi **rodsch** **schat**-ta-i **u**-thi", bangla: "আমি রোজ সাতটায় উঠি", german: "Ich stehe jeden Tag um sieben auf.", wrongReplies: ["l46-p1", "l33-p1"] },
        { id: "l66-d3", speaker: "alvi", germanPhonetic: "**ah**-mi **dosch**-ta-i! **ah**-mi **ek**-tu **o**-losch.", bangla: "আমি দশটায়! আমি একটু অলস।", german: "Ich um zehn! Ich bin ein bisschen faul." },
        { id: "l66-d4", speaker: "tanvir", germanPhonetic: "**du**-pu-re **ki** **kha**-be?", bangla: "দুপুরে কী খাবে?", german: "Was isst du zu Mittag?" },
        { id: "l66-d5", speaker: "learner", germanPhonetic: "**bhat** **ar** **matsch**!", bangla: "ভাত আর মাছ!", german: "Reis und Fisch!", wrongReplies: ["l29-p1", "l26-p2"] },
        { id: "l66-d6", speaker: "alvi", germanPhonetic: "**at**-tscha, **bi**-ka-le **de**-kha **ho**-be!", bangla: "আচ্ছা, বিকালে দেখা হবে!", german: "Okay, bis heute Nachmittag!" },
      ],
    },
  },
  {
    kind: "teach",
    number: 67,
    title: "Was macht das Wetter?",
    situation: "Auf dem Dach wird der Himmel plötzlich dunkel. In Bangladesch kommt das Wetter oft schneller als gedacht.",
    words: [
      { id: "l67-w1", germanPhonetic: "**ab**-ha-o-a", bangla: "আবহাওয়া", german: "Wetter", tip: "Ein Wort mit viel Luft drin, passend zum Thema.", register: "neutral" },
      { id: "l67-w2", germanPhonetic: "**ba**-tasch", bangla: "বাতাস", german: "Wind / Luft", tip: "Eine kühle Brise am Abend ist hier ein echtes Geschenk.", register: "neutral" },
      { id: "l67-w3", germanPhonetic: "**megh**", bangla: "মেঘ", german: "Wolke", tip: "Dunkle „megh“ im Juni heißen: gleich schüttet es.", register: "neutral" },
      { id: "l67-w4", germanPhonetic: "**tu**-fan", bangla: "তুফান", german: "Sturm", tip: "Verwandt mit „Taifun“. Die Stürme im Frühling kommen fast über Nacht.", register: "neutral" },
      { id: "l67-w5", germanPhonetic: "**schit**", bangla: "শীত", german: "Winter / Kälte", tip: "Ab 15 Grad trägt man hier Mütze und Schal.", register: "neutral" },
      { id: "l67-w6", germanPhonetic: "**ku**-a-scha", bangla: "কুয়াশা", german: "Nebel", tip: "Im Januar so dicht, dass Fähren und Flüge warten müssen.", register: "neutral" },
      { id: "l67-w7", germanPhonetic: "**bor**-scha", bangla: "বর্ষা", german: "Regenzeit", tip: "Von Juni bis September. Grün, nass und wunderschön.", register: "neutral" },
    ],
    phrases: [
      { id: "l67-p1", germanPhonetic: "**ahdsch**-ke **ab**-ha-o-a **ke**-mon?", bangla: "আজকে আবহাওয়া কেমন?", german: "Wie ist das Wetter heute?", tip: "Smalltalk funktioniert überall auf der Welt gleich.", register: "neutral" },
      { id: "l67-p2", germanPhonetic: "**ah**-ka-sche **o**-nek **megh**", bangla: "আকাশে অনেক মেঘ", german: "Viele Wolken am Himmel.", tip: "Zeit, den Regenschirm zu suchen.", register: "neutral" },
      { id: "l67-p3", germanPhonetic: "**khub** **schit** **lag**-tsche", bangla: "খুব শীত লাগছে", german: "Mir ist sehr kalt.", literal: "sehr Kälte fühlt sich an", tip: "Kälte „fühlt sich an“, genau wie Hunger und Müdigkeit.", register: "neutral" },
      { id: "l67-p4", germanPhonetic: "**tu**-fan **ahsch**-tsche!", bangla: "তুফান আসছে!", german: "Ein Sturm kommt!", tip: "Jetzt schnell die Wäsche vom Dach holen!", register: "neutral" },
    ],
    sentences: [
      { id: "l67-s1", germanPhonetic: "**bor**-scha-i **pro**-ti-din **brisch**-ti **ho**-i", bangla: "বর্ষায় প্রতিদিন বৃষ্টি হয়", german: "In der Regenzeit regnet es jeden Tag.", tip: "„Brisch-ti ho-i“: Regen passiert.", register: "neutral" },
      { id: "l67-s2", germanPhonetic: "**scho**-ka-le **o**-nek **ku**-a-scha **tschi**-lo", bangla: "সকালে অনেক কুয়াশা ছিলো", german: "Morgens war viel Nebel.", tip: "„Tschi-lo“ heißt „war“.", register: "neutral" },
      { id: "l67-s3", germanPhonetic: "**ahdsch**-ke **ba**-tasch **khub** **than**-da", bangla: "আজকে বাতাস খুব ঠান্ডা", german: "Heute ist der Wind sehr kalt.", tip: "„Than-da“ kennst du vom Wasser.", register: "neutral" },
    ],
    dialogue: {
      scene: "Auf dem Dach, dunkle Wolken ziehen auf",
      lines: [
        { id: "l67-d1", speaker: "shaira", germanPhonetic: "**de**-kho, **ah**-ka-sche **o**-nek **megh**!", bangla: "দেখো, আকাশে অনেক মেঘ!", german: "Schau, viele Wolken am Himmel!" },
        { id: "l67-d2", speaker: "learner", germanPhonetic: "**ahdsch**-ke **ab**-ha-o-a **ke**-mon?", bangla: "আজকে আবহাওয়া কেমন?", german: "Wie ist das Wetter heute?", wrongReplies: ["l13-p1", "l12-p4"] },
        { id: "l67-d3", speaker: "alvi", germanPhonetic: "**kha**-rap! **tu**-fan **ahsch**-tsche!", bangla: "খারাপ! তুফান আসছে!", german: "Schlecht! Ein Sturm kommt!" },
        { id: "l67-d4", speaker: "shaira", germanPhonetic: "**tscho**-lo, **ni**-tsche **dscha**-i!", bangla: "চলো, নিচে যাই!", german: "Komm, wir gehen runter!" },
        { id: "l67-d5", speaker: "learner", germanPhonetic: "**hä**, **khub** **schit** **lag**-tsche", bangla: "হ্যাঁ, খুব শীত লাগছে", german: "Ja, mir ist sehr kalt.", wrongReplies: ["l33-p1", "l23-p3"] },
      ],
    },
  },
  {
    kind: "teach",
    number: 68,
    title: "Kleine Worte, viel Gefühl",
    situation: "Am Teestand hörst du ständig die gleichen kurzen Ausrufe. Zeit, sie selbst zu benutzen!",
    words: [
      { id: "l68-w1", germanPhonetic: "**al**-ham-du-lil-lah", bangla: "আলহামদুলিল্লাহ", german: "Gott sei Dank", tip: "Die übliche Antwort auf „Wie geht’s?“, auch von Leuten, die kaum religiös sind.", register: "neutral" },
      { id: "l68-w2", germanPhonetic: "**in**-scha-al-lah", bangla: "ইনশাআল্লাহ", german: "so Gott will / hoffentlich", tip: "Gehört zu jedem Plan für die Zukunft. „Kommst du morgen?“ – „In-scha-al-lah!“", register: "neutral" },
      { id: "l68-w3", germanPhonetic: "**ma**-scha-al-lah", bangla: "মাশাআল্লাহ", german: "wie schön (Bewunderung)", tip: "Sagt man, wenn man etwas bewundert, besonders Kinder.", register: "neutral" },
      { id: "l68-w4", germanPhonetic: "**thak**", bangla: "থাক", german: "lass gut sein / lass mal", tip: "Ein freundliches „Schon gut, nicht nötig“.", register: "neutral" },
      { id: "l68-w5", germanPhonetic: "**isch**", bangla: "ইশ", german: "oh je / igitt", tip: "Für alles, was schade oder eklig ist.", register: "neutral" },
      { id: "l68-w6", germanPhonetic: "**dhur**", bangla: "ধুর", german: "ach Mist", tip: "Wenn etwas schiefgeht. Nicht vor Oma!", register: "neutral" },
      { id: "l68-w7", germanPhonetic: "**uf**", bangla: "উফ", german: "puh / uff", tip: "Für Hitze, Stau und lange Schlangen.", register: "neutral" },
    ],
    phrases: [
      { id: "l68-p1", germanPhonetic: "**al**-ham-du-lil-lah, **bha**-lo **ah**-tschi", bangla: "আলহামদুলিল্লাহ, ভালো আছি", german: "Gott sei Dank, mir geht es gut.", tip: "Die Standardantwort. Damit klingst du sofort wie von hier.", register: "neutral" },
      { id: "l68-p2", germanPhonetic: "**in**-scha-al-lah **kal**-ke **ahsch**-bo", bangla: "ইনশাআল্লাহ কালকে আসবো", german: "So Gott will, komme ich morgen.", tip: "Ehrlich gemeint. Meistens.", register: "neutral" },
      { id: "l68-p3", germanPhonetic: "**thak**, **lag**-be **na**", bangla: "থাক, লাগবে না", german: "Lass mal, ist nicht nötig.", tip: "Höflich ablehnen. Man fragt dich trotzdem noch zweimal.", register: "neutral" },
      { id: "l68-p4", germanPhonetic: "**uf**, **ki** **go**-rom!", bangla: "উফ, কী গরম!", german: "Puh, ist das heiß!", tip: "Von März bis Oktober jederzeit passend.", register: "neutral" },
    ],
    sentences: [
      { id: "l68-s1", germanPhonetic: "**ma**-scha-al-lah, **bat**-tscha-ta **khub** **schun**-dor", bangla: "মাশাআল্লাহ, বাচ্চাটা খুব সুন্দর", german: "Wie schön, das Kind ist so süß.", tip: "Ein Kind direkt zu loben gilt als Unglück. Mit „Ma-scha-al-lah“ ist es in Ordnung.", register: "neutral" },
      { id: "l68-s2", germanPhonetic: "**dhur**, **ah**-bar **fon** **ha**-ri-je **fe**-le-tschi", bangla: "ধুর, আবার ফোন হারিয়ে ফেলেছি", german: "Mist, ich habe schon wieder das Handy verloren.", tip: "Meistens liegt es unter dem Kissen.", register: "neutral" },
      { id: "l68-s3", germanPhonetic: "**isch**, **dscha**-ma-i **ka**-da **le**-ge-tsche", bangla: "ইশ, জামায় কাদা লেগেছে", german: "Igitt, da ist Matsch auf dem Hemd.", tip: "In der Regenzeit passiert das täglich.", register: "neutral" },
    ],
    dialogue: {
      scene: "Vor dem Teestand, es ist drückend heiß",
      lines: [
        { id: "l68-d1", speaker: "fahim", germanPhonetic: "**ke**-mon **ah**-tscho?", bangla: "কেমন আছো?", german: "Wie geht’s?" },
        { id: "l68-d2", speaker: "learner", germanPhonetic: "**al**-ham-du-lil-lah, **bha**-lo **ah**-tschi", bangla: "আলহামদুলিল্লাহ, ভালো আছি", german: "Gott sei Dank, mir geht es gut.", wrongReplies: ["l13-p1", "l32-p3"] },
        { id: "l68-d3", speaker: "fahim", germanPhonetic: "**uf**, **ki** **go**-rom! **tscha** **kha**-be?", bangla: "উফ, কী গরম! চা খাবে?", german: "Puh, ist das heiß! Trinkst du einen Tee?" },
        { id: "l68-d4", speaker: "learner", germanPhonetic: "**thak**, **ahdsch**-ke **na**", bangla: "থাক, আজকে না", german: "Lass mal, heute nicht.", wrongReplies: ["l26-p2", "l29-p1"] },
        { id: "l68-d5", speaker: "fahim", germanPhonetic: "**kal**-ke **ahsch**-be?", bangla: "কালকে আসবে?", german: "Kommst du morgen?" },
        { id: "l68-d6", speaker: "learner", germanPhonetic: "**in**-scha-al-lah!", bangla: "ইনশাআল্লাহ!", german: "So Gott will!" },
      ],
    },
  },
  {
    kind: "teach",
    number: 69,
    title: "Die erste Nacht als Gast",
    situation: "Du übernachtest zum ersten Mal bei Shefa. Sie zeigt dir das Zimmer, und dir fehlt noch so einiges.",
    words: [
      { id: "l69-w1", germanPhonetic: "**al**-ma-ri", bangla: "আলমারি", german: "Schrank", tip: "Kommt aus dem Portugiesischen „armário“. Darin wohnen Saris, Decken und Geheimnisse.", register: "neutral" },
      { id: "l69-w2", germanPhonetic: "**ba**-lisch", bangla: "বালিশ", german: "Kissen", tip: "Bei Gästen gibt es immer ein Kissen mehr.", register: "neutral" },
      { id: "l69-w3", germanPhonetic: "**kom**-bol", bangla: "কম্বল", german: "Decke", tip: "Die dicke Decke kommt nur im Dezember und Januar raus.", register: "neutral" },
      { id: "l69-w4", germanPhonetic: "**a**-i-na", bangla: "আয়না", german: "Spiegel", tip: "Vor jeder Hochzeit stehen hier zehn Leute gleichzeitig.", register: "neutral" },
      { id: "l69-w5", germanPhonetic: "**to**-a-le", bangla: "তোয়ালে", german: "Handtuch", tip: "Kommt aus dem Portugiesischen „toalha“.", register: "neutral" },
      { id: "l69-w6", germanPhonetic: "**scha**-ban", bangla: "সাবান", german: "Seife", tip: "Klingt fast wie „Savon“ auf Französisch.", register: "neutral" },
      { id: "l69-w7", germanPhonetic: "**te**-bil", bangla: "টেবিল", german: "Tisch", tip: "Vom englischen „table“.", register: "neutral" },
    ],
    phrases: [
      { id: "l69-p1", germanPhonetic: "**to**-a-le-ta **ko**-tha-i?", bangla: "তোয়ালেটা কোথায়?", german: "Wo ist das Handtuch?", tip: "Am besten fragen, bevor du nass bist.", register: "neutral", alsoCorrect: ["কোথায় তোয়ালেটা"] },
      { id: "l69-p2", germanPhonetic: "**ah**-rek-ta **ba**-lisch **lag**-be", bangla: "আরেকটা বালিশ লাগবে", german: "Ich brauche noch ein Kissen.", tip: "„Lag-be“ heißt „wird gebraucht“.", register: "neutral" },
      { id: "l69-p3", germanPhonetic: "**kom**-bol-ta **da**-o", bangla: "কম্বলটা দাও", german: "Gib mir die Decke.", tip: "Nachts um vier sehr wichtig.", register: "tumi" },
      { id: "l69-p4", germanPhonetic: "**scha**-ban **na**-i!", bangla: "সাবান নাই!", german: "Keine Seife da!", tip: "„Na-i“ heißt „gibt es nicht“.", register: "neutral" },
    ],
    sentences: [
      { id: "l69-s1", germanPhonetic: "**ka**-por-gu-lo **al**-ma-ri-te **ra**-kho", bangla: "কাপড়গুলো আলমারিতে রাখো", german: "Leg die Kleider in den Schrank.", tip: "„Ra-kho“ heißt „leg hin“ oder „bewahr auf“.", register: "tumi", alsoCorrect: ["আলমারিতে কাপড়গুলো রাখো"] },
      { id: "l69-s2", germanPhonetic: "**tscha**-bi **te**-bi-ler **u**-po-re **ah**-tsche", bangla: "চাবি টেবিলের উপরে আছে", german: "Der Schlüssel liegt auf dem Tisch.", tip: "„U-po-re“: oben drauf.", register: "neutral", alsoCorrect: ["টেবিলের উপরে চাবি আছে"] },
      { id: "l69-s3", germanPhonetic: "**schi**-ter **ra**-te **mo**-ta **kom**-bol **la**-ge", bangla: "শীতের রাতে মোটা কম্বল লাগে", german: "In Winternächten braucht man eine dicke Decke.", tip: "„Mo-ta“ heißt dick.", register: "neutral" },
    ],
    dialogue: {
      scene: "Im Gästezimmer bei Shefa, spät am Abend",
      lines: [
        { id: "l69-d1", speaker: "shefa", germanPhonetic: "**e**-i-ta **to**-mar **rum**. **schob** **thik** **ah**-tsche?", bangla: "এইটা তোমার রুম। সব ঠিক আছে?", german: "Das ist dein Zimmer. Alles in Ordnung?" },
        { id: "l69-d2", speaker: "learner", germanPhonetic: "**hä**! **kin**-tu **to**-a-le-ta **ko**-tha-i?", bangla: "হ্যাঁ! কিন্তু তোয়ালেটা কোথায়?", german: "Ja! Aber wo ist das Handtuch?", wrongReplies: ["l13-p1", "l31-p4"] },
        { id: "l69-d3", speaker: "shefa", germanPhonetic: "**al**-ma-ri-te. **scha**-ban-o **ah**-tsche.", bangla: "আলমারিতে। সাবানও আছে।", german: "Im Schrank. Seife ist auch da." },
        { id: "l69-d4", speaker: "learner", germanPhonetic: "**ah**-rek-ta **ba**-lisch **lag**-be, **plis**", bangla: "আরেকটা বালিশ লাগবে, প্লিজ", german: "Ich bräuchte noch ein Kissen, bitte.", wrongReplies: ["l33-p1", "l47-p1"] },
        { id: "l69-d5", speaker: "shefa", germanPhonetic: "**at**-tscha! **kom**-bol-o **di**-bo. **ra**-te **schit** **la**-ge.", bangla: "আচ্ছা! কম্বলও দিবো। রাতে শীত লাগে।", german: "Okay! Ich bringe dir auch eine Decke. Nachts wird es kalt." },
      ],
    },
  },
  {
    kind: "boss",
    number: 70,
    title: "Ein verregneter Sonntag",
    situation: "Draußen tobt ein Sturm, drinnen fällt der Strom aus. Ein perfekter Tag für Khichuri und Geschichten im Dunkeln.",
    dialogue: {
      scene: "In Shefas Wohnzimmer, der Regen prasselt",
      lines: [
        { id: "l70-d1", speaker: "shefa", germanPhonetic: "**uf**, **ah**-bar **brisch**-ti!", bangla: "উফ, আবার বৃষ্টি!", german: "Uff, schon wieder Regen!" },
        { id: "l70-d2", speaker: "alvi", germanPhonetic: "**ahdsch**-ke **ab**-ha-o-a **khub** **kha**-rap. **tu**-fan **ahsch**-tsche!", bangla: "আজকে আবহাওয়া খুব খারাপ। তুফান আসছে!", german: "Das Wetter ist heute sehr schlecht. Ein Sturm kommt!" },
        { id: "l70-d3", speaker: "learner", germanPhonetic: "**isch**! **ahdsch**-ke **ba**-i-re **dscha**-bo **na**.", bangla: "ইশ! আজকে বাইরে যাবো না।", german: "Oh je! Heute gehe ich nicht raus.", wrongReplies: ["l13-p1", "l12-p4"] },
        { id: "l70-d4", speaker: "shaira", germanPhonetic: "**tscho**-lo, **khi**-tschu-ri **ran**-na **ko**-ri!", bangla: "চলো, খিচুড়ি রান্না করি!", german: "Komm, wir kochen Khichuri!" },
        { id: "l70-d5", speaker: "learner", germanPhonetic: "**da**-run! **ah**-mi **ki** **scha**-hadsch-dscho **kor**-bo?", bangla: "দারুণ! আমি কি সাহায্য করবো?", german: "Super! Soll ich helfen?", wrongReplies: ["l26-p2", "l31-p4"] },
        { id: "l70-d6", speaker: "shefa", germanPhonetic: "**hä**, **pe**-adsch **ka**-to!", bangla: "হ্যাঁ, পেঁয়াজ কাটো!", german: "Ja, schneide die Zwiebeln!" },
        { id: "l70-d7", speaker: "alvi", germanPhonetic: "**dhur**, **ka**-rent **tscho**-le **ge**-tsche!", bangla: "ধুর, কারেন্ট চলে গেছে!", german: "Mist, der Strom ist weg!" },
        { id: "l70-d8", speaker: "shaira", germanPhonetic: "**thak**, **on**-dho-ka-re **gol**-po **ko**-ri.", bangla: "থাক, অন্ধকারে গল্প করি।", german: "Egal, dann erzählen wir uns im Dunkeln Geschichten." },
        { id: "l70-d9", speaker: "learner", germanPhonetic: "**khub** **schit** **lag**-tsche. **kom**-bol-ta **da**-o!", bangla: "খুব শীত লাগছে। কম্বলটা দাও!", german: "Mir ist so kalt. Gib mir die Decke!", wrongReplies: ["l33-p1", "l29-p1"] },
        { id: "l70-d10", speaker: "shefa", germanPhonetic: "**na**-o! **al**-ham-du-lil-lah, **khi**-tschu-ri **ho**-je **ge**-tsche!", bangla: "নাও! আলহামদুলিল্লাহ, খিচুড়ি হয়ে গেছে!", german: "Hier! Gott sei Dank, das Khichuri ist fertig!" },
        { id: "l70-d11", speaker: "alvi", germanPhonetic: "**ma**-scha-al-lah, **ki** **mo**-dscha!", bangla: "মাশাআল্লাহ, কী মজা!", german: "Wunderbar, wie lecker!" },
      ],
    },
  },
];
