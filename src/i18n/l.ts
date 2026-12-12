export type Lang = 'ru' | 'kk' | 'en'
export const LANGS: Lang[] = ['ru', 'kk', 'en']

/** Локализованная строка: одно значение на каждый язык интерфейса */
export type L = Record<Lang, string>
export type LList = Record<Lang, string[]>

/** Короткая запись локализованной строки: l('рус', 'қаз', 'eng') */
export const l = (ru: string, kk: string, en: string): L => ({ ru, kk, en })
export const ll = (ru: string[], kk: string[], en: string[]): LList => ({ ru, kk, en })
