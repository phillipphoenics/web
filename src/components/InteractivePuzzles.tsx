import { useRef, useState } from 'react'
import type { CSSProperties, KeyboardEvent } from 'react'
import { b } from '../content/languages'
import { strings } from '../content/strings'
import { useLocale } from '../i18n'
import { ballCases, gates, inputPairs, networkValue, nimStart, nimXor, optimalNimMove, remainingCases, takeStones, validQueens, validXor, weighing } from '../puzzles/logic'
import type { Gate, ScaleSide } from '../puzzles/logic'
import { AnswerAction, ChoiceGroup, useAnswer } from './AnswerControls'
import type { AnswerProps } from './AnswerControls'

const yesNo = [{ id: 'yes', label: b('Yes', 'Ja') }, { id: 'no', label: b('No', 'Nein') }]
const randomIndex = (length: number) => Math.floor(Math.random() * length)
const sides = { off: 'left', left: 'right', right: 'off' } as const
const sideLabels = { off: 'offScale', left: 'leftPan', right: 'rightPan' } as const
const directionLabel = (direction: number) => direction > 0 ? 'weighLeft' : direction < 0 ? 'weighRight' : 'weighBalance'

export function ScalePlay(props: AnswerProps) {
  const { t } = useLocale()
  const [scenario] = useState(() => ballCases[randomIndex(ballCases.length)])
  const [positions, setPositions] = useState<ScaleSide[]>(() => Array(12).fill('off'))
  const [cases, setCases] = useState(ballCases)
  const [history, setHistory] = useState<{ left: number[]; right: number[]; direction: number }[]>([])
  const [ball, setBall] = useState('')
  const [deviation, setDeviation] = useState('')
  const [message, setMessage] = useState(false)
  const { check, feedback, clearFeedback } = useAnswer(props)
  const left = positions.flatMap((side, index) => side === 'left' ? [index + 1] : [])
  const right = positions.flatMap((side, index) => side === 'right' ? [index + 1] : [])
  const last = history.at(-1)

  function measure() {
    if (!left.length || left.length !== right.length) {
      setMessage(true)
      return
    }
    const direction = weighing(left, right, scenario)
    setHistory([...history, { left, right, direction }])
    setCases(remainingCases(cases, left, right, direction))
    setMessage(false)
    clearFeedback()
  }

  return (
    <form onSubmit={(event) => {
      if (!ball || !deviation) check(event, 'required')
      else if (cases.length !== 1) check(event, 'weighUncertain')
      else check(event, Number(ball) === scenario.ball && Number(deviation) === scenario.deviation ? 'solved' : 'wrong')
    }}>
      <div className="scale-balls">
        {positions.map((side, index) => (
          <button type="button" className="tile" data-side={side} key={index}
            disabled={history.length === 3}
            onClick={() => {
              setPositions(positions.map((position, i) => i === index ? sides[position] : position))
              setMessage(false)
            }}>
            <strong>{t('ball')} {index + 1}</strong><span>{t(sideLabels[side])}</span>
          </button>
        ))}
      </div>
      <div className="balance-scale" data-tilt={last?.direction ?? 0}>
        <div><strong>{t('leftPan')}</strong><span>{left.join(' · ') || '–'}</span></div>
        <div><strong>{t('rightPan')}</strong><span>{right.join(' · ') || '–'}</span></div>
      </div>
      <button className="button button-outline" type="button" onClick={measure} disabled={history.length === 3}>{t('weigh')} ({history.length}/3)</button>
      {message && <p role="status">{t('weighEqual')}</p>}
      <ol className="scale-history" aria-label={t('weighLog')} aria-live="polite">
        {history.map((entry, index) => (
          <li key={index}>{entry.left.join(', ')} / {entry.right.join(', ')} · {t(directionLabel(entry.direction))}</li>
        ))}
      </ol>
      <p>{t('weighSolving')}</p>
      <div className="answer-selects">
        <label>{t('ball')}
          <select aria-label={t('ball')} value={ball} onChange={(event) => { setBall(event.target.value); clearFeedback() }}>
            <option value="">–</option>
            {positions.map((_, index) => <option key={index} value={index + 1}>{index + 1}</option>)}
          </select>
        </label>
        <label>{t('answer')}
          <select aria-label={t('answer')} value={deviation} onChange={(event) => { setDeviation(event.target.value); clearFeedback() }}>
            <option value="">–</option>
            <option value="1">{t('heavy')}</option>
            <option value="-1">{t('light')}</option>
          </select>
        </label>
      </div>
      <AnswerAction feedback={feedback} />
    </form>
  )
}

