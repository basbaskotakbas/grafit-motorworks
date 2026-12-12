import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Box, Car, Eye, Info, Layers, RotateCcw, ScanLine, Wrench } from 'lucide-react'
import { useI18n } from '../i18n'
import { ui } from '../i18n/ui'
import { componentById, systems, type SystemId } from '../data/components'
import { useSeo } from '../lib/seo'
import { prefsStore, vehicleStore } from '../lib/store'
import { quoteComponent } from '../lib/estimate'
import { tengeRange } from '../lib/format'
import { VehiclePicker, vehicleLabel } from '../components/VehiclePicker'
import { Schematic2D } from '../explorer/Schematic2D'
import { PartSheet } from '../explorer/PartSheet'
import { explorerStore, openPart, setMode, setView, type Mode, type View } from '../explorer/state'

const CarScene = lazy(() => import('../explorer/CarScene'))

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

const MODES: { id: Mode; icon: typeof Car; label: [string, string, string]; hint: [string, string, string] }[] = [
  { id: 'exterior', icon: Car, label: ['Снаружи', 'Сырты', 'Exterior'], hint: ['Обычный вид автомобиля. Колёса и тормоза доступны для выбора.', 'Көліктің қалыпты көрінісі. Дөңгелектер мен тежегіштерді таңдауға болады.', 'The car as you see it. Wheels and brakes can be selected.'] },
  { id: 'xray', icon: ScanLine, label: ['Рентген', 'Рентген', 'X-ray'], hint: ['Кузов становится прозрачным — видно внутреннее устройство.', 'Шанақ мөлдір болады — ішкі құрылысы көрінеді.', 'The body turns transparent to show what is inside.'] },
  { id: 'exploded', icon: Layers, label: ['Разнесённый вид', 'Бөлшектелген көрініс', 'Exploded'], hint: ['Компоненты раздвигаются в пространстве.', 'Компоненттер кеңістікте ажыратылады.', 'Components move apart in space.'] },
  { id: 'focus', icon: Eye, label: ['Система', 'Жүйе', 'System focus'], hint: ['Выберите систему — остальное затемнится.', 'Жүйені таңдаңыз — қалғаны күңгірттенеді.', 'Pick a system; everything else fades back.'] },
  { id: 'repair', icon: Wrench, label: ['Ремонт', 'Жөндеу', 'Repair'], hint: ['Подсвечены узлы, которые мы диагностируем и обслуживаем. Красные — влияют на безопасность.', 'Біз диагностикалайтын және қызмет көрсететін түйіндер белгіленген. Қызылдары — қауіпсіздікке әсер етеді.', 'Highlights the units we diagnose and service. Red ones affect safety.'] },
]
const VIEWS: { id: View; label: [string, string, string] }[] = [
  { id: 'front', label: ['Спереди', 'Алдынан', 'Front'] },
  { id: 'back', label: ['Сзади', 'Артынан', 'Rear'] },
  { id: 'side', label: ['Сбоку', 'Бүйірінен', 'Side'] },
  { id: 'top', label: ['Сверху', 'Үстінен', 'Top'] },
]

function Tooltip({ host }: { host: React.RefObject<HTMLDivElement | null> }) {
  const { t, lang } = useI18n()
  const hovered = explorerStore.use((s) => s.hovered)
  const selected = explorerStore.use((s) => s.selected)
  const { v } = vehicleStore.use()
  const [pos, setPos] = useState({ x: 0, y: 0 })
  useEffect(() => {
    const el = host.current
    if (!el) return
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      setPos({ x: e.clientX - r.left, y: e.clientY - r.top })
    }
    el.addEventListener('pointermove', move)
    return () => el.removeEventListener('pointermove', move)
  }, [host])
  const c = hovered && !selected ? componentById(hovered) : null
  if (!c) return null
  const q = quoteComponent(c, v, 'analog')
  const w = host.current?.clientWidth ?? 0
  const left = pos.x > w - 300 ? pos.x - 290 : pos.x + 18
  return (
    <div className="pointer-events-none absolute z-10 w-[270px] rounded-md border border-line-strong bg-ink/92 p-3.5 shadow-2xl backdrop-blur" style={{ left, top: Math.max(8, pos.y - 20) }}>
      <p className="font-display text-[15px] font-medium">{t(c.name)}</p>
      <p className="mt-1 text-[13px] leading-snug text-muted">{t(c.short)}</p>
      <p className="mt-2 text-[13px]">
        <span className="text-dim">{t(ui.common.from)} </span>
        <span className="num font-semibold text-signal">{tengeRange([q.total[0], q.total[0]], lang)}</span>
        <span className="text-dim"> · {t(ui.common.approx)}</span>
      </p>
      <p className="mt-1.5 text-[12px] text-dim">{lang === 'en' ? 'Click for details' : lang === 'kk' ? 'Толығырақ үшін басыңыз' : 'Нажмите, чтобы открыть карточку'}</p>
    </div>
  )
}

