import type { AllocationPuzzle, OrderingPuzzle, SequencePuzzle } from './definitions'

export function checkOrder(puzzle: OrderingPuzzle, arrangement: readonly string[]): string | null {
  if (arrangement.length < puzzle.solution.length) return 'Place every object before checking.'
  return puzzle.solution.every((label, index) => arrangement[index] === label)
    ? null
    : 'This order breaks at least one ledger clue. Recheck the objects that must sit immediately beside each other.'
}

export function allocationTotals(puzzle: AllocationPuzzle, selected: readonly string[]) {
  return puzzle.projects
    .filter((project) => selected.includes(project.id))
    .reduce((totals, project) => ({
      budget: totals.budget + project.budget,
      staff: totals.staff + project.staff,
      impact: totals.impact + project.impact,
    }), { budget: 0, staff: 0, impact: 0 })
}

export function checkAllocation(puzzle: AllocationPuzzle, selected: readonly string[]): string | null {
  const totals = allocationTotals(puzzle, selected)
  if (selected.length === 0) return 'Fund at least one project to make a plan.'
  if (totals.budget > puzzle.budget || totals.staff > puzzle.staff) {
    return 'This plan exceeds a limit. Check the budget and staff totals above the projects.'
  }
  return totals.impact >= puzzle.targetImpact
    ? null
    : 'This plan fits both limits. Try exchanging projects to get a higher impact.'
}

export function checkSequence(puzzle: SequencePuzzle, entries: readonly string[]): string | null {
  if (entries.length !== puzzle.solution.length || entries.some((entry) => !/^\d+$/.test(entry.trim()))) {
    return 'Enter a whole number in each empty space.'
  }
  const firstMismatch = puzzle.solution.findIndex((number, index) => number !== Number(entries[index]))
  return firstMismatch < 0
    ? null
    : `Entry ${puzzle.numbers.length + firstMismatch + 1} breaks the jump rule. Start there and recalculate the following terms.`
}
