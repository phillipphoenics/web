import { useRef, useState } from 'react'
import { chapters } from '../content/chapters'
import type { Chapter, Fragment } from '../content/chapters'
import { chapterStatus, playableChapters } from '../progress'
import type { ChapterProgress, Completion, Progress } from '../progress'
import { PuzzlePlay } from './PuzzlePlay'

export function FragmentCard({ fragment }: { fragment: Fragment }) {
  return (
    <div className="fragment-ticket">
      <span className="fragment-dots" role="img" aria-label={`${fragment.dots} dots`}>{'•'.repeat(fragment.dots)}</span>
      <span className="fragment-word" role="img" aria-label={`${fragment.word}, letter ${fragment.letter} marked`}>
        {[...fragment.word].map((letter, index) => (
          <span aria-hidden="true" className={index + 1 === fragment.letter ? 'marked-letter' : undefined} key={index}>{letter}</span>
        ))}
      </span>
    </div>
  )
}

interface ChapterProps {
  chapter: Chapter
  progress: Progress
  update: (id: string, changes: ChapterProgress) => void
}

export function ChapterView({ chapter, progress, update }: ChapterProps) {
  const [replay, setReplay] = useState(false)
  const [result, setResult] = useState<Completion>()
  const outcome = useRef<HTMLHeadingElement>(null)
  const playHeading = useRef<HTMLHeadingElement>(null)
  const index = chapters.indexOf(chapter)
  const playableIndex = playableChapters.indexOf(chapter)
  const next = playableChapters[playableIndex + 1]
  const previous = playableChapters[playableIndex - 1]
  const status = chapterStatus(chapter, progress)
  const { completed, hints } = progress[chapter.id]
  const displayedResult = result ?? (replay ? undefined : completed)
  const puzzle = chapter.puzzle

  function finish(method: Completion) {
    update(chapter.id, { hints, completed: method })
    setResult(method)
    requestAnimationFrame(() => outcome.current?.focus())
  }

  return (
    <section className="inner-view wrap" aria-labelledby="view-title">
      <a className="breadcrumb" href="#journey">Journey map</a>
      <div className="inner-heading">
        <p className="eyebrow section-kicker"><span className="accent-stroke" />Station {String(index + 1).padStart(2, '0')} / {chapters.length}</p>
        <h1 id="view-title" tabIndex={-1}>{chapter.title}</h1>
        <p>{chapter.introduction}</p>
      </div>
      {!puzzle ? (
        <div className="workbench notice">
          <h2>Planned station</h2>
          <p>This station is part of the full journey. The first {playableChapters.length} stations are playable in this release.</p>
          <a className="button button-outline" href="#journey">Back to the map</a>
        </div>
      ) : status === 'locked' ? (
        <div className="workbench notice">
          <h2>Trail locked</h2>
          {previous && <p>Finish {previous.title} to open this station.</p>}
          <a className="button button-outline" href="#journey">Back to the map</a>
        </div>
      ) : displayedResult ? (
        <div className={`workbench completed-station${result ? ' just-unlocked' : ''}`}>
          <p className="eyebrow section-kicker"><span className="accent-stroke" />
            {displayedResult === 'solved' ? 'Puzzle solved' : 'Solution revealed'}
          </p>
          <h2 tabIndex={-1} ref={outcome}>{next ? 'Station complete' : 'You’ve reached the end of the prototype'}</h2>
          <div className="outcome-grid">
            <div>
              <h3>Field note</h3>
              <p>{chapter.note}</p>
            </div>
            {chapter.fragment && <div><h3>Fragment collected</h3><FragmentCard fragment={chapter.fragment} /></div>}
          </div>
          <details className="solution-details" open={displayedResult === 'revealed'}>
            <summary>Solution and reasoning</summary>
            {puzzle.kind !== 'allocation' && <p className="solution-line">{puzzle.solution.join(' · ')}</p>}
            <p>{puzzle.explanation}</p>
          </details>
          <div className="puzzle-actions">
            {next ? <a className="button button-primary" href={`#chapter/${next.id}`}>Continue to {next.mapTitle ?? next.title}</a>
              : <a className="button button-primary" href="#journey">Return to the map</a>}
            <button type="button" className="text-button" onClick={() => {
              setReplay(true)
              setResult(undefined)
              requestAnimationFrame(() => playHeading.current?.focus())
            }}>Play again</button>
          </div>
        </div>
      ) : (
        <div className="station-layout">
          <div className="workbench">
            <h2 ref={playHeading} tabIndex={-1}>{puzzle.title}</h2>
            <p className="puzzle-intro">{puzzle.instructions}</p>
            <PuzzlePlay puzzle={puzzle} onSolved={() => finish('solved')} />
          </div>
          <aside className="hint-panel" aria-labelledby="hint-title">
            <p className="eyebrow"><span className="accent-stroke" /> Field guide</p>
            <h2 id="hint-title">Hints</h2>
            <ol className="hint-list" aria-live="polite">
              {puzzle.hints.slice(0, hints).map((hint) => <li key={hint}>{hint}</li>)}
            </ol>
            <button className="button button-outline" type="button" disabled={hints === puzzle.hints.length}
              onClick={() => update(chapter.id, { hints: hints + 1 })}>
              {hints === puzzle.hints.length ? 'All hints shown' : `Reveal hint ${hints + 1} of ${puzzle.hints.length}`}
            </button>
            <button className="text-button reveal-solution" type="button" onClick={() => finish('revealed')}>
              Reveal solution and continue
            </button>
          </aside>
        </div>
      )}
    </section>
  )
}
