import { LOCALE } from '../i18n'
import type { Lang } from '../i18n/l'

export const tenge = (n: number, lang: Lang) => new Intl.NumberFormat(LOCALE[lang], { maximumFractionDigits: 0 }).format(n) + ' ₸'

/** Услуга без отдельной оплаты (например, подбор масла) */
export const freeText = (lang: Lang) => (lang === 'kk' ? 'тегін' : lang === 'en' ? 'free' : 'бесплатно')

export const tengeRange = ([a, b]: [number, number], lang: Lang) =>
  a === 0 && b === 0 ? freeText(lang) : a === b ? tenge(a, lang) : `${new Intl.NumberFormat(LOCALE[lang]).format(a)} – ${tenge(b, lang)}`

export const hoursText = (h: number, lang: Lang) => {
  const u = lang === 'kk' ? 'сағ' : lang === 'en' ? 'h' : 'ч'
  if (h < 1) return `${Math.round(h * 60)} ${lang === 'en' ? 'min' : 'мин'}`
  return `${Number.isInteger(h) ? h : h.toFixed(1).replace('.', lang === 'en' ? '.' : ',')} ${u}`
}

/** Казахстанский формат: +7 (7XX) XXX-XX-XX */
export function formatKzPhone(input: string) {
  // Уже отформатированное значение (+7 …) или полный номер 8/7XXXXXXXXXX → убираем код страны.
  // Иначе цифры считаются местным номером: «701 123 4567» → +7 (701) 123-45-67.
  let d = input.replace(/\D/g, '')
  const raw = !input.trim().startsWith('+')
  if (!raw || (d.length === 11 && (d.startsWith('7') || d.startsWith('8')))) d = d.slice(1)
  else if (raw && d.startsWith('8')) d = d.slice(1)
  const p = d.slice(0, 10)
  let out = '+7'
  if (p.length) out += ' (' + p.slice(0, 3)
  if (p.length > 3) out += ')'
  if (p.length > 3) out += ' ' + p.slice(3, 6)
  if (p.length > 6) out += '-' + p.slice(6, 8)
  if (p.length > 8) out += '-' + p.slice(8, 10)
  return out
}
export const isValidKzPhone = (s: string) => /^7(7\d{2}|[0-9]{3})\d{7}$/.test(s.replace(/\D/g, '')) && s.replace(/\D/g, '').length === 11

export const isValidVin = (s: string) => s === '' || /^[A-HJ-NPR-Z0-9]{17}$/i.test(s)
