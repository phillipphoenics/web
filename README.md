# The Journey of My Life

A bilingual interactive portfolio for Phillip Spancken. Explore ten chapters with three difficulty variants each, or open the CV and download a PDF directly.

## Run locally

Use Node.js 22.12 or later within the 22.x release line, or Node.js 24 and newer.

```sh
npm ci
npm run dev
```

Open the Local URL printed by Vite. Add `#cv`, `#about`, or `#contact` for direct access to those views.

## Project documents

- [Project vision and architecture](PROJECT_VISION.md)
- [Design and navigation](DESIGN.md)
- [Puzzle catalogue, including solutions](PUZZLES.md)
- [CV and biographical content](CV_CONTENT.md)
- [Roadmap](ROADMAP.md)
- [Repository instructions for Codex](AGENTS.md)

## Customise content

### Change a riddle or translation

Open [src/puzzles/definitions.ts](src/puzzles/definitions.ts). For example, the first entry in `chapterPuzzles('team-player', …)` is the Easy tournament riddle. To use six teams, update both languages in `prompt` and `explanation`, and set `expected: 15`. Existing IDs keep stored results connected to the chapter and difficulty.

Each `b(english, german)` includes the two translations. General buttons, navigation, and feedback use [src/content/strings.ts](src/content/strings.ts). Puzzle text is in the puzzle definitions, chapter titles and introductions are in [src/content/chapters.ts](src/content/chapters.ts), and biographical text is in [src/content/profile.ts](src/content/profile.ts).

### Add a chapter and its riddles

1. Choose a stable ID such as `research-projects`.
2. Add `'research-projects': chapterPuzzles('research-projects', easy, medium, hard)` to the puzzle catalogue. Supply a definition per difficulty, with `kind`, bilingual title and prompt, two or three progressively stronger hints, explanation, and estimated minutes. A typical numerical entry uses `kind: 'number'` and `expected: 15`. For approximate probabilities use `percent: true` and a tolerance in percentage points.
3. Add an entry with that ID to the chapter definitions and a matching field note in the profile. Fill in the bilingual introduction and explain how the puzzle relates to the chapter.
4. To add a photo, copy a web-ready image into [public/img/portraits](public/img/portraits) and set the chapter’s `portrait` entry. Supply both alt texts. Optional `focus` and `zoom` adjust the framing inside the oval.
5. The order of the definitions in `chapters.ts` controls the map and unlock order. Move entries while keeping their IDs.

### Add an interactive type

Add its data fields to the discriminated union in [src/puzzles/types.ts](src/puzzles/types.ts), put its pure checks in [src/puzzles/logic.ts](src/puzzles/logic.ts), and create a view in [InteractivePuzzles](src/components/InteractivePuzzles.tsx) or a separate component. Register it in [PuzzlePlay](src/components/PuzzlePlay.tsx). Use the shared answer controls or the `onSolved` and `onWrong` callbacks so statistics and unlocks follow the same rules as other puzzles. Supply labels through the locale dictionary and test keyboard and touch input.

### Change the CV and artwork

Edit `profile.ts` and, for new sections, [src/content/cv.ts](src/content/cv.ts). Both the page and PDF use those facts. Adjust colours and the title image in [src/theme.css](src/theme.css). [DESIGN.md](DESIGN.md#adjust-the-look) lists the controls for the look of the site.

## Progress

The browser stores version 2 progress under `journey-of-my-life:v2`. Language and selected difficulty are preferences. Hint use, wrong submissions, active puzzle time, and completion are stored per puzzle ID. Solving or skipping one variant opens its chapter. A skip stays separate from a solve in the statistics. On completion, try any remaining variant from an open chapter by selecting its difficulty.

Existing version 1 completions and hint counts migrate, and already opened chapters and earned portraits remain available. Migration does not award wins for new riddles. Reset asks for confirmation and clears the game data in this browser.

## Quality checks

```sh
npm test
npm run build
npx playwright install chromium --only-shell
npm run test:browser
```

The unit tests cover catalogue integrity, numeric formats, all scale scenarios, all valid queen arrangements, the binary model, Nim and XOR rules, migration, and achievements. The Chromium suite plays all 30 puzzles on the production build and checks language changes, difficulty changes, hints, mobile layout, skips, reset, and CV download.

## Deploy

The existing [GitHub Pages workflow](.github/workflows/deploy.yml) installs packages with Node.js 22, runs `npm run build`, and uploads `dist/`. The relative Vite base and hash routes work under a repo path or the existing custom domain. The `CNAME` and publishing configuration are maintained separately from the source code.