export function DoorsPlay(props: AnswerProps) {
  const { t } = useLocale()
  const [prize] = useState(() => randomIndex(3))
  const [first, setFirst] = useState<number>()
  const [opened, setOpened] = useState<number>()
  const [choice, setChoice] = useState('')
  const { check, feedback, clearFeedback } = useAnswer(props)
  const doors = [0, 1, 2]

  return (
    <form onSubmit={(event) => check(event, !choice ? 'required' : choice === 'switch' ? 'solved' : 'wrong')}>
      <p className="eyebrow">{t('chooseDoor')}</p>
      <div className="doors">
        {doors.map((door) => (
          <button type="button" key={door} className="tile door" data-open={opened === door}
            aria-pressed={first === door} disabled={first !== undefined}
            onClick={() => {
              const empty = doors.filter((candidate) => candidate !== door && candidate !== prize)
              setFirst(door)
              setOpened(empty[randomIndex(empty.length)])
            }}>
            <strong>{t('door')} {door + 1}</strong>
            <span>{opened === door ? t('emptyDoor') : door === first ? t('chosen') : t('closedDoor')}</span>
          </button>
        ))}
      </div>
      {first !== undefined && <>
        <ChoiceGroup name="door-strategy" choices={[
          { id: 'switch', label: strings.doorSwitch },
          { id: 'stay', label: strings.doorStay },
        ]} value={choice} onChange={(next) => { setChoice(next); clearFeedback() }} />
        <AnswerAction feedback={feedback} />
      </>}
    </form>
  )
}

