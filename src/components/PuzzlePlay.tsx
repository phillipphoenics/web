import { useState } from 'react'
import type { FormEvent } from 'react'
import { allocationTotals, checkAllocation, checkOrder, checkSequence } from '../puzzles/logic'
import type { AllocationPuzzle, OrderingPuzzle, Puzzle, SequencePuzzle } from '../puzzles/definitions'

interface PlayProps {
  onSolved: () => void
}

function PuzzleActions({ feedback, onClear }: { feedback: string; onClear: () => void }) {
  return (
    <>
      <div className="puzzle-actions">
        <button className="button button-primary" type="submit">Check answer</button>
        <button className="text-button" type="button" onClick={onClear}>Clear answer</button>
      </div>
      <p className="puzzle-feedback" role="status">{feedback}</p>
    </>
  )
}

function useAnswerFeedback(onSolved: () => void) {
  const [feedback, setFeedback] = useState('')
  function submit(event: FormEvent<HTMLFormElement>, error: string | null) {
    event.preventDefault()
    if (error === null) onSolved()
    else setFeedback(error)
  }
  return { feedback, clearFeedback: () => setFeedback(''), submit }
}

function Ordering({ puzzle, onSolved }: PlayProps & { puzzle: OrderingPuzzle }) {
  const [chosen, setChosen] = useState<string[]>([])
  const { feedback, clearFeedback, submit } = useAnswerFeedback(onSolved)
  const tiles = puzzle.tiles
  const remaining = tiles.filter(({ label }) => !chosen.includes(label))

  function change(next: string[]) {
    setChosen(next)
    clearFeedback()
  }

  return (
    <form onSubmit={(event) => submit(event, checkOrder(puzzle, chosen))}>
      <ul className="clue-list">{puzzle.clues.map((clue) => <li key={clue}>{clue}</li>)}</ul>
      <p className="eyebrow control-label">Ledger slots</p>
      <ol className="ordering-slots" aria-label="Your arrangement">
        {tiles.map((slot, index) => {
          const tile = tiles.find(({ label }) => chosen[index] === label)
          return (
            <li key={slot.label}>
              {tile ? (
                <button className="tile placed-tile" type="button" aria-label={`Remove ${tile.label} from slot ${index + 1}`}
                  onClick={() => change(chosen.filter((label) => label !== tile.label))}>
                  <span className="tile-symbol" aria-hidden="true">{tile.symbol}</span>
                  <span>{tile.label}</span>
                </button>
              ) : <span className="tile empty-tile"><span className="sr-only">Empty slot </span>{index + 1}</span>}
            </li>
          )
        })}
      </ol>
      <p className="eyebrow control-label">Object tray</p>
      <div className="object-tray" role="group" aria-label="Objects to place">
        {tiles.map((tile) => {
          const available = remaining.includes(tile)
          return (
            <button className="tile tray-tile" type="button" key={tile.label}
              aria-label={`Place ${tile.label}`} aria-disabled={!available}
              onClick={() => { if (available) change([...chosen, tile.label]) }}>
              <span className="tile-symbol" aria-hidden="true">{tile.symbol}</span>
              <span>{tile.label}</span>
            </button>
          )
        })}
      </div>
      <PuzzleActions feedback={feedback} onClear={() => change([])} />
    </form>
  )
}

function Allocation({ puzzle, onSolved }: PlayProps & { puzzle: AllocationPuzzle }) {
  const [selected, setSelected] = useState<string[]>([])
  const { feedback, clearFeedback, submit } = useAnswerFeedback(onSolved)
  const totals = allocationTotals(puzzle, selected)

  function change(next: string[]) {
    setSelected(next)
    clearFeedback()
  }

  return (
    <form onSubmit={(event) => submit(event, checkAllocation(puzzle, selected))}>
      <dl className="allocation-totals" aria-live="polite">
        <div><dt>Budget used</dt><dd className={totals.budget > puzzle.budget ? 'over-limit' : undefined}>
          {totals.budget} / {puzzle.budget}{totals.budget > puzzle.budget && <span>Over limit</span>}
        </dd></div>
        <div><dt>Staff used</dt><dd className={totals.staff > puzzle.staff ? 'over-limit' : undefined}>
          {totals.staff} / {puzzle.staff}{totals.staff > puzzle.staff && <span>Over limit</span>}
        </dd></div>
        <div><dt>Total impact</dt><dd>{totals.impact}</dd></div>
      </dl>
      <table className="project-table">
        <caption className="sr-only">Available projects</caption>
        <thead><tr><th scope="col">Project</th><th scope="col">Budget</th><th scope="col">Staff</th><th scope="col">Impact</th></tr></thead>
        <tbody>
          {puzzle.projects.map((project) => {
            const active = selected.includes(project.id)
            return (
              <tr key={project.id} className={active ? 'selected-project' : undefined}>
                <th scope="row">
                  <label>
                    <input type="checkbox" checked={active}
                      onChange={() => change(active ? selected.filter((id) => id !== project.id) : [...selected, project.id])} />
                    {project.label}
                  </label>
                </th>
                <td>{project.budget}</td><td>{project.staff}</td><td>{project.impact}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
      <PuzzleActions feedback={feedback} onClear={() => change([])} />
    </form>
  )
}

function Sequence({ puzzle, onSolved }: PlayProps & { puzzle: SequencePuzzle }) {
  const [entries, setEntries] = useState(() => puzzle.solution.map(() => ''))
  const { feedback, clearFeedback, submit } = useAnswerFeedback(onSolved)

  function change(next: string[]) {
    setEntries(next)
    clearFeedback()
  }

  return (
    <form onSubmit={(event) => submit(event, checkSequence(puzzle, entries))}>
      <ol className="number-sequence" aria-label="Sequence entries">
        {puzzle.numbers.map((number, index) => <li key={index}><span className="number-cell">{number}</span></li>)}
        {entries.map((value, index) => (
          <li key={puzzle.numbers.length + index}>
            <input className="number-cell number-input" inputMode="numeric"
              aria-label={`Entry ${puzzle.numbers.length + index + 1}`} value={value}
              onChange={(event) => change(entries.map((entry, position) => position === index ? event.target.value : entry))} />
          </li>
        ))}
      </ol>
      <PuzzleActions feedback={feedback} onClear={() => change(entries.map(() => ''))} />
    </form>
  )
}

export function PuzzlePlay({ puzzle, onSolved }: PlayProps & { puzzle: Puzzle }) {
  switch (puzzle.kind) {
    case 'ordering':
      return <Ordering puzzle={puzzle} onSolved={onSolved} />
    case 'allocation':
      return <Allocation puzzle={puzzle} onSolved={onSolved} />
    case 'sequence':
      return <Sequence puzzle={puzzle} onSolved={onSolved} />
  }
}
