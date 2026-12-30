import type { Level } from "../types.ts";

/**
 * Chapter 12: Menschen & Gefühle II.
 *
 * What people are like, missing someone, arguing and making up, and the friend who keeps your secrets.
 * Friends use "tumi" throughout. The 7th word is a day of the week, "Woche" or "Monat".
 *
 * Phonetics: as in chapter 1.
 */
export const chapter12: Level[] = [
  {
    kind: "teach",
    number: 56,
    title: "Wie bist du so?",
    situation: "Auf dem Dach beschreiben sich die Freunde gegenseitig. Mit Augenzwinkern, versteht sich.",
    words: [
      { id: "l56-w1", germanPhonetic: "**bhod**-dro", bangla: "ভদ্র", german: "höflich / anständig", tip: "Das größte Lob, das eine Tante über dich sagen kann.", register: "neutral" },
      { id: "l56-w2", germanPhonetic: "**ra**-gi", bangla: "রাগী", german: "schnell wütend", tip: "Für Leute mit kurzer Zündschnur. Meist liebevoll gemeint.", register: "neutral" },
      { id: "l56-w3", germanPhonetic: "**la**-dschuk", bangla: "লাজুক", german: "schüchtern", tip: "Verwandt mit „lodsch-dscha“, Verlegenheit.", register: "neutral" },
      { id: "l56-w4", germanPhonetic: "**mo**-dschar", bangla: "মজার", german: "lustig", tip: "Von „mo-dscha“, Spaß. Ein „mo-dschar ma-nusch“ ist auf jeder Feier gern gesehen.", register: "neutral" },
      { id: "l56-w5", germanPhonetic: "**tschup**-tschap", bangla: "চুপচাপ", german: "still / ruhig (bei Menschen)", tip: "„Tschup“ heißt „psst“. Doppelt gesagt wird es zu einer Eigenschaft.", register: "neutral" },
      { id: "l56-w6", germanPhonetic: "**o**-losch", bangla: "অলস", german: "faul", tip: "Am Freitagnachmittag ist das ganze Land ein bisschen „o-losch“.", register: "neutral" },
      { id: "l56-w7", germanPhonetic: "**budh**-bar", bangla: "বুধবার", german: "Mittwoch", tip: "„Budh“ ist der Merkur.", register: "neutral" },
    ],
    phrases: [
      { id: "l56-p1", germanPhonetic: "**o** **khub** **mo**-dschar **ma**-nusch", bangla: "ও খুব মজার মানুষ", german: "Er (oder sie) ist ein sehr lustiger Mensch.", tip: "„O“ heißt „er“ und „sie“. Auf Bangla ist das ein und dasselbe Wort.", register: "neutral" },
      { id: "l56-p2", germanPhonetic: "**e**-to **la**-dschuk **ke**-no?", bangla: "এত লাজুক কেন?", german: "Warum so schüchtern?", tip: "Mit einem Lächeln gesagt, taut jeder auf.", register: "neutral", alsoCorrect: ["কেন এত লাজুক"] },
      { id: "l56-p3", germanPhonetic: "**ah**-mi **ek**-tu **o**-losch", bangla: "আমি একটু অলস", german: "Ich bin ein bisschen faul.", tip: "Ehrlichkeit kommt gut an. Besonders vor dem Mittagsschlaf.", register: "neutral" },
      { id: "l56-p4", germanPhonetic: "**tu**-mi **khub** **bhod**-dro", bangla: "তুমি খুব ভদ্র", german: "Du bist sehr höflich.", tip: "Ein echtes Kompliment. Gut für Gastgeber und Schwiegereltern.", register: "tumi" },
    ],
    sentences: [
      { id: "l56-s1", germanPhonetic: "**ssad**-man **tschup**-tschap, **kin**-tu **khub** **mo**-dschar", bangla: "সাদমান চুপচাপ, কিন্তু খুব মজার", german: "Sadman ist still, aber sehr lustig.", tip: "Stille Wasser sind tief. Und manchmal sehr witzig.", register: "neutral" },
      { id: "l56-s2", germanPhonetic: "**budh**-bar **ah**-mi **o**-losch **tha**-ki", bangla: "বুধবার আমি অলস থাকি", german: "Mittwochs bin ich faul.", tip: "„Tha-ki“ heißt hier „bin (meistens)“.", register: "neutral", alsoCorrect: ["আমি বুধবার অলস থাকি"] },
      { id: "l56-s3", germanPhonetic: "**ra**-gi **ma**-nusch **ah**-mar **bha**-lo **la**-ge **na**", bangla: "রাগী মানুষ আমার ভালো লাগে না", german: "Jähzornige Menschen mag ich nicht.", tip: "„Bha-lo la-ge na“ heißt „gefällt mir nicht“.", register: "neutral" },
    ],
    dialogue: {
      scene: "Auf dem Dach, die Sonne geht unter",
      lines: [
        { id: "l56-d1", speaker: "fahim", germanPhonetic: "**ssad**-man **khub** **tschup**-tschap, **ta**-i **na**?", bangla: "সাদমান খুব চুপচাপ, তাই না?", german: "Sadman ist sehr still, oder?" },
        { id: "l56-d2", speaker: "learner", germanPhonetic: "**hä**, **kin**-tu **o** **khub** **mo**-dschar **ma**-nusch", bangla: "হ্যাঁ, কিন্তু ও খুব মজার মানুষ", german: "Ja, aber er ist ein sehr lustiger Mensch.", wrongReplies: ["l29-p1", "l23-p3"] },
        { id: "l56-d3", speaker: "sadman", germanPhonetic: "**dhon**-no-bad! **fa**-him **ek**-tu **o**-losch.", bangla: "ধন্যবাদ! ফাহিম একটু অলস।", german: "Danke! Fahim ist ein bisschen faul." },
        { id: "l56-d4", speaker: "fahim", germanPhonetic: "**ah**-re! **ah**-mi **o**-losch **na**!", bangla: "আরে! আমি অলস না!", german: "Hey! Ich bin nicht faul!" },
        { id: "l56-d5", speaker: "learner", germanPhonetic: "**e**-to **ra**-gi **ke**-no?", bangla: "এত রাগী কেন?", german: "Warum gleich so wütend?", wrongReplies: ["l33-p1", "l18-p1"] },
        { id: "l56-d6", speaker: "sadman", germanPhonetic: "**thik**! **fa**-him **khub** **bhod**-dro.", bangla: "ঠিক! ফাহিম খুব ভদ্র।", german: "Genau! Fahim ist sehr höflich." },
      ],
    },
  },
  {
    kind: "teach",
    number: 57,
    title: "Liebe und Sehnsucht",
    situation: "Anika wohnt jetzt weit weg. Am Telefon merkt ihr beide, wie sehr ihr euch fehlt.",
    words: [
      { id: "l57-w1", germanPhonetic: "**bha**-lo-ba-scha", bangla: "ভালোবাসা", german: "Liebe", literal: "gut-Wohnen", tip: "Steckt „bha-lo“ drin, gut. Liebe ist, wenn sich alles gut anfühlt.", register: "neutral" },
      { id: "l57-w2", germanPhonetic: "**miss**", bangla: "মিস", german: "vermissen (mit „ko-ri“)", tip: "Vom englischen „miss“. „Miss ko-ri“ heißt „ich vermisse“.", register: "neutral" },
      { id: "l57-w3", germanPhonetic: "**schop**-no", bangla: "স্বপ্ন", german: "Traum", tip: "Für Träume in der Nacht und für große Pläne.", register: "neutral" },
      { id: "l57-w4", germanPhonetic: "**ah**-dor", bangla: "আদর", german: "Zuneigung / Zärtlichkeit", tip: "Was Omas den Enkeln geben: Wangenkneifen, Extra-Süßes, Kopfstreicheln.", register: "neutral" },
      { id: "l57-w5", germanPhonetic: "**duk**-kho", bangla: "দুঃখ", german: "Kummer / Traurigkeit", tip: "Das Gegenteil von „khu-schi“.", register: "neutral" },
      { id: "l57-w6", germanPhonetic: "**e**-ka", bangla: "একা", german: "allein", tip: "Steckt „ek“ drin, eins. Allein ist man eben zu einem.", register: "neutral" },
      { id: "l57-w7", germanPhonetic: "**bri**-hosch-po-ti-bar", bangla: "বৃহস্পতিবার", german: "Donnerstag", tip: "Der längste Wochentag, zumindest beim Sprechen. „Bri-hosch-po-ti“ ist der Jupiter.", register: "neutral" },
    ],
    phrases: [
      { id: "l57-p1", germanPhonetic: "**to**-ma-ke **khub** **miss** **ko**-ri", bangla: "তোমাকে খুব মিস করি", german: "Ich vermisse dich sehr.", tip: "Halb Englisch, halb Bangla, so spricht man in Dhaka.", register: "tumi", alsoCorrect: ["খুব মিস করি তোমাকে"] },
      { id: "l57-p2", germanPhonetic: "**ah**-mar **e**-ka **lag**-tsche", bangla: "আমার একা লাগছে", german: "Ich fühle mich allein.", literal: "mir allein fühlt sich an", tip: "Gefühle „fühlen sich für dich an“: „ah-mar … lag-tsche“.", register: "neutral" },
      { id: "l57-p3", germanPhonetic: "**duk**-kho **pe**-jo **na**", bangla: "দুঃখ পেয়ো না", german: "Sei nicht traurig.", literal: "Kummer bekomm nicht", tip: "Wörtlich „Bekomm keinen Kummer“. Dazu eine Umarmung.", register: "tumi" },
      { id: "l57-p4", germanPhonetic: "**schop**-ne **dekh**-lam", bangla: "স্বপ্নে দেখলাম", german: "Ich habe davon geträumt.", literal: "im Traum sah ich", tip: "Auf Bangla „sieht“ man Träume.", register: "neutral" },
    ],
    sentences: [
      { id: "l57-s1", germanPhonetic: "**bri**-hosch-po-ti-bar **ah**-mi **to**-ma-ke **fon** **kor**-bo", bangla: "বৃহস্পতিবার আমি তোমাকে ফোন করবো", german: "Am Donnerstag rufe ich dich an.", tip: "„Fon ko-ra“ heißt „anrufen“.", register: "tumi", alsoCorrect: ["আমি বৃহস্পতিবার তোমাকে ফোন করবো"] },
      { id: "l57-s2", germanPhonetic: "**ma**-jer **ah**-dor **schob**-tsche-je **schun**-dor", bangla: "মায়ের আদর সবচেয়ে সুন্দর", german: "Die Zärtlichkeit einer Mutter ist das Schönste.", tip: "Da ist sich ganz Bangladesch einig.", register: "neutral" },
      { id: "l57-s3", germanPhonetic: "**bha**-lo-ba-scha **di**-je **schob** **ho**-i", bangla: "ভালোবাসা দিয়ে সব হয়", german: "Mit Liebe geht alles.", tip: "„Ho-i“ heißt „wird“ oder „geht“.", register: "neutral" },
    ],
    dialogue: {
      scene: "Videoanruf am Abend, Anika ist weit weg",
      lines: [
        { id: "l57-d1", speaker: "anika", germanPhonetic: "**he**-lo! **to**-ma-ke **khub** **miss** **ko**-ri!", bangla: "হ্যালো! তোমাকে খুব মিস করি!", german: "Hallo! Ich vermisse dich sehr!" },
        { id: "l57-d2", speaker: "learner", germanPhonetic: "**ah**-mi-o! **ah**-mar **e**-ka **lag**-tsche.", bangla: "আমিও! আমার একা লাগছে।", german: "Ich dich auch! Ich fühle mich allein.", wrongReplies: ["l13-p1", "l32-p3"] },
        { id: "l57-d3", speaker: "anika", germanPhonetic: "**duk**-kho **pe**-jo **na**. **bri**-hosch-po-ti-bar **dha**-ka-i **ahsch**-bo!", bangla: "দুঃখ পেয়ো না। বৃহস্পতিবার ঢাকায় আসবো!", german: "Sei nicht traurig. Am Donnerstag komme ich nach Dhaka!" },
        { id: "l57-d4", speaker: "learner", germanPhonetic: "**schot**-ti? **khub** **khu**-schi!", bangla: "সত্যি? খুব খুশি!", german: "Echt? Ich freue mich so!", wrongReplies: ["l27-p2", "l12-p4"] },
        { id: "l57-d5", speaker: "anika", germanPhonetic: "**ra**-te **to**-ma-ke **schop**-ne **dekh**-lam!", bangla: "রাতে তোমাকে স্বপ্নে দেখলাম!", german: "Heute Nacht habe ich von dir geträumt!" },
      ],
    },
  },
  {
    kind: "teach",
    number: 58,
    title: "Streit und Versöhnung",
    situation: "Fahim und Tanvir reden seit einer Woche nicht miteinander. Du hilfst ihnen, sich wieder zu vertragen.",
    words: [
      { id: "l58-w1", germanPhonetic: "**rag**", bangla: "রাগ", german: "Wut", tip: "„Rag ko-ro na“: Sei nicht böse. Hilft fast immer.", register: "neutral" },
      { id: "l58-w2", germanPhonetic: "**dschog**-ra", bangla: "ঝগড়া", german: "Streit", tip: "Laut, kurz und schnell vergessen. Zumindest unter Freunden.", register: "neutral" },
      { id: "l58-w3", germanPhonetic: "**bhul**", bangla: "ভুল", german: "Fehler / falsch", tip: "„Bhul“ heißt auch „vergessen“. Daher: „bhul-bo na“, ich vergesse nicht.", register: "neutral" },
      { id: "l58-w4", germanPhonetic: "**maf**", bangla: "মাফ", german: "Verzeihung", tip: "„Maf ko-re da-o“: Verzeih mir. Ehrlicher als „sso-ri“.", register: "neutral" },
      { id: "l58-w5", germanPhonetic: "**mil**", bangla: "মিল", german: "Versöhnung / Einigkeit", tip: "„Mil ho-je ge-tsche“: Sie haben sich wieder vertragen.", register: "neutral" },
      { id: "l58-w6", germanPhonetic: "**ko**-tha", bangla: "কথা", german: "Worte / Gespräch", tip: "„Ko-tha bo-la“ heißt „reden“. Wörtlich: Worte sagen.", register: "neutral" },
      { id: "l58-w7", germanPhonetic: "**schop**-ta-ho", bangla: "সপ্তাহ", german: "Woche", tip: "Sieben Tage, von „schop-to“, sieben.", register: "neutral" },
    ],
    phrases: [
      { id: "l58-p1", germanPhonetic: "**ah**-mar **bhul** **ho**-je-tsche", bangla: "আমার ভুল হয়েছে", german: "Das war mein Fehler.", tip: "Der mutigste Satz in jeder Sprache.", register: "neutral" },
      { id: "l58-p2", germanPhonetic: "**maf** **ko**-re **da**-o", bangla: "মাফ করে দাও", german: "Verzeih mir.", tip: "Mit „ap-ni“ heißt es „maf ko-re den“.", register: "tumi" },
      { id: "l58-p3", germanPhonetic: "**rag** **ko**-ro **na**", bangla: "রাগ কোরো না", german: "Sei nicht böse.", tip: "Klingt wie „rag ko-ro“, mach Wut. Das „na“ am Ende dreht alles um.", register: "tumi" },
      { id: "l58-p4", germanPhonetic: "**tscho**-lo **ko**-tha **bo**-li", bangla: "চলো কথা বলি", german: "Lass uns reden.", tip: "Am besten mit Tee.", register: "tumi" },
    ],
    sentences: [
      { id: "l58-s1", germanPhonetic: "**o**-der **moddh**-dhe **dschog**-ra **ho**-je-tsche", bangla: "ওদের মধ্যে ঝগড়া হয়েছে", german: "Die beiden haben sich gestritten.", literal: "ihnen zwischen Streit ist geworden", tip: "„Moddh-dhe“ heißt „zwischen“.", register: "neutral" },
      { id: "l58-s2", germanPhonetic: "**ek** **schop**-ta-ho **ko**-tha **bo**-li-ni", bangla: "এক সপ্তাহ কথা বলিনি", german: "Wir haben eine Woche nicht geredet.", tip: "„-ni“ am Ende heißt „nicht (getan)“.", register: "neutral" },
      { id: "l58-s3", germanPhonetic: "**e**-khon **ah**-bar **mil** **ho**-je **ge**-tsche", bangla: "এখন আবার মিল হয়ে গেছে", german: "Jetzt haben sie sich wieder vertragen.", tip: "Ende gut, alles gut.", register: "neutral" },
    ],
    dialogue: {
      scene: "Auf der Treppe vor dem Haus. Fahim und Tanvir schauen in verschiedene Richtungen",
      lines: [
        { id: "l58-d1", speaker: "fahim", germanPhonetic: "**tan**-bhi-rer **scha**-the **dschog**-ra **ho**-je-tsche.", bangla: "তানভীরের সাথে ঝগড়া হয়েছে।", german: "Ich habe mich mit Tanvir gestritten." },
        { id: "l58-d2", speaker: "learner", germanPhonetic: "**ke**-no? **ki** **ho**-je-tsche?", bangla: "কেন? কী হয়েছে?", german: "Warum? Was ist passiert?", wrongReplies: ["l33-p1", "l32-p3"] },
        { id: "l58-d3", speaker: "tanvir", germanPhonetic: "**ah**-mar **bhul** **ho**-je-tsche. **fa**-him, **maf** **ko**-re **da**-o.", bangla: "আমার ভুল হয়েছে। ফাহিম, মাফ করে দাও।", german: "Das war mein Fehler. Fahim, verzeih mir." },
        { id: "l58-d4", speaker: "fahim", germanPhonetic: "**thik** **ah**-tsche, **ah**-mi-o **sso**-ri.", bangla: "ঠিক আছে, আমিও সরি।", german: "Schon gut, mir tut es auch leid." },
        { id: "l58-d5", speaker: "learner", germanPhonetic: "**tscho**-lo **ko**-tha **bo**-li, **tscha** **kha**-i!", bangla: "চলো কথা বলি, চা খাই!", german: "Lasst uns reden und Tee trinken!", wrongReplies: ["l27-p2", "l29-p1"] },
        { id: "l58-d6", speaker: "tanvir", germanPhonetic: "**hä**! **ah**-bar **mil**!", bangla: "হ্যাঁ! আবার মিল!", german: "Ja! Wieder versöhnt!" },
      ],
    },
  },
  {
    kind: "teach",
    number: 59,
    title: "Echte Freunde",
    situation: "Spätabends auf dem Dach flüstert Subah dir ein Geheimnis zu. Jetzt zeigt sich, was eine echte Freundschaft ist.",
    words: [
      { id: "l59-w1", germanPhonetic: "**dost**", bangla: "দোস্ত", german: "Kumpel / bester Freund", tip: "Lockerer als „bon-dhu“. Unter Freunden ruft man sich einfach „Dost!“ zu.", register: "neutral", similar: ["l44-w5"] },
      { id: "l59-w2", germanPhonetic: "**bisch**-schasch", bangla: "বিশ্বাস", german: "Vertrauen", tip: "Heißt auch „Glaube“. Ohne „bisch-schasch“ keine Freundschaft.", register: "neutral" },
      { id: "l59-w3", germanPhonetic: "**go**-pon", bangla: "গোপন", german: "geheim", tip: "„Go-pon ko-tha“ ist ein Geheimnis. Erzähl es bloß nicht der Tante!", register: "neutral" },
      { id: "l59-w4", germanPhonetic: "**pa**-sche", bangla: "পাশে", german: "an der Seite / daneben", tip: "Wer „pa-sche“ steht, hält zu dir.", register: "neutral" },
      { id: "l59-w5", germanPhonetic: "**schob**-scho-mo-i", bangla: "সবসময়", german: "immer", literal: "alle Zeit", tip: "„Schob“ (alle) plus „scho-mo-i“ (Zeit). Beides kennst du schon!", register: "neutral" },
      { id: "l59-w6", germanPhonetic: "**bon**-dhut-to", bangla: "বন্ধুত্ব", german: "Freundschaft", tip: "Aus „bon-dhu“, Freund, wird mit „-tto“ die Freundschaft.", register: "neutral" },
      { id: "l59-w7", germanPhonetic: "**mahs**", bangla: "মাস", german: "Monat", tip: "Nicht verwechseln mit „matsch“, dem Fisch!", register: "neutral" },
    ],
    phrases: [
      { id: "l59-p1", germanPhonetic: "**e**-i-ta **go**-pon **ko**-tha", bangla: "এইটা গোপন কথা", german: "Das ist ein Geheimnis.", tip: "Danach wird geflüstert.", register: "neutral" },
      { id: "l59-p2", germanPhonetic: "**ah**-mi **schob**-scho-mo-i **to**-mar **pa**-sche **ah**-tschi", bangla: "আমি সবসময় তোমার পাশে আছি", german: "Ich bin immer für dich da.", literal: "ich immer deine Seite-an bin", tip: "Ein Satz fürs Leben.", register: "tumi", alsoCorrect: ["আমি তোমার পাশে সবসময় আছি"] },
      { id: "l59-p3", germanPhonetic: "**to**-ma-ke **bisch**-schasch **ko**-ri", bangla: "তোমাকে বিশ্বাস করি", german: "Ich vertraue dir.", tip: "„Bisch-schasch ko-ri“: Ich glaube dir, ich vertraue dir.", register: "tumi", alsoCorrect: ["বিশ্বাস করি তোমাকে"] },
      { id: "l59-p4", germanPhonetic: "**ka**-u-ke **bol**-be **na**!", bangla: "কাউকে বলবে না!", german: "Sag es niemandem!", literal: "jemandem sagst nicht", tip: "Und dann weiß es bis morgen die halbe Nachbarschaft.", register: "tumi" },
    ],
    sentences: [
      { id: "l59-s1", germanPhonetic: "**ah**-ma-der **bon**-dhut-to **o**-nek **pu**-ran", bangla: "আমাদের বন্ধুত্ব অনেক পুরান", german: "Unsere Freundschaft ist schon sehr alt.", tip: "„Pu-ran“ kennst du von Alt-Dhaka.", register: "neutral" },
      { id: "l59-s2", germanPhonetic: "**pro**-ti **ma**-sche **am**-ra **ek**-scha-the **kha**-i", bangla: "প্রতি মাসে আমরা একসাথে খাই", german: "Jeden Monat essen wir zusammen.", tip: "„Pro-ti“ heißt „jeder“. Wie in „pro-ti-din“, jeden Tag.", register: "neutral", alsoCorrect: ["আমরা প্রতি মাসে একসাথে খাই"] },
      { id: "l59-s3", germanPhonetic: "**dost**, **tu**-mi **ah**-mar **schob**-tsche-je **bha**-lo **bon**-dhu", bangla: "দোস্ত, তুমি আমার সবচেয়ে ভালো বন্ধু", german: "Kumpel, du bist mein bester Freund.", tip: "„Schob-tsche-je bha-lo“: besser als alle, also der Beste.", register: "tumi" },
    ],
    dialogue: {
      scene: "Spätabends auf dem Dach, Subah flüstert",
      lines: [
        { id: "l59-d1", speaker: "subah", germanPhonetic: "**dost**, **e**-i-ta **go**-pon **ko**-tha.", bangla: "দোস্ত, এইটা গোপন কথা।", german: "Du, das ist ein Geheimnis." },
        { id: "l59-d2", speaker: "learner", germanPhonetic: "**at**-tscha, **bo**-lo!", bangla: "আচ্ছা, বলো!", german: "Okay, erzähl!", wrongReplies: ["l21-p4", "l31-p4"] },
        { id: "l59-d3", speaker: "subah", germanPhonetic: "**ah**-mi **dschar**-ma-ni-te **dscha**-bo, **por**-te!", bangla: "আমি জার্মানিতে যাবো, পড়তে!", german: "Ich gehe nach Deutschland, zum Studieren!" },
        { id: "l59-d4", speaker: "subah", germanPhonetic: "**ka**-u-ke **bol**-be **na**!", bangla: "কাউকে বলবে না!", german: "Sag es niemandem!" },
        { id: "l59-d5", speaker: "learner", germanPhonetic: "**na**, **na**! **ah**-mi **schob**-scho-mo-i **to**-mar **pa**-sche **ah**-tschi.", bangla: "না, না! আমি সবসময় তোমার পাশে আছি।", german: "Nein, nein! Ich bin immer für dich da.", wrongReplies: ["l12-p4", "l47-p1"] },
        { id: "l59-d6", speaker: "subah", germanPhonetic: "**to**-ma-ke **bisch**-schasch **ko**-ri, **dost**!", bangla: "তোমাকে বিশ্বাস করি, দোস্ত!", german: "Ich vertraue dir, Kumpel!" },
      ],
    },
  },
  {
    kind: "boss",
    number: 60,
    title: "Ein Abend unter Freunden",
    situation: "Alle sind wieder da, sogar Anika. Auf dem Dach wird gelacht, gestichelt, sich versöhnt und ein Geheimnis gelüftet.",
    dialogue: {
      scene: "Auf dem Dach, Lichterketten und Tee",
      lines: [
        { id: "l60-d1", speaker: "fahim", germanPhonetic: "**ah**-re, **scho**-ba-i **ah**-scho! **ahdsch**-ke **o**-nek **gol**-po **ho**-be!", bangla: "আরে, সবাই আসো! আজকে অনেক গল্প হবে!", german: "Hey, kommt alle! Heute wird viel erzählt!" },
        { id: "l60-d2", speaker: "anika", germanPhonetic: "{name}, **to**-ma-ke **khub** **miss** **ko**-re-tschi!", bangla: "{name}, তোমাকে খুব মিস করেছি!", german: "{name}, ich habe dich sehr vermisst!" },
        { id: "l60-d3", speaker: "learner", germanPhonetic: "**ah**-mi-o **to**-ma-ke **miss** **ko**-ri!", bangla: "আমিও তোমাকে মিস করি!", german: "Ich vermisse dich auch!", wrongReplies: ["l46-p1", "l23-p3"] },
        { id: "l60-d4", speaker: "sadman", germanPhonetic: "**fa**-him **ahdsch**-ke **ek**-tu **ra**-gi.", bangla: "ফাহিম আজকে একটু রাগী।", german: "Fahim ist heute ein bisschen gereizt." },
        { id: "l60-d5", speaker: "fahim", germanPhonetic: "**ah**-mi **ra**-gi **na**! **ah**-mi **bhod**-dro **ma**-nusch!", bangla: "আমি রাগী না! আমি ভদ্র মানুষ!", german: "Ich bin nicht gereizt! Ich bin ein höflicher Mensch!" },
        { id: "l60-d6", speaker: "learner", germanPhonetic: "**rag** **ko**-ro **na**, **dost**!", bangla: "রাগ কোরো না, দোস্ত!", german: "Sei nicht böse, Kumpel!", wrongReplies: ["l13-p1", "l27-p2"] },
        { id: "l60-d7", speaker: "sadman", germanPhonetic: "**ah**-mar **bhul** **ho**-je-tsche. **maf** **ko**-re **da**-o!", bangla: "আমার ভুল হয়েছে। মাফ করে দাও!", german: "Das war mein Fehler. Verzeih mir!" },
        { id: "l60-d8", speaker: "fahim", germanPhonetic: "**thik** **ah**-tsche! **tscho**-lo **ko**-tha **bo**-li.", bangla: "ঠিক আছে! চলো কথা বলি।", german: "Schon gut! Lass uns reden." },
        { id: "l60-d9", speaker: "subah", germanPhonetic: "**ah**-mi **ek**-ta **go**-pon **ko**-tha **bol**-bo …", bangla: "আমি একটা গোপন কথা বলবো …", german: "Ich erzähle euch ein Geheimnis …" },
        { id: "l60-d10", speaker: "learner", germanPhonetic: "**bo**-lo! **am**-ra **ka**-u-ke **bol**-bo **na**!", bangla: "বলো! আমরা কাউকে বলবো না!", german: "Erzähl! Wir sagen es niemandem!", wrongReplies: ["l29-p1", "l33-p1"] },
        { id: "l60-d11", speaker: "subah", germanPhonetic: "**ah**-mi **dschar**-ma-ni-te **dscha**-bo!", bangla: "আমি জার্মানিতে যাবো!", german: "Ich gehe nach Deutschland!" },
        { id: "l60-d12", speaker: "anika", germanPhonetic: "**bah**! **am**-ra **schob**-scho-mo-i **to**-mar **pa**-sche **ah**-tschi!", bangla: "বাহ! আমরা সবসময় তোমার পাশে আছি!", german: "Wow! Wir sind immer für dich da!" },
      ],
    },
  },
];
