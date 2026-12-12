import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Box, CalendarCheck, Plus, Save, Trash2, X } from 'lucide-react'
import { useI18n } from '../i18n'
import { ui } from '../i18n/ui'
import { services, serviceGroups, lineForService } from '../data/services'
import { components, componentById, systems } from '../data/components'
import { serviceBySlug } from '../data/services'
import { useSeo } from '../lib/seo'
import { extras, quoteComponent, quoteService, type Quote } from '../lib/estimate'
import { sumRanges, vehicleFactors } from '../lib/pricing'
import { tengeRange, hoursText } from '../lib/format'
import { addToEstimate, bookingDraftStore, estimateStore, removeFromEstimate, vehicleStore, type EstimateItem } from '../lib/store'
import { composeMessage, openWhatsApp } from '../lib/contact'
import { track } from '../lib/analytics'
import { PageHead, PriceNote } from '../components/Page'
import { VehiclePicker, vehicleLabel } from '../components/VehiclePicker'
import { WaIcon } from '../components/Chrome'

const extraName = {
  diag: ['Диагностика перед ремонтом', 'Жөндеу алдындағы диагностика', 'Pre-repair diagnostics'],
  disposal: ['Утилизация старых деталей и жидкостей', 'Ескі бөлшектер мен сұйықтықтарды кәдеге жарату', 'Disposal of old parts and fluids'],
  wash: ['Мойка после ремонта', 'Жөндеуден кейінгі жуу', 'Wash after the repair'],
  consumables: ['Расходники: хомуты, герметик, очиститель', 'Шығын материалдары: қамыттар, герметик, тазартқыш', 'Consumables: clamps, sealant, cleaner'],
} as const

/** Плавно «докручивает» число до нового значения — только визуально, без задержки ввода */
function useAnimatedNumber(target: number) {
  const [val, setVal] = useState(target)
  const from = useRef(target)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return setVal(target)
    const start = performance.now()
    const a = from.current
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 450)
      const e = 1 - Math.pow(1 - p, 4)
      const v = a + (target - a) * e
      setVal(v)
      from.current = v
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target])
  return Math.round(val / 100) * 100
}

