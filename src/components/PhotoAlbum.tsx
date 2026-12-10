import { chapters } from '../content/chapters'
import type { ChapterPortrait } from '../content/chapters'
import { useLocale } from '../i18n'
import { earnedPortrait } from '../progress'
import type { Progress } from '../progress'

export function ChapterPhoto({ portrait }: { portrait: ChapterPortrait }) {
  const { l } = useLocale()
  return (
    <figure className="chapter-portrait">
      <img src={`${import.meta.env.BASE_URL}img/portraits/${portrait.file}`}
        alt={l(portrait.alt)} width={600} height={800}
        style={{ transformOrigin: portrait.focus, scale: portrait.zoom }} />
    </figure>
  )
}

export function PhotoAlbum({ progress }: { progress: Progress }) {
  const { t, l } = useLocale()
  const photos = chapters.flatMap((chapter) => {
    const portrait = earnedPortrait(chapter, progress)
    return portrait ? [{ chapter, portrait }] : []
  })

  return (
    <section className="inner-view wrap" aria-labelledby="view-title">
      <a className="breadcrumb" href="#journey">{t('map')}</a>
      <div className="inner-heading">
        <h1 id="view-title" tabIndex={-1}>{t('album')}</h1>
      </div>
      {photos.length ? (
        <ul className="photo-album">
          {photos.map(({ chapter, portrait }) => (
            <li key={chapter.id}>
              <a href={`#chapter/${chapter.id}`}>
                <ChapterPhoto portrait={portrait} />
                <span>{l(chapter.title)}</span>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <div className="workbench notice">
          <h2>{t('emptyAlbum')}</h2>
          <p>{t('emptyAlbumText')}</p>
          <a className="button button-outline" href="#journey">{t('map')}</a>
        </div>
      )}
    </section>
  )
}
