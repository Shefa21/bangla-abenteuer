# SPEC: Bangla-Abenteuer

A mobile-first PWA for Vercel, for any German speaker who wants to learn Bangla. Learners pick up everyday spoken Bangla through a playful, 125-level pixel-art adventure, and the dialogues use their own name.

## 1. Rules for working on this project

- Build only the phase named in the prompt (see section 14), then stop.
- At the end of each phase: run `npm run build`, fix every error, commit, and give a summary of at most 10 lines.
- App code and learning content stay separate. Adding levels must never require changing app code.
- If something is unclear, choose the simplest option that fits this spec and mention it in the summary.

## 2. Language

- **Everything learners see is in natural, warm German**: buttons, instructions, feedback, tips, translations. Never assume that they know English.
- **The app is for everyone.** No couple talk, pet names or private details. Never assume the learner's gender, age, family or reason for learning.
- **Learners get Bangladeshi Bangla: the standard spoken language of Dhaka.** No literary Bangla, no heavy dialect, no words from West Bengal: "pani", not "jol"; "gosol", not "snan"; "nasta", not "jolkhabar". The content check rejects such words. When in doubt, follow the Peace Corps course "Introduction to Bangla Language" for Bangladesh.
- **No grammar drills.** Topics: greetings, visiting someone at home, meeting people and feelings, food, everyday reactions, getting around Dhaka, emergencies.
- **The story:** the learner is new in Dhaka and learning Bangla, and meets Shefa, other young people, an aunty from the neighbourhood and other neighbours. Nobody's parents or relatives appear. The learner is a guest and never presented as anyone's friend, partner or relative: no "Ich bin mit Shefa befreundet".
- **The young people:** Fahim, Sadman, Alvi and Tanvir (men), Shefa, Subah, Shaira, Meem, Afra and Anika (women). Use only these names, and let the same people come back. Each has a pixel character of their own (`cast` in `src/components/pixel-art/people.ts`), as do the older people. Everyone wears normal everyday clothes such as shirts, tops, trousers and jeans: no sarees and no lungis, also not on the map. It appears in dialogues, and on cards and questions when the person talks or is named.
- **Tumi or apni:** tumi between the learner and Shefa or other young people; apni to elders, sellers and strangers. Sellers and drivers are called "mama" (uncle), as is usual in Dhaka. The aunty may say tumi to the learner, but the answer uses apni. Every item has a `register` field, and tips explain the difference briefly in German where it matters.
- Mark any Bangla you are unsure of with a question in `needsReview`. Never guess silently.

## 3. German-style phonetics

Learners cannot read Bangla script, so the phonetic spelling is the **largest text on every card**. The Bangla script appears smaller underneath, with a toggle `Bangla-Schrift anzeigen`.

Hyphenate syllables and mark the stressed one with `**`. Example:

`**Ah**-mi **tscha** **kha**-bo`

Use one consistent system everywhere:

| Sound | Write | Note |
|---|---|---|
| English "sh" | sch | |
| English "ch" | tsch | |
| English "j" | dsch | Only জার্মানি is written "Germany" |
| English "y" | j | as in "ja" |
| sharp s | ss | "ssa-lam"; a single s sounds voiced to Germans |
| voiced z | s | never write z, Germans read it as "ts" |
| f | f | never write v or ph |
| English "w" glide | o or u as its own syllable | "kha-o-a"; German w sounds like English v |
| breathy consonants | kh, gh, th, dh, bh | explain the small puff of air in the guide |
| vowel pairs | split with a hyphen | "e-i", "o-i", "o-u"; never write ei, ie or eu |
| st / sp at the start | split: "s-t", "s-p" | otherwise Germans say "scht" / "schp" |

An "h" after a vowel only makes it longer. The open "ä"-like vowel is written "e" ("**ke**-mon"); only "yes" is written "**hä**". The same table, written for learners in German, is the basis of the Aussprache-Guide.

## 4. Audio

Every word, phrase, sentence and dialogue line has an audio button:

