import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, ImagePlus, Info } from 'lucide-react'
import { useI18n } from '../i18n'
import { ui } from '../i18n/ui'
import { company } from '../config/company'
import { services, serviceBySlug, serviceGroups, lineForService } from '../data/services'
import { componentById } from '../data/components'
import { brandById } from '../data/vehicles'
import { useSeo } from '../lib/seo'
import { bookingDraftStore, vehicleStore, type Vehicle } from '../lib/store'
import { formatKzPhone, isValidKzPhone, isValidVin } from '../lib/format'
import { composeMessage, openWhatsApp } from '../lib/contact'
import { track } from '../lib/analytics'
import { PageHead } from '../components/Page'
import { VehiclePicker, vehicleLabel } from '../components/VehiclePicker'
import { WaIcon } from '../components/Chrome'

type Form = { service: string; problem: string; date: string; time: string; name: string; phone: string; comment: string; consent: boolean; website: string }

const STEPS = [
  ['Автомобиль', 'Көлік', 'Car'],
  ['Услуга', 'Қызмет', 'Service'],
  ['Проблема', 'Мәселе', 'Problem'],
  ['Дата и время', 'Күні мен уақыты', 'Date and time'],
  ['Контакты', 'Байланыс', 'Contacts'],
  ['Проверка', 'Тексеру', 'Review'],
] as const

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

function slotsFor(date: string) {
  if (!date) return []
  const day = new Date(date + 'T12:00:00').getDay()
  const h = company.hours[day]
  if (!h) return []
  const [o] = h.open.split(':').map(Number)
  const [c] = h.close.split(':').map(Number)
  const out: string[] = []
  for (let x = o; x <= c - 1; x++) out.push(`${String(x).padStart(2, '0')}:00`)
  return out
}

