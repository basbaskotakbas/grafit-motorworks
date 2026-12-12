import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { explorerStore } from '../explorer/state'
import { prefsStore } from '../lib/store'

const CarScene = lazy(() => import('../explorer/CarScene'))

/**
 * 3D-тизер на главной. three.js загружается только когда блок приближается к экрану,
 * поэтому не влияет на скорость первой загрузки. Угол обзора и прозрачность кузова
 * зависят от прокрутки внутри секции.
 */
export function CarTeaser({ section }: { section: React.RefObject<HTMLElement | null> }) {
  const host = useRef<HTMLDivElement>(null)
  const progress = useRef(0)
  const [mount, setMount] = useState(false)
  const reduce = prefsStore.use((s) => s.reduce3d)
  const reducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    const el = host.current
    if (!el || reduce) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setMount(true), { rootMargin: '300px' })
    io.observe(el)
    return () => io.disconnect()
  }, [reduce])

  useEffect(() => {
    if (!mount) return
    explorerStore.set((s) => ({ ...s, mode: 'exterior', selected: null, hovered: null }))
    if (reducedMotion) return
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const sec = section.current
        if (!sec) return
        const r = sec.getBoundingClientRect()
        const p = Math.min(1, Math.max(0, (window.innerHeight - r.top) / (window.innerHeight + r.height)))
        progress.current = p
        const mode = p > 0.42 && p < 0.85 ? 'xray' : 'exterior'
        if (explorerStore.get().mode !== mode) explorerStore.set((s) => ({ ...s, mode }))
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
      explorerStore.set((s) => ({ ...s, mode: 'exterior' }))
    }
  }, [mount, section, reducedMotion])

  return (
    <div ref={host} className="absolute inset-0" aria-hidden="true">
      {mount && (
        <Suspense fallback={null}>
          <CarScene teaser progress={progress} />
        </Suspense>
      )}
    </div>
  )
}
