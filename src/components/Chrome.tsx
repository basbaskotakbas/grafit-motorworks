import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { CalendarCheck, Copy, MessageCircle, Phone, X } from 'lucide-react'
import { useI18n } from '../i18n'
import { ui } from '../i18n/ui'
import { company, type LineId } from '../config/company'
import { callPhone, composeMessage, openWhatsApp, waDialogStore } from '../lib/contact'
import { prefsStore } from '../lib/store'
import { track } from '../lib/analytics'
import { credits } from '../data/credits'
import { Logo } from './Logo'

/** Атрибуция фото: одна строка, авторы сгруппированы, у каждого снимка — своя ссылка на страницу файла */
const creditGroups = Object.values(
  credits.reduce<Record<string, { key: string; by: string; licence: string; items: (typeof credits)[number][] }>>((acc, c) => {
    const key = c.by + '|' + c.licence
    ;(acc[key] ??= { key, by: c.by, licence: c.licence, items: [] }).items.push(c)
    return acc
  }, {}),
)
import { OpenStatus } from './OpenStatus'
import { mainNav, moreNav } from './Header'

export function WaIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5.1 5.24-1.37A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.1.82.83-3.03-.2-.31a8.22 8.22 0 1 1 6.95 3.84Zm4.5-6.15c-.25-.12-1.46-.72-1.68-.8-.23-.09-.39-.13-.55.12-.17.24-.64.8-.78.96-.14.17-.29.19-.53.06a6.7 6.7 0 0 1-3.32-2.9c-.25-.43.25-.4.72-1.33.08-.16.04-.3-.02-.42l-.75-1.82c-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3 2.74 2.74 0 0 0-.86 2.04 4.76 4.76 0 0 0 1 2.53 10.9 10.9 0 0 0 4.18 3.69c1.55.67 2.16.73 2.94.61.47-.07 1.46-.6 1.67-1.17.2-.58.2-1.07.14-1.17-.06-.1-.22-.17-.47-.29Z" />
    </svg>
  )
}

export function useConsultMessage() {
  const { t, tx } = useI18n()
  return composeMessage(`${t(ui.wa.hello)} ${tx('Хочу получить консультацию.', 'Кеңес алғым келеді.', 'I would like some advice.')}`, [])
}

/** Нижняя панель быстрых действий — только на мобильных */
export function MobileBar() {
  const { t } = useI18n()
  const msg = useConsultMessage()
  return (
    <nav
      aria-label={t(ui.cta.consult)}
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 gap-2 border-t border-line bg-ink/92 px-3 pt-2 backdrop-blur-md md:hidden"
      style={{ paddingBottom: 'max(8px, env(safe-area-inset-bottom))' }}
    >
      <button type="button" onClick={() => callPhone('mobile-bar')} className="btn btn-secondary btn-sm w-full !px-2">
        <Phone size={17} aria-hidden="true" />
        {t(ui.cta.call)}
      </button>
      <button type="button" onClick={() => openWhatsApp(msg, 'mobile-bar')} className="btn btn-wa btn-sm w-full !px-2">
        <WaIcon size={17} />
        WhatsApp
      </button>
      <Link to="/booking" onClick={() => track('booking_open', { source: 'mobile-bar' })} className="btn btn-primary btn-sm w-full !px-2">
        <CalendarCheck size={17} aria-hidden="true" />
        {t(ui.cta.bookShort)}
      </Link>
    </nav>
  )
}

/** Плавающая кнопка WhatsApp — на планшетах и компьютерах */
export function WaFab({ onChat }: { onChat: () => void }) {
  const { t, tx } = useI18n()
  const msg = useConsultMessage()
  return (
    <div className="fixed bottom-6 right-6 z-40 hidden flex-col items-end gap-3 md:flex">
      <button
        type="button"
        onClick={onChat}
        className="flex min-h-12 items-center gap-2 rounded-full border border-line-strong bg-graphite/95 px-4 text-[14px] font-semibold shadow-xl backdrop-blur transition hover:-translate-y-0.5 hover:border-fg"
      >
        <MessageCircle size={18} aria-hidden="true" />
        {tx('Онлайн-помощник', 'Онлайн-көмекші', 'Online assistant')}
      </button>
      <button
        type="button"
        onClick={() => openWhatsApp(msg, 'fab')}
        aria-label={t(ui.cta.writeWa)}
        className="grid size-14 place-items-center rounded-full bg-[#25d366] text-[#06200f] shadow-[0_12px_30px_-8px_rgba(37,211,102,.55)] transition hover:-translate-y-0.5 hover:scale-105 active:scale-95"
      >
        <WaIcon size={28} />
      </button>
    </div>
  )
}