export default function Calculator() {
  const { t, tx, lang } = useI18n()
  const nav = useNavigate()
  useSeo(
    tx('Калькулятор стоимости ремонта', 'Жөндеу құнының калькуляторы', 'Repair cost calculator'),
    tx('Рассчитайте ориентировочную стоимость запчастей и работ для своего автомобиля. Оригинал или аналог, время ремонта.', 'Көлігіңізге арналған бөлшектер мен жұмыстардың бағдарлы құнын есептеңіз. Түпнұсқа немесе аналог, жөндеу уақыты.', 'Estimate parts and labour for your car. Original or aftermarket, and repair time.'),
  )
  const { v } = vehicleStore.use()
  const { items, saved } = estimateStore.use()
  const [addPart, setAddPart] = useState('')
  const [addService, setAddService] = useState('')
  const [savedMsg, setSavedMsg] = useState(false)
  const f = vehicleFactors(v)
  const car = vehicleLabel(v)

  type Line = { item: EstimateItem; name: string; q: Quote; note?: string }
  const lines: Line[] = items.flatMap((it): Line[] => {
    if (it.kind === 'part') {
      const c = componentById(it.id)
      if (!c) return []
      return [{ item: it, name: t(c.name), q: quoteComponent(c, v, it.variant), note: it.variant === 'original' ? t(ui.common.original) : t(ui.common.analog) }]
    }
    if (it.kind === 'service') {
      const s = serviceBySlug(it.id)
      if (!s) return []
      return [{ item: it, name: t(s.name), q: quoteService(s, v) }]
    }
    const e = extras.find((x) => x.id === it.id)
    if (!e) return []
    const p: [number, number] = [e.price, e.price]
    return [{ item: it, name: tx(extraName[e.id][0], extraName[e.id][1], extraName[e.id][2]), q: { parts: [0, 0], labor: p, total: p, hours: e.hours } }]
  })
  const parts = sumRanges(lines.map((l) => l.q.parts))
  const labor = sumRanges(lines.map((l) => l.q.labor))
  const total = sumRanges(lines.map((l) => l.q.total))
  const hours = Math.round(lines.reduce((s, l) => s + l.q.hours, 0) * 10) / 10
  const lo = useAnimatedNumber(total[0])
  const hi = useAnimatedNumber(total[1])

  // Расчёт уходит в линию детейлинга, только если все услуги в нём — детейлинг
  const svcIds = items.filter((i) => i.kind === 'service').map((i) => i.id)
  const waLine = svcIds.length && svcIds.every((id) => lineForService(id) === 'detailing') ? 'detailing' : 'oil'
  const has = (kind: EstimateItem['kind'], id: string) => items.some((i) => i.kind === kind && i.id === id)
  const toggleExtra = (id: string) => (has('extra', id) ? removeFromEstimate('extra', id) : addToEstimate({ kind: 'extra', id }))

  const message = composeMessage(`${t(ui.wa.hello)} ${tx('Прошу уточнить стоимость по расчёту с сайта.', 'Сайттағы есеп бойынша құнын нақтылауды сұраймын.', 'Please confirm the price of this estimate from your website.')}`, [
    [tx('Автомобиль', 'Көлік', 'Car'), car],
    ['VIN', v.vin],
    [tx('Позиции', 'Позициялар', 'Items'), lines.map((l) => `• ${l.name}${l.note ? ` (${l.note})` : ''}: ${tengeRange(l.q.total, lang)}`).join('\n')],
    [tx('Итого ориентировочно', 'Барлығы шамамен', 'Estimated total'), tengeRange(total, lang)],
    [tx('Время', 'Уақыты', 'Time'), hoursText(hours, lang)],
  ])

  const save = () => {
    estimateStore.set((s) => ({ ...s, saved: [{ id: String(Date.now()), at: new Date().toISOString(), vehicle: v, items, total }, ...s.saved].slice(0, 5) }))
    setSavedMsg(true)
    setTimeout(() => setSavedMsg(false), 2500)
  }
  const book = () => {
    const firstService = items.find((i) => i.kind === 'service')?.id ?? 'computer-diagnostics'
    bookingDraftStore.set((d) => ({
      ...d,
      service: firstService,
      parts: items.filter((i) => i.kind === 'part').map((i) => i.id),
      estimate: `${tengeRange(total, lang)} (${tx('калькулятор', 'калькулятор', 'calculator')})`,
    }))
    track('booking_open', { source: 'calculator' })
    nav('/booking')
  }

  return (
    <>
      <PageHead
        title={tx('Калькулятор стоимости', 'Құн калькуляторы', 'Cost calculator')}
        label={t(ui.nav.prices)}
        lead={tx('Выберите автомобиль, работы и запчасти — посчитаем вилку цен и время. Детали можно добавить и из 3D-модели.', 'Көлікті, жұмыстар мен бөлшектерді таңдаңыз — баға ауқымы мен уақытты есептейміз. Бөлшектерді 3D-модельден де қосуға болады.', 'Choose the car, the work and the parts; we calculate the price range and time. You can also add parts from the 3D model.')}
      />
      <section className="section !pt-10">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_400px] lg:gap-14">
          <div className="grid content-start gap-12">
            <div>
              <h2 className="mb-5 text-[1.35rem]">1. {tx('Автомобиль', 'Көлік', 'Car')}</h2>
              <VehiclePicker showVin />
              {!f.known && <p className="mt-3 text-[13px] text-dim">{tx('Без выбранной марки считаем по базовым ценам массового сегмента.', 'Марка таңдалмаса, жаппай сегменттің базалық бағалары бойынша есептейміз.', 'Without a make we use base prices for mainstream cars.')}</p>}
            </div>

            <div>
              <h2 className="mb-5 text-[1.35rem]">2. {tx('Работы и запчасти', 'Жұмыстар мен бөлшектер', 'Work and parts')}</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="field">
                  <span>{tx('Добавить услугу', 'Қызмет қосу', 'Add a service')}</span>
                  <div className="flex gap-2">
                    <select className="input" value={addService} onChange={(e) => setAddService(e.target.value)}>
                      <option value="">—</option>
                      {(Object.keys(serviceGroups) as (keyof typeof serviceGroups)[]).map((g) => (
                        <optgroup key={g} label={t(serviceGroups[g])}>
                          {services
                            .filter((s) => s.group === g)
                            .map((s) => (
                              <option key={s.slug} value={s.slug} disabled={has('service', s.slug)}>
                                {t(s.name)}
                              </option>
                            ))}
                        </optgroup>
                      ))}
                    </select>
                    <button type="button" className="btn btn-secondary !px-4" disabled={!addService} aria-label={tx('Добавить услугу', 'Қызмет қосу', 'Add a service')} onClick={() => (addToEstimate({ kind: 'service', id: addService }), setAddService(''))}>
                      <Plus size={18} aria-hidden="true" />
                    </button>
                  </div>
                </label>
                <label className="field">
                  <span>{tx('Добавить запчасть с заменой', 'Ауыстыруымен бөлшек қосу', 'Add a part with fitting')}</span>
                  <div className="flex gap-2">
                    <select className="input" value={addPart} onChange={(e) => setAddPart(e.target.value)}>
                      <option value="">—</option>
                      {systems.map((sys) => (
                        <optgroup key={sys.id} label={t(sys.name)}>
                          {components
                            .filter((c) => c.system === sys.id && !(v.engine === 'ev' && c.notForEv))
                            .map((c) => (
                              <option key={c.id} value={c.id} disabled={has('part', c.id)}>
                                {t(c.name)}
                              </option>
                            ))}
                        </optgroup>
                      ))}
                    </select>
                    <button type="button" className="btn btn-secondary !px-4" disabled={!addPart} aria-label={tx('Добавить запчасть', 'Бөлшек қосу', 'Add a part')} onClick={() => (addToEstimate({ kind: 'part', id: addPart, variant: 'analog' }), setAddPart(''))}>
                      <Plus size={18} aria-hidden="true" />
                    </button>
                  </div>
                </label>
              </div>
              <Link to="/explorer" className="link mt-4 inline-flex min-h-11 items-center gap-2 text-[14px] font-semibold text-metal">
                <Box size={16} aria-hidden="true" /> {tx('Выбрать детали на 3D-модели', '3D-модельден бөлшектерді таңдау', 'Pick parts on the 3D model')}
              </Link>

              {lines.filter((l) => l.item.kind !== 'extra').length > 0 ? (
                <ul className="mt-6 divide-y divide-line border-y border-line">
                  {lines
                    .filter((l) => l.item.kind !== 'extra')
                    .map((l) => (
                      <li key={l.item.kind + l.item.id} className="grid gap-3 py-5 sm:grid-cols-[1fr_auto_auto] sm:items-center sm:gap-6">
                        <div>
                          <p className="font-medium">{l.name}</p>
                          <p className="num mt-1 text-[13px] text-dim">
                            {l.item.kind === 'part' && <>{t(ui.common.parts)} {tengeRange(l.q.parts, lang)} · </>}
                            {t(ui.common.labor)} {tengeRange(l.q.labor, lang)} · {hoursText(l.q.hours, lang)}
                          </p>
                        </div>
                        {l.item.kind === 'part' ? (
                          <div className="flex rounded-full border border-line p-1" role="radiogroup" aria-label={l.name}>
                            {(['original', 'analog'] as const).map((variant) => (
                              <button
                                key={variant}
                                type="button"
                                role="radio"
                                aria-checked={(l.item as { variant: string }).variant === variant}
                                onClick={() => addToEstimate({ kind: 'part', id: l.item.id, variant })}
                                className="min-h-9 rounded-full px-3 text-[13px] font-semibold text-muted transition aria-checked:bg-fg aria-checked:text-ink"
                              >
                                {variant === 'original' ? t(ui.common.original) : t(ui.common.analog)}
                              </button>
                            ))}
                          </div>
                        ) : (
                          <span />
                        )}
                        <div className="flex items-center justify-between gap-4 sm:justify-end">
                          <span className="num font-semibold">{tengeRange(l.q.total, lang)}</span>
                          <button type="button" onClick={() => removeFromEstimate(l.item.kind, l.item.id)} className="grid size-10 place-items-center rounded-full text-dim transition hover:bg-steel hover:text-fg" aria-label={`${tx('Убрать', 'Алып тастау', 'Remove')}: ${l.name}`}>
                            <X size={17} aria-hidden="true" />
                          </button>
                        </div>
                      </li>
                    ))}
                </ul>
              ) : (
                <p className="mt-6 rounded-md border border-dashed border-line-strong p-6 text-[15px] text-muted">
                  {tx('Пока пусто. Добавьте услугу или деталь — расчёт появится справа.', 'Әзірге бос. Қызмет немесе бөлшек қосыңыз — есеп оң жақта пайда болады.', 'Nothing yet. Add a service or a part and the estimate appears alongside.')}
                </p>
              )}
            </div>

            <div>
              <h2 className="mb-5 text-[1.35rem]">3. {tx('Дополнительно', 'Қосымша', 'Extras')}</h2>
              <div className="grid gap-2 sm:grid-cols-2">
                {extras.map((e) => (
                  <label key={e.id} className={`flex min-h-14 cursor-pointer items-center gap-3 rounded-md border px-4 py-3 text-[15px] transition ${has('extra', e.id) ? 'border-signal bg-signal/10' : 'border-line hover:border-line-strong'}`}>
                    <input type="checkbox" checked={has('extra', e.id)} onChange={() => toggleExtra(e.id)} className="size-4 accent-[#ff5b1f]" />
                    <span className="flex-1">{tx(extraName[e.id][0], extraName[e.id][1], extraName[e.id][2])}</span>
                    <span className="num text-[14px] text-muted">{tengeRange([e.price, e.price], lang)}</span>
                  </label>
                ))}
              </div>
            </div>

            {saved.length > 0 && (
              <div>
                <h2 className="mb-4 text-[1.1rem]">{tx('Сохранённые расчёты', 'Сақталған есептер', 'Saved estimates')}</h2>
                <ul className="grid gap-2">
                  {saved.map((s) => (
                    <li key={s.id} className="flex flex-wrap items-center gap-x-5 gap-y-2 rounded-md border border-line px-4 py-3 text-[14px]">
                      <span className="text-dim">{new Date(s.at).toLocaleString(lang === 'kk' ? 'kk-KZ' : lang === 'en' ? 'en-GB' : 'ru-RU', { dateStyle: 'short', timeStyle: 'short' })}</span>
                      <span className="flex-1">{vehicleLabel(s.vehicle) || '—'} · {s.items.length} {tx('поз.', 'поз.', 'items')}</span>
                      <span className="num font-semibold">{tengeRange(s.total, lang)}</span>
                      <button type="button" className="link min-h-10 font-semibold text-signal" onClick={() => (vehicleStore.set({ v: s.vehicle }), estimateStore.set((x) => ({ ...x, items: s.items })))}>
                        {tx('Открыть', 'Ашу', 'Open')}
                      </button>
                      <button type="button" className="grid size-10 place-items-center rounded-full text-dim hover:bg-steel hover:text-fg" aria-label={tx('Удалить расчёт', 'Есепті жою', 'Delete estimate')} onClick={() => estimateStore.set((x) => ({ ...x, saved: x.saved.filter((y) => y.id !== s.id) }))}>
                        <Trash2 size={16} aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="panel grid gap-6 p-6" aria-live="polite">
              <div>
                <p className="label mb-2">{tx('Итого ориентировочно', 'Барлығы шамамен', 'Estimated total')}</p>
                <p className="num font-display text-[clamp(1.7rem,3vw,2.3rem)] font-medium leading-tight">{lines.length ? tengeRange([lo, hi], lang) : '—'}</p>
                {car && <p className="mt-1 text-[14px] text-muted">{car}</p>}
              </div>
              <dl className="grid gap-2 border-y border-line py-4 text-[15px]">
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">{t(ui.common.parts)}</dt>
                  <dd className="num">{tengeRange(parts, lang)}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">{tx('Работа и доп. услуги', 'Жұмыс және қосымша қызметтер', 'Labour and extras')}</dt>
                  <dd className="num">{tengeRange(labor, lang)}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">{t(ui.common.time)}</dt>
                  <dd className="num">≈ {hoursText(hours, lang)}</dd>
                </div>
              </dl>
              <p className="rounded-md border border-warn/30 bg-warn/[0.05] p-3 text-[13px] leading-relaxed text-warn/90">{t(ui.common.finalPrice)}</p>
              <div className="grid gap-2">
                <button type="button" className="btn btn-primary" onClick={book} disabled={!lines.length}>
                  <CalendarCheck size={17} aria-hidden="true" /> {t(ui.cta.bookShort)}
                </button>
                <button type="button" className="btn btn-wa" disabled={!lines.length} onClick={() => openWhatsApp(message, 'calculator', waLine)}>
                  <WaIcon /> {tx('Отправить расчёт в WhatsApp', 'Есепті WhatsApp-қа жіберу', 'Send estimate on WhatsApp')}
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <button type="button" className="btn btn-secondary btn-sm" disabled={!lines.length} onClick={save}>
                    <Save size={15} aria-hidden="true" /> {savedMsg ? tx('Сохранено', 'Сақталды', 'Saved') : tx('Сохранить', 'Сақтау', 'Save')}
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => openWhatsApp(composeMessage(`${t(ui.wa.hello)} ${tx('Хочу задать вопрос мастеру по расчёту.', 'Есеп бойынша шеберге сұрақ қойғым келеді.', 'I have a question for a technician about my estimate.')}`, [[tx('Автомобиль', 'Көлік', 'Car'), car], [tx('Позиции', 'Позициялар', 'Items'), lines.map((l) => l.name).join(', ')]]), 'calculator-master', waLine)}
                  >
                    {tx('Спросить мастера', 'Шеберден сұрау', 'Ask a technician')}
                  </button>
                </div>
                {items.length > 0 && (
                  <button type="button" className="btn btn-quiet btn-sm text-dim" onClick={() => estimateStore.set((s) => ({ ...s, items: [] }))}>
                    {tx('Очистить расчёт', 'Есепті тазалау', 'Clear estimate')}
                  </button>
                )}
              </div>
              <PriceNote />
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