export function ChessBoard({ removed = [], queens = [], onToggle }: {
  removed?: readonly number[]; queens?: readonly number[]; onToggle?: (square: number) => void
}) {
  const { t } = useLocale()
  const [focusSquare, setFocusSquare] = useState(0)
  const buttons = useRef<(HTMLButtonElement | null)[]>([])

  function moveFocus(event: KeyboardEvent<HTMLButtonElement>, square: number) {
    const row = Math.floor(square / 8)
    const col = square % 8
    const next = {
      ArrowLeft: col > 0 ? square - 1 : square,
      ArrowRight: col < 7 ? square + 1 : square,
      ArrowUp: row > 0 ? square - 8 : square,
      ArrowDown: row < 7 ? square + 8 : square,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    buttons.current[next]?.focus()
  }

  return (
    <div className="chess-board" role={onToggle ? 'group' : 'img'} aria-label={t(onToggle ? 'queensBoard' : 'dominoBoard')}>
      {Array.from({ length: 64 }, (_, square) => {
        const col = square % 8
        const row = Math.floor(square / 8)
        const dark = (row + col) % 2 !== 0
        const queen = queens.includes(square)
        const label = `${'abcdefgh'[col]}${8 - row} · ${t(queen ? 'queen' : 'emptySquare')}`
        const className = `chess-square${dark ? ' dark-square' : ''}${removed.includes(square) ? ' removed-square' : ''}`
        return onToggle
          ? <button className={className} type="button" key={square} tabIndex={square === focusSquare ? 0 : -1}
              ref={(node) => { buttons.current[square] = node }}
              onFocus={() => setFocusSquare(square)} onKeyDown={(event) => moveFocus(event, square)}
              aria-label={label} aria-pressed={queen} onClick={() => onToggle(square)}>
              {queen && <span aria-hidden="true">♛</span>}
            </button>
          : <span aria-hidden="true" className={className} key={square} />
      })}
    </div>
  )
}

export function QueensPlay(props: AnswerProps) {
  const [queens, setQueens] = useState<number[]>([])
  const { t } = useLocale()
  const { check, feedback, clearFeedback } = useAnswer(props)
  return (
    <form onSubmit={(event) => check(event, queens.length !== 8 ? 'required' : validQueens(queens) ? 'solved' : 'queenAttack')}>
      <ChessBoard queens={queens} onToggle={(square) => {
        if (queens.includes(square)) setQueens(queens.filter((entry) => entry !== square))
        else if (queens.length < 8) setQueens([...queens, square])
        clearFeedback()
      }} />
      <p role="status">{t('queenCount')}: {queens.length}/8</p>
      {queens.length === 8 && <p>{t('queenLimit')}</p>}
      <AnswerAction feedback={feedback} />
    </form>
  )
}

export function CoinsPlay(props: AnswerProps) {
  const [coins, setCoins] = useState(() => Array.from({ length: 25 }, (_, index) => index % 2 === 0))
  const [selected, setSelected] = useState<number[]>([])
  const [choice, setChoice] = useState('')
  const { t } = useLocale()
  const { check, feedback, clearFeedback } = useAnswer(props)
  return (
    <form onSubmit={(event) => check(event, !choice ? 'required' : choice === 'no' ? 'solved' : 'wrong')}>
      <p>{t('playCoins')}</p>
      <div className="coin-wheel">
        {coins.map((heads, index) => {
          const angle = index * 2 * Math.PI / coins.length - Math.PI / 2
          return (
            <button type="button" className="coin" key={index} data-heads={heads} aria-pressed={selected.includes(index)}
              aria-label={`${t('coin')} ${index + 1} · ${t(heads ? 'heads' : 'tails')}`}
              style={{ '--coin-x': `${50 + 44 * Math.cos(angle)}%`, '--coin-y': `${50 + 44 * Math.sin(angle)}%` } as CSSProperties}
              onClick={() => {
                if (selected.includes(index)) setSelected(selected.filter((entry) => entry !== index))
                else if (selected.length < 2) setSelected([...selected, index])
              }}>
              <span aria-hidden="true">{heads ? '●' : '○'}</span>
            </button>
          )
        })}
        <p role="status">{t('headsCount')} <strong>{coins.filter(Boolean).length}</strong></p>
      </div>
      <button className="button button-outline" type="button" disabled={selected.length !== 2} onClick={() => {
        setCoins(coins.map((heads, index) => selected.includes(index) ? !heads : heads))
        setSelected([])
      }}>{t('flip')}</button>
      <ChoiceGroup name="coins-answer" choices={yesNo} value={choice}
        onChange={(next) => { setChoice(next); clearFeedback() }} />
      <AnswerAction feedback={feedback} />
    </form>
  )
}

const gateLabels = {
  AND: b('AND', 'UND'), OR: b('OR', 'ODER'), NAND: b('NAND', 'NAND'), NOR: b('NOR', 'NOR'),
}

export function XorPlay(props: AnswerProps) {
  const { t, l } = useLocale()
  const [answer, setAnswer] = useState('')
  const [first, setFirst] = useState<Gate | ''>('')
  const [second, setSecond] = useState<Gate | ''>('')
  const [output, setOutput] = useState<Gate | ''>('')
  const { check, feedback, clearFeedback } = useAnswer(props)

  return (
    <form onSubmit={(event) => {
      if (!answer || !first || !second || !output) check(event, 'required')
      else check(event, answer === 'no' && validXor(first, second, output) ? 'solved' : 'xorWrong')
    }}>
      <ChoiceGroup name="xor-single" label={t('xorSingle')} choices={yesNo} value={answer}
        onChange={(next) => { setAnswer(next); clearFeedback() }} />
      <p>{t('gateRules')}</p>
      <div className="network-config">
        {[
          { label: t('hiddenGate') + ' 1', gate: first, setGate: setFirst },
          { label: t('hiddenGate') + ' 2', gate: second, setGate: setSecond },
          { label: t('outputGate'), gate: output, setGate: setOutput },
        ].map(({ label, gate, setGate }) => (
          <label key={label}>{label}
            <select value={gate} onChange={(event) => { setGate(event.target.value as Gate | ''); clearFeedback() }}>
              <option value="">{t('logicGate')}</option>
              {gates.map((item) => <option key={item} value={item}>{l(gateLabels[item])}</option>)}
            </select>
          </label>
        ))}
      </div>
      <table className="project-table network-table">
        <caption>{t('xorTable')}</caption>
        <thead><tr><th scope="col">A</th><th scope="col">B</th><th scope="col">XOR</th><th scope="col">{t('output')}</th></tr></thead>
        <tbody>
          {inputPairs.map(([a, b]) => (
            <tr key={`${a}${b}`}><td>{a}</td><td>{b}</td><td>{a ^ b}</td>
              <td>{first && second && output ? networkValue(first, second, output, a, b) : '–'}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <AnswerAction feedback={feedback} />
    </form>
  )
}

export function NimPlay(props: AnswerProps) {
  const { t } = useLocale()
  const [piles, setPiles] = useState(nimStart)
  const [pile, setPile] = useState(0)
  const [count, setCount] = useState(1)
  const [opening, setOpening] = useState<boolean>()
  const [ended, setEnded] = useState<'winner' | 'loser'>()
  const [last, setLast] = useState<{ index: number; remove: number }>()
  const { check, feedback, clearFeedback } = useAnswer(props)
  const available = piles[pile]

  function move() {
    if (ended || available < count) return
    const after = takeStones(piles, pile, count)
    if (opening === undefined) setOpening(nimXor(after) === 0)
    const reply = optimalNimMove(after)
    if (!reply) {
      setPiles(after)
      setEnded('winner')
      return
    }
    setLast(reply)
    const next = takeStones(after, reply.index, reply.remove)
    setPiles(next)
    if (next.every((stones) => stones === 0)) {
      setEnded('loser')
      props.onWrong()
    }
    const nextPile = next.findIndex(Boolean)
    if (nextPile >= 0) setPile(nextPile)
    setCount(1)
    clearFeedback()
  }

  return (
    <form onSubmit={(event) => check(event, ended !== 'winner' ? 'required' : opening ? 'solved' : 'nimWrong')}>
      <div className="nim-piles">
        {piles.map((stones, index) => (
          <button type="button" className="tile" key={index} aria-pressed={pile === index}
            disabled={!!ended || stones === 0} onClick={() => { setPile(index); setCount(1) }}>
            <strong>{t('nimPile')} {index + 1}</strong>
            <span>{t('nimStones')}: {stones}</span>
            <span aria-hidden="true">{'●'.repeat(stones)}</span>
          </button>
        ))}
      </div>
      <div className="answer-selects">
        <label>{t('nimRemove')}
          <select value={available ? count : ''} disabled={!!ended} onChange={(event) => setCount(Number(event.target.value))}>
            {!available && <option value="">–</option>}
            {Array.from({ length: available }, (_, index) => <option key={index} value={index + 1}>{index + 1}</option>)}
          </select>
        </label>
        <button type="button" className="button button-outline" disabled={!!ended} onClick={move}>{t('nimMove')}</button>
      </div>
      <p role="status">{ended ? t(ended === 'winner' ? 'nimWin' : 'nimLoss')
        : last && `${t('nimComputer')} ${last.remove} · ${t('nimPile')} ${last.index + 1}`}</p>
      {ended === 'winner' && <AnswerAction feedback={feedback} />}
    </form>
  )
}