/** Диалог: показывает текст сообщения, если номер WhatsApp/телефона не настроен */
export function WaDialog() {
  const { t, tx } = useI18n()
  const { open, message, kind } = waDialogStore.use()
  const ref = useRef<HTMLDialogElement>(null)
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
    setCopied(false)
  }, [open])
  const close = () => waDialogStore.set((s) => ({ ...s, open: false }))
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }
  return (
    <dialog
      ref={ref}
      onClose={close}
      onClick={(e) => e.target === ref.current && close()}
      className="m-auto w-[min(560px,calc(100vw-24px))] rounded-[10px] border border-line-strong bg-graphite p-0 text-fg backdrop:bg-black/70 backdrop:backdrop-blur-sm"
      aria-labelledby="wa-title"
    >
      <div className="grid gap-5 p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <h2 id="wa-title" className="text-xl">
            {kind === 'wa' ? t(ui.wa.title) : tx('Телефон сервиса', 'Сервис телефоны', 'Service phone')}
          </h2>
          <button type="button" onClick={close} className="grid size-11 shrink-0 place-items-center rounded-full border border-line hover:border-fg" aria-label={t(ui.nav.close)}>
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        <p className="flex gap-3 rounded-md border border-warn/40 bg-warn/5 p-4 text-[14px] leading-relaxed text-warn">
          <span className="tag tag-demo h-fit shrink-0">{t(ui.common.demo)}</span>
          <span>{kind === 'wa' ? t(ui.wa.notSet) : t(ui.wa.phoneNotSet)}</span>
        </p>
        {kind === 'wa' && message && (
          <>
            <pre className="max-h-[40vh] overflow-auto whitespace-pre-wrap rounded-md border border-line bg-ink p-4 font-sans text-[14px] leading-relaxed text-metal">{message}</pre>
            <button type="button" onClick={copy} className="btn btn-secondary w-full sm:w-fit">
              <Copy size={16} aria-hidden="true" />
              {copied ? t(ui.wa.copied) : t(ui.wa.copy)}
            </button>
          </>
        )}
        <p className="text-[13px] text-dim">
          {tx('Владелец сайта: укажите номер в файле', 'Сайт иесі: нөмірді мына файлда көрсетіңіз', 'Site owner: set the number in')} <code className="text-muted">src/config/company.ts</code>
        </p>
      </div>
    </dialog>
  )
}

/** Согласие на аналитику: без него события не отправляются */
export function ConsentBanner() {
  const { tx } = useI18n()
  const { consent } = prefsStore.use()
  if (consent !== 'unknown') return null
  const set = (c: 'granted' | 'denied') => prefsStore.set((s) => ({ ...s, consent: c }))
  return (
    <div role="region" aria-label="Cookies" className="fixed inset-x-3 bottom-[84px] z-40 md:bottom-6 md:left-6 md:right-auto md:max-w-[440px]">
      <div className="panel grid gap-4 p-5 shadow-2xl">
        <p className="text-[14px] leading-relaxed text-metal">
          {tx(
            'Мы используем аналитику, чтобы понимать, какие разделы полезны. Она включится только с вашего согласия.',
            'Қай бөлімдер пайдалы екенін түсіну үшін аналитиканы қолданамыз. Ол тек сіздің келісіміңізбен қосылады.',
            'We use analytics to learn which pages help. It is switched on only with your consent.',
          )}{' '}
          <Link to="/privacy" className="link text-fg underline-offset-4">
            {tx('Подробнее', 'Толығырақ', 'Details')}
          </Link>
        </p>
        <div className="flex gap-2">
          <button type="button" className="btn btn-primary btn-sm" onClick={() => set('granted')}>
            {tx('Разрешить', 'Рұқсат беру', 'Allow')}
          </button>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => set('denied')}>
            {tx('Только необходимые', 'Тек қажеттілері', 'Essential only')}
          </button>
        </div>
      </div>
    </div>
  )
}

