import type { Level } from "../types.ts";

/**
 * Chapter 22: Meine Familie.
 *
 * Relatives up close: what they look like, who does what, preparing a gathering, and catching up at the reunion.
 * Friends are addressed with "tumi", strangers and elders with "apni".
 *
 * Phonetics: as in chapter 1.
 */
export const chapter22: Level[] = [
  {
    kind: "teach",
    number: 106,
    title: "Wie sehen sie aus?",
    situation: "Meem hat ein altes Familienfoto dabei. Wer ist wer? Du fragst nach Haaren, Bart und Größe.",
    words: [
      { id: "l106-w1", germanPhonetic: "**lom**-ba", bangla: "লম্বা", german: "groß (Körpergröße) / lang", tip: "Für Menschen, Haare und Wege. „Bo-ro“ wäre groß im Sinn von dick oder wichtig.", register: "neutral" },
      { id: "l106-w2", germanPhonetic: "**kha**-to", bangla: "খাটো", german: "klein (Körpergröße)", tip: "Über andere sagt man es eher nicht laut.", register: "neutral" },
      { id: "l106-w3", germanPhonetic: "**tschi**-kon", bangla: "চিকন", german: "schlank / dünn", tip: "Tanten sagen es besorgt und legen dir Reis nach.", register: "neutral" },
      { id: "l106-w4", germanPhonetic: "**da**-ri", bangla: "দাড়ি", german: "Bart", tip: "Heißt auch der senkrechte Punkt am Satzende in der Bangla-Schrift.", register: "neutral" },
      { id: "l106-w5", germanPhonetic: "**gof**", bangla: "গোঁফ", german: "Schnurrbart", tip: "Bei Onkeln weit verbreitet.", register: "neutral" },
      { id: "l106-w6", germanPhonetic: "**tak**", bangla: "টাক", german: "Glatze", tip: "„Tak ma-tha“: Glatzkopf. Nur unter guten Freunden.", register: "neutral" },
      { id: "l106-w7", germanPhonetic: "**kok**-ra", bangla: "কোঁকড়া", german: "lockig", tip: "Für Haare. Glatt heißt „scho-dscha“, gerade.", register: "neutral" },
    ],
    phrases: [
      { id: "l106-p1", germanPhonetic: "**o** **dekh**-te **ke**-mon?", bangla: "ও দেখতে কেমন?", german: "Wie sieht er oder sie aus?", tip: "„O“ heißt er und sie. Bangla macht da keinen Unterschied.", register: "neutral" },
      { id: "l106-p2", germanPhonetic: "**ah**-mar **bha**-i **khub** **lom**-ba", bangla: "আমার ভাই খুব লম্বা", german: "Mein Bruder ist sehr groß.", tip: "Ohne „ist“, wie immer.", register: "neutral" },
      { id: "l106-p3", germanPhonetic: "**or** **tschul** **kok**-ra", bangla: "ওর চুল কোঁকড়া", german: "Er hat lockige Haare.", tip: "„Or“: sein oder ihr.", register: "neutral" },
      { id: "l106-p4", germanPhonetic: "**ba**-bar **gof** **ah**-tsche", bangla: "বাবার গোঁফ আছে", german: "Papa hat einen Schnurrbart.", tip: "„-r ah-tsche“: jemand hat etwas.", register: "neutral" },
    ],
    sentences: [
      { id: "l106-s1", germanPhonetic: "**ah**-mar **tscha**-tschar **da**-ri **ah**-tsche, **kin**-tu **tschul** **na**-i", bangla: "আমার চাচার দাড়ি আছে, কিন্তু চুল নাই", german: "Mein Onkel hat einen Bart, aber keine Haare.", tip: "„Ah-tsche“ und „na-i“: da und nicht da.", register: "neutral" },
      { id: "l106-s2", germanPhonetic: "**ma** **kha**-to, **kin**-tu **ba**-ba **o**-nek **lom**-ba", bangla: "মা খাটো, কিন্তু বাবা অনেক লম্বা", german: "Mama ist klein, aber Papa ist sehr groß.", tip: "„O-nek“ heißt „viel“ und auch „sehr“.", register: "neutral" },
      { id: "l106-s3", germanPhonetic: "**tschosch**-ma **po**-ra **tschi**-kon **tsche**-le-ta **ah**-mar **ka**-dschin", bangla: "চশমা পরা চিকন ছেলেটা আমার কাজিন", german: "Der schlanke Junge mit der Brille ist mein Cousin.", tip: "„Tschosch-ma po-ra“: Brille tragend.", register: "neutral" },
    ],
    dialogue: {
      scene: "Auf dem Balkon, ein altes Familienfoto in der Hand",
      lines: [
        { id: "l106-d1", speaker: "meem", germanPhonetic: "**e**-i **tscho**-bi-te **ah**-mar **bha**-i **ke**, **bo**-lo!", bangla: "এই ছবিতে আমার ভাই কে, বলো!", german: "Rate, wer auf dem Foto mein Bruder ist!" },
        { id: "l106-d2", speaker: "learner", germanPhonetic: "**o** **dekh**-te **ke**-mon?", bangla: "ও দেখতে কেমন?", german: "Wie sieht er aus?", wrongReplies: ["l33-p1", "l46-p1"] },
        { id: "l106-d3", speaker: "meem", germanPhonetic: "**khub** **lom**-ba, **ar** **tschul** **kok**-ra.", bangla: "খুব লম্বা, আর চুল কোঁকড়া।", german: "Sehr groß, und er hat lockige Haare." },
        { id: "l106-d4", speaker: "learner", germanPhonetic: "**ar** **gof** **ah**-tsche? **e**-i **lom**-ba **tsche**-le-ta!", bangla: "আর গোঁফ আছে? এই লম্বা ছেলেটা!", german: "Und einen Schnurrbart? Der große Junge hier!", wrongReplies: ["l18-p1", "l27-p2"] },
        { id: "l106-d5", speaker: "meem", germanPhonetic: "**hä**! **ar** **tak** **ma**-tha **ah**-mar **tscha**-tscha, **ha** **ha**!", bangla: "হ্যাঁ! আর টাক মাথা আমার চাচা, হা হা!", german: "Ja! Und der mit der Glatze ist mein Onkel, haha!" },
      ],
    },
  },
  {
    kind: "teach",
    number: 107,
    title: "Das ist meine Familie",
    situation: "Afra will alles wissen: Wie viele seid ihr, wer arbeitet was, wer ist verheiratet?",
    words: [
      { id: "l107-w1", germanPhonetic: "**po**-ri-bar", bangla: "পরিবার", german: "Familie", tip: "Gemeint ist oft auch die ganze Verwandtschaft, nicht nur Eltern und Kinder.", register: "neutral" },
      { id: "l107-w2", germanPhonetic: "**ek**-mat-tro", bangla: "একমাত্র", german: "einzig", tip: "„Ek-mat-tro tsche-le“: der einzige Sohn.", register: "neutral" },
      { id: "l107-w3", germanPhonetic: "**dscho**-modsch", bangla: "যমজ", german: "Zwilling(e)", tip: "„Dscho-modsch bon“: Zwillingsschwester.", register: "neutral" },
      { id: "l107-w4", germanPhonetic: "**bi**-ba-hi-to", bangla: "বিবাহিত", german: "verheiratet", tip: "Wirst du schnell gefragt. Neugier, keine Unhöflichkeit.", register: "neutral" },
      { id: "l107-w5", germanPhonetic: "**tschak**-ri", bangla: "চাকরি", german: "Anstellung / Job", tip: "Für eine feste Stelle. Arbeit allgemein heißt „kadsch“.", register: "neutral" },
      { id: "l107-w6", germanPhonetic: "**beb**-scha", bangla: "ব্যবসা", german: "Geschäft / Gewerbe", tip: "Wer selbstständig ist, „macht Beb-scha“.", register: "neutral" },
      { id: "l107-w7", germanPhonetic: "**gri**-hi-ni", bangla: "গৃহিণী", german: "Hausfrau", tip: "Ein förmliches Wort, steht oft in Formularen.", register: "neutral" },
    ],
    phrases: [
      { id: "l107-p1", germanPhonetic: "**to**-mar **po**-ri-ba-re **ke** **ke** **ah**-tsche?", bangla: "তোমার পরিবারে কে কে আছে?", german: "Wer gehört alles zu deiner Familie?", tip: "„Ke ke“: doppelt, weil man mehrere erwartet.", register: "tumi" },
      { id: "l107-p2", germanPhonetic: "**ah**-mi **ek**-mat-tro **schon**-tan", bangla: "আমি একমাত্র সন্তান", german: "Ich bin Einzelkind.", tip: "„Schon-tan“: Kind, wenn es um Eltern und Kinder geht.", register: "neutral" },
      { id: "l107-p3", germanPhonetic: "**bha**-i-ja **tschak**-ri **ko**-re", bangla: "ভাইয়া চাকরি করে", german: "Mein großer Bruder hat eine Stelle.", tip: "Wörtlich „macht Anstellung“.", register: "neutral" },
      { id: "l107-p4", germanPhonetic: "**ah**-mar **bon** **bi**-ba-hi-to", bangla: "আমার বোন বিবাহিত", german: "Meine Schwester ist verheiratet.", tip: "Danach kommt sicher die Frage nach den Kindern.", register: "neutral" },
    ],
    sentences: [
      { id: "l107-s1", germanPhonetic: "**ah**-mar **po**-ri-bar **tscho**-to, **am**-ra **tschar**-dschon", bangla: "আমার পরিবার ছোট, আমরা চারজন", german: "Meine Familie ist klein, wir sind zu viert.", tip: "„-dschon“ zählt Menschen.", register: "neutral" },
      { id: "l107-s2", germanPhonetic: "**ah**-mar **du**-i **bon** **dscho**-modsch", bangla: "আমার দুই বোন যমজ", german: "Meine zwei Schwestern sind Zwillinge.", tip: "Nach einer Zahl bleibt „bon“ in der Einzahl.", register: "neutral" },
      { id: "l107-s3", germanPhonetic: "**ba**-bar **beb**-scha **ah**-tsche, **ma** **gri**-hi-ni", bangla: "বাবার ব্যবসা আছে, মা গৃহিণী", german: "Papa hat ein Geschäft, Mama ist Hausfrau.", tip: "Für „hat“ wieder „-r ah-tsche“.", register: "neutral" },
    ],
    dialogue: {
      scene: "In der Pause, Afra teilt ihre Kekse mit dir",
      lines: [
        { id: "l107-d1", speaker: "afra", germanPhonetic: "**to**-mar **po**-ri-ba-re **ke** **ke** **ah**-tsche?", bangla: "তোমার পরিবারে কে কে আছে?", german: "Wer gehört alles zu deiner Familie?" },
        { id: "l107-d2", speaker: "learner", germanPhonetic: "**am**-ra **tschar**-dschon. **ba**-ba, **ma**, **bon** **ar** **ah**-mi.", bangla: "আমরা চারজন। বাবা, মা, বোন আর আমি।", german: "Wir sind zu viert. Papa, Mama, meine Schwester und ich.", wrongReplies: ["l13-p1", "l49-p1"] },
        { id: "l107-d3", speaker: "afra", germanPhonetic: "**to**-mar **bon** **ki** **bi**-ba-hi-to?", bangla: "তোমার বোন কি বিবাহিত?", german: "Ist deine Schwester verheiratet?" },
        { id: "l107-d4", speaker: "learner", germanPhonetic: "**na**, **o** **tschak**-ri **ko**-re. **ar** **to**-mar **po**-ri-bar?", bangla: "না, ও চাকরি করে। আর তোমার পরিবার?", german: "Nein, sie arbeitet. Und deine Familie?", wrongReplies: ["l12-p4", "l26-p2"] },
        { id: "l107-d5", speaker: "afra", germanPhonetic: "**o**-nek **bo**-ro! **ah**-mar **du**-i **bha**-i **dscho**-modsch!", bangla: "অনেক বড়! আমার দুই ভাই যমজ!", german: "Sehr groß! Meine zwei Brüder sind Zwillinge!" },
      ],
    },
  },
  {
    kind: "teach",
    number: 108,
    title: "Morgen kommen alle!",
    situation: "Bei Shefa steht ein Familientreffen an. Einkaufsliste, Besen, Gläser: Es gibt viel zu tun.",
    words: [
      { id: "l108-w1", germanPhonetic: "**pros**-tu-ti", bangla: "প্রস্তুতি", german: "Vorbereitung", tip: "Für Feste, Reisen und Prüfungen.", register: "neutral" },
      { id: "l108-w2", germanPhonetic: "**ta**-li-ka", bangla: "তালিকা", german: "Liste", tip: "Im Alltag hörst du auch „list“.", register: "neutral" },
      { id: "l108-w3", germanPhonetic: "**ah**-jo-dschon", bangla: "আয়োজন", german: "Vorbereitung für ein Fest / Veranstaltung", tip: "Alles, was man für Gäste auf die Beine stellt.", register: "neutral", similar: ["l108-w1"] },
      { id: "l108-w4", germanPhonetic: "**meh**-man", bangla: "মেহমান", german: "Gast", tip: "Das warme Alltagswort. „O-ti-thi“ ist förmlicher.", register: "neutral", similar: ["l86-w1"] },
      { id: "l108-w5", germanPhonetic: "**dscha**-ru", bangla: "ঝাড়ু", german: "Besen", tip: "Meist ein Bündel weicher Halme ohne langen Stiel.", register: "neutral" },
      { id: "l108-w6", germanPhonetic: "**tscha**-motsch", bangla: "চামচ", german: "Löffel", tip: "Du isst mit der Hand, serviert wird mit dem Löffel.", register: "neutral" },
      { id: "l108-w7", germanPhonetic: "**glass**", bangla: "গ্লাস", german: "Glas (zum Trinken)", tip: "Wie „Glas“, vom englischen „glass“.", register: "neutral" },
    ],
    phrases: [
      { id: "l108-p1", germanPhonetic: "**pros**-tu-ti **ke**-mon **tschol**-tsche?", bangla: "প্রস্তুতি কেমন চলছে?", german: "Wie laufen die Vorbereitungen?", tip: "„Tschol-tsche“: läuft gerade.", register: "neutral" },
      { id: "l108-p2", germanPhonetic: "**meh**-man **ko**-i-dschon **ahsch**-be?", bangla: "মেহমান কয়জন আসবে?", german: "Wie viele Gäste kommen?", tip: "Die ehrliche Antwort: mehr als eingeladen.", register: "neutral" },
      { id: "l108-p3", germanPhonetic: "**ta**-li-ka-ta **da**-o", bangla: "তালিকাটা দাও", german: "Gib mir die Liste.", tip: "Mit „-ta“: die eine bestimmte Liste.", register: "tumi" },
      { id: "l108-p4", germanPhonetic: "**dscha**-ru **ko**-tha-i?", bangla: "ঝাড়ু কোথায়?", german: "Wo ist der Besen?", tip: "Wer fragt, muss auch fegen.", register: "neutral" },
    ],
    sentences: [
      { id: "l108-s1", germanPhonetic: "**meh**-man **ah**-schar **ah**-ge **ghor** **go**-tscha-te **ho**-be", bangla: "মেহমান আসার আগে ঘর গোছাতে হবে", german: "Bevor die Gäste kommen, müssen wir aufräumen.", tip: "„Ah-schar ah-ge“: vor dem Kommen.", register: "neutral" },
      { id: "l108-s2", germanPhonetic: "**te**-bi-le **glass** **ar** **tscha**-motsch **ra**-kho", bangla: "টেবিলে গ্লাস আর চামচ রাখো", german: "Stell Gläser und Löffel auf den Tisch.", tip: "„-e“ am Ende: auf, in, an.", register: "tumi" },
      { id: "l108-s3", germanPhonetic: "**am**-mu **scho**-bar **dschon**-no **bi**-ri-ja-ni **ran**-na **kor**-tschen", bangla: "আম্মু সবার জন্য বিরিয়ানি রান্না করছেন", german: "Mama kocht Biryani für alle.", tip: "„Scho-bar dschon-no“: für alle.", register: "neutral" },
    ],
    dialogue: {
      scene: "In Shefas Küche, auf dem Herd stehen drei Töpfe",
      lines: [
        { id: "l108-d1", speaker: "shefa", germanPhonetic: "**kal**-ke **bisch**-dschon **meh**-man **ahsch**-be! **pros**-tu-ti **schesch** **na**!", bangla: "কালকে বিশজন মেহমান আসবে! প্রস্তুতি শেষ না!", german: "Morgen kommen zwanzig Gäste! Und die Vorbereitungen sind nicht fertig!" },
        { id: "l108-d2", speaker: "learner", germanPhonetic: "**tschin**-ta **ko**-ro **na**! **dscha**-ru **ko**-tha-i?", bangla: "চিন্তা করো না! ঝাড়ু কোথায়?", german: "Keine Sorge! Wo ist der Besen?", wrongReplies: ["l18-p1", "l46-p1"] },
        { id: "l108-d3", speaker: "shefa", germanPhonetic: "**ran**-na-gho-re! **ar** **ta**-li-ka-ta **de**-kho.", bangla: "রান্নাঘরে! আর তালিকাটা দেখো।", german: "In der Küche! Und schau auf die Liste." },
        { id: "l108-d4", speaker: "learner", germanPhonetic: "**glass** **ah**-tsche, **tscha**-motsch **na**-i!", bangla: "গ্লাস আছে, চামচ নাই!", german: "Gläser sind da, aber keine Löffel!", wrongReplies: ["l23-p3", "l27-p2"] },
        { id: "l108-d5", speaker: "shefa", germanPhonetic: "**uf**! **bha**-i-ja, **tscha**-motsch **ah**-no!", bangla: "উফ! ভাইয়া, চামচ আনো!", german: "Uff! Bruder, bring Löffel mit!" },
      ],
    },
  },
  {
    kind: "teach",
    number: 109,
    title: "So viele Jahre!",
    situation: "Beim Familientreffen steht plötzlich Tanvir vor dir. Ihr habt euch ewig nicht gesehen.",
    words: [
      { id: "l109-w1", germanPhonetic: "**ad**-da", bangla: "আড্ডা", german: "gemütliches Plaudern", tip: "Ein Lebensgefühl: zusammensitzen, Tee trinken, über alles reden.", register: "neutral" },
      { id: "l109-w2", germanPhonetic: "**pu**-nor-mi-lo-ni", bangla: "পুনর্মিলনী", german: "Wiedersehensfeier", tip: "Für Familien und alte Schulklassen.", register: "neutral" },
      { id: "l109-w3", germanPhonetic: "**bu**-ro", bangla: "বুড়ো", german: "alt (Menschen)", tip: "Im Scherz unter Freunden. Über Ältere sagt man es nicht.", register: "neutral" },
      { id: "l109-w4", germanPhonetic: "**na**-ti", bangla: "নাতি", german: "Enkel", tip: "Die Enkelin heißt „nat-ni“.", register: "neutral" },
      { id: "l109-w5", germanPhonetic: "**bha**-ti-dscha", bangla: "ভাতিজা", german: "Neffe (Sohn des Bruders)", tip: "Der Sohn der Schwester heißt „bhag-ne“. Bangla nimmt es genau.", register: "neutral" },
      { id: "l109-w6", germanPhonetic: "**dscho**-ga-dschog", bangla: "যোগাযোগ", german: "Kontakt", tip: "Beim Abschied fast immer dabei.", register: "neutral" },
      { id: "l109-w7", germanPhonetic: "**bi**-desch", bangla: "বিদেশ", german: "Ausland", tip: "„Bi-de-schi“ ist jemand von dort. Also vielleicht du.", register: "neutral" },
    ],
    phrases: [
      { id: "l109-p1", germanPhonetic: "**ko**-to **bo**-tschor **po**-re **de**-kha!", bangla: "কত বছর পরে দেখা!", german: "Nach so vielen Jahren sehen wir uns!", tip: "Mit weit offenen Armen sagen.", register: "neutral" },
      { id: "l109-p2", germanPhonetic: "**tscho**-lo **ad**-da **de**-i", bangla: "চলো আড্ডা দেই", german: "Komm, wir plaudern gemütlich.", tip: "Ad-da „gibt“ man auf Bangla.", register: "tumi" },
      { id: "l109-p3", germanPhonetic: "**tu**-mi **ek**-dom **bod**-la-o **na**-i", bangla: "তুমি একদম বদলাও নাই", german: "Du hast dich gar nicht verändert.", tip: "Das schönste Kompliment beim Wiedersehen.", register: "tumi" },
      { id: "l109-p4", germanPhonetic: "**dscho**-ga-dschog **re**-kho", bangla: "যোগাযোগ রেখো", german: "Lass uns in Kontakt bleiben.", tip: "Wörtlich „halte Kontakt“.", register: "tumi" },
    ],
    sentences: [
      { id: "l109-s1", germanPhonetic: "**ah**-mar **ka**-dschin **e**-khon **bi**-de-sche **tha**-ke", bangla: "আমার কাজিন এখন বিদেশে থাকে", german: "Mein Cousin lebt jetzt im Ausland.", tip: "Fast jede Familie hat jemanden in der Ferne.", register: "neutral" },
      { id: "l109-s2", germanPhonetic: "**da**-dar **tschar** **na**-ti, **scho**-ba-i **dusch**-tu", bangla: "দাদার চার নাতি, সবাই দুষ্টু", german: "Opa hat vier Enkel, alle frech.", tip: "Opa ist trotzdem stolz.", register: "neutral" },
      { id: "l109-s3", germanPhonetic: "**tscha** **kha**-i **ar** **scha**-ra-rat **ad**-da **de**-i", bangla: "চা খাই আর সারারাত আড্ডা দেই", german: "Wir trinken Tee und plaudern die ganze Nacht.", tip: "So endet jedes gute Familientreffen.", register: "neutral" },
    ],
    dialogue: {
      scene: "Zwischen lauter Verwandten, jemand winkt dir zu",
      lines: [
        { id: "l109-d1", speaker: "tanvir", germanPhonetic: "**ah**-re! **ko**-to **bo**-tschor **po**-re **de**-kha!", bangla: "আরে! কত বছর পরে দেখা!", german: "Hey! Nach so vielen Jahren sehen wir uns!" },
        { id: "l109-d2", speaker: "learner", germanPhonetic: "**schot**-ti! **tu**-mi **ek**-dom **bod**-la-o **na**-i!", bangla: "সত্যি! তুমি একদম বদলাও নাই!", german: "Wirklich! Du hast dich gar nicht verändert!", wrongReplies: ["l21-p4", "l33-p1"] },
        { id: "l109-d3", speaker: "tanvir", germanPhonetic: "**ha** **ha**, **ah**-mi **bu**-ro **ho**-je **ge**-tschi! **tu**-mi **bi**-de-sche **tha**-ko?", bangla: "হা হা, আমি বুড়ো হয়ে গেছি! তুমি বিদেশে থাকো?", german: "Haha, ich bin alt geworden! Lebst du im Ausland?" },
        { id: "l109-d4", speaker: "learner", germanPhonetic: "**hä**, Germany-te. **tscho**-lo **ad**-da **de**-i!", bangla: "হ্যাঁ, জার্মানিতে। চলো আড্ডা দেই!", german: "Ja, in Deutschland. Komm, wir plaudern!", wrongReplies: ["l46-p1", "l31-p4"] },
        { id: "l109-d5", speaker: "tanvir", germanPhonetic: "**da**-run! **ar** **e**-i-bar **dscho**-ga-dschog **re**-kho!", bangla: "দারুণ! আর এইবার যোগাযোগ রেখো!", german: "Super! Und diesmal bleiben wir in Kontakt!" },
      ],
    },
  },
  {
    kind: "boss",
    number: 110,
    title: "Das große Wiedersehen",
    situation: "Die ganze Verwandtschaft ist da. Tante begrüßt dich, Meem stellt Fragen, und Tanvir hat plötzlich einen Schnurrbart.",
    dialogue: {
      scene: "Tantes Wohnzimmer, auf jedem Stuhl sitzt jemand",
      lines: [
        { id: "l110-d1", speaker: "tante", germanPhonetic: "**ah**-scho, **ah**-scho! **schob** **meh**-man **e**-sche-tsche!", bangla: "আসো, আসো! সব মেহমান এসেছে!", german: "Komm rein! Alle Gäste sind da!" },
        { id: "l110-d2", speaker: "learner", germanPhonetic: "**as**-ssa-la-mu **a**-la-i-kum, **an**-ti! **ko**-to **bo**-tschor **po**-re **de**-kha!", bangla: "আসসালামু আলাইকুম, আন্টি! কত বছর পরে দেখা!", german: "Friede sei mit dir, Tante! Nach so vielen Jahren sehen wir uns!", wrongReplies: ["l108-p4", "l29-p1"] },
        { id: "l110-d3", speaker: "tante", germanPhonetic: "**to**-mar **po**-ri-ba-rer **scho**-ba-i **ke**-mon **ah**-tsche?", bangla: "তোমার পরিবারের সবাই কেমন আছে?", german: "Wie geht es allen in deiner Familie?" },
        { id: "l110-d4", speaker: "learner", germanPhonetic: "**scho**-ba-i **bha**-lo **ah**-tsche. **ah**-mar **bon** **e**-khon **tschak**-ri **ko**-re.", bangla: "সবাই ভালো আছে। আমার বোন এখন চাকরি করে।", german: "Allen geht es gut. Meine Schwester arbeitet jetzt.", wrongReplies: ["l108-p3", "l109-p2"] },
        { id: "l110-d5", speaker: "meem", germanPhonetic: "**e**-i **lom**-ba **tsche**-le-ta **ke**? **gof** **ah**-tsche!", bangla: "এই লম্বা ছেলেটা কে? গোঁফ আছে!", german: "Wer ist der große Junge? Mit Schnurrbart!" },
        { id: "l110-d6", speaker: "tanvir", germanPhonetic: "**ah**-mi **tan**-bhir, **to**-mar **ka**-dschin!", bangla: "আমি তানভীর, তোমার কাজিন!", german: "Ich bin Tanvir, dein Cousin!" },
        { id: "l110-d7", speaker: "learner", germanPhonetic: "**ha** **ha**! **e**-khon **gof** **ah**-tsche, **kin**-tu **tschul** **na**-i!", bangla: "হা হা! এখন গোঁফ আছে, কিন্তু চুল নাই!", german: "Haha! Jetzt hat er einen Schnurrbart, aber keine Haare!", wrongReplies: ["l107-p1", "l108-p2"] },
        { id: "l110-d8", speaker: "tanvir", germanPhonetic: "**ah**-mi **bu**-ro **ho**-je **ge**-tschi, **bha**-i!", bangla: "আমি বুড়ো হয়ে গেছি, ভাই!", german: "Ich bin alt geworden, Mann!" },
        { id: "l110-d9", speaker: "tante", germanPhonetic: "**kha**-bar **ho**-je-tsche! **glass** **ar** **tscha**-motsch **na**-o!", bangla: "খাবার হয়েছে! গ্লাস আর চামচ নাও!", german: "Das Essen ist fertig! Nehmt Gläser und Löffel!" },
        { id: "l110-d10", speaker: "learner", germanPhonetic: "**kha**-o-ar **po**-re **ad**-da **de**-i!", bangla: "খাওয়ার পরে আড্ডা দেই!", german: "Nach dem Essen plaudern wir!" },
        { id: "l110-d11", speaker: "tanvir", germanPhonetic: "**hä**, **scha**-ra-rat!", bangla: "হ্যাঁ, সারারাত!", german: "Ja, die ganze Nacht!" },
      ],
    },
  },
];
