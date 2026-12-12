import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { useI18n } from '../i18n'
import { ui } from '../i18n/ui'

/** Шапка внутренней страницы: хлебные крошки, H1, вводный текст */
export function PageHead({ title, lead, crumbs = [], children, label }: { title: string; lead?: string; label?: string; crumbs?: { to: string; label: string }[]; children?: ReactNode }) {
  const { t } = useI18n()
  return (
    <section className="relative border-b border-line pt-[68px]">
      <div className="wrap pb-12 pt-10 md:pb-16 md:pt-16">
        <nav aria-label="breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-dim">
            <li>
              <Link to="/" className="hover:text-fg">
                {t(ui.nav.home)}
              </Link>
            </li>
            {crumbs.map((c) => (
              <li key={c.to} className="flex items-center gap-1.5">
                <ChevronRight size={13} aria-hidden="true" />
                <Link to={c.to} className="hover:text-fg">
                  {c.label}
                </Link>
              </li>
            ))}
            <li className="flex items-center gap-1.5" aria-current="page">
              <ChevronRight size={13} aria-hidden="true" />
              <span className="text-muted">{title}</span>
            </li>
          </ol>
        </nav>
        {label && <p className="label label-signal enter mb-4">{label}</p>}
        <h1 className="h-section enter max-w-4xl">{title}</h1>
        {lead && <p className="lead enter enter-1 mt-5 max-w-2xl">{lead}</p>}
        {children && <div className="enter enter-2 mt-8">{children}</div>}
      </div>
    </section>
  )
}

export function DemoNote({ children }: { children: ReactNode }) {
  const { t } = useI18n()
  return (
    <p className="flex items-start gap-3 rounded-md border border-warn/30 bg-warn/[0.04] p-4 text-[14px] leading-relaxed text-warn/90">
      <span className="tag tag-demo shrink-0">{t(ui.common.demo)}</span>
      <span>{children}</span>
    </p>
  )
}

export function PriceNote() {
  const { t } = useI18n()
  return (
    <p className="text-[13px] leading-relaxed text-dim">
      {t(ui.common.finalPrice)} {t(ui.common.demoPrices)}
    </p>
  )
}