1. Play a recording if it exists at `public/audio/{id}.mp3` or `.m4a`. A line the learner says can also exist as `{id}@m.mp3` in a man's voice; the player in the T-shirt hears that one.
2. Otherwise use the Web Speech API: `bn-BD`, then `bn-IN`.
3. If the device has no Bangla voice, show a small friendly tip in German. Never fail silently.

Lines with the learner's name are never recorded, because a recording cannot say every name.

Until a native speaker records them, the lesson recordings are made with the open voice model Indic Parler-TTS (AI4Bharat, Apache 2.0): Aditi for women and for words, phrases and sentences, Arjun for men. A native speaker's recording simply replaces the file with the same name.

A script generates a list of the existing audio files before each build, so the app never requests missing files. Provide `npm run audio:missing`, which lists item IDs without a recording next to their Bangla text and German meaning.

## 5. Tech stack

- Next.js (App Router), TypeScript (strict), Tailwind CSS
- Framer Motion for card flips, node bounces and celebrations
- Lucide React for simple UI icons, pixel art drawn in code for everything else
- `localStorage` for all progress, with a version number and safe handling of missing or damaged data. An optional account syncs it (section 11).
- No server code of our own. Supabase holds the accounts; its public address and key are in `src/config/supabase.ts`.

**PWA:** manifest, icons, mobile viewport, and a service worker so the app works offline after the first load. The app asks about installing at the start: new learners in the clouds before their name, others once on the map. "Später" asks again after 3 days, "Ohne App weitermachen" never again on this device. Optionen starts with an install button that is always there. It installs at once where the browser allows it; otherwise it opens three short German steps for exactly this browser (`src/lib/browser.ts`), which turn into a real button as soon as the browser is ready. The service worker (`public/sw.js`) keeps one complete copy of all pages; a new version replaces it as soon as it is fully loaded. Every new page has to be added to its list. The recordings are kept apart in the cache "recordings": after the app is opened, the service worker loads every file in `public/audio-list.json` (made by `npm run audio:manifest`, with a version for each file) in the background, 4 at a time, and loads a file again only when its version changes. Recordings are played from there, also in pieces for Safari, so lessons can be heard without internet once the download is done (about 23 MB). The logo shows two speech bubbles on plum, one with the Bangla ব and one with the German ü, whose dots are hearts. Browser tabs get a simpler version with only the two letters. It is drawn in `src/components/pixel-art/logo.ts`, shown by `AppLogo`, and `npm run icons` makes all icon files from it. Set `noindex` until the app is released to the public.

## 6. Visual style: cozy 16-bit pixel world

- An original warm pixel-art look in the spirit of cozy 16-bit farming games. Do not copy characters or artwork from existing games or apps.
- Fonts: Press Start 2P (short headings, buttons, XP), Nunito (German text and phonetics), Hind Siliguri (Bangla script). Check that ä, ö, ü and ß render.
- Chunky 3-4px dark outlines and hard offset shadows such as `4px 4px 0 #2b211e`. No soft shadows, blurry gradients or generic rounded cards.
- `image-rendering: pixelated` on pixel art.
- By day: creamy parchment. By night: twilight navy and plum. The map, both bars and the levels follow the local time, see section 8.
- Accents: terracotta, emerald, marigold, rose pink.
- Bottom navigation: `Pfad`, `Wörter`, `Notizen`, `Optionen`.
- Top bar: levels done, streak, XP.
- The greeting "Hallo, {name}!" with "Dein tägliches Stück Bangla" floats in the sky above the map, without a box: warm brown with a light pixel edge by day, lantern gold at night. It never covers the moon or the mountains.

## 7. The learner's name

- On the first visit a welcome screen asks for the name, before anything else. It is saved with the progress on the device and can be changed in Optionen.
- The welcome screen lies in front of the map, between pixel clouds: cream and peach by day, lavender with stars at night. After "Los geht’s!" a short chime plays, the clouds part and the map is free. The chime can be muted there. With reduced motion everything only fades. It never comes back once a name is saved.
- Level data writes `{name}` wherever the name belongs, in the phonetics, the Bangla and the German. The app fills it in (`src/lib/personal.ts`). It appears in Latin letters everywhere, because a name cannot be put into Bangla script reliably.
- Names keep only letters, spaces, hyphens and apostrophes, up to 20 characters. A name of several words counts as one word in exercises.
- In dialogues the learner's own lines are labelled "Du".
- Whoever starts with "Ich habe schon ein Konto" gets the name from the account.
- The app name and tagline are in `src/config/app.ts`.

