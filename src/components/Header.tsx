import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, Phone, X } from 'lucide-react'
import { LANG_LABEL, useI18n } from '../i18n'
import { LANGS } from '../i18n/l'
import { ui } from '../i18n/ui'
import { company } from '../config/company'
import { callPhone } from '../lib/contact'
import { track } from '../lib/analytics'
import { Logo } from './Logo'
import { OpenStatus } from './OpenStatus'

export const mainNav = [
  { to: '/', label: ui.nav.home, end: true },
  { to: '/services', label: ui.nav.services },
  { to: '/explorer', label: ui.nav.explorer },
  { to: '/parts', label: ui.nav.parts },
  { to: '/calculator', label: ui.nav.prices },
  { to: '/works', label: ui.nav.works },
  { to: '/about', label: ui.nav.about },
  { to: '/contacts', label: ui.nav.contacts },
]
export const moreNav = [
  { to: '/diagnostics', label: ui.nav.diagnostics },
  { to: '/booking', label: ui.nav.booking },
  { to: '/team', label: ui.nav.team },
  { to: '/reviews', label: ui.nav.reviews },
  { to: '/offers', label: ui.nav.offers },
  { to: '/blog', label: ui.nav.blog },
  { to: '/faq', label: ui.nav.faq },
  { to: '/account', label: ui.nav.account },
]

export function LangSwitch({ className = '' }: { className?: string }) {
  const { lang, setLang, t } = useI18n()
  return (
    <div role="group" aria-label={t(ui.nav.language)} className={`flex items-center rounded-full border border-line p-0.5 ${className}`}>
      {LANGS.map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          lang={l}
          className={`min-h-9 min-w-11 rounded-full px-2.5 text-[13px] font-semibold transition-colors ${
            lang === l ? 'bg-fg text-ink' : 'text-muted hover:text-fg'
          }`}
        >
          {LANG_LABEL[l]}
        </button>
      ))}
    </div>
  )
}

export function Header() {
  const { t } = useI18n()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const solid = scrolled || open || pathname !== '/'

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        solid ? 'border-b border-line bg-ink/85 backdrop-blur-md' : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="wrap flex h-[68px] items-center gap-4">
        <Link to="/" className="mr-auto shrink-0 rounded-sm xl:mr-4" aria-label={company.name}>
          <Logo compact />
        </Link>

        <nav aria-label={t(ui.nav.menu)} className="hidden xl:block">
          <ul className="flex items-center gap-0.5">
            {mainNav.slice(1).map((n) => (
              <li key={n.to}>
                <NavLink
                  to={n.to}
                  className={({ isActive }) =>
                    `relative flex min-h-11 items-center whitespace-nowrap px-2 text-[14px] font-medium transition-colors ${
                      isActive ? 'text-fg after:absolute after:inset-x-2 after:bottom-2 after:h-px after:bg-signal' : 'text-muted hover:text-fg'
                    }`
                  }
                >
                  {t(n.label)}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <LangSwitch className="hidden md:flex" />
          <button
            type="button"
            onClick={() => callPhone('header')}
            className="hidden min-h-11 shrink-0 items-center gap-2 whitespace-nowrap px-2 text-[14px] font-semibold text-fg hover:text-signal min-[1680px]:flex"
          >
            <Phone size={16} aria-hidden="true" />
            <span className="num whitespace-nowrap">{company.phoneDisplay}</span>
          </button>
          <Link to="/booking" onClick={() => track('booking_open', { source: 'header' })} className="btn btn-primary btn-sm hidden sm:inline-flex">
            {t(ui.cta.bookShort)}
          </Link>
          <button
            type="button"
            className="btn btn-secondary btn-sm !px-3 xl:!hidden"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            <span className="text-[14px]">{t(open ? ui.nav.close : ui.nav.menu)}</span>
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm !hidden !px-3 xl:!inline-flex"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={t(ui.nav.more)}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="site-menu" className="page-enter fixed inset-x-0 bottom-0 top-[68px] overflow-y-auto bg-ink">
          <div className="wrap grid gap-10 py-8 pb-32 md:grid-cols-[1.3fr_1fr] md:py-14">
            <nav aria-label={t(ui.nav.menu)}>
              <ul className="grid gap-1">
                {mainNav.map((n) => (
                  <li key={n.to}>
                    <NavLink
                      to={n.to}
                      end={n.end}
                      className={({ isActive }) =>
                        `font-display flex min-h-12 items-center text-[clamp(1.5rem,4vw,2.4rem)] font-medium tracking-tight transition-colors ${
                          isActive ? 'text-signal' : 'text-fg hover:text-signal'
                        }`
                      }
                    >
                      {t(n.label)}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="grid content-start gap-8">
              <div>
                <p className="label mb-3">{t(ui.nav.more)}</p>
                <ul className="grid grid-cols-2 gap-x-4">
                  {moreNav.map((n) => (
                    <li key={n.to}>
                      <NavLink to={n.to} className="flex min-h-11 items-center text-[15px] text-muted transition-colors hover:text-fg">
                        {t(n.label)}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="grid gap-4 border-t border-line pt-6">
                <LangSwitch className="w-fit md:hidden" />
                <OpenStatus />
                <button type="button" onClick={() => callPhone('menu')} className="flex min-h-11 items-center gap-2 text-left font-semibold">
                  <Phone size={16} className="shrink-0" aria-hidden="true" /> <span className="num whitespace-nowrap">{company.phoneDisplay}</span>
                </button>
                <Link to="/booking" className="btn btn-primary w-full sm:w-fit">
                  {t(ui.cta.book)}
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
