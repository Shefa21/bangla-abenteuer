# SPEC: Marvins Bangla-Abenteuer

A mobile-first PWA for Vercel, made as a 1-year anniversary gift from Shefa to her German husband, Marvin. He learns everyday spoken Bangla through a playful, 365-level pixel-art adventure.

## 1. Rules for working on this project

- Build only the phase named in the prompt (see section 14), then stop.
- At the end of each phase: run `npm run build`, fix every error, commit, and give a summary of at most 10 lines.
- App code and learning content stay separate. Adding levels must never require changing app code.
- If something is unclear, choose the simplest option that fits this spec and mention it in the summary.

## 2. Language

- **Everything Marvin sees is in natural, warm German**: buttons, instructions, feedback, tips, translations. He does not speak English well.
- **He learns Bangladeshi Bangla: the standard spoken language of Dhaka.** No literary Bangla, no heavy dialect, no words from West Bengal: "pani", not "jol"; "gosol", not "snan"; "nasta", not "jolkhabar". The content check rejects such words. When in doubt, follow the Peace Corps course "Introduction to Bangla Language" for Bangladesh.
- **No grammar drills.** Topics: affection, food, greeting Shefa's family, getting around Dhaka, playful couple banter.
- **Tumi or apni:** tumi between Marvin and Shefa; apni to her parents, elders and strangers. Shefa's mother may say tumi to Marvin, but he answers with apni. Every item has a `register` field, and tips explain the difference briefly in German where it matters.
- Mark any Bangla you are unsure of with `needsReview: true`. Never guess silently.

## 3. German-style phonetics

Marvin cannot read Bangla script, so the phonetic spelling is the **largest text on every card**. The Bangla script appears smaller underneath, with a toggle `Bangla-Schrift anzeigen`.

Hyphenate syllables and mark the stressed one with `**`. Example:

`**Ah**-mi **to**-ma-ke **bha**-lo-ba-schi`

Use one consistent system everywhere:

| Sound | Write | Note |
|---|---|---|
| English "sh" | sch | |
| English "ch" | tsch | |
| English "j" | dsch | |
| English "y" | j | as in "ja" |
| sharp s | ss | "ssa-lam"; a single s sounds voiced to Germans |
| voiced z | s | never write z, Germans read it as "ts" |
| f | f | never write v or ph |
| English "w" glide | o or u as its own syllable | "kha-o-a"; German w sounds like English v |
| breathy consonants | kh, gh, th, dh, bh | explain the small puff of air in the guide |
| vowel pairs | split with a hyphen | "e-i", "o-i", "o-u"; never write ei, ie or eu |
| st / sp at the start | split: "s-t", "s-p" | otherwise Germans say "scht" / "schp" |

An "h" after a vowel only makes it longer. The same table, written for Marvin in German, is the basis of the Aussprache-Guide.

## 4. Audio

Every word, phrase and sentence card has an audio button:

1. Play Shefa's recording if it exists at `public/audio/{itemId}.mp3` or `.m4a`.
2. Otherwise use the Web Speech API: `bn-BD`, then `bn-IN`.
3. If the device has no Bangla voice, show a small friendly tip in German. Never fail silently.

A script generates a list of the existing audio files before each build, so the app never requests missing files. Provide `npm run audio:missing`, which lists item IDs without a recording next to their Bangla text and German meaning.

## 5. Tech stack

- Next.js (App Router), TypeScript (strict), Tailwind CSS
- Framer Motion for card flips, node bounces and celebrations
- Lucide React for simple UI icons, pixel art drawn in code for everything else
- `localStorage` for all progress, with a version number and safe handling of missing or damaged data
- No backend, no login, no environment variables

**PWA:** manifest, icons, mobile viewport, and a service worker so the app works offline after the first load. Add a short German hint on how to put it on the Home Screen. Set `noindex`.

## 6. Visual style: cozy 16-bit pixel world

- An original warm pixel-art look in the spirit of cozy 16-bit farming games. Do not copy characters or artwork from existing games or apps.
- Fonts: Press Start 2P (short headings, buttons, XP), Nunito (German text and phonetics), Hind Siliguri (Bangla script). Check that ä, ö, ü and ß render.
- Chunky 3-4px dark outlines and hard offset shadows such as `4px 4px 0 #2b211e`. No soft shadows, blurry gradients or generic rounded cards.
- `image-rendering: pixelated` on pixel art.
- By day: creamy parchment. By night: twilight navy and plum. The map follows the local time, see section 8.
- Accents: terracotta, emerald, marigold, rose pink.
- Bottom navigation: `Pfad`, `Üben`, `Spielen`, `Notizen`.
- Top bar: levels done, streak, XP, sound toggle, settings.
- Cozy banner above the map: "Für Marvin — Dein tägliches Stück Bangla".