## 8. The path (`Pfad`)

**Structure**
- 125 levels, `Level 1` to `Level 125`, on a vertically scrolling S-curve trail. A level is not tied to a calendar day: learners can do as much as they like in one day.
- 25 chapters of 5 levels: two rounds through the 10 biomes, then chapters with a theme of their own: festivals and national days, the learner's family, shopping, wishes and dreams, and neighbours and childhood. After the last biome they start again with harder content on the same themes, and the chapter title gets a "II". Chapters are defined in data and have a sticky header card.
- Levels 1-4 of each chapter teach new content. Level 5 is a **boss level**: it teaches nothing new and reviews the chapter with a longer dialogue and mixed exercises.
- Every level has 3 rounds, and every round earns a star (section 9).
- The path starts with greetings: chapter 1 covers a good morning with tea at Shefa's place, visiting her parents, introducing yourself, and saying goodbye.

| Biome | Scenery |
|---|---|
| 1. Hallo & Familie | family home, waving people, living room, tea table, lanterns |
| 2. Menschen & Gefühle | cherry blossoms, hearts, cottage, letters |
| 3. Essen & Cha | steaming cha, shingaras, mangoes, spices, food stalls |
| 4. Alltag & Reaktionen | people with speech bubbles, cat, bird, clock, washing line |
| 5. In Dhaka unterwegs | rickshaw, CNG, bus, river boat, signposts, lotus pond, palms, fairy lights |
| 6. Notfall-Sätze | shield, megaphone, flag, SOS heart badge, ambulance, phone box with 999 |
| 7. Am Strand von Cox’s Bazar | sand and surf, coconut stall, parasols, crescent fishing boats, crabs, sandcastle, palms |
| 8. Auf der Hochzeit | stage with sofa and marigolds, flower gate, presents, large pot of biryani, drum, fairy lights |
| 9. Schöne Worte | the scenery of biome 2 in autumn |
| 10. Dampf ablassen | the scenery of biome 5 in the rainy season |

**Unlocking**
- Level 1 starts unlocked. Each later level unlocks only when the previous one has all 3 stars. Inside a level, each round unlocks the next one.
- There is no daily limit. After a round, a button leads straight to the next round or level.
- Finished rounds can be repeated at any time.
- Levels without content are placeholders. They cannot be opened or completed. When a learner reaches one, show "Neue Level kommen bald" and suggest word practice or repeating a completed level.
- When content is added later, the path continues without losing progress.

**Nodes:** chunky 3D pixel buttons that press down on tap.
- Completed: wooden plaque with a lit lantern, or a crown on a boss level. At night the finished path glows.
- Current: glowing ring, a "START!" bubble ("WEITER!" once a round is done, "BOSS!" on a boss level), the learner's avatar standing beside it
- Locked: weathered stone with a padlock, sandstone by day and slate by night
- The current and completed levels show their 3 stars

Every new star brings a floating `+10 XP`. The third one completes the level: pixel confetti, the next node popping open, and an updated counter. The counter shows the level the learner is on, such as `Level 12 / 125`.

**The world:** a lively, cozy 16-bit game world, never an empty or static background.

- **Width:** from 1024px the world fills the full browser width, with no blank side areas. The trail stays central but swings wider, and scenery fills both sides. Below that, the phone layout.
- **Start:** the trail begins cleanly at the first level, under a sky that holds the greeting. The sticky chapter header never covers the "START!" bubble of a level at rest.
- **Ground:** a pixel texture for each biome (grass tufts, petals, wooden floor, market paving, water edges), never a flat color. The trail is dirt and cobblestone with pixel edges.
- **Borders:** neighbouring biomes blend into each other at chapter borders.
- **Sprites:** at least 5-6 detailed sprites per biome, 24x24 to 48x48, with shading and 3-4 tones per color. Small props and landmarks may be smaller or larger.
- **Landmarks:** one large landmark per chapter, with small props in natural clusters around it, not evenly scattered single items. Biomes 1-6 have three landmarks that take turns, and the scenery always shows what the chapter is about.
- **No repetition:** when the scenery of a biome comes back, it uses the next landmark, a new arrangement, and the next season, which recolours plants, ground, roofs and cloth. (Three landmarks and four seasons are drawn, so there is room for more chapters.) People and the cat appear at most once per chapter.

