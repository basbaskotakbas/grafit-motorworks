import { l, type L } from '../i18n/l'

/**
 * Обслуживаемые марки. Список редактирует владелец.
 * tier влияет на демо-расчёт стоимости: mass / mid / premium / luxury.
 */
export type Tier = 'mass' | 'mid' | 'premium' | 'luxury'
export type Brand = { id: string; name: string; tier: Tier; origin: 'jp' | 'de' | 'kr' | 'us' | 'cn'; models: string[] }

export const brands: Brand[] = [
  { id: 'toyota', name: 'Toyota', tier: 'mid', origin: 'jp', models: ['Camry', 'Corolla', 'RAV4', 'Land Cruiser Prado', 'Land Cruiser 300', 'Highlander'] },
  { id: 'lexus', name: 'Lexus', tier: 'premium', origin: 'jp', models: ['ES', 'RX', 'NX', 'LX', 'GX'] },
  { id: 'bmw', name: 'BMW', tier: 'premium', origin: 'de', models: ['3 Series', '5 Series', '7 Series', 'X3', 'X5', 'X7'] },
  { id: 'mercedes', name: 'Mercedes-Benz', tier: 'premium', origin: 'de', models: ['C-Class', 'E-Class', 'S-Class', 'GLC', 'GLE', 'G-Class'] },
  { id: 'audi', name: 'Audi', tier: 'premium', origin: 'de', models: ['A4', 'A6', 'A8', 'Q5', 'Q7', 'Q8'] },
  { id: 'porsche', name: 'Porsche', tier: 'luxury', origin: 'de', models: ['Cayenne', 'Macan', 'Panamera', '911', 'Taycan'] },
  { id: 'volkswagen', name: 'Volkswagen', tier: 'mid', origin: 'de', models: ['Polo', 'Passat', 'Tiguan', 'Touareg', 'Jetta'] },
  { id: 'hyundai', name: 'Hyundai', tier: 'mass', origin: 'kr', models: ['Accent', 'Elantra', 'Sonata', 'Tucson', 'Santa Fe', 'Palisade'] },
  { id: 'kia', name: 'Kia', tier: 'mass', origin: 'kr', models: ['Rio', 'Cerato', 'K5', 'Sportage', 'Sorento', 'Carnival'] },
  { id: 'nissan', name: 'Nissan', tier: 'mid', origin: 'jp', models: ['Qashqai', 'X-Trail', 'Teana', 'Patrol', 'Pathfinder'] },
  { id: 'honda', name: 'Honda', tier: 'mid', origin: 'jp', models: ['Civic', 'Accord', 'CR-V', 'Pilot'] },
  { id: 'mazda', name: 'Mazda', tier: 'mid', origin: 'jp', models: ['Mazda3', 'Mazda6', 'CX-5', 'CX-9'] },
  { id: 'chevrolet', name: 'Chevrolet', tier: 'mass', origin: 'us', models: ['Cobalt', 'Onix', 'Tracker', 'Malibu', 'Tahoe'] },
  { id: 'ford', name: 'Ford', tier: 'mid', origin: 'us', models: ['Focus', 'Mondeo', 'Kuga', 'Explorer'] },
  { id: 'geely', name: 'Geely', tier: 'mass', origin: 'cn', models: ['Coolray', 'Atlas Pro', 'Monjaro', 'Tugella'] },
  { id: 'chery', name: 'Chery', tier: 'mass', origin: 'cn', models: ['Tiggo 4 Pro', 'Tiggo 7 Pro', 'Tiggo 8 Pro', 'Arrizo 8'] },
  { id: 'haval', name: 'Haval', tier: 'mass', origin: 'cn', models: ['Jolion', 'H6', 'Dargo', 'H9'] },
  { id: 'byd', name: 'BYD', tier: 'mid', origin: 'cn', models: ['Song Plus', 'Han', 'Seal', 'Atto 3'] },
  { id: 'subaru', name: 'Subaru', tier: 'mid', origin: 'jp', models: ['Forester', 'Outback', 'XV'] },
  { id: 'mitsubishi', name: 'Mitsubishi', tier: 'mass', origin: 'jp', models: ['Outlander', 'Pajero Sport', 'ASX'] },
  { id: 'land-rover', name: 'Land Rover', tier: 'luxury', origin: 'de', models: ['Range Rover', 'Range Rover Sport', 'Defender', 'Discovery'] },
]

export type Engine = 'petrol' | 'diesel' | 'hybrid' | 'ev'
export const engines: { id: Engine; label: L }[] = [
  { id: 'petrol', label: l('Бензин', 'Бензин', 'Petrol') },
  { id: 'diesel', label: l('Дизель', 'Дизель', 'Diesel') },
  { id: 'hybrid', label: l('Гибрид', 'Гибрид', 'Hybrid') },
  { id: 'ev', label: l('Электро', 'Электр', 'Electric') },
]

export type Trim = 'base' | 'comfort' | 'top'
export const trims: { id: Trim; label: L }[] = [
  { id: 'base', label: l('Базовая', 'Базалық', 'Base') },
  { id: 'comfort', label: l('Средняя', 'Орташа', 'Mid') },
  { id: 'top', label: l('Максимальная', 'Толық', 'Top') },
]

export const tierLabel: Record<Tier, L> = {
  mass: l('массовый сегмент', 'жаппай сегмент', 'mass market'),
  mid: l('средний сегмент', 'орта сегмент', 'mid segment'),
  premium: l('премиум', 'премиум', 'premium'),
  luxury: l('люкс', 'люкс', 'luxury'),
}

export const brandById = (id: string) => brands.find((b) => b.id === id)