## 7. Personal text: `src/config/app.ts`

Keep all personal text here: names, anniversary date, banner, welcome note, and a special anniversary-day message. Use clearly marked placeholders for anything not given. Do not invent personal memories.

## 8. The path (`Pfad`)

**Structure**
- 365 levels, `Level 1` to `Level 365`, on a vertically scrolling S-curve trail. A level is not tied to a calendar day: Marvin can do as many as he likes in one day.
- Chapters of 5 levels cycle through the 6 biomes, so levels 1-30 cover every theme and the cycle repeats every 30 levels. The path starts with greetings: levels 1-5 teach hello, how are you, thank you, my name is, and goodbye. Chapters are defined in data and have a sticky header card.

| Biome | Scenery |
|---|---|
| 1. Hallo & Familie | family home, waving people, living room, tea table, lanterns |
| 2. Süße Sachen & Liebe | cherry blossoms, hearts, cottage, letters |
| 3. Essen & Chai | steaming cha, samosas, mangoes, spices, food stalls |
| 4. Alltag & Reaktionen | people with speech bubbles, cat, bird, clock, washing line |
| 5. In Dhaka unterwegs | rickshaw, CNG, bus, river boat, signposts, lotus pond, palms, fairy lights |
| 6. Notfall-Sätze | shield, megaphone, flag, SOS heart badge, ambulance, phone box with 999 |

**Unlocking**
- Level 1 starts unlocked. Each later level unlocks only when the previous one is completed.
- There is no daily limit. After a level, a button leads straight to the next one.
- Levels 1-30 all have real content. From level 31, every 7th level (35, 42, ...) is a review level built from items he has already learned.
- Other levels without content are placeholders. They cannot be opened or completed. When Marvin reaches one, show "Neue Level kommen bald" and suggest repeating a completed level (and Üben, once it exists).
- When content is added later, the path continues without losing progress.

**Nodes:** chunky 3D pixel buttons that press down on tap.
- Completed: gold or emerald coin with a checkmark or crown
- Current: glowing ring, "START!" bubble, Marvin's avatar standing beside it
- Locked: muted stone with a padlock

Completing a level triggers pixel confetti, a floating `+10 XP`, the next node popping open, and an updated counter such as `12/365 Level`.

**The world:** a lively, cozy 16-bit game world, never an empty or static background.

- **Width:** from 1024px the world fills the full browser width, with no blank side areas. The trail stays central but swings wider, and scenery fills both sides. Below that, the phone layout.
- **Start:** the trail begins cleanly at the first level, under a sky that holds the banner. The sticky chapter header never covers the "START!" bubble of a level at rest.
- **Ground:** a pixel texture for each biome (grass tufts, petals, wooden floor, market paving, water edges), never a flat color. The trail is dirt and cobblestone with pixel edges.
- **Borders:** neighbouring biomes blend into each other at chapter borders.
- **Sprites:** at least 5-6 detailed sprites per biome, 24x24 to 48x48, with shading and 3-4 tones per color. Small props and landmarks may be smaller or larger.
- **Landmarks:** one large landmark per chapter, with small props in natural clusters around it, not evenly scattered single items. Every biome has three landmarks that take turns, and the scenery always shows what the chapter is about.
- **No repetition:** a biome comes back about 12 times. Each round uses the next landmark, a new arrangement, and the next of four seasons (spring, summer, autumn, rainy season), which recolour plants, ground, roofs and cloth. People and the cat appear at most once per chapter.

| Biome | Landmarks |
|---|---|
| 1. Hallo & Familie | family home with lanterns · living room · welcome gate |
| 2. Süße Sachen & Liebe | cottage with cherry tree · old tree with love letters · garden pavilion |
| 3. Essen & Chai | cha stall · fruit market · open-air kitchen |
| 4. Alltag & Reaktionen | cozy street with clock · café · fountain |
| 5. In Dhaka unterwegs | rickshaw by a lotus pond · old fort gate · double-decker bus |
| 6. Notfall-Sätze | help post with flag · pharmacy with ambulance · fire station |

