# Project vision

The Journey of My Life is an interactive portfolio for Phillip Spancken. Visitors follow a trail from curiosity and team sports through economics, the natural sciences, programming, and computational neuroscience. At each station, a puzzle invites them to use a form of reasoning connected to the subject of that chapter. A completed station reveals a personal field note. When available, a correct answer also earns a portrait.

The direct CV route makes Phillip’s professional and academic background easy to reach. The trail is available in English and German, with three difficulty variants per chapter. A visitor can choose hints, reveal a solution, and continue at their own pace.

## Structure

React renders the site and TypeScript describes chapter and puzzle data. Vite builds a static site for GitHub Pages. Hash routes support direct links and browser history without server redirects. The chapter catalogue supplies stable IDs, titles, introductions, and portraits. The profile supplies personal facts and the copy used by the CV and its PDF. Puzzle definitions provide localised content and data. Shared validators check solutions without depending on the selected language.

Difficulty belongs to each puzzle, while unlocks belong to chapters. The browser stores versioned progress, including accumulated active puzzle time. The map and photo album derive their state from the chapter catalogue and saved results. The summary shows achievements and links back to unlocked chapters for the optional remaining variants.

[Roadmap](ROADMAP.md) tracks the current experience and editorial work. [Puzzle catalogue](PUZZLES.md) contains spoilers.
