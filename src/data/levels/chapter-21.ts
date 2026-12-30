import type { Level } from "../types.ts";

/**
 * Chapter 21: Feste & Feiertage.
 *
 * The greetings for the year's festivals and national days: Pohela Boishakh, Victory and Independence Day,
 * Ekushey, Eid, Puja, Christmas and Buddha Purnima. Friends are addressed with "tumi", elders with "apni".
 *
 * Phonetics: as in chapter 1.
 */
export const chapter21: Level[] = [
  {
    kind: "teach",
    number: 101,
    title: "Shubho Noboborsho!",
    situation: "Der 14. April: Pohela Boishakh, das bengalische Neujahr. Shaira holt dich ab, ganz in Rot und Weiß.",
    words: [
      { id: "l101-w1", germanPhonetic: "**no**-bo-bor-scho", bangla: "নববর্ষ", german: "Neujahr", literal: "neues Jahr", tip: "„No-bo“ heißt neu, „bor-scho“ Jahr. Ein feierliches Wort.", register: "neutral" },
      { id: "l101-w2", germanPhonetic: "**boi**-schakh", bangla: "বৈশাখ", german: "Boishakh (erster Monat)", tip: "Der erste Monat des bengalischen Kalenders, Mitte April bis Mitte Mai. Der erste Tag heißt „Po-he-la Boi-schakh“.", register: "neutral" },
      { id: "l101-w3", germanPhonetic: "**me**-la", bangla: "মেলা", german: "Jahrmarkt / Fest", tip: "Mit Tonfiguren, Süßem und Karussells. Auch „viel“ kann „me-la“ heißen.", register: "neutral" },
      { id: "l101-w4", germanPhonetic: "**pan**-ta", bangla: "পান্তা", german: "Wasserreis", tip: "Reis, über Nacht in Wasser eingeweicht. Am Neujahrsmorgen mit Ilisch ein Muss.", register: "neutral" },
      { id: "l101-w5", germanPhonetic: "**i**-lisch", bangla: "ইলিশ", german: "Ilisch (Hilsa-Fisch)", tip: "Der Nationalfisch. Viele Gräten, viel Liebe.", register: "neutral" },
      { id: "l101-w6", germanPhonetic: "**scho**-bha-dschat-tra", bangla: "শোভাযাত্রা", german: "Festumzug", tip: "Mit riesigen bunten Masken und Figuren. Steht auf der UNESCO-Liste.", register: "neutral" },
      { id: "l101-w7", germanPhonetic: "**dhak**", bangla: "ঢাক", german: "große Trommel", tip: "Größer als ein „dhol“, laut genug für eine ganze Straße.", register: "neutral" },
    ],
    phrases: [
      { id: "l101-p1", germanPhonetic: "**schu**-bho **no**-bo-bor-scho!", bangla: "শুভ নববর্ষ!", german: "Frohes neues Jahr!", tip: "Der Gruß zu Pohela Boishakh. Viele sagen ihn auch am 1. Januar.", register: "neutral" },
      { id: "l101-p2", germanPhonetic: "**hep**-pi **ni**-u **i**-ar, **dost**!", bangla: "হ্যাপি নিউ ইয়ার, দোস্ত!", german: "Happy New Year, mein Freund!", tip: "Am 1. Januar sagt man es oft einfach auf Englisch. Die Nacht davor heißt „thar-ti farst“.", register: "neutral" },
      { id: "l101-p3", germanPhonetic: "**tscho**-lo **me**-la-i **dscha**-i", bangla: "চলো মেলায় যাই", german: "Komm, wir gehen zum Jahrmarkt.", tip: "„Me-la-i“: zum Jahrmarkt.", register: "tumi" },
      { id: "l101-p4", germanPhonetic: "**pan**-ta **i**-lisch **kha**-bo", bangla: "পান্তা ইলিশ খাবো", german: "Ich esse Panta mit Ilisch.", tip: "Das Frühstück des Neujahrstags.", register: "neutral" },
    ],
    sentences: [
      { id: "l101-s1", germanPhonetic: "**po**-he-la **boi**-scha-khe **scho**-ba-i **lal** **scha**-da **po**-re", bangla: "পহেলা বৈশাখে সবাই লাল সাদা পরে", german: "Zu Pohela Boishakh tragen alle Rot und Weiß.", tip: "„Po-he-la“ heißt „der erste“.", register: "neutral" },
      { id: "l101-s2", germanPhonetic: "**me**-la-i **o**-nek **mo**-dschar **kha**-bar **ah**-tsche", bangla: "মেলায় অনেক মজার খাবার আছে", german: "Auf dem Jahrmarkt gibt es viel Leckeres.", tip: "„Mo-dschar“ heißt hier „lecker“, nicht nur „lustig“.", register: "neutral" },
      { id: "l101-s3", germanPhonetic: "**scho**-bha-dschat-tra-i **dhak** **ba**-dsche", bangla: "শোভাযাত্রায় ঢাক বাজে", german: "Im Festumzug wird getrommelt.", tip: "„Ba-dsche“: es spielt, es klingt.", register: "neutral" },
    ],
    dialogue: {
      scene: "Früh am Morgen vor deiner Tür, irgendwo trommelt jemand",
      lines: [
        { id: "l101-d1", speaker: "shaira", germanPhonetic: "**schu**-bho **no**-bo-bor-scho!", bangla: "শুভ নববর্ষ!", german: "Frohes neues Jahr!" },
        { id: "l101-d2", speaker: "learner", germanPhonetic: "**schu**-bho **no**-bo-bor-scho! **ki** **schun**-dor **lal** **scha**-ri!", bangla: "শুভ নববর্ষ! কী সুন্দর লাল শাড়ি!", german: "Frohes neues Jahr! Was für ein schöner roter Sari!", wrongReplies: ["l46-p1", "l27-p2"] },
        { id: "l101-d3", speaker: "shaira", germanPhonetic: "**dhon**-no-bad! **ah**-ge **pan**-ta **i**-lisch, **tar**-por **me**-la!", bangla: "ধন্যবাদ! আগে পান্তা ইলিশ, তারপর মেলা!", german: "Danke! Erst Panta mit Ilisch, dann der Jahrmarkt!" },
        { id: "l101-d4", speaker: "learner", germanPhonetic: "**khub** **bha**-lo! **ah**-mi **pan**-ta **i**-lisch **kha**-bo!", bangla: "খুব ভালো! আমি পান্তা ইলিশ খাবো!", german: "Sehr gut! Ich esse Panta mit Ilisch!", wrongReplies: ["l12-p4", "l38-p4"] },
        { id: "l101-d5", speaker: "shaira", germanPhonetic: "**scho**-no, **dhak** **ba**-dsche! **scho**-bha-dschat-tra **ahsch**-tsche!", bangla: "শোনো, ঢাক বাজে! শোভাযাত্রা আসছে!", german: "Hör mal, die Trommeln! Der Festumzug kommt!" },
      ],
    },
  },
  {
    kind: "teach",
    number: 102,
    title: "Shubho Bijoy Dibosh!",
    situation: "Der 16. Dezember: Tag des Sieges. Überall wehen grün-rote Fahnen, Alvi erklärt dir die wichtigen Tage des Landes.",
    words: [
      { id: "l102-w1", germanPhonetic: "**bi**-dscho-i", bangla: "বিজয়", german: "Sieg", tip: "Am 16. Dezember 1971 endete der Befreiungskrieg.", register: "neutral" },
      { id: "l102-w2", germanPhonetic: "**di**-bosch", bangla: "দিবস", german: "(Gedenk-)Tag", tip: "Das feierliche Wort für „Tag“. Im Alltag sagt man „din“.", register: "neutral" },
      { id: "l102-w3", germanPhonetic: "**scha**-dhi-no-ta", bangla: "স্বাধীনতা", german: "Unabhängigkeit / Freiheit", tip: "Das „ba“ in স্বা wird nicht gesprochen.", register: "neutral" },
      { id: "l102-w4", germanPhonetic: "**po**-ta-ka", bangla: "পতাকা", german: "Fahne", tip: "Grün mit rotem Kreis: das Land und die aufgehende Sonne.", register: "neutral" },
      { id: "l102-w5", germanPhonetic: "**scho**-hid", bangla: "শহীদ", german: "Märtyrer / Gefallene(r)", tip: "Für die, die im Krieg oder für die Sprache gestorben sind.", register: "neutral" },
      { id: "l102-w6", germanPhonetic: "**bha**-scha", bangla: "ভাষা", german: "Sprache", tip: "Für ihre Sprache sind 1952 Menschen gestorben. Darum ist sie hier so wichtig.", register: "neutral" },
      { id: "l102-w7", germanPhonetic: "**muk**-ti-dschud-dho", bangla: "মুক্তিযুদ্ধ", german: "Befreiungskrieg", literal: "Befreiungs-Krieg", tip: "Der Krieg von 1971. Fast jede Familie hat eine Geschichte dazu.", register: "neutral" },
    ],
    phrases: [
      { id: "l102-p1", germanPhonetic: "**schu**-bho **bi**-dscho-i **di**-bosch!", bangla: "শুভ বিজয় দিবস!", german: "Einen schönen Tag des Sieges!", tip: "Der Gruß zum 16. Dezember.", register: "neutral" },
      { id: "l102-p2", germanPhonetic: "**schu**-bho **scha**-dhi-no-ta **di**-bosch!", bangla: "শুভ স্বাধীনতা দিবস!", german: "Einen schönen Unabhängigkeitstag!", tip: "Der Gruß zum 26. März.", register: "neutral" },
      { id: "l102-p3", germanPhonetic: "**scho**-hid-der **schrod**-dha **dscha**-na-i", bangla: "শহীদদের শ্রদ্ধা জানাই", german: "Wir gedenken der Gefallenen.", literal: "den Märtyrern Ehre erweisen-wir", tip: "Statt eines fröhlichen Grußes am 21. Februar.", register: "neutral" },
      { id: "l102-p4", germanPhonetic: "**lal** **scho**-budsch **po**-ta-ka", bangla: "লাল সবুজ পতাকা", german: "die rot-grüne Fahne", tip: "So nennt man die Fahne von Bangladesch liebevoll.", register: "neutral" },
    ],
    sentences: [
      { id: "l102-s1", germanPhonetic: "**scho**-lo-i **di**-schem-bor **ah**-ma-der **bi**-dscho-i **di**-bosch", bangla: "ষোলোই ডিসেম্বর আমাদের বিজয় দিবস", german: "Der 16. Dezember ist unser Tag des Sieges.", tip: "„Scho-lo-i“: der Sechzehnte.", register: "neutral" },
      { id: "l102-s2", germanPhonetic: "**tschab**-bi-sche **martsch** **scha**-dhi-no-ta **di**-bosch", bangla: "ছাব্বিশে মার্চ স্বাধীনতা দিবস", german: "Der 26. März ist der Unabhängigkeitstag.", tip: "1971 wurde an diesem Tag die Unabhängigkeit erklärt.", register: "neutral" },
      { id: "l102-s3", germanPhonetic: "**e**-ku-sche **feb**-ru-a-ri **bha**-scha **scho**-hid **di**-bosch", bangla: "একুশে ফেব্রুয়ারি ভাষা শহীদ দিবস", german: "Der 21. Februar ist der Tag der Sprachmärtyrer.", tip: "Weltweit der Tag der Muttersprache. Ein stiller Tag: Morgens geht man barfuß mit Blumen zum Schohid Minar, man sagt nicht „schu-bho“.", register: "neutral" },
    ],
    dialogue: {
      scene: "Am 16. Dezember auf der Straße, Kinder schwenken kleine Fahnen",
      lines: [
        { id: "l102-d1", speaker: "alvi", germanPhonetic: "**schu**-bho **bi**-dscho-i **di**-bosch!", bangla: "শুভ বিজয় দিবস!", german: "Einen schönen Tag des Sieges!" },
        { id: "l102-d2", speaker: "learner", germanPhonetic: "**schu**-bho **bi**-dscho-i **di**-bosch! **ah**-mi-o **po**-ta-ka **ki**-ne-tschi!", bangla: "শুভ বিজয় দিবস! আমিও পতাকা কিনেছি!", german: "Einen schönen Tag des Sieges! Ich habe auch eine Fahne gekauft!", wrongReplies: ["l26-p2", "l29-p1"] },
        { id: "l102-d3", speaker: "alvi", germanPhonetic: "**da**-run! **ah**-mar **da**-da **muk**-ti-dschud-dhe **tschi**-len.", bangla: "দারুণ! আমার দাদা মুক্তিযুদ্ধে ছিলেন।", german: "Super! Mein Opa war im Befreiungskrieg." },
        { id: "l102-d4", speaker: "learner", germanPhonetic: "**scho**-hid-der **schrod**-dha **dscha**-na-i.", bangla: "শহীদদের শ্রদ্ধা জানাই।", german: "Wir gedenken der Gefallenen.", wrongReplies: ["l33-p1", "l47-p1"] },
        { id: "l102-d5", speaker: "alvi", germanPhonetic: "**ar** **e**-ku-sche **feb**-ru-a-ri-te **scho**-hid **mi**-na-re **dscha**-bo, **ek**-scha-the.", bangla: "আর একুশে ফেব্রুয়ারিতে শহীদ মিনারে যাবো, একসাথে।", german: "Und am 21. Februar gehen wir zusammen zum Schohid Minar." },
      ],
    },
  },
  {
    kind: "teach",
    number: 103,
    title: "Eid Mubarak!",
    situation: "Der Ramadan ist vorbei, heute ist Eid. Tante hat seit dem Morgengrauen gekocht, und die Kinder warten auf ihr Eid-Geld.",
    words: [
      { id: "l103-w1", germanPhonetic: "**id**", bangla: "ঈদ", german: "Eid (Fest)", tip: "Es gibt zwei: das Fest nach dem Ramadan und das Opferfest.", register: "neutral" },
      { id: "l103-w2", germanPhonetic: "**mo**-ba-rok", bangla: "মোবারক", german: "gesegnet", tip: "Aus dem Arabischen. Kommt fast nur in „Id mo-ba-rok“ vor.", register: "neutral" },
      { id: "l103-w3", germanPhonetic: "**scha**-la-mi", bangla: "সালামি", german: "Eid-Geld", tip: "Die Jüngeren grüßen die Älteren und bekommen dafür Geld. Gern auch mehrmals.", register: "neutral" },
      { id: "l103-w4", germanPhonetic: "**sche**-ma-i", bangla: "সেমাই", german: "süße Fadennudeln", tip: "In Milch gekocht, mit Zucker und Kardamom. Das Eid-Frühstück.", register: "neutral" },
      { id: "l103-w5", germanPhonetic: "**na**-madsch", bangla: "নামাজ", german: "Gebet", tip: "Am Eid-Morgen beten viele gemeinsam unter freiem Himmel.", register: "neutral" },
      { id: "l103-w6", germanPhonetic: "**id**-gah", bangla: "ঈদগাহ", german: "Gebetsplatz (für Eid)", tip: "Ein großer offener Platz, nur für das Eid-Gebet.", register: "neutral" },
      { id: "l103-w7", germanPhonetic: "**kor**-ba-ni", bangla: "কোরবানি", german: "Opfer(fest)", tip: "Zum Opferfest wird das Fleisch mit Nachbarn und Bedürftigen geteilt.", register: "neutral" },
    ],
    phrases: [
      { id: "l103-p1", germanPhonetic: "**id** **mo**-ba-rok!", bangla: "ঈদ মোবারক!", german: "Gesegnetes Fest!", tip: "Der Eid-Gruß. Dazu umarmt man sich dreimal.", register: "neutral" },
      { id: "l103-p2", germanPhonetic: "**ah**-mar **scha**-la-mi **ko**-i?", bangla: "আমার সালামি কই?", german: "Wo ist mein Eid-Geld?", tip: "Frech, aber jedes Kind sagt es.", register: "neutral" },
      { id: "l103-p3", germanPhonetic: "**sche**-ma-i **khan**", bangla: "সেমাই খান", german: "Nehmen Sie Semai.", tip: "Am Eid wird jedem Gast sofort etwas Süßes angeboten.", register: "apni" },
      { id: "l103-p4", germanPhonetic: "**i**-der **na**-madsch **por**-te **dscha**-bo", bangla: "ঈদের নামাজ পড়তে যাবো", german: "Ich gehe zum Eid-Gebet.", tip: "„Na-madsch po-ra“: beten, wörtlich „Gebet lesen“.", register: "neutral" },
    ],
    sentences: [
      { id: "l103-s1", germanPhonetic: "**i**-de **scho**-ba-i **no**-tun **dscha**-ma **po**-re", bangla: "ঈদে সবাই নতুন জামা পরে", german: "Zu Eid tragen alle neue Kleider.", tip: "Vor Eid sind die Märkte bis spät nachts voll.", register: "neutral" },
      { id: "l103-s2", germanPhonetic: "**bat**-tscha-ra **scha**-la-mi **pe**-je **khub** **khu**-schi", bangla: "বাচ্চারা সালামি পেয়ে খুব খুশি", german: "Die Kinder freuen sich sehr über ihr Eid-Geld.", tip: "„Pe-je“: nachdem sie bekommen haben.", register: "neutral" },
      { id: "l103-s3", germanPhonetic: "**kor**-ba-nir **i**-de **go**-ru **ki**-ni", bangla: "কোরবানির ঈদে গরু কিনি", german: "Zum Opferfest kaufen wir eine Kuh.", tip: "Vor dem Fest stehen Kühe und Ziegen sogar in Dhakas Straßen.", register: "neutral" },
    ],
    dialogue: {
      scene: "Bei Tante im Wohnzimmer, es duftet nach Semai",
      lines: [
        { id: "l103-d1", speaker: "tante", germanPhonetic: "**id** **mo**-ba-rok! **ah**-scho, **ah**-scho!", bangla: "ঈদ মোবারক! আসো, আসো!", german: "Gesegnetes Fest! Komm rein, komm rein!" },
        { id: "l103-d2", speaker: "learner", germanPhonetic: "**id** **mo**-ba-rok, **an**-ti!", bangla: "ঈদ মোবারক, আন্টি!", german: "Gesegnetes Fest, Tante!", wrongReplies: ["l21-p4", "l23-p3"] },
        { id: "l103-d3", speaker: "tante", germanPhonetic: "**ah**-ge **sche**-ma-i **kha**-o. **na**-madsch **ke**-mon **tschi**-lo?", bangla: "আগে সেমাই খাও। নামাজ কেমন ছিলো?", german: "Erst iss Semai. Wie war das Gebet?" },
        { id: "l103-d4", speaker: "learner", germanPhonetic: "**khub** **schun**-dor! **id**-ga-he **o**-nek **ma**-nusch **tschi**-lo.", bangla: "খুব সুন্দর! ঈদগাহে অনেক মানুষ ছিলো।", german: "Sehr schön! Auf dem Gebetsplatz waren viele Menschen.", wrongReplies: ["l49-p1", "l31-p4"] },
        { id: "l103-d5", speaker: "tante", germanPhonetic: "**ar** **e**-i **na**-o, **to**-mar **scha**-la-mi!", bangla: "আর এই নাও, তোমার সালামি!", german: "Und hier, nimm, dein Eid-Geld!" },
      ],
    },
  },
  {
    kind: "teach",
    number: 104,
    title: "Feste für alle",
    situation: "Im Herbst Puja, im Dezember Weihnachten, im Frühling Buddha Purnima. Anika nimmt dich mit zum Puja-Pavillon ihrer Freundin.",
    words: [
      { id: "l104-w1", germanPhonetic: "**pu**-dscha", bangla: "পূজা", german: "Puja (hinduistisches Fest)", tip: "Die größte ist die Durga Puja im Herbst. Man besucht viele Pavillons hintereinander.", register: "neutral" },
      { id: "l104-w2", germanPhonetic: "**mon**-dop", bangla: "মণ্ডপ", german: "Festpavillon", tip: "Zur Puja gebaut, prächtig geschmückt, für alle offen.", register: "neutral" },
      { id: "l104-w3", germanPhonetic: "**pro**-dip", bangla: "প্রদীপ", german: "Öllämpchen", tip: "Kleine Tonlampen, die an Festtagen überall brennen.", register: "neutral" },
      { id: "l104-w4", germanPhonetic: "**bo**-ro-din", bangla: "বড়দিন", german: "Weihnachten", literal: "großer Tag", tip: "Der 25. Dezember ist auch in Bangladesch ein Feiertag.", register: "neutral" },
      { id: "l104-w5", germanPhonetic: "**u**-po-har", bangla: "উপহার", german: "Geschenk", tip: "Das bengalische Wort. Im Alltag hörst du oft „gift“.", register: "neutral" },
      { id: "l104-w6", germanPhonetic: "**pur**-ni-ma", bangla: "পূর্ণিমা", german: "Vollmond", tip: "Buddha Purnima feiert Buddhas Geburt am Vollmond im Frühling.", register: "neutral" },
      { id: "l104-w7", germanPhonetic: "**schom**-pri-ti", bangla: "সম্প্রীতি", german: "Eintracht / Miteinander", tip: "Ein Wort, das man an Festtagen oft auf Plakaten liest.", register: "neutral" },
    ],
    phrases: [
      { id: "l104-p1", germanPhonetic: "**scha**-ro-di-o **schu**-bhet-tscha!", bangla: "শারদীয় শুভেচ্ছা!", german: "Schöne Herbst-Puja!", literal: "herbstliche Grüße", tip: "Der Gruß zur Durga Puja. Danach sagt man „schu-bho bi-dscho-a“.", register: "neutral" },
      { id: "l104-p2", germanPhonetic: "**me**-ri **kris**-mas!", bangla: "মেরি ক্রিসমাস!", german: "Frohe Weihnachten!", tip: "Auf Englisch, wie fast überall. Feierlicher: „schu-bho bo-ro-din“.", register: "neutral" },
      { id: "l104-p3", germanPhonetic: "**schu**-bho **bud**-dho **pur**-ni-ma!", bangla: "শুভ বুদ্ধ পূর্ণিমা!", german: "Ein schönes Buddha-Fest!", tip: "Vor allem in Chittagong und in den Bergen gefeiert.", register: "neutral" },
      { id: "l104-p4", germanPhonetic: "**dhor**-mo **dschar** **dschar**, **ut**-schob **scho**-bar", bangla: "ধর্ম যার যার, উৎসব সবার", german: "Jedem seine Religion, die Feste gehören allen.", tip: "Ein bekannter Spruch in Bangladesch. Man feiert gern bei den Nachbarn mit.", register: "neutral" },
    ],
    sentences: [
      { id: "l104-s1", germanPhonetic: "**pu**-dschar **mon**-do-pe **o**-nek **pro**-dip **dschol**-tsche", bangla: "পূজার মণ্ডপে অনেক প্রদীপ জ্বলছে", german: "Im Puja-Pavillon brennen viele Lämpchen.", tip: "„Dschol-tsche“: brennt gerade.", register: "neutral" },
      { id: "l104-s2", germanPhonetic: "**bo**-ro-di-ne **bon**-dhu-ke **u**-po-har **di**-lam", bangla: "বড়দিনে বন্ধুকে উপহার দিলাম", german: "Zu Weihnachten habe ich meinem Freund ein Geschenk gemacht.", tip: "„Di-lam“: ich gab.", register: "neutral" },
      { id: "l104-s3", germanPhonetic: "**pur**-ni-mar **ra**-te **tschad** **khub** **schun**-dor", bangla: "পূর্ণিমার রাতে চাঁদ খুব সুন্দর", german: "In der Vollmondnacht ist der Mond wunderschön.", tip: "Ein Satz für jedes Fest unter freiem Himmel.", register: "neutral" },
    ],
    dialogue: {
      scene: "Vor einem leuchtenden Puja-Pavillon, Trommeln und Glocken",
      lines: [
        { id: "l104-d1", speaker: "anika", germanPhonetic: "**scha**-ro-di-o **schu**-bhet-tscha! **ke**-mon **la**-ge **mon**-dop?", bangla: "শারদীয় শুভেচ্ছা! কেমন লাগে মণ্ডপ?", german: "Schöne Puja! Wie gefällt dir der Pavillon?" },
        { id: "l104-d2", speaker: "learner", germanPhonetic: "**o**-scha-dha-ron! **ko**-to **pro**-dip!", bangla: "অসাধারণ! কত প্রদীপ!", german: "Großartig! So viele Lämpchen!", wrongReplies: ["l18-p1", "l46-p1"] },
        { id: "l104-d3", speaker: "anika", germanPhonetic: "**dhor**-mo **dschar** **dschar**, **ut**-schob **scho**-bar! **bo**-ro-di-ne **ah**-mar **ba**-scha-i **ah**-scho.", bangla: "ধর্ম যার যার, উৎসব সবার! বড়দিনে আমার বাসায় আসো।", german: "Jedem seine Religion, die Feste gehören allen! Komm an Weihnachten zu mir." },
        { id: "l104-d4", speaker: "learner", germanPhonetic: "**in**-scha-al-lah! **u**-po-har **ni**-je **ahsch**-bo.", bangla: "ইনশাআল্লাহ! উপহার নিয়ে আসবো।", german: "So Gott will! Ich bringe ein Geschenk mit.", wrongReplies: ["l13-p1", "l27-p2"] },
        { id: "l104-d5", speaker: "anika", germanPhonetic: "**ta**-ho-le **ah**-ge-i **bo**-li, **me**-ri **kris**-mas!", bangla: "তাহলে আগেই বলি, মেরি ক্রিসমাস!", german: "Dann sage ich es schon mal: Frohe Weihnachten!" },
      ],
    },
  },
  {
    kind: "boss",
    number: 105,
    title: "Ein Jahr voller Feste",
    situation: "Subah blättert mit dir durch das Fotoalbum des Jahres. Zu jedem Bild gehört ein Gruß.",
    dialogue: {
      scene: "Auf Subahs Sofa, ein dickes Fotoalbum auf dem Schoß",
      lines: [
        { id: "l105-d1", speaker: "subah", germanPhonetic: "**de**-kho, **e**-i-ta **po**-he-la **boi**-schakh! **ki** **bo**-lo **to**-khon?", bangla: "দেখো, এইটা পহেলা বৈশাখ! কী বলো তখন?", german: "Schau, das ist Pohela Boishakh! Was sagt man da?" },
        { id: "l105-d2", speaker: "learner", germanPhonetic: "**schu**-bho **no**-bo-bor-scho!", bangla: "শুভ নববর্ষ!", german: "Frohes neues Jahr!", wrongReplies: ["l102-p1", "l104-p2"] },
        { id: "l105-d3", speaker: "subah", germanPhonetic: "**thik**! **ar** **e**-i-ta **i**-der **tscho**-bi. **ah**-mi **sche**-ma-i **khat**-tschi.", bangla: "ঠিক! আর এইটা ঈদের ছবি। আমি সেমাই খাচ্ছি।", german: "Richtig! Und das ist ein Eid-Foto. Ich esse gerade Semai." },
        { id: "l105-d4", speaker: "learner", germanPhonetic: "**id** **mo**-ba-rok! **scha**-la-mi **pe**-je-tscho?", bangla: "ঈদ মোবারক! সালামি পেয়েছো?", german: "Gesegnetes Fest! Hast du Eid-Geld bekommen?", wrongReplies: ["l101-p2", "l104-p3"] },
        { id: "l105-d5", speaker: "subah", germanPhonetic: "**o**-nek! **ar** **e**-i-ta **scho**-lo-i **di**-schem-bor, **lal** **scho**-budsch **po**-ta-ka.", bangla: "অনেক! আর এইটা ষোলোই ডিসেম্বর, লাল সবুজ পতাকা।", german: "Jede Menge! Und das ist der 16. Dezember, die rot-grüne Fahne." },
        { id: "l105-d6", speaker: "learner", germanPhonetic: "**schu**-bho **bi**-dscho-i **di**-bosch!", bangla: "শুভ বিজয় দিবস!", german: "Einen schönen Tag des Sieges!", wrongReplies: ["l103-p1", "l104-p1"] },
        { id: "l105-d7", speaker: "subah", germanPhonetic: "**e**-i-ta **a**-ni-kar **ba**-scha-i, **bo**-ro-di-ne.", bangla: "এইটা আনিকার বাসায়, বড়দিনে।", german: "Das ist bei Anika, an Weihnachten." },
        { id: "l105-d8", speaker: "learner", germanPhonetic: "**me**-ri **kris**-mas! **ki** **schun**-dor **u**-po-har!", bangla: "মেরি ক্রিসমাস! কী সুন্দর উপহার!", german: "Frohe Weihnachten! Was für ein schönes Geschenk!" },
        { id: "l105-d9", speaker: "subah", germanPhonetic: "**ar** **e**-i-ta **ah**-mar **dschon**-mo-din!", bangla: "আর এইটা আমার জন্মদিন!", german: "Und das ist mein Geburtstag!" },
        { id: "l105-d10", speaker: "learner", germanPhonetic: "**schu**-bho **dschon**-mo-din! **ko**-to **bo**-ro **kek**!", bangla: "শুভ জন্মদিন! কত বড় কেক!", german: "Alles Gute zum Geburtstag! Was für ein großer Kuchen!" },
        { id: "l105-d11", speaker: "subah", germanPhonetic: "**ha** **ha**! **dhor**-mo **dschar** **dschar**, **ut**-schob **scho**-bar!", bangla: "হা হা! ধর্ম যার যার, উৎসব সবার!", german: "Haha! Jedem seine Religion, die Feste gehören allen!" },
        { id: "l105-d12", speaker: "learner", germanPhonetic: "**ah**-mi **schob** **ut**-scho-be **ahsch**-bo, **in**-scha-al-lah!", bangla: "আমি সব উৎসবে আসবো, ইনশাআল্লাহ!", german: "Ich komme zu allen Festen, so Gott will!" },
      ],
    },
  },
];
