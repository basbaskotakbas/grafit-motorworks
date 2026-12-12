import { company, isPhoneConfigured, isWhatsAppConfigured, type LineId } from '../config/company'
import { createStore } from './store'
import { track } from './analytics'

/** Ссылка формата https://wa.me/PHONE?text=ENCODED_MESSAGE, или null, если номер не настроен */
export function waLink(message: string, line: LineId = 'oil'): string | null {
  if (!isWhatsAppConfigured(line)) return null
  const phone = company.lines[line].whatsapp.replace(/\D/g, '')
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
}

/** Состояние диалога, который показывает текст сообщения, когда номер ещё не настроен */
export const waDialogStore = createStore<{ open: boolean; message: string; kind: 'wa' | 'phone' }>('', {
  open: false,
  message: '',
  kind: 'wa',
})

/**
 * Открыть WhatsApp с готовым сообщением.
 * Если номер не настроен — показываем сообщение в диалоге, а не открываем случайный номер.
 */
export function openWhatsApp(message: string, source: string, line: LineId = 'oil') {
  track('whatsapp_click', { source, line })
  const link = waLink(message, line)
  if (link) {
    window.open(link, '_blank', 'noopener,noreferrer')
    return
  }
  waDialogStore.set({ open: true, message, kind: 'wa' })
}

export function callPhone(source: string, line: LineId = 'oil') {
  track('phone_click', { source, line })
  if (isPhoneConfigured(line)) {
    window.location.href = `tel:+${company.lines[line].phone.replace(/\D/g, '')}`
    return
  }
  waDialogStore.set({ open: true, message: '', kind: 'phone' })
}

/** Собирает сообщение из пар «поле: значение», пропуская пустые */
export function composeMessage(intro: string, rows: [string, string | undefined | null][], outro?: string) {
  const body = rows.filter(([, v]) => v && String(v).trim()).map(([k, v]) => `${k}: ${v}`)
  return [intro, '', ...body, ...(outro ? ['', outro] : [])].join('\n')
}

export const mapsRouteUrl = () =>
  company.googleMapsUrl || `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(company.mapQuery)}`
export const twoGisUrl = () => company.twoGisUrl || `https://2gis.kz/${company.twoGisCity}/search/${encodeURIComponent(company.mapQuery)}`
