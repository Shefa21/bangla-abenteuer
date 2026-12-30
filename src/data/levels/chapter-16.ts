import type { Level } from "../types.ts";

/**
 * Chapter 16: Notfall-Sätze II.
 *
 * The body, a cold in bed, an accident on the street and a lost passport. Doctors, strangers and officials are
 * addressed with "apni", friends with "tumi".
 *
 * Phonetics: as in chapter 1.
 */
export const chapter16: Level[] = [
  {
    kind: "teach",
    number: 76,
    title: "Kopf bis Fuß",
    situation: "Bei der Ärztin musst du zeigen, wo es wehtut. Dafür brauchst du die Wörter für den Körper.",
    words: [
      { id: "l76-w1", germanPhonetic: "**tschokh**", bangla: "চোখ", german: "Auge", tip: "Mit dem „kh“ hinten, wie beim Räuspern.", register: "neutral" },
      { id: "l76-w2", germanPhonetic: "**kan**", bangla: "কান", german: "Ohr", tip: "„Kan“ ohne Zögern, wie „kann“.", register: "neutral" },
      { id: "l76-w3", germanPhonetic: "**nak**", bangla: "নাক", german: "Nase", tip: "Kurz und knapp, wie eine Stupsnase.", register: "neutral" },
      { id: "l76-w4", germanPhonetic: "**mukh**", bangla: "মুখ", german: "Mund / Gesicht", tip: "Ein Wort für beides. „Mukh dho-o-a“ heißt „Gesicht waschen“.", register: "neutral" },
      { id: "l76-w5", germanPhonetic: "**dat**", bangla: "দাঁত", german: "Zahn", tip: "Das „a“ klingt leicht durch die Nase.", register: "neutral" },
      { id: "l76-w6", germanPhonetic: "**pa**", bangla: "পা", german: "Bein / Fuß", tip: "Ein Wort für Bein und Fuß. Praktisch!", register: "neutral" },
      { id: "l76-w7", germanPhonetic: "**pith**", bangla: "পিঠ", german: "Rücken", tip: "Nicht verwechseln mit „pi-tha“, dem Reiskuchen!", register: "neutral" },
    ],
    phrases: [
      { id: "l76-p1", germanPhonetic: "**ah**-mar **tscho**-khe **be**-tha", bangla: "আমার চোখে ব্যথা", german: "Mein Auge tut weh.", literal: "mein Auge-in Schmerz", tip: "Mit jedem Körperteil möglich: „ah-mar … be-tha“.", register: "neutral" },
      { id: "l76-p2", germanPhonetic: "**da**-te **khub** **be**-tha", bangla: "দাঁতে খুব ব্যথা", german: "Ich habe starke Zahnschmerzen.", tip: "Gegen Zahnweh hilft hier Nelke. Und dann der Zahnarzt.", register: "neutral" },
      { id: "l76-p3", germanPhonetic: "**pa**-e **le**-ge-tsche", bangla: "পায়ে লেগেছে", german: "Ich habe mich am Fuß verletzt.", literal: "Fuß-an getroffen", tip: "„Le-ge-tsche“: es hat getroffen, es tut weh.", register: "neutral" },
      { id: "l76-p4", germanPhonetic: "**mukh** **dhu**-je **na**-o", bangla: "মুখ ধুয়ে নাও", german: "Wasch dir das Gesicht.", tip: "Bei 35 Grad die beste Erfrischung.", register: "tumi" },
    ],
    sentences: [
      { id: "l76-s1", germanPhonetic: "**kan** **ar** **nak** **du**-i-ta-i **bon**-dho", bangla: "কান আর নাক দুইটাই বন্ধ", german: "Ohren und Nase sind beide zu.", tip: "„Du-i-ta-i“ heißt „beide“.", register: "neutral" },
      { id: "l76-s2", germanPhonetic: "**scha**-ra-din **bo**-sche **bo**-sche **pi**-the **be**-tha", bangla: "সারাদিন বসে বসে পিঠে ব্যথা", german: "Vom ganzen Tag Sitzen tut der Rücken weh.", tip: "„Bo-sche bo-sche“: immerzu sitzend.", register: "neutral" },
      { id: "l76-s3", germanPhonetic: "**dak**-tar **tschokh** **dekh**-ben", bangla: "ডাক্তার চোখ দেখবেন", german: "Der Arzt schaut sich das Auge an.", tip: "„Dekh-ben“ ist die höfliche Form von „sehen“.", register: "neutral" },
    ],
    dialogue: {
      scene: "Im Sprechzimmer, die Ärztin schaut von ihren Notizen auf",
      lines: [
        { id: "l76-d1", speaker: "aerztin", germanPhonetic: "**bo**-schen. **ki** **scho**-mosch-scha?", bangla: "বসেন। কী সমস্যা?", german: "Setzen Sie sich. Was fehlt Ihnen?" },
        { id: "l76-d2", speaker: "learner", germanPhonetic: "**ah**-mar **tscho**-khe **be**-tha", bangla: "আমার চোখে ব্যথা", german: "Mein Auge tut weh.", wrongReplies: ["l13-p1", "l31-p4"] },
        { id: "l76-d3", speaker: "aerztin", germanPhonetic: "**ko**-be **the**-ke?", bangla: "কবে থেকে?", german: "Seit wann?" },
        { id: "l76-d4", speaker: "learner", germanPhonetic: "**kal**-ke **the**-ke. **ar** **da**-te **khub** **be**-tha.", bangla: "কালকে থেকে। আর দাঁতে খুব ব্যথা।", german: "Seit gestern. Und ich habe starke Zahnschmerzen.", wrongReplies: ["l33-p1", "l23-p3"] },
        { id: "l76-d5", speaker: "aerztin", germanPhonetic: "**da**-ter **dschon**-no **on**-no **dak**-tar **lag**-be.", bangla: "দাঁতের জন্য অন্য ডাক্তার লাগবে।", german: "Für die Zähne brauchen Sie einen anderen Arzt." },
      ],
    },
  },
  {
    kind: "teach",
    number: 77,
    title: "Erkältet im Bett",
    situation: "Die Klimaanlage war zu kalt, und jetzt liegst du im Bett. Shefa kommt mit Tee und guten Ratschlägen.",
    words: [
      { id: "l77-w1", germanPhonetic: "**ka**-schi", bangla: "কাশি", german: "Husten", tip: "Klingt ein bisschen wie Husten selbst.", register: "neutral" },
      { id: "l77-w2", germanPhonetic: "**schor**-di", bangla: "সর্দি", german: "Schnupfen / Erkältung", tip: "Kommt oft vom Wechsel zwischen Hitze und Klimaanlage.", register: "neutral" },
      { id: "l77-w3", germanPhonetic: "**bo**-mi", bangla: "বমি", german: "Erbrechen", tip: "„Bo-mi bo-mi la-ge“: Mir ist übel.", register: "neutral" },
      { id: "l77-w4", germanPhonetic: "**e**-lar-dschi", bangla: "এলার্জি", german: "Allergie", tip: "Vom englischen „allergy“.", register: "neutral" },
      { id: "l77-w5", germanPhonetic: "**rok**-to", bangla: "রক্ত", german: "Blut", tip: "Im Notfall wichtig. Blutspenden ist hier sehr verbreitet.", register: "neutral" },
      { id: "l77-w6", germanPhonetic: "**bisch**-ram", bangla: "বিশ্রাম", german: "Ruhe / Erholung", tip: "Das Rezept jeder Tante: Bisch-ram und Hühnersuppe.", register: "neutral" },
      { id: "l77-w7", germanPhonetic: "**hahs**-pa-tal", bangla: "হাসপাতাল", german: "Krankenhaus", tip: "Vom englischen „hospital“. Gut zu kennen, hoffentlich nie zu brauchen.", register: "neutral" },
    ],
    phrases: [
      { id: "l77-p1", germanPhonetic: "**ah**-mar **schor**-di **le**-ge-tsche", bangla: "আমার সর্দি লেগেছে", german: "Ich habe mich erkältet.", literal: "mir Erkältung hat getroffen", tip: "Die Erkältung „trifft“ dich.", register: "neutral" },
      { id: "l77-p2", germanPhonetic: "**bo**-mi **bo**-mi **lag**-tsche", bangla: "বমি বমি লাগছে", german: "Mir ist übel.", tip: "Doppelt gesagt: Es ist noch nicht passiert, aber fast.", register: "neutral" },
      { id: "l77-p3", germanPhonetic: "**bisch**-ram **na**-o", bangla: "বিশ্রাম নাও", german: "Ruh dich aus.", literal: "Ruhe nimm", tip: "Man „nimmt“ sich Ruhe. Das sollte man öfter tun.", register: "tumi" },
      { id: "l77-p4", germanPhonetic: "**hahs**-pa-ta-le **dsche**-te **ho**-be", bangla: "হাসপাতালে যেতে হবে", german: "Wir müssen ins Krankenhaus.", tip: "Hoffentlich brauchst du diesen Satz nie.", register: "neutral" },
    ],
    sentences: [
      { id: "l77-s1", germanPhonetic: "**ra**-te **khub** **ka**-schi **ho**-i", bangla: "রাতে খুব কাশি হয়", german: "Nachts huste ich viel.", tip: "„Ka-schi ho-i“: Husten passiert.", register: "neutral" },
      { id: "l77-s2", germanPhonetic: "**ah**-mar **tsching**-ri-te **e**-lar-dschi **ah**-tsche", bangla: "আমার চিংড়িতে এলার্জি আছে", german: "Ich bin allergisch gegen Garnelen.", tip: "Wichtig am Strand und auf jeder Hochzeit.", register: "neutral" },
      { id: "l77-s3", germanPhonetic: "**go**-rom **pa**-ni **ar** **mo**-dhu **kha**-o", bangla: "গরম পানি আর মধু খাও", german: "Trink heißes Wasser mit Honig.", tip: "Auf Bangla „isst“ man auch Getränke.", register: "tumi" },
    ],
    dialogue: {
      scene: "Du liegst im Bett, Shefa bringt Tee",
      lines: [
        { id: "l77-d1", speaker: "shefa", germanPhonetic: "**ki** **ho**-je-tsche? **tu**-mi **thik** **ah**-tscho?", bangla: "কী হয়েছে? তুমি ঠিক আছো?", german: "Was ist los? Geht es dir gut?" },
        { id: "l77-d2", speaker: "learner", germanPhonetic: "**ah**-mar **schor**-di **le**-ge-tsche, **ar** **ka**-schi.", bangla: "আমার সর্দি লেগেছে, আর কাশি।", german: "Ich bin erkältet und huste.", wrongReplies: ["l13-p1", "l38-p4"] },
        { id: "l77-d3", speaker: "shefa", germanPhonetic: "**go**-rom **pa**-ni **ar** **mo**-dhu **kha**-o. **bisch**-ram **na**-o!", bangla: "গরম পানি আর মধু খাও। বিশ্রাম নাও!", german: "Trink heißes Wasser mit Honig. Ruh dich aus!" },
        { id: "l77-d4", speaker: "learner", germanPhonetic: "**ar** **bo**-mi **bo**-mi **lag**-tsche.", bangla: "আর বমি বমি লাগছে।", german: "Und mir ist übel.", wrongReplies: ["l33-p1", "l31-p4"] },
        { id: "l77-d5", speaker: "shefa", germanPhonetic: "**dschor** **ah**-tsche? **ta**-ho-le **dak**-tar **dak**-bo.", bangla: "জ্বর আছে? তাহলে ডাক্তার ডাকবো।", german: "Hast du Fieber? Dann rufe ich einen Arzt." },
      ],
    },
  },
  {
    kind: "teach",
    number: 78,
    title: "Unfall an der Kreuzung",
    situation: "Vor dir kippt eine Rikscha um. Jetzt heißt es: ruhig bleiben und Hilfe holen.",
    words: [
      { id: "l78-w1", germanPhonetic: "**dur**-gho-to-na", bangla: "দুর্ঘটনা", german: "Unfall", tip: "Ein langes Wort für einen kurzen Moment.", register: "neutral" },
      { id: "l78-w2", germanPhonetic: "**ah**-gun", bangla: "আগুন", german: "Feuer", tip: "„Ah-gun!“ rufen, wenn es brennt. Laut!", register: "neutral" },
      { id: "l78-w3", germanPhonetic: "**schab**-dhan", bangla: "সাবধান", german: "Vorsicht", tip: "Steht auf vielen Schildern. Und Mütter rufen es ständig.", register: "neutral" },
      { id: "l78-w4", germanPhonetic: "**dscho**-ru-ri", bangla: "জরুরি", german: "dringend", tip: "Die Notaufnahme heißt „dscho-ru-ri bi-bhag“.", register: "neutral" },
      { id: "l78-w5", germanPhonetic: "**em**-bu-lens", bangla: "অ্যাম্বুলেন্স", german: "Krankenwagen", tip: "Die Notrufnummer in Bangladesch ist 999.", register: "neutral" },
      { id: "l78-w6", germanPhonetic: "**ah**-ho-to", bangla: "আহত", german: "verletzt", tip: "Wichtig, um am Telefon die Lage zu schildern.", register: "neutral" },
      { id: "l78-w7", germanPhonetic: "**ni**-ra-pod", bangla: "নিরাপদ", german: "sicher (ungefährlich)", tip: "„Ni-ra-pod“ heißt „ohne Gefahr“.", register: "neutral" },
    ],
    phrases: [
      { id: "l78-p1", germanPhonetic: "**schab**-dha-ne **dscha**-o", bangla: "সাবধানে যাও", german: "Pass auf dich auf.", literal: "vorsichtig geh", tip: "Der Abschiedssatz jeder Mutter.", register: "tumi" },
      { id: "l78-p2", germanPhonetic: "**em**-bu-lens **da**-ken!", bangla: "অ্যাম্বুলেন্স ডাকেন!", german: "Rufen Sie einen Krankenwagen!", tip: "Laut und deutlich, mit „Da-ken“.", register: "apni" },
      { id: "l78-p3", germanPhonetic: "**ke**-u **ah**-ho-to?", bangla: "কেউ আহত?", german: "Ist jemand verletzt?", tip: "„Ke-u“ heißt „jemand“.", register: "neutral" },
      { id: "l78-p4", germanPhonetic: "**e**-i-kha-ne **ni**-ra-pod", bangla: "এইখানে নিরাপদ", german: "Hier ist es sicher.", tip: "Beruhigt jeden.", register: "neutral" },
    ],
    sentences: [
      { id: "l78-s1", germanPhonetic: "**ras**-ta-i **ek**-ta **dur**-gho-to-na **ho**-je-tsche", bangla: "রাস্তায় একটা দুর্ঘটনা হয়েছে", german: "Auf der Straße ist ein Unfall passiert.", tip: "So beginnt jeder Anruf beim Notruf.", register: "neutral", alsoCorrect: ["একটা দুর্ঘটনা হয়েছে রাস্তায়"] },
      { id: "l78-s2", germanPhonetic: "**ah**-gun **le**-ge-tsche, **ta**-ra-ta-ri **ber** **ho**-o", bangla: "আগুন লেগেছে, তাড়াতাড়ি বের হও", german: "Es brennt, schnell raus!", tip: "„Ber ho-o“ heißt „geh raus“.", register: "tumi" },
      { id: "l78-s3", germanPhonetic: "**e**-i-ta **dscho**-ru-ri, **plis** **scha**-hadsch-dscho **ko**-ren", bangla: "এইটা জরুরি, প্লিজ সাহায্য করেন", german: "Das ist dringend, bitte helfen Sie.", tip: "„Ko-ren“: die höfliche Bitte.", register: "apni" },
    ],
    dialogue: {
      scene: "An einer Kreuzung, eine Rikscha liegt auf der Seite",
      lines: [
        { id: "l78-d1", speaker: "passant", germanPhonetic: "**dur**-gho-to-na! **ke**-u **ah**-ho-to?", bangla: "দুর্ঘটনা! কেউ আহত?", german: "Ein Unfall! Ist jemand verletzt?" },
        { id: "l78-d2", speaker: "learner", germanPhonetic: "**hä**! **em**-bu-lens **da**-ken!", bangla: "হ্যাঁ! অ্যাম্বুলেন্স ডাকেন!", german: "Ja! Rufen Sie einen Krankenwagen!", wrongReplies: ["l33-p1", "l12-p4"] },
        { id: "l78-d3", speaker: "passant", germanPhonetic: "**ah**-mi **dak**-tschi! **ap**-ni **thik** **ah**-tschen?", bangla: "আমি ডাকছি! আপনি ঠিক আছেন?", german: "Ich rufe an! Sind Sie in Ordnung?" },
        { id: "l78-d4", speaker: "learner", germanPhonetic: "**ah**-mi **thik** **ah**-tschi, **kin**-tu **rik**-scha-o-a-la **ah**-ho-to.", bangla: "আমি ঠিক আছি, কিন্তু রিকশাওয়ালা আহত।", german: "Mir geht es gut, aber der Rikschafahrer ist verletzt.", wrongReplies: ["l13-p1", "l38-p4"] },
        { id: "l78-d5", speaker: "rikschafahrer", germanPhonetic: "**ah**-mar **pa**-e **be**-tha …", bangla: "আমার পায়ে ব্যথা …", german: "Mein Bein tut weh …" },
        { id: "l78-d6", speaker: "passant", germanPhonetic: "**schab**-dhan! **e**-i-kha-ne **bo**-schen, **e**-i-kha-ne **ni**-ra-pod.", bangla: "সাবধান! এইখানে বসেন, এইখানে নিরাপদ।", german: "Vorsicht! Setzen Sie sich hierher, hier ist es sicher." },
      ],
    },
  },
  {
    kind: "teach",
    number: 79,
    title: "Bei der Botschaft",
    situation: "Ein Dokument fehlt, und du musst zur Botschaft. Formulare, Schalter, Unterschriften: Geduld ist gefragt.",
    words: [
      { id: "l79-w1", germanPhonetic: "**du**-ta-bahs", bangla: "দূতাবাস", german: "Botschaft", tip: "„Dut“ heißt Bote, „bahs“ Wohnort. Also: das Haus der Boten.", register: "neutral" },
      { id: "l79-w2", germanPhonetic: "**bhi**-ssa", bangla: "ভিসা", german: "Visum", tip: "Wie auf Deutsch, nur mit „bh“.", register: "neutral" },
      { id: "l79-w3", germanPhonetic: "**form**", bangla: "ফর্ম", german: "Formular", tip: "Vom englischen „form“. Es gibt immer noch eins.", register: "neutral" },
      { id: "l79-w4", germanPhonetic: "**scho**-i", bangla: "সই", german: "Unterschrift", tip: "„Scho-i ko-ren“: Unterschreiben Sie.", register: "neutral" },
      { id: "l79-w5", germanPhonetic: "**ka**-godsch", bangla: "কাগজ", german: "Papier / Dokument", tip: "„Ka-godsch-potro“ sind alle Unterlagen zusammen.", register: "neutral" },
      { id: "l79-w6", germanPhonetic: "**ka**-un-tar", bangla: "কাউন্টার", german: "Schalter", tip: "Vom englischen „counter“.", register: "neutral" },
      { id: "l79-w7", germanPhonetic: "**ah**-be-don", bangla: "আবেদন", german: "Antrag", tip: "Ein förmliches Wort. Im Amt hörst du es ständig.", register: "neutral" },
    ],
    phrases: [
      { id: "l79-p1", germanPhonetic: "**e**-i-kha-ne **scho**-i **ko**-ren", bangla: "এইখানে সই করেন", german: "Unterschreiben Sie hier.", tip: "Meist auf drei Seiten hintereinander.", register: "apni" },
      { id: "l79-p2", germanPhonetic: "**kon** **ka**-un-ta-re **dscha**-bo?", bangla: "কোন কাউন্টারে যাবো?", german: "Zu welchem Schalter muss ich?", tip: "Die Antwort: Erst Schalter 3, dann 7, dann wieder 3.", register: "neutral" },
      { id: "l79-p3", germanPhonetic: "**ah**-mar **pass**-port **ha**-ri-je **ge**-tsche", bangla: "আমার পাসপোর্ট হারিয়ে গেছে", german: "Mein Pass ist verloren gegangen.", tip: "„Ha-ri-je ge-tsche“: ist verloren gegangen.", register: "neutral" },
      { id: "l79-p4", germanPhonetic: "**form**-ta **ko**-tha-i **pa**-bo?", bangla: "ফর্মটা কোথায় পাবো?", german: "Wo bekomme ich das Formular?", tip: "„Pa-bo“ heißt „ich bekomme“ oder „ich finde“.", register: "neutral" },
    ],
    sentences: [
      { id: "l79-s1", germanPhonetic: "**bhi**-ssar **dschon**-no **o**-nek **ka**-godsch **la**-ge", bangla: "ভিসার জন্য অনেক কাগজ লাগে", german: "Für das Visum braucht man viele Dokumente.", tip: "Und noch eine Kopie von jedem.", register: "neutral" },
      { id: "l79-s2", germanPhonetic: "**ah**-mi **ah**-be-don **dscho**-ma **di**-je-tschi", bangla: "আমি আবেদন জমা দিয়েছি", german: "Ich habe den Antrag abgegeben.", tip: "„Dscho-ma de-o-a“: abgeben, einreichen.", register: "neutral" },
      { id: "l79-s3", germanPhonetic: "**dschar**-man **du**-ta-bahs **gul**-scha-ne", bangla: "জার্মান দূতাবাস গুলশানে", german: "Die deutsche Botschaft ist in Gulshan.", tip: "Gulshan ist das Viertel der Botschaften.", register: "neutral" },
    ],
    dialogue: {
      scene: "In der Schlange vor der Botschaft",
      lines: [
        { id: "l79-d1", speaker: "learner", germanPhonetic: "**bha**-i, **kon** **ka**-un-ta-re **dscha**-bo?", bangla: "ভাই, কোন কাউন্টারে যাবো?", german: "Entschuldigung, zu welchem Schalter muss ich?" },
        { id: "l79-d2", speaker: "passant", germanPhonetic: "**ki** **dschon**-no? **bhi**-ssa?", bangla: "কী জন্য? ভিসা?", german: "Wofür? Visum?" },
        { id: "l79-d3", speaker: "learner", germanPhonetic: "**na**, **ah**-mar **pass**-port **ha**-ri-je **ge**-tsche.", bangla: "না, আমার পাসপোর্ট হারিয়ে গেছে।", german: "Nein, mein Pass ist verloren gegangen.", wrongReplies: ["l33-p1", "l12-p4"] },
        { id: "l79-d4", speaker: "passant", germanPhonetic: "**tin** **nam**-bar **ka**-un-tar. **ah**-ge **form**-ta **nen**.", bangla: "তিন নাম্বার কাউন্টার। আগে ফর্মটা নেন।", german: "Schalter drei. Nehmen Sie erst das Formular." },
        { id: "l79-d5", speaker: "learner", germanPhonetic: "**form**-ta **ko**-tha-i **pa**-bo?", bangla: "ফর্মটা কোথায় পাবো?", german: "Wo bekomme ich das Formular?", wrongReplies: ["l27-p2", "l31-p4"] },
        { id: "l79-d6", speaker: "passant", germanPhonetic: "**o**-i-kha-ne. **tar**-por **e**-i-kha-ne **scho**-i **kor**-ben.", bangla: "ওইখানে। তারপর এইখানে সই করবেন।", german: "Dort drüben. Dann unterschreiben Sie hier." },
      ],
    },
  },
  {
    kind: "boss",
    number: 80,
    title: "Der Pass ist weg!",
    situation: "Mitten in der Stadt merkst du: Der Pass ist nicht mehr in der Tasche. Zum Glück ist Fahim da.",
    dialogue: {
      scene: "Vor einem Teestand in Gulshan",
      lines: [
        { id: "l80-d1", speaker: "fahim", germanPhonetic: "**ki** **ho**-je-tsche? **tu**-mi **thik** **ah**-tscho?", bangla: "কী হয়েছে? তুমি ঠিক আছো?", german: "Was ist los? Geht es dir gut?" },
        { id: "l80-d2", speaker: "learner", germanPhonetic: "**na**! **ah**-mar **pass**-port **ha**-ri-je **ge**-tsche!", bangla: "না! আমার পাসপোর্ট হারিয়ে গেছে!", german: "Nein! Mein Pass ist weg!", wrongReplies: ["l33-p1", "l38-p4"] },
        { id: "l80-d3", speaker: "fahim", germanPhonetic: "**tschin**-ta **ko**-ro **na**. **ah**-ge **pu**-lisch-ke **fon** **ko**-ri.", bangla: "চিন্তা করো না। আগে পুলিশকে ফোন করি।", german: "Keine Sorge. Erst rufen wir die Polizei an." },
        { id: "l80-d4", speaker: "passant", germanPhonetic: "**bha**-i, **e**-i-ta **ki** **ap**-nar **beg**?", bangla: "ভাই, এইটা কি আপনার ব্যাগ?", german: "Entschuldigung, ist das Ihre Tasche?" },
        { id: "l80-d5", speaker: "learner", germanPhonetic: "**hä**! **kin**-tu **pass**-port **na**-i.", bangla: "হ্যাঁ! কিন্তু পাসপোর্ট নাই।", german: "Ja! Aber der Pass ist nicht drin.", wrongReplies: ["l13-p1", "l12-p4"] },
        { id: "l80-d6", speaker: "fahim", germanPhonetic: "**du**-ta-ba-sche **dsche**-te **ho**-be. **e**-i-ta **dscho**-ru-ri!", bangla: "দূতাবাসে যেতে হবে। এইটা জরুরি!", german: "Wir müssen zur Botschaft. Das ist dringend!" },
        { id: "l80-d7", speaker: "learner", germanPhonetic: "**dhon**-no-bad, **dost**! **tu**-mi **schob**-scho-mo-i **pa**-sche **ah**-tscho.", bangla: "ধন্যবাদ, দোস্ত! তুমি সবসময় পাশে আছো।", german: "Danke, Kumpel! Du bist immer für mich da.", wrongReplies: ["l46-p1", "l32-p3"] },
        { id: "l80-d8", speaker: "fahim", germanPhonetic: "**du**-ta-ba-sche **form**-ta **na**-o, **tar**-por **scho**-i **ko**-ro.", bangla: "দূতাবাসে ফর্মটা নাও, তারপর সই করো।", german: "Hol dir in der Botschaft das Formular und unterschreib es." },
        { id: "l80-d9", speaker: "learner", germanPhonetic: "**o**-nek **ka**-godsch **la**-ge! **uf**!", bangla: "অনেক কাগজ লাগে! উফ!", german: "Da braucht man so viele Papiere! Uff!" },
        { id: "l80-d10", speaker: "fahim", germanPhonetic: "**scho**-mosch-scha **na**-i, **am**-ra **par**-bo!", bangla: "সমস্যা নাই, আমরা পারবো!", german: "Kein Problem, wir schaffen das!" },
      ],
    },
  },
];
