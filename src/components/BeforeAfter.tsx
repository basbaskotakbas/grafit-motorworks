import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { useI18n } from '../i18n'
import { Img } from './Img'
import type { PhotoKey } from '../data/photos'

/**
 * Слайдер «до / после». Пока реальных пар фотографий нет, «до» — это то же фото
 * с фильтром, и компонент помечен как демонстрационный. Передайте before/after для реальных снимков.
 */
export function BeforeAfter({ after, before, demo = true, className = '' }: { after: PhotoKey; before?: PhotoKey; demo?: boolean; className?: string }) {
  const { tx } = useI18n()
  const [pos, setPos] = useState(50)
  const box = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)
  const update = (clientX: number) => {
    const r = box.current!.getBoundingClientRect()
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)))
  }
  const onDown = (e: PointerEvent) => {
    dragging.current = true
    ;(e.target as HTMLElement).setPointerCapture?.(e.pointerId)
    update(e.clientX)
  }
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft') setPos((p) => Math.max(0, p - 5))
    if (e.key === 'ArrowRight') setPos((p) => Math.min(100, p + 5))
  }
  return (
    <div
      ref={box}
      className={`frame relative aspect-[3/2] touch-pan-y select-none ${className}`}
      onPointerDown={onDown}
      onPointerMove={(e) => dragging.current && update(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
    >
      <Img k={after} sizes="(max-width: 1024px) 100vw, 60vw" className="!absolute inset-0" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Img k={before ?? after} sizes="(max-width: 1024px) 100vw, 60vw" className="!absolute inset-0" style={before ? undefined : { filter: 'grayscale(.85) contrast(.78) brightness(.72) sepia(.25) blur(.6px)' }} />
      </div>
      <div className="pointer-events-none absolute inset-y-0 w-px bg-white/90" style={{ left: `${pos}%` }} />
      <div
        role="slider"
        tabIndex={0}
        aria-label={tx('Сравнение до и после', '«Дейін» және «кейін» салыстыру', 'Before and after comparison')}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        onKeyDown={onKey}
        className="absolute top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize place-items-center rounded-full border border-white/70 bg-ink/70 text-[13px] font-bold backdrop-blur"
        style={{ left: `${pos}%` }}
      >
        ⟷
      </div>
      <span className="tag pointer-events-none absolute left-3 top-3 border-white/30 bg-ink/70 text-fg">{tx('До', 'Дейін', 'Before')}</span>
      <span className="tag pointer-events-none absolute right-3 top-3 border-white/30 bg-ink/70 text-fg">{tx('После', 'Кейін', 'After')}</span>
      {demo && <span className="tag tag-demo pointer-events-none absolute bottom-3 left-3 bg-ink/80">{tx('демо-пример', 'демо-үлгі', 'demo example')}</span>}
    </div>
  )
}
