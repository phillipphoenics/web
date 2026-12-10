import { chapters } from '../content/chapters'
import { cvSections } from '../content/cv'
import { profile } from '../content/profile'
import { downloadCV } from '../cvDownload'
import { useLocale } from '../i18n'
import { chapterResult } from '../progress'
import type { Progress } from '../progress'
import { FragmentCard } from './ChapterView'

export function CVView({ mode }: { mode: 'cv' | 'about' | 'contact' }) {
  const { t, l, language } = useLocale()
  const sections = cvSections(language)

  return (
    <section className="inner-view cv-view wrap" aria-labelledby="view-title">
      <a className="breadcrumb" href="#home">{t('home')}</a>
      <div className="inner-heading">
        <p className="eyebrow section-kicker"><span className="accent-stroke" /> {t(mode === 'cv' ? 'cvHeading' : mode)}</p>
        <h1 id="view-title" tabIndex={-1}>{mode === 'contact' ? t('contact') : profile.name}</h1>
        {mode !== 'contact' && <p>{l(profile.headline)}</p>}
      </div>
      {mode === 'cv' && (
        <>
          <button type="button" className="button button-primary cv-download" onClick={() => downloadCV(language)}>{t('download')} · PDF</button>
          {sections.slice(0, -1).map((section) => (
            <section className="cv-section" key={section.title}>
              <h2>{section.title}</h2>
              <div>{section.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
            </section>
          ))}
        </>
      )}
      {mode === 'about' && (
        <>
          <section className="cv-section"><h2>{t('about')}</h2><p>{l(profile.introduction)}</p></section>
          <section className="cv-section"><h2>{t('hobbies')}</h2><p>{l(profile.hobbies)}</p></section>
          <section className="cv-section"><h2>{t('interests')}</h2>
            <ul>{profile.interests.map((interest) => <li key={interest.en}>{l(interest)}</li>)}</ul>
          </section>
        </>
      )}
      {mode !== 'about' && (
        <section className="cv-section">
          {mode === 'cv' && <h2>{t('contact')}</h2>}
          {profile.contacts.length
            ? <ul>{profile.contacts.map(({ label, href }) => <li key={href}><a href={href}>{l(label)}</a></li>)}</ul>
            : <p className="content-placeholder">{t('noContact')}</p>}
        </section>
      )}
    </section>
  )
}

export function NotebookView({ progress }: { progress: Progress }) {
  const { t, l } = useLocale()
  const fragments = chapters.filter((chapter) => chapter.fragment && chapterResult(progress, chapter.id))
  return (
    <section className="inner-view wrap" aria-labelledby="view-title">
      <a className="breadcrumb" href="#journey">{t('map')}</a>
      <div className="inner-heading">
        <p className="eyebrow section-kicker"><span className="accent-stroke" /> {t('fragments')}</p>
        <h1 id="view-title" tabIndex={-1}>{t('notebook')}</h1>
      </div>
      {fragments.length ? (
        <ul className="notebook-fragments">
          {fragments.map((chapter) => chapter.fragment && (
            <li key={chapter.id}>
              <a href={`#chapter/${chapter.id}`}>{l(chapter.title)}</a>
              <FragmentCard fragment={chapter.fragment} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="workbench notice">
          <h2>{t('emptyNotebook')}</h2>
          <p>{t('emptyNotebookText')}</p>
          <a className="button button-outline" href={`#chapter/${chapters[0].id}`}>{t('start')}</a>
        </div>
      )}
    </section>
  )
}
