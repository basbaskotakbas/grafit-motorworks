/**
 * ЕДИНЫЙ ИСТОЧНИК ДАННЫХ КОМПАНИИ
 * --------------------------------
 * Всё, что относится к конкретному автосервису, редактируется здесь.
 * Значения ниже — ДЕМОНСТРАЦИОННЫЕ. Пока `demoMode: true`, сайт показывает
 * пометку о демо-версии, а кнопки звонка/WhatsApp не ведут на случайные номера.
 *
 * Чтобы запустить сайт в работу:
 *  1. Укажите реальные name, city, address, phone, whatsapp, email, ссылки.
 *  2. Заполните hours и timezone — от них работает индикатор «Открыто/Закрыто».
 *  3. Подтвердите преимущества (advantages[].confirmed = true) и гарантию.
 *  4. Поставьте demoMode: false.
 */
import type { L } from '../i18n/l'

export type DayHours = { open: string; close: string } | null

export const company = {
  demoMode: true,

  name: 'GRAFIT Motorworks',
  shortName: 'GRAFIT',
  /** Канонический домен сайта — для canonical, sitemap, Open Graph */
  siteUrl: 'https://grafit-motorworks.example',

  city: { ru: 'Алматы', kk: 'Алматы', en: 'Almaty' } as L,
  /** Без номера дома, пока адрес не подтверждён */
  address: {
    ru: 'Алматы, Бостандыкский район (адрес уточняется)',
    kk: 'Алматы, Бостандық ауданы (мекенжай нақтыланады)',
    en: 'Almaty, Bostandyk district (address to be confirmed)',
  } as L,
  /** Строка для поиска маршрута в Google Maps / 2GIS */
  mapQuery: 'Алматы, Бостандыкский район',

  /**
   * Телефон и WhatsApp: только цифры в международном формате, без «+».
   * Пустая строка = номер не настроен: сайт покажет текст сообщения и предупреждение,
   * а не откроет случайный номер.
   */
  phone: '+77789680645',
  phoneDisplay: '+7 (778) 968-06-45',
  whatsapp: '77789680645',

  email: 'service@grafit-motorworks.example',
  instagram: '',
  googleMapsUrl: '',
  twoGisUrl: '',
  googleReviewUrl: '',

  /** Часовой пояс компании (с 2024 года весь Казахстан живёт по UTC+5) */
  timezone: 'Asia/Almaty',
  /** 0 = воскресенье … 6 = суббота */
  hours: {
    0: { open: '10:00', close: '18:00' },
    1: { open: '09:00', close: '20:00' },
    2: { open: '09:00', close: '20:00' },
    3: { open: '09:00', close: '20:00' },
    4: { open: '09:00', close: '20:00' },
    5: { open: '09:00', close: '20:00' },
    6: { open: '09:00', close: '20:00' },
  } as Record<number, DayHours>,

  /**
   * Гарантия. Пока не подтверждена владельцем — на сайте показывается
   * «условия гарантии уточняйте у мастера».
   */
  warranty: null as L | null,

  /** Способы оплаты — подтвердите у владельца */
  payment: {
    ru: 'Наличные, банковские карты, Kaspi QR (уточняется)',
    kk: 'Қолма-қол, банк карталары, Kaspi QR (нақтыланады)',
    en: 'Cash, bank cards, Kaspi QR (to be confirmed)',
  } as L,

  /**
   * Преимущества для блока «Почему нам доверяют».
   * confirmed: false — показывается с пометкой «демо», пока владелец не подтвердит.
   */
  advantages: [
    { id: 'pricing', confirmed: false },
    { id: 'approval', confirmed: false },
    { id: 'diagnostics', confirmed: false },
    { id: 'specialists', confirmed: false },
    { id: 'equipment', confirmed: false },
    { id: 'quality', confirmed: false },
    { id: 'photoreport', confirmed: false },
    { id: 'parts-choice', confirmed: false },
    { id: 'warranty', confirmed: false },
  ],

  /** Интеграции. Пустые значения = выключено. */
  integrations: {
    /** Google Tag Manager, например 'GTM-XXXXXXX'. Загружается только после согласия пользователя. */
    gtmId: '',
    /** GA4, например 'G-XXXXXXX' (если без GTM). */
    ga4Id: '',
    /** Серверный приёмник заявок (POST JSON). Пусто — заявка уходит только через WhatsApp. */
    bookingEndpoint: safeEndpoint(import.meta.env.VITE_BOOKING_ENDPOINT as string | undefined),
  },
}

/** Принимаем только https:// или путь на своём домене: заявки с персональными данными не уходят по http */
function safeEndpoint(url: string | undefined): string {
  const u = (url ?? '').trim()
  return /^https:\/\//i.test(u) || /^\/(?!\/)/.test(u) ? u : ''
}

export const isPhoneConfigured = () => company.phone.replace(/\D/g, '').length >= 11
export const isWhatsAppConfigured = () => company.whatsapp.replace(/\D/g, '').length >= 11