| Biome | Landmarks |
|---|---|
| 1. Hallo & Familie | family home with lanterns · living room · welcome gate |
| 2. Menschen & Gefühle | cottage with cherry tree · old tree with letters · garden pavilion |
| 3. Essen & Cha | cha stall · fruit market · open-air kitchen |
| 4. Alltag & Reaktionen | cozy street with clock · café · fountain |
| 5. In Dhaka unterwegs | rickshaw by a lotus pond · old fort gate · double-decker bus |
| 6. Notfall-Sätze | help post with flag · pharmacy with ambulance · fire station |
| 7. Am Strand von Cox’s Bazar | coconut stall under palms (needs another landmark before it comes back) |
| 8. Auf der Hochzeit | wedding stage · flower gate |

- **Movement:** drifting clouds, falling petals, swaying trees, rising steam, flickering lanterns, a flying bird, a cat that blinks and flicks its tail, rippling water, and a rickshaw that drives across its scene. Use frame-by-frame sprite steps where that looks more authentic.
- **The learner's avatar:** stands beside the current node with an idle bounce and blink, and walks along the trail to the next node after a level. The learner picks it next to their name, on the welcome screen or in the settings: short dark hair with a T-shirt and jeans, or long dark hair with big eyes and a plain lavender dress. Both are the same size, and nobody has to say why they picked one.
- **The companion:** a friendly man with a bright orange beard, a white cap, a green panjabi and a steaming clay cup of tea (`src/components/pixel-art/orange-beard.ts`) stands next to the trail once per chapter, breathing and blinking. A tap makes him wave and say something short in a speech bubble: first about the learner's streak, then tips and jokes in turn (`src/data/companion.ts`). His lines are for everybody, like the rest of the app. A soft two-tone blip goes with it; "Klänge" in Optionen and the button on the welcome screen turn these sounds off.
- **Day and night:** the map shows the real time of day where the learner is. Sunrise and sunset are calculated from the date and the time zone of the device, so the app never asks for the location. The night version has stars, fireflies and glowing windows. The dark mode setting of the device does not change the map.

**Layout and performance**
- Calculate the curve and scenery in code. Never hardcode positions on the map.
- Use a seeded layout: identical on every refresh, and never overlapping the trail, nodes or labels.
- Sprites are drawn in code in `src/components/pixel-art/`, turned into an image once and reused. Vary them through palette swaps and flips. All art on one screen uses the same pixel size.
- Render only what is near the viewport. Animate only `transform` and `opacity`. Respect `prefers-reduced-motion`.
- Open the map at the current level.

## 9. Lesson flow

**Teaching level:** one clear everyday situation, such as "Guten Morgen!", in 3 rounds of about 3-5 minutes.

1. **Wörter:** 6 new words, then 5 exercises. Most levels add a seventh: the numbers 1-30 in order, one per level, and the colours where they fit the scene, so every learner can count to 30 and name all the basic colours.
2. **Phrasen:** 4 phrases using those words, then 5 exercises
3. **Im Gespräch:** 3 sentences and a mini dialogue of 4-6 lines from real life with Shefa or other people in Dhaka, then 5 exercises

**Boss level:** also 3 rounds, with 8 mixed exercises each, about everything from the chapter.

1. **Wörter-Mix**
2. **Phrasen-Mix**
3. **Das große Gespräch:** a dialogue of 8-14 lines, then exercises about it

Opening a level shows its situation and its 3 rounds. Progress is saved after each round, so learners can stop and continue later. Each round earns a star and counts for the streak. The third star completes the level and unlocks the next one.

**Exercises:** generated from the level data, using only what the learner has already seen. Two in a row are never the same type.

