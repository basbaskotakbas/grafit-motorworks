/**
 * ЕДИНЫЙ ИСТОЧНИК ДАННЫХ КОМПАНИИ
 * --------------------------------
 * Всё, что относится к автосервису Kaskad PRO, редактируется здесь.
 * От hours и timezone работает индикатор «Открыто/Закрыто» и слоты онлайн-записи.
 */
import type { L } from '../i18n/l'

export type DayHours = { open: string; close: string } | null

/** Направления сервиса: у каждого свой телефон и WhatsApp */
export type LineId = 'oil' | 'detailing'
export type ContactLine = { label: L; phone: string; phoneDisplay: string; whatsapp: string }

const lines: Record<LineId, ContactLine> = {
  oil: {
    label: { ru: 'ТО и замена масла', kk: 'ТҚ және май ауыстыру', en: 'Service & oil change' },
    phone: '+77015415545',
    phoneDisplay: '+7 701 541 55 45',
    whatsapp: '77015415545',
  },
  detailing: {
    label: { ru: 'Детейлинг', kk: 'Детейлинг', en: 'Detailing' },
    phone: '+77011010155',
    phoneDisplay: '+7 701 101 01 55',
    whatsapp: '77011010155',
  },
}

export const company = {
  demoMode: false,

  name: 'Kaskad PRO',
  shortName: 'KASKAD PRO',
  /** Подразделения под одной крышей */
  divisions: {
    ru: 'Центр замены масла · Kaskad PRO Detailing · официальный Mobil 1 Center',
    kk: 'Май ауыстыру орталығы · Kaskad PRO Detailing · ресми Mobil 1 Center',
    en: 'Oil change centre · Kaskad PRO Detailing · official Mobil 1 Center',
  } as L,
  /** Канонический домен сайта — для canonical, sitemap, Open Graph. Замените на реальный домен перед запуском. */
  siteUrl: 'https://kaskad-pro.example',

  city: { ru: 'Шымкент', kk: 'Шымкент', en: 'Shymkent' } as L,
  address: {
    ru: 'г. Шымкент, Каратауский район, мкр. Кайтпас-1, ул. Байтерекова, 724',
    kk: 'Шымкент қ., Қаратау ауданы, Қайтпас-1 ш/а, Байтереков к-сі, 724',
    en: '724 Baiterekov St, Kaitpas-1, Karatau District, Shymkent',
  } as L,
  /** Как добраться */
  landmark: {
    ru: 'Рядом остановка «Улица Майтобе» · 5 парковочных мест',
    kk: '«Майтөбе көшесі» аялдамасының жанында · 5 тұрақ орны',
    en: 'Next to the “Maitobe Street” bus stop · 5 parking spaces',
  } as L,
  /** Строка для поиска маршрута в Google Maps / 2GIS */
  mapQuery: 'Шымкент, улица Байтерекова, 724',
  twoGisCity: 'shymkent',

  /** Основная линия (ТО и масло) — для шапки, подвала и общих кнопок */
  phone: lines.oil.phone,
  phoneDisplay: lines.oil.phoneDisplay,
  whatsapp: lines.oil.whatsapp,
  /** Все линии: замена масла и детейлинг */
  lines,

  email: 'kaskad724@gmail.com',
  instagram: [
    { handle: '@kaskad_autoservice', url: 'https://instagram.com/kaskad_autoservice' },
    { handle: '@kaskad_pro', url: 'https://instagram.com/kaskad_pro' },
  ],
  googleMapsUrl: '',
  twoGisUrl: '',
  googleReviewUrl: '',

  /** Рейтинги на картах */
  ratings: [
    { source: '2GIS', value: 5.0, count: 900, plus: true },
    { source: { ru: 'Яндекс Карты', kk: 'Яндекс Карталар', en: 'Yandex Maps' } as L, value: 5.0, count: 190, plus: false },
  ] as { source: string | L; value: number; count: number; plus: boolean }[],

  /** Часовой пояс компании (с 2024 года весь Казахстан живёт по UTC+5) */
  timezone: 'Asia/Almaty',
  /** 0 = воскресенье … 6 = суббота. Пн–Сб 10:00–18:00, Вс — выходной */
  hours: {
    0: null,
    1: { open: '10:00', close: '18:00' },
    2: { open: '10:00', close: '18:00' },
    3: { open: '10:00', close: '18:00' },
    4: { open: '10:00', close: '18:00' },
    5: { open: '10:00', close: '18:00' },
    6: { open: '10:00', close: '18:00' },
  } as Record<number, DayHours>,

  /**
   * Гарантия. Пока не подтверждена владельцем — на сайте показывается
   * «условия гарантии уточняйте у мастера».
   */
  warranty: null as L | null,

  payment: {
    ru: 'Банковская карта, наличные, Kaspi QR, перевод. Работаем в опт и в розницу.',
    kk: 'Банк картасы, қолма-қол, Kaspi QR, аударым. Көтерме және бөлшек саудамен жұмыс істейміз.',
    en: 'Bank card, cash, Kaspi QR or bank transfer. Wholesale and retail.',
  } as L,

  /** Преимущества для блока «Почему нам доверяют» (тексты — в data/content.ts) */
  advantages: [
    { id: 'mobil1', confirmed: true },
    { id: 'rating2gis', confirmed: true },
    { id: 'ratingYandex', confirmed: true },
    { id: 'awards', confirmed: true },
    { id: 'free-oil-change', confirmed: true },
    { id: 'two-directions', confirmed: true },
    { id: 'lounge', confirmed: true },
    { id: 'coffee', confirmed: true },
    { id: 'loyalty', confirmed: true },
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

export const isPhoneConfigured = (line: LineId = 'oil') => company.lines[line].phone.replace(/\D/g, '').length >= 11
export const isWhatsAppConfigured = (line: LineId = 'oil') => company.lines[line].whatsapp.replace(/\D/g, '').length >= 11
