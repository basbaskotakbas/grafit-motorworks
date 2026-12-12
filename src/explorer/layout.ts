/**
 * Раскладка универсальной демонстрационной схемы автомобиля.
 * Оси: x — длина (перед в +x), y — высота, z — ширина. Единица ≈ 1 метр.
 * Каждый экземпляр детали — отдельная группа с позицией и вектором Exploded View.
 * Чтобы заменить схему реалистичной GLB-моделью, сопоставьте имена мешей с id из data/components.ts
 * (см. docs/3D-MODEL.md).
 */
export type V3 = [number, number, number]
export type Inst = { id: string; key: string; pos: V3; explode: V3; variant?: string; side?: 1 | -1; axle?: 'f' | 'r' }

export const WHEEL_X = 1.38
export const WHEEL_Y = 0.34
export const WHEEL_Z = 0.8

const corners: { axle: 'f' | 'r'; side: 1 | -1; x: number }[] = [
  { axle: 'f', side: 1, x: WHEEL_X },
  { axle: 'f', side: -1, x: WHEEL_X },
  { axle: 'r', side: 1, x: -WHEEL_X },
  { axle: 'r', side: -1, x: -WHEEL_X },
]

const perCorner = (id: string, f: (c: (typeof corners)[number]) => { pos: V3; explode: V3 }): Inst[] =>
  corners.map((c) => ({ id, key: `${id}-${c.axle}${c.side > 0 ? 'l' : 'r'}`, side: c.side, axle: c.axle, ...f(c) }))

export const instances: Inst[] = [
  { id: 'engine', key: 'engine', pos: [1.42, 0.58, 0], explode: [0, 0.5, 0] },
  { id: 'pistons', key: 'pistons', pos: [1.42, 0.66, 0], explode: [0, 1.15, 0] },
  { id: 'crankshaft', key: 'crankshaft', pos: [1.42, 0.42, 0], explode: [0, -0.02, 0] },
  { id: 'turbo', key: 'turbo', pos: [1.42, 0.6, -0.4], explode: [0, 0.5, -0.5] },
  { id: 'timing', key: 'timing', pos: [1.77, 0.62, 0], explode: [0.5, 0.5, 0] },
  { id: 'oilFilter', key: 'oilFilter', pos: [1.62, 0.38, 0.3], explode: [0.15, 0.1, 0.4] },
  { id: 'airFilter', key: 'airFilter', pos: [1.66, 0.84, -0.36], explode: [0.25, 0.8, -0.25] },
  { id: 'gearbox', key: 'gearbox', pos: [0.74, 0.55, 0], explode: [-0.25, 0.05, 0] },
  { id: 'gearbox', key: 'driveline', pos: [-0.5, 0.38, 0], variant: 'driveline', explode: [-0.2, -0.12, 0] },
  { id: 'clutch', key: 'clutch', pos: [1.07, 0.55, 0], explode: [0.02, 0.28, 0] },
  { id: 'radiator', key: 'radiator', pos: [2.0, 0.6, 0], explode: [0.55, 0.05, 0] },
  { id: 'ac', key: 'ac-cond', pos: [2.08, 0.6, 0], variant: 'condenser', explode: [0.85, 0.05, 0] },
  { id: 'ac', key: 'ac-comp', pos: [1.72, 0.44, -0.3], variant: 'compressor', explode: [0.35, -0.05, -0.35] },
  { id: 'battery', key: 'battery', pos: [1.56, 0.8, 0.56], explode: [0.1, 0.65, 0.35] },
  { id: 'alternator', key: 'alternator', pos: [1.68, 0.74, 0.28], explode: [0.3, 0.6, 0.4] },
  { id: 'starter', key: 'starter', pos: [1.1, 0.42, -0.26], explode: [0, -0.1, -0.4] },
  { id: 'ecu', key: 'ecu', pos: [0.86, 0.86, 0.52], explode: [0, 0.6, 0.3] },
  { id: 'steeringRack', key: 'steeringRack', pos: [1.18, 0.36, 0], explode: [0.35, -0.08, 0] },
  { id: 'fuel', key: 'fuel-tank', pos: [-0.95, 0.36, 0.05], variant: 'tank', explode: [0, -0.28, 0.1] },
  { id: 'fuel', key: 'fuel-line', pos: [0.2, 0.27, 0.2], variant: 'line', explode: [0, -0.2, 0.35] },
  { id: 'exhaust', key: 'exhaust', pos: [-0.25, 0.3, -0.26], explode: [0, -0.32, -0.25] },
  ...perCorner('tire', (c) => ({ pos: [c.x, WHEEL_Y, c.side * WHEEL_Z], explode: [0, 0, c.side * 0.85] })),
  ...perCorner('wheel', (c) => ({ pos: [c.x, WHEEL_Y, c.side * WHEEL_Z], explode: [0, 0, c.side * 0.55] })),
  ...perCorner('brakeDisc', (c) => ({ pos: [c.x, WHEEL_Y, c.side * 0.66], explode: [0, 0, c.side * 0.32] })),
  ...perCorner('brakePads', (c) => ({ pos: [c.x - 0.12, WHEEL_Y + 0.13, c.side * 0.66], explode: [-0.05, 0.08, c.side * 0.42] })),
  ...perCorner('caliper', (c) => ({ pos: [c.x - 0.13, WHEEL_Y + 0.14, c.side * 0.66], explode: [-0.12, 0.16, c.side * 0.3] })),
  ...perCorner('shock', (c) => ({ pos: [c.x + (c.axle === 'f' ? -0.04 : 0.04), 0.7, c.side * 0.56], explode: [0, 0.32, c.side * 0.12] })),
  ...perCorner('spring', (c) => ({ pos: [c.x + (c.axle === 'f' ? -0.04 : 0.04), 0.68, c.side * 0.56], explode: [0, 0.62, c.side * 0.2] })),
  ...perCorner('controlArm', (c) => ({ pos: [c.x, 0.27, c.side * 0.44], explode: [0, -0.14, c.side * 0.18] })),
]

/** Первый экземпляр детали: используется для подписи, маркеров и полёта камеры */
export const anchorOf = (id: string) => instances.find((i) => i.id === id)!
