import type { Level } from "../types.ts";

/**
 * Chapter 23: Einkaufen mit Köpfchen.
 *
 * Comparing prices and brands, asking about discounts, telling varieties apart, and ordering groceries by phone.
 * Friends are addressed with "tumi", strangers and elders with "apni".
 *
 * Phonetics: as in chapter 1.
 */
export const chapter23: Level[] = [
  {
    kind: "teach",
    number: 111,
    title: "Original oder Kopie?",
    situation: "Mit Sadman im Einkaufszentrum: gleiche Uhr, drei Preise. Welche Marke taugt etwas?",
    words: [
      { id: "l111-w1", germanPhonetic: "**brend**", bangla: "ব্র্যান্ড", german: "Marke", tip: "Vom englischen „brand“.", register: "neutral" },
      { id: "l111-w2", germanPhonetic: "**schos**-ta", bangla: "সস্তা", german: "billig", tip: "Kann nett gemeint sein oder ein Warnzeichen.", register: "neutral" },
      { id: "l111-w3", germanPhonetic: "**man**", bangla: "মান", german: "Qualität", tip: "„Man bha-lo“: gute Qualität. Hat nichts mit einem Mann zu tun.", register: "neutral" },
      { id: "l111-w4", germanPhonetic: "**ah**-schol", bangla: "আসল", german: "echt / Original", tip: "Das Gegenteil von „no-kol“.", register: "neutral" },
      { id: "l111-w5", germanPhonetic: "**no**-kol", bangla: "নকল", german: "gefälscht / Kopie", tip: "Auch das Spicken in der Prüfung heißt „no-kol“.", register: "neutral" },
      { id: "l111-w6", germanPhonetic: "**tek**-scho-i", bangla: "টেকসই", german: "haltbar", tip: "Das, was man von Schuhen in der Regenzeit erwartet.", register: "neutral" },
      { id: "l111-w7", germanPhonetic: "**ge**-ran-ti", bangla: "গ্যারান্টি", german: "Garantie", tip: "Lass sie dir auf die Quittung schreiben.", register: "neutral" },
    ],
    phrases: [
      { id: "l111-p1", germanPhonetic: "**kon**-ta **schos**-ta?", bangla: "কোনটা সস্তা?", german: "Welches ist billiger?", tip: "„Kon-ta“: welches von mehreren.", register: "neutral" },
      { id: "l111-p2", germanPhonetic: "**e**-i-ta **kon** **brend**?", bangla: "এইটা কোন ব্র্যান্ড?", german: "Welche Marke ist das?", tip: "„Kon“: welcher, welche, welches.", register: "neutral" },
      { id: "l111-p3", germanPhonetic: "**e**-i-ta **ah**-schol **na** **no**-kol?", bangla: "এইটা আসল না নকল?", german: "Ist das echt oder gefälscht?", tip: "„Na“ zwischen zwei Wörtern heißt „oder“.", register: "neutral" },
      { id: "l111-p4", germanPhonetic: "**ge**-ran-ti **ah**-tsche?", bangla: "গ্যারান্টি আছে?", german: "Gibt es Garantie?", tip: "Vor dem Bezahlen fragen, nicht danach.", register: "neutral" },
    ],
    sentences: [
      { id: "l111-s1", germanPhonetic: "**e**-i **brend** **da**-mi, **kin**-tu **man** **bha**-lo", bangla: "এই ব্র্যান্ড দামি, কিন্তু মান ভালো", german: "Diese Marke ist teuer, aber die Qualität ist gut.", tip: "So klingt ein vernünftiger Vergleich.", register: "neutral" },
      { id: "l111-s2", germanPhonetic: "**schos**-ta **dschu**-ta **tek**-scho-i **na**", bangla: "সস্তা জুতা টেকসই না", german: "Billige Schuhe halten nicht lange.", tip: "„Na“ am Ende verneint den Satz.", register: "neutral" },
      { id: "l111-s3", germanPhonetic: "**o**-i **do**-ka-ne **dam** **ek**-tu **kom**", bangla: "ওই দোকানে দাম একটু কম", german: "In dem Laden dort ist es etwas günstiger.", tip: "Diesen Satz ruhig so sagen, dass der Verkäufer ihn hört.", register: "neutral" },
    ],
    dialogue: {
      scene: "Vor einem Schaufenster voller Armbanduhren",
      lines: [
        { id: "l111-d1", speaker: "sadman", germanPhonetic: "**de**-kho, **e**-i **gho**-ri **khub** **schos**-ta!", bangla: "দেখো, এই ঘড়ি খুব সস্তা!", german: "Schau, die Uhr ist sehr billig!" },
        { id: "l111-d2", speaker: "learner", germanPhonetic: "**e**-i-ta **ah**-schol **na** **no**-kol?", bangla: "এইটা আসল না নকল?", german: "Ist die echt oder gefälscht?", wrongReplies: ["l27-p2", "l21-p4"] },
        { id: "l111-d3", speaker: "sadman", germanPhonetic: "**mo**-ne **ho**-i **no**-kol. **bren**-der **nam** **bhul**!", bangla: "মনে হয় নকল। ব্র্যান্ডের নাম ভুল!", german: "Ich glaube, gefälscht. Der Markenname ist falsch!" },
        { id: "l111-d4", speaker: "learner", germanPhonetic: "**ta**-ho-le **o**-i-ta **ni**-bo. **da**-mi, **kin**-tu **ge**-ran-ti **ah**-tsche.", bangla: "তাহলে ওইটা নিবো। দামি, কিন্তু গ্যারান্টি আছে।", german: "Dann nehme ich die da. Teuer, aber mit Garantie.", wrongReplies: ["l12-p4", "l46-p1"] },
        { id: "l111-d5", speaker: "sadman", germanPhonetic: "**thik**! **man** **bha**-lo, **ar** **tek**-scho-i!", bangla: "ঠিক! মান ভালো, আর টেকসই!", german: "Richtig! Gute Qualität und haltbar!" },
      ],
    },
  },
  {
    kind: "teach",
    number: 112,
    title: "Gibt es Rabatt?",
    situation: "Schlussverkauf! Shaira hat Gutscheine dabei und rechnet schneller als jede Kasse.",
    words: [
      { id: "l112-w1", germanPhonetic: "**dis**-ka-unt", bangla: "ডিসকাউন্ট", german: "Rabatt", tip: "Vom englischen „discount“. Das feine Wort dafür ist „tschar“.", register: "neutral" },
      { id: "l112-w2", germanPhonetic: "**o**-far", bangla: "অফার", german: "Angebot", tip: "Vom englischen „offer“.", register: "neutral" },
      { id: "l112-w3", germanPhonetic: "**ku**-pon", bangla: "কুপন", german: "Gutschein", tip: "Fast wie das deutsche „Coupon“.", register: "neutral" },
      { id: "l112-w4", germanPhonetic: "**scho**-tang-scho", bangla: "শতাংশ", german: "Prozent", tip: "Wörtlich „Hundertstel“. Viele sagen auch „par-ssent“.", register: "neutral" },
      { id: "l112-w5", germanPhonetic: "**fri**", bangla: "ফ্রি", german: "gratis", tip: "Vom englischen „free“.", register: "neutral" },
      { id: "l112-w6", germanPhonetic: "**or**-dhek", bangla: "অর্ধেক", german: "Hälfte / halb", tip: "„Or-dhek dam“: halber Preis. Ein guter Startpunkt beim Handeln.", register: "neutral" },
      { id: "l112-w7", germanPhonetic: "**schi**-mi-to", bangla: "সীমিত", german: "begrenzt", tip: "Steht auf jedem Plakat: „schi-mi-to scho-mo-i“, nur für kurze Zeit.", register: "neutral" },
    ],
    phrases: [
      { id: "l112-p1", germanPhonetic: "**dis**-ka-unt **ah**-tsche?", bangla: "ডিসকাউন্ট আছে?", german: "Gibt es Rabatt?", tip: "Fragen kostet nichts.", register: "neutral" },
      { id: "l112-p2", germanPhonetic: "**du**-i-ta **ni**-le **ko**-to?", bangla: "দুইটা নিলে কত?", german: "Was kostet es, wenn ich zwei nehme?", tip: "„Ni-le“: wenn man nimmt.", register: "neutral" },
      { id: "l112-p3", germanPhonetic: "**ek**-ta **kin**-le **ek**-ta **fri**", bangla: "একটা কিনলে একটা ফ্রি", german: "Kauf eins, dann gibt es eins gratis.", tip: "„Kin-le“: wenn man kauft.", register: "neutral" },
      { id: "l112-p4", germanPhonetic: "**or**-dhek **da**-me **di**-ben?", bangla: "অর্ধেক দামে দিবেন?", german: "Geben Sie es mir zum halben Preis?", tip: "Mutig, aber einen Versuch wert.", register: "apni" },
    ],
    sentences: [
      { id: "l112-s1", germanPhonetic: "**ahdsch**-ke **schob** **scha**-ri-te **bisch** **scho**-tang-scho **dis**-ka-unt", bangla: "আজকে সব শাড়িতে বিশ শতাংশ ডিসকাউন্ট", german: "Heute gibt es zwanzig Prozent Rabatt auf alle Saris.", tip: "„Scha-ri-te“: auf Saris.", register: "neutral" },
      { id: "l112-s2", germanPhonetic: "**e**-i **ku**-pon **di**-le **dam** **or**-dhek", bangla: "এই কুপন দিলে দাম অর্ধেক", german: "Mit diesem Gutschein ist es halb so teuer.", tip: "„Di-le“: wenn man gibt.", register: "neutral" },
      { id: "l112-s3", germanPhonetic: "**o**-far-ta **schuk**-ro-bar **schesch** **ho**-be", bangla: "অফারটা শুক্রবার শেষ হবে", german: "Das Angebot endet am Freitag.", tip: "Freitag ist der große Einkaufstag.", register: "neutral" },
    ],
    dialogue: {
      scene: "Vor einem Kleiderladen, überall rote Schilder",
      lines: [
        { id: "l112-d1", speaker: "shaira", germanPhonetic: "**de**-kho, **o**-far! **ek**-ta **kin**-le **ek**-ta **fri**!", bangla: "দেখো, অফার! একটা কিনলে একটা ফ্রি!", german: "Schau, ein Angebot! Kauf eins, dann gibt es eins gratis!" },
        { id: "l112-d2", speaker: "learner", germanPhonetic: "**bah**! **scha**-ri-te **dis**-ka-unt **ah**-tsche?", bangla: "বাহ! শাড়িতে ডিসকাউন্ট আছে?", german: "Toll! Gibt es auf Saris auch Rabatt?", wrongReplies: ["l31-p4", "l27-p2"] },
        { id: "l112-d3", speaker: "shaira", germanPhonetic: "**hä**, **bisch** **scho**-tang-scho! **kin**-tu **o**-far **ahdsch**-ke **schesch**!", bangla: "হ্যাঁ, বিশ শতাংশ! কিন্তু অফার আজকে শেষ!", german: "Ja, zwanzig Prozent! Aber das Angebot endet heute!" },
        { id: "l112-d4", speaker: "learner", germanPhonetic: "**ah**-mar **ku**-pon **ah**-tsche. **ta**-ho-le **dam** **or**-dhek!", bangla: "আমার কুপন আছে। তাহলে দাম অর্ধেক!", german: "Ich habe einen Gutschein. Dann ist es halb so teuer!", wrongReplies: ["l46-p1", "l33-p1"] },
        { id: "l112-d5", speaker: "shaira", germanPhonetic: "**da**-run! **ta**-ra-ta-ri **tscho**-lo!", bangla: "দারুণ! তাড়াতাড়ি চলো!", german: "Super! Komm, schnell!" },
      ],
    },
  },
  {
    kind: "teach",
    number: 113,
    title: "Welche Sorte darf es sein?",
    situation: "Mangozeit auf dem Markt: süß, sauer, grün, gelb. Der Obsthändler erklärt dir geduldig jeden Unterschied.",
    words: [
      { id: "l113-w1", germanPhonetic: "**ro**-kom", bangla: "রকম", german: "Art / Sorte", tip: "„E-i ro-kom“: so eine Art. Hörst du ständig.", register: "neutral" },
      { id: "l113-w2", germanPhonetic: "**tschal**", bangla: "চাল", german: "Reis (ungekocht)", tip: "Gekocht heißt er „bhat“. Zwei Wörter, weil Reis so wichtig ist.", register: "neutral" },
      { id: "l113-w3", germanPhonetic: "**ka**-tscha", bangla: "কাঁচা", german: "roh / unreif", tip: "Grüne Mango mit Salz und Chili: „ka-tscha ahm“.", register: "neutral" },
      { id: "l113-w4", germanPhonetic: "**ba**-tscha-i", bangla: "বাছাই", german: "Auswahl", tip: "„Ba-tscha-i ko-ra“: aussuchen. Am Mangostand dauert das.", register: "neutral" },
      { id: "l113-w5", germanPhonetic: "**te**-to", bangla: "তেতো", german: "bitter", tip: "Wie die Bittergurke, die hier trotzdem alle essen.", register: "neutral" },
      { id: "l113-w6", germanPhonetic: "**kha**-ti", bangla: "খাঁটি", german: "rein / unverfälscht", tip: "Für Honig, Milch und Ghee. Das Gegenteil von „bhe-dschal“.", register: "neutral" },
      { id: "l113-w7", germanPhonetic: "**par**-thok-ko", bangla: "পার্থক্য", german: "Unterschied", tip: "Etwas förmlich, aber beim Vergleichen sehr nützlich.", register: "neutral" },
    ],
    phrases: [
      { id: "l113-p1", germanPhonetic: "**ko**-i **ro**-kom **ahm** **ah**-tsche?", bangla: "কয় রকম আম আছে?", german: "Wie viele Sorten Mango gibt es?", tip: "In Bangladesch gibt es Hunderte.", register: "neutral" },
      { id: "l113-p2", germanPhonetic: "**par**-thok-ko **ki**?", bangla: "পার্থক্য কী?", german: "Was ist der Unterschied?", tip: "Kurz und höflich genug für jeden Laden.", register: "neutral" },
      { id: "l113-p3", germanPhonetic: "**kon**-ta **be**-schi **misch**-ti?", bangla: "কোনটা বেশি মিষ্টি?", german: "Welche ist süßer?", tip: "„Be-schi“ vor dem Wort macht die Steigerung.", register: "neutral" },
      { id: "l113-p4", germanPhonetic: "**e**-i-ta **tok** **na** **misch**-ti?", bangla: "এইটা টক না মিষ্টি?", german: "Ist die sauer oder süß?", tip: "Oft darfst du einfach probieren.", register: "neutral" },
    ],
    sentences: [
      { id: "l113-s1", germanPhonetic: "**e**-i **tschal** **schos**-ta, **kin**-tu **o**-i **tschal** **be**-schi **bha**-lo", bangla: "এই চাল সস্তা, কিন্তু ওই চাল বেশি ভালো", german: "Dieser Reis ist billig, aber der andere ist besser.", tip: "„E-i“ und „o-i“: dieser hier, der da.", register: "neutral" },
      { id: "l113-s2", germanPhonetic: "**ka**-tscha **ahm** **tok**, **pa**-ka **ahm** **misch**-ti", bangla: "কাঁচা আম টক, পাকা আম মিষ্টি", german: "Unreife Mangos sind sauer, reife sind süß.", tip: "Vier Wörter fürs Leben.", register: "neutral" },
      { id: "l113-s3", germanPhonetic: "**kha**-ti **mo**-dhu **ek**-tu **da**-mi", bangla: "খাঁটি মধু একটু দামি", german: "Echter Honig ist etwas teurer.", tip: "Der beste kommt aus den Sundarbans.", register: "neutral" },
    ],
    dialogue: {
      scene: "Am Obststand, Mangos bis unter die Plane",
      lines: [
        { id: "l113-d1", speaker: "haendler", germanPhonetic: "**ah**-schen! **du**-i **ro**-kom **ahm** **ah**-tsche!", bangla: "আসেন! দুই রকম আম আছে!", german: "Kommen Sie! Es gibt zwei Sorten Mango!" },
        { id: "l113-d2", speaker: "learner", germanPhonetic: "**par**-thok-ko **ki**?", bangla: "পার্থক্য কী?", german: "Was ist der Unterschied?", wrongReplies: ["l46-p1", "l23-p3"] },
        { id: "l113-d3", speaker: "haendler", germanPhonetic: "**e**-i-ta **ka**-tscha, **tok**. **ar** **o**-i-ta **pa**-ka, **khub** **misch**-ti!", bangla: "এইটা কাঁচা, টক। আর ওইটা পাকা, খুব মিষ্টি!", german: "Die hier ist unreif und sauer. Und die da ist reif, sehr süß!" },
        { id: "l113-d4", speaker: "learner", germanPhonetic: "**pa**-ka **ah**-mer **ke**-dschi **ko**-to?", bangla: "পাকা আমের কেজি কত?", german: "Was kostet ein Kilo von den reifen?", wrongReplies: ["l27-p2", "l12-p4"] },
        { id: "l113-d5", speaker: "haendler", germanPhonetic: "**ek**-scho **ta**-ka. **mo**-dhur **mo**-to **misch**-ti!", bangla: "একশো টাকা। মধুর মতো মিষ্টি!", german: "Hundert Taka. Süß wie Honig!" },
      ],
    },
  },
  {
    kind: "teach",
    number: 114,
    title: "Einmal liefern, bitte",
    situation: "Es regnet in Strömen, der Kühlschrank ist leer. Zum Glück liefert der Laden an der Ecke.",
    words: [
      { id: "l114-w1", germanPhonetic: "**or**-dar", bangla: "অর্ডার", german: "Bestellung", tip: "„Or-dar de-o-a“: bestellen, wörtlich Bestellung geben.", register: "neutral" },
      { id: "l114-w2", germanPhonetic: "**de**-li-bha-ri", bangla: "ডেলিভারি", german: "Lieferung", tip: "In Dhaka kommt fast alles per Moped.", register: "neutral" },
      { id: "l114-w3", germanPhonetic: "**pe**-ket", bangla: "প্যাকেট", german: "Packung", tip: "Für Mehl, Kekse und Tee.", register: "neutral" },
      { id: "l114-w4", germanPhonetic: "**li**-tar", bangla: "লিটার", german: "Liter", tip: "Einfach wie auf Deutsch.", register: "neutral" },
      { id: "l114-w5", germanPhonetic: "**ha**-li", bangla: "হালি", german: "Vierer-Pack", tip: "Vier Stück. Eier und Bananen kauft man so, nicht zu zehnt.", register: "neutral" },
      { id: "l114-w6", germanPhonetic: "**ah**-ta", bangla: "আটা", german: "Mehl (Vollkorn)", tip: "Daraus werden Rutis. Weißes Mehl heißt „moi-da“.", register: "neutral" },
      { id: "l114-w7", germanPhonetic: "**do**-dschon", bangla: "ডজন", german: "Dutzend", tip: "Drei „ha-li“ sind ein „do-dschon“.", register: "neutral" },
    ],
    phrases: [
      { id: "l114-p1", germanPhonetic: "**ah**-mi **or**-dar **di**-te **tscha**-i", bangla: "আমি অর্ডার দিতে চাই", german: "Ich möchte etwas bestellen.", tip: "So fängt jeder Anruf im Laden an.", register: "neutral" },
      { id: "l114-p2", germanPhonetic: "**de**-li-bha-ri **ko**-khon **ahsch**-be?", bangla: "ডেলিভারি কখন আসবে?", german: "Wann kommt die Lieferung?", tip: "Die Antwort ist oft „pas mi-nit“, fünf Minuten.", register: "neutral" },
      { id: "l114-p3", germanPhonetic: "**ek** **ha**-li **dim** **den**", bangla: "এক হালি ডিম দেন", german: "Geben Sie mir vier Eier.", tip: "Zählt genau vier.", register: "apni" },
      { id: "l114-p4", germanPhonetic: "**du**-i **li**-tar **dudh** **lag**-be", bangla: "দুই লিটার দুধ লাগবে", german: "Ich brauche zwei Liter Milch.", tip: "„Lag-be“: wird gebraucht.", register: "neutral" },
    ],
    sentences: [
      { id: "l114-s1", germanPhonetic: "**du**-i **ke**-dschi **tschal** **ar** **ek** **pe**-ket **ah**-ta **den**", bangla: "দুই কেজি চাল আর এক প্যাকেট আটা দেন", german: "Geben Sie mir zwei Kilo Reis und eine Packung Mehl.", tip: "Menge zuerst, dann die Ware.", register: "apni" },
      { id: "l114-s2", germanPhonetic: "**de**-li-bha-ri **ahsch**-le **ta**-ka **di**-bo", bangla: "ডেলিভারি আসলে টাকা দিবো", german: "Ich bezahle, wenn die Lieferung kommt.", tip: "Bezahlen an der Tür ist hier ganz normal.", register: "neutral" },
      { id: "l114-s3", germanPhonetic: "**or**-da-re **ek** **do**-dschon **ko**-la **tschi**-lo", bangla: "অর্ডারে এক ডজন কলা ছিলো", german: "In der Bestellung war ein Dutzend Bananen.", tip: "Für den Fall, dass etwas fehlt.", register: "neutral" },
    ],
    dialogue: {
      scene: "Am Telefon, draußen prasselt der Regen",
      lines: [
        { id: "l114-d1", speaker: "haendler", germanPhonetic: "**as**-ssa-la-mu **a**-la-i-kum! **ki** **lag**-be?", bangla: "আসসালামু আলাইকুম! কী লাগবে?", german: "Friede sei mit dir! Was brauchen Sie?" },
        { id: "l114-d2", speaker: "learner", germanPhonetic: "**du**-i **ke**-dschi **tschal** **ar** **ek** **ha**-li **dim** **den**.", bangla: "দুই কেজি চাল আর এক হালি ডিম দেন।", german: "Geben Sie mir zwei Kilo Reis und vier Eier.", wrongReplies: ["l49-p1", "l29-p1"] },
        { id: "l114-d3", speaker: "haendler", germanPhonetic: "**thik** **ah**-tsche. **ar** **ki**-tschu?", bangla: "ঠিক আছে। আর কিছু?", german: "In Ordnung. Noch etwas?" },
        { id: "l114-d4", speaker: "learner", germanPhonetic: "**du**-i **li**-tar **dudh**. **de**-li-bha-ri **ko**-khon **ahsch**-be?", bangla: "দুই লিটার দুধ। ডেলিভারি কখন আসবে?", german: "Zwei Liter Milch. Wann kommt die Lieferung?", wrongReplies: ["l23-p3", "l27-p2"] },
        { id: "l114-d5", speaker: "haendler", germanPhonetic: "**bisch** **mi**-nit **po**-re! **thi**-ka-na-ta **me**-ssedsch **ko**-ren!", bangla: "বিশ মিনিট পরে! ঠিকানাটা মেসেজ করেন!", german: "In zwanzig Minuten! Schicken Sie mir die Adresse!" },
      ],
    },
  },
  {
    kind: "boss",
    number: 115,
    title: "Der Großeinkauf",
    situation: "Shaira hat eine lange Liste, du hast einen Gutschein, und der Obsthändler hat gute Laune.",
    dialogue: {
      scene: "Auf dem Markt, beide Hände voller Tüten",
      lines: [
        { id: "l115-d1", speaker: "shaira", germanPhonetic: "**ahdsch**-ke **o**-nek **ba**-dschar! **ta**-li-ka-ta **de**-kho.", bangla: "আজকে অনেক বাজার! তালিকাটা দেখো।", german: "Heute gibt es viel einzukaufen! Schau auf die Liste." },
        { id: "l115-d2", speaker: "learner", germanPhonetic: "**du**-i **ke**-dschi **tschal**, **ek** **ha**-li **dim** **ar** **ahm**.", bangla: "দুই কেজি চাল, এক হালি ডিম আর আম।", german: "Zwei Kilo Reis, vier Eier und Mangos.", wrongReplies: ["l111-p4", "l109-p2"] },
        { id: "l115-d3", speaker: "haendler", germanPhonetic: "**ah**-schen, **ah**-schen! **ahdsch**-ke **dis**-ka-unt **ah**-tsche!", bangla: "আসেন, আসেন! আজকে ডিসকাউন্ট আছে!", german: "Kommen Sie! Heute gibt es Rabatt!" },
        { id: "l115-d4", speaker: "learner", germanPhonetic: "**ko**-i **ro**-kom **ahm** **ah**-tsche?", bangla: "কয় রকম আম আছে?", german: "Wie viele Sorten Mango gibt es?", wrongReplies: ["l109-p4", "l114-p2"] },
        { id: "l115-d5", speaker: "haendler", germanPhonetic: "**du**-i **ro**-kom. **e**-i-ta **tok**, **o**-i-ta **misch**-ti.", bangla: "দুই রকম। এইটা টক, ওইটা মিষ্টি।", german: "Zwei Sorten. Die hier ist sauer, die da süß." },
        { id: "l115-d6", speaker: "shaira", germanPhonetic: "**misch**-ti-ta **den**! **du**-i **ke**-dschi **ni**-le **ko**-to?", bangla: "মিষ্টিটা দেন! দুই কেজি নিলে কত?", german: "Geben Sie uns die süße! Was kosten zwei Kilo?" },
        { id: "l115-d7", speaker: "haendler", germanPhonetic: "**du**-i-scho **ta**-ka. **kha**-ti **misch**-ti!", bangla: "দুইশো টাকা। খাঁটি মিষ্টি!", german: "Zweihundert Taka. Echt süß!" },
        { id: "l115-d8", speaker: "learner", germanPhonetic: "**ek**-tu **kom** **ra**-khen! **ah**-mar **ku**-pon **ah**-tsche!", bangla: "একটু কম রাখেন! আমার কুপন আছে!", german: "Machen Sie es etwas billiger! Ich habe einen Gutschein!", wrongReplies: ["l114-p1", "l111-p3"] },
        { id: "l115-d9", speaker: "haendler", germanPhonetic: "**ha** **ha**! **ku**-pon **lag**-be **na**, **ek**-ta **ahm** **fri**!", bangla: "হা হা! কুপন লাগবে না, একটা আম ফ্রি!", german: "Haha! Den brauchen Sie nicht, eine Mango ist gratis!" },
        { id: "l115-d10", speaker: "shaira", germanPhonetic: "**da**-run! **tscho**-lo, **e**-khon **tscha** **kha**-i!", bangla: "দারুণ! চলো, এখন চা খাই!", german: "Super! Komm, jetzt trinken wir Tee!" },
      ],
    },
  },
];
