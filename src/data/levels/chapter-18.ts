import type { Level } from "../types.ts";

/**
 * Chapter 18: Auf der Hochzeit II.
 *
 * A cousin of Shefa marries: the whole family, saris and bangles, the Holud night, and the day after.
 * Relatives and elders are addressed with "apni", cousins and friends with "tumi".
 *
 * Phonetics: as in chapter 1.
 */
export const chapter18: Level[] = [
  {
    kind: "teach",
    number: 86,
    title: "Die Verwandtschaft",
    situation: "Shefas Cousine heiratet, und Shefa stellt dir die halbe Familie vor. Für jede Tante gibt es ein eigenes Wort.",
    words: [
      { id: "l86-w1", germanPhonetic: "**o**-ti-thi", bangla: "অতিথি", german: "Gast", tip: "Ein Gast ist hier wie ein Segen. Deshalb gibt es immer viel zu essen.", register: "neutral" },
      { id: "l86-w2", germanPhonetic: "**at**-ti-o", bangla: "আত্মীয়", german: "Verwandte(r)", tip: "Auf einer Hochzeit sind es gern ein paar Hundert.", register: "neutral" },
      { id: "l86-w3", germanPhonetic: "**tscha**-tscha", bangla: "চাচা", german: "Onkel (Bruder des Vaters)", tip: "„Ma-ma“ ist der Bruder der Mutter, „tscha-tscha“ der Bruder des Vaters.", register: "neutral", similar: ["l11-w1"] },
      { id: "l86-w4", germanPhonetic: "**kha**-la", bangla: "খালা", german: "Tante (Schwester der Mutter)", tip: "Auch ältere Frauen, die man nicht kennt, nennt man „kha-la“.", register: "neutral", similar: ["l02-w2"] },
      { id: "l86-w5", germanPhonetic: "**fu**-fu", bangla: "ফুফু", german: "Tante (Schwester des Vaters)", tip: "Klingt lustig, ist aber eine Respektsperson.", register: "neutral", similar: ["l02-w2", "l86-w4"] },
      { id: "l86-w6", germanPhonetic: "**ma**-mi", bangla: "মামি", german: "Tante (Frau des Ma-ma)", tip: "Ma-ma plus „i“: seine Frau.", register: "neutral", similar: ["l02-w2", "l86-w4", "l86-w5"] },
      { id: "l86-w7", germanPhonetic: "**ka**-dschin", bangla: "কাজিন", german: "Cousin / Cousine", tip: "Vom Englischen. Cousins nennt man oft einfach Bruder und Schwester.", register: "neutral" },
    ],
    phrases: [
      { id: "l86-p1", germanPhonetic: "**u**-ni **ah**-mar **tscha**-tscha", bangla: "উনি আমার চাচা", german: "Das ist mein Onkel.", tip: "„U-ni“ ist das höfliche „er“ oder „sie“.", register: "neutral" },
      { id: "l86-p2", germanPhonetic: "**kha**-la, **ke**-mon **ah**-tschen?", bangla: "খালা, কেমন আছেন?", german: "Tante, wie geht es Ihnen?", tip: "Mit „ah-tschen“, nie mit „ah-tscho“.", register: "apni" },
      { id: "l86-p3", germanPhonetic: "**am**-ra **at**-ti-o", bangla: "আমরা আত্মীয়", german: "Wir sind verwandt.", tip: "Nach fünf Minuten Gespräch findet man fast immer eine Verbindung.", register: "neutral" },
      { id: "l86-p4", germanPhonetic: "**ko**-to **o**-ti-thi!", bangla: "কত অতিথি!", german: "So viele Gäste!", tip: "„Ko-to“ heißt hier „wie viele!“.", register: "neutral" },
    ],
    sentences: [
      { id: "l86-s1", germanPhonetic: "**bi**-je-te **patsch**-scho **o**-ti-thi **ahsch**-be", bangla: "বিয়েতে পাঁচশো অতিথি আসবে", german: "Zur Hochzeit kommen fünfhundert Gäste.", tip: "Eine mittelgroße Hochzeit.", register: "neutral" },
      { id: "l86-s2", germanPhonetic: "**ah**-mar **fu**-fu **ar** **ma**-mi **ek**-scha-the **ran**-na **kor**-tschen", bangla: "আমার ফুফু আর মামি একসাথে রান্না করছেন", german: "Meine Tanten kochen zusammen.", tip: "„Kor-tschen“: die höfliche Form von „sie machen gerade“.", register: "neutral" },
      { id: "l86-s3", germanPhonetic: "**ka**-dschin-ra **scho**-ba-i **natsch**-be", bangla: "কাজিনরা সবাই নাচবে", german: "Alle Cousins und Cousinen tanzen.", tip: "„-ra“ macht die Mehrzahl bei Menschen.", register: "neutral" },
    ],
    dialogue: {
      scene: "Vor dem Festzelt, überall Lichterketten",
      lines: [
        { id: "l86-d1", speaker: "shefa", germanPhonetic: "**e**-i-di-ke **ah**-scho! **u**-ni **ah**-mar **kha**-la.", bangla: "এইদিকে আসো! উনি আমার খালা।", german: "Komm her! Das ist meine Tante." },
        { id: "l86-d2", speaker: "learner", germanPhonetic: "**as**-ssa-la-mu **a**-la-i-kum, **kha**-la! **ke**-mon **ah**-tschen?", bangla: "আসসালামু আলাইকুম, খালা! কেমন আছেন?", german: "Friede sei mit Ihnen! Wie geht es Ihnen?", wrongReplies: ["l46-p1", "l13-p1"] },
        { id: "l86-d3", speaker: "tante", germanPhonetic: "**o**-a-la-i-kum **as**-ssa-lam! **tu**-mi **sche**-far **bon**-dhu?", bangla: "ওয়ালাইকুম আসসালাম! তুমি শেফার বন্ধু?", german: "Und mit dir! Bist du Shefas Freund oder Freundin?" },
        { id: "l86-d4", speaker: "learner", germanPhonetic: "**dschi**, **ah**-mi {name}.", bangla: "জি, আমি {name}।", german: "Ja, ich bin {name}.", wrongReplies: ["l33-p1", "l31-p4"] },
        { id: "l86-d5", speaker: "shefa", germanPhonetic: "**ar** **u**-ni **ah**-mar **tscha**-tscha. **ahdsch**-ke **ko**-to **o**-ti-thi!", bangla: "আর উনি আমার চাচা। আজকে কত অতিথি!", german: "Und das ist mein Onkel. So viele Gäste heute!" },
      ],
    },
  },
  {
    kind: "teach",
    number: 87,
    title: "Sari, Panjabi und Armreifen",
    situation: "Im Ankleidezimmer machen sich alle fertig. Shaira hat eine klare Meinung zu deinem Outfit.",
    words: [
      { id: "l87-w1", germanPhonetic: "**scha**-ri", bangla: "শাড়ি", german: "Sari", tip: "Sechs Meter Stoff, ohne eine einzige Naht.", register: "neutral" },
      { id: "l87-w2", germanPhonetic: "**pan**-dscha-bi", bangla: "পাঞ্জাবি", german: "Panjabi (langes Hemd für Männer)", tip: "Wird zu Eid und auf Hochzeiten getragen, oft reich bestickt.", register: "neutral" },
      { id: "l87-w3", germanPhonetic: "**tschu**-ri", bangla: "চুড়ি", german: "Armreif", tip: "Aus Glas, bunt und klirrend. Man trägt viele auf einmal.", register: "neutral" },
      { id: "l87-w4", germanPhonetic: "**go**-e-na", bangla: "গয়না", german: "Schmuck", tip: "Ketten, Ohrringe, Nasenringe: Bei Hochzeiten wird alles getragen.", register: "neutral" },
      { id: "l87-w5", germanPhonetic: "**scho**-na", bangla: "সোনা", german: "Gold", tip: "Heißt auch „Schatz“. „Ah-mar scho-na“: mein Goldstück.", register: "neutral" },
      { id: "l87-w6", germanPhonetic: "**tip**", bangla: "টিপ", german: "Stirnpunkt (Schmuck)", tip: "Ein kleiner bunter Punkt auf der Stirn, passend zum Sari.", register: "neutral" },
      { id: "l87-w7", germanPhonetic: "**le**-heng-ga", bangla: "লেহেঙ্গা", german: "Lehenga (langer Rock mit Bluse)", tip: "Viele Bräute tragen heute Lehenga statt Sari.", register: "neutral" },
    ],
    phrases: [
      { id: "l87-p1", germanPhonetic: "**scha**-ri-ta **khub** **schun**-dor", bangla: "শাড়িটা খুব সুন্দর", german: "Der Sari ist sehr schön.", tip: "Danach erfährst du, wo und für wie viel er gekauft wurde.", register: "neutral" },
      { id: "l87-p2", germanPhonetic: "**pan**-dscha-bi-ta **to**-ma-ke **khub** **ma**-na-i", bangla: "পাঞ্জাবিটা তোমাকে খুব মানায়", german: "Die Panjabi steht dir sehr gut.", tip: "„Ma-na-i“ kennst du schon: es steht dir.", register: "tumi" },
      { id: "l87-p3", germanPhonetic: "**lal** **tschu**-ri **por**-bo", bangla: "লাল চুড়ি পরবো", german: "Ich trage rote Armreifen.", tip: "Rot ist die Farbe der Hochzeit.", register: "neutral" },
      { id: "l87-p4", germanPhonetic: "**tip**-ta **thik** **ah**-tsche?", bangla: "টিপটা ঠিক আছে?", german: "Sitzt der Punkt gerade?", tip: "Die wichtigste Frage vor dem Spiegel.", register: "neutral" },
    ],
    sentences: [
      { id: "l87-s1", germanPhonetic: "**bo**-u **scho**-nar **go**-e-na **po**-re-tsche", bangla: "বউ সোনার গয়না পরেছে", german: "Die Braut trägt Goldschmuck.", tip: "Oft ein Geschenk der Familie, über Generationen weitergegeben.", register: "neutral" },
      { id: "l87-s2", germanPhonetic: "**bi**-je-te **me**-je-ra **scha**-ri **ba** **le**-heng-ga **po**-re", bangla: "বিয়েতে মেয়েরা শাড়ি বা লেহেঙ্গা পরে", german: "Auf Hochzeiten tragen Frauen Sari oder Lehenga.", tip: "„Ba“ heißt „oder“.", register: "neutral" },
      { id: "l87-s3", germanPhonetic: "**ah**-mi **pro**-thom **pan**-dscha-bi **por**-tschi", bangla: "আমি প্রথম পাঞ্জাবি পরছি", german: "Ich trage zum ersten Mal eine Panjabi.", tip: "„Pro-thom“ heißt „zum ersten Mal“ oder „erste“.", register: "neutral" },
    ],
    dialogue: {
      scene: "Im Ankleidezimmer, alle machen sich fertig",
      lines: [
        { id: "l87-d1", speaker: "shaira", germanPhonetic: "**tu**-mi **ki** **por**-be? **lal** **na** **ho**-lud?", bangla: "তুমি কী পরবে? লাল না হলুদ?", german: "Was ziehst du an? Rot oder Gelb?" },
        { id: "l87-d2", speaker: "learner", germanPhonetic: "**dscha**-ni **na**! **tu**-mi **bo**-lo.", bangla: "জানি না! তুমি বলো।", german: "Weiß nicht! Sag du.", wrongReplies: ["l27-p2", "l12-p4"] },
        { id: "l87-d3", speaker: "shaira", germanPhonetic: "**lal**! **ar** **e**-i **tschu**-ri-gu-lo **na**-o.", bangla: "লাল! আর এই চুড়িগুলো নাও।", german: "Rot! Und nimm diese Armreifen." },
        { id: "l87-d4", speaker: "afra", germanPhonetic: "**ah**-pu, **tip**-ta **thik** **ah**-tsche?", bangla: "আপু, টিপটা ঠিক আছে?", german: "Große Schwester, sitzt der Punkt gerade?" },
        { id: "l87-d5", speaker: "learner", germanPhonetic: "**hä**, **ek**-dom **thik**! **khub** **schun**-dor!", bangla: "হ্যাঁ, একদম ঠিক! খুব সুন্দর!", german: "Ja, genau richtig! Sehr schön!", wrongReplies: ["l13-p1", "l29-p1"] },
      ],
    },
  },
  {
    kind: "teach",
    number: 88,
    title: "Die Holud-Nacht",
    situation: "Vor der Hochzeit ist die Holud-Feier: alles in Gelb, Trommeln, Tanz und Feuerwerk bis spät in die Nacht.",
    words: [
      { id: "l88-w1", germanPhonetic: "**dhol**", bangla: "ঢোল", german: "Trommel", tip: "Ohne „dhol“ keine Feier. Die Nachbarn wissen Bescheid.", register: "neutral" },
      { id: "l88-w2", germanPhonetic: "**ba**-dschi", bangla: "বাজি", german: "Feuerwerk", tip: "Heißt auch „Wette“. Bei Hochzeiten ist es aber das Feuerwerk.", register: "neutral" },
      { id: "l88-w3", germanPhonetic: "**schadsch**", bangla: "সাজ", german: "Zurechtmachen / Aufmachung", tip: "Braut-„schadsch“ dauert gern drei Stunden.", register: "neutral" },
      { id: "l88-w4", germanPhonetic: "**mek**-ap", bangla: "মেকআপ", german: "Make-up", tip: "Vom Englischen. Auf Hochzeiten tragen es viele.", register: "neutral" },
      { id: "l88-w5", germanPhonetic: "**ut**-schob", bangla: "উৎসব", german: "Fest", tip: "Eid, Pohela Boishakh, Hochzeit: Feste gibt es viele.", register: "neutral" },
      { id: "l88-w6", germanPhonetic: "**ah**-non-do", bangla: "আনন্দ", german: "Freude", tip: "Ein Wort, das man auf jeder Feier hört.", register: "neutral" },
      { id: "l88-w7", germanPhonetic: "**schu**-bhet-tscha", bangla: "শুভেচ্ছা", german: "Glückwünsche", tip: "Steckt „schu-bho“ drin, gut und glücklich.", register: "neutral" },
    ],
    phrases: [
      { id: "l88-p1", germanPhonetic: "**dhol** **ba**-dscha-o!", bangla: "ঢোল বাজাও!", german: "Spiel die Trommel!", tip: "„Ba-dscha-o“: Spiel (ein Instrument).", register: "tumi" },
      { id: "l88-p2", germanPhonetic: "**ki** **ah**-non-do!", bangla: "কী আনন্দ!", german: "Was für eine Freude!", tip: "Mit leuchtenden Augen sagen.", register: "neutral" },
      { id: "l88-p3", germanPhonetic: "**to**-ma-ke **schu**-bhet-tscha!", bangla: "তোমাকে শুভেচ্ছা!", german: "Herzlichen Glückwunsch dir!", tip: "Für Braut, Bräutigam und jeden, der etwas geschafft hat.", register: "tumi" },
      { id: "l88-p4", germanPhonetic: "**mek**-ap **schesch**?", bangla: "মেকআপ শেষ?", german: "Ist das Make-up fertig?", tip: "Die Antwort ist immer: „Noch fünf Minuten.“", register: "neutral" },
    ],
    sentences: [
      { id: "l88-s1", germanPhonetic: "**ho**-lud **o**-nusch-tha-ne **scho**-ba-i **ho**-lud **po**-re", bangla: "হলুদ অনুষ্ঠানে সবাই হলুদ পরে", german: "Bei der Holud-Feier tragen alle Gelb.", tip: "„Ho-lud“ heißt Kurkuma und Gelb. Die Braut wird damit eingerieben.", register: "neutral" },
      { id: "l88-s2", germanPhonetic: "**ra**-te **ah**-ka-sche **ba**-dschi **fut**-tsche", bangla: "রাতে আকাশে বাজি ফুটছে", german: "Nachts knallt Feuerwerk am Himmel.", tip: "„Fut-tsche“: es platzt, es blüht auf.", register: "neutral" },
      { id: "l88-s3", germanPhonetic: "**bi**-je **bang**-la-de-scher **schob**-tsche-je **bo**-ro **ut**-schob", bangla: "বিয়ে বাংলাদেশের সবচেয়ে বড় উৎসব", german: "Die Hochzeit ist das größte Fest in Bangladesch.", tip: "Und sie dauert gern eine ganze Woche.", register: "neutral" },
    ],
    dialogue: {
      scene: "Holud-Feier im Hof, alles ist gelb",
      lines: [
        { id: "l88-d1", speaker: "tanvir", germanPhonetic: "**dhol** **ba**-dscha-o! **tscho**-lo **na**-tschi!", bangla: "ঢোল বাজাও! চলো নাচি!", german: "Trommel! Komm, wir tanzen!" },
        { id: "l88-d2", speaker: "learner", germanPhonetic: "**ki** **ah**-non-do!", bangla: "কী আনন্দ!", german: "Was für eine Freude!", wrongReplies: ["l33-p1", "l23-p3"] },
        { id: "l88-d3", speaker: "anika", germanPhonetic: "**bo**-u **ahsch**-tsche! **scho**-ba-i **ah**-scho!", bangla: "বউ আসছে! সবাই আসো!", german: "Die Braut kommt! Alle herkommen!" },
        { id: "l88-d4", speaker: "learner", germanPhonetic: "**bo**-u-ke **schu**-bhet-tscha!", bangla: "বউকে শুভেচ্ছা!", german: "Glückwünsche an die Braut!", wrongReplies: ["l27-p2", "l13-p1"] },
        { id: "l88-d5", speaker: "tanvir", germanPhonetic: "**de**-kho, **ah**-ka-sche **ba**-dschi!", bangla: "দেখো, আকাশে বাজি!", german: "Schau, Feuerwerk am Himmel!" },
      ],
    },
  },
  {
    kind: "teach",
    number: 89,
    title: "Der Tag danach",
    situation: "Die Feier ist vorbei. Beim Frühstück schaut die Familie Fotos an, und der neue Schwiegersohn wird verwöhnt.",
    words: [
      { id: "l89-w1", germanPhonetic: "**scho**-schur", bangla: "শ্বশুর", german: "Schwiegervater", tip: "Das Haus der Schwiegereltern heißt „scho-schur-ba-ri“.", register: "neutral" },
      { id: "l89-w2", germanPhonetic: "**scha**-schu-ri", bangla: "শাশুড়ি", german: "Schwiegermutter", tip: "Sie kocht für den neuen Schwiegersohn das Beste vom Besten.", register: "neutral" },
      { id: "l89-w3", germanPhonetic: "**schong**-schar", bangla: "সংসার", german: "Haushalt / Familienleben", tip: "„Schong-schar“ ist alles: Ehe, Kinder, Küche, Rechnungen.", register: "neutral" },
      { id: "l89-w4", germanPhonetic: "**dom**-po-ti", bangla: "দম্পতি", german: "Ehepaar", tip: "Ein förmliches Wort, steht oft auf Einladungskarten.", register: "neutral" },
      { id: "l89-w5", germanPhonetic: "**dscha**-ma-i", bangla: "জামাই", german: "Schwiegersohn / Ehemann", tip: "Der „dscha-ma-i“ wird bei Besuchen behandelt wie ein König.", register: "neutral" },
      { id: "l89-w6", germanPhonetic: "**el**-bam", bangla: "অ্যালবাম", german: "Fotoalbum", tip: "Hochzeitsalben sind hier dick wie Lexika.", register: "neutral" },
      { id: "l89-w7", germanPhonetic: "**ha**-ni-mun", bangla: "হানিমুন", german: "Flitterwochen", tip: "Beliebtestes Ziel: Cox’s Bazar. Kennst du schon!", register: "neutral" },
    ],
    phrases: [
      { id: "l89-p1", germanPhonetic: "**no**-tun **dscha**-ma-i **e**-sche-tsche!", bangla: "নতুন জামাই এসেছে!", german: "Der neue Schwiegersohn ist da!", tip: "Jetzt wird groß aufgetischt.", register: "neutral" },
      { id: "l89-p2", germanPhonetic: "**schu**-khi **dom**-po-ti", bangla: "সুখী দম্পতি", german: "ein glückliches Paar", tip: "„Schu-khi“ heißt glücklich.", register: "neutral" },
      { id: "l89-p3", germanPhonetic: "**ha**-ni-mu-ne **ko**-tha-i **dscha**-be?", bangla: "হানিমুনে কোথায় যাবে?", german: "Wohin geht ihr in die Flitterwochen?", tip: "Die neugierigste Frage auf jeder Hochzeit.", register: "tumi" },
      { id: "l89-p4", germanPhonetic: "**el**-bam-ta **de**-khi?", bangla: "অ্যালবামটা দেখি?", german: "Darf ich das Album sehen?", tip: "Zeit einplanen: Es hat 300 Seiten.", register: "neutral" },
    ],
    sentences: [
      { id: "l89-s1", germanPhonetic: "**scha**-schu-ri **no**-tun **bo**-u-ke **khub** **ah**-dor **ko**-ren", bangla: "শাশুড়ি নতুন বউকে খুব আদর করেন", german: "Die Schwiegermutter verwöhnt die neue Schwiegertochter sehr.", tip: "„Ah-dor ko-ra“: liebevoll umsorgen.", register: "neutral" },
      { id: "l89-s2", germanPhonetic: "**no**-tun **schong**-schar **schu**-ru **ho**-lo", bangla: "নতুন সংসার শুরু হলো", german: "Ein neues gemeinsames Leben hat begonnen.", tip: "„Schu-ru ho-lo“: hat angefangen.", register: "neutral" },
      { id: "l89-s3", germanPhonetic: "**scho**-schur **khub** **mo**-dschar **ma**-nusch", bangla: "শ্বশুর খুব মজার মানুষ", german: "Der Schwiegervater ist ein sehr lustiger Mensch.", tip: "Glück gehabt!", register: "neutral" },
    ],
    dialogue: {
      scene: "Am Tag nach der Hochzeit, alle sitzen um das Album",
      lines: [
        { id: "l89-d1", speaker: "shefa", germanPhonetic: "**el**-bam-ta **de**-kho! **ki** **schun**-dor **tscho**-bi!", bangla: "অ্যালবামটা দেখো! কী সুন্দর ছবি!", german: "Schau dir das Album an! So schöne Fotos!" },
        { id: "l89-d2", speaker: "learner", germanPhonetic: "**bah**! **schu**-khi **dom**-po-ti!", bangla: "বাহ! সুখী দম্পতি!", german: "Toll! Ein glückliches Paar!", wrongReplies: ["l46-p1", "l31-p4"] },
        { id: "l89-d3", speaker: "tante", germanPhonetic: "**no**-tun **dscha**-ma-i **khub** **bhod**-dro **tsche**-le.", bangla: "নতুন জামাই খুব ভদ্র ছেলে।", german: "Der neue Schwiegersohn ist ein sehr anständiger junger Mann." },
        { id: "l89-d4", speaker: "learner", germanPhonetic: "**ha**-ni-mu-ne **ko**-tha-i **dscha**-be?", bangla: "হানিমুনে কোথায় যাবে?", german: "Wohin geht’s in die Flitterwochen?", wrongReplies: ["l27-p2", "l32-p3"] },
        { id: "l89-d5", speaker: "shefa", germanPhonetic: "**koks**-ba-dscha-re! **ha** **ha**!", bangla: "কক্সবাজারে! হা হা!", german: "Nach Cox’s Bazar! Haha!" },
      ],
    },
  },
  {
    kind: "boss",
    number: 90,
    title: "Das große Fest",
    situation: "Der Hochzeitstag ist da: Verwandte, Schmuck, Trommeln und Feuerwerk. Und du bist mittendrin.",
    dialogue: {
      scene: "Im Festsaal, die Musik ist laut",
      lines: [
        { id: "l90-d1", speaker: "shefa", germanPhonetic: "**ahdsch**-ke **bi**-je! **scho**-ba-i **ah**-scho!", bangla: "আজকে বিয়ে! সবাই আসো!", german: "Heute ist die Hochzeit! Alle herkommen!" },
        { id: "l90-d2", speaker: "tante", germanPhonetic: "**ko**-to **o**-ti-thi! **ma**-scha-al-lah!", bangla: "কত অতিথি! মাশাআল্লাহ!", german: "So viele Gäste! Wunderbar!" },
        { id: "l90-d3", speaker: "learner", germanPhonetic: "**kha**-la, **ap**-nar **scha**-ri-ta **khub** **schun**-dor!", bangla: "খালা, আপনার শাড়িটা খুব সুন্দর!", german: "Tante, Ihr Sari ist sehr schön!", wrongReplies: ["l13-p1", "l12-p4"] },
        { id: "l90-d4", speaker: "tante", germanPhonetic: "**dhon**-no-bad! **to**-ma-ke-o **khub** **schun**-dor **lag**-tsche.", bangla: "ধন্যবাদ! তোমাকেও খুব সুন্দর লাগছে।", german: "Danke! Du siehst auch sehr schön aus." },
        { id: "l90-d5", speaker: "tanvir", germanPhonetic: "**dhol** **ba**-dscha-o! **bor** **e**-sche-tsche!", bangla: "ঢোল বাজাও! বর এসেছে!", german: "Trommeln! Der Bräutigam ist da!" },
        { id: "l90-d6", speaker: "learner", germanPhonetic: "**ki** **ah**-non-do! **bor**-ke **schu**-bhet-tscha!", bangla: "কী আনন্দ! বরকে শুভেচ্ছা!", german: "Was für eine Freude! Glückwünsche an den Bräutigam!", wrongReplies: ["l33-p1", "l29-p1"] },
        { id: "l90-d7", speaker: "anika", germanPhonetic: "**bo**-u **scho**-nar **go**-e-na **po**-re-tsche, **de**-kho!", bangla: "বউ সোনার গয়না পরেছে, দেখো!", german: "Die Braut trägt Goldschmuck, schau!" },
        { id: "l90-d8", speaker: "shefa", germanPhonetic: "**u**-ni **ah**-mar **tscha**-tscha, **ar** **u**-ni **ah**-mar **fu**-fu.", bangla: "উনি আমার চাচা, আর উনি আমার ফুফু।", german: "Das ist mein Onkel, und das ist meine Tante." },
        { id: "l90-d9", speaker: "learner", germanPhonetic: "**as**-ssa-la-mu **a**-la-i-kum! **ke**-mon **ah**-tschen?", bangla: "আসসালামু আলাইকুম! কেমন আছেন?", german: "Friede sei mit Ihnen! Wie geht es Ihnen?", wrongReplies: ["l46-p1", "l23-p3"] },
        { id: "l90-d10", speaker: "tante", germanPhonetic: "**kha**-o-ar **po**-re **ba**-dschi **ho**-be!", bangla: "খাওয়ার পরে বাজি হবে!", german: "Nach dem Essen gibt es Feuerwerk!" },
        { id: "l90-d11", speaker: "shefa", germanPhonetic: "**e**-i **din**-ta **schun**-dor **sri**-ti **ho**-je **thak**-be.", bangla: "এই দিনটা সুন্দর স্মৃতি হয়ে থাকবে।", german: "Dieser Tag bleibt eine schöne Erinnerung." },
      ],
    },
  },
];
