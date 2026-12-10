import { useEffect, useState } from 'react'
import { ChapterView } from './components/ChapterView'
import { JourneyMap } from './components/JourneyMap'
import { CVView, NotebookView } from './components/ProfileViews'
import { SummaryView } from './components/SummaryView'
import { chapters } from './content/chapters'
import { difficulties, difficultyLabels, difficultyTimes } from './content/languages'
import type { Difficulty, Language } from './content/languages'
import { profile } from './content/profile'
import { downloadCV } from './cvDownload'
import { LanguageContext, useLocale } from './i18n'
import { firstIncomplete, journeyStats } from './progress'
import type { Progress } from './progress'
import { useProgress } from './useProgress'

const siteTitle = 'The Journey of My Life'
const currentRoute = () => location.hash.slice(1) || 'home'

function Header({ route, progress, onLanguage, onDifficulty }: {
  route: string; progress: Progress; onLanguage: (language: Language) => void; onDifficulty: (difficulty: Difficulty) => void
}) {
  const { t, l, language } = useLocale()
  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content" onClick={(event) => {
        event.preventDefault()
        document.getElementById('main-content')?.focus()
      }}>{t('skipContent')}</a>
      <div className="wrap header-inner">
        <a className="brand" href="#home"><span className="brand-mark" aria-hidden="true">✦</span>{profile.name}</a>
        <div className="header-controls">
          <nav className="site-nav" aria-label={t('navigation')}>
            <a href="#journey" aria-current={route === 'journey' || route.startsWith('chapter/') ? 'location' : undefined}>{t('map')}</a>
            <a href="#notebook" aria-current={route === 'notebook' ? 'page' : undefined}>{t('notebook')}</a>
            <a href="#summary" aria-current={route === 'summary' ? 'page' : undefined}>{t('summary')}</a>
            <a href="#about" aria-current={route === 'about' ? 'page' : undefined}>{t('about')}</a>
            <a href="#contact" aria-current={route === 'contact' ? 'page' : undefined}>{t('contact')}</a>
            <a className="nav-cv" href="#cv" aria-current={route === 'cv' ? 'page' : undefined}>{t('cv')}</a>
            <button type="button" className="nav-download" onClick={() => downloadCV(language)}>{t('download')}</button>
          </nav>
          <div className="header-settings">
            <div>
              <label htmlFor="site-language">{t('language')}</label>
              <select id="site-language" value={language} onChange={(event) => onLanguage(event.target.value as Language)}>
                <option value="en" lang="en">English (EN)</option>
                <option value="de" lang="de">Deutsch (DE)</option>
              </select>
            </div>
            <div>
              <label htmlFor="site-difficulty">{t('difficulty')}</label>
              <select id="site-difficulty" value={progress.difficulty ?? ''} onChange={(event) => onDifficulty(event.target.value as Difficulty)}>
                <option value="" disabled>–</option>
                {difficulties.map((level) => <option key={level} value={level}>{l(difficultyLabels[level])}</option>)}
              </select>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

function Hero({ progress }: { progress: Progress }) {
  const [discovery, setDiscovery] = useState(false)
  const { t, l } = useLocale()
  const next = firstIncomplete(progress)
  const stats = journeyStats(progress)
  const started = stats.unlocked > 0 || stats.levels.length > 0
  const destination = !progress.difficulty ? '#setup' : next ? `#chapter/${next.id}` : '#summary'
  return (
    <section className="hero" aria-labelledby="home-title">
      <div className="hero-image" />
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <p className="eyebrow section-kicker"><span className="accent-stroke" /> {t('portfolio')}</p>
          <h1 id="home-title" tabIndex={-1} lang="en">The Journey <em>of My Life</em></h1>
          <p className="hero-intro">{l(profile.introduction)}</p>
          <div className="hero-actions">
            <a className="button button-primary" href={destination}>
              {t(!next ? 'summary' : started ? 'resume' : 'start')}
            </a>
            <a className="button button-outline" href="#cv">{t('cv')}</a>
          </div>
        </div>
        <div className="hero-compass">
          {discovery && <p className="compass-note" id="compass-note" role="status">{t('compassNote')}</p>}
          <button type="button" className="compass-button" aria-label={t('compass')} aria-expanded={discovery}
            aria-controls={discovery ? 'compass-note' : undefined} onClick={() => setDiscovery(!discovery)}>
            <span className="compass-north" aria-hidden="true">N</span>
            <span className="compass-needle" aria-hidden="true">✧</span>
          </button>
        </div>
      </div>
    </section>
  )
}

