import { Link, useParams } from 'react-router-dom'
import { useI18n } from '../i18n'
import { ui } from '../i18n/ui'
import { postBySlug, posts } from '../data/blog'
import { serviceBySlug } from '../data/services'
import { photos, src } from '../data/photos'
import { useSeo } from '../lib/seo'
import { PageHead } from '../components/Page'
import { Img } from '../components/Img'
import { postDate } from './Blog'
import NotFound from './NotFound'

export default function BlogPost() {
  const { slug = '' } = useParams()
  const p = postBySlug(slug)
  const { t, tx, lang } = useI18n()
  useSeo(p ? t(p.title) : '404', p ? t(p.lead) : '', p ? src(photos[p.photo], 960) : undefined)
  if (!p) return <NotFound />
  const s = serviceBySlug(p.service)
  const next = posts[(posts.indexOf(p) + 1) % posts.length]
  return (
    <>
      <PageHead title={t(p.title)} label={`${postDate(p.date, lang)} · ${p.minutes} ${tx('мин', 'мин', 'min')}`} crumbs={[{ to: '/blog', label: t(ui.nav.blog) }]} />
      <article className="section !pt-10">
        <div className="wrap max-w-3xl">
          <div className="frame aspect-[16/9]"><Img k={p.photo} eager sizes="(max-width: 768px) 100vw, 768px" /></div>
          <p className="lead mt-10 text-fg">{t(p.lead)}</p>
          {p.sections.map((x) => (
            <section key={t(x.h)} className="mt-10">
              <h2 className="text-[1.5rem]">{t(x.h)}</h2>
              <p className="mt-4 text-[17px] leading-relaxed text-metal">{t(x.p)}</p>
            </section>
          ))}
          {s && (
            <div className="panel mt-14 grid gap-4 p-6 sm:grid-cols-[1fr_auto] sm:items-center">
              <div>
                <p className="label mb-1">{tx('Связанная услуга', 'Байланысты қызмет', 'Related service')}</p>
                <p className="h-card font-display font-medium">{t(s.name)}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link to={`/services/${s.slug}`} className="btn btn-secondary btn-sm">{tx('Подробнее', 'Толығырақ', 'Details')}</Link>
                <Link to={`/booking?service=${s.slug}`} className="btn btn-primary btn-sm">{t(ui.cta.bookShort)}</Link>
              </div>
            </div>
          )}
          <Link to={`/blog/${next.slug}`} className="group mt-14 block border-t border-line pt-8">
            <p className="label mb-2">{tx('Следующая статья', 'Келесі мақала', 'Next article')}</p>
            <p className="h-card font-display font-medium transition-colors group-hover:text-signal">{t(next.title)} →</p>
          </Link>
        </div>
      </article>
    </>
  )
}
