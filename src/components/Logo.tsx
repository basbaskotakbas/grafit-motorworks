import { company } from '../config/company'

/** Словесный знак. Замените на SVG-логотип компании при наличии. */
export function Logo({ className = '', compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`} aria-label={company.name}>
      <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
        <rect x="1" y="1" width="24" height="24" rx="3" fill="none" stroke="currentColor" strokeOpacity=".35" />
        <path d="M18.5 8.5A7 7 0 1 0 20 13h-7" fill="none" stroke="#ff5b1f" strokeWidth="2.2" strokeLinecap="square" />
      </svg>
      <span className="font-display text-[15px] font-semibold tracking-[0.08em]">
        {company.shortName}
        <span className={`ml-1.5 hidden font-sans text-[11px] font-medium tracking-[0.2em] text-muted ${compact ? 'sm:inline xl:hidden' : 'sm:inline'}`}>MOTORWORKS</span>
      </span>
    </span>
  )
}
