import { Link, useParams } from 'react-router-dom'
import { ArrowRight, Box, CalendarCheck, Check } from 'lucide-react'
import { useI18n } from '../i18n'
import { ui } from '../i18n/ui'
import { company } from '../config/company'
import { serviceBySlug, services, serviceGroups, lineForService } from '../data/services'
import { componentById } from '../data/components'
import { posts } from '../data/blog'
import { useSeo } from '../lib/seo'
import { quoteService } from '../lib/estimate'
import { tengeRange, hoursText } from '../lib/format'
import { addToEstimate, vehicleStore } from '../lib/store'
import { composeMessage, openWhatsApp } from '../lib/contact'
import { track } from '../lib/analytics'
import { PageHead, PriceNote } from '../components/Page'
import { Img } from '../components/Img'
import { WaIcon } from '../components/Chrome'
import { VehiclePicker, vehicleLabel } from '../components/VehiclePicker'
import NotFound from './NotFound'

export default function ServiceDetail() {
  const { slug = '' } = useParams()
  const s = serviceBySlug(slug)
  const { t, tl, tx, lang } = useI18n()
  const { v } = vehicleStore.use()
  useSeo(
    s ? `${t(s.name)} — ${tx('цена и сроки', 'бағасы мен мерзімі', 'price and time')}` : '404',
    s ? `${t(s.short)} ${tx('Ориентировочная стоимость и запись онлайн.', 'Бағдарлы құны және онлайн-жазылу.', 'Estimated price and online booking.')}` : '',
  )
  if (!s) return <NotFound />
  const q = quoteService(s, v)
  const car = vehicleLabel(v)
  const related = posts.find((p) => p.service === s.slug)
  const others = services.filter((x) => x.group === s.group && x.slug !== s.slug).slice(0, 3)

  return (
    <>
      <PageHead title={t(s.name)} label={t(serviceGroups[s.group])} lead={t(s.short)} crumbs={[{ to: '/services', label: t(ui.nav.services) }]} />
      <section className="section !pt-12">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_400px] lg:gap-16">
          <div className="grid content-start gap-14">
            <div className="frame aspect-[16/9]">
              <Img k={s.photo} eager sizes="(max-width: 1024px) 100vw, 800px" />
            </div>
            <div className="grid gap-10 md:grid-cols-2">
              <div>
                <h2 className="mb-5 text-[1.4rem]">{tx('Когда пора обратиться', 'Қашан келу керек', 'When to come in')}</h2>
                <ul className="grid gap-3">
                  {tl(s.signs).map((x) => (
                    <li key={x} className="flex gap-3 text-[15px] text-metal">
                      <Check size={18} className="mt-0.5 shrink-0 text-signal" aria-hidden="true" />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="mb-5 text-[1.4rem]">{tx('Этапы работ', 'Жұмыс кезеңдері', 'How it is done')}</h2>
                <ol className="grid gap-4">
                  {tl(s.steps).map((x, i) => (
                    <li key={x} className="grid grid-cols-[2rem_1fr] gap-2 text-[15px]">
                      <span className="num font-display text-[13px] text-signal">{String(i + 1).padStart(2, '0')}</span>
                      <span className="text-metal">{x}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
            <div className="border-t border-line pt-8">
              <h2 className="mb-3 text-[1.4rem]">{tx('Гарантия', 'Кепілдік', 'Warranty')}</h2>
              <p className="text-[15px] text-muted">{company.warranty ? t(company.warranty) : t(ui.common.warrantyAsk)}</p>
            </div>
            {s.parts.length > 0 && (
              <div className="border-t border-line pt-8">
                <h2 className="mb-5 text-[1.4rem]">{tx('Связанные узлы на 3D-модели', '3D-модельдегі байланысты түйіндер', 'Related parts on the 3D model')}</h2>
                <div className="flex flex-wrap gap-2">
                  {s.parts.map((id) => (
                    <Link key={id} to={`/explorer?part=${id}`} className="chip">
                      <Box size={15} aria-hidden="true" /> {t(componentById(id)!.name)}
                    </Link>
                  ))}
                </div>
              </div>
            )}
            {related && (
              <Link to={`/blog/${related.slug}`} className="group panel lift grid gap-2 p-6">
                <span className="label">{t(ui.nav.blog)}</span>
                <span className="h-card font-display font-medium group-hover:text-signal">{t(related.title)}</span>
                <span className="text-[14px] text-muted">{t(related.lead)}</span>
              </Link>
            )}
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="panel grid gap-6 p-6">
              <div>
                <p className="label mb-2">{tx('Ориентировочно', 'Шамамен', 'Estimate')}</p>
                <p className="num font-display text-[2rem] font-medium leading-tight text-signal">{tengeRange(q.labor, lang)}</p>
                <p className="mt-1 text-[14px] text-muted">
                  {tx('работа', 'жұмыс', 'labour')} · {hoursText(s.hours[0], lang)} – {hoursText(s.hours[1], lang)}
                  {car && <> · {car}</>}
                </p>
              </div>
              <details className="group rounded-md border border-line">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between px-4 text-[14px] font-medium [&::-webkit-details-marker]:hidden">
                  {car ? tx('Изменить автомобиль', 'Көлікті өзгерту', 'Change car') : tx('Рассчитать для своего автомобиля', 'Өз көлігім үшін есептеу', 'Price it for my car')}
                  <span className="transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <div className="border-t border-line p-4">
                  <VehiclePicker showVin={false} cols="md:grid-cols-2" />
                </div>
              </details>
              <div className="grid gap-2">
                <Link to={`/booking?service=${s.slug}`} onClick={() => track('service_select', { service: s.slug })} className="btn btn-primary">
                  <CalendarCheck size={17} aria-hidden="true" /> {t(ui.cta.bookShort)}
                </Link>
                <button
                  type="button"
                  className="btn btn-wa"
                  onClick={() =>
                    openWhatsApp(
                      composeMessage(`${t(ui.wa.hello)} ${tx('Нужна консультация по услуге.', 'Қызмет бойынша кеңес керек.', 'I need advice about a service.')}`, [
                        [tx('Услуга', 'Қызмет', 'Service'), t(s.name)],
                        [tx('Автомобиль', 'Көлік', 'Car'), car],
                        [tx('Ориентировочно', 'Шамамен', 'Estimate'), tengeRange(q.labor, lang)],
                      ]),
                      'service-detail',
                      lineForService(s.slug),
                    )
                  }
                >
                  <WaIcon /> {t(ui.cta.consult)}
                </button>
                <button type="button" className="btn btn-secondary" onClick={() => addToEstimate({ kind: 'service', id: s.slug })}>
                  {t(ui.cta.addToCalc)}
                </button>
              </div>
              <PriceNote />
            </div>
          </aside>
        </div>
      </section>
      {others.length > 0 && (
        <section className="border-t border-line py-16">
          <div className="wrap">
            <h2 className="label mb-6">{tx('Ещё в этом разделе', 'Осы бөлімде тағы', 'More in this group')}</h2>
            <ul className="grid gap-px overflow-hidden rounded-md border border-line bg-line md:grid-cols-3">
              {others.map((o) => (
                <li key={o.slug} className="bg-ink">
                  <Link to={`/services/${o.slug}`} className="group flex min-h-28 items-start justify-between gap-4 p-6 transition-colors hover:bg-graphite">
                    <span className="h-card font-display font-medium">{t(o.name)}</span>
                    <ArrowRight size={18} className="mt-1 shrink-0 text-dim transition-transform group-hover:translate-x-1 group-hover:text-fg" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  )
}
