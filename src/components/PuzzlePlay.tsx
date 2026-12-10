import { useState } from 'react'
import type { FormEvent } from 'react'
import type { ChoicePuzzle, NumberPuzzle, Puzzle } from '../puzzles/types'
import { numberMatches } from '../puzzles/logic'
import { useLocale } from '../i18n'
import { AnswerAction, ChoiceGroup, useAnswer } from './AnswerControls'
import type { AnswerProps } from './AnswerControls'
import { ChessBoard, CoinsPlay, DoorsPlay, NimPlay, QueensPlay, ScalePlay, XorPlay } from './InteractivePuzzles'

function NumberPlay({ puzzle, ...props }: AnswerProps & { puzzle: NumberPuzzle }) {
  const [value, setValue] = useState('')
  const [strategy, setStrategy] = useState('')
  const { check, feedback, clearFeedback } = useAnswer(props)
  const { t } = useLocale()

  function submit(event: FormEvent<HTMLFormElement>) {
    if (!value.trim() || (puzzle.strategy && !strategy)) check(event, 'required')
    else check(event, numberMatches(puzzle, value) && (!puzzle.strategy || strategy === puzzle.strategy.correct) ? 'solved' : 'wrong')
  }

  return (
    <form onSubmit={submit}>
      <label className="answer-label">{t(puzzle.percent ? 'percent' : 'answer')}
        <input className="number-cell answer-number" value={value} inputMode={puzzle.percent ? 'decimal' : 'numeric'}
          onChange={(event) => { setValue(event.target.value); clearFeedback() }} />
      </label>
      {puzzle.strategy && (
        <ChoiceGroup name={puzzle.id + '-strategy'} choices={puzzle.strategy.choices} value={strategy}
          onChange={(choice) => { setStrategy(choice); clearFeedback() }} />
      )}
      <AnswerAction feedback={feedback} />
    </form>
  )
}

function ChoicePlay({ puzzle, ...props }: AnswerProps & { puzzle: ChoicePuzzle }) {
  const [value, setValue] = useState('')
  const { check, feedback, clearFeedback } = useAnswer(props)
  return (
    <form onSubmit={(event) => check(event, !value ? 'required' : value === puzzle.correct ? 'solved' : 'wrong')}>
      {puzzle.board === 'domino' && <ChessBoard removed={[0, 63]} />}
      <ChoiceGroup name={puzzle.id} choices={puzzle.options} value={value}
        onChange={(choice) => { setValue(choice); clearFeedback() }} />
      <AnswerAction feedback={feedback} />
    </form>
  )
}

export function PuzzlePlay({ puzzle, ...props }: AnswerProps & { puzzle: Puzzle }) {
  switch (puzzle.kind) {
    case 'number': return <NumberPlay puzzle={puzzle} {...props} />
    case 'choice': return <ChoicePlay puzzle={puzzle} {...props} />
    case 'scale': return <ScalePlay {...props} />
    case 'doors': return <DoorsPlay {...props} />
    case 'coins': return <CoinsPlay {...props} />
    case 'queens': return <QueensPlay {...props} />
    case 'xor': return <XorPlay {...props} />
    case 'nim': return <NimPlay {...props} />
  }
}
