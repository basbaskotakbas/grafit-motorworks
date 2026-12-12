import { useState } from 'react'
import { Star } from 'lucide-react'
import { useI18n } from '../i18n'
import { ui } from '../i18n/ui'
import { company } from '../config/company'
import { reviews, type Review } from '../data/content'
import { useSeo } from '../lib/seo'
import { twoGisUrl } from '../lib/contact'
import { PageHead } from '../components/Page'

export default function Reviews() {
  const { t, tx } = useI18n()
  useSeo(tx('Отзывы клиентов', 'Клиенттердің пікірлері', 'Customer reviews'), tx('Отзывы клиентов автосервиса в Google Maps и 2GIS.', 'Google Maps және 2GIS-тегі автосервис клиенттерінің пікірлері.', 'Customer reviews on Google Maps and 2GIS.'))
  const [src, setSrc] = useState<Review['source'] | ''>('')
  const list = reviews.filter((r) => !src || r.source === src)
  const avg = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : null
  const gmaps = company.googleMapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.mapQuery)}`
  return (
    <>
      <PageHead title={t(ui.nav.reviews)} label={tx('Только реальные отзывы', 'Тек нақты пікірлер', 'Real reviews only')} lead={tx('Мы не пишем отзывы за клиентов. Здесь публикуются только отзывы, оставленные на картах и после визита.', 'Біз клиенттердің атынан пікір жазбаймыз. Мұнда тек карталарда және келгеннен кейін қалдырылған пікірлер жарияланады.', 'We never write reviews on behalf of customers. Only reviews left on the maps or after a visit appear here.')} />
      <section className="section !pt-10">
        <div className="wrap grid gap-10 lg:grid-cols-[300px_1fr] lg:gap-14">
          <aside className="grid content-start gap-6">
            <div className="panel p-6">
              <p className="label mb-2">{tx('Средняя оценка', 'Орташа баға', 'Average rating')}</p>
              <p className="num font-display text-[2.4rem] font-medium">{avg ? avg.toFixed(1) : '—'}</p>
              <p className="text-[14px] text-muted">{avg ? `${reviews.length} ${tx('отзывов', 'пікір', 'reviews')}` : tx('Пока нет данных', 'Әзірге деректер жоқ', 'No data yet')}</p>
            </div>
            <div className="grid gap-2">
              <a href={gmaps} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">Google Maps</a>
              <a href={twoGisUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">2GIS</a>
              {company.googleReviewUrl && (
                <a href={company.googleReviewUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">{tx('Оставить отзыв', 'Пікір қалдыру', 'Leave a review')}</a>
              )}
            </div>
          </aside>
          <div>
            <div className="mb-6 flex flex-wrap gap-2" role="radiogroup" aria-label={tx('Источник', 'Дереккөз', 'Source')}>
              {([['', tx('Все', 'Барлығы', 'All')], ['google', 'Google'], ['2gis', '2GIS'], ['site', tx('Сайт', 'Сайт', 'Website')]] as const).map(([k, label]) => (
                <button key={k} type="button" role="radio" aria-checked={src === k} onClick={() => setSrc(k)} className="chip">{label}</button>
              ))}
            </div>
            {list.length ? (
              <ul className="grid gap-4">
                {list.map((r, i) => (
                  <li key={i} className="panel grid gap-3 p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-semibold">{r.name} <span className="font-normal text-dim">· {r.car}</span></p>
                      <span className="flex text-signal" aria-label={`${r.rating}/5`}>
                        {Array.from({ length: 5 }, (_, k) => <Star key={k} size={15} fill={k < r.rating ? 'currentColor' : 'none'} aria-hidden="true" />)}
                      </span>
                    </div>
                    <p className="text-[15px] text-metal">{r.text}</p>
                    <p className="text-[13px] text-dim">{r.work} · {r.date} · {r.source}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="grid gap-3 rounded-md border border-dashed border-line-strong p-8 text-muted">
                <p className="text-[1.1rem] text-fg">{tx('Отзывов пока нет', 'Әзірге пікірлер жоқ', 'No reviews yet')}</p>
                <p>{tx('Владелец добавляет реальные отзывы в src/data/content.ts (массив reviews) или подключает виджет карт. Почитать отзывы можно на Google Maps и 2GIS.', 'Иесі нақты пікірлерді src/data/content.ts (reviews массиві) ішіне қосады немесе карта виджетін қосады. Пікірлерді Google Maps пен 2GIS-тен оқуға болады.', 'The owner adds real reviews in src/data/content.ts (the reviews array) or connects a maps widget. You can read reviews on Google Maps and 2GIS.')}</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
