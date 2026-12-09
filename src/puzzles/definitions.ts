export interface PuzzleCopy {
  title: string
  instructions: string
  hints: readonly [string, string, string]
  explanation: string
}

export interface OrderingPuzzle extends PuzzleCopy {
  kind: 'ordering'
  tiles: readonly { label: string; symbol: string }[]
  clues: readonly string[]
  solution: readonly string[]
}

export interface AllocationPuzzle extends PuzzleCopy {
  kind: 'allocation'
  projects: readonly { id: string; label: string; budget: number; staff: number; impact: number }[]
  budget: number
  staff: number
  targetImpact: number
}

export interface SequencePuzzle extends PuzzleCopy {
  kind: 'sequence'
  numbers: readonly number[]
  solution: readonly number[]
}

export type Puzzle = OrderingPuzzle | AllocationPuzzle | SequencePuzzle

export const puzzles = {
  trailLedger: {
    kind: 'ordering',
    title: 'The Trail Ledger',
    instructions: 'Place five objects in a row from left to right. Select an object to place it in the next open slot. Select a placed object to return it to the tray.',
    tiles: [
      { label: 'Lantern', symbol: '✧' },
      { label: 'Shell', symbol: '◔' },
      { label: 'Compass', symbol: '✥' },
      { label: 'Key', symbol: '⚿' },
      { label: 'Prism', symbol: '△' },
    ],
    clues: [
      'The Compass comes before the Key.',
      'Exactly two objects lie between the Compass and the Lantern.',
      'The Key is immediately before the Lantern.',
      'The Shell is immediately after the Lantern.',
    ],
    solution: ['Compass', 'Prism', 'Key', 'Lantern', 'Shell'],
    hints: [
      'Treat items that must touch as a group.',
      'Key, Lantern, and Shell occupy three consecutive slots, in that order.',
      'The Lantern must be three slots after the Compass and leave an open slot after it.',
    ],
    explanation: 'The Key and Shell sit on either side of the Lantern. The Lantern is three slots after the Compass and needs an open slot after it. That puts the Compass first and the Lantern fourth. The Prism fits in the remaining second slot.',
  },
  commonFund: {
    kind: 'allocation',
    title: 'The Common Fund',
    instructions: 'Choose which projects to fund. You have 10 budget units and 9 staff units. Each project can be funded once, and your aim is to maximise total impact without exceeding either limit.',
    projects: [
      { id: 'A', label: 'Repair', budget: 4, staff: 2, impact: 10 },
      { id: 'B', label: 'Housing', budget: 3, staff: 4, impact: 11 },
      { id: 'C', label: 'Clinics', budget: 2, staff: 3, impact: 8 },
      { id: 'D', label: 'Transit', budget: 5, staff: 1, impact: 10 },
      { id: 'E', label: 'Training', budget: 1, staff: 5, impact: 9 },
      { id: 'F', label: 'Water', budget: 4, staff: 3, impact: 12 },
      { id: 'G', label: 'Parks', budget: 2, staff: 2, impact: 7 },
    ],
    budget: 10,
    staff: 9,
    targetImpact: 31,
    hints: [
      'Check both resources as you build your plan. A cheap project can still use a lot of staff.',
      'Try reserving Water. That leaves six budget units and six staff units for the rest of the plan.',
      'Find two projects that together use exactly those six budget and six staff units.',
    ],
    explanation: 'Transit, Training, and Water use all 10 budget units and all 9 staff units for 31 impact. With Water funded, Transit and Training give the strongest fit for the remaining resources. Without Water, the strongest feasible sets reach 29 impact.',
  },
  spaceBetween: {
    kind: 'sequence',
    title: 'The Space Between',
    instructions: 'Fill in the next three entries. Each jump is formed by doubling the previous jump and applying the same whole-number correction every time.',
    numbers: [4, 9, 18, 35, 68],
    solution: [133, 262, 519],
    hints: [
      'Write down how far apart the known terms are. Start with the difference between 4 and 9.',
      'The first jump is 5, the second is 9. Compare 9 with twice 5.',
      'Double the last known jump of 33 and subtract 1, then add the result to 68.',
    ],
    explanation: 'The known jumps are 5, 9, 17, and 33. Each is twice the previous jump minus one. The next jumps are 65, 129, and 257. Add each in turn to get 133, 262, and 519.',
  },
} satisfies Record<string, Puzzle>
