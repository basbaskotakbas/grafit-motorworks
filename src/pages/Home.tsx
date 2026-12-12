import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Box, Calculator, CalendarCheck, Search, Stethoscope } from 'lucide-react'
import { useI18n } from '../i18n'
import { ui } from '../i18n/ui'
import { company } from '../config/company'
import { services } from '../data/services'
import { advantages, faq, processSteps } from '../data/content'
import { symptoms } from '../data/symptoms'
import { brands } from '../data/vehicles'
import { photos, src } from '../data/photos'
import { useSeo } from '../lib/seo'
import { openWhatsApp, mapsRouteUrl } from '../lib/contact'
import { track } from '../lib/analytics'
import { tenge, hoursText, freeText } from '../lib/format'
import { Img } from '../components/Img'
import { WaIcon, useConsultMessage } from '../components/Chrome'
import { OpenStatus } from '../components/OpenStatus'
import { BeforeAfter } from '../components/BeforeAfter'
import { CarTeaser } from '../components/CarTeaser'

function Hero() {
  const { t, tx } = useI18n()
  const msg = useConsultMessage()
  const strip = ['mobil1', 'rating2gis', 'ratingYandex', 'awards'] as const
  const confirmed = company.advantages.filter((a) => strip.includes(a.id as (typeof strip)[number])).every((a) => a.confirmed)
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink" aria-labelledby="hero-title">
      <picture className="absolute inset-0 -z-10">
        <source media="(max-width: 960px)" srcSet={src(photos.hero, 960)} />
        <img
          src={src(photos.hero, 1280)}
          alt={t(photos.hero.alt)}
          className="h-full w-full object-cover object-[68%_50%] [animation:hero-reveal_2.2s_var(--ease-in-out-cine)_backwards]"
          fetchPriority="high"
          decoding="sync"
          width={1280}
          height={853}
        />
      </picture>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#0b0c0e_0%,rgba(11,12,14,.92)_30%,rgba(11,12,14,.35)_62%,rgba(11,12,14,.15)_100%)] max-md:bg-[linear-gradient(180deg,rgba(11,12,14,.55)_0%,rgba(11,12,14,.75)_45%,#0b0c0e_100%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-56 bg-gradient-to-t from-ink to-transparent" />
      {/* одиночный проход света по кузову при загрузке */}
      <div className="pointer-events-none absolute inset-y-0 left-1/3 -z-10 w-1/4 bg-gradient-to-r from-transparent via-white/[0.07] to-transparent [animation:sweep_2.6s_.7s_var(--ease-in-out-cine)_backwards] motion-reduce:hidden" style={{ opacity: 0 }} />

      <div className="wrap flex flex-1 flex-col justify-end pb-10 pt-32 md:pb-14">
        <p className="label label-signal enter mb-5">
          {company.name} · Mobil 1 Center · {t(company.city)}
        </p>
        <h1 id="hero-title" className="h-hero enter enter-1 max-w-[14ch] md:max-w-[17ch]">
          {tx('Замена масла и детейлинг в Шымкенте', 'Шымкентте май ауыстыру және детейлинг', 'Oil change and detailing in Shymkent')}
        </h1>
        <p className="lead enter enter-2 mt-6 max-w-xl text-metal">
          {tx(
            'Официальный Mobil 1 Center и Kaskad PRO Detailing. Замена масла — бесплатно при покупке масла у нас; бронеплёнка, полировка, химчистка и тонировка — в одном месте.',
            'Ресми Mobil 1 Center және Kaskad PRO Detailing. Майды бізден сатып алсаңыз, ауыстыру — тегін; қорғаныш пленкасы, жылтырату, химиялық тазалау және тонировка — бір жерде.',
            'An official Mobil 1 Center and Kaskad PRO Detailing. Free oil change when you buy the oil from us; PPF, polishing, interior cleaning and tint under one roof.',
          )}
        </p>
        <div className="enter enter-3 mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <Link to="/booking" onClick={() => track('booking_open', { source: 'hero' })} className="btn btn-primary">
            <CalendarCheck size={18} aria-hidden="true" /> {t(ui.cta.book)}
          </Link>
          <Link to="/calculator" className="btn btn-secondary">
            <Calculator size={18} aria-hidden="true" /> {t(ui.cta.calc)}
          </Link>
          <button type="button" onClick={() => openWhatsApp(msg, 'hero')} className="btn btn-quiet gap-2 !px-2">
            <span className="grid size-8 place-items-center rounded-full bg-[#25d366] text-[#06200f]">
              <WaIcon size={16} />
            </span>
            {t(ui.cta.consult)}
          </button>
        </div>

        <div className="enter enter-4 mt-14 border-t border-line pt-6">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-5 lg:grid-cols-4">
            {strip.map((id, i) => (
              <li key={id} className="flex gap-3">
                <span className="num font-display text-[13px] text-signal">0{i + 1}</span>
                <span className="grid gap-0.5 text-[14px] leading-snug">
                  <span className="text-fg">{t(advantages[id].title)}</span>
                  <span className="text-[12px] text-dim">{t(advantages[id].text)}</span>
                </span>
              </li>
            ))}
          </ul>
          {!confirmed && <p className="mt-4 text-[12px] text-dim">{tx('Преимущества — демо-блок: владелец подтверждает их в настройках сайта.', 'Артықшылықтар — демо-блок: иесі оларды сайт баптауларында растайды.', 'Advantages are a demo block: the owner confirms them in the site settings.')}</p>}
        </div>
      </div>
    </section>
  )
}

