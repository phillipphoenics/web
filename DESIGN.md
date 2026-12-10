# Design

The Journey of My Life uses a winding trail as its visual metaphor. The title image sets the mood, and the clickable map translates the trail into puzzle progress.

## Colour and illustration

The [title image](public/img/sky-trail.webp) uses the selected sky-blue and peach diagram. Its curved path and three simple stops sit on the right, with open space for the heading and actions on the left. The interface uses sky-blue surfaces, slate text, and navy controls. Peach highlights the next available station.

A checkmark marks a completed stop on the interactive map. Outline markers, the peach accent, and accessible status labels differentiate the other states. The decorative title image is separate from the actual chapter links.

## Navigation

- The home view introduces Phillip and offers direct links to the trail and the traditional CV.
- The journey map lists ten stations and shows progress through the playable chapters. It links to each station and the fragment notebook.
- Stations present a short introduction, the puzzle, three optional hints, and a solution reveal. Completion shows a field note, the collected fragment, and the next step.
- A correct answer unlocks a photo next to the field note wherever the chapter has one. The blue oval follows the portrait reference. On very narrow screens the portrait sits above the body of the note.
- On phones, the trail runs vertically. Keep titles legible and controls usable by touch and keyboard.

## Typography and motion

Use Instrument Serif for editorial headings and DM Sans for text and controls. Monospace labels identify progress and stations. Use short transitions for completion and changes in state. Apply the visitor's reduced-motion preference.

The theme and layouts are in [src/styles.css](src/styles.css). Map geometry is drawn in [src/components/mapDrawing.ts](src/components/mapDrawing.ts).