| Type | Task |
|---|---|
| `meaning` | choose the German meaning |
| `phonetic` | choose the Bangla phonetics |
| `pairs` | match pairs |
| `order` | put syllables or words in the right order |
| `gap` | fill the gap in a phrase |
| `listen` | listen and choose; left out if no audio is available, and learners can swap it for another exercise when they cannot listen |
| `reply` | choose the right reply in a dialogue |
| `speak` | listen, record yourself, then "Vergleichen" plays the app's recording and the learner's one after the other; the learner decides with "Ja, klingt ähnlich" or records again. One in every round of every level, left out if no audio is available. It is never wrong. "Ich kann gerade nicht sprechen" swaps it for another exercise, and leaves speaking out of the next rounds too until the app is reloaded. Without a microphone or its permission, the learner says it aloud and taps "Laut nachgesprochen". The recording stays in memory on the device (`src/lib/microphone.ts`) and is never saved or sent. Automatic checking would need a paid speech service: the free Gemini key may not be used for users in the EU, and iPhones may not understand Bangla. |

- Each exercise has exactly one clearly correct answer. Items with the same or a similar meaning are never offered against each other (`similar`). Wrong replies are chosen by hand (`wrongReplies`), and other correct word orders are accepted (`alsoCorrect`).
- A wrong answer gets kind German feedback with the right answer, and comes back at the end of the round. Nobody can ever fail a round.

### Hör-Challenge (`/hoeren?etappe=3`)

A voice message of 10-20 seconds at a natural Dhaka pace, one at the end of every chapter that has a recording (`src/data/messages.ts`).

- It opens with the last star of the chapter: a ringing phone next to the boss level on the map, and a button on the result screen. It is extra, so the next level never waits for it.
- The learner plays and pauses it, switches to "Langsamer" (0.75x) at any time, and can open a hint with a few key words. Then come 1-2 questions with three answers each. A wrong answer gets a kind word and another try, so nobody can fail.
- Afterwards the whole message is there to read along: phonetics, Bangla, German.
- The first time brings +20 XP. Every time counts for the streak.
- The recording is `public/audio/hoer-01.mp3` (or `.m4a`). Until it exists, the challenge of that chapter is hidden everywhere in the app; it appears by itself with the next build. If a recording cannot be played, the device voice reads the text and the player says so. `npm run recording:script` writes `RECORDING-SCRIPT.md`, which tells the native speaker what to say.
- The sender stays unnamed: "Sprachnachricht aus Bangladesch".

## 10. Streak and words (`Wörter`)

**Streak:** counts calendar days in a row with at least 1 finished round, new or repeated, 1 finished review session, or 1 finished Hör-Challenge. Several rounds on one day count as one day. Today stays open until midnight, so the streak only ends after a full day without learning. Show a pixel flame with the number in the top bar (grey while today is still open). A tap opens the `Mo-So` week and the longest streak, and the end of every round shows the week too. Use local calendar dates, never UTC. If nothing is due, a short free practice session also counts, so a streak can always be kept.

**Words (`Wörter`):** one page with word practice on top and the dictionary below.

- **Word practice (`/ueben`):** 10 learned words, one exercise each, from the same exercises as the lessons. Wrong ones come back until they are right. Words that are due come first, then words that were never practised.
- **Spaced repetition:** each word has a step and a due date (`src/lib/review.ts`). Right at the first try moves it on: 3, 7, 14, then 30 days. Wrong brings it back tomorrow. Badges: *Neu*, *Am Üben*, *Sitzt* (14 days or more).
- **Dictionary:** everything learned so far. Each finished round adds its words, phrases or sentences. Search in German, phonetics or Bangla script; sort by alphabet or chapter. A tap shows the tip and the level.

## 11. Settings (`Optionen`)

- Account: email and password, sign in, sign out, delete the account
- Name, day and night (automatic, day, night), Bangla script, speech speed
- Save progress to a file, load it from a file, start again. Files are checked, and nothing is replaced without asking.

There are no games.

### Accounts (Supabase)

