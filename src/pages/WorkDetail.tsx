import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Check, Maximize2, X } from 'lucide-react'
import { useI18n } from '../i18n'
import { ui } from '../i18n/ui'
import { works } from '../data/content'
import { photos, src } from '../data/photos'
import { useSeo } from '../lib/seo'
import { PageHead, DemoNote } from '../components/Page'
import { BeforeAfter } from '../components/BeforeAfter'
import { workCats } from './Works'
import NotFound from './NotFound'

export default function WorkDetail() {
  const { id = '' } = useParams()
  const w = works.find((x) => x.id === id)
  const { t, tl, tx } = useI18n()
  const [full, setFull] = useState(false)
  const dlg = useRef<HTMLDialogElement>(null)
  useSeo(w ? `${t(w.title)} — ${w.car}` : '404', w ? t(w.problem) : '')
  useEffect(() => {
    const d = dlg.current
    if (!d) return
    if (full && !d.open) d.showModal()
    if (!full && d.open) d.close()
  }, [full])
  if (!w) return <NotFound />
  const ph = photos[w.photo]
  return (
    <>
      <PageHead title={t(w.title)} label={`${w.car} · ${t(workCats[w.cat])}`} crumbs={[{ to: '/works', label: t(ui.nav.works) }]}>
        <DemoNote>{tx('Демонстрационный пример проекта.', 'Жобаның демо-мысалы.', 'Demo project example.')}</DemoNote>
      </PageHead>
      <section className="section !pt-10">
        <div className="wrap grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <div className="relative">
            <BeforeAfter after={w.photo} />
            <button type="button" onClick={() => setFull(true)} className="btn btn-secondary btn-sm absolute bottom-3 right-3 bg-ink/80 backdrop-blur">
              <Maximize2 size={15} aria-hidden="true" /> {tx('На весь экран', 'Толық экран', 'Full screen')}
            </button>
          </div>
          <div className="grid content-start gap-8">
            <div>
              <p className="label mb-2">{tx('Проблема', 'Мәселе', 'Problem')}</p>
              <p className="lead">{t(w.problem)}</p>
            </div>
            <div>
              <p className="label mb-3">{tx('Что сделали', 'Не істедік', 'What we did')}</p>
              <ul className="grid gap-2.5">
                {tl(w.done).map((d) => (
                  <li key={d} className="flex gap-3 text-[15px] text-metal">
                    <Check size={18} className="mt-0.5 shrink-0 text-signal" aria-hidden="true" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-line bg-line text-[15px]">
              <div className="bg-graphite p-4"><dt className="text-[13px] text-dim">{tx('Срок', 'Мерзімі', 'Time')}</dt><dd className="mt-1">{t(w.days)}</dd></div>
              <div className="bg-graphite p-4"><dt className="text-[13px] text-dim">{tx('Результат', 'Нәтиже', 'Result')}</dt><dd className="mt-1">{t(w.result)}</dd></div>
            </dl>
            <Link to="/booking" className="btn btn-primary w-fit">{t(ui.cta.book)}</Link>
          </div>
        </div>
      </section>
      <dialog ref={dlg} onClose={() => setFull(false)} onClick={() => setFull(false)} className="m-0 h-full max-h-none w-full max-w-none bg-black/95 p-0 backdrop:bg-black">
        <img src={src(ph, Math.max(...ph.sizes))} alt={t(ph.alt)} className="h-full w-full object-contain" />
        <button type="button" onClick={() => setFull(false)} className="fixed right-4 top-4 grid size-12 place-items-center rounded-full bg-ink/80 text-fg" aria-label={tx('Закрыть', 'Жабу', 'Close')}>
          <X size={20} aria-hidden="true" />
        </button>
      </dialog>
    </>
  )
}
