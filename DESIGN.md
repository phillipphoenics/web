# Design

The Journey of My Life uses forest green, pale sage, and warm paper tones. The [title photograph](public/img/valley-daylight.webp) shows the original mountain trail in soft daylight. The map uses the same green palette, with a warm accent for the next available station.

## Adjust the look

Edit [src/theme.css](src/theme.css) and use the local preview to compare the changes.

| For this change | Edit these values |
| --- | --- |
| Make buttons, links, and portrait borders warmer or cooler | `--accent` and `--accent-dark` |
| Change the colour of the page and cards | `--background` and `--surface` |
| Move the trail within the hero crop | `--hero-position` |
| Use a different photograph | Copy it to `public/img/`, then change `--hero-photo`. Adjust `--hero-paper` to match the edge behind the title. |

The initial CSS variables also control the map’s contour and trail colours. Layout, typography, and interaction styles are in [src/styles.css](src/styles.css).

## Navigation and rewards

- The header contains the journey map, CV, language, and difficulty. The CV page groups its PDF download with About and Contact.
- The map shows the ten stations, their states, and overall progress. Its footer links to the photo album and journey summary.
- Correct answers reveal the chapter story and its oval portrait when a photo is available. Earned portraits are collected in the album and link back to their chapters. On narrow screens, the portrait sits above the body of the field note.
- Finished chapters and the journey summary can be revisited. Motion remains subtle and respects the visitor’s reduced-motion preference.

<details>
<summary>ImageGen prompt for valley-daylight.webp</summary>

Edit the reference mountain-pass photograph into a bright, friendly early-summer daylight version for a personal portfolio website. Preserve the same recognisable composition: the single narrow trail starts near the lower middle, curves up toward centre-right, with the tall rocky slope on the right and a distant valley opening to the left. Keep the understated editorial photography style. Change the dark mist and heavy shadows to soft diffuse morning sunlight, a pale open sky, gently lit sage-green grass and natural warm stone. Lift the shadows throughout and let the left half be bright and low in contrast with a hazy receding ridge. Use a restrained natural palette of fresh greens, pale warm ivory and slate. A calm, inviting sense of setting out on a walk. Keep it simple, with just the trail and surrounding valley. Wide landscape crop, no writing, people, buildings, icons, added flowers, overt lens flare, or cartoon rendering.

</details>
