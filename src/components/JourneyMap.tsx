import { useEffect, useRef } from 'react'
import type { CSSProperties } from 'react'
import { chapters } from '../content/chapters'
import { chapterStatus, playableChapters } from '../progress'
import type { ChapterStatus, Progress } from '../progress'
import { paintMap } from './mapDrawing'

const labels: Record<ChapterStatus, string> = {
  complete: 'Completed',
  available: 'Available',
  locked: 'Locked',
  planned: 'Planned',
}

export function JourneyMap({ progress }: { progress: Progress }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const markers = useRef<HTMLOListElement>(null)
  const completed = playableChapters.filter(({ id }) => progress[id]?.completed).length
  const rows = Math.ceil(chapters.length / 5)
  const columns = Math.ceil(chapters.length / rows)
  const firstAvailable = playableChapters.find(({ id }) => !progress[id]?.completed)
  const reached = firstAvailable
    ? chapters.indexOf(firstAvailable)
    : chapters.indexOf(playableChapters[playableChapters.length - 1])

  useEffect(() => {
    const layer = canvas.current
    const list = markers.current
    if (!layer || !list) return
    const nodes = [...list.querySelectorAll<HTMLElement>('.map-marker')]
    const render = () => paintMap(layer, nodes, reached)
    render()
    const observer = new ResizeObserver(render)
    observer.observe(list)
    return () => observer.disconnect()
  }, [reached])

  return (
    <section className="journey wrap" aria-labelledby="journey-title">
      <div className="map-heading">
        <div>
          <p className="eyebrow section-kicker"><span className="accent-stroke" /> The route</p>
          <h2 id="journey-title" tabIndex={-1}>The journey map</h2>
          <p>Follow the trail to discover the chapters of my life.</p>
        </div>
        <div className="progress-summary">
          <div className="progress-label"><span>Trail progress</span><strong>{completed} / {playableChapters.length}</strong></div>
          <progress aria-label="Playable chapters completed" value={completed} max={playableChapters.length} />
        </div>
      </div>
      <div className="map-frame">
        <div className="map-topline">
          <span>{chapters.length} stations</span>
          <span>{playableChapters.length} playable</span>
        </div>
        <div className="map-plot">
          <canvas aria-hidden="true" ref={canvas} />
          <ol ref={markers} className="map-nodes" style={{ '--rows': rows } as CSSProperties}>
            {chapters.map((chapter, index) => {
              const row = Math.floor(index / columns)
              const column = row % 2 === 0 ? index % columns : columns - 1 - index % columns
              const offset = index % 2 === 0 ? 2 : -7
              const x = 9 + column * 82 / Math.max(columns - 1, 1)
              const y = ((row + 0.55) * 100 / rows) + offset
              const status = chapterStatus(chapter, progress)
              const name = chapter.mapTitle ?? chapter.title
              return (
                <li className={`map-node node-${status}`} key={chapter.id}
                  style={{ '--x': `${x}%`, '--y': `${y}%` } as CSSProperties}>
                  <a href={`#chapter/${chapter.id}`} aria-current={status === 'available' ? 'step' : undefined}>
                    <span className="map-marker" aria-hidden="true">{status === 'complete' ? '✓' : chapter.symbol}</span>
                    <span className="node-caption">
                      <span className="node-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                      <span className="node-name">{name}</span>
                      <span className="sr-only">, {labels[status]}</span>
                    </span>
                  </a>
                </li>
              )
            })}
          </ol>
        </div>
        <div className="map-bottomline">
          <ul className="map-legend" aria-label="Map legend">
            <li><span className="legend-dot legend-available" />Available</li>
            <li><span className="legend-dot legend-complete" />Completed</li>
            <li><span className="legend-dot" />Locked or planned</li>
          </ul>
          <a href="#notebook">Collected fragments</a>
        </div>
      </div>
    </section>
  )
}
