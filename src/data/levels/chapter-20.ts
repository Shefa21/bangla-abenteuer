import type { Level } from "../types.ts";

/**
 * Chapter 20: Dampf ablassen II.
 *
 * Waiting at an office, trouble in the building, bad food, and the cricket final. Light-hearted grumbling
 * without politics, as in chapter 10. Strangers and sellers are addressed with "apni", friends with "tumi".
 *
 * Phonetics: as in chapter 1.
 */
export const chapter20: Level[] = [
  {
    kind: "teach",
    number: 96,
    title: "Warten, warten, warten",
    situation: "Sadman und du steht seit Stunden in einer Behörde an. Und dann fällt auch noch das System aus.",
    words: [
      { id: "l96-w1", germanPhonetic: "**o**-pek-kha", bangla: "অপেক্ষা", german: "Warten", tip: "„O-pek-kha ko-ren“: Warten Sie. Das hörst du oft.", register: "neutral" },
      { id: "l96-w2", germanPhonetic: "**la**-in", bangla: "লাইন", german: "Schlange (zum Anstehen)", tip: "Vom englischen „line“. Wird auch zum Drängeln benutzt.", register: "neutral" },
      { id: "l96-w3", germanPhonetic: "**ni**-om", bangla: "নিয়ম", german: "Regel", tip: "„E-i-ta-i ni-om“: So ist halt die Regel.", register: "neutral" },
      { id: "l96-w4", germanPhonetic: "**dscha**-me-la", bangla: "ঝামেলা", german: "Ärger / Umstände", tip: "Eines der meistgebrauchten Wörter in Dhaka.", register: "neutral" },
      { id: "l96-w5", germanPhonetic: "**fa**-il", bangla: "ফাইল", german: "Akte", tip: "Akten wandern hier gern von Tisch zu Tisch.", register: "neutral" },
      { id: "l96-w6", germanPhonetic: "**ssis**-tem", bangla: "সিস্টেম", german: "System", tip: "„Ssis-tem da-un“: die liebste Ausrede jedes Schalters.", register: "neutral" },
      { id: "l96-w7", germanPhonetic: "**bar**-bar", bangla: "বারবার", german: "immer wieder", literal: "Mal-Mal", tip: "„Bar“ heißt „Mal“. Doppelt gesagt: wieder und wieder.", register: "neutral" },
    ],
    phrases: [
      { id: "l96-p1", germanPhonetic: "**ar** **ko**-to **o**-pek-kha?", bangla: "আর কত অপেক্ষা?", german: "Wie lange denn noch?", literal: "noch wie viel Warten", tip: "Mit einem tiefen Seufzer.", register: "neutral" },
      { id: "l96-p2", germanPhonetic: "**la**-i-ne **da**-ran", bangla: "লাইনে দাঁড়ান", german: "Stellen Sie sich an.", tip: "„Da-ran“: Stellen Sie sich hin.", register: "apni" },
      { id: "l96-p3", germanPhonetic: "**ki** **dscha**-me-la!", bangla: "কী ঝামেলা!", german: "Was für ein Ärger!", tip: "Passt zu fast allem im Leben.", register: "neutral" },
      { id: "l96-p4", germanPhonetic: "**ssis**-tem **da**-un", bangla: "সিস্টেম ডাউন", german: "Das System ist ausgefallen.", tip: "Halb Englisch, ganz frustrierend.", register: "neutral" },
    ],
    sentences: [
      { id: "l96-s1", germanPhonetic: "**bar**-bar **e**-ki **ka**-godsch **tscha**-i", bangla: "বারবার একই কাগজ চায়", german: "Sie wollen immer wieder dasselbe Papier.", tip: "„E-ki“ heißt „dasselbe“.", register: "neutral" },
      { id: "l96-s2", germanPhonetic: "**e**-i-ta-i **ni**-om, **ki**-tschu **ko**-rar **na**-i", bangla: "এইটাই নিয়ম, কিছু করার নাই", german: "So ist halt die Regel, da kann man nichts machen.", tip: "Ein Satz, der jede Diskussion beendet.", register: "neutral" },
      { id: "l96-s3", germanPhonetic: "**ah**-mar **fa**-il **ko**-tha-i **ge**-lo?", bangla: "আমার ফাইল কোথায় গেলো?", german: "Wo ist meine Akte hin?", tip: "Die Akte ist im Urlaub. Sagt man.", register: "neutral" },
    ],
    dialogue: {
      scene: "In einer Behörde, seit drei Stunden in der Schlange",
      lines: [
        { id: "l96-d1", speaker: "sadman", germanPhonetic: "**ar** **ko**-to **o**-pek-kha? **tin** **ghon**-ta!", bangla: "আর কত অপেক্ষা? তিন ঘণ্টা!", german: "Wie lange denn noch? Drei Stunden!" },
        { id: "l96-d2", speaker: "learner", germanPhonetic: "**ki** **dscha**-me-la!", bangla: "কী ঝামেলা!", german: "Was für ein Ärger!", wrongReplies: ["l33-p1", "l12-p4"] },
        { id: "l96-d3", speaker: "sadman", germanPhonetic: "**e**-khon **bol**-tsche, **ssis**-tem **da**-un!", bangla: "এখন বলছে, সিস্টেম ডাউন!", german: "Jetzt heißt es, das System ist ausgefallen!" },
        { id: "l96-d4", speaker: "learner", germanPhonetic: "**bar**-bar **e**-ki **ko**-tha!", bangla: "বারবার একই কথা!", german: "Immer wieder dasselbe!", wrongReplies: ["l27-p2", "l31-p4"] },
        { id: "l96-d5", speaker: "sadman", germanPhonetic: "**e**-i-ta-i **ni**-om, **bha**-i. **ki**-tschu **ko**-rar **na**-i.", bangla: "এইটাই নিয়ম, ভাই। কিছু করার নাই।", german: "So ist halt die Regel. Da kann man nichts machen." },
      ],
    },
  },
  {
    kind: "teach",
    number: 97,
    title: "Ärger im Haus",
    situation: "Der Aufzug ist kaputt, der Nachbar laut, und an der Wand läuft Wasser herunter. Im Treppenhaus wird geschimpft.",
    words: [
      { id: "l97-w1", germanPhonetic: "**pro**-ti-be-schi", bangla: "প্রতিবেশী", german: "Nachbar(in)", tip: "Nachbarn sind hier fast Familie. Mit allem, was dazugehört.", register: "neutral" },
      { id: "l97-w2", germanPhonetic: "**ah**-o-adsch", bangla: "আওয়াজ", german: "Lärm / Geräusch", tip: "Hupen, Hochzeitsmusik, Bohrmaschinen: In Dhaka gibt es immer „ah-o-adsch“.", register: "neutral" },
      { id: "l97-w3", germanPhonetic: "**de**-al", bangla: "দেয়াল", german: "Wand / Mauer", tip: "In der Regenzeit werden manche Wände grün.", register: "neutral" },
      { id: "l97-w4", germanPhonetic: "**schi**-ri", bangla: "সিঁড়ি", german: "Treppe", tip: "Wenn der Strom weg ist, der einzige Weg nach oben.", register: "neutral" },
      { id: "l97-w5", germanPhonetic: "**lift**", bangla: "লিফট", german: "Aufzug", tip: "Vom britischen „lift“.", register: "neutral" },
      { id: "l97-w6", germanPhonetic: "**par**-king", bangla: "পার্কিং", german: "Parkplatz", tip: "Seltener als Gold in Dhaka.", register: "neutral" },
      { id: "l97-w7", germanPhonetic: "**ba**-ri-o-a-la", bangla: "বাড়িওয়ালা", german: "Vermieter", literal: "Haus-Mann", tip: "„-o-a-la“ ist der, der etwas hat oder macht. Wie „rik-scha-o-a-la“.", register: "neutral" },
    ],
    phrases: [
      { id: "l97-p1", germanPhonetic: "**lift** **ah**-bar **nosch**-to!", bangla: "লিফট আবার নষ্ট!", german: "Der Aufzug ist schon wieder kaputt!", tip: "„Nosch-to“: kaputt. Kennst du von der Uhr.", register: "neutral", alsoCorrect: ["আবার লিফট নষ্ট"] },
      { id: "l97-p2", germanPhonetic: "**e**-to **ah**-o-adsch **ke**-no?", bangla: "এত আওয়াজ কেন?", german: "Warum ist es so laut?", tip: "Nachts um zwei sehr berechtigt.", register: "neutral" },
      { id: "l97-p3", germanPhonetic: "**ba**-ri-o-a-la **ki**-tschu **ko**-re **na**", bangla: "বাড়িওয়ালা কিছু করে না", german: "Der Vermieter tut nichts.", tip: "Ein Klassiker unter Mietern auf der ganzen Welt.", register: "neutral" },
      { id: "l97-p4", germanPhonetic: "**schi**-ri **di**-je **o**-tho", bangla: "সিঁড়ি দিয়ে ওঠো", german: "Nimm die Treppe.", literal: "Treppe mit steig", tip: "Gut für die Beine, schlecht für die Laune.", register: "tumi" },
    ],
    sentences: [
      { id: "l97-s1", germanPhonetic: "**pa**-scher **pro**-ti-be-schi **scha**-ra-rat **gan** **ba**-dscha-i", bangla: "পাশের প্রতিবেশী সারারাত গান বাজায়", german: "Der Nachbar nebenan spielt die ganze Nacht Musik.", tip: "„Scha-ra-rat“: die ganze Nacht. Wie „scha-ra-din“.", register: "neutral" },
      { id: "l97-s2", germanPhonetic: "**de**-a-le **pa**-ni **por**-tsche", bangla: "দেয়ালে পানি পড়ছে", german: "An der Wand läuft Wasser herunter.", tip: "„Por-tsche“: fällt gerade.", register: "neutral" },
      { id: "l97-s3", germanPhonetic: "**par**-king-e **schob**-scho-mo-i **on**-ner **ga**-ri", bangla: "পার্কিংয়ে সবসময় অন্যের গাড়ি", german: "Auf meinem Parkplatz steht immer ein fremdes Auto.", tip: "„On-ner“: von jemand anderem.", register: "neutral" },
    ],
    dialogue: {
      scene: "Im Treppenhaus, die Nachbarin schleppt Einkaufstüten",
      lines: [
        { id: "l97-d1", speaker: "nachbarin", germanPhonetic: "**lift** **ah**-bar **nosch**-to! **dosch** **to**-la **he**-te **uth**-bo?", bangla: "লিফট আবার নষ্ট! দশ তলা হেঁটে উঠবো?", german: "Der Aufzug ist schon wieder kaputt! Zehn Stockwerke zu Fuß?" },
        { id: "l97-d2", speaker: "learner", germanPhonetic: "**uf**! **ah**-mi **beg**-ta **ni**-bo?", bangla: "উফ! আমি ব্যাগটা নিবো?", german: "Uff! Soll ich die Tasche nehmen?", wrongReplies: ["l33-p1", "l12-p4"] },
        { id: "l97-d3", speaker: "nachbarin", germanPhonetic: "**dhon**-no-bad! **ar** **kal**-ke **ra**-te **e**-to **ah**-o-adsch **ke**-no?", bangla: "ধন্যবাদ! আর কালকে রাতে এত আওয়াজ কেন?", german: "Danke! Und warum war es gestern Nacht so laut?" },
        { id: "l97-d4", speaker: "learner", germanPhonetic: "**pa**-scher **pro**-ti-be-schi **scha**-ra-rat **gan** **ba**-dscha-i!", bangla: "পাশের প্রতিবেশী সারারাত গান বাজায়!", german: "Der Nachbar nebenan spielt die ganze Nacht Musik!", wrongReplies: ["l13-p1", "l31-p4"] },
        { id: "l97-d5", speaker: "nachbarin", germanPhonetic: "**ba**-ri-o-a-la **ki**-tschu **ko**-re **na**! **dhur**!", bangla: "বাড়িওয়ালা কিছু করে না! ধুর!", german: "Der Vermieter tut nichts! Mist!" },
      ],
    },
  },
  {
    kind: "teach",
    number: 98,
    title: "Das war nicht frisch!",
    situation: "Im kleinen Imbiss um die Ecke geht heute alles schief. Alvi und du beschwert euch, laut und deutlich.",
    words: [
      { id: "l98-w1", germanPhonetic: "**bhe**-dschal", bangla: "ভেজাল", german: "gepanscht / verfälscht", tip: "Milch mit Wasser, Honig mit Zucker: Davor warnt man hier gern.", register: "neutral" },
      { id: "l98-w2", germanPhonetic: "**ba**-schi", bangla: "বাসি", german: "nicht frisch / von gestern", tip: "Das Gegenteil von „ta-dscha“.", register: "neutral" },
      { id: "l98-w3", germanPhonetic: "**po**-tscha", bangla: "পচা", german: "verdorben / faul", tip: "Auch als Schimpfwort für schlechte Filme.", register: "neutral" },
      { id: "l98-w4", germanPhonetic: "**ma**-tschi", bangla: "মাছি", german: "Fliege", tip: "Nicht verwechseln mit „matsch“, Fisch. Wobei sie oft zusammen auftauchen.", register: "neutral" },
      { id: "l98-w5", germanPhonetic: "**nong**-ra", bangla: "নোংরা", german: "dreckig", tip: "Sag es leise, wenn die Köchin zuhört.", register: "neutral" },
      { id: "l98-w6", germanPhonetic: "**fe**-rot", bangla: "ফেরত", german: "zurück (Geld, Ware)", tip: "„Fe-rot den“: Geben Sie es zurück.", register: "neutral" },
      { id: "l98-w7", germanPhonetic: "**o**-bhi-dschog", bangla: "অভিযোগ", german: "Beschwerde", tip: "Ein förmliches Wort mit viel Gewicht.", register: "neutral" },
    ],
    phrases: [
      { id: "l98-p1", germanPhonetic: "**e**-i **matsch** **ba**-schi!", bangla: "এই মাছ বাসি!", german: "Dieser Fisch ist nicht frisch!", tip: "Am Fischmarkt ein mutiger Satz.", register: "neutral" },
      { id: "l98-p2", germanPhonetic: "**ta**-ka **fe**-rot **den**", bangla: "টাকা ফেরত দেন", german: "Geben Sie mir das Geld zurück.", tip: "Bestimmt, aber höflich mit „den“.", register: "apni" },
      { id: "l98-p3", germanPhonetic: "**plet**-ta **nong**-ra", bangla: "প্লেটটা নোংরা", german: "Der Teller ist dreckig.", tip: "Meistens gibt es sofort einen neuen.", register: "neutral" },
      { id: "l98-p4", germanPhonetic: "**o**-bhi-dschog **kor**-bo!", bangla: "অভিযোগ করবো!", german: "Ich beschwere mich!", tip: "Die letzte Waffe des Kunden.", register: "neutral" },
    ],
    sentences: [
      { id: "l98-s1", germanPhonetic: "**du**-dhe **pa**-ni **me**-scha-no, **bhe**-dschal!", bangla: "দুধে পানি মেশানো, ভেজাল!", german: "In der Milch ist Wasser, gepanscht!", tip: "„Me-scha-no“: gemischt.", register: "neutral" },
      { id: "l98-s2", germanPhonetic: "**kha**-ba-re **ma**-tschi **bo**-sche-tsche", bangla: "খাবারে মাছি বসেছে", german: "Eine Fliege sitzt auf dem Essen.", tip: "„Bo-sche-tsche“: hat sich gesetzt.", register: "neutral" },
      { id: "l98-s3", germanPhonetic: "**ahm**-ta **bhi**-to-re **po**-tscha", bangla: "আমটা ভিতরে পচা", german: "Die Mango ist innen faul.", tip: "Außen schön, innen faul. Wie manche Ausreden.", register: "neutral" },
    ],
    dialogue: {
      scene: "Im Imbiss neben dem Teestand",
      lines: [
        { id: "l98-d1", speaker: "alvi", germanPhonetic: "**isch**! **kha**-ba-re **ma**-tschi!", bangla: "ইশ! খাবারে মাছি!", german: "Igitt! Eine Fliege im Essen!" },
        { id: "l98-d2", speaker: "learner", germanPhonetic: "**ar** **plet**-ta **nong**-ra!", bangla: "আর প্লেটটা নোংরা!", german: "Und der Teller ist dreckig!", wrongReplies: ["l32-p3", "l31-p4"] },
        { id: "l98-d3", speaker: "alvi", germanPhonetic: "**ma**-ma! **e**-i **matsch** **ba**-schi!", bangla: "মামা! এই মাছ বাসি!", german: "Hey! Dieser Fisch ist nicht frisch!" },
        { id: "l98-d4", speaker: "teeverkaeufer", germanPhonetic: "**na**, **na**! **ek**-dom **ta**-dscha!", bangla: "না, না! একদম তাজা!", german: "Nein, nein! Ganz frisch!" },
        { id: "l98-d5", speaker: "learner", germanPhonetic: "**ta**-ka **fe**-rot **den**!", bangla: "টাকা ফেরত দেন!", german: "Geben Sie das Geld zurück!", wrongReplies: ["l27-p2", "l29-p1"] },
        { id: "l98-d6", speaker: "teeverkaeufer", germanPhonetic: "**at**-tscha, **at**-tscha … **sso**-ri!", bangla: "আচ্ছা, আচ্ছা … সরি!", german: "Schon gut, schon gut … Entschuldigung!" },
      ],
    },
  },
  {
    kind: "teach",
    number: 99,
    title: "Cricket-Abend",
    situation: "Im Teeladen läuft das Cricket-Spiel, und alle sind Experten. Besonders, wenn der Schiedsrichter entscheidet.",
    words: [
      { id: "l99-w1", germanPhonetic: "**kri**-ket", bangla: "ক্রিকেট", german: "Cricket", tip: "Der Nationalsport. Ein Spiel kann den ganzen Tag dauern.", register: "neutral" },
      { id: "l99-w2", germanPhonetic: "**fut**-bol", bangla: "ফুটবল", german: "Fußball", tip: "Bei der WM ist halb Bangladesch für Brasilien, die andere Hälfte für Argentinien.", register: "neutral" },
      { id: "l99-w3", germanPhonetic: "**dol**", bangla: "দল", german: "Mannschaft / Gruppe", tip: "Das Nationalteam heißt „die Tiger“.", register: "neutral" },
      { id: "l99-w4", germanPhonetic: "**dscho**-i", bangla: "জয়", german: "Sieg", tip: "„Dscho-i Bang-la!“ ist auch ein Ruf der Freude.", register: "neutral" },
      { id: "l99-w5", germanPhonetic: "**har**", bangla: "হার", german: "Niederlage", tip: "Heißt auch Halskette. Eine Niederlage hängt einem eben nach.", register: "neutral" },
      { id: "l99-w6", germanPhonetic: "**am**-pa-ar", bangla: "আম্পায়ার", german: "Schiedsrichter (beim Cricket)", tip: "An allem schuld. Immer.", register: "neutral" },
      { id: "l99-w7", germanPhonetic: "**bhok**-to", bangla: "ভক্ত", german: "Fan", tip: "Heißt auch „Verehrer“. Bei Cricket passt beides.", register: "neutral" },
    ],
    phrases: [
      { id: "l99-p1", germanPhonetic: "**am**-ra **dschi**-te-tschi!", bangla: "আমরা জিতেছি!", german: "Wir haben gewonnen!", tip: "Danach hupen alle Autos der Stadt.", register: "neutral" },
      { id: "l99-p2", germanPhonetic: "**ki** **ba**-dsche **khe**-la!", bangla: "কী বাজে খেলা!", german: "Was für ein mieses Spiel!", tip: "„Ba-dsche“ heißt hier „schlecht“.", register: "neutral" },
      { id: "l99-p3", germanPhonetic: "**am**-pa-ar **on**-dho **na**-ki?", bangla: "আম্পায়ার অন্ধ নাকি?", german: "Ist der Schiedsrichter blind oder was?", tip: "Wird bei jedem Spiel mindestens dreimal gerufen.", register: "neutral" },
      { id: "l99-p4", germanPhonetic: "**tu**-mi **kon** **do**-ler **bhok**-to?", bangla: "তুমি কোন দলের ভক্ত?", german: "Für welche Mannschaft bist du?", tip: "Gut überlegen, bevor du antwortest!", register: "tumi" },
    ],
    sentences: [
      { id: "l99-s1", germanPhonetic: "**bang**-la-de-scher **dscho**-je **scho**-ba-i **khu**-schi", bangla: "বাংলাদেশের জয়ে সবাই খুশি", german: "Alle freuen sich über den Sieg von Bangladesch.", tip: "Dann gibt es Süßes auf der Straße.", register: "neutral" },
      { id: "l99-s2", germanPhonetic: "**ek** **ra**-ne **har**, **o**-schodsch-dscho!", bangla: "এক রানে হার, অসহ্য!", german: "Mit einem Run verloren, unerträglich!", tip: "„O-schodsch-dscho“ kennst du aus dem Stau.", register: "neutral" },
      { id: "l99-s3", germanPhonetic: "**ah**-mi **kri**-ke-ter **tsche**-je **fut**-bol **be**-schi **de**-khi", bangla: "আমি ক্রিকেটের চেয়ে ফুটবল বেশি দেখি", german: "Ich schaue lieber Fußball als Cricket.", tip: "Ein gewagter Satz in Bangladesch.", register: "neutral" },
    ],
    dialogue: {
      scene: "Vor dem Fernseher im Teeladen, letzte Runde",
      lines: [
        { id: "l99-d1", speaker: "fahim", germanPhonetic: "**am**-pa-ar **on**-dho **na**-ki? **a**-ut **na**!", bangla: "আম্পায়ার অন্ধ নাকি? আউট না!", german: "Ist der Schiedsrichter blind? Das war kein Aus!" },
        { id: "l99-d2", speaker: "learner", germanPhonetic: "**ki** **ba**-dsche **khe**-la!", bangla: "কী বাজে খেলা!", german: "Was für ein mieses Spiel!", wrongReplies: ["l33-p1", "l12-p4"] },
        { id: "l99-d3", speaker: "sadman", germanPhonetic: "**tschin**-ta **ko**-ro **na**, **am**-ra **dschit**-bo!", bangla: "চিন্তা করো না, আমরা জিতবো!", german: "Keine Sorge, wir gewinnen!" },
        { id: "l99-d4", speaker: "fahim", germanPhonetic: "**tu**-mi **kon** **do**-ler **bhok**-to?", bangla: "তুমি কোন দলের ভক্ত?", german: "Für welche Mannschaft bist du?" },
        { id: "l99-d5", speaker: "learner", germanPhonetic: "**bang**-la-desch, **o**-bosch-scho-i!", bangla: "বাংলাদেশ, অবশ্যই!", german: "Bangladesch, natürlich!", wrongReplies: ["l29-p1", "l23-p3"] },
        { id: "l99-d6", speaker: "sadman", germanPhonetic: "**tschar**! **tscho**-i! **am**-ra **dschi**-te-tschi!", bangla: "চার! ছয়! আমরা জিতেছি!", german: "Vier! Sechs! Wir haben gewonnen!" },
      ],
    },
  },
  {
    kind: "boss",
    number: 100,
    title: "Das Finale",
    situation: "Das große Cricket-Finale. Stromausfall, leere Akkus und ein blinder Schiedsrichter können euch nicht aufhalten.",
    dialogue: {
      scene: "Auf dem Dach, ein Fernseher an einer Verlängerungsschnur",
      lines: [
        { id: "l100-d1", speaker: "fahim", germanPhonetic: "**ahdsch**-ke **fa**-i-nal! **scho**-ba-i **ah**-scho!", bangla: "আজকে ফাইনাল! সবাই আসো!", german: "Heute ist das Finale! Kommt alle!" },
        { id: "l100-d2", speaker: "learner", germanPhonetic: "**ah**-mi **bang**-la-de-scher **bhok**-to!", bangla: "আমি বাংলাদেশের ভক্ত!", german: "Ich bin Fan von Bangladesch!", wrongReplies: ["l33-p1", "l13-p1"] },
        { id: "l100-d3", speaker: "sadman", germanPhonetic: "**uf**, **ah**-bar **ka**-rent **na**-i!", bangla: "উফ, আবার কারেন্ট নাই!", german: "Uff, schon wieder kein Strom!" },
        { id: "l100-d4", speaker: "alvi", germanPhonetic: "**ki** **dscha**-me-la! **mo**-ba-i-le **de**-khi.", bangla: "কী ঝামেলা! মোবাইলে দেখি।", german: "So ein Ärger! Ich schaue auf dem Handy." },
        { id: "l100-d5", speaker: "learner", germanPhonetic: "**ah**-mar **mo**-ba-i-le **tschardsch** **na**-i!", bangla: "আমার মোবাইলে চার্জ নাই!", german: "Mein Akku ist leer!", wrongReplies: ["l12-p4", "l38-p4"] },
        { id: "l100-d6", speaker: "fahim", germanPhonetic: "**dhur**! **net**-o-ark-o **na**-i!", bangla: "ধুর! নেটওয়ার্কও নাই!", german: "Mist! Und auch kein Netz!" },
        { id: "l100-d7", speaker: "sadman", germanPhonetic: "**e**-sche-tsche! **ka**-rent **e**-sche-tsche!", bangla: "এসেছে! কারেন্ট এসেছে!", german: "Er ist da! Der Strom ist wieder da!" },
        { id: "l100-d8", speaker: "alvi", germanPhonetic: "**am**-pa-ar **on**-dho **na**-ki?!", bangla: "আম্পায়ার অন্ধ নাকি?!", german: "Ist der Schiedsrichter blind?!" },
        { id: "l100-d9", speaker: "learner", germanPhonetic: "**ki** **ba**-dsche **khe**-la! **kin**-tu **ah**-scha **tsche**-ro **na**!", bangla: "কী বাজে খেলা! কিন্তু আশা ছেড়ো না!", german: "Was für ein mieses Spiel! Aber gib die Hoffnung nicht auf!", wrongReplies: ["l29-p1", "l31-p4"] },
        { id: "l100-d10", speaker: "fahim", germanPhonetic: "**tscho**-i! **am**-ra **dschi**-te-tschi!", bangla: "ছয়! আমরা জিতেছি!", german: "Sechs! Wir haben gewonnen!" },
        { id: "l100-d11", speaker: "sadman", germanPhonetic: "**al**-ham-du-lil-lah! **tscho**-lo, **tscha** **kha**-i!", bangla: "আলহামদুলিল্লাহ! চলো, চা খাই!", german: "Gott sei Dank! Kommt, wir trinken Tee!" },
        { id: "l100-d12", speaker: "learner", germanPhonetic: "**ahdsch**-ke **tscha** **ah**-mi **di**-bo!", bangla: "আজকে চা আমি দিবো!", german: "Heute geht der Tee auf mich!" },
      ],
    },
  },
];
