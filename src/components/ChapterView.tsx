import { useRef, useState } from 'react'
import { chapters } from '../content/chapters'
import type { Chapter, Fragment } from '../content/chapters'
import type { Difficulty } from '../content/languages'
import { difficultyLabels } from '../content/languages'
import { fieldNotes } from '../content/profile'
import { useLocale } from '../i18n'
import { chapterResult, chapterStatus, emptyAttempt, firstIncomplete } from '../progress'
import type { AttemptUpdate, Progress } from '../progress'
import { usePuzzleTime } from '../useProgress'
import { PuzzlePlay } from './PuzzlePlay'
import { PoolingVisual, RacesVisual } from './SolutionVisuals'

export function FragmentCard({ fragment }: { fragment: Fragment }) {
  const { t } = useLocale()
  return (
    <div className="fragment-ticket">
      <span className="fragment-dots" role="img" aria-label={`${fragment.dots} ${t('dots')}`}>{'•'.repeat(fragment.dots)}</span>
      <span className="fragment-word" role="img" aria-label={`${fragment.word} · ${fragment.letter} (${t('marked')})`}>
        {[...fragment.word].map((letter, index) => (
          <span aria-hidden="true" className={index + 1 === fragment.letter ? 'marked-letter' : undefined} key={index}>{letter}</span>
        ))}
      </span>
    </div>
  )
}

interface ChapterProps {
  chapter: Chapter
  difficulty: Difficulty
  progress: Progress
  update: AttemptUpdate
}

