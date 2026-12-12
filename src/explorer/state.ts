import { createStore } from '../lib/store'
import type { SystemId } from '../data/components'

export type Mode = 'exterior' | 'xray' | 'exploded' | 'focus' | 'repair'
export type View = 'iso' | 'front' | 'back' | 'top' | 'side'

/** Состояние 3D-студии (не сохраняется между визитами) */
export const explorerStore = createStore<{
  mode: Mode
  system: SystemId | null
  hovered: string | null
  /** Касание на телефоне: деталь выделена, карточка ещё не открыта */
  preview: string | null
  /** Открытая карточка детали */
  selected: string | null
  view: { name: View; n: number }
  focusPart: { id: string; n: number } | null
  pointer: { x: number; y: number }
}>('', {
  mode: 'exterior',
  system: null,
  hovered: null,
  preview: null,
  selected: null,
  view: { name: 'iso', n: 0 },
  focusPart: null,
  pointer: { x: 0, y: 0 },
})

export const setView = (name: View) => explorerStore.set((s) => ({ ...s, view: { name, n: s.view.n + 1 }, focusPart: null }))
export const openPart = (id: string) =>
  explorerStore.set((s) => ({ ...s, selected: id, preview: null, focusPart: { id, n: (s.focusPart?.n ?? 0) + 1 } }))
export const closePart = () => explorerStore.set((s) => ({ ...s, selected: null }))
export const setMode = (mode: Mode) =>
  explorerStore.set((s) => ({ ...s, mode, system: mode === 'focus' ? s.system ?? 'engine' : s.system, hovered: null, preview: null }))