export function DemoBar() {
  const { t } = useI18n()
  if (!company.demoMode) return null
  return (
    <div className="border-t border-warn/25 bg-[#17130b] text-[13px] text-warn">
      <div className="wrap flex items-center gap-3 py-3">
        <span className="tag tag-demo shrink-0">{t(ui.common.demo)}</span>
        <p>{t(ui.common.demoBar)}</p>
      </div>
    </div>
  )
}

export function Footer() {
  const { t, tx } = useI18n()
  const msg = useConsultMessage()
  return (
    <footer className="border-t border-line bg-ink pb-24 md:pb-0">
      <div className="wrap grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div className="grid content-start gap-5">
          <Logo />
          <p className="max-w-sm text-[15px] text-muted">
            {tx(
              'Центр замены масла, Kaskad PRO Detailing и официальный Mobil 1 Center в Шымкенте. 5.0 в 2ГИС и Яндекс Картах.',
              'Шымкенттегі май ауыстыру орталығы, Kaskad PRO Detailing және ресми Mobil 1 Center. 2ГИС пен Яндекс Карталарда 5.0.',
              'Oil change centre, Kaskad PRO Detailing and an official Mobil 1 Center in Shymkent. Rated 5.0 on 2GIS and Yandex Maps.',
            )}
          </p>
          <OpenStatus />
        </div>
        <nav aria-label={t(ui.nav.menu)}>
          <ul className="grid gap-1 text-[15px]">
            {mainNav.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="link inline-flex min-h-9 items-center text-muted hover:text-fg">
                  {t(n.label)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={t(ui.nav.more)}>
          <ul className="grid gap-1 text-[15px]">
            {[...moreNav, { to: '/privacy', label: ui.nav.privacy }].map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="link inline-flex min-h-9 items-center text-muted hover:text-fg">
                  {t(n.label)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="grid content-start gap-4 text-[15px]">
          <p className="text-muted">{t(company.address)}</p>
          {(Object.keys(company.lines) as LineId[]).map((id) => (
            <button key={id} type="button" onClick={() => callPhone('footer', id)} className="grid min-h-11 text-left hover:text-signal">
              <span className="text-[12px] text-dim">{t(company.lines[id].label)}</span>
              <span className="flex items-center gap-2 font-semibold">
                <Phone size={16} aria-hidden="true" />
                <span className="num">{company.lines[id].phoneDisplay}</span>
              </span>
            </button>
          ))}
          <button type="button" onClick={() => openWhatsApp(msg, 'footer')} className="btn btn-wa w-full sm:w-fit">
            <WaIcon /> {t(ui.cta.writeWa)}
          </button>
          <a href={`mailto:${company.email}`} className="link w-fit text-muted hover:text-fg">
            {company.email}
          </a>
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            {company.instagram.map((ig) => (
              <a key={ig.url} href={ig.url} target="_blank" rel="noopener noreferrer" className="link text-muted hover:text-fg">
                Instagram {ig.handle}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="wrap grid gap-2 py-6 text-[12px] leading-relaxed text-dim">
          <p>
            © {new Date().getFullYear()} {company.name}.{' '}
            {tx('Цены на сайте ориентировочные и не являются публичной офертой.', 'Сайттағы бағалар шамамен берілген және жария оферта болып табылмайды.', 'Prices on this site are estimates, not a public offer.')}
          </p>
          <p>
            {tx('Фото', 'Фото', 'Photos')}:{' '}
            {creditGroups.map((g, i) => (
              <span key={g.key}>
                {g.by} ({g.licence}):{' '}
                {g.items.map((c, k) => (
                  <a key={c.id} href={c.page} target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:text-muted hover:underline">
                    {k + 1}
                    {k < g.items.length - 1 ? ',\u00a0' : ''}
                  </a>
                ))}
                {i < creditGroups.length - 1 ? '; ' : ''}
              </span>
            ))}{' '}
            — Wikimedia Commons.
          </p>
        </div>
      </div>
      <DemoBar />
    </footer>
  )
}
