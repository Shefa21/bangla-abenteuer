import type { Level } from "../types.ts";

/**
 * Chapter 24: Wünsche & Träume.
 *
 * Saying what you wish for, sharing dreams, naming what you would like to try, and a day at the zoo.
 * Friends are addressed with "tumi", strangers and elders with "apni".
 *
 * Phonetics: as in chapter 1.
 */
export const chapter24: Level[] = [
  {
    kind: "teach",
    number: 116,
    title: "Ich wünsche mir …",
    situation: "Abends am Tee-Stand fragt Fahim, was du dir wünschen würdest. Er selbst träumt von einem Garten.",
    words: [
      { id: "l116-w1", germanPhonetic: "**it**-tscha", bangla: "ইচ্ছা", german: "Wunsch / Lust", tip: "„It-tscha ko-re“: ich habe Lust.", register: "neutral" },
      { id: "l116-w2", germanPhonetic: "**dscho**-di", bangla: "যদি", german: "wenn / falls", tip: "Damit beginnt jedes „Was wäre, wenn“.", register: "neutral" },
      { id: "l116-w3", germanPhonetic: "**schokh**", bangla: "শখ", german: "Hobby / Herzenswunsch", tip: "„Scho-kher“ ist etwas, das man nur aus Freude macht.", register: "neutral" },
      { id: "l116-w4", germanPhonetic: "**ba**-gan", bangla: "বাগান", german: "Garten", tip: "In der Stadt oft auf dem Dach.", register: "neutral" },
      { id: "l116-w5", germanPhonetic: "**ba**-ran-da", bangla: "বারান্দা", german: "Balkon / Veranda", tip: "Kennst du als „Veranda“. Der Platz für den Abendtee.", register: "neutral" },
      { id: "l116-w6", germanPhonetic: "**gi**-tar", bangla: "গিটার", german: "Gitarre", tip: "An jeder Uni sitzt abends jemand mit einer.", register: "neutral" },
      { id: "l116-w7", germanPhonetic: "**ssa**-i-kel", bangla: "সাইকেল", german: "Fahrrad", tip: "Vom englischen „cycle“.", register: "neutral" },
    ],
    phrases: [
      { id: "l116-p1", germanPhonetic: "**ah**-mar **ek**-ta **it**-tscha **ah**-tsche", bangla: "আমার একটা ইচ্ছা আছে", german: "Ich habe einen Wunsch.", tip: "So kündigst du ihn an, ganz ohne Eile.", register: "neutral" },
      { id: "l116-p2", germanPhonetic: "**to**-mar **schokh** **ki**?", bangla: "তোমার শখ কী?", german: "Was ist dein Hobby?", tip: "Eine gute Frage gegen peinliche Stille.", register: "tumi" },
      { id: "l116-p3", germanPhonetic: "**dscho**-di **ek**-ta **ba**-gan **thak**-to!", bangla: "যদি একটা বাগান থাকতো!", german: "Wenn ich doch einen Garten hätte!", tip: "„Thak-to“: wäre da. Die Form fürs Träumen.", register: "neutral" },
      { id: "l116-p4", germanPhonetic: "**ek**-ta **no**-tun **ssa**-i-kel **tscha**-i", bangla: "একটা নতুন সাইকেল চাই", german: "Ich möchte ein neues Fahrrad.", tip: "„Tscha-i“: ich will, ich möchte.", register: "neutral" },
    ],
    sentences: [
      { id: "l116-s1", germanPhonetic: "**ah**-mi **ba**-ran-da **scho**-ho **ek**-ta **ba**-scha **tscha**-i", bangla: "আমি বারান্দা সহ একটা বাসা চাই", german: "Ich möchte eine Wohnung mit Balkon.", tip: "„Scho-ho“: mitsamt, inklusive.", register: "neutral" },
      { id: "l116-s2", germanPhonetic: "**ah**-mar **gi**-tar **ba**-dscha-nor **it**-tscha **ah**-tsche", bangla: "আমার গিটার বাজানোর ইচ্ছা আছে", german: "Ich würde gern Gitarre spielen.", tip: "„Ba-dscha-nor“: des Spielens.", register: "neutral" },
      { id: "l116-s3", germanPhonetic: "**dscho**-di **scho**-mo-i **thak**-to, **rodsch** **gan** **ga**-i-tam", bangla: "যদি সময় থাকতো, রোজ গান গাইতাম", german: "Wenn ich Zeit hätte, würde ich jeden Tag singen.", tip: "„-tam“ kennst du von „früher immer“. Es kann auch „würde“ heißen.", register: "neutral" },
    ],
    dialogue: {
      scene: "Am Teestand, der Abend wird langsam kühl",
      lines: [
        { id: "l116-d1", speaker: "fahim", germanPhonetic: "**to**-mar **ki** **it**-tscha? **bo**-lo!", bangla: "তোমার কী ইচ্ছা? বলো!", german: "Was wünschst du dir? Sag!" },
        { id: "l116-d2", speaker: "learner", germanPhonetic: "**ek**-ta **no**-tun **ssa**-i-kel **tscha**-i! **ar** **tu**-mi?", bangla: "একটা নতুন সাইকেল চাই! আর তুমি?", german: "Ein neues Fahrrad möchte ich! Und du?", wrongReplies: ["l27-p2", "l46-p1"] },
        { id: "l116-d3", speaker: "fahim", germanPhonetic: "**dscho**-di **ek**-ta **ba**-gan **thak**-to!", bangla: "যদি একটা বাগান থাকতো!", german: "Wenn ich doch einen Garten hätte!" },
        { id: "l116-d4", speaker: "learner", germanPhonetic: "**bah**! **ba**-ga-ne **bo**-sche **tscha** **kha**-bo!", bangla: "বাহ! বাগানে বসে চা খাবো!", german: "Toll! Dann trinken wir im Garten Tee!", wrongReplies: ["l21-p4", "l29-p1"] },
        { id: "l116-d5", speaker: "fahim", germanPhonetic: "**ar** **ah**-mi **gi**-tar **ba**-dscha-bo!", bangla: "আর আমি গিটার বাজাবো!", german: "Und ich spiele Gitarre!" },
      ],
    },
  },
  {
    kind: "teach",
    number: 117,
    title: "Mein großer Traum",
    situation: "Auf dem Dach mit Subah, über euch die Sterne. Zeit für die ganz großen Pläne.",
    words: [
      { id: "l117-w1", germanPhonetic: "**bho**-bisch-schot", bangla: "ভবিষ্যৎ", german: "Zukunft", tip: "Das „ja“ in der Schrift hört man nicht, dafür ein doppeltes „sch“.", register: "neutral" },
      { id: "l117-w2", germanPhonetic: "**pa**-i-lot", bangla: "পাইলট", german: "Pilot(in)", tip: "Ein Klassiker unter den Kinderträumen.", register: "neutral" },
      { id: "l117-w3", germanPhonetic: "**le**-khok", bangla: "লেখক", german: "Schriftsteller", tip: "Eine Autorin heißt „le-khi-ka“.", register: "neutral" },
      { id: "l117-w4", germanPhonetic: "**ga**-jok", bangla: "গায়ক", german: "Sänger", tip: "Eine Sängerin heißt „ga-ji-ka“.", register: "neutral" },
      { id: "l117-w5", germanPhonetic: "**pu**-ron", bangla: "পূরণ", german: "Erfüllung", tip: "Für Träume und für Formulare: „form pu-ron“ heißt ausfüllen.", register: "neutral" },
      { id: "l117-w6", germanPhonetic: "**du**-ni-ja", bangla: "দুনিয়া", german: "Welt", tip: "Das herzliche Wort für die ganze weite Welt.", register: "neutral" },
      { id: "l117-w7", germanPhonetic: "**dho**-ni", bangla: "ধনী", german: "reich", tip: "Nicht verwechseln mit „dhon-no“, dankbar.", register: "neutral" },
    ],
    phrases: [
      { id: "l117-p1", germanPhonetic: "**to**-mar **schop**-no **ki**?", bangla: "তোমার স্বপ্ন কী?", german: "Was ist dein Traum?", tip: "Für Träume im Schlaf und fürs Leben.", register: "tumi" },
      { id: "l117-p2", germanPhonetic: "**bo**-ro **ho**-je **pa**-i-lot **ho**-bo", bangla: "বড় হয়ে পাইলট হবো", german: "Wenn ich groß bin, werde ich Pilot.", tip: "„Bo-ro ho-je“: groß geworden.", register: "neutral" },
      { id: "l117-p3", germanPhonetic: "**schop**-no **pu**-ron **hok**!", bangla: "স্বপ্ন পূরণ হোক!", german: "Möge dein Traum in Erfüllung gehen!", tip: "„Hok“: es möge so sein.", register: "neutral" },
      { id: "l117-p4", germanPhonetic: "**scha**-ra **du**-ni-ja **ghur**-bo", bangla: "সারা দুনিয়া ঘুরবো", german: "Ich werde um die ganze Welt reisen.", tip: "„Ghur-bo“: ich ziehe umher.", register: "neutral" },
    ],
    sentences: [
      { id: "l117-s1", germanPhonetic: "**ah**-mar **tscho**-to **bha**-i **le**-khok **ho**-te **tscha**-i", bangla: "আমার ছোট ভাই লেখক হতে চায়", german: "Mein kleiner Bruder möchte Schriftsteller werden.", tip: "„Ho-te tscha-i“: möchte werden.", register: "neutral" },
      { id: "l117-s2", germanPhonetic: "**bho**-bisch-schot **ni**-je **tschin**-ta **ko**-ro **na**", bangla: "ভবিষ্যৎ নিয়ে চিন্তা করো না", german: "Mach dir keine Sorgen um die Zukunft.", tip: "„Ni-je“ heißt hier „über, um“.", register: "tumi" },
      { id: "l117-s3", germanPhonetic: "**dho**-ni **ho**-le **scho**-ba-i-ke **misch**-ti **di**-bo", bangla: "ধনী হলে সবাইকে মিষ্টি দিবো", german: "Wenn ich reich bin, schenke ich allen Süßes.", tip: "„Ho-le“: wenn man wird.", register: "neutral" },
    ],
    dialogue: {
      scene: "Auf dem Dach, eine Decke, zwei Tassen Tee",
      lines: [
        { id: "l117-d1", speaker: "subah", germanPhonetic: "**de**-kho, **ko**-to **ta**-ra! **to**-mar **schop**-no **ki**?", bangla: "দেখো, কত তারা! তোমার স্বপ্ন কী?", german: "Schau, so viele Sterne! Was ist dein Traum?" },
        { id: "l117-d2", speaker: "learner", germanPhonetic: "**scha**-ra **du**-ni-ja **ghur**-bo! **ar** **to**-mar?", bangla: "সারা দুনিয়া ঘুরবো! আর তোমার?", german: "Ich werde um die ganze Welt reisen! Und deiner?", wrongReplies: ["l46-p1", "l12-p4"] },
        { id: "l117-d3", speaker: "subah", germanPhonetic: "**ah**-mi **le**-khok **ho**-te **tscha**-i.", bangla: "আমি লেখক হতে চাই।", german: "Ich möchte Schriftstellerin werden." },
        { id: "l117-d4", speaker: "learner", germanPhonetic: "**schop**-no **pu**-ron **hok**!", bangla: "স্বপ্ন পূরণ হোক!", german: "Möge dein Traum in Erfüllung gehen!", wrongReplies: ["l18-p1", "l33-p1"] },
        { id: "l117-d5", speaker: "subah", germanPhonetic: "**dhon**-no-bad! **ah**-mar **gol**-pe **tu**-mi-o **thak**-be!", bangla: "ধন্যবাদ! আমার গল্পে তুমিও থাকবে!", german: "Danke! In meiner Geschichte kommst du auch vor!" },
      ],
    },
  },
  {
    kind: "teach",
    number: 118,
    title: "Das will ich ausprobieren!",
    situation: "Reiten am Strand, Zelten in den Bergen? Alvi hat tausend Ideen, und du sagst zu allem Ja.",
    words: [
      { id: "l118-w1", germanPhonetic: "**pro**-thom-bar", bangla: "প্রথমবার", german: "zum ersten Mal", tip: "„Bar“ ist „Mal“, wie in „bar-bar“.", register: "neutral" },
      { id: "l118-w2", germanPhonetic: "**gho**-ra", bangla: "ঘোড়া", german: "Pferd", tip: "Am Strand von Cox’s Bazar kannst du auf einem reiten.", register: "neutral" },
      { id: "l118-w3", germanPhonetic: "**ta**-bu", bangla: "তাঁবু", german: "Zelt", tip: "Camping wird in den Bergen immer beliebter.", register: "neutral" },
      { id: "l118-w4", germanPhonetic: "**na**-tok", bangla: "নাটক", german: "Theaterstück / Fernsehfilm", tip: "Auch für jemanden, der übertreibt: „Mach kein Na-tok!“", register: "neutral" },
      { id: "l118-w5", germanPhonetic: "**dschu**-ki", bangla: "ঝুঁকি", german: "Risiko", tip: "„Dschu-ki ne-o-a“: ein Risiko eingehen.", register: "neutral" },
      { id: "l118-w6", germanPhonetic: "**ro**-man-tscho", bangla: "রোমাঞ্চ", german: "Nervenkitzel", tip: "Hat nichts mit Romantik zu tun, nur mit Herzklopfen.", register: "neutral" },
      { id: "l118-w7", germanPhonetic: "**o**-bhig-go-ta", bangla: "অভিজ্ঞতা", german: "Erfahrung", tip: "Schwer auszusprechen, aber jede Mühe wert.", register: "neutral" },
    ],
    phrases: [
      { id: "l118-p1", germanPhonetic: "**ek**-bar **tschesch**-ta **kor**-te **tscha**-i", bangla: "একবার চেষ্টা করতে চাই", german: "Ich möchte es einmal versuchen.", tip: "Passt zu Essen, Tanzen und Rikschafahren.", register: "neutral" },
      { id: "l118-p2", germanPhonetic: "**ah**-ge **ko**-kho-no **ko**-ri-ni", bangla: "আগে কখনো করিনি", german: "Das habe ich noch nie gemacht.", tip: "Dann hilft dir garantiert jemand.", register: "neutral" },
      { id: "l118-p3", germanPhonetic: "**gho**-ra-i **tschor**-te **tscha**-i", bangla: "ঘোড়ায় চড়তে চাই", german: "Ich möchte reiten.", tip: "„Tschor-te“: aufsteigen.", register: "neutral" },
      { id: "l118-p4", germanPhonetic: "**dschu**-ki **ah**-tsche?", bangla: "ঝুঁকি আছে?", german: "Ist das riskant?", tip: "Vorher fragen schadet nie.", register: "neutral" },
    ],
    sentences: [
      { id: "l118-s1", germanPhonetic: "**pro**-thom-bar **hat** **di**-je **bhat** **khe**-lam, **da**-run!", bangla: "প্রথমবার হাত দিয়ে ভাত খেলাম, দারুণ!", german: "Ich habe zum ersten Mal mit der Hand Reis gegessen, super!", tip: "„Hat di-je“: mit der Hand.", register: "neutral" },
      { id: "l118-s2", germanPhonetic: "**pa**-ha-re **ta**-bu-te **ghu**-ma-te **tscha**-i", bangla: "পাহাড়ে তাঁবুতে ঘুমাতে চাই", german: "Ich möchte in den Bergen im Zelt schlafen.", tip: "„-te tscha-i“: ich möchte etwas tun.", register: "neutral" },
      { id: "l118-s3", germanPhonetic: "**na**-to-ke **gan** **ga**-i-te **tscha**-i, **kin**-tu **ah**-mi **la**-dschuk", bangla: "নাটকে গান গাইতে চাই, কিন্তু আমি লাজুক", german: "Ich möchte im Theater singen, aber ich bin schüchtern.", tip: "Geht vielen so.", register: "neutral" },
    ],
    dialogue: {
      scene: "Am Strand, ein Mann führt ein geschmücktes Pferd vorbei",
      lines: [
        { id: "l118-d1", speaker: "alvi", germanPhonetic: "**tu**-mi **ki** **tschesch**-ta **kor**-te **tscha**-o?", bangla: "তুমি কী চেষ্টা করতে চাও?", german: "Was möchtest du ausprobieren?" },
        { id: "l118-d2", speaker: "learner", germanPhonetic: "**gho**-ra-i **tschor**-te **tscha**-i! **ah**-ge **ko**-kho-no **ko**-ri-ni.", bangla: "ঘোড়ায় চড়তে চাই! আগে কখনো করিনি।", german: "Ich möchte reiten! Das habe ich noch nie gemacht.", wrongReplies: ["l49-p1", "l27-p2"] },
        { id: "l118-d3", speaker: "alvi", germanPhonetic: "**de**-kho, **o**-i-kha-ne **gho**-ra! **tscho**-lo!", bangla: "দেখো, ওইখানে ঘোড়া! চলো!", german: "Schau, da ist ein Pferd! Komm!" },
        { id: "l118-d4", speaker: "learner", germanPhonetic: "**dschu**-ki **ah**-tsche?", bangla: "ঝুঁকি আছে?", german: "Ist das riskant?", wrongReplies: ["l13-p1", "l23-p3"] },
        { id: "l118-d5", speaker: "alvi", germanPhonetic: "**ek**-tu! **kin**-tu **o**-bhig-go-ta-ta **da**-run **ho**-be!", bangla: "একটু! কিন্তু অভিজ্ঞতাটা দারুণ হবে!", german: "Ein bisschen! Aber die Erfahrung wird super!" },
      ],
    },
  },
  {
    kind: "teach",
    number: 119,
    title: "Im Zoo",
    situation: "Anika nimmt dich mit in den Zoo von Mirpur. Der Pfau zeigt sich, der Löwe schläft.",
    words: [
      { id: "l119-w1", germanPhonetic: "**tschi**-ri-ja-kha-na", bangla: "চিড়িয়াখানা", german: "Zoo", tip: "„Tschi-ri-ja“ ist ein Vogel, „kha-na“ ein Haus für etwas.", register: "neutral" },
      { id: "l119-w2", germanPhonetic: "**sching**-ho", bangla: "সিংহ", german: "Löwe", tip: "Der König. Der heimliche Star ist hier aber der Tiger.", register: "neutral" },
      { id: "l119-w3", germanPhonetic: "**dschi**-raf", bangla: "জিরাফ", german: "Giraffe", tip: "Fast wie auf Deutsch, nur mit „Dsch“ am Anfang.", register: "neutral" },
      { id: "l119-w4", germanPhonetic: "**mo**-jur", bangla: "ময়ূর", german: "Pfau", tip: "Tanzt vor dem Regen, sagt man.", register: "neutral" },
      { id: "l119-w5", germanPhonetic: "**ku**-mir", bangla: "কুমির", german: "Krokodil", tip: "Lebt auch frei in den Sundarbans.", register: "neutral" },
      { id: "l119-w6", germanPhonetic: "**kha**-tscha", bangla: "খাঁচা", german: "Käfig", tip: "Für Vögel wie für Löwen.", register: "neutral" },
      { id: "l119-w7", germanPhonetic: "**ledsch**", bangla: "লেজ", german: "Schwanz (Tier)", tip: "Beim Pfau ist er die Hauptsache.", register: "neutral" },
    ],
    phrases: [
      { id: "l119-p1", germanPhonetic: "**sching**-ho **ko**-tha-i?", bangla: "সিংহ কোথায়?", german: "Wo ist der Löwe?", tip: "Meist im Schatten, und er schläft.", register: "neutral" },
      { id: "l119-p2", germanPhonetic: "**dschi**-ra-fer **go**-la **ko**-to **lom**-ba!", bangla: "জিরাফের গলা কত লম্বা!", german: "Wie lang der Hals der Giraffe ist!", tip: "„Ko-to“: wie sehr!", register: "neutral" },
      { id: "l119-p3", germanPhonetic: "**kha**-tschar **ka**-tsche **dsche**-o **na**", bangla: "খাঁচার কাছে যেও না", german: "Geh nicht an den Käfig heran.", tip: "Steht auf vielen Schildern.", register: "tumi" },
      { id: "l119-p4", germanPhonetic: "**mo**-jur **natsch**-tsche!", bangla: "ময়ূর নাচছে!", german: "Der Pfau tanzt!", tip: "Schnell die Kamera!", register: "neutral" },
    ],
    sentences: [
      { id: "l119-s1", germanPhonetic: "**mo**-ju-rer **ledsch** **khub** **schun**-dor **ar** **o**-nek **lom**-ba", bangla: "ময়ূরের লেজ খুব সুন্দর আর অনেক লম্বা", german: "Der Schwanz des Pfaus ist sehr schön und sehr lang.", tip: "„-er“ zeigt, wem etwas gehört.", register: "neutral" },
      { id: "l119-s2", germanPhonetic: "**ku**-mir **scha**-ra-din **ghu**-ma-i", bangla: "কুমির সারাদিন ঘুমায়", german: "Das Krokodil schläft den ganzen Tag.", tip: "Wie manche Leute am Freitag.", register: "neutral" },
      { id: "l119-s3", germanPhonetic: "**bagh** **ar** **sching**-ho **mang**-scho **kha**-i", bangla: "বাঘ আর সিংহ মাংস খায়", german: "Tiger und Löwen fressen Fleisch.", tip: "„Kha-i“ gilt für Menschen und Tiere.", register: "neutral" },
    ],
    dialogue: {
      scene: "Am Eingang des Zoos, es riecht nach Erdnüssen",
      lines: [
        { id: "l119-d1", speaker: "anika", germanPhonetic: "**e**-i-ta **tschi**-ri-ja-kha-na! **ah**-ge **ki** **dekh**-be?", bangla: "এইটা চিড়িয়াখানা! আগে কী দেখবে?", german: "Das ist der Zoo! Was willst du zuerst sehen?" },
        { id: "l119-d2", speaker: "learner", germanPhonetic: "**sching**-ho **ko**-tha-i?", bangla: "সিংহ কোথায়?", german: "Wo ist der Löwe?", wrongReplies: ["l46-p1", "l12-p4"] },
        { id: "l119-d3", speaker: "anika", germanPhonetic: "**o**-i-kha-ne! **kin**-tu **kha**-tschar **ka**-tsche **dsche**-o **na**!", bangla: "ওইখানে! কিন্তু খাঁচার কাছে যেও না!", german: "Da drüben! Aber geh nicht an den Käfig heran!" },
        { id: "l119-d4", speaker: "learner", germanPhonetic: "**de**-kho, **mo**-jur **natsch**-tsche! **ledsch**-ta **ko**-to **schun**-dor!", bangla: "দেখো, ময়ূর নাচছে! লেজটা কত সুন্দর!", german: "Schau, der Pfau tanzt! Wie schön sein Schwanz ist!", wrongReplies: ["l27-p2", "l49-p1"] },
        { id: "l119-d5", speaker: "anika", germanPhonetic: "**ar** **ku**-mir **ghu**-ma-i, **to**-mar **mo**-to!", bangla: "আর কুমির ঘুমায়, তোমার মতো!", german: "Und das Krokodil schläft, so wie du!" },
      ],
    },
  },
  {
    kind: "boss",
    number: 120,
    title: "Ein Tag, tausend Wünsche",
    situation: "Nach dem Zoobesuch sitzt ihr im Gras. Jeder verrät einen Traum, und einer davon hat eine Mähne.",
    dialogue: {
      scene: "Auf einer Wiese im Zoo, die Giraffe schaut zu",
      lines: [
        { id: "l120-d1", speaker: "fahim", germanPhonetic: "**tschi**-ri-ja-kha-na **da**-run! **de**-kho, **dschi**-raf!", bangla: "চিড়িয়াখানা দারুণ! দেখো, জিরাফ!", german: "Der Zoo ist super! Schau, eine Giraffe!" },
        { id: "l120-d2", speaker: "learner", germanPhonetic: "**go**-la **ko**-to **lom**-ba! **ar** **mo**-jur **natsch**-tsche!", bangla: "গলা কত লম্বা! আর ময়ূর নাচছে!", german: "Wie lang der Hals ist! Und der Pfau tanzt!", wrongReplies: ["l117-p1", "l118-p2"] },
        { id: "l120-d3", speaker: "subah", germanPhonetic: "**to**-mar **ek**-ta **it**-tscha **bo**-lo!", bangla: "তোমার একটা ইচ্ছা বলো!", german: "Verrate mir einen Wunsch!" },
        { id: "l120-d4", speaker: "learner", germanPhonetic: "**pro**-thom-bar **gho**-ra-i **tschor**-te **tscha**-i!", bangla: "প্রথমবার ঘোড়ায় চড়তে চাই!", german: "Ich möchte zum ersten Mal reiten!", wrongReplies: ["l119-p1", "l111-p4"] },
        { id: "l120-d5", speaker: "fahim", germanPhonetic: "**ah**-mi **ek**-ta **gi**-tar **tscha**-i! **ar** **tu**-mi?", bangla: "আমি একটা গিটার চাই! আর তুমি?", german: "Ich möchte eine Gitarre! Und du?" },
        { id: "l120-d6", speaker: "subah", germanPhonetic: "**ah**-mi **le**-khok **ho**-bo, **ar** **scha**-ra **du**-ni-ja **ghur**-bo!", bangla: "আমি লেখক হবো, আর সারা দুনিয়া ঘুরবো!", german: "Ich werde Schriftstellerin und reise um die ganze Welt!" },
        { id: "l120-d7", speaker: "learner", germanPhonetic: "**schop**-no **pu**-ron **hok**!", bangla: "স্বপ্ন পূরণ হোক!", german: "Möge dein Traum in Erfüllung gehen!", wrongReplies: ["l119-p3", "l118-p4"] },
        { id: "l120-d8", speaker: "fahim", germanPhonetic: "**dscho**-di **ah**-mi **sching**-ho **ho**-tam!", bangla: "যদি আমি সিংহ হতাম!", german: "Wenn ich ein Löwe wäre!" },
        { id: "l120-d9", speaker: "subah", germanPhonetic: "**ha** **ha**! **ta**-ho-le **kha**-tscha-i **tha**-ko!", bangla: "হা হা! তাহলে খাঁচায় থাকো!", german: "Haha! Dann bleib im Käfig!" },
        { id: "l120-d10", speaker: "learner", germanPhonetic: "**ar** **am**-ra **mang**-scho **di**-bo!", bangla: "আর আমরা মাংস দিবো!", german: "Und wir bringen dir Fleisch!" },
      ],
    },
  },
];