- **Movement:** drifting clouds, falling petals, swaying trees, rising steam, flickering lanterns, a flying bird, a cat that blinks and flicks its tail, rippling water, and a rickshaw that drives across its scene. Use frame-by-frame sprite steps where that looks more authentic.
- **Marvin's avatar:** stands beside the current node with an idle bounce and blink, and walks along the trail to the next node after a level.
- **Day and night:** the map shows the real time of day where Marvin is. Sunrise and sunset are calculated from the date and the time zone of the device, so the app never asks for his location. The night version has stars, fireflies and glowing windows. The dark mode setting of the device does not change the map.

**Layout and performance**
- Calculate the curve and scenery in code. Never hardcode positions on the map.
- Use a seeded layout: identical on every refresh, and never overlapping the trail, nodes or labels.
- Sprites are drawn in code in `src/components/pixel-art/`, turned into an image once and reused. Vary them through palette swaps and flips. All art on one screen uses the same pixel size.
- Render only what is near the viewport. Animate only `transform` and `opacity`. Respect `prefers-reduced-motion`.
- Open the map at the current level.

## 9. Lesson flow

1. **Wörter:** 2-3 everyday words
2. **Phrasen:** 1-2 short phrases using those words
3. **Einfacher Satz:** 1 easy real-life sentence combining them, then a one-tap quiz that completes the level

A wrong answer gets kind feedback and another try. Marvin can never fail a level.

## 10. Streak and practice (`Üben`)

**Streak:** counts calendar days in a row with at least 1 finished lesson, new or repeated, or 1 finished review session. Several levels on one day count as one day. Today stays open until midnight, so the streak only ends after a full day without learning. Show a pixel flame with the number in the top bar (grey while today is still open). A tap opens the `Mo-So` week and the longest streak, and the end of every lesson shows them too. Use local calendar dates, never UTC. If nothing is due, a short free practice session also counts, so he can always keep his streak.

**Spaced repetition:** store `ease`, `intervalDays`, `repetitions` and `nextReviewDate` per item. After each card, show:
- **Nochmal:** appears again in this session, interval 0
- **Unsicher:** comes back tomorrow, interval 1
- **Sitzt!:** 3, then 7, 14 and 30 days

"Heute fällig" shows due items from completed levels. Badges: *Neu* (never reviewed), *Am Üben*, *Gemeistert* (interval of 14 days or more).

## 11. Games (`Spielen`)

- **Karteikarten:** flip cards with phonetics and audio on the front, German meaning and a fun tip on the back
- **Schnell-Quiz:** 5 multiple-choice questions in either direction, with instant feedback
- **Alltags-Szenario:** choose the right reply. Example: Shefas Mutter fragt "Ke-mon ah-tscho?" and Marvin should answer politely with apni. Scenarios live in `src/data/scenarios.ts`.

Games use only items from completed levels. If there are too few, show a friendly message.

**Sounds:** 8-bit effects through the Web Audio API: a blip on tap, a happy arpeggio when correct, a soft low boop on retry. The sound toggle mutes these effects, not the pronunciation audio.

## 12. Notes (`Notizen`)

- All favorited items
- "Aussprache-Guide für Deutsche": a 1-minute guide
- Export and import progress as JSON. Check the file before importing and ask before overwriting.

## 13. Content data: `src/data/levels.ts`

```ts
type Register = "tumi" | "apni" | "neutral";

interface Item {
  id: string;              // "l01-w1", "l01-p1", "l01-s1"; never change once used
  germanPhonetic: string;  // "**Ah**-mi"
  bangla: string;
  german: string;
  literal?: string;
  tip?: string;            // short, warm or funny, in German
  register: Register;
  needsReview?: boolean;
}

interface Level {
  number: number;          // position on the path, 1-365
  title: string;           // German
  words: Item[];           // 2-3
  phrases: Item[];         // 1-2
  sentence: Item;
}
```

- Only levels with real content are written in the file. Placeholders and review levels are generated.
- Quiz answers are generated from other items, and each question has exactly one correct answer.
- Phrases and sentences reuse the level's words. Later levels reuse earlier vocabulary.
- Add a check that fails the build on duplicate IDs, missing fields, or phonetics without a stressed syllable.
- Provide `npm run content:review`, which lists every item marked `needsReview`.

## 14. Build phases

1. **Working core:** setup, config, data types, levels 1-10, path with unlocking, lesson flow, saved progress, audio with fallback. Simple placeholder scenery.
2. **Content:** levels 11-30. No app code changes.
3. **Practice:** Üben, Spielen, Notizen, export and import. Test the review date logic. (The streak is already done.)
4. **Polish:** pixel scenery, animations, sounds, dark mode, PWA and offline support.

After phase 4, write a short README covering the file structure, where to edit personal text, how to add levels, and how to add voice recordings.