export default function Booking() {
  const { t, tx, lang } = useI18n()
  useSeo(
    tx('Онлайн-запись на ремонт и обслуживание', 'Жөндеу мен қызмет көрсетуге онлайн-жазылу', 'Book a repair or service online'),
    tx('Запишитесь в автосервис за пару минут без регистрации. Мастер перезвонит и подтвердит время.', 'Автосервиске тіркелусіз бірнеше минутта жазылыңыз. Шебер қайта қоңырау шалып, уақытты растайды.', 'Book in a couple of minutes, no account needed. A technician calls back to confirm the time.'),
  )
  const [params] = useSearchParams()
  const draft = bookingDraftStore.use()
  const { v } = vehicleStore.use()
  const [step, setStep] = useState(0)
  const [f, setF] = useState<Form>(() => ({
    service: params.get('service') ?? draft.service ?? '',
    problem: draft.problem,
    date: '',
    time: '',
    name: '',
    phone: '',
    comment: '',
    consent: false,
    website: '',
  }))
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error' | 'composed'>('idle')
  const started = useRef(false)
  const head = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    head.current?.focus()
  }, [step])

  const set = <K extends keyof Form>(k: K, val: Form[K]) => {
    if (!started.current) {
      started.current = true
      track('form_start', { form: 'booking' })
    }
    setF((s) => ({ ...s, [k]: val }))
    setErrors((e) => ({ ...e, [k]: '' }))
  }

  const today = useMemo(() => new Date(), [])
  const minDate = iso(today)
  const maxDate = iso(new Date(today.getTime() + 60 * 864e5))
  const slots = slotsFor(f.date)
  const service = serviceBySlug(f.service)
  const partNames = draft.parts.map((id) => componentById(id)).filter(Boolean).map((c) => t(c!.name))
  const req = t(ui.common.required)

  function validate(s: number): boolean {
    const e: Record<string, string> = {}
    if (s === 0) {
      if (!v.brand) e.brand = req
      if (!v.model) e.model = req
      if (!v.year) e.year = req
      if (!isValidVin(v.vin)) e.vin = tx('Проверьте VIN', 'VIN тексеріңіз', 'Check the VIN')
    }
    if (s === 1 && !(f.service === 'unknown' || serviceBySlug(f.service))) e.service = tx('Выберите услугу или «Не знаю, нужна диагностика»', 'Қызметті немесе «Білмеймін, диагностика керек» таңдаңыз', 'Pick a service or “Not sure, I need diagnostics”')
    if (s === 2 && f.problem.trim().length < 5) e.problem = tx('Опишите проблему хотя бы парой слов', 'Мәселені кем дегенде бірнеше сөзбен сипаттаңыз', 'Describe the problem in a few words')
    if (s === 3) {
      if (!f.date) e.date = req
      else if (f.date < minDate || f.date > maxDate) e.date = tx('Выберите дату в пределах двух месяцев', 'Екі ай ішіндегі күнді таңдаңыз', 'Pick a date within the next two months')
      else if (!slotsFor(f.date).length) e.date = tx('В этот день сервис не работает', 'Бұл күні сервис жұмыс істемейді', 'The service is closed that day')
      if (!f.time) e.time = req
      else if (!slotsFor(f.date).includes(f.time)) e.time = tx('Выберите время из списка', 'Тізімнен уақытты таңдаңыз', 'Choose a time from the list')
    }
    if (s === 4) {
      if (f.name.trim().length < 2) e.name = tx('Укажите имя', 'Атыңызды көрсетіңіз', 'Enter your name')
      if (!isValidKzPhone(f.phone)) e.phone = tx('Номер в формате +7 (7XX) XXX-XX-XX', '+7 (7XX) XXX-XX-XX форматындағы нөмір', 'Use the format +7 (7XX) XXX-XX-XX')
    }
    if (s === 5 && !f.consent) e.consent = tx('Нужно согласие на обработку данных', 'Деректерді өңдеуге келісім қажет', 'Consent to data processing is required')
    setErrors(e)
    return Object.keys(e).length === 0
  }
  const next = () => validate(step) && setStep((s) => Math.min(5, s + 1))
  const back = () => setStep((s) => Math.max(0, s - 1))

  const serviceName = f.service === 'unknown' ? tx('Не знаю — нужна диагностика', 'Білмеймін — диагностика керек', 'Not sure — diagnostics needed') : service ? t(service.name) : ''
  const dateText = f.date ? new Date(f.date + 'T12:00:00').toLocaleDateString(lang === 'kk' ? 'kk-KZ' : lang === 'en' ? 'en-GB' : 'ru-RU', { weekday: 'short', day: 'numeric', month: 'long' }) : ''

  const message = composeMessage(`${t(ui.wa.hello)} ${tx('Хочу записаться на обслуживание.', 'Қызмет көрсетуге жазылғым келеді.', 'I would like to book a service.')}`, [
    [tx('Имя', 'Аты', 'Name'), f.name],
    [tx('Телефон', 'Телефон', 'Phone'), f.phone],
    [tx('Автомобиль', 'Көлік', 'Car'), vehicleLabel(v)],
    [tx('Год выпуска', 'Шыққан жылы', 'Year'), v.year],
    ['VIN', v.vin],
    [tx('Услуга', 'Қызмет', 'Service'), serviceName],
    [tx('Выбранные детали', 'Таңдалған бөлшектер', 'Selected parts'), partNames.join(', ')],
    [tx('Описание проблемы', 'Мәселенің сипаттамасы', 'Problem'), f.problem],
    [tx('Предварительная стоимость', 'Алдын ала құны', 'Preliminary cost'), draft.estimate],
    [tx('Желаемая дата и время', 'Қалаған күні мен уақыты', 'Preferred date and time'), dateText && `${dateText}, ${f.time}`],
    [tx('Комментарий', 'Түсініктеме', 'Comment'), f.comment],
  ])

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (f.website) return // honeypot: бот заполнил скрытое поле
    // Проверяем все шаги, а не только последний: данные могли измениться после возврата назад
    for (let s = 0; s <= 5; s++) {
      if (!validate(s)) {
        setStep(s)
        return
      }
    }
    track('booking_submit', { service: f.service, channel: company.integrations.bookingEndpoint ? 'server' : 'whatsapp' })
    if (company.integrations.bookingEndpoint) {
      setStatus('sending')
      try {
        const res = await fetch(company.integrations.bookingEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'omit',
          body: JSON.stringify({
            vehicle: v as Vehicle,
            service: f.service,
            problem: f.problem.trim(),
            date: f.date,
            time: f.time,
            name: f.name.trim(),
            phone: f.phone,
            comment: f.comment.trim(),
            consent: f.consent,
            parts: draft.parts,
            estimate: draft.estimate,
            lang,
          }),
        })
        if (!res.ok) throw new Error(String(res.status))
        setStatus('sent')
        bookingDraftStore.set({ service: '', problem: '', parts: [], estimate: '' })
      } catch {
        setStatus('error')
      }
      return
    }
    setStatus('composed')
    openWhatsApp(message, 'booking', lineForService(f.service))
  }

  const brand = brandById(v.brand)

  return (
    <>
      <PageHead
        title={t(ui.nav.booking)}
        label={tx('Без регистрации', 'Тіркелусіз', 'No account needed')}
        lead={tx('Шесть коротких шагов. Дата и время — ваше пожелание: мастер перезвонит и подтвердит запись.', 'Алты қысқа қадам. Күні мен уақыты — сіздің қалауыңыз: шебер қайта қоңырау шалып, жазылуды растайды.', 'Six short steps. The date and time are your preference: a technician will call back to confirm.')}
      />
      <section className="section !pt-10">
        <div className="wrap grid gap-10 lg:grid-cols-[260px_1fr] lg:gap-16">
          <ol className="no-scrollbar flex gap-2 overflow-x-auto lg:grid lg:content-start lg:gap-0 lg:border-l lg:border-line" aria-label={tx('Шаги записи', 'Жазылу қадамдары', 'Booking steps')}>
            {STEPS.map((s, i) => (
              <li key={i} className="shrink-0">
                <button
                  type="button"
                  disabled={i > step}
                  onClick={() => i < step && setStep(i)}
                  aria-current={i === step ? 'step' : undefined}
                  className={`flex min-h-11 items-center gap-3 rounded-full border px-4 text-[14px] transition lg:-ml-px lg:rounded-none lg:border-y-0 lg:border-r-0 lg:border-l-2 lg:px-5 ${
                    i === step ? 'border-signal text-fg' : i < step ? 'border-line text-metal hover:text-fg lg:border-transparent' : 'border-line text-dim lg:border-transparent'
                  }`}
                >
                  <span className={`num grid size-6 place-items-center rounded-full text-[12px] font-bold ${i < step ? 'bg-ok/20 text-ok' : i === step ? 'bg-signal text-ink' : 'bg-steel'}`}>{i < step ? <Check size={13} aria-hidden="true" /> : i + 1}</span>
                  {lang === 'kk' ? s[1] : lang === 'en' ? s[2] : s[0]}
                </button>
              </li>
            ))}
          </ol>

          <form onSubmit={submit} noValidate className="panel grid gap-8 p-6 md:p-10">
            <h2 ref={head} tabIndex={-1} className="text-[1.6rem] outline-none">
              {tx('Шаг', 'Қадам', 'Step')} {step + 1}. {lang === 'kk' ? STEPS[step][1] : lang === 'en' ? STEPS[step][2] : STEPS[step][0]}
            </h2>

            {step === 0 && <VehiclePicker errors={errors} />}

            {step === 1 && (
              <fieldset className="grid gap-3">
                <legend className="sr-only">{tx('Услуга', 'Қызмет', 'Service')}</legend>
                {[
                  { key: 'unknown', title: '', items: [{ slug: 'unknown', label: tx('Не знаю — нужна диагностика', 'Білмеймін — диагностика керек', 'Not sure — I need diagnostics') }] },
                  ...(Object.keys(serviceGroups) as (keyof typeof serviceGroups)[]).map((g) => ({
                    key: g,
                    title: t(serviceGroups[g]),
                    items: services.filter((s) => s.group === g).map((s) => ({ slug: s.slug, label: t(s.name) })),
                  })),
                ].map((grp) => (
                  <div key={grp.key} className="grid gap-2">
                    {grp.title && <p className="label mt-3">{grp.title}</p>}
                    <div className="grid gap-2 sm:grid-cols-2">
                      {grp.items.map((o) => (
                        <label key={o.slug} className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-md border px-4 py-3 text-[15px] transition ${f.service === o.slug ? 'border-signal bg-signal/10' : 'border-line hover:border-line-strong'}`}>
                          <input type="radio" name="service" value={o.slug} checked={f.service === o.slug} onChange={() => set('service', o.slug)} className="size-4 accent-[#ff5b1f]" />
                          {o.label}
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
                {errors.service && <p className="err">{errors.service}</p>}
              </fieldset>
            )}

            {step === 2 && (
              <div className="grid gap-5">
                {partNames.length > 0 && (
                  <p className="text-[14px] text-muted">
                    {tx('Детали из 3D-модели', '3D-модельдегі бөлшектер', 'Parts from the 3D model')}: <b className="text-fg">{partNames.join(', ')}</b>
                    {draft.estimate && <> · {draft.estimate}</>}
                  </p>
                )}
                <label className="field">
                  <span>{tx('Что происходит с автомобилем?', 'Көлікпен не болып жатыр?', 'What is happening with the car?')}</span>
                  <textarea className="input min-h-36" maxLength={1500} value={f.problem} aria-invalid={!!errors.problem} onChange={(e) => set('problem', e.target.value)} placeholder={tx('Например: стук спереди справа на неровностях, появился неделю назад', 'Мысалы: кедір-бұдырда алдыңғы оң жақтан тарсыл, бір апта бұрын пайда болды', 'For example: a knock from the front right over bumps, started a week ago')} />
                  {errors.problem && <small className="err">{errors.problem}</small>}
                </label>
                <div className="flex items-start gap-3 rounded-md border border-dashed border-line-strong p-4 text-[14px] text-muted">
                  <ImagePlus size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>
                    {company.integrations.bookingEndpoint
                      ? tx('Фото можно будет прикрепить после отправки заявки.', 'Фотоны өтінімді жібергеннен кейін тіркеуге болады.', 'You can attach photos after sending the request.')
                      : tx('Фотографии можно приложить в WhatsApp после отправки заявки — загрузка на сайт появится после подключения сервера.', 'Фотоларды өтінімді жібергеннен кейін WhatsApp-та тіркеуге болады — сайтқа жүктеу сервер қосылғаннан кейін пайда болады.', 'You can attach photos in WhatsApp after sending; uploads on the site arrive once a server is connected.')}
                  </span>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="field">
                  <span>{tx('Желаемая дата', 'Қалаған күні', 'Preferred date')}</span>
                  <input type="date" className="input" min={minDate} max={maxDate} value={f.date} aria-invalid={!!errors.date} onChange={(e) => (set('date', e.target.value), set('time', ''))} />
                  {errors.date && <small className="err">{errors.date}</small>}
                </label>
                <label className="field">
                  <span>{tx('Желаемое время', 'Қалаған уақыты', 'Preferred time')}</span>
                  <select className="input" value={f.time} disabled={!slots.length} aria-invalid={!!errors.time} onChange={(e) => set('time', e.target.value)}>
                    <option value="">{slots.length ? tx('Выберите время', 'Уақытты таңдаңыз', 'Choose a time') : tx('Сначала выберите дату', 'Алдымен күнді таңдаңыз', 'Choose a date first')}</option>
                    {slots.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                  {errors.time && <small className="err">{errors.time}</small>}
                </label>
                <p className="flex gap-2 text-[13px] text-muted sm:col-span-2">
                  <Info size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
                  {tx('Это пожелание, а не подтверждённая запись. Мастер свяжется с вами и согласует точное время.', 'Бұл қалау, расталған жазылу емес. Шебер сізбен байланысып, нақты уақытты келіседі.', 'This is a preference, not a confirmed slot. A technician will contact you to agree the exact time.')}
                </p>
              </div>
            )}

            {step === 4 && (
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="field">
                  <span>{tx('Имя', 'Аты', 'Name')}</span>
                  <input className="input" autoComplete="given-name" maxLength={60} value={f.name} aria-invalid={!!errors.name} onChange={(e) => set('name', e.target.value)} />
                  {errors.name && <small className="err">{errors.name}</small>}
                </label>
                <label className="field">
                  <span>{tx('Телефон', 'Телефон', 'Phone')}</span>
                  <input className="input num" type="tel" inputMode="tel" autoComplete="tel" placeholder="+7 (7XX) XXX-XX-XX" value={f.phone} aria-invalid={!!errors.phone} onChange={(e) => set('phone', formatKzPhone(e.target.value))} />
                  {errors.phone && <small className="err">{errors.phone}</small>}
                </label>
                <label className="field sm:col-span-2">
                  <span>{tx('Комментарий', 'Түсініктеме', 'Comment')} <span className="text-dim">· {tx('необязательно', 'міндетті емес', 'optional')}</span></span>
                  <textarea className="input min-h-24" maxLength={800} value={f.comment} onChange={(e) => set('comment', e.target.value)} />
                </label>
                {/* honeypot против спам-ботов: скрыт от людей */}
                <label className="absolute -left-[9999px]" aria-hidden="true">
                  Website
                  <input tabIndex={-1} autoComplete="off" value={f.website} onChange={(e) => set('website', e.target.value)} />
                </label>
              </div>
            )}

            {step === 5 && (
              <div className="grid gap-6">
                <dl className="grid gap-px overflow-hidden rounded-md border border-line bg-line text-[15px] sm:grid-cols-2">
                  {[
                    [tx('Автомобиль', 'Көлік', 'Car'), `${brand?.name ?? ''} ${v.model === 'other' ? '' : v.model} ${v.year}${v.vin ? ' · ' + v.vin : ''}`],
                    [tx('Услуга', 'Қызмет', 'Service'), serviceName],
                    [tx('Проблема', 'Мәселе', 'Problem'), f.problem],
                    [tx('Пожелание по времени', 'Уақыт бойынша қалау', 'Preferred time'), `${dateText}, ${f.time}`],
                    [tx('Имя', 'Аты', 'Name'), f.name],
                    [tx('Телефон', 'Телефон', 'Phone'), f.phone],
                    ...(partNames.length ? [[tx('Детали', 'Бөлшектер', 'Parts'), partNames.join(', ')]] : []),
                    ...(draft.estimate ? [[tx('Предварительно', 'Алдын ала', 'Preliminary'), draft.estimate]] : []),
                  ].map(([k, val]) => (
                    <div key={k} className="bg-graphite p-4">
                      <dt className="text-[13px] text-dim">{k}</dt>
                      <dd className="mt-1 whitespace-pre-line break-words">{val}</dd>
                    </div>
                  ))}
                </dl>
                <label className="flex cursor-pointer items-start gap-3 text-[14px] text-metal">
                  <input type="checkbox" checked={f.consent} onChange={(e) => set('consent', e.target.checked)} className="mt-1 size-5 shrink-0 accent-[#ff5b1f]" aria-invalid={!!errors.consent} />
                  <span>
                    {tx('Согласен на обработку персональных данных для связи по заявке.', 'Өтінім бойынша байланысу үшін дербес деректерді өңдеуге келісемін.', 'I agree to my personal data being processed to handle this request.')}{' '}
                    <Link to="/privacy" className="link text-fg underline underline-offset-4">
                      {tx('Политика конфиденциальности', 'Құпиялылық саясаты', 'Privacy policy')}
                    </Link>
                  </span>
                </label>
                {errors.consent && <p className="err -mt-3">{errors.consent}</p>}
                <p className="text-[13px] text-muted">
                  {company.integrations.bookingEndpoint
                    ? tx('Заявка уйдёт в сервис. Запись считается подтверждённой после звонка мастера.', 'Өтінім сервиске жіберіледі. Жазылу шебер қоңырау шалғаннан кейін расталды деп саналады.', 'The request goes to the service. The booking is confirmed once a technician calls you.')
                    : tx('Заявка будет отправлена сообщением в WhatsApp со всеми данными. Запись подтверждается ответом мастера.', 'Өтінім барлық деректерімен WhatsApp хабарламасы ретінде жіберіледі. Жазылу шебердің жауабымен расталады.', 'The request is sent as a WhatsApp message with all the details. The booking is confirmed when a technician replies.')}
                </p>
              </div>
            )}

            <div aria-live="polite">
              {status === 'sent' && <p className="rounded-md border border-ok/40 bg-ok/10 p-4 text-[15px] text-ok">{tx('Заявка получена сервисом. Мастер перезвонит, чтобы подтвердить время.', 'Өтінімді сервис алды. Шебер уақытты растау үшін қайта қоңырау шалады.', 'The service has received your request. A technician will call to confirm the time.')}</p>}
              {status === 'error' && (
                <p className="rounded-md border border-danger/40 bg-danger/10 p-4 text-[15px] text-[#ff8a7a]">
                  {tx('Не удалось отправить заявку. Попробуйте ещё раз или отправьте её в WhatsApp.', 'Өтінімді жіберу мүмкін болмады. Қайталап көріңіз немесе WhatsApp арқылы жіберіңіз.', 'The request could not be sent. Try again or send it on WhatsApp.')}
                </p>
              )}
              {status === 'composed' && (
                <p className="rounded-md border border-line-strong p-4 text-[15px] text-metal">
                  {tx('Сообщение с заявкой подготовлено. Запись ещё не подтверждена — дождитесь ответа мастера в WhatsApp.', 'Өтінім хабарламасы дайындалды. Жазылу әлі расталмаған — WhatsApp-та шебердің жауабын күтіңіз.', 'Your request message is ready. The booking is not confirmed yet: wait for a technician’s reply on WhatsApp.')}
                </p>
              )}
            </div>

            <div className="flex flex-col-reverse gap-3 border-t border-line pt-6 sm:flex-row sm:items-center">
              {step > 0 && (
                <button type="button" onClick={back} className="btn btn-secondary">
                  <ArrowLeft size={17} aria-hidden="true" /> {t(ui.cta.back)}
                </button>
              )}
              <div className="sm:ml-auto">
                {step < 5 ? (
                  <button type="button" onClick={next} className="btn btn-primary w-full sm:w-auto">
                    {t(ui.cta.next)} <ArrowRight size={17} aria-hidden="true" />
                  </button>
                ) : company.integrations.bookingEndpoint ? (
                  <button type="submit" disabled={status === 'sending'} className="btn btn-primary w-full sm:w-auto">
                    {status === 'sending' ? t(ui.common.loading) : tx('Отправить заявку', 'Өтінімді жіберу', 'Send request')}
                  </button>
                ) : (
                  <button type="submit" className="btn btn-wa w-full sm:w-auto">
                    <WaIcon /> {tx('Отправить заявку в WhatsApp', 'Өтінімді WhatsApp-қа жіберу', 'Send request on WhatsApp')}
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>
      </section>
    </>
  )
}
