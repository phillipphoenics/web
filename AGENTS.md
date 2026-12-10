# The Journey of My Life

React, TypeScript, and Vite project for Phillip Spancken's bilingual interactive portfolio. Run project commands from this repository root.

## Project references

- [PROJECT_VISION.md](PROJECT_VISION.md) explains the purpose of the portfolio and how the application is organised.
- [DESIGN.md](DESIGN.md) describes the visual language, navigation, and motion.
- [PUZZLES.md](PUZZLES.md) contains the puzzle mechanics, hints, and solutions.
- [CV_CONTENT.md](CV_CONTENT.md) records biographical facts and separates them from editable story drafts.
- [ROADMAP.md](ROADMAP.md) records the current experience and planned chapters.

## Working in the repository

- Edit live profile and field-note content in `src/content/profile.ts`, chapter order and introductions in `src/content/chapters.ts`, and puzzle definitions and validation in `src/puzzles/`.
- Keep chapter IDs and the existing browser storage keys stable when renaming or rearranging content so visitors can retain their progress.
- Preserve the direct CV link and support keyboard and touch interactions when changing the journey. Respect reduced-motion preferences.
- Treat draft scenes as editable narrative. Use Phillip’s supplied facts for factual CV entries.
- Put bilingual interface copy in `src/content/strings.ts`. Preserve the English default and both translations when editing content.
- Use `npm run build` for the type check and production build. Check the relevant interaction in the browser when changing gameplay or navigation.
- After verifying a completed project change, commit it, push it to `origin/main`, and check the GitHub Pages deployment.
