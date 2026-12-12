import { company, isPhoneConfigured, isWhatsAppConfigured } from '../config/company'
import { createStore } from './store'
import { track } from './analytics'

/** Ссылка формата https://wa.me/PHONE?text=ENCODED_MESSAGE, или null, если номер не настроен */
export function waLink(message: string): string | null {
  if (!isWhatsAppConfigured()) return null
  const phone = company.whatsapp.replace(/\D/g, '')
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
export function openWhatsApp(message: string, source: string) {
  track('whatsapp_click', { source })
  const link = waLink(message)
  if (link) {
    window.open(link, '_blank', 'noopener,noreferrer')
    return
  }
  waDialogStore.set({ open: true, message, kind: 'wa' })
}

export function callPhone(source: string) {
  track('phone_click', { source })
  if (isPhoneConfigured()) {
    window.location.href = `tel:+${company.phone.replace(/\D/g, '')}`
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
export const twoGisUrl = () => company.twoGisUrl || `https://2gis.kz/almaty/search/${encodeURIComponent(company.mapQuery)}`
