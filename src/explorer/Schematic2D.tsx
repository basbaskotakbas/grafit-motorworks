import { useMemo, useState } from 'react'
import { useI18n } from '../i18n'
import { components, systems } from '../data/components'
import { anchorOf, instances } from './layout'
import { openPart } from './state'

/**
 * Резервная интерактивная 2D-схема (вид сбоку) для слабых устройств,
 * браузеров без WebGL и при отключённых 3D-анимациях.
 * Профиль кузова совпадает с 3D-моделью (одни и те же точки).
 */
const W = 1000
const H = 380
const sx = (x: number) => ((x + 2.6) / 5.2) * W
const sy = (y: number) => H - 30 - (y / 1.6) * (H - 60)

// Тот же профиль, что и в CarModel (дублирован, чтобы 2D-схема не тянула three.js)
const PROFILE: [number, number][] = [
  [-2.28, 0.42], [-2.31, 0.76], [-2.25, 0.92], [-2.12, 0.96], [-1.5, 0.99], [0.9, 0.99], [2.0, 0.93], [2.25, 0.89], [2.35, 0.66], [2.31, 0.36], [2.16, 0.25], [1.81, 0.25],
  ...Array.from({ length: 13 }, (_, i) => { const a = -0.2 + (i / 12) * (Math.PI + 0.4); return [1.38 + Math.cos(a) * 0.44, 0.34 + Math.sin(a) * 0.44] as [number, number] }),
  [-0.95, 0.25],
  ...Array.from({ length: 13 }, (_, i) => { const a = -0.2 + (i / 12) * (Math.PI + 0.4); return [-1.38 + Math.cos(a) * 0.44, 0.34 + Math.sin(a) * 0.44] as [number, number] }),
  [-2.18, 0.25],
]
const CABIN: [number, number][] = [[-1.62, 0.97], [-1.2, 1.28], [-0.85, 1.4], [-0.3, 1.46], [0.2, 1.42], [0.6, 1.33], [1.02, 0.97]]

export function Schematic2D({ evMode = false }: { evMode?: boolean }) {
  const { t, tx } = useI18n()
  const [hover, setHover] = useState<string | null>(null)
  const ids = useMemo(() => components.filter((c) => !(evMode && c.notForEv)).map((c) => c.id), [evMode])
  const path = (pts: [number, number][]) => 'M' + pts.map(([x, y]) => `${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('L') + 'Z'

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <figure className="blueprint relative overflow-hidden rounded-md border border-line p-2">
        <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={tx('Схема автомобиля, вид сбоку', 'Көлік сұлбасы, бүйірден көрініс', 'Car schematic, side view')}>
          <path d={path(PROFILE)} fill="rgba(255,255,255,.025)" stroke="#9fb4c8" strokeOpacity=".45" strokeWidth="1.5" />
          <path d={path(CABIN)} fill="rgba(159,180,200,.05)" stroke="#9fb4c8" strokeOpacity=".3" strokeWidth="1.2" />
          {[1.38, -1.38].map((x) => (
            <g key={x}>
              <circle cx={sx(x)} cy={sy(0.34)} r={(0.345 / 5.2) * W} fill="none" stroke="#c6ccd4" strokeOpacity=".5" strokeWidth="10" />
              <circle cx={sx(x)} cy={sy(0.34)} r={(0.18 / 5.2) * W} fill="none" stroke="#9ba0a6" strokeOpacity=".5" strokeWidth="2" />
            </g>
          ))}
          <line x1="0" x2={W} y1={sy(0)} y2={sy(0)} stroke="#fff" strokeOpacity=".08" />
          {ids.map((id) => {
            const a = instances.find((i) => i.id === id && (i.side ?? 1) > 0) ?? anchorOf(id)
            const c = components.find((x) => x.id === id)!
            const col = systems.find((s) => s.id === c.system)!.color
            const on = hover === id
            return (
              <g
                key={id}
                tabIndex={-1}
                onMouseEnter={() => setHover(id)}
                onMouseLeave={() => setHover(null)}
                onClick={() => openPart(id)}
                style={{ cursor: 'pointer' }}
              >
                <circle cx={sx(a.pos[0])} cy={sy(a.pos[1])} r={on ? 13 : 7} fill={col} fillOpacity={on ? 0.35 : 0.2} stroke={col} strokeWidth="2" style={{ transition: 'r .2s' }} />
                {on && (
                  <text x={sx(a.pos[0])} y={sy(a.pos[1]) - 20} textAnchor="middle" fill="#eceef1" fontSize="18" fontWeight="600">
                    {t(c.name)}
                  </text>
                )}
              </g>
            )
          })}
        </svg>
        <figcaption className="sr-only">{tx('Выберите деталь в списке', 'Тізімнен бөлшекті таңдаңыз', 'Choose a part from the list')}</figcaption>
      </figure>
      <div className="grid max-h-[520px] content-start gap-4 overflow-y-auto pr-1">
        {systems.map((s) => {
          const list = components.filter((c) => c.system === s.id && ids.includes(c.id))
          if (!list.length) return null
          return (
            <div key={s.id}>
              <p className="label mb-2 flex items-center gap-2">
                <span className="size-2 rounded-full" style={{ background: s.color }} aria-hidden="true" />
                {t(s.name)}
              </p>
              <div className="flex flex-wrap gap-2">
                {list.map((c) => (
                  <button key={c.id} type="button" className="chip !min-h-10" onMouseEnter={() => setHover(c.id)} onMouseLeave={() => setHover(null)} onFocus={() => setHover(c.id)} onBlur={() => setHover(null)} onClick={() => openPart(c.id)}>
                    {t(c.name)}
                  </button>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