- An account is optional. Without one, everything stays on the device and Supabase is never contacted.
- Email and password, without a confirmation email. A forgotten password cannot be reset yet, because the app cannot send emails. Whoever is still signed in somewhere can delete the account there, keep the progress on the device, and create a new account.
- `supabase/setup.sql` sets up the database. Its rules let everyone reach only their own row.
- `src/lib/account.ts` handles signing in and when to sync, `src/lib/sync.ts` the steps, `src/lib/merge.ts` how two devices come together. Nothing learned on either device is lost; what was removed on one stays removed.
- Signing out takes the progress off the device, but only once it is safe in the account. Deleting the account keeps the progress on the device.
- Only the publishable key belongs in the code, never a secret one.

### Privacy page and Impressum

- `/datenschutz` and `/impressum`, linked in Optionen, on the welcome screen and in the account card. Both open without a name.
- Name and address of the person who runs the app are in `src/config/legal.ts`. Until everything is filled in, both pages and their links stay hidden on the live site; while developing, whatever is missing is marked.
- The privacy page describes what the app really does. Whoever changes what is stored or sent also changes that page and its date.

## 12. Notes (`Notizen`)

- The learner's own notes
- Everything saved with the bookmark
- "Aussprache": the pronunciation guide

## 13. Content data: `src/data/levels/`

One file per chapter (`chapter-01.ts`), collected in `src/data/levels.ts`. The people in the dialogues are listed in `src/data/speakers.ts`.

```ts
type Register = "tumi" | "apni" | "neutral";

interface Spoken {
  id: string;              // also the name of the audio file; never change once recorded
  germanPhonetic: string;  // "**Ah**-mi"; "{name}" becomes the learner's name
  bangla: string;
  german: string;
  needsReview?: string; // a question for a native speaker
}

interface Item extends Spoken {   // "l01-w1", "l01-p1", "l01-s1"
  register: Register;
  literal?: string;
  tip?: string;            // short, warm or funny, in German
  similar?: string[];      // IDs that mean nearly the same
  alsoCorrect?: string[];  // other natural word orders, in Bangla
}

interface DialogueLine extends Spoken {   // "l01-d1"
  speaker: SpeakerId;
  wrongReplies?: [string, string];  // IDs of two items that clearly do not fit here
}

interface Dialogue {
  scene: string;           // German: where we are
  lines: DialogueLine[];   // 4-6, on boss levels 8-14
}

interface TeachingLevel {
  kind: "teach";
  number: number;          // position on the path, 1-125
  title: string;           // German
  situation: string;       // German, one or two sentences
  words: Item[];           // 6
  phrases: Item[];         // 4
  sentences: Item[];       // 3
  dialogue: Dialogue;
}

interface BossLevel {
  kind: "boss";
  number: number;          // the last level of a chapter
  title: string;
  situation: string;
  dialogue: Dialogue;
}
```

- Only levels with real content are written in the files. Placeholders are generated.
- Each level has one clear situation. No filler and no near-duplicate items.
- Phrases, sentences and dialogues use mainly words already taught, plus earlier vocabulary. A boss dialogue uses the chapter's vocabulary.
- Phonetics and Bangla have the same number of words, so exercises can take them apart.
- A check fails the build on wrong counts, duplicate IDs or items, missing fields, phonetics that break section 3, words from West Bengal, too many untaught words, and wrong replies that were not taught yet.
- Tests check the exercises of every level, unlocking, and saved rounds.
- `npm run content:review` writes `BANGLA-REVIEW.md`: all Bangla on one page for a native speaker, open questions first. Corrections written into its last column are kept.

## 14. Build phases

1. **Working core:** setup, config, data types, chapter 1 (levels 1-5), path with unlocking and rounds, lesson flow, saved progress, audio with fallback. Simple placeholder scenery.
2. **Content:** chapters 2-25 (levels 6-125), chapter by chapter with a review after each. No app code changes.
3. **Practice:** words and dictionary, notes, settings, export and import. (Done.)
4. **Polish:** pixel scenery, animations, sounds, dark mode, PWA and offline support.

After phase 4, write a short README covering the file structure, how the learner's name works, how to add levels, and how to add voice recordings.
