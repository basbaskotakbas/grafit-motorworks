import { company } from '../config/company'
import { prefsStore } from './store'

/**
 * Аналитика: события копятся в window.dataLayer ТОЛЬКО после согласия пользователя.
 * GTM / GA4 подключаются, если их ID указан в config/company.ts.
 *
 * События: whatsapp_click, phone_click, form_start, booking_submit, calculator_use,
 * part_view, cart_add, booking_open, service_select, diagnostics_result.
 */
declare global {
  interface Window {
    dataLayer?: unknown[]
  }
}

let loaded = false

function loadTags() {
  if (loaded) return
  const { gtmId, ga4Id } = company.integrations
  if (!gtmId && !ga4Id) return
  loaded = true
  window.dataLayer = window.dataLayer || []
  const s = document.createElement('script')
  s.async = true
  if (gtmId) {
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
    s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`
  } else {
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}`
    window.dataLayer.push(['js', new Date()], ['config', ga4Id])
  }
  document.head.appendChild(s)
}

export function initAnalytics() {
  if (prefsStore.get().consent === 'granted') loadTags()
  prefsStore.subscribe(() => {
    if (prefsStore.get().consent === 'granted') loadTags()
  })
}

export function track(event: string, params: Record<string, unknown> = {}) {
  if (prefsStore.get().consent !== 'granted') return
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event, ...params })
  if (import.meta.env.DEV) console.debug('[track]', event, params)
}
