import { cvSections } from '../content/cv'
import { profile } from '../content/profile'
import { downloadCV } from '../cvDownload'
import { useLocale } from '../i18n'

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
          <div className="puzzle-actions cv-actions">
            <button type="button" className="button button-primary" onClick={() => downloadCV(language)}>{t('download')} · PDF</button>
            <a className="text-button" href="#about">{t('about')}</a>
            <a className="text-button" href="#contact">{t('contact')}</a>
          </div>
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
