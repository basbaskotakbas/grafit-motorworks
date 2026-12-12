import { useEffect, useState } from 'react'
import { useI18n, LOCALE } from '../i18n'
import { ui } from '../i18n/ui'
import { openState } from '../lib/hours'

/** «Открыто до 20:00» / «Закрыто, откроется в 09:00» — по графику и часовому поясу компании */
export function OpenStatus({ className = '' }: { className?: string }) {
  const { t, lang } = useI18n()
  const [s, setS] = useState(() => openState())
  useEffect(() => {
    const id = setInterval(() => setS(openState()), 60_000)
    return () => clearInterval(id)
  }, [])
  const dayName = (d: number) =>
    new Intl.DateTimeFormat(LOCALE[lang], { weekday: 'short' }).format(new Date(Date.UTC(2024, 0, 7 + d)))
  const today = new Date().getDay()
  return (
    <span className={`inline-flex items-center gap-2 text-sm ${className}`}>
      <span className={`live-dot ${s.open ? 'text-ok' : 'text-dim'}`} aria-hidden="true" />
      {s.open ? (
        <span>
          <b className="font-semibold text-ok">{t(ui.common.open)}</b>{' '}
          {lang === 'kk' ? `${s.until} ${t(ui.common.until)}` : `${t(ui.common.until)} ${s.until}`}
        </span>
      ) : (
        <span>
          <b className="font-semibold">{t(ui.common.closed)}</b>
          {s.nextOpen && (
            <span className="text-muted">
              {' · '}
              {lang === 'kk'
                ? `${s.nextOpen.day !== today ? dayName(s.nextOpen.day) + ' ' : ''}${s.nextOpen.time} ${t(ui.common.opensAt)}`
                : `${t(ui.common.opensAt)} ${s.nextOpen.day !== today ? dayName(s.nextOpen.day) + ' ' : ''}${s.nextOpen.time}`}
            </span>
          )}
        </span>
      )}
    </span>
  )
}
