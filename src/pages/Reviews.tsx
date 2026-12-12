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
  useSeo(tx('Отзывы клиентов', 'Клиенттердің пікірлері', 'Customer reviews'), tx('Kaskad PRO — 5.0 в 2ГИС (900+ оценок) и в Яндекс Картах (190 оценок), номинант 2GIS Awards 2026.', 'Kaskad PRO — 2ГИС-те 5.0 (900+ баға) және Яндекс Карталарда 5.0 (190 баға), 2GIS Awards 2026 номинанты.', 'Kaskad PRO: rated 5.0 on 2GIS (900+ ratings) and Yandex Maps (190 ratings), a 2GIS Awards 2026 nominee.'))
  const [src, setSrc] = useState<Review['source'] | ''>('')
  const list = reviews.filter((r) => !src || r.source === src)
  const avg = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : null
  const yandex = `https://yandex.kz/maps/?text=${encodeURIComponent(company.mapQuery)}`
  const gmaps = company.googleMapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.mapQuery)}`
  return (
    <>
      <PageHead title={t(ui.nav.reviews)} label={tx('Только реальные отзывы', 'Тек нақты пікірлер', 'Real reviews only')} lead={tx('Мы не пишем отзывы за клиентов. Здесь публикуются только отзывы, оставленные на картах и после визита.', 'Біз клиенттердің атынан пікір жазбаймыз. Мұнда тек карталарда және келгеннен кейін қалдырылған пікірлер жарияланады.', 'We never write reviews on behalf of customers. Only reviews left on the maps or after a visit appear here.')} />
      <section className="section !pt-10">
        <div className="wrap grid gap-10 lg:grid-cols-[300px_1fr] lg:gap-14">
          <aside className="grid content-start gap-6">
            {company.ratings.map((r) => {
              const name = typeof r.source === 'string' ? r.source : t(r.source)
              return (
                <div key={name} className="panel p-6">
                  <p className="label mb-2">{name}</p>
                  <p className="num flex items-center gap-2 font-display text-[2.4rem] font-medium">
                    {r.value.toFixed(1)}
                    <Star size={22} className="text-signal" fill="currentColor" aria-hidden="true" />
                  </p>
                  <p className="text-[14px] text-muted">
                    {r.count}
                    {r.plus ? '+' : ''} {tx('оценок', 'баға', 'ratings')}
                  </p>
                </div>
              )
            })}
            <p className="text-[14px] text-metal">{tx('Номинант 2GIS Awards 2026', '2GIS Awards 2026 номинанты', '2GIS Awards 2026 nominee')}</p>
            {avg && (
              <p className="text-[14px] text-muted">
                {tx('На сайте', 'Сайтта', 'On this site')}: {avg.toFixed(1)} · {reviews.length} {tx('отзывов', 'пікір', 'reviews')}
              </p>
            )}
            <div className="grid gap-2">
              <a href={gmaps} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">Google Maps</a>
              <a href={twoGisUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">2GIS</a>
              <a href={yandex} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">{tx('Яндекс Карты', 'Яндекс Карталар', 'Yandex Maps')}</a>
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
                <p className="text-[1.1rem] text-fg">{tx('Отзывы — на картах', 'Пікірлер — карталарда', 'Reviews are on the maps')}</p>
                <p>{tx('Более 1000 оценок Kaskad PRO и отзывы клиентов — в 2ГИС и Яндекс Картах. Откройте их по кнопкам слева.', 'Kaskad PRO-ның 1000-нан астам бағасы мен клиент пікірлері — 2ГИС пен Яндекс Карталарда. Оларды сол жақтағы батырмалар арқылы ашыңыз.', 'More than 1,000 ratings and customer reviews of Kaskad PRO are on 2GIS and Yandex Maps. Open them with the buttons on the left.')}</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
