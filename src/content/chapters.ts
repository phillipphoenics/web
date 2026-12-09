import { puzzles } from '../puzzles/definitions'
import type { Puzzle } from '../puzzles/definitions'
import { profile } from './profile'

export interface Fragment {
  word: string
  dots: number
  letter: number
}

export interface Chapter {
  id: string
  title: string
  mapTitle?: string
  symbol: string
  introduction: string
  note?: string
  fragment?: Fragment
  puzzle?: Puzzle
}

export const chapters: readonly Chapter[] = [
  {
    id: 'the-beginning',
    title: 'The Beginning',
    symbol: '✧',
    introduction: 'Every trail starts with a question. At this trailhead, five objects have been left beside a ledger that says where they belong. Can you piece together the order?',
    note: profile.notes.beginning,
    fragment: { word: 'PRISM', dots: 4, letter: 3 },
    puzzle: puzzles.trailLedger,
  },
  {
    id: 'economics',
    title: 'Economics',
    symbol: '≋',
    introduction: 'Economics was the first stop in my studies. Here, you have a small public fund and more good ideas than you can afford. Which projects should you back?',
    note: profile.notes.economics,
    fragment: { word: 'SCARCITY', dots: 1, letter: 2 },
    puzzle: puzzles.commonFund,
  },
  {
    id: 'discovering-mathematics',
    title: 'Discovering Mathematics',
    mapTitle: 'Mathematics',
    symbol: '∿',
    introduction: 'Mathematical puzzles helped change the course of my studies. At this station, a sequence has been written into the notebook, with space for three more entries.',
    note: profile.notes.mathematics,
    fragment: { word: 'SERIES', dots: 7, letter: 4 },
    puzzle: puzzles.spaceBetween,
  },
  {
    id: 'physics-and-biology',
    title: 'Physics & Biology',
    symbol: '◒',
    introduction: 'Tune a simple physical system and explore how its behaviour changes over time.',
    note: profile.notes.physics,
    fragment: { word: 'ENERGY', dots: 9, letter: 6 },
  },
  {
    id: 'discovering-programming',
    title: 'Discovering Programming',
    mapTitle: 'Programming',
    symbol: '⌘',
    introduction: 'Give a robot a short set of instructions that will carry it across a stepped trail.',
    note: profile.notes.programming,
    fragment: { word: 'ROUTE', dots: 2, letter: 3 },
  },
  {
    id: 'applied-bioinformatics',
    title: 'Applied Bioinformatics',
    mapTitle: 'Bioinformatics',
    symbol: '⋈',
    introduction: 'Align two strings of letters and see how a single gap changes their similarities.',
    note: profile.notes.bioinformatics,
    fragment: { word: 'SEQUENCE', dots: 6, letter: 1 },
  },
  {
    id: 'industrial-data-science',
    title: 'Industrial Data Science',
    mapTitle: 'Data Science',
    symbol: '⌁',
    introduction: 'Read a fictional machine’s sensor data and find the observation that breaks the pattern.',
    note: profile.notes.industry,
    fragment: { word: 'PRESSURE', dots: 3, letter: 2 },
  },
  {
    id: 'computational-neuroscience',
    title: 'Computational Neuroscience',
    mapTitle: 'Neuroscience',
    symbol: '✳',
    introduction: 'Adjust the weights of a small neural network so it fires under the right conditions.',
    note: profile.notes.neuroscience,
    fragment: { word: 'PLASTICITY', dots: 8, letter: 5 },
  },
  {
    id: 'beyond-science',
    title: 'Beyond Science',
    symbol: '◇',
    introduction: 'Find the shortest route across a chessboard with a few squares closed along the way.',
    note: profile.notes.hobbies,
    fragment: { word: 'COURT', dots: 5, letter: 2 },
  },
  {
    id: 'the-next-chapter',
    title: 'The Next Chapter',
    symbol: '✦',
    introduction: 'Bring the fragments from your journey together and open the final page of the notebook.',
  },
]
