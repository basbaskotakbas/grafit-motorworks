import type { CarComponent } from '../data/components'
import type { Service } from '../data/services'
import { HOUR_RATE, range, vehicleFactors } from './pricing'
import type { Vehicle } from './store'

export type Quote = { parts: [number, number]; labor: [number, number]; total: [number, number]; hours: number }

export function quoteComponent(c: CarComponent, v: Vehicle, variant: 'original' | 'analog'): Quote {
  const f = vehicleFactors(v)
  const base = variant === 'original' ? c.price[0] : c.price[1]
  const parts = range(base * f.parts)
  const labor = range(c.hours * HOUR_RATE * f.labor)
  return { parts, labor, total: [parts[0] + labor[0], parts[1] + labor[1]], hours: Math.round(c.hours * f.labor * 10) / 10 }
}

export function quoteService(s: Service, v: Vehicle): Quote {
  const f = vehicleFactors(v)
  const r = (n: number) => Math.round((n * f.labor) / 500) * 500
  const labor: [number, number] = [r(s.price[0]), r(s.price[1])]
  return { parts: [0, 0], labor, total: labor, hours: s.hours[1] }
}

/** Дополнительные работы калькулятора (демо-цены, ₸) */
export const extras = [
  { id: 'diag', price: 8000, hours: 0.5 },
  { id: 'disposal', price: 2500, hours: 0 },
  { id: 'wash', price: 5000, hours: 0.5 },
  { id: 'consumables', price: 3500, hours: 0 },
] as const
