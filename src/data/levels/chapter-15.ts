import type { Level } from "../types.ts";

/**
 * Chapter 15: In Dhaka unterwegs II.
 *
 * Shopping and haggling, finding your way through the city, the phone as a lifeline, and a ride through the
 * narrow lanes. Shopkeepers, drivers and strangers are addressed with "apni", friends with "tumi".
 *
 * Phonetics: as in chapter 1.
 */
export const chapter15: Level[] = [
  {
    kind: "teach",
    number: 71,
    title: "Shoppen mit Shaira",
    situation: "Shaira nimmt dich mit auf den Markt in New Market. Hier zahlt niemand den ersten Preis.",
    words: [
      { id: "l71-w1", germanPhonetic: "**do**-kan-dar", bangla: "দোকানদার", german: "Verkäufer / Ladenbesitzer", tip: "„Do-kan“ ist der Laden, „-dar“ der, dem er gehört. Angesprochen wird er aber mit „Ma-ma“.", register: "neutral" },
      { id: "l71-w2", germanPhonetic: "**ro**-schid", bangla: "রসিদ", german: "Quittung", tip: "Gut für Umtausch und Geschenke.", register: "neutral" },
      { id: "l71-w3", germanPhonetic: "**dor**-dam", bangla: "দরদাম", german: "Feilschen", tip: "Ein Sport mit festen Regeln: lächeln, halber Preis, gehen, zurückgerufen werden.", register: "neutral" },
      { id: "l71-w4", germanPhonetic: "**ssa**-idsch", bangla: "সাইজ", german: "Größe (bei Kleidung)", tip: "Vom englischen „size“. In Dhaka sind die Größen kleiner als in Deutschland.", register: "neutral" },
      { id: "l71-w5", germanPhonetic: "**no**-god", bangla: "নগদ", german: "bar (Geld)", tip: "Mit Bargeld bekommt man oft einen besseren Preis.", register: "neutral" },
      { id: "l71-w6", germanPhonetic: "**bod**-la-bo", bangla: "বদলাবো", german: "ich tausche um", tip: "„Bod-lan“ heißt ändern oder tauschen.", register: "neutral" },
      { id: "l71-w7", germanPhonetic: "**khutsch**-ra", bangla: "খুচরা", german: "Kleingeld", tip: "Immer Mangelware. Jede Rikscha-Fahrt beginnt mit der Frage nach Wechselgeld.", register: "neutral" },
    ],
    phrases: [
      { id: "l71-p1", germanPhonetic: "**e**-i-tar **on**-no **ssa**-idsch **ah**-tsche?", bangla: "এইটার অন্য সাইজ আছে?", german: "Gibt es das in einer anderen Größe?", tip: "„On-no“ heißt „ander-“.", register: "neutral" },
      { id: "l71-p2", germanPhonetic: "**no**-god **di**-bo", bangla: "নগদ দিবো", german: "Ich zahle bar.", tip: "Ein starkes Argument beim Feilschen.", register: "neutral" },
      { id: "l71-p3", germanPhonetic: "**ro**-schid **den**, **plis**", bangla: "রসিদ দেন, প্লিজ", german: "Die Quittung bitte.", tip: "Höflich mit „den“.", register: "apni" },
      { id: "l71-p4", germanPhonetic: "**khutsch**-ra **na**-i", bangla: "খুচরা নাই", german: "Ich habe kein Kleingeld.", tip: "Das sagen Käufer und Verkäufer gleichermaßen. Wer zuerst sagt, gewinnt.", register: "neutral" },
    ],
    sentences: [
      { id: "l71-s1", germanPhonetic: "**e**-i-kha-ne **dor**-dam **kor**-te **ho**-i", bangla: "এইখানে দরদাম করতে হয়", german: "Hier muss man feilschen.", tip: "„… kor-te ho-i“: Das muss man tun.", register: "neutral" },
      { id: "l71-s2", germanPhonetic: "**tscho**-to **ho**-je-tsche, **bod**-la-bo", bangla: "ছোট হয়েছে, বদলাবো", german: "Es ist zu klein, ich tausche es um.", tip: "„Tscho-to ho-je-tsche“: Es ist klein geworden. Gemeint ist: zu klein.", register: "neutral" },
      { id: "l71-s3", germanPhonetic: "**do**-kan-dar **ma**-ma **khub** **bha**-lo **ma**-nusch", bangla: "দোকানদার মামা খুব ভালো মানুষ", german: "Der Verkäufer ist ein sehr netter Mann.", tip: "Nach drei Besuchen bekommst du Tee und Rabatt.", register: "neutral" },
    ],
    dialogue: {
      scene: "Zwischen Kleiderständern in New Market",
      lines: [
        { id: "l71-d1", speaker: "shaira", germanPhonetic: "**e**-i **dscha**-ma-ta **khub** **schun**-dor!", bangla: "এই জামাটা খুব সুন্দর!", german: "Das hier ist sehr schön!" },
        { id: "l71-d2", speaker: "learner", germanPhonetic: "**kin**-tu **tscho**-to **ho**-je-tsche.", bangla: "কিন্তু ছোট হয়েছে।", german: "Aber es ist zu klein.", wrongReplies: ["l46-p1", "l26-p2"] },
        { id: "l71-d3", speaker: "shaira", germanPhonetic: "**do**-kan-dar-ke **dschig**-gesch **ko**-ro!", bangla: "দোকানদারকে জিজ্ঞেস করো!", german: "Frag den Verkäufer!" },
        { id: "l71-d4", speaker: "learner", germanPhonetic: "**ma**-ma, **e**-i-tar **on**-no **ssa**-idsch **ah**-tsche?", bangla: "মামা, এইটার অন্য সাইজ আছে?", german: "Gibt es das in einer anderen Größe?", wrongReplies: ["l27-p2", "l32-p3"] },
        { id: "l71-d5", speaker: "shaira", germanPhonetic: "**ar** **dor**-dam **ko**-ro!", bangla: "আর দরদাম করো!", german: "Und handle!" },
        { id: "l71-d6", speaker: "learner", germanPhonetic: "**no**-god **di**-bo, **ek**-tu **kom** **ra**-khen!", bangla: "নগদ দিবো, একটু কম রাখেন!", german: "Ich zahle bar, machen Sie es etwas billiger!" },
      ],
    },
  },
  {
    kind: "teach",
    number: 72,
    title: "Wo ist die Bank?",
    situation: "Du musst Geld abheben und stehst an einer lauten Kreuzung. Zum Glück helfen die Leute hier gern.",
    words: [
      { id: "l72-w1", germanPhonetic: "**sche**-tu", bangla: "সেতু", german: "Brücke", tip: "Die Padma-Brücke ist über sechs Kilometer lang.", register: "neutral" },
      { id: "l72-w2", germanPhonetic: "**mor**", bangla: "মোড়", german: "Kreuzung / Ecke", tip: "Viele Orte in Dhaka heißen nach einer Kreuzung, zum Beispiel „Farmgate mor“.", register: "neutral" },
      { id: "l72-w3", germanPhonetic: "**fut**-path", bangla: "ফুটপাথ", german: "Gehweg", tip: "Hier verkauft man Tee, Bücher und Socken. Laufen ist eher Nebensache.", register: "neutral" },
      { id: "l72-w4", germanPhonetic: "**bank**", bangla: "ব্যাংক", german: "Bank (für Geld)", tip: "Fast wie auf Deutsch. Zum Sitzen ist es aber eine „bench“.", register: "neutral" },
      { id: "l72-w5", germanPhonetic: "**park**", bangla: "পার্ক", german: "Park", tip: "Morgens joggen hier Onkels in Anzughose.", register: "neutral" },
      { id: "l72-w6", germanPhonetic: "**s**-te-schon", bangla: "স্টেশন", german: "Bahnhof", tip: "Der große heißt Kamalapur und sieht aus wie viele Zelte.", register: "neutral" },
      { id: "l72-w7", germanPhonetic: "**mosch**-dschid", bangla: "মসজিদ", german: "Moschee", tip: "Dhaka heißt auch „Stadt der Moscheen“. Sie sind gute Orientierungspunkte.", register: "neutral" },
    ],
    phrases: [
      { id: "l72-p1", germanPhonetic: "**po**-rer **mo**-re **da**-ne **dschan**", bangla: "পরের মোড়ে ডানে যান", german: "An der nächsten Kreuzung rechts.", tip: "„Po-rer“ heißt „nächst-“.", register: "apni" },
      { id: "l72-p2", germanPhonetic: "**bank**-ta **ko**-tha-i?", bangla: "ব্যাংকটা কোথায়?", german: "Wo ist die Bank?", tip: "Danach gut zuhören und viel nicken.", register: "neutral", alsoCorrect: ["কোথায় ব্যাংকটা"] },
      { id: "l72-p3", germanPhonetic: "**mosch**-dschi-der **pa**-sche", bangla: "মসজিদের পাশে", german: "neben der Moschee", tip: "„Pa-sche“ kennst du: an der Seite.", register: "neutral" },
      { id: "l72-p4", germanPhonetic: "**sche**-tu **par** **ho**-je", bangla: "সেতু পার হয়ে", german: "über die Brücke hinweg", tip: "„Par ho-o-a“ heißt überqueren.", register: "neutral" },
    ],
    sentences: [
      { id: "l72-s1", germanPhonetic: "**s**-te-schon **e**-i-khan **the**-ke **dosch** **mi**-nit", bangla: "স্টেশন এইখান থেকে দশ মিনিট", german: "Der Bahnhof ist zehn Minuten von hier.", tip: "Zehn Minuten zu Fuß. Mit dem Auto vielleicht eine Stunde.", register: "neutral" },
      { id: "l72-s2", germanPhonetic: "**fut**-pa-the **o**-nek **do**-kan", bangla: "ফুটপাথে অনেক দোকান", german: "Auf dem Gehweg sind viele Läden.", tip: "Auf dem Gehweg bekommst du alles, nur keinen Platz zum Laufen.", register: "neutral" },
      { id: "l72-s3", germanPhonetic: "**bi**-ka-le **par**-ke **o**-nek **ma**-nusch", bangla: "বিকালে পার্কে অনেক মানুষ", german: "Nachmittags sind viele Leute im Park.", tip: "Wenn es kühler wird, ist die ganze Stadt draußen.", register: "neutral" },
    ],
    dialogue: {
      scene: "An einer lauten Kreuzung in Motijheel",
      lines: [
        { id: "l72-d1", speaker: "learner", germanPhonetic: "**bha**-i, **bank**-ta **ko**-tha-i?", bangla: "ভাই, ব্যাংকটা কোথায়?", german: "Entschuldigung, wo ist die Bank?" },
        { id: "l72-d2", speaker: "passant", germanPhonetic: "**scho**-dscha **dschan**, **tar**-por **po**-rer **mo**-re **da**-ne **dschan**.", bangla: "সোজা যান, তারপর পরের মোড়ে ডানে যান।", german: "Gehen Sie geradeaus, dann an der nächsten Kreuzung rechts." },
        { id: "l72-d3", speaker: "learner", germanPhonetic: "**mosch**-dschi-der **pa**-sche?", bangla: "মসজিদের পাশে?", german: "Neben der Moschee?", wrongReplies: ["l33-p1", "l12-p4"] },
        { id: "l72-d4", speaker: "passant", germanPhonetic: "**na**, **par**-ker **pa**-sche. **sche**-tu **par** **ho**-ben **na**.", bangla: "না, পার্কের পাশে। সেতু পার হবেন না।", german: "Nein, neben dem Park. Gehen Sie nicht über die Brücke." },
        { id: "l72-d5", speaker: "learner", germanPhonetic: "**o**-nek **dhon**-no-bad, **bha**-i!", bangla: "অনেক ধন্যবাদ, ভাই!", german: "Vielen Dank!", wrongReplies: ["l27-p2", "l46-p1"] },
        { id: "l72-d6", speaker: "passant", germanPhonetic: "**ko**-no **scho**-mosch-scha **na**-i!", bangla: "কোনো সমস্যা নাই!", german: "Kein Problem!" },
      ],
    },
  },
  {
    kind: "teach",
    number: 73,
    title: "Ohne Handy geht nichts",
    situation: "Du hast Shaira im Einkaufszentrum verloren. Jetzt hilft nur noch das Telefon. Wenn der Akku mitspielt.",
    words: [
      { id: "l73-w1", germanPhonetic: "**mo**-ba-il", bangla: "মোবাইল", german: "Handy", tip: "Vom englischen „mobile“. „Fon“ sagt man genauso oft.", register: "neutral", similar: ["l26-w2"] },
      { id: "l73-w2", germanPhonetic: "**tschardsch**", bangla: "চার্জ", german: "Akku / aufladen", tip: "„Tschardsch na-i“ ist in Dhaka ein echter Notfall.", register: "neutral" },
      { id: "l73-w3", germanPhonetic: "**me**-ssedsch", bangla: "মেসেজ", german: "Textnachricht", tip: "Für SMS und Chat. Sprachnachrichten heißen „bho-jes“.", register: "neutral" },
      { id: "l73-w4", germanPhonetic: "**kol**", bangla: "কল", german: "Anruf", tip: "„Kol di-bo“: Ich rufe an. Wörtlich: Ich gebe einen Anruf.", register: "neutral" },
      { id: "l73-w5", germanPhonetic: "**net**-o-ark", bangla: "নেটওয়ার্ক", german: "Netz (Empfang)", tip: "Im Aufzug und im Keller garantiert weg.", register: "neutral" },
      { id: "l73-w6", germanPhonetic: "**ep**", bangla: "অ্যাপ", german: "App", tip: "Wie die, mit der du gerade lernst!", register: "neutral" },
      { id: "l73-w7", germanPhonetic: "**lo**-ke-schon", bangla: "লোকেশন", german: "Standort", tip: "Statt Adressen schickt man sich in Dhaka einfach den Standort.", register: "neutral" },
    ],
    phrases: [
      { id: "l73-p1", germanPhonetic: "**ah**-mar **mo**-ba-i-le **tschardsch** **na**-i", bangla: "আমার মোবাইলে চার্জ নাই", german: "Mein Akku ist leer.", literal: "mein Handy-in Ladung keine", tip: "Der Satz, bevor die Leitung abbricht.", register: "neutral" },
      { id: "l73-p2", germanPhonetic: "**lo**-ke-schon **pa**-tha-o", bangla: "লোকেশন পাঠাও", german: "Schick mir den Standort.", tip: "„Pa-tha-o“ heißt „schick“.", register: "tumi" },
      { id: "l73-p3", germanPhonetic: "**po**-re **kol** **di**-bo", bangla: "পরে কল দিবো", german: "Ich rufe später an.", tip: "Ein höfliches „Ich kann gerade nicht“.", register: "neutral" },
      { id: "l73-p4", germanPhonetic: "**net**-o-ark **na**-i", bangla: "নেটওয়ার্ক নাই", german: "Kein Empfang.", tip: "Die beste Ausrede für verpasste Anrufe.", register: "neutral" },
    ],
    sentences: [
      { id: "l73-s1", germanPhonetic: "**ah**-mi **to**-ma-ke **me**-ssedsch **pa**-thi-e-tschi", bangla: "আমি তোমাকে মেসেজ পাঠিয়েছি", german: "Ich habe dir eine Nachricht geschickt.", tip: "„Pa-thi-e-tschi“: habe geschickt.", register: "tumi", alsoCorrect: ["আমি মেসেজ পাঠিয়েছি তোমাকে"] },
      { id: "l73-s2", germanPhonetic: "**e**-i **e**-pe **bang**-la **schikh**-tschi", bangla: "এই অ্যাপে বাংলা শিখছি", german: "Mit dieser App lerne ich Bangla.", tip: "Stimmt sogar!", register: "neutral" },
      { id: "l73-s3", germanPhonetic: "**fo**-ne **tschardsch** **di**-te **ho**-be", bangla: "ফোনে চার্জ দিতে হবে", german: "Ich muss das Handy aufladen.", tip: "„Tschardsch de-o-a“: Ladung geben.", register: "neutral" },
    ],
    dialogue: {
      scene: "Im vollen Einkaufszentrum, das Handy am Ohr",
      lines: [
        { id: "l73-d1", speaker: "shaira", germanPhonetic: "**he**-lo? **tu**-mi **ko**-tha-i?", bangla: "হ্যালো? তুমি কোথায়?", german: "Hallo? Wo bist du?" },
        { id: "l73-d2", speaker: "learner", germanPhonetic: "**ah**-mi **futsch**-kar **do**-ka-ne! **tu**-mi?", bangla: "আমি ফুচকার দোকানে! তুমি?", german: "Ich bin am Fuchka-Stand! Und du?", wrongReplies: ["l38-p4", "l23-p3"] },
        { id: "l73-d3", speaker: "shaira", germanPhonetic: "**dscha**-ni **na**! **lo**-ke-schon **pa**-tha-o!", bangla: "জানি না! লোকেশন পাঠাও!", german: "Keine Ahnung! Schick mir den Standort!" },
        { id: "l73-d4", speaker: "learner", germanPhonetic: "**ah**-mar **mo**-ba-i-le **tschardsch** **na**-i!", bangla: "আমার মোবাইলে চার্জ নাই!", german: "Mein Akku ist leer!", wrongReplies: ["l33-p1", "l12-p4"] },
        { id: "l73-d5", speaker: "shaira", germanPhonetic: "**uf**! **at**-tscha, **ah**-mi **ahsch**-tschi!", bangla: "উফ! আচ্ছা, আমি আসছি!", german: "Uff! Okay, ich komme!" },
      ],
    },
  },
  {
    kind: "teach",
    number: 74,
    title: "Durch die Gassen",
    situation: "Mit dem CNG geht es nach Dhanmondi. Der Fahrer kennt jede Abkürzung, aber nicht jedes Tempolimit.",
    words: [
      { id: "l74-w1", germanPhonetic: "**tek**-ssi", bangla: "ট্যাক্সি", german: "Taxi", tip: "Die gelben und schwarzen Taxis sind selten geworden. Heute ruft man per App.", register: "neutral" },
      { id: "l74-w2", germanPhonetic: "**dra**-i-bhar", bangla: "ড্রাইভার", german: "Fahrer", tip: "Angesprochen wird er mit „Bha-i“, Bruder.", register: "neutral" },
      { id: "l74-w3", germanPhonetic: "**go**-li", bangla: "গলি", german: "Gasse", tip: "In Alt-Dhaka sind manche Gassen schmaler als eine Rikscha.", register: "neutral" },
      { id: "l74-w4", germanPhonetic: "**scham**-ne", bangla: "সামনে", german: "vorne / geradeaus voraus", tip: "„Scham-ne tha-men“: Halten Sie da vorne.", register: "neutral" },
      { id: "l74-w5", germanPhonetic: "**pitsch**-ne", bangla: "পিছনে", german: "hinten", tip: "Das Gegenteil von „scham-ne“.", register: "neutral" },
      { id: "l74-w6", germanPhonetic: "**poun**-tsche-tschi", bangla: "পৌঁছেছি", german: "ich bin angekommen", tip: "Die schönste Nachricht nach einer Fahrt durch Dhaka.", register: "neutral" },
      { id: "l74-w7", germanPhonetic: "**mi**-tar", bangla: "মিটার", german: "Taxameter", tip: "Gibt es fast immer. Funktioniert fast nie.", register: "neutral" },
    ],
    phrases: [
      { id: "l74-p1", germanPhonetic: "**scham**-ne **tha**-men", bangla: "সামনে থামেন", german: "Halten Sie da vorne.", tip: "Freundlich, aber bestimmt.", register: "apni" },
      { id: "l74-p2", germanPhonetic: "**go**-lir **bhi**-to-re **dschan**", bangla: "গলির ভিতরে যান", german: "Fahren Sie in die Gasse.", tip: "„Bhi-to-re“ heißt „hinein“.", register: "apni" },
      { id: "l74-p3", germanPhonetic: "**mi**-ta-re **dscha**-ben?", bangla: "মিটারে যাবেন?", german: "Fahren Sie nach Taxameter?", tip: "Die Antwort ist meistens ein Lächeln und ein fester Preis.", register: "apni" },
      { id: "l74-p4", germanPhonetic: "**ah**-mi **poun**-tsche-tschi", bangla: "আমি পৌঁছেছি", german: "Ich bin angekommen.", tip: "Danach schickt man es auch an Mama. Pflicht!", register: "neutral" },
    ],
    sentences: [
      { id: "l74-s1", germanPhonetic: "**dra**-i-bhar **bha**-i, **ek**-tu **ahs**-te **tscha**-lan", bangla: "ড্রাইভার ভাই, একটু আস্তে চালান", german: "Bitte fahren Sie etwas langsamer.", tip: "„Tscha-lan“ heißt „fahren Sie“.", register: "apni" },
      { id: "l74-s2", germanPhonetic: "**beg**-ta **pitsch**-ne **ra**-khen", bangla: "ব্যাগটা পিছনে রাখেন", german: "Legen Sie die Tasche nach hinten.", tip: "„Ra-khen“ kennst du vom Feilschen.", register: "apni" },
      { id: "l74-s3", germanPhonetic: "**tek**-ssi-te **bisch** **mi**-nit **lag**-be", bangla: "ট্যাক্সিতে বিশ মিনিট লাগবে", german: "Mit dem Taxi dauert es zwanzig Minuten.", tip: "Plus Stau. Also eine Stunde.", register: "neutral" },
    ],
    dialogue: {
      scene: "In einem grünen CNG, das durch die Gassen knattert",
      lines: [
        { id: "l74-d1", speaker: "rikschafahrer", germanPhonetic: "**ko**-tha-i **dscha**-ben?", bangla: "কোথায় যাবেন?", german: "Wohin soll’s gehen?" },
        { id: "l74-d2", speaker: "learner", germanPhonetic: "**dhan**-mon-di. **mi**-ta-re **dscha**-ben?", bangla: "ধানমন্ডি। মিটারে যাবেন?", german: "Dhanmondi. Fahren Sie nach Taxameter?", wrongReplies: ["l12-p4", "l38-p4"] },
        { id: "l74-d3", speaker: "rikschafahrer", germanPhonetic: "**mi**-tar **nosch**-to. **du**-i-scho **ta**-ka.", bangla: "মিটার নষ্ট। দুইশো টাকা।", german: "Taxameter kaputt. Zweihundert Taka." },
        { id: "l74-d4", speaker: "learner", germanPhonetic: "**at**-tscha. **ek**-tu **ahs**-te **tscha**-lan!", bangla: "আচ্ছা। একটু আস্তে চালান!", german: "Na gut. Fahren Sie bitte etwas langsamer!", wrongReplies: ["l33-p1", "l29-p1"] },
        { id: "l74-d5", speaker: "rikschafahrer", germanPhonetic: "**go**-lir **bhi**-to-re **dscha**-bo?", bangla: "গলির ভিতরে যাবো?", german: "Soll ich in die Gasse fahren?" },
        { id: "l74-d6", speaker: "learner", germanPhonetic: "**na**, **scham**-ne **tha**-men. **ah**-mi **poun**-tsche-tschi!", bangla: "না, সামনে থামেন। আমি পৌঁছেছি!", german: "Nein, halten Sie da vorne. Ich bin da!" },
      ],
    },
  },
  {
    kind: "boss",
    number: 75,
    title: "Ein Tag voller Wege",
    situation: "Einkaufen, nach dem Weg fragen, ein leerer Akku und eine CNG-Fahrt: ein ganz normaler Tag in Dhaka.",
    dialogue: {
      scene: "Von New Market bis Dhanmondi",
      lines: [
        { id: "l75-d1", speaker: "shaira", germanPhonetic: "**tscho**-lo, **ahdsch**-ke **ba**-dscha-re **dscha**-i!", bangla: "চলো, আজকে বাজারে যাই!", german: "Komm, heute gehen wir auf den Markt!" },
        { id: "l75-d2", speaker: "learner", germanPhonetic: "**at**-tscha! **kin**-tu **ah**-mar **mo**-ba-i-le **tschardsch** **na**-i.", bangla: "আচ্ছা! কিন্তু আমার মোবাইলে চার্জ নাই।", german: "Okay! Aber mein Akku ist leer.", wrongReplies: ["l27-p2", "l26-p2"] },
        { id: "l75-d3", speaker: "shaira", germanPhonetic: "**scho**-mosch-scha **na**-i, **ah**-mar **ka**-tsche **ah**-tsche.", bangla: "সমস্যা নাই, আমার কাছে আছে।", german: "Kein Problem, ich habe meins dabei." },
        { id: "l75-d4", speaker: "passant", germanPhonetic: "**scho**-dscha **dschan**, **po**-rer **mo**-re **ba**-me **dschan**.", bangla: "সোজা যান, পরের মোড়ে বামে যান।", german: "Geradeaus, an der nächsten Kreuzung links." },
        { id: "l75-d5", speaker: "learner", germanPhonetic: "**dhon**-no-bad, **bha**-i!", bangla: "ধন্যবাদ, ভাই!", german: "Danke schön!", wrongReplies: ["l46-p1", "l13-p1"] },
        { id: "l75-d6", speaker: "shaira", germanPhonetic: "**ma**-ma, **e**-i-tar **on**-no **ssa**-idsch **ah**-tsche?", bangla: "মামা, এইটার অন্য সাইজ আছে?", german: "Gibt es das in einer anderen Größe?" },
        { id: "l75-d7", speaker: "shaira", germanPhonetic: "**no**-god **di**-bo, **ek**-tu **kom** **ra**-khen!", bangla: "নগদ দিবো, একটু কম রাখেন!", german: "Ich zahle bar, machen Sie es etwas billiger!" },
        { id: "l75-d8", speaker: "learner", germanPhonetic: "**ar** **ro**-schid **den**, **plis**!", bangla: "আর রসিদ দেন, প্লিজ!", german: "Und die Quittung, bitte!", wrongReplies: ["l12-p4", "l32-p3"] },
        { id: "l75-d9", speaker: "rikschafahrer", germanPhonetic: "**ko**-tha-i **dscha**-ben? **mi**-ta-re **dscha**-bo!", bangla: "কোথায় যাবেন? মিটারে যাবো!", german: "Wohin? Ich fahre nach Taxameter!" },
        { id: "l75-d10", speaker: "learner", germanPhonetic: "**dhan**-mon-di! **go**-lir **bhi**-to-re **dschan**.", bangla: "ধানমন্ডি! গলির ভিতরে যান।", german: "Dhanmondi! Fahren Sie in die Gasse." },
        { id: "l75-d11", speaker: "shaira", germanPhonetic: "**uf**, **ki** **dschem**!", bangla: "উফ, কী জ্যাম!", german: "Uff, was für ein Stau!" },
        { id: "l75-d12", speaker: "learner", germanPhonetic: "**scham**-ne **tha**-men. **am**-ra **poun**-tsche-tschi!", bangla: "সামনে থামেন। আমরা পৌঁছেছি!", german: "Halten Sie da vorne. Wir sind da!" },
      ],
    },
  },
];
