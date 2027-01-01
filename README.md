# Bangla-Abenteuer

**Live App:** [https://bangla-abenteuer.vercel.app/](https://bangla-abenteuer.vercel.app/)

A mobile-first Progressive Web App (PWA) for German speakers learning everyday spoken **Bangladeshi Bangla** (standard spoken Dhaka Bangla) through a 125-level 16-bit pixel-art adventure.

All UI copy, tips, and translations are written in natural German—no knowledge of English or Bangla script is required. Learners read German-style phonetics (with optional Bangla script), listen to bundled audio recordings offline, practice pronunciation by comparing their own voice, and review vocabulary with spaced repetition.

## Demo

https://github.com/user-attachments/assets/625523fe-72d8-40f2-9ebe-5bf4c1fa0b95

## Features

- **125 levels across 25 chapters** — Two rounds across 10 pixel-art biomes (20 chapters) plus 5 themed chapters (festivals, family, shopping, dreams, childhood). Every 5th level is a **Boss Level** reviewing the chapter.
- **3-round lesson flow** — Words (`Wörter`), phrases (`Phrasen`), and real-life mini-dialogues (`Im Gespräch`), with 8 exercise types including listening and self-recorded speaking comparison (`Vergleichen`).
- **Cozy 16-bit pixel-art world** — Procedurally rendered sprites, seasonal biome variations, interactive companions, and an automatic local day/night cycle calculated from date and timezone.
- **Offline-first PWA** — Full app caching and background caching of audio recordings via `public/sw.js` so lessons work without an internet connection.
- **Hör-Challenge** — Natural-speed voice messages (`hoer-01` etc.) unlocked at the end of chapters once recordings are present.
- **Vocabulary & Streak** — Searchable dictionary, bookmarkable notes, German pronunciation guide, daily streaks, and spaced-repetition practice (`/ueben`).
- **Optional cross-device sync** — Progress is stored locally in `localStorage` by default (with file export/import). Learners can optionally create a Supabase account to sync progress across devices.

## Tech Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript (strict)
- **Styling & Animation:** Tailwind CSS v4, Framer Motion, Lucide React + custom code-drawn pixel art
- **Optional Sync:** Supabase (`@supabase/supabase-js`)
- **Runtime:** Node.js `>= 22.18`

## Getting Started

Try the live app at [https://bangla-abenteuer.vercel.app/](https://bangla-abenteuer.vercel.app/), or run it locally:

```bash
npm install
npm run dev
```

### Scripts

| Command | Description |
|---|---|
| `npm run dev` | Regenerates the audio manifest and starts the Next.js dev server |
| `npm run build` | Runs tests, content validation, and builds the production app |
| `npm run start` | Starts the production server |
| `npm test` | Runs Node test suites in `scripts/*.test.ts` |
| `npm run content:check` | Validates level counts, IDs, phonetics, Dhaka vocabulary, and exercises |
| `npm run content:review` | Generates `BANGLA-REVIEW.md` for native-speaker review |
| `npm run audio:manifest` | Updates `src/generated/audio-manifest.json` and `public/audio-list.json` |
| `npm run audio:missing` | Lists recordable item IDs that do not have an audio file yet |
| `npm run recording:script` | Generates `RECORDING-SCRIPT.md` from `src/data/messages.ts` |
| `npm run icons` | Regenerates PWA app icons from `src/components/pixel-art/logo.ts` |

## File Structure

```text
├── public/
│   ├── audio/                # Audio recordings ({id}.mp3 / .m4a, {id}@m.mp3, hoer-XX.mp3)
│   ├── audio-list.json       # Generated versioned recording list for offline SW caching
│   ├── icons/                # Generated PWA icons
│   └── sw.js                 # Service worker (offline pages + background audio cache)
├── scripts/                  # Build checks, audio manifest/missing tools, and unit tests
├── src/
│   ├── app/
│   │   ├── (tabs)/           # Main tabs: / (Pfad), /woerter, /notizen, /optionen
│   │   ├── (rechtliches)/    # /datenschutz and /impressum
│   │   ├── lektion/          # Lesson player
│   │   ├── ueben/            # Spaced-repetition word practice
│   │   └── hoeren/           # Hör-Challenge voice message player
│   ├── components/           # UI, lesson flow, world map, pixel art, account & install UI
│   ├── config/
│   │   ├── app.ts            # App name and tagline
│   │   ├── legal.ts          # Impressum / GDPR details (gates live legal pages)
│   │   └── supabase.ts       # Public Supabase URL and publishable key
│   ├── data/
│   │   ├── levels/           # Chapter files (chapter-01.ts … chapter-25.ts)
│   │   ├── chapters.ts       # Biomes, seasons, and chapter metadata
│   │   ├── course.ts         # Course constants (125 levels, 5/chapter, XP)
│   │   ├── levels.ts         # Aggregated list of active levels
│   │   ├── messages.ts       # Hör-Challenge voice message scripts & questions
│   │   ├── speakers.ts       # Cast of characters and dialogue speakers
│   │   └── types.ts          # TypeScript types for levels, items, and dialogues
│   ├── generated/            # Auto-generated audio-manifest.json
│   └── lib/                  # Progress, exercises, audio, microphone, sync, daylight, layout
├── supabase/
│   └── setup.sql             # Database table, RLS policies, and account deletion RPC
└── SPEC.md                   # Full product, linguistic, and visual specification
```

> **Note:** When adding a new top-level route, also add its path to the `PAGES` array in `public/sw.js` so offline caching stays complete.

## How the Learner's Name Works

1. On the first visit, the welcome screen asks for the learner's name and saves it with their progress (changeable anytime under **Optionen**).
2. In level data (`src/data/levels/*.ts`), write `{name}` wherever the learner is addressed—in `germanPhonetic`, `bangla`, and `german`.
3. At runtime, `src/lib/personal.ts` handles sanitization and substitution:
   - `cleanName()` strips unsupported characters (keeping letters, spaces, hyphens, and apostrophes up to 20 characters).
   - `withName()` replaces `{name}` in Latin letters across all level strings, converting spaces inside multi-word names to non-breaking spaces (`\u00a0`) so word-order exercises treat the full name as a single token.
4. Lines containing `{name}` are automatically skipped by audio manifest checks and never require pre-recorded audio files.

## How to Add or Edit Levels

App code and learning content are decoupled—adding or editing levels only touches `src/data/`:

1. **Create or edit a chapter file** in `src/data/levels/` (e.g., `chapter-26.ts`) following the `TeachingLevel` and `BossLevel` interfaces in `src/data/types.ts`:
   - Levels 1–4 of a chapter are `kind: "teach"` (6 words + optional number/colour, 4 phrases, 3 sentences, and a 4–6 line dialogue).
   - Level 5 of a chapter is `kind: "boss"` (an 8–14 line review dialogue using the chapter's vocabulary).
   - Keep item IDs stable once recorded (e.g., `l01-w1`, `l01-p1`, `l01-s1`, `l01-d1`).
   - Follow the Dhaka Bangla and German phonetic conventions documented in `SPEC.md` (sections 2–3).
2. **Register the chapter** in `src/data/levels.ts` (and update `TOTAL_LEVELS` / `chapters.ts` if expanding beyond 125 levels).
3. **Validate content and tests**:
   ```bash
   npm run content:check
   npm test
   ```
4. **Native-speaker review (optional):** Run `npm run content:review` to regenerate `BANGLA-REVIEW.md` with any items marked `needsReview` sorted to the top.

## How to Add Voice Recordings

Every word, phrase, sentence, dialogue line, and Hör-Challenge message can use a real audio recording, with an automatic fallback to the browser's Web Speech API (`bn-BD`, then `bn-IN`).

1. **Name the file after the item ID** and place it in `public/audio/` as `.mp3` or `.m4a`:
   - Standard line: `public/audio/l01-w1.mp3`
   - Optional male-voice variant for lines spoken by the learner (used when the learner picks the T-shirt avatar): `public/audio/l01-d2@m.mp3`
   - Hör-Challenge voice message for a chapter: `public/audio/hoer-01.mp3` (challenges stay hidden until their recording exists)
2. **Find missing recordings**:
   ```bash
   npm run audio:missing
   ```
   For Hör-Challenge voice messages, run `npm run recording:script` to update `RECORDING-SCRIPT.md` with lines, pronunciation, and speaking directions.
3. **Rebuild the audio manifest**:
   ```bash
   npm run audio:manifest
   ```
   This updates `src/generated/audio-manifest.json` (so the app never requests missing files) and hashes every file into `public/audio-list.json` (so the service worker caches new or updated recordings automatically). Both `npm run dev` and `npm test` run this automatically.

> Existing placeholder recordings use the open Indic Parler-TTS model (AI4Bharat, Apache 2.0) and can be replaced one-for-one with native speaker recordings using the same filenames.

## Optional Configuration

- **Supabase account sync:** Run `supabase/setup.sql` in your Supabase project's SQL Editor (creates the `progress` table with Row Level Security and the `delete_account()` RPC). Configure `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_KEY` (or edit `src/config/supabase.ts`—only the publishable key belongs in client code).
- **Legal pages (`/impressum` & `/datenschutz`):** Fill in operator and EU representative details in `src/config/legal.ts`. Until all required fields are filled, these pages and their links remain hidden in production builds.
