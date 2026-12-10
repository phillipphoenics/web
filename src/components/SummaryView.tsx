import { achievements } from '../content/achievements'
import { chapters } from '../content/chapters'
import { difficulties, difficultyLabels } from '../content/languages'
import { profile } from '../content/profile'
import { useLocale } from '../i18n'
import { chapterStatus, journeyStats } from '../progress'
import type { Progress } from '../progress'

function duration(ms: number, locale: string) {
  const seconds = Math.floor(ms / 1000)
  const shortUnit = (unit: 'minute' | 'second', amount: number) =>
    new Intl.NumberFormat(locale, { style: 'unit', unit }).format(amount)
  const remaining = shortUnit('second', seconds % 60)
  return seconds < 60 ? remaining : `${shortUnit('minute', Math.floor(seconds / 60))} ${remaining}`
}

export function SummaryView({ progress, onReset }: { progress: Progress; onReset: () => void }) {
  const { language, t, l } = useLocale()
  const stats = journeyStats(progress)
  const finished = stats.unlocked === chapters.length
  const badges = achievements(progress).filter((achievement) => achievement.earned)
  const metrics = [
    [t('opened'), `${stats.unlocked} / ${chapters.length}`], [t('solvedCount'), stats.solved],
    [t('skippedCount'), stats.skipped], [t('time'), duration(stats.ms, language)],
    [t('hints'), stats.hints], [t('wrongCount'), stats.errors],
    [t('playedDifficulties'), stats.levels.map((difficulty) => l(difficultyLabels[difficulty])).join(' · ') || '–'],
  ]

  return (
    <section className="inner-view wrap summary-view" aria-labelledby="view-title">
      <a className="breadcrumb" href="#journey">{t('map')}</a>
      <div className="inner-heading">
        <p className="eyebrow section-kicker"><span className="accent-stroke" /> {t('summary')}</p>
        <h1 id="view-title" tabIndex={-1}>{t(finished ? 'completionTitle' : 'incompleteTitle')}</h1>
        <p>{t(finished ? 'completionIntro' : 'incompleteIntro')}</p>
      </div>
      <dl className="journey-metrics">
        {metrics.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>
      <section className="summary-section">
        <h2>{t('achievements')}</h2>
        {badges.length ? <ul className="achievement-list">
          {badges.map(({ id, title, detail }) => <li key={id}><strong>✓ {l(title)}</strong><p>{l(detail)}</p></li>)}
        </ul> : <p>{t('noAchievements')}</p>}
      </section>
      {finished && <section className="summary-section">
        <h2>{t('interests')}</h2>
        <ul>{profile.interests.map((interest) => <li key={interest.en}>{l(interest)}</li>)}</ul>
        <p>{t('completionClosing')}</p>
      </section>}
      <section className="summary-section">
        <h2>{t('chapterResults')}</h2>
        <table className="project-table journey-results">
          <thead><tr><th scope="col">{t('station')}</th>
            {difficulties.map((level) => <th scope="col" key={level}>{l(difficultyLabels[level])}</th>)}
          </tr></thead>
          <tbody>{chapters.map((chapter) => (
            <tr key={chapter.id}>
              <th scope="row">{chapterStatus(chapter.id, progress) === 'locked' ? l(chapter.title)
                : <a href={`#chapter/${chapter.id}`}>{l(chapter.title)}</a>}</th>
              {difficulties.map((level) => {
                const attempt = progress.attempts[chapter.puzzles[level].id]
                return <td key={level}>{t(attempt?.solved ? 'solved' : attempt?.skipped ? 'skipped' : 'unplayed')}</td>
              })}
            </tr>
          ))}</tbody>
        </table>
      </section>
      <div className="puzzle-actions">
        <a className="button button-primary" href="#journey">{t('map')}</a>
        {finished && <a className="button button-outline" href="#cv">{t('cv')}</a>}
        <button type="button" className="text-button" onClick={onReset}>{t('reset')}</button>
      </div>
    </section>
  )
}