function Tools() {
  const { t, tx } = useI18n()
  const sec = useRef<HTMLElement>(null)
  const tools = [
    { to: '/diagnostics', icon: Stethoscope, title: tx('Что беспокоит ваш автомобиль?', 'Көлігіңізді не мазалайды?', 'What is wrong with your car?'), text: tx('Отметьте симптомы — покажем вероятные причины и цену проверки.', 'Белгілерді белгілеңіз — ықтимал себептері мен тексеру бағасын көрсетеміз.', 'Tick the symptoms; we show likely causes and what a check costs.') },
    { to: '/calculator', icon: Calculator, title: t(ui.cta.calc), text: tx('Запчасти, работа и время — до визита в сервис.', 'Бөлшектер, жұмыс және уақыт — сервиске келгенге дейін.', 'Parts, labour and time, before you visit.') },
    { to: '/parts', icon: Search, title: tx('Каталог запчастей', 'Бөлшектер каталогы', 'Parts catalogue'), text: tx('Поиск по названию и артикулу, подбор по автомобилю.', 'Атауы мен артикулы бойынша іздеу, көлік бойынша таңдау.', 'Search by name or part number, filtered for your car.') },
  ]
  return (
    <section ref={sec} className="section relative overflow-hidden border-t border-line" aria-labelledby="tools-title">
      <div className="wrap grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
        <div className="relative min-h-[420px] overflow-hidden rounded-md border border-line bg-[radial-gradient(ellipse_at_50%_55%,#1f2328_0%,#0b0c0e_72%)] md:min-h-[560px]">
          <CarTeaser section={sec} />
          <div className="relative z-10 flex h-full min-h-[420px] flex-col justify-between p-6 md:min-h-[560px] md:p-8">
            <div className="max-w-md">
              <p className="label label-signal mb-3">3D Car Explorer</p>
              <h2 id="tools-title" className="h-section">{tx('Загляните под кузов', 'Шанақтың астына қараңыз', 'Look under the body')}</h2>
              <p className="mt-4 max-w-sm text-[15px] text-muted">
                {tx('Интерактивная модель: рентген, разнесённый вид и цена каждой детали.', 'Интерактивті модель: рентген, бөлшектелген көрініс және әр бөлшектің бағасы.', 'An interactive model: X-ray, exploded view and the price of every part.')}
              </p>
            </div>
            <Link to="/explorer" className="btn btn-primary w-fit">
              <Box size={18} aria-hidden="true" /> {tx('Открыть 3D-автомобиль', '3D-көлікті ашу', 'Open the 3D car')}
            </Link>
          </div>
        </div>
        <div className="grid content-center">
          <p className="label mb-6">{tx('Разберитесь до визита', 'Келмей тұрып түсініп алыңыз', 'Understand it before you visit')}</p>
          <ul className="divide-y divide-line border-y border-line">
            {tools.map((x) => (
              <li key={x.to}>
                <Link to={x.to} className="group flex items-start gap-5 py-7 transition-colors">
                  <span className="grid size-12 shrink-0 place-items-center rounded-md border border-line-strong text-signal transition-colors group-hover:border-signal">
                    <x.icon size={22} aria-hidden="true" />
                  </span>
                  <span className="grid gap-1.5">
                    <span className="h-card font-display font-medium">{x.title}</span>
                    <span className="text-[15px] text-muted">{x.text}</span>
                  </span>
                  <ArrowUpRight size={20} className="ml-auto mt-1 shrink-0 text-dim transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function ServicesIndex() {
  const { t, tx, lang } = useI18n()
  const list = services.filter((s) => s.featured)
  const [active, setActive] = useState(list[0].slug)
  const current = list.find((s) => s.slug === active)!
  return (
    <section className="section border-t border-line" aria-labelledby="svc-title">
      <div className="wrap">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label mb-4">{t(ui.nav.services)}</p>
            <h2 id="svc-title" className="h-section max-w-2xl">{tx('Основные работы и цены', 'Негізгі жұмыстар мен бағалар', 'Main services and prices')}</h2>
          </div>
          <Link to="/services" className="btn btn-secondary">
            {t(ui.cta.allServices)} <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <div className="grid gap-10 lg:grid-cols-[1fr_420px] lg:gap-14">
          <ol className="border-t border-line">
            {list.map((s, i) => (
              <li key={s.slug} className="border-b border-line">
                <Link
                  to={`/services/${s.slug}`}
                  onMouseEnter={() => setActive(s.slug)}
                  onFocus={() => setActive(s.slug)}
                  className="group grid grid-cols-[2.2rem_1fr_auto] items-baseline gap-x-4 gap-y-1 py-6 md:grid-cols-[3rem_1fr_10rem_6rem_1.5rem]"
                >
                  <span className="num font-display text-[13px] text-dim transition-colors group-hover:text-signal">{String(i + 1).padStart(2, '0')}</span>
                  <span>
                    <span className="h-card block font-display font-medium transition-colors group-hover:text-signal">{t(s.name)}</span>
                    <span className="mt-1 hidden max-w-lg text-[14px] text-muted md:block">{t(s.short)}</span>
                  </span>
                  <span className="num text-right text-[15px] md:text-left">
                    {s.price[1] === 0 ? (
                      freeText(lang)
                    ) : (
                      <>
                        <span className="text-dim">{t(ui.common.from)} </span>
                        {tenge(s.price[0], lang)}
                      </>
                    )}
                  </span>
                  <span className="num col-start-2 text-[13px] text-dim md:col-start-auto">{hoursText(s.hours[0], lang)}+</span>
                  <ArrowRight size={18} className="hidden text-dim transition-transform group-hover:translate-x-1 group-hover:text-fg md:block" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ol>
          <div className="hidden lg:block">
            <div className="sticky top-28">
              <div className="frame aspect-[4/5]">
                <Img key={current.photo} k={current.photo} sizes="420px" className="page-enter" />
              </div>
              <p className="mt-4 text-[13px] text-dim">{t(ui.common.demoPrices)}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Trust() {
  const { t, tx } = useI18n()
  const anyDemo = company.advantages.some((a) => !a.confirmed)
  return (
    <section className="paper section" aria-labelledby="trust-title">
      <div className="wrap">
        <div className="grid gap-6 md:grid-cols-[1fr_1fr] md:items-end">
          <h2 id="trust-title" className="h-section max-w-xl">{tx('Почему нам доверяют свой автомобиль', 'Неге бізге көлігін сеніп тапсырады', 'Why people trust us with their car')}</h2>
          <p className="lead max-w-md md:justify-self-end">
            {tx('5.0 в 2ГИС (900+ оценок) и в Яндекс Картах (190 оценок). Пока мы работаем — зона ожидания, Wi-Fi и кофе по жетону.', '2ГИС-те 5.0 (900+ баға) және Яндекс Карталарда 5.0 (190 баға). Біз жұмыс істеп жатқанда — күту аймағы, Wi-Fi және жетон бойынша кофе.', 'Rated 5.0 on 2GIS (900+ ratings) and Yandex Maps (190 ratings). While we work: a waiting area, Wi-Fi and coffee with a token.')}
          </p>
        </div>
        <ul className="mt-14 grid border-t border-black/15 sm:grid-cols-2 lg:grid-cols-3">
          {company.advantages.map((a, i) => (
            <li key={a.id} className="grid content-start gap-3 border-b border-black/15 py-8 sm:odd:pr-8 lg:px-0 lg:pr-10 lg:[&:nth-child(3n+2)]:pl-10 lg:[&:nth-child(3n)]:pl-10 lg:[&:not(:nth-child(3n))]:border-r">
              <span className="num font-display text-[13px] text-[#c4471a]">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="text-[1.15rem] tracking-tight">{t(advantages[a.id].title)}</h3>
              <p className="text-[15px] text-[#4b5057]">{t(advantages[a.id].text)}</p>
            </li>
          ))}
        </ul>
        {anyDemo && (
          <p className="mt-6 text-[13px] text-[#6b6f75]">
            {tx('Демо-блок: каждое преимущество показывается как подтверждённое только после проверки владельцем.', 'Демо-блок: әр артықшылық иесі тексергеннен кейін ғана расталған ретінде көрсетіледі.', 'Demo block: each advantage is shown as confirmed only after the owner verifies it.')}
          </p>
        )}
      </div>
    </section>
  )
}

function Process() {
  const { t, tx } = useI18n()
  return (
    <section className="section border-t border-line" aria-labelledby="process-title">
      <div className="wrap">
        <p className="label mb-4">{tx('Процесс', 'Процесс', 'Process')}</p>
        <h2 id="process-title" className="h-section max-w-2xl">{tx('Как мы работаем', 'Біз қалай жұмыс істейміз', 'How we work')}</h2>
        <div className="mt-12 grid grid-cols-3 gap-3 md:gap-4">
          {(['toolbox', 'diagLaptop', 'engineHands'] as const).map((k) => (
            <div key={k} className="frame aspect-[4/3]">
              <Img k={k} sizes="(max-width: 768px) 33vw, 420px" />
            </div>
          ))}
        </div>
        <div className="relative mt-12">
          <div className="absolute left-0 right-0 top-[7px] hidden h-px bg-line lg:block" aria-hidden="true" />
          <div className="scroll-fill absolute left-0 right-0 top-[7px] hidden h-px bg-signal lg:block" aria-hidden="true" />
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-7 lg:gap-5">
            {processSteps.map((s, i) => (
              <li key={i} className="relative grid content-start gap-3 border-l border-line pl-5 lg:border-l-0 lg:pl-0">
                <span className="absolute -left-[5px] top-1.5 size-[9px] rounded-full border border-signal bg-ink lg:static lg:mb-2 lg:size-[15px] lg:border-2" aria-hidden="true" />
                <span className="num font-display text-[13px] text-signal">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="text-[1.05rem] tracking-tight">{t(s.title)}</h3>
                <p className="text-[14px] text-muted">{t(s.text)}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

function SymptomsTeaser() {
  const { t, tx } = useI18n()
  return (
    <section className="section border-t border-line" aria-labelledby="sym-title">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <p className="label mb-4">{t(ui.nav.diagnostics)}</p>
          <h2 id="sym-title" className="h-section">{tx('Что беспокоит ваш автомобиль?', 'Көлігіңізді не мазалайды?', 'What is bothering your car?')}</h2>
          <p className="lead mt-5 max-w-md">
            {tx('Выберите симптом — покажем возможные причины, связанные детали и цену проверки. Это подсказка, а не диагноз.', 'Белгіні таңдаңыз — ықтимал себептерін, байланысты бөлшектерді және тексеру бағасын көрсетеміз. Бұл кеңес, диагноз емес.', 'Pick a symptom to see possible causes, related parts and the cost of a check. It is a guide, not a diagnosis.')}
          </p>
        </div>
        <div className="flex flex-wrap content-center gap-2.5">
          {symptoms.map((s) => (
            <Link key={s.id} to={`/diagnostics?s=${s.id}`} className="chip lift !min-h-12 !px-5 !text-[15px]">
              {t(s.name)}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

function WorksTeaser() {
  const { t, tx } = useI18n()
  return (
    <section className="section border-t border-line" aria-labelledby="works-title">
      <div className="wrap grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-center lg:gap-16">
        <BeforeAfter after="headlightHand" />
        <div>
          <p className="label mb-4">{t(ui.nav.works)}</p>
          <h2 id="works-title" className="h-section">{tx('Результат, который видно', 'Көрінетін нәтиже', 'Results you can see')}</h2>
          <p className="lead mt-5">
            {tx('Потяните ползунок: полировка кузова и восстановление фар. Каждый проект — с описанием проблемы и списком работ.', 'Жүгірткіні тартыңыз: шанақты жылтырату және шамдарды қалпына келтіру. Әр жоба — мәселе сипаттамасы мен жұмыстар тізімімен.', 'Drag the slider: paint polishing and headlight restoration. Each project comes with the problem and a list of work done.')}
          </p>
          <Link to="/works" className="btn btn-secondary mt-8">
            {tx('Смотреть работы', 'Жұмыстарды көру', 'See our work')} <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}

function Brands() {
  const { tx } = useI18n()
  const [q, setQ] = useState('')
  const list = useMemo(() => brands.filter((b) => b.name.toLowerCase().includes(q.trim().toLowerCase())), [q])
  return (
    <section className="section border-t border-line" aria-labelledby="brands-title">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label mb-4">{tx('Марки', 'Маркалар', 'Makes')}</p>
            <h2 id="brands-title" className="h-section max-w-2xl">{tx('Обслуживаемые автомобили', 'Қызмет көрсетілетін көліктер', 'Cars we service')}</h2>
          </div>
          <label className="field w-full sm:w-80">
            <span className="sr-only">{tx('Поиск марки', 'Марканы іздеу', 'Search makes')}</span>
            <input className="input" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={tx('Найти марку…', 'Марканы табу…', 'Find a make…')} />
          </label>
        </div>
        <ul className="mt-10 grid grid-cols-2 border-l border-t border-line sm:grid-cols-3 lg:grid-cols-6">
          {list.map((b) => (
            <li key={b.id} className="border-b border-r border-line">
              <Link to={`/services?brand=${b.id}`} className="group flex min-h-24 items-center justify-between gap-2 px-5 py-6 transition-colors hover:bg-graphite">
                <span className="font-display text-[15px] font-medium tracking-tight">{b.name}</span>
                <ArrowUpRight size={16} className="text-dim opacity-0 transition group-hover:opacity-100" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
        {!list.length && (
          <p className="mt-6 text-muted">
            {tx('Такой марки нет в списке — напишите нам, возможно, мы её обслуживаем.', 'Мұндай марка тізімде жоқ — бізге жазыңыз, мүмкін біз оған қызмет көрсетеміз.', 'That make is not listed. Message us; we may still service it.')}
          </p>
        )}
      </div>
    </section>
  )
}

function Visit() {
  const { t, tx } = useI18n()
  const msg = useConsultMessage()
  return (
    <section className="section border-t border-line" aria-labelledby="visit-title">
      <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="label mb-4">{t(ui.nav.faq)}</p>
          <h2 id="visit-title" className="h-section">{tx('Частые вопросы', 'Жиі қойылатын сұрақтар', 'Common questions')}</h2>
          <div className="mt-10 border-t border-line">
            {faq.slice(0, 5).map((f, i) => (
              <details key={i} className="group border-b border-line">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-[16px] font-medium [&::-webkit-details-marker]:hidden">
                  {t(f.q)}
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-muted transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="pb-6 pr-10 text-[15px] text-muted">{t(f.a)}</p>
              </details>
            ))}
          </div>
          <Link to="/faq" className="link mt-6 inline-flex min-h-11 items-center text-[15px] font-semibold">
            {tx('Все вопросы', 'Барлық сұрақтар', 'All questions')} →
          </Link>
        </div>
        <div className="panel grid content-between gap-10 p-7 md:p-10">
          <div className="grid gap-5">
            <OpenStatus />
            <h3 className="text-[clamp(1.5rem,2.6vw,2.2rem)]">{t(company.address)}</h3>
            <p className="-mt-2 text-[14px] text-muted">{t(company.landmark)}</p>
            <dl className="grid gap-2 text-[15px]">
              {[1, 6, 0].map((d) => {
                const h = company.hours[d]
                const label = d === 1 ? tx('Пн–Пт', 'Дс–Жм', 'Mon–Fri') : d === 6 ? tx('Суббота', 'Сенбі', 'Saturday') : tx('Воскресенье', 'Жексенбі', 'Sunday')
                return (
                  <div key={d} className="flex justify-between gap-4 border-b border-line pb-2">
                    <dt className="text-muted">{label}</dt>
                    <dd className="num">{h ? `${h.open} – ${h.close}` : t(ui.common.closed)}</dd>
                  </div>
                )
              })}
            </dl>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link to="/booking" className="btn btn-primary">{t(ui.cta.book)}</Link>
            <button type="button" className="btn btn-wa" onClick={() => openWhatsApp(msg, 'home-visit')}>
              <WaIcon /> WhatsApp
            </button>
            <a href={mapsRouteUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              {t(ui.cta.route)}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  const { tx } = useI18n()
  useSeo(
    tx('Замена масла и детейлинг в Шымкенте — Mobil 1 Center', 'Шымкентте май ауыстыру және детейлинг — Mobil 1 Center', 'Oil change and detailing in Shymkent — Mobil 1 Center'),
    tx('Kaskad PRO — официальный Mobil 1 Center в Шымкенте: бесплатная замена масла при покупке масла, обслуживание АКПП, диагностика. Детейлинг: бронеплёнка, полировка, керамика, химчистка, тонировка. 5.0 в 2ГИС.', 'Kaskad PRO — Шымкенттегі ресми Mobil 1 Center: майды сатып алғанда тегін май ауыстыру, АКПП-ға қызмет көрсету, диагностика. Детейлинг: қорғаныш пленкасы, жылтырату, керамика, химиялық тазалау, тонировка. 2ГИС-те 5.0.', 'Kaskad PRO, an official Mobil 1 Center in Shymkent: free oil change with oil purchase, gearbox service and diagnostics. Detailing: PPF, polishing, ceramic, interior cleaning and tint. Rated 5.0 on 2GIS.'),
  )
  return (
    <>
      <Hero />
      <Tools />
      <ServicesIndex />
      <Trust />
      <Process />
      <SymptomsTeaser />
      <WorksTeaser />
      <Brands />
      <Visit />
    </>
  )
}
