import type { Difficulty, Localised } from '../content/languages.ts'

export interface Choice {
  id: string
  label: Localised
}

interface PuzzleCopy {
  title: Localised
  prompt: Localised
  hints: readonly Localised[]
  explanation: Localised
  minutes: number
  visual?: 'pooling' | 'races'
}

export type PuzzleDefinition = PuzzleCopy & (
  | { kind: 'number'; expected: number; percent?: boolean; tolerance?: number; strategy?: { choices: readonly Choice[]; correct: string } }
  | { kind: 'choice'; options: readonly Choice[]; correct: string; board?: 'domino' }
  | { kind: 'scale' | 'doors' | 'coins' | 'queens' | 'xor' | 'nim' }
)

export type Puzzle = PuzzleDefinition & { id: string; chapterId: string; difficulty: Difficulty }
export type NumberPuzzle = Extract<Puzzle, { kind: 'number' }>
export type ChoicePuzzle = Extract<Puzzle, { kind: 'choice' }>