export function ChapterView({ chapter, difficulty, progress, update }: ChapterProps) {
  const { t, l } = useLocale()
  const [playing, setPlaying] = useState(false)
  const [recent, setRecent] = useState<'solved' | 'skipped'>()
  const [round, setRound] = useState(0)
  const outcome = useRef<HTMLHeadingElement>(null)
  const playHeading = useRef<HTMLHeadingElement>(null)
  const index = chapters.indexOf(chapter)
  const adjacent = chapters[index + 1]
  const remaining = firstIncomplete(progress)
  const next = adjacent && chapterStatus(adjacent.id, progress) !== 'locked' ? adjacent : remaining
  const puzzle = chapter.puzzles[difficulty]
  const attempt = progress.attempts[puzzle.id] ?? emptyAttempt
  const result = chapterResult(progress, chapter.id)
  const status = chapterStatus(chapter.id, progress)
  const showOutcome = !playing && !!result
  const visibleResult = recent ?? (attempt.solved ? 'solved' : attempt.skipped ? 'skipped' : result === 'legacy' ? 'legacy' : 'alreadyOpened')
  const note = fieldNotes[chapter.id]
  const portrait = result === 'solved' || progress.legacy[chapter.id] === 'solved' ? chapter.portrait : undefined
  const journeyComplete = !remaining

  usePuzzleTime(status === 'locked' || showOutcome ? null : puzzle.id, update)

  function finish(method: 'solved' | 'skipped') {
    update(puzzle.id, (current) => ({
      ...current, started: true,
      skipped: current.skipped || method === 'skipped',
      solved: current.solved || method === 'solved',
      solvedWithoutHints: current.solvedWithoutHints || (method === 'solved' && current.hints === 0),
    }))
    setRecent(method)
    setPlaying(false)
    requestAnimationFrame(() => {
      outcome.current?.scrollIntoView({ block: 'start' })
      outcome.current?.focus({ preventScroll: true })
    })
  }

  return (
    <section className="inner-view wrap" aria-labelledby="view-title">
      <a className="breadcrumb" href="#journey">{t('map')}</a>
      <div className="inner-heading">
        <p className="eyebrow section-kicker"><span className="accent-stroke" />{t('station')} {String(index + 1).padStart(2, '0')} / {chapters.length}</p>
        <h1 id="view-title" tabIndex={-1}>{l(chapter.title)}</h1>
        <p>{l(chapter.introduction)}</p>
      </div>
      {status === 'locked' ? (
        <div className="workbench notice">
          <h2>{t('locked')}</h2>
          <p>{t('lockedText')}</p>
          <a className="button button-outline" href="#journey">{t('map')}</a>
        </div>
      ) : showOutcome ? (
        <div className={`workbench completed-station${recent === 'solved' ? ' just-unlocked' : ''}`}>
          <p id="outcome-status" className="eyebrow outcome-status" data-solved={visibleResult === 'solved'}>
            {visibleResult === 'solved' && <span aria-hidden="true">✓</span>}
            {t(recent === 'solved' ? 'correct' : visibleResult)}
          </p>
          <h2 ref={outcome} tabIndex={-1} aria-describedby="outcome-status">{t('complete')}</h2>
          {(attempt.solved || attempt.skipped) && (
            <details className="solution-details" open>
              <summary>{t('solution')}</summary>
              <p>{l(puzzle.explanation)}</p>
              {puzzle.visual === 'pooling' && <PoolingVisual />}
              {puzzle.visual === 'races' && <RacesVisual />}
            </details>
          )}
          {note && (
            <article className="field-note">
              <h3>{t('note')}</h3>
              {portrait && (
                <figure className="chapter-portrait">
                  <img src={`${import.meta.env.BASE_URL}img/portraits/${portrait.file}`}
                    alt={l(portrait.alt)} width={600} height={800}
                    style={{ transformOrigin: portrait.focus, scale: portrait.zoom }} />
                </figure>
              )}
              <p>{l(chapter.connection)}</p>
              {note.paragraphs.map((paragraph) => <p key={paragraph.en}>{l(paragraph)}</p>)}
              {note.pending && <p className="content-placeholder">{l(note.pending)}</p>}
              {note.funFact && <div className="field-note-fact"><p className="eyebrow">{t('funFact')}</p><p>{l(note.funFact)}</p></div>}
            </article>
          )}
          {chapter.fragment && <div className="outcome-fragment"><h3>{t('fragment')}</h3><FragmentCard fragment={chapter.fragment} /></div>}
          <div className="puzzle-actions">
            {journeyComplete ? <a className="button button-primary" href="#summary">{t('summary')}</a>
              : next && <a className="button button-primary" href={`#chapter/${next.id}`}>{t('continue')} {l(next.mapTitle ?? next.title)}</a>}
            <button type="button" className="text-button" onClick={() => {
              setPlaying(true)
              setRecent(undefined)
              requestAnimationFrame(() => playHeading.current?.focus())
            }}>{t(attempt.solved || attempt.skipped ? 'replay' : 'play')} · {l(difficultyLabels[difficulty])}</button>
          </div>
        </div>
      ) : (
        <div className="station-layout">
          <div className="workbench">
            <p className="eyebrow section-kicker">{l(difficultyLabels[difficulty])} · {puzzle.minutes} {t('minutes')}</p>
            <h2 ref={playHeading} tabIndex={-1}>{l(puzzle.title)}</h2>
            <p className="puzzle-intro">{l(puzzle.prompt)}</p>
            <PuzzlePlay key={round} puzzle={puzzle} onSolved={() => finish('solved')} onWrong={() => {
              update(puzzle.id, (current) => ({ ...current, started: true, errors: current.errors + 1 }))
            }} />
            {puzzle.kind !== 'number' && puzzle.kind !== 'choice' && (
              <button type="button" className="text-button" onClick={() => setRound((value) => value + 1)}>{t('clear')}</button>
            )}
          </div>
          <aside className="hint-panel" aria-labelledby="hint-title">
            <p className="eyebrow"><span className="accent-stroke" /> {t('guide')}</p>
            <h2 id="hint-title">{t('hints')}</h2>
            <ol className="hint-list" aria-live="polite">
              {puzzle.hints.slice(0, attempt.hints).map((hint) => <li key={hint.en}>{l(hint)}</li>)}
            </ol>
            <button className="button button-outline" type="button" disabled={attempt.hints >= puzzle.hints.length}
              onClick={() => update(puzzle.id, (current) => ({
                ...current, started: true, hints: Math.min(puzzle.hints.length, current.hints + 1),
              }))}>
              {attempt.hints >= puzzle.hints.length ? t('allHints') : `${t('revealHint')} (${attempt.hints + 1}/${puzzle.hints.length})`}
            </button>
            <button className="text-button reveal-solution" type="button" onClick={() => finish('skipped')}>{t('skipPuzzle')}</button>
            {playing && result && <button className="text-button reveal-solution" type="button" onClick={() => setPlaying(false)}>{t('readChapter')}</button>}
          </aside>
        </div>
      )}
    </section>
  )
}
