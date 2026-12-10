import { useState } from 'react'
import { useLocale } from '../i18n'
import { poolResult } from '../puzzles/logic'

export function PoolingVisual() {
  const { t } = useLocale()
  const [sample, setSample] = useState('713')
  const number = Number(sample)
  const valid = Number.isInteger(number) && number >= 1 && number <= 1000
  return (
    <div className="solution-visual">
      <label className="answer-label">{t('sample')} (1–1000)
        <input type="number" min="1" max="1000" inputMode="numeric" value={sample}
          onChange={(event) => setSample(event.target.value)} />
      </label>
      {valid && (
        <>
          <p>{t('binary')}: <code>{number.toString(2).padStart(10, '0')}</code></p>
          <div className="pool-results" aria-live="polite">
            {poolResult(number).reverse().map((positive, index) => (
              <div key={index} data-positive={positive}><strong>{t('test')} {index + 1}</strong><span>{t(positive ? 'positive' : 'negative')}</span></div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

const groups = ['A', 'B', 'C', 'D', 'E'].map((group) => Array.from({ length: 5 }, (_, i) => group + (i + 1)))
const races = [...groups, groups.map(([winner]) => winner), ['B1', 'A2', 'C1', 'B2', 'A3']]

export function RacesVisual() {
  const { t } = useLocale()
  const [visibleRaces, show] = useState(1)

  return (
    <div className="solution-visual">
      <h3>{t('races')}</h3>
      <p>{t('raceStages')}</p>
      <ol className="race-results" aria-label={t('ranking')} aria-live="polite">
        {races.slice(0, visibleRaces).map((ranking, index) => (
          <li key={index}>
            <strong>{index < 5 ? `${t('groupRace')} ${index + 1}` : t(index === 5 ? 'winnersRace' : 'finalRace')}</strong>
            <span>{ranking.join(' → ')}</span>
          </li>
        ))}
      </ol>
      <button className="button button-outline" type="button" disabled={visibleRaces === races.length}
        onClick={() => show(visibleRaces + 1)}>{t('showRace')} ({visibleRaces}/{races.length})</button>
    </div>
  )
}
