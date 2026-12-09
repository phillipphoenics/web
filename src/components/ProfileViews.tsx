import { chapters } from '../content/chapters'
import { profile } from '../content/profile'
import type { Progress } from '../progress'
import { FragmentCard } from './ChapterView'

export function CVView() {
  return (
    <section className="inner-view cv-view wrap" aria-labelledby="view-title">
      <a className="breadcrumb" href="#home">Home</a>
      <div className="inner-heading">
        <p className="eyebrow section-kicker"><span className="accent-stroke" /> Curriculum vitae</p>
        <h1 id="view-title" tabIndex={-1}>{profile.name}</h1>
        <p>{profile.headline}</p>
      </div>
      <section className="cv-section">
        <h2>Education &amp; research</h2>
        <div><p>{profile.notes.bioinformatics}</p><p>{profile.notes.neuroscience}</p><p>{profile.notes.economics}</p></div>
      </section>
      <section className="cv-section">
        <h2>Professional experience</h2>
        <div><h3>{profile.industryRole}</h3><p>{profile.notes.industry}</p></div>
      </section>
      <section className="cv-section">
        <h2>Research interests</h2>
        <ul>{profile.interests.map((interest) => <li key={interest}>{interest}</li>)}</ul>
      </section>
      <section className="cv-section">
        <h2>Outside research</h2>
        <p>{profile.notes.hobbies}</p>
      </section>
      {profile.contacts.length > 0 && (
        <section className="cv-section">
          <h2>Contact</h2>
          <ul>{profile.contacts.map(({ label, href }) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
        </section>
      )}
    </section>
  )
}

export function NotebookView({ progress }: { progress: Progress }) {
  const fragments = chapters.filter((chapter) => chapter.fragment && progress[chapter.id]?.completed)
  return (
    <section className="inner-view wrap" aria-labelledby="view-title">
      <a className="breadcrumb" href="#journey">Journey map</a>
      <div className="inner-heading">
        <p className="eyebrow section-kicker"><span className="accent-stroke" /> Collected fragments</p>
        <h1 id="view-title" tabIndex={-1}>Field notebook</h1>
        <p>Every completed station leaves a fragment. Keep them for the final chapter.</p>
      </div>
      {fragments.length > 0 ? (
        <ul className="notebook-fragments">
          {fragments.map((chapter) => chapter.fragment && (
            <li key={chapter.id}>
              <a href={`#chapter/${chapter.id}`}>{chapter.title}</a>
              <FragmentCard fragment={chapter.fragment} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="workbench notice">
          <h2>Your notebook is empty</h2>
          <p>Complete The Beginning to collect your first fragment.</p>
          <a className="button button-outline" href="#chapter/the-beginning">Visit the first station</a>
        </div>
      )}
    </section>
  )
}
