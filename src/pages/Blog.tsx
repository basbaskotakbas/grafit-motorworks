import { Link } from 'react-router-dom'
import { useI18n } from '../i18n'
import { ui } from '../i18n/ui'
import { posts } from '../data/blog'
import { useSeo } from '../lib/seo'
import { PageHead } from '../components/Page'
import { Img } from '../components/Img'

export const postDate = (d: string, lang: string) => new Date(d + 'T12:00:00').toLocaleDateString(lang === 'kk' ? 'kk-KZ' : lang === 'en' ? 'en-GB' : 'ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })

export default function Blog() {
  const { t, tx, lang } = useI18n()
  useSeo(tx('Блог: советы по обслуживанию автомобиля', 'Блог: көлікке қызмет көрсету бойынша кеңестер', 'Blog: car care advice'), tx('Масло, тормоза, подвеска, аккумулятор, кондиционер — когда менять и на что обратить внимание.', 'Май, тежегіштер, аспа, аккумулятор, кондиционер — қашан ауыстыру және неге назар аудару керек.', 'Oil, brakes, suspension, battery, air con: when to replace and what to look out for.'))
  const [first, ...rest] = posts
  return (
    <>
      <PageHead title={t(ui.nav.blog)} label={tx('Полезное', 'Пайдалы', 'Advice')} lead={tx('Короткие статьи о том, как не довести мелочь до дорогого ремонта.', 'Ұсақ-түйекті қымбат жөндеуге дейін жеткізбеу туралы қысқа мақалалар.', 'Short articles on keeping small problems from turning into big bills.')} />
      <section className="section !pt-10">
        <div className="wrap">
          <Link to={`/blog/${first.slug}`} className="group mb-14 grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-center">
            <div className="frame aspect-[16/10]"><Img k={first.photo} eager sizes="(max-width: 1024px) 100vw, 60vw" /></div>
            <div>
              <p className="text-[13px] text-dim">{postDate(first.date, lang)} · {first.minutes} {tx('мин', 'мин', 'min')}</p>
              <h2 className="h-section mt-3 transition-colors group-hover:text-signal">{t(first.title)}</h2>
              <p className="lead mt-4">{t(first.lead)}</p>
            </div>
          </Link>
          <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((p) => (
              <li key={p.slug}>
                <Link to={`/blog/${p.slug}`} className="group grid gap-4">
                  <div className="frame aspect-[4/3]"><Img k={p.photo} sizes="(max-width: 640px) 100vw, 33vw" /></div>
                  <p className="text-[13px] text-dim">{postDate(p.date, lang)} · {p.minutes} {tx('мин', 'мин', 'min')}</p>
                  <h3 className="h-card -mt-2 font-display font-medium transition-colors group-hover:text-signal">{t(p.title)}</h3>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
