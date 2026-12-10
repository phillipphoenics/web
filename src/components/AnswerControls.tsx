import { useState } from 'react'
import type { FormEvent } from 'react'
import type { Choice } from '../puzzles/types'
import { useLocale } from '../i18n'

export interface AnswerProps {
  onSolved: () => void
  onWrong: () => void
}

export type Verdict = 'solved' | 'wrong' | 'required' | 'weighUncertain' | 'queenAttack' | 'xorWrong' | 'nimWrong'

export function useAnswer({ onSolved, onWrong }: AnswerProps) {
  const [feedback, setFeedback] = useState<Exclude<Verdict, 'solved'>>()
  function check(event: FormEvent<HTMLFormElement>, verdict: Verdict) {
    event.preventDefault()
    if (verdict === 'solved') onSolved()
    else {
      setFeedback(verdict)
      if (verdict !== 'required') onWrong()
    }
  }
  return { check, feedback, clearFeedback: () => setFeedback(undefined) }
}

export function AnswerAction({ feedback }: { feedback?: Exclude<Verdict, 'solved'> }) {
  const { t } = useLocale()
  return (
    <>
      <div className="puzzle-actions"><button className="button button-primary" type="submit">{t('check')}</button></div>
      <p className="puzzle-feedback" role="status">{feedback && t(feedback)}</p>
    </>
  )
}

export function ChoiceGroup({ name, choices, value, onChange, label }: {
  name: string; choices: readonly Choice[]; value: string; onChange: (choice: string) => void; label?: string
}) {
  const { t, l } = useLocale()
  return (
    <fieldset className="choice-group">
      <legend>{label ?? t('answer')}</legend>
      {choices.map((choice) => (
        <label key={choice.id} className="choice-option">
          <input type="radio" name={name} value={choice.id} checked={value === choice.id}
            onChange={() => onChange(choice.id)} />
          {l(choice.label)}
        </label>
      ))}
    </fieldset>
  )
}
