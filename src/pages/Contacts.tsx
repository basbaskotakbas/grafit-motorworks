import { useState } from 'react'
import { AtSign, Mail, MapPin, Phone } from 'lucide-react'
import { useI18n } from '../i18n'
import { ui } from '../i18n/ui'
import { company, isPhoneConfigured, type LineId } from '../config/company'
import { useSeo } from '../lib/seo'
import { callPhone, mapsRouteUrl, openWhatsApp, twoGisUrl } from '../lib/contact'
import { PageHead } from '../components/Page'
import { OpenStatus } from '../components/OpenStatus'
import { WaIcon, useConsultMessage } from '../components/Chrome'

const DAYS = [
  ['Понедельник', 'Дүйсенбі', 'Monday'],
  ['Вторник', 'Сейсенбі', 'Tuesday'],
  ['Среда', 'Сәрсенбі', 'Wednesday'],
  ['Четверг', 'Бейсенбі', 'Thursday'],
  ['Пятница', 'Жұма', 'Friday'],
  ['Суббота', 'Сенбі', 'Saturday'],
  ['Воскресенье', 'Жексенбі', 'Sunday'],
] as const

export default function Contacts() {
  const { t, tx } = useI18n()
  const msg = useConsultMessage()
  const [map, setMap] = useState(false)
  useSeo(tx('Контакты и адрес автосервиса', 'Автосервистің байланыстары мен мекенжайы', 'Contacts and address'), tx('Kaskad PRO, Шымкент, ул. Байтерекова, 724. Пн–Сб 10:00–18:00. Замена масла: +7 701 541 55 45, детейлинг: +7 701 101 01 55. Маршрут в Google Maps или 2GIS.', 'Kaskad PRO, Шымкент, Байтереков к-сі, 724. Дс–Сн 10:00–18:00. Май ауыстыру: +7 701 541 55 45, детейлинг: +7 701 101 01 55. Google Maps немесе 2GIS-те бағыт.', 'Kaskad PRO, 724 Baiterekov St, Shymkent. Mon–Sat 10:00–18:00. Oil change: +7 701 541 55 45, detailing: +7 701 101 01 55. Directions in Google Maps or 2GIS.'))
  return (
    <>
      <PageHead title={t(ui.nav.contacts)} label={t(company.city)} />
      <section className="section !pt-10">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-14">
          <div className="grid content-start gap-8">
            <OpenStatus />
            <div className="grid gap-5 text-[16px]">
              <p className="flex gap-3">
                <MapPin size={20} className="mt-0.5 shrink-0 text-signal" aria-hidden="true" />
                <span className="grid gap-1">
                  {t(company.address)}
                  <span className="text-[14px] text-muted">{t(company.landmark)}</span>
                </span>
              </p>
              {(Object.keys(company.lines) as LineId[]).map((id) => {
                const ln = company.lines[id]
                return (
                  <div key={id} className="flex gap-3">
                    <Phone size={20} className="mt-0.5 shrink-0 text-signal" aria-hidden="true" />
                    <div className="grid gap-1">
                      <span className="text-[13px] text-dim">{t(ln.label)} · {tx('телефон и WhatsApp', 'телефон және WhatsApp', 'phone and WhatsApp')}</span>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                        {isPhoneConfigured(id) ? (
                          <a href={`tel:${ln.phone}`} className="link num" onClick={(e) => (e.preventDefault(), callPhone('contacts', id))}>{ln.phoneDisplay}</a>
                        ) : (
                          <span className="text-muted">{t(ui.wa.phoneNotSet)}</span>
                        )}
                        <button type="button" className="btn btn-wa btn-sm" onClick={() => openWhatsApp(msg, `contacts-${id}`, id)}><WaIcon size={15} /> WhatsApp</button>
                      </div>
                    </div>
                  </div>
                )
              })}
              <p className="flex gap-3"><Mail size={20} className="mt-0.5 shrink-0 text-signal" aria-hidden="true" /><a href={`mailto:${company.email}`} className="link">{company.email}</a></p>
              <div className="flex gap-3">
                <AtSign size={20} className="mt-0.5 shrink-0 text-signal" aria-hidden="true" />
                <div className="flex flex-wrap gap-x-4 gap-y-1">
                  {company.instagram.map((ig) => (
                    <a key={ig.url} href={ig.url} target="_blank" rel="noopener noreferrer" className="link">{ig.handle}</a>
                  ))}
                </div>
              </div>
            </div>
            <dl className="grid gap-0 border-t border-line text-[15px]">
              {DAYS.map((d, i) => {
                const h = company.hours[(i + 1) % 7]
                return (
                  <div key={i} className="flex justify-between gap-4 border-b border-line py-2.5">
                    <dt className="text-muted">{tx(d[0], d[1], d[2])}</dt>
                    <dd className="num">{h ? `${h.open} – ${h.close}` : t(ui.common.closed)}</dd>
                  </div>
                )
              })}
            </dl>
            <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
              <a href={mapsRouteUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">{t(ui.cta.route)}</a>
              <a href={twoGisUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">2GIS</a>
            </div>
            <p className="text-[13px] text-dim">{t(company.payment)}</p>
          </div>
          <div className="relative min-h-[420px] overflow-hidden rounded-md border border-line bg-graphite">
            {map ? (
              <iframe title={tx('Карта', 'Карта', 'Map')} src={`https://www.google.com/maps?q=${encodeURIComponent(company.mapQuery)}&output=embed`} className="absolute inset-0 h-full w-full border-0 grayscale-[.6] invert-[.9] hue-rotate-180" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            ) : (
              <div className="blueprint absolute inset-0 grid place-items-center p-8 text-center">
                <div className="grid justify-items-center gap-4">
                  <MapPin size={36} className="text-signal" aria-hidden="true" />
                  <p className="max-w-sm text-[14px] text-muted">{tx('Карта Google загружается только по вашему запросу — так страница открывается быстрее, а Google не получает данные без вашего действия.', 'Google картасы тек сіздің сұрауыңыз бойынша жүктеледі — осылайша бет жылдам ашылады, ал Google сіздің әрекетіңізсіз деректер алмайды.', 'The Google map loads only when you ask, so the page opens faster and Google gets no data until you act.')}</p>
                  <button type="button" className="btn btn-secondary" onClick={() => setMap(true)}>{tx('Показать карту', 'Картаны көрсету', 'Show map')}</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
