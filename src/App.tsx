import { useEffect, useState } from 'react'
import { ChapterView } from './components/ChapterView'
import { JourneyMap } from './components/JourneyMap'
import { CVView, NotebookView } from './components/ProfileViews'
import { chapters } from './content/chapters'
import { profile } from './content/profile'
import { playableChapters, useProgress } from './progress'
import type { Progress } from './progress'

function currentRoute() {
  return location.hash.slice(1) || 'home'
}

function Header({ route }: { route: string }) {
  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content" onClick={(event) => {
        event.preventDefault()
        document.getElementById('main-content')?.focus()
      }}>Skip to content</a>
      <div className="wrap header-inner">
        <a className="brand" href="#home">
          <span className="brand-mark" aria-hidden="true">✦</span>
          {profile.name}
        </a>
        <nav className="site-nav" aria-label="Main navigation">
          <a href="#journey" aria-current={route === 'journey' || route.startsWith('chapter/') ? 'location' : undefined}>Journey map</a>
          <a href="#notebook" aria-current={route === 'notebook' ? 'page' : undefined}>Notebook</a>
          <a className="nav-cv" href="#cv" aria-current={route === 'cv' ? 'page' : undefined}>Traditional CV</a>
        </nav>
      </div>
    </header>
  )
}

function Hero({ progress }: { progress: Progress }) {
  const [discovery, setDiscovery] = useState(false)
  const next = playableChapters.find(({ id }) => !progress[id]?.completed)
  const hasProgress = playableChapters.some(({ id }) => progress[id]?.completed || progress[id]?.hints)
  return (
    <section className="hero" aria-labelledby="home-title">
      <div className="hero-image" />
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <p className="eyebrow section-kicker"><span className="accent-stroke" /> An interactive portfolio</p>
          <h1 id="home-title" tabIndex={-1}>The Puzzle <em>of My Life.</em></h1>
          <p className="hero-intro">{profile.introduction}</p>
          <div className="hero-actions">
            <a className="button button-primary" href={next ? `#chapter/${next.id}` : '#journey'}>
              {next ? (hasProgress ? 'Continue the journey' : 'Start the journey') : 'Revisit the journey'}
            </a>
            <a className="button button-outline" href="#cv">View traditional CV</a>
          </div>
        </div>
        <div className="hero-compass">
          {discovery && <p className="compass-note" id="compass-note" role="status">Field observation: the contour lines on the journey map trace places of equal height.</p>}
          <button type="button" className="compass-button" aria-label="N · Inspect the compass" aria-expanded={discovery}
            aria-controls={discovery ? 'compass-note' : undefined} onClick={() => setDiscovery(!discovery)}>
            <span className="compass-north" aria-hidden="true">N</span>
            <span className="compass-needle" aria-hidden="true">✧</span>
          </button>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  const [route, setRoute] = useState(currentRoute)
  const { progress, update } = useProgress()
  const chapter = route.startsWith('chapter/') ? chapters.find(({ id }) => route === `chapter/${id}`) : undefined
  const isLanding = !chapter && route !== 'cv' && route !== 'notebook'

  useEffect(() => {
    const onHashChange = () => setRoute(currentRoute())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    const pageTitle = chapter?.title ?? (route === 'cv' ? 'Curriculum vitae' : route === 'notebook' ? 'Field notebook' : '')
    document.title = [pageTitle, 'The Puzzle of My Life', profile.name].filter(Boolean).join(' · ')
    const headingId = route === 'journey' ? 'journey-title' : isLanding ? 'home-title' : 'view-title'
    const heading = document.getElementById(headingId)
    if (location.hash) heading?.focus({ preventScroll: true })
    if (route === 'journey') heading?.scrollIntoView({ block: 'start' })
    else window.scrollTo(0, 0)
  }, [route, chapter, isLanding])

  return (
    <>
      <Header route={route} />
      <main id="main-content" tabIndex={-1}>
        {chapter ? <ChapterView key={chapter.id} chapter={chapter} progress={progress} update={update} />
          : route === 'cv' ? <CVView />
          : route === 'notebook' ? <NotebookView progress={progress} />
          : <><Hero progress={progress} /><JourneyMap progress={progress} /></>}
      </main>
      <footer className="site-footer">
        <div className="wrap footer-inner">
          <a className="brand" href="#home"><span className="brand-mark" aria-hidden="true">✦</span>{profile.name}</a>
          <span>Journey progress is saved in this browser.</span>
          <a href="#cv">Traditional CV</a>
        </div>
      </footer>
    </>
  )
}
