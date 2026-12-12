import { useSyncExternalStore } from 'react'
import type { Engine, Trim } from '../data/vehicles'

/** Небольшое хранилище с сохранением в localStorage — без внешних зависимостей. Пустой key = без сохранения. */
export function createStore<T>(key: string, initial: T) {
  let state: T = initial
  try {
    const raw = key ? localStorage.getItem(key) : null
    const parsed: unknown = raw ? JSON.parse(raw) : null
    // берём только обычный объект: строка, массив или null из подменённого хранилища игнорируются
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) state = { ...initial, ...(parsed as Partial<T>) }
  } catch {
    /* corrupted or unavailable storage: start clean */
  }
  const listeners = new Set<() => void>()
  const get = () => state
  const set = (next: T | ((s: T) => T)) => {
    state = typeof next === 'function' ? (next as (s: T) => T)(state) : next
    try {
      if (key) localStorage.setItem(key, JSON.stringify(state))
    } catch {
      /* ignore quota errors */
    }
    listeners.forEach((fn) => fn())
  }
  const subscribe = (fn: () => void) => {
    listeners.add(fn)
    return () => listeners.delete(fn)
  }
  function use(): T
  function use<S>(selector: (s: T) => S): S
  function use<S>(selector?: (s: T) => S) {
    return useSyncExternalStore(subscribe, () => (selector ? selector(state) : state))
  }
  return { get, set, use, subscribe }
}

/* ---------- Автомобиль клиента: общий для 3D, калькулятора, каталога и записи ---------- */
export type Vehicle = { brand: string; model: string; year: string; engine: Engine | ''; trim: Trim | ''; vin: string }
export const emptyVehicle: Vehicle = { brand: '', model: '', year: '', engine: '', trim: '', vin: '' }
export const vehicleStore = createStore<{ v: Vehicle }>('grafit.vehicle', { v: emptyVehicle })

/* ---------- Калькулятор ---------- */
export type EstimateItem =
  | { kind: 'part'; id: string; variant: 'original' | 'analog' }
  | { kind: 'service'; id: string }
  | { kind: 'extra'; id: string }
export type SavedEstimate = { id: string; at: string; vehicle: Vehicle; items: EstimateItem[]; total: [number, number] }
export const estimateStore = createStore<{ items: EstimateItem[]; saved: SavedEstimate[] }>('grafit.estimate', { items: [], saved: [] })

export function addToEstimate(item: EstimateItem) {
  estimateStore.set((s) => {
    const exists = s.items.some((i) => i.kind === item.kind && i.id === item.id)
    return exists
      ? { ...s, items: s.items.map((i) => (i.kind === item.kind && i.id === item.id ? item : i)) }
      : { ...s, items: [...s.items, item] }
  })
}
export function removeFromEstimate(kind: EstimateItem['kind'], id: string) {
  estimateStore.set((s) => ({ ...s, items: s.items.filter((i) => !(i.kind === kind && i.id === id)) }))
}

/* ---------- Каталог запчастей ---------- */
export const shopStore = createStore<{ cart: Record<string, number>; fav: string[]; compare: string[] }>('grafit.shop', {
  cart: {},
  fav: [],
  compare: [],
})

/* ---------- Черновик записи: заполняется из калькулятора, диагностики, 3D ---------- */
export type BookingDraft = { service: string; problem: string; parts: string[]; estimate: string }
export const bookingDraftStore = createStore<BookingDraft>('grafit.bookingDraft', { service: '', problem: '', parts: [], estimate: '' })

/* ---------- Настройки и согласия ---------- */
export const prefsStore = createStore<{ consent: 'unknown' | 'granted' | 'denied'; reduce3d: boolean }>('grafit.prefs', {
  consent: 'unknown',
  reduce3d: false,
})

/* ---------- Онлайн-консультант (открыт/закрыт) ---------- */
export const uiStore = createStore<{ chatOpen: boolean }>('', { chatOpen: false })