/** Мобильный предпросмотр: первое касание выделяет деталь, кнопка открывает карточку */
function TouchPreview() {
  const { t, tx, lang } = useI18n()
  const preview = explorerStore.use((s) => s.preview)
  const { v } = vehicleStore.use()
  const c = preview ? componentById(preview) : null
  if (!c) return null
  const q = quoteComponent(c, v, 'analog')
  return (
    <div className="absolute inset-x-3 bottom-3 z-10 flex items-center gap-3 rounded-md border border-line-strong bg-ink/95 p-3 shadow-2xl backdrop-blur [animation:sheet-up_.3s_var(--ease-out-quart)]">
      <div className="mr-auto min-w-0">
        <p className="truncate font-semibold">{t(c.name)}</p>
        <p className="num text-[13px] text-muted">
          {t(ui.common.from)} {tengeRange([q.total[0], q.total[0]], lang)}
        </p>
      </div>
      <button type="button" className="btn btn-primary btn-sm shrink-0" onClick={() => openPart(c.id)}>
        {tx('Подробнее', 'Толығырақ', 'Details')}
      </button>
    </div>
  )
}

export default function Explorer() {
  const { t, tx, lang } = useI18n()
  const L = (a: [string, string, string]) => (lang === 'kk' ? a[1] : lang === 'en' ? a[2] : a[0])
  useSeo(
    tx('Интерактивный 3D-автомобиль', 'Интерактивті 3D-көлік', 'Interactive 3D car'),
    tx('Изучите устройство автомобиля в 3D: рентген, разнесённый вид, системы и ориентировочные цены на детали и ремонт.', 'Көлік құрылысын 3D форматта зерттеңіз: рентген, бөлшектелген көрініс, жүйелер және бөлшектер мен жөндеудің бағдарлы бағасы.', 'Explore how a car works in 3D: X-ray, exploded view, systems and estimated part and repair prices.'),
  )
  const mode = explorerStore.use((s) => s.mode)
  const system = explorerStore.use((s) => s.system)
  const { v } = vehicleStore.use()
  const { reduce3d } = prefsStore.use()
  const [params] = useSearchParams()
  const webgl = useMemo(hasWebGL, [])
  const reducedMotion = useMemo(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches, [])
  const [force3d, setForce3d] = useState(false)
  const use2d = !webgl || ((reduce3d || reducedMotion) && !force3d)
  const host = useRef<HTMLDivElement>(null)
  const [pickerOpen, setPickerOpen] = useState(false)

  // ссылки вида /explorer?part=brakeDisc или ?system=brakes (из диагностики и услуг)
  useEffect(() => {
    const part = params.get('part')
    const sys = params.get('system') as SystemId | null
    if (sys && systems.some((s) => s.id === sys)) explorerStore.set((s) => ({ ...s, mode: 'focus', system: sys }))
    if (part && componentById(part)) {
      explorerStore.set((s) => ({ ...s, mode: s.mode === 'exterior' ? 'xray' : s.mode }))
      setTimeout(() => openPart(part), 600)
    }
    return () => explorerStore.set((s) => ({ ...s, selected: null, preview: null, hovered: null }))
  }, [params])

  const car = vehicleLabel(v)
  const hint = MODES.find((m) => m.id === mode)!.hint

  return (
    <>
      <section className="border-b border-line pt-[68px]">
        <div className="wrap grid gap-6 py-8 md:py-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="label label-signal enter mb-3">Interactive Car Explorer</p>
            <h1 className="h-section enter">{tx('Устройство автомобиля в 3D', 'Көлік құрылысы 3D форматта', 'How a car works, in 3D')}</h1>
            <p className="lead enter enter-1 mt-4 max-w-2xl">
              {tx(
                'Наведите на деталь или нажмите на неё: назначение, признаки износа и ориентировочная цена ремонта для вашего автомобиля.',
                'Бөлшекке меңзерді апарыңыз немесе басыңыз: мақсаты, тозу белгілері және көлігіңізге арналған жөндеудің бағдарлы бағасы.',
                'Hover over or tap a part to see what it does, how it wears and roughly what a repair costs for your car.',
              )}
            </p>
          </div>
          <div className="enter enter-2 grid gap-2 lg:justify-items-end">
            <button type="button" className="btn btn-secondary" aria-expanded={pickerOpen} aria-controls="explorer-car" onClick={() => setPickerOpen((o) => !o)}>
              <Car size={17} aria-hidden="true" /> {car || tx('Выбрать автомобиль', 'Көлікті таңдау', 'Choose your car')}
            </button>
          </div>
        </div>
        {pickerOpen && (
          <div id="explorer-car" className="wrap pb-8">
            <div className="panel p-5">
              <VehiclePicker />
            </div>
          </div>
        )}
      </section>

      <section className="blueprint border-b border-line">
        <div className="wrap py-5">
          <p className="mb-4 flex items-start gap-2 text-[13px] text-warn">
            <Info size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
            {tx(
              'Используется универсальная демонстрационная схема. Она показывает типовое устройство автомобиля, а не точную конструкцию выбранной модели.',
              'Әмбебап демонстрациялық сұлба қолданылады. Ол таңдалған модельдің нақты құрылысын емес, көліктің типтік құрылысын көрсетеді.',
              'This is a generic demonstration layout. It shows how a typical car is built, not the exact design of the model you chose.',
            )}
          </p>

          {/* Режимы */}
          <div className="flex flex-wrap items-center gap-2">
            <div role="radiogroup" aria-label={tx('Режим просмотра', 'Көру режимі', 'View mode')} className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1">
              {MODES.map((m) => (
                <button key={m.id} type="button" role="radio" aria-checked={mode === m.id} className="chip shrink-0" onClick={() => setMode(m.id)}>
                  <m.icon size={16} aria-hidden="true" /> {L(m.label)}
                </button>
              ))}
            </div>
            <div className="ml-auto flex items-center gap-2">
              <button type="button" className="chip" aria-pressed={use2d} onClick={() => (use2d ? (setForce3d(true), prefsStore.set((s) => ({ ...s, reduce3d: false }))) : prefsStore.set((s) => ({ ...s, reduce3d: true })))} disabled={!webgl}>
                <Box size={16} aria-hidden="true" /> {use2d ? tx('Включить 3D', '3D қосу', 'Turn on 3D') : tx('2D-схема', '2D-сұлба', '2D view')}
              </button>
            </div>
          </div>
          {mode === 'focus' && (
            <div role="radiogroup" aria-label={tx('Система автомобиля', 'Көлік жүйесі', 'Vehicle system')} className="no-scrollbar -mx-1 mt-3 flex gap-2 overflow-x-auto px-1">
              {systems.map((s) => (
                <button key={s.id} type="button" role="radio" aria-checked={system === s.id} className="chip shrink-0 !min-h-9 !text-[13px]" onClick={() => explorerStore.set((st) => ({ ...st, system: s.id, hovered: null }))}>
                  <span className="size-2 rounded-full" style={{ background: s.color }} aria-hidden="true" /> {t(s.name)}
                </button>
              ))}
            </div>
          )}
          <p className="mt-3 text-[13px] text-muted" aria-live="polite">
            {L(hint)}
          </p>
        </div>

        {use2d ? (
          <div className="wrap pb-10">
            {!webgl && <p className="mb-4 text-[13px] text-muted">{tx('Ваш браузер не поддерживает WebGL — показана интерактивная 2D-схема.', 'Браузеріңіз WebGL қолдамайды — интерактивті 2D-сұлба көрсетілген.', 'Your browser does not support WebGL, so an interactive 2D layout is shown.')}</p>}
            <Schematic2D evMode={v.engine === 'ev'} />
          </div>
        ) : (
          <div className="wrap pb-6">
            <div ref={host} className="relative h-[62vh] min-h-[420px] overflow-hidden rounded-md border border-line bg-[radial-gradient(ellipse_at_50%_40%,#1d2126_0%,#0d0f12_70%)] md:h-[70vh]">
              <Suspense
                fallback={
                  <div className="grid h-full place-items-center" role="status">
                    <span className="label">{tx('Загружаем 3D-модель…', '3D-модель жүктелуде…', 'Loading the 3D model…')}</span>
                  </div>
                }
              >
                <CarScene evMode={v.engine === 'ev'} />
              </Suspense>
              <Tooltip host={host} />
              <TouchPreview />
              <div className="absolute right-3 top-3 z-10 flex flex-col gap-1.5">
                {VIEWS.map((vw) => (
                  <button key={vw.id} type="button" onClick={() => setView(vw.id)} className="min-h-10 rounded-md border border-line bg-ink/80 px-3 text-[13px] font-medium backdrop-blur transition hover:border-fg">
                    {L(vw.label)}
                  </button>
                ))}
                <button type="button" onClick={() => setView('iso')} className="flex min-h-10 items-center justify-center gap-1.5 rounded-md border border-line bg-ink/80 px-3 text-[13px] font-medium backdrop-blur transition hover:border-fg" aria-label={tx('Сбросить камеру', 'Камераны қалпына келтіру', 'Reset camera')}>
                  <RotateCcw size={14} aria-hidden="true" /> {t(ui.cta.reset)}
                </button>
              </div>
              <p className="pointer-events-none absolute bottom-3 left-3 hidden max-w-sm text-[12px] text-dim md:block">
                {tx('Перетаскивайте — вращение · колесо мыши — масштаб · щелчок по детали — карточка', 'Сүйреңіз — айналдыру · тінтуір дөңгелегі — масштаб · бөлшекті басу — карточка', 'Drag to rotate · scroll to zoom · click a part for details')}
              </p>
            </div>
            <p className="mt-3 text-[12px] text-dim md:hidden">
              {tx('Свайп — вращение, два пальца — масштаб. Первое касание выделяет деталь, «Подробнее» открывает карточку.', 'Свайп — айналдыру, екі саусақ — масштаб. Бірінші түрту бөлшекті белгілейді, «Толығырақ» карточканы ашады.', 'Swipe to rotate, pinch to zoom. The first tap highlights a part; “Details” opens its card.')}
            </p>
          </div>
        )}
      </section>
      <PartSheet />
    </>
  )
}
