# The Puzzle of My Life

An interactive English-language portfolio for Phillip Spancken. The first release contains the landing page, a map of ten planned stations, three playable puzzles, a fragment notebook, and a traditional CV. Progress and revealed hints are saved in the current browser.

The [journey concept](docs/concept.md) contains the full story, two puzzle designs per station, worked solutions, three-level hint sets, difficulty estimates, and the final cipher. It contains spoilers.

## Run locally

Use Node.js 22.12 or newer within the 22.x release line, or Node.js 24 and newer.

```sh
npm ci
npm run dev
```

Open the Local URL printed by Vite. Add `#cv` to that URL for the direct CV link.

## Customize

- Edit [the profile](src/content/profile.ts) for the name, introduction, research interests, CV and field notes. Add contact links to `contacts` with a `label` and an `href`. Also update the page metadata in [index.html](index.html) if the name changes.
- Edit [the chapter catalogue](src/content/chapters.ts) to reorder, add, or remove stations. Keep existing chapter IDs when editing them so returning visitors retain their progress. A station becomes playable when its catalogue entry includes a puzzle definition.
- Customize [puzzle definitions](src/puzzles/definitions.ts) and check their rules in [the validators](src/puzzles/logic.ts). Add a new typed view to [PuzzlePlay](src/components/PuzzlePlay.tsx) when a chapter needs a different mechanic. The [station screen](src/components/ChapterView.tsx) provides the shared hint, completion, and reveal interactions.
- Replace [the title image](public/img/mountain-pass.webp) or edit [the theme and layout](src/styles.css) to change the visual identity.

## Test and build

```sh
npm run check
npm run build
npm run preview
```

Use a fresh browser profile to check the first-play flow.

1. Open a future station from the map and verify its locked or planned status. Open the CV directly from the header.
2. Start the first station, submit an incomplete answer, and check that feedback leaves the puzzle playable. Reveal hints one at a time.
3. Solve the first station, then confirm that the next one opens and the notebook shows its first fragment. The [concept](docs/concept.md) includes the solutions for all three puzzles.
4. Reveal a later solution and confirm it grants a fragment and opens the next playable chapter. Reload the page and revisit an earlier chapter to verify that achievements and hints persist.
5. Check the same flow with keyboard navigation and a narrow viewport. Switch on the system's reduced-motion preference to verify the completion animations are suppressed.

## Deploy

Run `npm ci` and `npm run build` on your build machine. Publish the contents of `dist/` to a static host. The generated asset paths are relative and the station links use URL hashes, so it works from a domain root or a project subdirectory. A server-side router is unnecessary.

For GitHub Pages, configure the Pages publishing source to GitHub Actions and use a build workflow that runs the commands above and uploads `dist/` as the Pages artifact. To use your own domain, configure it and the matching DNS records in the hosting provider, then enable HTTPS. With GitHub Pages, follow the applicable instructions for your domain and enable **Enforce HTTPS** after the certificate is ready.

- [Configure a GitHub Pages publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [Configure a custom domain and HTTPS for GitHub Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
