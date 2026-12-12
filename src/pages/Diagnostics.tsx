import { useMemo } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { AlertTriangle, Box, CalendarCheck } from 'lucide-react'
import { useI18n } from '../i18n'
import { ui } from '../i18n/ui'
import { symptoms } from '../data/symptoms'
import { componentById, systems } from '../data/components'
import { serviceBySlug } from '../data/services'
import { useSeo } from '../lib/seo'
import { sumRanges } from '../lib/pricing'
import { tengeRange } from '../lib/format'
import { bookingDraftStore, vehicleStore } from '../lib/store'
import { composeMessage, openWhatsApp } from '../lib/contact'
import { track } from '../lib/analytics'
import { PageHead } from '../components/Page'
import { WaIcon } from '../components/Chrome'
import { vehicleLabel } from '../components/VehiclePicker'

export default function Diagnostics() {
  const { t, tl, tx, lang } = useI18n()
  const nav = useNavigate()
  useSeo(
    tx('Онлайн-помощник по симптомам неисправностей', 'Ақау белгілері бойынша онлайн-көмекші', 'Online symptom checker'),
    tx('Выберите симптомы — покажем возможные причины, связанные узлы и стоимость проверки. Подсказка, а не диагноз.', 'Белгілерді таңдаңыз — ықтимал себептерін, байланысты түйіндерді және тексеру құнын көрсетеміз. Бұл кеңес, диагноз емес.', 'Pick symptoms to see possible causes, related parts and the cost of a check. Guidance, not a diagnosis.'),
  )
  const [params, setParams] = useSearchParams()
  const selected = (params.get('s') ?? '').split(',').filter((id) => symptoms.some((s) => s.id === id))
  const { v } = vehicleStore.use()
  const toggle = (id: string) => {
    const next = selected.includes(id) ? selected.filter((x) => x !== id) : [...selected, id]
    if (!selected.includes(id)) track('symptom_select', { symptom: id })
    setParams(next.length ? { s: next.join(',') } : {}, { replace: true, preventScrollReset: true })
  }
  const picked = symptoms.filter((s) => selected.includes(s.id))
  const danger = picked.some((s) => s.danger)
  const parts = useMemo(() => [...new Set(picked.flatMap((s) => s.parts))], [picked])
  const sys = [...new Set(picked.flatMap((s) => s.systems))]
  const check: [number, number] = picked.length ? [Math.max(...picked.map((s) => s.check[0])), sumRanges(picked.map((s) => s.check))[1]] : [0, 0]
  const services = [...new Set(picked.map((s) => s.service))].map(serviceBySlug).filter(Boolean)
  const problem = picked.map((s) => t(s.name)).join('; ')

  const book = () => {
    bookingDraftStore.set((d) => ({ ...d, service: services[0]?.slug ?? 'computer-diagnostics', problem, parts, estimate: `${tx('проверка', 'тексеру', 'check')} ${tengeRange(check, lang)}` }))
    nav('/booking')
  }

  return (
    <>
      <PageHead
        title={tx('Что беспокоит ваш автомобиль?', 'Көлігіңізді не мазалайды?', 'What is bothering your car?')}
        label={t(ui.nav.diagnostics)}
        lead={tx('Отметьте один или несколько симптомов. Покажем, что это может быть, какие узлы проверить и сколько стоит проверка.', 'Бір немесе бірнеше белгіні белгілеңіз. Бұл не болуы мүмкін екенін, қандай түйіндерді тексеру керегін және тексеру қанша тұратынын көрсетеміз.', 'Tick one or more symptoms. We show what it might be, which parts to check and what the check costs.')}
      />
      <section className="section !pt-10">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
          <fieldset>
            <legend className="label mb-5">{tx('Симптомы', 'Белгілер', 'Symptoms')}</legend>
            <div className="flex flex-wrap gap-2.5">
              {symptoms.map((s) => (
                <button key={s.id} type="button" aria-pressed={selected.includes(s.id)} onClick={() => toggle(s.id)} className="chip !min-h-12 !px-5 !text-[15px]">
                  {s.danger && <AlertTriangle size={15} className="text-warn" aria-hidden="true" />}
                  {t(s.name)}
                </button>
              ))}
            </div>
            <p className="mt-8 border-l-2 border-line-strong pl-4 text-[14px] leading-relaxed text-muted">
              {tx('Это автоматическая подсказка, а не диагноз. Точную причину определяет мастер при осмотре и диагностике автомобиля.', 'Бұл автоматты кеңес, диагноз емес. Нақты себебін шебер көлікті тексеру және диагностика кезінде анықтайды.', 'This is automated guidance, not a diagnosis. A technician finds the real cause by inspecting and testing the car.')}
            </p>
          </fieldset>

          <div aria-live="polite">
            {!picked.length ? (
              <div className="grid min-h-72 place-items-center rounded-md border border-dashed border-line-strong p-8 text-center text-muted">
                {tx('Выберите симптом слева — здесь появится подсказка.', 'Сол жақтан белгіні таңдаңыз — мұнда кеңес пайда болады.', 'Pick a symptom and the guidance appears here.')}
              </div>
            ) : (
              <div className="panel grid gap-8 p-6 md:p-8">
                {danger && (
                  <div className="flex gap-3 rounded-md border border-danger/50 bg-danger/10 p-4 text-[15px] leading-relaxed text-[#ffb4a8]" role="alert">
                    <AlertTriangle size={20} className="mt-0.5 shrink-0" aria-hidden="true" />
                    <p>
                      <b>{tx('Возможна угроза безопасности.', 'Қауіпсіздікке қатер болуы мүмкін.', 'This may be a safety risk.')}</b>{' '}
                      {tx('Не продолжайте движение, если есть сомнения. Лучше вызвать эвакуатор или связаться с мастером.', 'Күмән болса, жүрісті жалғастырмаңыз. Эвакуатор шақырған немесе шебермен байланысқан дұрыс.', 'Do not keep driving if in doubt. Call a tow truck or talk to a technician first.')}
                    </p>
                  </div>
                )}
                {picked.map((s) => (
                  <div key={s.id} className="grid gap-3 border-b border-line pb-6 last:border-0 last:pb-0">
                    <h2 className="text-[1.25rem]">{t(s.name)}</h2>
                    <div>
                      <p className="label mb-2">{tx('Возможные причины', 'Ықтимал себептер', 'Possible causes')}</p>
                      <ul className="grid gap-1.5 text-[15px] text-metal">
                        {tl(s.causes).map((c) => (
                          <li key={c} className="flex gap-2">
                            <span className="text-signal" aria-hidden="true">•</span>
                            {c}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <p className="text-[14px] text-muted">
                      <span className="text-dim">{tx('Рекомендуемая диагностика', 'Ұсынылатын диагностика', 'Recommended check')}: </span>
                      {t(s.diagnostics)}
                    </p>
                  </div>
                ))}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="label mb-2">{tx('Системы', 'Жүйелер', 'Systems')}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {sys.map((id) => {
                        const x = systems.find((y) => y.id === id)!
                        return (
                          <Link key={id} to={`/explorer?system=${id}`} className="tag min-h-8 hover:text-fg">
                            <span className="size-2 rounded-full" style={{ background: x.color }} aria-hidden="true" />
                            {t(x.name)}
                          </Link>
                        )
                      })}
                    </div>
                  </div>
                  <div>
                    <p className="label mb-2">{tx('Стоимость проверки', 'Тексеру құны', 'Cost of the check')}</p>
                    <p className="num font-display text-[1.6rem] font-medium text-signal">{tengeRange(check, lang)}</p>
                  </div>
                </div>
                <div>
                  <p className="label mb-2">{tx('Связанные детали на 3D-модели', '3D-модельдегі байланысты бөлшектер', 'Related parts on the 3D model')}</p>
                  <div className="flex flex-wrap gap-2">
                    {parts.map((id) => (
                      <Link key={id} to={`/explorer?part=${id}`} className="chip">
                        <Box size={14} aria-hidden="true" /> {t(componentById(id)!.name)}
                      </Link>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col gap-2 border-t border-line pt-6 sm:flex-row sm:flex-wrap">
                  <button type="button" className="btn btn-primary" onClick={book}>
                    <CalendarCheck size={17} aria-hidden="true" /> {tx('Записаться на диагностику', 'Диагностикаға жазылу', 'Book diagnostics')}
                  </button>
                  <button
                    type="button"
                    className="btn btn-wa"
                    onClick={() =>
                      openWhatsApp(
                        composeMessage(`${t(ui.wa.hello)} ${tx('Хочу проконсультироваться по симптомам.', 'Белгілер бойынша кеңес алғым келеді.', 'I would like advice about these symptoms.')}`, [
                          [tx('Автомобиль', 'Көлік', 'Car'), vehicleLabel(v)],
                          [tx('Симптомы', 'Белгілер', 'Symptoms'), problem],
                        ]),
                        'diagnostics',
                      )
                    }
                  >
                    <WaIcon /> {tx('Спросить мастера', 'Шеберден сұрау', 'Ask a technician')}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
