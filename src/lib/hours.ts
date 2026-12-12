import { company } from '../config/company'

/** Текущее время в часовом поясе компании */
function nowInCompanyTz(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: company.timezone,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(date)
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? ''
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'))
  const minutes = (Number(get('hour')) % 24) * 60 + Number(get('minute'))
  return { day, minutes }
}

const toMin = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

export type OpenState = { open: boolean; until?: string; nextOpen?: { day: number; time: string } }

export function openState(date = new Date()): OpenState {
  const { day, minutes } = nowInCompanyTz(date)
  const today = company.hours[day]
  if (today && minutes >= toMin(today.open) && minutes < toMin(today.close)) return { open: true, until: today.close }
  if (today && minutes < toMin(today.open)) return { open: false, nextOpen: { day, time: today.open } }
  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7
    const h = company.hours[d]
    if (h) return { open: false, nextOpen: { day: d, time: h.open } }
  }
  return { open: false }
}