function DifficultySetup({ onChoose }: { onChoose: (difficulty: Difficulty) => void }) {
  const { t, l } = useLocale()
  return (
    <section className="inner-view wrap" aria-labelledby="view-title">
      <a className="breadcrumb" href="#journey">{t('map')}</a>
      <div className="inner-heading">
        <h1 id="view-title" tabIndex={-1}>{t('setupTitle')}</h1>
        <p>{t('setupInfo')}</p>
      </div>
      <div className="difficulty-choices">
        {difficulties.map((level) => (
          <button className="button button-outline difficulty-choice" type="button" key={level} onClick={() => onChoose(level)}>
            <strong>{l(difficultyLabels[level])}</strong>
            <span>{t('timeTarget')}: {difficultyTimes[level]} {t('minutes')}</span>
          </button>
        ))}
      </div>
    </section>
  )
}

function JourneyApp({ progress, change, update, reset, route }: ReturnType<typeof useProgress> & { route: string }) {
  const { t, l, language } = useLocale()
  const chapter = chapters.find(({ id }) => route === `chapter/${id}`)
  const view = route === 'cv' || route === 'about' || route === 'contact' || route === 'notebook' || route === 'summary' || route === 'setup'
  const isLanding = !chapter && !view
  const chooseDifficulty = (difficulty: Difficulty) => change((current) => ({ ...current, difficulty }))

  useEffect(() => {
    document.documentElement.lang = language
    const pageTitle = chapter ? l(chapter.title)
      : isLanding ? '' : t(route === 'setup' ? 'setupTitle' : route === 'cv' ? 'cvHeading'
        : route === 'contact' || route === 'about' || route === 'notebook' ? route : 'summary')
    document.title = [pageTitle, siteTitle, profile.name].filter(Boolean).join(' · ')
  }, [route, language, chapter, isLanding, l, t])

  useEffect(() => {
    const headingId = route === 'journey' ? 'journey-title' : isLanding ? 'home-title' : 'view-title'
    const heading = document.getElementById(headingId)
    if (location.hash) heading?.focus({ preventScroll: true })
    if (route === 'journey') heading?.scrollIntoView({ block: 'start' })
    else window.scrollTo(0, 0)
  }, [route, isLanding])

  const difficulty = progress.difficulty
  function begin(level: Difficulty) {
    chooseDifficulty(level)
    if (chapter) requestAnimationFrame(() => document.getElementById('view-title')?.focus())
    else {
      const next = firstIncomplete(progress)
      location.hash = next ? `chapter/${next.id}` : 'summary'
    }
  }

  return (
    <>
      <Header route={route} progress={progress} onDifficulty={chooseDifficulty}
        onLanguage={(value) => change((current) => ({ ...current, language: value }))} />
      <main id="main-content" tabIndex={-1}>
        {chapter ? (difficulty
          ? <ChapterView key={chapter.puzzles[difficulty].id} chapter={chapter} progress={progress} difficulty={difficulty} update={update} />
          : <DifficultySetup onChoose={begin} />)
          : route === 'setup' ? <DifficultySetup onChoose={begin} />
          : route === 'cv' || route === 'about' || route === 'contact' ? <CVView mode={route} />
          : route === 'notebook' ? <NotebookView progress={progress} />
          : route === 'summary' ? <SummaryView progress={progress} onReset={() => {
            if (window.confirm(t('resetConfirm'))) {
              reset()
              location.hash = 'journey'
            }
          }} />
          : <><Hero progress={progress} /><JourneyMap progress={progress} /></>}
      </main>
      <footer className="site-footer">
        <div className="wrap footer-inner">
          <a className="brand" href="#home"><span className="brand-mark" aria-hidden="true">✦</span>{profile.name}</a>
          <span>{t('saved')}</span>
          <a href="#cv">{t('cv')}</a>
        </div>
      </footer>
    </>
  )
}

export default function App() {
  const [route, setRoute] = useState(currentRoute)
  const session = useProgress()
  useEffect(() => {
    const onHashChange = () => setRoute(currentRoute())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  return <LanguageContext.Provider value={session.progress.language}><JourneyApp {...session} route={route} /></LanguageContext.Provider>
}
