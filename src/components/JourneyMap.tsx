import { useEffect, useRef } from 'react'
import type { CSSProperties } from 'react'
import { chapters } from '../content/chapters'
import { useLocale } from '../i18n'
import { chapterStatus, firstIncomplete, journeyStats } from '../progress'
import type { ChapterStatus, Progress } from '../progress'
import { paintMap } from './mapDrawing'

const labels = {
  complete: 'complete',
  available: 'available',
  locked: 'locked',
  skipped: 'skipped',
} as const satisfies Record<ChapterStatus, string>

export function JourneyMap({ progress }: { progress: Progress }) {
  const { t, l } = useLocale()
  const canvas = useRef<HTMLCanvasElement>(null)
  const markers = useRef<HTMLOListElement>(null)
  const { unlocked } = journeyStats(progress)
  const rows = Math.ceil(chapters.length / 5)
  const columns = Math.ceil(chapters.length / rows)
  const next = firstIncomplete(progress)
  const reached = next ? chapters.indexOf(next) : chapters.length - 1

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
          <p className="eyebrow section-kicker"><span className="accent-stroke" /> {t('route')}</p>
          <h2 id="journey-title" tabIndex={-1}>{t('mapTitle')}</h2>
          <p>{t('mapIntro')}</p>
        </div>
        <div className="progress-summary">
          <div className="progress-label"><span>{t('progress')}</span><strong>{unlocked} / {chapters.length}</strong></div>
          <progress aria-label={t('opened')} value={unlocked} max={chapters.length} />
        </div>
      </div>
      <div className="map-frame">
        <div className="map-topline">
          <span>{chapters.length} {t('stations')}</span>
          <a href="#summary">{t('summary')}</a>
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
              const status = chapterStatus(chapter.id, progress)
              return (
                <li className={`map-node node-${status}`} key={chapter.id} style={{ '--x': `${x}%`, '--y': `${y}%` } as CSSProperties}>
                  <a href={`#chapter/${chapter.id}`} aria-current={status === 'available' ? 'step' : undefined}>
                    <span className="map-marker" aria-hidden="true">{status === 'complete' ? '✓' : status === 'skipped' ? '–' : chapter.symbol}</span>
                    <span className="node-caption">
                      <span className="node-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                      <span className="node-name">{l(chapter.mapTitle ?? chapter.title)}</span>
                      <span className="sr-only">, {t(labels[status])}</span>
                    </span>
                  </a>
                </li>
              )
            })}
          </ol>
        </div>
        <div className="map-bottomline">
          <ul className="map-legend" aria-label={t('map')}>
            <li><span className="legend-dot legend-available" />{t('available')}</li>
            <li><span className="legend-dot legend-complete" />{t('complete')}</li>
            <li><span className="legend-dot legend-skipped" />{t('skipped')}</li>
            <li><span className="legend-dot" />{t('locked')}</li>
          </ul>
          <a href="#notebook">{t('fragments')}</a>
        </div>
      </div>
    </section>
  )
}
