import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useI18n } from '../i18n'
import { ui } from '../i18n/ui'
import { services, serviceGroups, lineForService, type Service } from '../data/services'
import { brandById } from '../data/vehicles'
import { useSeo } from '../lib/seo'
import { quoteService } from '../lib/estimate'
import { tengeRange, hoursText } from '../lib/format'
import { vehicleStore } from '../lib/store'
import { composeMessage, openWhatsApp } from '../lib/contact'
import { track } from '../lib/analytics'
import { PageHead, PriceNote } from '../components/Page'
import { Img } from '../components/Img'
import { WaIcon } from '../components/Chrome'
import { vehicleLabel } from '../components/VehiclePicker'

export function ServiceRow({ s }: { s: Service }) {
  const { t, tx, lang } = useI18n()
  const { v } = vehicleStore.use()
  const q = quoteService(s, v)
  const car = vehicleLabel(v)
  return (
    <li className="group grid gap-5 border-b border-line py-7 md:grid-cols-[180px_1fr_auto] md:items-center md:gap-8">
      <Link to={`/services/${s.slug}`} className="frame aspect-[3/2] md:aspect-[4/3]" tabIndex={-1} aria-hidden="true">
        <Img k={s.photo} sizes="(max-width: 768px) 100vw, 180px" />
      </Link>
      <div className="grid gap-2">
        <h3 className="h-card">
          <Link to={`/services/${s.slug}`} className="transition-colors hover:text-signal">
            {t(s.name)}
          </Link>
        </h3>
        <p className="max-w-xl text-[15px] text-muted">{t(s.short)}</p>
        <p className="num flex flex-wrap gap-x-5 gap-y-1 text-[14px]">
          <span>
            <span className="text-dim">{t(ui.common.labor)}: </span>
            {tengeRange(q.labor, lang)}
          </span>
          <span>
            <span className="text-dim">{t(ui.common.time)}: </span>
            {hoursText(s.hours[0], lang)} – {hoursText(s.hours[1], lang)}
          </span>
        </p>
      </div>
      <div className="flex flex-wrap gap-2 md:flex-col md:items-stretch">
        <Link
          to={`/booking?service=${s.slug}`}
          onClick={() => track('service_select', { service: s.slug })}
          className="btn btn-primary btn-sm"
        >
          {t(ui.cta.bookShort)}
        </Link>
        <button
          type="button"
          className="btn btn-wa btn-sm"
          onClick={() =>
            openWhatsApp(
              composeMessage(`${t(ui.wa.hello)} ${tx('Нужна консультация по услуге.', 'Қызмет бойынша кеңес керек.', 'I need advice about a service.')}`, [
                [tx('Услуга', 'Қызмет', 'Service'), t(s.name)],
                [tx('Автомобиль', 'Көлік', 'Car'), car],
              ]),
              'service-row',
              lineForService(s.slug),
            )
          }
        >
          <WaIcon size={15} /> {tx('Консультация', 'Кеңес', 'Advice')}
        </button>
      </div>
    </li>
  )
}

export default function Services() {
  const { t, tx } = useI18n()
  const [params] = useSearchParams()
  const brand = brandById(params.get('brand') ?? '')
  const [group, setGroup] = useState<Service['group'] | 'all'>('all')
  useSeo(
    tx('Услуги и цены автосервиса', 'Автосервис қызметтері мен бағалары', 'Services and prices'),
    tx('Два направления Kaskad PRO в Шымкенте: ТО и замена масла в официальном Mobil 1 Center и детейлинг — бронеплёнка, полировка, химчистка, тонировка, шумоизоляция. Ориентировочные цены и сроки.', 'Шымкенттегі Kaskad PRO-ның екі бағыты: ресми Mobil 1 Center-де ТҚ және май ауыстыру, детейлинг — қорғаныш пленкасы, жылтырату, химиялық тазалау, тонировка, шуды оқшаулау. Бағдарлы бағалар мен мерзімдер.', 'Kaskad PRO in Shymkent, two lines of work: servicing and oil changes at an official Mobil 1 Center, and detailing: PPF, polishing, interior cleaning, tint and sound deadening. Estimated prices and times.'),
  )
  const groups = useMemo(() => (Object.keys(serviceGroups) as Service['group'][]).filter((g) => group === 'all' || g === group), [group])

  return (
    <>
      <PageHead
        title={t(ui.nav.services)}
        label={tx('Каталог работ', 'Жұмыстар каталогы', 'What we do')}
        lead={tx('Цены работ указаны диапазоном и пересчитываются под ваш автомобиль. Запчасти подбираются отдельно — оригинал или аналог на ваш выбор.', 'Жұмыс бағалары ауқыммен көрсетілген және көлігіңізге қарай қайта есептеледі. Бөлшектер бөлек таңдалады — түпнұсқа немесе аналог өз таңдауыңызша.', 'Labour prices are shown as a range and recalculated for your car. Parts are chosen separately: original or aftermarket, your call.')}
      >
        {brand && (
          <p className="text-[15px] text-metal">
            {tx('Выбрана марка', 'Таңдалған марка', 'Selected make')}: <b>{brand.name}</b>.{' '}
            <button type="button" className="link font-semibold text-signal" onClick={() => vehicleStore.set((s) => ({ v: { ...s.v, brand: brand.id, model: '' } }))}>
              {tx('Пересчитать цены для этой марки', 'Осы марка үшін бағаларды қайта есептеу', 'Recalculate prices for this make')}
            </button>
          </p>
        )}
      </PageHead>
      <section className="pb-24">
        <div className="sticky top-[68px] z-20 border-b border-line bg-ink/90 backdrop-blur">
          <div className="wrap no-scrollbar flex gap-2 overflow-x-auto py-3" role="radiogroup" aria-label={tx('Категория', 'Санат', 'Category')}>
            <button type="button" role="radio" aria-checked={group === 'all'} className="chip shrink-0" onClick={() => setGroup('all')}>
              {tx('Все', 'Барлығы', 'All')}
            </button>
            {(Object.keys(serviceGroups) as Service['group'][]).map((g) => (
              <button key={g} type="button" role="radio" aria-checked={group === g} className="chip shrink-0" onClick={() => setGroup(g)}>
                {t(serviceGroups[g])}
              </button>
            ))}
          </div>
        </div>
        <div className="wrap">
          {groups.map((g) => (
            <div key={g} className="mt-14">
              <h2 className="label mb-2">{t(serviceGroups[g])}</h2>
              <ul className="border-t border-line">
                {services.filter((s) => s.group === g).map((s) => (
                  <ServiceRow key={s.slug} s={s} />
                ))}
              </ul>
            </div>
          ))}
          <div className="mt-12 grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
            <PriceNote />
            <Link to="/calculator" className="btn btn-secondary">
              {t(ui.cta.calc)} <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
