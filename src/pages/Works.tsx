import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { useI18n } from '../i18n'
import { ui } from '../i18n/ui'
import { works, type Work } from '../data/content'
import { useSeo } from '../lib/seo'
import { PageHead, DemoNote } from '../components/Page'
import { Img } from '../components/Img'
import { BeforeAfter } from '../components/BeforeAfter'
import { l } from '../i18n/l'

export const workCats: Record<Work['cat'], ReturnType<typeof l>> = {
  engine: l('ТО и масло', 'ТҚ және май', 'Service and oil'),
  chassis: l('Тормоза', 'Тежегіштер', 'Brakes'),
  electric: l('Камеры и электрика', 'Камералар мен электрика', 'Cameras and electrics'),
  body: l('Защита кузова', 'Шанақты қорғау', 'Paint protection'),
  care: l('Детейлинг', 'Детейлинг', 'Detailing'),
}

export default function Works() {
  const { t, tx } = useI18n()
  useSeo(
    tx('Наши работы: ТО и детейлинг', 'Біздің жұмыстар: ТҚ және детейлинг', 'Our work: servicing and detailing'),
    tx('Проекты до и после: проблема, выполненные работы и результат.', '«Дейін» және «кейін» жобалары: мәселе, орындалған жұмыстар және нәтиже.', 'Before and after projects: the problem, the work done and the result.'),
  )
  const [cat, setCat] = useState<Work['cat'] | ''>('')
  const list = works.filter((w) => !cat || w.cat === cat)
  return (
    <>
      <PageHead title={t(ui.nav.works)} label={tx('Портфолио', 'Портфолио', 'Portfolio')} lead={tx('Каждый проект — с исходной проблемой, списком работ и сроком.', 'Әр жоба — бастапқы мәселемен, жұмыстар тізімімен және мерзімімен.', 'Each project comes with the original problem, the work list and the time it took.')}>
        <DemoNote>{tx('Это демонстрационные примеры для макета. Замените их реальными проектами сервиса с фотографиями «до» и «после» в src/data/content.ts.', 'Бұл макетке арналған демо-мысалдар. Оларды src/data/content.ts ішінде «дейін» және «кейін» фотолары бар сервистің нақты жобаларымен ауыстырыңыз.', 'These are demo examples for the layout. Replace them with real projects and before/after photos in src/data/content.ts.')}</DemoNote>
      </PageHead>
      <section className="section !pt-10">
        <div className="wrap">
          <div className="no-scrollbar mb-10 flex gap-2 overflow-x-auto" role="radiogroup" aria-label={tx('Категория', 'Санат', 'Category')}>
            <button type="button" role="radio" aria-checked={!cat} className="chip shrink-0" onClick={() => setCat('')}>{tx('Все', 'Барлығы', 'All')}</button>
            {(Object.keys(workCats) as Work['cat'][]).map((c) => (
              <button key={c} type="button" role="radio" aria-checked={cat === c} className="chip shrink-0" onClick={() => setCat(c)}>{t(workCats[c])}</button>
            ))}
          </div>
          {list[0] && !cat && (
            <div className="mb-14 grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-center">
              <BeforeAfter after={list[0].photo} />
              <div>
                <p className="label mb-3">{list[0].car}</p>
                <h2 className="h-section">{t(list[0].title)}</h2>
                <p className="lead mt-4">{t(list[0].problem)}</p>
                <Link to={`/works/${list[0].id}`} className="btn btn-secondary mt-7">{tx('Подробнее о проекте', 'Жоба туралы толығырақ', 'Project details')}</Link>
              </div>
            </div>
          )}
          <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {(cat ? list : list.slice(1)).map((w) => (
              <li key={w.id}>
                <Link to={`/works/${w.id}`} className="group grid gap-4">
                  <div className="frame aspect-[4/3]">
                    <Img k={w.photo} sizes="(max-width: 640px) 100vw, 33vw" />
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[13px] text-dim">{w.car} · {t(workCats[w.cat])} · {t(w.days)}</p>
                      <h3 className="h-card mt-1 font-display font-medium transition-colors group-hover:text-signal">{t(w.title)}</h3>
                    </div>
                    <ArrowUpRight size={20} className="mt-1 shrink-0 text-dim transition group-hover:text-fg" aria-hidden="true" />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
