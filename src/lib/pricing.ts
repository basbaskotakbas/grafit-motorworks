import { brandById, type Tier } from '../data/vehicles'
import type { Vehicle } from './store'

/**
 * ДЕМО-МОДЕЛЬ ЦЕНООБРАЗОВАНИЯ
 * Базовые цены в данных — для автомобиля массового сегмента 5–10 лет.
 * Коэффициенты ниже подбираются владельцем под реальный прайс.
 * Все суммы показываются как ориентировочный диапазон.
 */
export const TIER_PARTS: Record<Tier, number> = { mass: 1, mid: 1.2, premium: 1.75, luxury: 2.6 }
export const TIER_LABOR: Record<Tier, number> = { mass: 1, mid: 1.1, premium: 1.4, luxury: 1.8 }
const ENGINE_FACTOR = { petrol: 1, diesel: 1.15, hybrid: 1.2, ev: 1.1, '': 1 } as const
const TRIM_FACTOR = { base: 1, comfort: 1.05, top: 1.12, '': 1 } as const

/** Стоимость нормо-часа (демо), ₸ */
export const HOUR_RATE = 12000

export type Factors = { parts: number; labor: number; known: boolean }

export function vehicleFactors(v: Vehicle): Factors {
  const b = brandById(v.brand)
  if (!b) return { parts: 1, labor: 1, known: false }
  const age = v.year ? new Date().getFullYear() - Number(v.year) : 7
  const ageLabor = age > 15 ? 1.15 : age > 10 ? 1.07 : 1
  const eng = ENGINE_FACTOR[v.engine]
  const trim = TRIM_FACTOR[v.trim]
  return { parts: TIER_PARTS[b.tier] * eng * trim, labor: TIER_LABOR[b.tier] * ageLabor * (v.engine === 'diesel' ? 1.1 : 1), known: true }
}

/** Диапазон: −10% … +20% от точечной оценки, округление до 500 ₸ */
export function range(value: number): [number, number] {
  const r = (n: number) => Math.round(n / 500) * 500
  return [r(value * 0.9), r(value * 1.2)]
}

export const sumRanges = (list: [number, number][]): [number, number] =>
  list.reduce<[number, number]>((a, b) => [a[0] + b[0], a[1] + b[1]], [0, 0])
