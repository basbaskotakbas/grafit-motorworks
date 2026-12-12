import { useId } from 'react'
import { useI18n } from '../i18n'
import { brands, brandById, engines, trims, tierLabel } from '../data/vehicles'
import { vehicleStore, emptyVehicle, type Vehicle } from '../lib/store'
import { isValidVin } from '../lib/format'

const YEARS = Array.from({ length: 2026 - 1995 + 1 }, (_, i) => String(2026 - i))

/** Выбор автомобиля: общий для 3D-модели, калькулятора, каталога и записи */
export function VehiclePicker({ showVin = true, cols = 'md:grid-cols-3', errors }: { showVin?: boolean; cols?: string; errors?: Partial<Record<keyof Vehicle, string>> }) {
  const { t, tx } = useI18n()
  const { v } = vehicleStore.use()
  const id = useId()
  const set = (patch: Partial<Vehicle>) => vehicleStore.set((s) => ({ v: { ...s.v, ...patch } }))
  const brand = brandById(v.brand)

  return (
    <div className="grid gap-4">
      <div className={`grid gap-4 sm:grid-cols-2 ${cols}`}>
        <label className="field" htmlFor={`${id}-b`}>
          <span>{tx('Марка', 'Маркасы', 'Make')}</span>
          <select
            id={`${id}-b`}
            className="input"
            value={v.brand}
            aria-invalid={!!errors?.brand}
            onChange={(e) => set({ brand: e.target.value, model: '' })}
          >
            <option value="">{tx('Выберите марку', 'Маркасын таңдаңыз', 'Choose a make')}</option>
            {brands.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </select>
          {errors?.brand && <small className="err">{errors.brand}</small>}
        </label>
        <label className="field" htmlFor={`${id}-m`}>
          <span>{tx('Модель', 'Моделі', 'Model')}</span>
          <select id={`${id}-m`} className="input" value={v.model} disabled={!brand} aria-invalid={!!errors?.model} onChange={(e) => set({ model: e.target.value })}>
            <option value="">{tx('Выберите модель', 'Моделін таңдаңыз', 'Choose a model')}</option>
            {brand?.models.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
            {brand && <option value="other">{tx('Другая модель', 'Басқа модель', 'Other model')}</option>}
          </select>
          {errors?.model && <small className="err">{errors.model}</small>}
        </label>
        <label className="field" htmlFor={`${id}-y`}>
          <span>{tx('Год выпуска', 'Шыққан жылы', 'Year')}</span>
          <select id={`${id}-y`} className="input" value={v.year} aria-invalid={!!errors?.year} onChange={(e) => set({ year: e.target.value })}>
            <option value="">{tx('Год', 'Жыл', 'Year')}</option>
            {YEARS.map((y) => (
              <option key={y}>{y}</option>
            ))}
          </select>
          {errors?.year && <small className="err">{errors.year}</small>}
        </label>
        <label className="field" htmlFor={`${id}-e`}>
          <span>{tx('Тип двигателя', 'Қозғалтқыш түрі', 'Engine type')}</span>
          <select id={`${id}-e`} className="input" value={v.engine} onChange={(e) => set({ engine: e.target.value as Vehicle['engine'] })}>
            <option value="">{tx('Не выбран', 'Таңдалмаған', 'Not set')}</option>
            {engines.map((e) => (
              <option key={e.id} value={e.id}>
                {t(e.label)}
              </option>
            ))}
          </select>
        </label>
        <label className="field" htmlFor={`${id}-t`}>
          <span>{tx('Комплектация', 'Жиынтықтама', 'Trim')}</span>
          <select id={`${id}-t`} className="input" value={v.trim} onChange={(e) => set({ trim: e.target.value as Vehicle['trim'] })}>
            <option value="">{tx('Не выбрана', 'Таңдалмаған', 'Not set')}</option>
            {trims.map((e) => (
              <option key={e.id} value={e.id}>
                {t(e.label)}
              </option>
            ))}
          </select>
        </label>
        {showVin && (
          <label className="field" htmlFor={`${id}-v`}>
            <span>
              VIN <span className="text-dim">· {tx('необязательно', 'міндетті емес', 'optional')}</span>
            </span>
            <input
              id={`${id}-v`}
              className="input uppercase"
              value={v.vin}
              maxLength={17}
              autoComplete="off"
              spellCheck={false}
              placeholder="XTA00000000000000"
              aria-invalid={!isValidVin(v.vin)}
              aria-describedby={`${id}-vh`}
              onChange={(e) => set({ vin: e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '') })}
            />
            <small id={`${id}-vh`} className={isValidVin(v.vin) ? 'text-[12px] text-dim' : 'err'}>
              {isValidVin(v.vin)
                ? tx('17 символов, без букв I, O, Q', '17 таңба, I, O, Q әріптерінсіз', '17 characters, no I, O or Q')
                : tx('VIN должен содержать 17 символов без I, O, Q', 'VIN I, O, Q-сыз 17 таңбадан тұруы керек', 'A VIN has 17 characters without I, O or Q')}
            </small>
          </label>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-muted">
        {brand ? (
          <span>
            {tx('Расчёт для сегмента', 'Есептеу сегменті', 'Pricing segment')}: <b className="text-fg">{t(tierLabel[brand.tier])}</b>
          </span>
        ) : (
          <span>{tx('Без выбора автомобиля цены показываются для массового сегмента.', 'Көлік таңдалмаса, бағалар жаппай сегмент үшін көрсетіледі.', 'Without a car selected, prices are shown for the mass-market segment.')}</span>
        )}
        {v.brand && (
          <button type="button" className="link min-h-9 text-fg" onClick={() => vehicleStore.set({ v: emptyVehicle })}>
            {tx('Сбросить автомобиль', 'Көлікті тазалау', 'Clear car')}
          </button>
        )}
      </div>
    </div>
  )
}

export function vehicleLabel(v: Vehicle) {
  const b = brandById(v.brand)
  if (!b) return ''
  return [b.name, v.model === 'other' ? '' : v.model, v.year].filter(Boolean).join(' ')
}
