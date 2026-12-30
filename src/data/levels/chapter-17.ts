import type { Level } from "../types.ts";

/**
 * Chapter 17: Am Strand von Cox’s Bazar II.
 *
 * Planning the trip, games on the beach, the animals on the village road, and the last evening by the sea.
 * Friends and children use "tumi".
 *
 * Phonetics: as in chapter 1.
 */
export const chapter17: Level[] = [
  {
    kind: "teach",
    number: 81,
    title: "Die Reise geht los",
    situation: "Morgen früh geht der Flug ans Meer. Heute Abend wird gepackt, und Shefa hat eine lange Liste.",
    words: [
      { id: "l81-w1", germanPhonetic: "**bi**-man", bangla: "বিমান", german: "Flugzeug", tip: "Die nationale Fluggesellschaft heißt danach: „Biman“.", register: "neutral" },
      { id: "l81-w2", germanPhonetic: "**bi**-man-bon-dor", bangla: "বিমানবন্দর", german: "Flughafen", literal: "Flugzeug-Hafen", tip: "Wie auf Deutsch: „Flug“ plus „Hafen“.", register: "neutral" },
      { id: "l81-w3", germanPhonetic: "**lontsch**", bangla: "লঞ্চ", german: "Fähre (Flussschiff)", tip: "Mehrstöckige Schiffe, auf denen man über Nacht in den Süden fährt.", register: "neutral" },
      { id: "l81-w4", germanPhonetic: "**pa**-har", bangla: "পাহাড়", german: "Berg / Hügel", tip: "Die grünen Hügel von Bandarban sind ein beliebtes Reiseziel.", register: "neutral" },
      { id: "l81-w5", germanPhonetic: "**dschat**-tra", bangla: "যাত্রা", german: "Reise / Fahrt", tip: "„Schu-bho dschat-tra“: Gute Reise!", register: "neutral" },
      { id: "l81-w6", germanPhonetic: "**ke**-me-ra", bangla: "ক্যামেরা", german: "Kamera", tip: "Oder einfach das Handy.", register: "neutral" },
      { id: "l81-w7", germanPhonetic: "**go**-tscha-o", bangla: "গোছাও", german: "pack ein! / räum auf!", tip: "Verwandt mit „go-tscha-no“, aufgeräumt.", register: "tumi" },
    ],
    phrases: [
      { id: "l81-p1", germanPhonetic: "**beg** **go**-tscha-o", bangla: "ব্যাগ গোছাও", german: "Pack die Tasche!", tip: "Am Abend vorher, nicht fünf Minuten vor dem Taxi.", register: "tumi" },
      { id: "l81-p2", germanPhonetic: "**bi**-man-bon-do-re **ko**-khon **dscha**-bo?", bangla: "বিমানবন্দরে কখন যাবো?", german: "Wann fahren wir zum Flughafen?", tip: "Plane den Stau ein!", register: "neutral", alsoCorrect: ["কখন বিমানবন্দরে যাবো"] },
      { id: "l81-p3", germanPhonetic: "**schu**-bho **dschat**-tra!", bangla: "শুভ যাত্রা!", german: "Gute Reise!", tip: "„Schu-bho“ kennst du von „Guten Morgen“.", register: "neutral" },
      { id: "l81-p4", germanPhonetic: "**ke**-me-ra **ni**-je-tscho?", bangla: "ক্যামেরা নিয়েছো?", german: "Hast du die Kamera dabei?", literal: "Kamera genommen-hast", tip: "„Ni-je-tscho“: Hast du genommen?", register: "tumi" },
    ],
    sentences: [
      { id: "l81-s1", germanPhonetic: "**am**-ra **lon**-tsche **bo**-ri-schal **dscha**-bo", bangla: "আমরা লঞ্চে বরিশাল যাবো", german: "Wir fahren mit der Fähre nach Barishal.", tip: "Eine Nacht auf dem Fluss, mit Tee an Deck.", register: "neutral", alsoCorrect: ["আমরা বরিশাল লঞ্চে যাবো"] },
      { id: "l81-s2", germanPhonetic: "**ban**-dor-ba-ne **o**-nek **pa**-har **ah**-tsche", bangla: "বান্দরবানে অনেক পাহাড় আছে", german: "In Bandarban gibt es viele Berge.", tip: "Dort ist es auch im Sommer angenehm kühl.", register: "neutral" },
      { id: "l81-s3", germanPhonetic: "**bi**-man **scho**-kal **tscho**-i-ta-i", bangla: "বিমান সকাল ছয়টায়", german: "Das Flugzeug geht um sechs Uhr morgens.", tip: "Also um drei aufstehen. Schlaf gut!", register: "neutral" },
    ],
    dialogue: {
      scene: "Am Abend vor der Reise, überall liegen Taschen",
      lines: [
        { id: "l81-d1", speaker: "shefa", germanPhonetic: "**kal**-ke **ah**-ma-der **dschat**-tra! **beg** **go**-tscha-o!", bangla: "কালকে আমাদের যাত্রা! ব্যাগ গোছাও!", german: "Morgen geht unsere Reise los! Pack die Tasche!" },
        { id: "l81-d2", speaker: "learner", germanPhonetic: "**at**-tscha! **bi**-man **ko**-i-ta-i?", bangla: "আচ্ছা! বিমান কয়টায়?", german: "Okay! Um wie viel Uhr geht der Flug?", wrongReplies: ["l27-p2", "l12-p4"] },
        { id: "l81-d3", speaker: "shefa", germanPhonetic: "**scho**-kal **tscho**-i-ta-i. **ke**-me-ra **ni**-je-tscho?", bangla: "সকাল ছয়টায়। ক্যামেরা নিয়েছো?", german: "Um sechs Uhr morgens. Hast du die Kamera dabei?" },
        { id: "l81-d4", speaker: "learner", germanPhonetic: "**hä**! **scha**-go-rer **tscho**-bi **tul**-bo!", bangla: "হ্যাঁ! সাগরের ছবি তুলবো!", german: "Ja! Ich mache Fotos vom Meer!", wrongReplies: ["l46-p1", "l23-p3"] },
        { id: "l81-d5", speaker: "tante", germanPhonetic: "**schu**-bho **dschat**-tra! **schab**-dha-ne **dsche**-o!", bangla: "শুভ যাত্রা! সাবধানে যেও!", german: "Gute Reise! Passt auf euch auf!" },
      ],
    },
  },
  {
    kind: "teach",
    number: 82,
    title: "Spiel am Strand",
    situation: "Meem will schwimmen, Muscheln sammeln und einen Drachen steigen lassen, und zwar alles gleichzeitig.",
    words: [
      { id: "l82-w1", germanPhonetic: "**scha**-tar", bangla: "সাঁতার", german: "Schwimmen", tip: "„Scha-tar ka-ta“: schwimmen. Wörtlich: Schwimmen schneiden.", register: "neutral" },
      { id: "l82-w2", germanPhonetic: "**dschi**-nuk", bangla: "ঝিনুক", german: "Muschel", tip: "Am Strand verkaufen Kinder Ketten aus Muscheln.", register: "neutral" },
      { id: "l82-w3", germanPhonetic: "**kak**-ra", bangla: "কাঁকড়া", german: "Krabbe", tip: "Die kleinen roten Krabben rennen seitwärts weg, sobald du kommst.", register: "neutral" },
      { id: "l82-w4", germanPhonetic: "**ghu**-ri", bangla: "ঘুড়ি", german: "Drachen (zum Steigenlassen)", tip: "Im Januar ist der Himmel über Alt-Dhaka voller „ghu-ri“.", register: "neutral" },
      { id: "l82-w5", germanPhonetic: "**ssan**-glahs", bangla: "সানগ্লাস", german: "Sonnenbrille", tip: "Vom englischen „sunglass“.", register: "neutral" },
      { id: "l82-w6", germanPhonetic: "**go**-bhir", bangla: "গভীর", german: "tief", tip: "Das Meer bei Cox’s Bazar wird schnell tief. Vorsicht!", register: "neutral" },
      { id: "l82-w7", germanPhonetic: "**bal**-ti", bangla: "বালতি", german: "Eimer", tip: "Kommt aus dem Portugiesischen „balde“.", register: "neutral" },
    ],
    phrases: [
      { id: "l82-p1", germanPhonetic: "**tscho**-lo **scha**-tar **ka**-ti", bangla: "চলো সাঁতার কাটি", german: "Komm, wir schwimmen!", tip: "Am besten bei den Rettungsschwimmern.", register: "tumi" },
      { id: "l82-p2", germanPhonetic: "**be**-schi **go**-bhi-re **dsche**-o **na**", bangla: "বেশি গভীরে যেও না", german: "Geh nicht zu tief rein.", tip: "Der Satz aller Mütter am Strand.", register: "tumi" },
      { id: "l82-p3", germanPhonetic: "**de**-kho, **ek**-ta **kak**-ra!", bangla: "দেখো, একটা কাঁকড়া!", german: "Schau, eine Krabbe!", tip: "Und schon ist sie wieder im Loch.", register: "tumi" },
      { id: "l82-p4", germanPhonetic: "**ghu**-ri **o**-ra-i!", bangla: "ঘুড়ি ওড়াই!", german: "Lass uns einen Drachen steigen lassen!", tip: "„O-ra-no“ heißt fliegen lassen.", register: "neutral" },
    ],
    sentences: [
      { id: "l82-s1", germanPhonetic: "**bat**-tscha-ra **bal**-ti-te **dschi**-nuk **rakh**-tsche", bangla: "বাচ্চারা বালতিতে ঝিনুক রাখছে", german: "Die Kinder sammeln Muscheln im Eimer.", tip: "„Rakh-tsche“: legen gerade hinein.", register: "neutral" },
      { id: "l82-s2", germanPhonetic: "**ro**-de **ssan**-glahs **tscha**-ra **dscha**-be **na**", bangla: "রোদে সানগ্লাস ছাড়া যাবে না", german: "In der Sonne geht es nicht ohne Sonnenbrille.", tip: "„Tscha-ra“ heißt „ohne“.", register: "neutral" },
      { id: "l82-s3", germanPhonetic: "**ah**-mi **bha**-lo **scha**-tar **pa**-ri **na**", bangla: "আমি ভালো সাঁতার পারি না", german: "Ich kann nicht gut schwimmen.", tip: "„Pa-ri na“: Ich kann nicht.", register: "neutral" },
    ],
    dialogue: {
      scene: "Am Strand, der Wind zerrt an einem Drachen",
      lines: [
        { id: "l82-d1", speaker: "meem", germanPhonetic: "**tscho**-lo **scha**-tar **ka**-ti!", bangla: "চলো সাঁতার কাটি!", german: "Komm, wir schwimmen!" },
        { id: "l82-d2", speaker: "learner", germanPhonetic: "**ah**-mi **bha**-lo **scha**-tar **pa**-ri **na**", bangla: "আমি ভালো সাঁতার পারি না", german: "Ich kann nicht gut schwimmen.", wrongReplies: ["l13-p1", "l29-p1"] },
        { id: "l82-d3", speaker: "meem", germanPhonetic: "**scho**-mosch-scha **na**-i! **be**-schi **go**-bhi-re **dscha**-bo **na**.", bangla: "সমস্যা নাই! বেশি গভীরে যাবো না।", german: "Kein Problem! Wir gehen nicht zu tief rein." },
        { id: "l82-d4", speaker: "meem", germanPhonetic: "**de**-kho, **ek**-ta **kak**-ra!", bangla: "দেখো, একটা কাঁকড়া!", german: "Schau, eine Krabbe!" },
        { id: "l82-d5", speaker: "learner", germanPhonetic: "**bah**! **tscho**-lo **dschi**-nuk **khu**-dschi!", bangla: "বাহ! চলো ঝিনুক খুঁজি!", german: "Toll! Komm, wir suchen Muscheln!", wrongReplies: ["l27-p2", "l46-p1"] },
        { id: "l82-d6", speaker: "meem", germanPhonetic: "**po**-re **ghu**-ri **o**-ra-i!", bangla: "পরে ঘুড়ি ওড়াই!", german: "Und danach lassen wir den Drachen steigen!" },
      ],
    },
  },
  {
    kind: "teach",
    number: 83,
    title: "Tiere am Wegesrand",
    situation: "Auf der Dorfstraße hinter dem Strand ist mehr los als im Zoo. Und alle Tiere haben Vorfahrt.",
    words: [
      { id: "l83-w1", germanPhonetic: "**go**-ru", bangla: "গরু", german: "Kuh", tip: "Kühe gehen hier, wohin sie wollen. Auch mitten auf der Straße.", register: "neutral" },
      { id: "l83-w2", germanPhonetic: "**tscha**-gol", bangla: "ছাগল", german: "Ziege", tip: "Fressen alles. Wirklich alles.", register: "neutral" },
      { id: "l83-w3", germanPhonetic: "**ku**-kur", bangla: "কুকুর", german: "Hund", tip: "Die Straßenhunde sind meist freundlich und sehr müde.", register: "neutral" },
      { id: "l83-w4", germanPhonetic: "**hahs**", bangla: "হাঁস", german: "Ente", tip: "Das „a“ klingt durch die Nase, als würde die Ente es sagen.", register: "neutral" },
      { id: "l83-w5", germanPhonetic: "**ba**-nor", bangla: "বানর", german: "Affe", tip: "In manchen Gegenden klauen Affen Handys und Bananen.", register: "neutral" },
      { id: "l83-w6", germanPhonetic: "**ho**-rin", bangla: "হরিণ", german: "Hirsch / Reh", tip: "In den Sundarbans leben gefleckte Hirsche.", register: "neutral" },
      { id: "l83-w7", germanPhonetic: "**bagh**", bangla: "বাঘ", german: "Tiger", tip: "Der Königstiger ist das Nationaltier von Bangladesch.", register: "neutral" },
    ],
    phrases: [
      { id: "l83-p1", germanPhonetic: "**ras**-ta-i **go**-ru!", bangla: "রাস্তায় গরু!", german: "Eine Kuh auf der Straße!", tip: "Ein ganz normaler Satz auf dem Land.", register: "neutral" },
      { id: "l83-p2", germanPhonetic: "**ku**-kur-ta **kam**-ra-i?", bangla: "কুকুরটা কামড়ায়?", german: "Beißt der Hund?", tip: "Besser vorher fragen.", register: "neutral" },
      { id: "l83-p3", germanPhonetic: "**ba**-nor **kha**-bar **tschu**-ri **ko**-re-tsche", bangla: "বানর খাবার চুরি করেছে", german: "Der Affe hat das Essen geklaut.", tip: "„Tschu-ri“ heißt Diebstahl.", register: "neutral" },
      { id: "l83-p4", germanPhonetic: "**bagh** **dekh**-te **tscha**-i", bangla: "বাঘ দেখতে চাই", german: "Ich will einen Tiger sehen.", tip: "Viel Glück! Sie sind sehr scheu.", register: "neutral" },
    ],
    sentences: [
      { id: "l83-s1", germanPhonetic: "**schun**-dor-bo-ne **bagh** **ar** **ho**-rin **tha**-ke", bangla: "সুন্দরবনে বাঘ আর হরিণ থাকে", german: "In den Sundarbans leben Tiger und Hirsche.", tip: "Der größte Mangrovenwald der Welt.", register: "neutral" },
      { id: "l83-s2", germanPhonetic: "**pu**-ku-re **o**-nek **hahs**", bangla: "পুকুরে অনেক হাঁস", german: "Auf dem Teich sind viele Enten.", tip: "„Pu-kur“ heißt Teich. Fast jedes Dorf hat einen.", register: "neutral" },
      { id: "l83-s3", germanPhonetic: "**tscha**-gol-ta **ah**-mar **dschu**-ta **khat**-tsche!", bangla: "ছাগলটা আমার জুতা খাচ্ছে!", german: "Die Ziege frisst meinen Schuh!", tip: "Wie gesagt: alles.", register: "neutral" },
    ],
    dialogue: {
      scene: "Auf einer Dorfstraße hinter dem Strand",
      lines: [
        { id: "l83-d1", speaker: "alvi", germanPhonetic: "**schab**-dhan! **ras**-ta-i **go**-ru!", bangla: "সাবধান! রাস্তায় গরু!", german: "Vorsicht! Eine Kuh auf der Straße!" },
        { id: "l83-d2", speaker: "learner", germanPhonetic: "**ar** **tscha**-gol-o! **tscha**-gol-ta **ah**-mar **dschu**-ta **khat**-tsche!", bangla: "আর ছাগলও! ছাগলটা আমার জুতা খাচ্ছে!", german: "Und eine Ziege! Die Ziege frisst meinen Schuh!", wrongReplies: ["l31-p4", "l33-p1"] },
        { id: "l83-d3", speaker: "alvi", germanPhonetic: "**ha** **ha**! **de**-kho, **o**-i-kha-ne **ba**-nor!", bangla: "হা হা! দেখো, ওইখানে বানর!", german: "Haha! Schau, da drüben ist ein Affe!" },
        { id: "l83-d4", speaker: "learner", germanPhonetic: "**ar** **ku**-kur-ta **kam**-ra-i?", bangla: "আর কুকুরটা কামড়ায়?", german: "Und beißt der Hund?", wrongReplies: ["l13-p1", "l12-p4"] },
        { id: "l83-d5", speaker: "alvi", germanPhonetic: "**na**, **o** **khub** **bhod**-dro **ku**-kur!", bangla: "না, ও খুব ভদ্র কুকুর!", german: "Nein, das ist ein sehr braver Hund!" },
      ],
    },
  },
  {
    kind: "teach",
    number: 84,
    title: "Der letzte Abend",
    situation: "Der letzte Abend am Meer. Am Lagerfeuer werden alle ein bisschen still.",
    words: [
      { id: "l84-w1", germanPhonetic: "**bi**-da-i", bangla: "বিদায়", german: "Abschied", tip: "„Bi-da-i“ heißt auch die Abreise der Braut nach der Hochzeit.", register: "neutral" },
      { id: "l84-w2", germanPhonetic: "**sri**-ti", bangla: "স্মৃতি", german: "Erinnerung", tip: "Geschrieben mit „sm“, gesprochen fast wie „sri“.", register: "neutral" },
      { id: "l84-w3", germanPhonetic: "**bhor**", bangla: "ভোর", german: "Morgendämmerung", tip: "Die Zeit vor Sonnenaufgang, wenn der erste Gebetsruf kommt.", register: "neutral" },
      { id: "l84-w4", germanPhonetic: "**din**", bangla: "দিন", german: "Tag", tip: "„Di-ne“ kennst du: am Tag.", register: "neutral" },
      { id: "l84-w5", germanPhonetic: "**rat**", bangla: "রাত", german: "Nacht", tip: "Und „ra-te“ heißt: in der Nacht.", register: "neutral" },
      { id: "l84-w6", germanPhonetic: "**ta**-ra", bangla: "তারা", german: "Stern", tip: "Heißt auch „sie“ (Mehrzahl). Bei Sternen sieht man den Unterschied.", register: "neutral" },
      { id: "l84-w7", germanPhonetic: "**bo**-tschor", bangla: "বছর", german: "Jahr", tip: "„Po-rer bo-tschor“: nächstes Jahr.", register: "neutral" },
    ],
    phrases: [
      { id: "l84-p1", germanPhonetic: "**ki** **schun**-dor **rat**!", bangla: "কী সুন্দর রাত!", german: "Was für eine schöne Nacht!", tip: "„Ki“ am Anfang heißt hier „was für ein“.", register: "neutral" },
      { id: "l84-p2", germanPhonetic: "**ah**-ka-sche **ko**-to **ta**-ra!", bangla: "আকাশে কত তারা!", german: "So viele Sterne am Himmel!", tip: "Weit weg von der Stadt sieht man die Milchstraße.", register: "neutral" },
      { id: "l84-p3", germanPhonetic: "**e**-i **din**-gu-lo **bhul**-bo **na**", bangla: "এই দিনগুলো ভুলবো না", german: "Diese Tage vergesse ich nicht.", tip: "„Bhul-bo na“: Ich werde nicht vergessen.", register: "neutral" },
      { id: "l84-p4", germanPhonetic: "**ah**-bar **ahsch**-bo, **po**-rer **bo**-tschor", bangla: "আবার আসবো, পরের বছর", german: "Ich komme wieder, nächstes Jahr.", tip: "Ein Versprechen ans Meer.", register: "neutral", alsoCorrect: ["পরের বছর আবার আসবো"] },
    ],
    sentences: [
      { id: "l84-s1", germanPhonetic: "**bho**-re **scha**-gor **khub** **schan**-to", bangla: "ভোরে সাগর খুব শান্ত", german: "Im Morgengrauen ist das Meer ganz ruhig.", tip: "Früh aufstehen lohnt sich hier.", register: "neutral" },
      { id: "l84-s2", germanPhonetic: "**e**-i **tscho**-bi-gu-lo **schun**-dor **sri**-ti", bangla: "এই ছবিগুলো সুন্দর স্মৃতি", german: "Diese Fotos sind schöne Erinnerungen.", tip: "„-gu-lo“ macht die Mehrzahl.", register: "neutral" },
      { id: "l84-s3", germanPhonetic: "**bi**-da-i **bol**-te **kosch**-to **la**-ge", bangla: "বিদায় বলতে কষ্ট লাগে", german: "Abschied nehmen tut weh.", tip: "„Kosch-to la-ge“: Es fällt schwer.", register: "neutral" },
    ],
    dialogue: {
      scene: "Letzter Abend am Strand, ein Feuer knistert",
      lines: [
        { id: "l84-d1", speaker: "shefa", germanPhonetic: "**kal**-ke **am**-ra **tscho**-le **dscha**-bo.", bangla: "কালকে আমরা চলে যাবো।", german: "Morgen fahren wir zurück." },
        { id: "l84-d2", speaker: "learner", germanPhonetic: "**e**-i **din**-gu-lo **bhul**-bo **na**", bangla: "এই দিনগুলো ভুলবো না", german: "Diese Tage vergesse ich nicht.", wrongReplies: ["l13-p1", "l32-p3"] },
        { id: "l84-d3", speaker: "shefa", germanPhonetic: "**ah**-mi-o **na**. **de**-kho, **ah**-ka-sche **ko**-to **ta**-ra!", bangla: "আমিও না। দেখো, আকাশে কত তারা!", german: "Ich auch nicht. Schau, so viele Sterne!" },
        { id: "l84-d4", speaker: "learner", germanPhonetic: "**ki** **schun**-dor **rat**!", bangla: "কী সুন্দর রাত!", german: "Was für eine schöne Nacht!", wrongReplies: ["l27-p2", "l23-p3"] },
        { id: "l84-d5", speaker: "shefa", germanPhonetic: "**po**-rer **bo**-tschor **ah**-bar **ahsch**-bo, **in**-scha-al-lah!", bangla: "পরের বছর আবার আসবো, ইনশাআল্লাহ!", german: "Nächstes Jahr kommen wir wieder, so Gott will!" },
      ],
    },
  },
  {
    kind: "boss",
    number: 85,
    title: "Zurück nach Dhaka",
    situation: "Im Morgengrauen wird gepackt, ein letzter Blick aufs Meer, dann geht es zum Flughafen.",
    dialogue: {
      scene: "Vor dem Hotel, im Morgengrauen",
      lines: [
        { id: "l85-d1", speaker: "shefa", germanPhonetic: "**bhor** **ho**-je-tsche! **beg** **go**-tscha-o!", bangla: "ভোর হয়েছে! ব্যাগ গোছাও!", german: "Es dämmert! Pack die Tasche!" },
        { id: "l85-d2", speaker: "learner", germanPhonetic: "**at**-tscha! **ke**-me-ra **ko**-tha-i?", bangla: "আচ্ছা! ক্যামেরা কোথায়?", german: "Okay! Wo ist die Kamera?", wrongReplies: ["l12-p4", "l38-p4"] },
        { id: "l85-d3", speaker: "meem", germanPhonetic: "**e**-i-kha-ne! **kal**-ke **o**-nek **tscho**-bi **tu**-le-tscho.", bangla: "এইখানে! কালকে অনেক ছবি তুলেছো।", german: "Hier! Gestern hast du viele Fotos gemacht." },
        { id: "l85-d4", speaker: "alvi", germanPhonetic: "**ah**-re, **ek**-ta **kak**-ra! **ar** **o**-i-kha-ne **ku**-kur!", bangla: "আরে, একটা কাঁকড়া! আর ওইখানে কুকুর!", german: "Hey, eine Krabbe! Und da drüben ein Hund!" },
        { id: "l85-d5", speaker: "learner", germanPhonetic: "**bi**-da-i, **scha**-gor! **ah**-bar **ahsch**-bo!", bangla: "বিদায়, সাগর! আবার আসবো!", german: "Leb wohl, Meer! Ich komme wieder!", wrongReplies: ["l27-p2", "l26-p2"] },
        { id: "l85-d6", speaker: "shefa", germanPhonetic: "**bi**-man-bon-do-re **ko**-khon **dscha**-bo?", bangla: "বিমানবন্দরে কখন যাবো?", german: "Wann fahren wir zum Flughafen?" },
        { id: "l85-d7", speaker: "tante", germanPhonetic: "**dosch**-ta-i. **schab**-dha-ne **dsche**-o! **schu**-bho **dschat**-tra!", bangla: "দশটায়। সাবধানে যেও! শুভ যাত্রা!", german: "Um zehn. Passt auf euch auf! Gute Reise!" },
        { id: "l85-d8", speaker: "learner", germanPhonetic: "**dhon**-no-bad, **an**-ti! **e**-i **din**-gu-lo **bhul**-bo **na**.", bangla: "ধন্যবাদ, আন্টি! এই দিনগুলো ভুলবো না।", german: "Danke! Diese Tage vergesse ich nicht.", wrongReplies: ["l13-p1", "l46-p1"] },
        { id: "l85-d9", speaker: "meem", germanPhonetic: "**schun**-dor **sri**-ti! **po**-rer **bo**-tschor **ah**-bar!", bangla: "সুন্দর স্মৃতি! পরের বছর আবার!", german: "Schöne Erinnerungen! Nächstes Jahr wieder!" },
        { id: "l85-d10", speaker: "shefa", germanPhonetic: "**in**-scha-al-lah!", bangla: "ইনশাআল্লাহ!", german: "So Gott will!" },
      ],
    },
  },
];
