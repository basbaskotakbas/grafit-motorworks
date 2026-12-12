import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AlertTriangle, CalendarCheck, Calculator, Check, Search, X } from 'lucide-react'
import { useI18n } from '../i18n'
import { ui } from '../i18n/ui'
import { componentById, systems } from '../data/components'
import { Img } from '../components/Img'
import { WaIcon } from '../components/Chrome'
import { vehicleLabel } from '../components/VehiclePicker'
import { quoteComponent } from '../lib/estimate'
import { tengeRange, hoursText } from '../lib/format'
import { addToEstimate, bookingDraftStore, estimateStore, vehicleStore } from '../lib/store'
import { composeMessage, openWhatsApp } from '../lib/contact'
import { track } from '../lib/analytics'
import { closePart, explorerStore } from './state'

export function PartSheet() {
  const { t, tl, tx, lang } = useI18n()
  const id = explorerStore.use((s) => s.selected)
  const { v } = vehicleStore.use()
  const items = estimateStore.use((s) => s.items)
  const [variant, setVariant] = useState<'original' | 'analog'>('original')
  const navigate = useNavigate()
  const panel = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!id) return
    panel.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closePart()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [id])

  const c = id ? componentById(id) : null
  if (!c) return null
  const q = quoteComponent(c, v, variant)
  const qo = quoteComponent(c, v, 'original')
  const qa = quoteComponent(c, v, 'analog')
  const sys = systems.find((s) => s.id === c.system)!
  const car = vehicleLabel(v)
  const inCalc = items.some((i) => i.kind === 'part' && i.id === c.id)
  const evNA = v.engine === 'ev' && c.notForEv

  const waText = (intro: string) =>
    composeMessage(`${t(ui.wa.hello)} ${intro}`, [
      [tx('Деталь', 'Бөлшек', 'Part'), t(c.name)],
      [tx('Автомобиль', 'Көлік', 'Car'), car || null],
      ['VIN', v.vin || null],
      [tx('Вариант', 'Нұсқа', 'Option'), t(variant === 'original' ? ui.common.original : ui.common.analog)],
      [tx('Предварительная стоимость', 'Алдын ала құны', 'Preliminary cost'), tengeRange(q.total, lang)],
    ])

  const Block = ({ title, list }: { title: string; list: string[] }) => (
    <div>
      <h3 className="label mb-2">{title}</h3>
      <ul className="grid gap-1.5 text-[14px] text-metal">
        {list.map((x) => (
          <li key={x} className="flex gap-2">
            <span className="mt-2 size-1 shrink-0 rounded-full bg-dim" aria-hidden="true" />
            {x}
          </li>
        ))}
      </ul>
    </div>
  )

  return (
    <>
      <div className="fixed inset-0 z-[55] bg-black/50 lg:hidden" onClick={closePart} aria-hidden="true" />
      <aside
        ref={panel}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="part-title"
        className="fixed inset-x-0 bottom-0 z-[56] flex max-h-[90dvh] flex-col overflow-hidden rounded-t-[14px] border border-line-strong bg-graphite outline-none [animation:sheet-up_.4s_var(--ease-out-quart)] lg:inset-x-auto lg:bottom-4 lg:right-4 lg:top-[84px] lg:max-h-none lg:w-[440px] lg:rounded-[12px] lg:[animation:panel-in_.4s_var(--ease-out-quart)]"
      >
        <div className="mx-auto mt-2 h-1 w-10 rounded-full bg-line-strong lg:hidden" aria-hidden="true" />
        <header className="flex items-start gap-3 border-b border-line p-5">
          <div className="mr-auto">
            <p className="label mb-1.5 flex items-center gap-2" style={{ color: sys.color }}>
              <span className="size-2 rounded-full" style={{ background: sys.color }} aria-hidden="true" />
              {t(sys.name)}
            </p>
            <h2 id="part-title" className="text-[1.45rem]">
              {t(c.name)}
            </h2>
          </div>
          <button type="button" onClick={closePart} className="grid size-11 shrink-0 place-items-center rounded-full border border-line hover:border-fg" aria-label={t(ui.nav.close)}>
            <X size={18} aria-hidden="true" />
          </button>
        </header>

        <div className="grid flex-1 auto-rows-max content-start gap-6 overflow-y-auto overscroll-contain p-5">
          <div className="frame aspect-[16/9]">
            <Img k={c.photo} sizes="440px" />
          </div>
          <p className="text-[15px] leading-relaxed">{t(c.purpose)}</p>

          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-line bg-line text-[13px]">
            <div className="bg-graphite p-3">
              <dt className="text-dim">{tx('Расположение', 'Орналасуы', 'Location')}</dt>
              <dd className="mt-1 text-fg">{t(c.location)}</dd>
            </div>
            <div className="bg-graphite p-3">
              <dt className="text-dim">{tx('Время ремонта', 'Жөндеу уақыты', 'Repair time')}</dt>
              <dd className="mt-1 text-fg">~ {hoursText(q.hours, lang)}</dd>
            </div>
          </dl>

          {evNA && (
            <p className="flex gap-2 rounded-md border border-warn/40 p-3 text-[13px] text-warn">
              <AlertTriangle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
              {tx('Эта деталь не применяется на электромобилях.', 'Бұл бөлшек электромобильдерде қолданылмайды.', 'This part does not apply to electric cars.')}
            </p>
          )}

          <Block title={tx('Характеристики', 'Сипаттамалары', 'Key specs')} list={tl(c.specs)} />
          <Block title={tx('Распространённые неисправности', 'Жиі кездесетін ақаулар', 'Common faults')} list={tl(c.failures)} />
          <Block title={tx('Признаки износа', 'Тозу белгілері', 'Signs of wear')} list={tl(c.wear)} />
          <div>
            <h3 className="label mb-2">{tx('Последствия неисправности', 'Ақаудың салдары', 'If left unfixed')}</h3>
            <p className={`text-[14px] ${c.critical ? 'text-[#ff8a7a]' : 'text-metal'}`}>{t(c.consequences)}</p>
          </div>
          <div>
            <h3 className="label mb-2">{tx('Рекомендуемое обслуживание', 'Ұсынылатын қызмет көрсету', 'Recommended maintenance')}</h3>
            <p className="text-[14px] text-metal">{t(c.maintenance)}</p>
          </div>

          {/* Стоимость */}
          <div className="grid gap-4 rounded-md border border-line-strong bg-ink p-4">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-sans text-[15px] font-semibold tracking-normal">{tx('Предварительная стоимость', 'Алдын ала құны', 'Preliminary cost')}</h3>
              <span className="tag tag-demo">{t(ui.common.demo)}</span>
            </div>
            <div role="radiogroup" aria-label={tx('Вариант детали', 'Бөлшек нұсқасы', 'Part option')} className="grid grid-cols-2 gap-2">
              {(['original', 'analog'] as const).map((k) => (
                <button key={k} type="button" role="radio" aria-checked={variant === k} onClick={() => setVariant(k)} className={`grid min-h-14 gap-0.5 rounded-md border p-2.5 text-left transition ${variant === k ? 'border-signal bg-signal/10' : 'border-line hover:border-line-strong'}`}>
                  <span className="text-[13px] font-semibold">{t(k === 'original' ? ui.common.original : ui.common.analog)}</span>
                  <span className="num text-[12px] text-muted">{tengeRange((k === 'original' ? qo : qa).parts, lang)}</span>
                </button>
              ))}
            </div>
            <dl className="grid gap-1.5 text-[14px]">
              <div className="flex justify-between gap-4"><dt className="text-muted">{t(ui.common.parts)}</dt><dd className="num">{tengeRange(q.parts, lang)}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-muted">{tx('Работа по замене', 'Ауыстыру жұмысы', 'Replacement labour')}</dt><dd className="num">{tengeRange(q.labor, lang)}</dd></div>
              <div className="mt-1 flex justify-between gap-4 border-t border-line pt-2 text-[16px] font-semibold"><dt>{t(ui.common.total)}</dt><dd className="num text-signal">{tengeRange(q.total, lang)}</dd></div>
            </dl>
            <p className="text-[12px] leading-relaxed text-dim">
              {car
                ? `${tx('Совместимость и цена рассчитаны для', 'Үйлесімділік пен баға мына көлік үшін есептелген', 'Fit and price estimated for')}: ${car}. `
                : tx('Выберите автомобиль, чтобы пересчитать цену под марку, год и двигатель. ', 'Бағаны марка, жыл және қозғалтқыш бойынша қайта есептеу үшін көлікті таңдаңыз. ', 'Choose your car to recalculate for make, year and engine. ')}
              {tx('Точную применяемость мастер проверит по VIN.', 'Нақты сәйкестікті шебер VIN бойынша тексереді.', 'A technician confirms the exact fit by VIN.')} {t(ui.common.finalPrice)}
            </p>
          </div>
        </div>

        <footer className="grid gap-2 border-t border-line p-4" style={{ paddingBottom: 'max(16px, env(safe-area-inset-bottom))' }}>
          <button
            type="button"
            className="btn btn-primary w-full"
            onClick={() => {
              bookingDraftStore.set((d) => ({ ...d, service: 'computer-diagnostics', parts: [...new Set([...d.parts, c.id])], estimate: tengeRange(q.total, lang) }))
              track('booking_open', { source: '3d', part: c.id })
              closePart()
              navigate('/booking')
            }}
          >
            <CalendarCheck size={17} aria-hidden="true" /> {t(ui.cta.bookDiag)}
          </button>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                addToEstimate({ kind: 'part', id: c.id, variant })
                track('calculator_use', { source: '3d', part: c.id })
              }}
            >
              {inCalc ? <Check size={16} aria-hidden="true" /> : <Calculator size={16} aria-hidden="true" />}
              {inCalc ? tx('В расчёте', 'Есепте', 'In estimate') : t(ui.cta.addToCalc)}
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                closePart()
                navigate(`/parts?cat=${c.catalog}`)
              }}
            >
              <Search size={16} aria-hidden="true" /> {t(ui.cta.findInCatalog)}
            </button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => openWhatsApp(waText(tx('Хочу уточнить стоимость.', 'Құнын нақтылағым келеді.', 'I would like to confirm the price.')), '3d-clarify')}>
              {t(ui.cta.clarify)}
            </button>
            <button type="button" className="btn btn-wa btn-sm" onClick={() => openWhatsApp(waText(tx('Вопрос мастеру по детали.', 'Бөлшек бойынша шеберге сұрақ.', 'A question for a technician about a part.')), '3d-master')}>
              <WaIcon size={16} /> {tx('Спросить мастера', 'Шеберден сұрау', 'Ask a technician')}
            </button>
          </div>
        </footer>
      </aside>
    </>
  )
}
