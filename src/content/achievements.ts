import { b } from './languages.ts'
import { chapters } from './chapters.ts'
import { allPuzzles } from '../puzzles/definitions.ts'
import { journeyStats } from '../progress.ts'
import type { Progress } from '../progress.ts'

export function achievements(progress: Progress) {
  const stats = journeyStats(progress)
  return [
    { id: 'first', earned: stats.solved >= 1, title: b('First Step', 'Erster Schritt'), detail: b('Solve your first riddle.', 'Löse dein erstes Rätsel.') },
    { id: 'curious', earned: stats.solved >= 5, title: b('Curious Mind', 'Neugieriger Kopf'), detail: b('Solve five riddles.', 'Löse fünf Rätsel.') },
    {
      id: 'independent', earned: chapters.every((chapter) => Object.values(chapter.puzzles).some((puzzle) =>
        progress.attempts[puzzle.id]?.solvedWithoutHints)),
      title: b('Independent Thinker', 'Eigenständig gedacht'), detail: b('Solve a riddle in every chapter without using a hint.', 'Löse in jedem Kapitel ein Rätsel ohne Hinweis.'),
    },
    { id: 'master', earned: chapters.every((chapter) => progress.attempts[chapter.puzzles.hard.id]?.solved), title: b('Master of Logic', 'Meister der Logik'), detail: b('Solve every hard riddle.', 'Löse alle schweren Rätsel.') },
    { id: 'completionist', earned: stats.solved === allPuzzles.length, title: b('The Completionist', 'Alles gelöst'), detail: b('Solve all 30 riddles.', 'Löse alle 30 Rätsel.') },
    { id: 'continues', earned: stats.unlocked === chapters.length, title: b('The Journey Continues', 'Die Reise geht weiter'), detail: b('Unlock every chapter.', 'Schalte jedes Kapitel frei.') },
  ]
}
