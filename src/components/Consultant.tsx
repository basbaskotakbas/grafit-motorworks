import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Bot, Send, X } from 'lucide-react'
import { useI18n } from '../i18n'
import { ui } from '../i18n/ui'
import { l, type L } from '../i18n/l'
import { company } from '../config/company'
import { brands } from '../data/vehicles'
import { composeMessage, openWhatsApp } from '../lib/contact'
import { uiStore } from '../lib/store'
import { WaIcon } from './Chrome'

/**
 * Онлайн-консультант на правилах: отвечает по данным компании и FAQ.
 * Это автоматический помощник, а не сотрудник — так и написано в интерфейсе.
 * Для подключения AI: создайте серверную функцию (ключ API только на сервере)
 * и замените answerFor() запросом к ней.
 */
type Topic = { id: string; q: L; keys: RegExp; a: (tx: (r: string, k: string, e: string) => string, t: (v: L) => string) => string; link?: { to: string; label: L } }

const topics: Topic[] = [
  { id: 'price', q: l('Сколько стоит замена масла?', 'Май ауыстыру қанша тұрады?', 'How much is an oil change?'), keys: /стоим|цен|сколько|қанша|баға|price|cost|масл|май|oil/i,
    a: (tx) => tx('Замена масла, в том числе аппаратная, — бесплатно при покупке масла в нашем центре. Цены остальных работ в калькуляторе ориентировочные: точную стоимость мастер назовёт до начала работ.', 'Май ауыстыру, соның ішінде аппараттық, — майды біздің орталықтан сатып алсаңыз тегін. Калькулятордағы басқа жұмыстардың бағасы шамамен берілген: нақты құнын шебер жұмыс басталғанға дейін айтады.', 'An oil change, machine change included, is free when you buy the oil from us. Other prices in the estimator are approximate; the technician gives the exact price before starting.'),
    link: { to: '/calculator', label: l('Открыть калькулятор', 'Калькуляторды ашу', 'Open the estimator') } },
  { id: 'book', q: l('Как записаться?', 'Қалай жазылуға болады?', 'How do I book?'), keys: /запис|жазыл|book|appoint/i,
    a: (tx) => tx('Онлайн-запись занимает пару минут и не требует аккаунта. Время — ваше пожелание; мастер перезвонит и подтвердит его.', 'Онлайн-жазылу бірнеше минут алады және аккаунт қажет етпейді. Уақыт — сіздің қалауыңыз; шебер қайта қоңырау шалып, растайды.', 'Booking online takes a couple of minutes and needs no account. The time is your preference; a technician calls back to confirm it.'),
    link: { to: '/booking', label: l('Перейти к записи', 'Жазылуға өту', 'Go to booking') } },
  { id: 'cars', q: l('Какие автомобили обслуживаются?', 'Қандай көліктерге қызмет көрсетіледі?', 'Which cars do you service?'), keys: /марк|автомоб|машин|көлік|brand|make|car/i,
    a: (tx) => `${tx('В списке', 'Тізімде', 'On the list')}: ${brands.map((b) => b.name).join(', ')}. ${tx('Если вашей марки нет — спросите мастера.', 'Маркаңыз болмаса — шеберден сұраңыз.', 'If yours is not there, ask a technician.')}` },
  { id: 'time', q: l('Сколько времени займёт работа?', 'Жұмыс қанша уақыт алады?', 'How long will it take?'), keys: /время|долго|сколько врем|уақыт|how long|time/i,
    a: (tx) => tx('Замена масла — 30–60 минут, обслуживание АКПП — 1–3 часа, полировка и бронеплёнка — от дня. Точный срок назовёт мастер. Пока ждёте — зона ожидания, Wi-Fi и кофе по жетону.', 'Май ауыстыру — 30–60 минут, АКПП-ға қызмет көрсету — 1–3 сағат, жылтырату мен қорғаныш пленкасы — бір күннен бастап. Нақты мерзімді шебер айтады. Күткенде — күту аймағы, Wi-Fi және жетон бойынша кофе.', 'An oil change takes 30–60 minutes, a gearbox service 1–3 hours, polishing or PPF a day or more. The technician gives the exact time. While you wait: a lounge, Wi-Fi and coffee with a token.') },
  { id: 'parts', q: l('Есть ли нужные запчасти?', 'Қажетті бөлшектер бар ма?', 'Do you have the parts?'), keys: /запчаст|деталь|наличи|бөлшек|part|stock/i,
    a: (tx) => tx('Ходовые позиции обычно на складе, остальное — под заказ. Масла, фильтры и автохимия — в опт и в розницу. Каталог показывает наличие (сейчас это демо-данные).', 'Жиі қолданылатындары әдетте қоймада, қалғаны — тапсырыспен. Каталог бар-жоғын көрсетеді (қазір бұл демо-деректер).', 'Common items are usually in stock, others to order. The catalogue shows availability (demo data for now).'),
    link: { to: '/parts', label: l('Открыть каталог', 'Каталогты ашу', 'Open the catalogue') } },
  { id: 'pay', q: l('Какие способы оплаты доступны?', 'Қандай төлем тәсілдері бар?', 'How can I pay?'), keys: /оплат|карт|kaspi|төле|pay/i, a: (_tx, t) => t(company.payment) },
  { id: 'warranty', q: l('Предоставляется ли гарантия?', 'Кепілдік беріледі ме?', 'Is there a warranty?'), keys: /гарант|кепіл|warrant/i, a: (_tx, t) => (company.warranty ? t(company.warranty) : t(ui.common.warrantyAsk)) },
  { id: 'where', q: l('Где находится автосервис?', 'Автосервис қайда орналасқан?', 'Where are you?'), keys: /где|адрес|қайда|мекен|where|address|location/i,
    a: (tx, t) => `${t(company.address)}. ${t(company.landmark)}. ${tx('Пн–Сб 10:00–18:00, Вс — выходной.', 'Дс–Сн 10:00–18:00, Жс — демалыс.', 'Mon–Sat 10:00–18:00, closed Sunday.')}`, link: { to: '/contacts', label: l('Контакты и маршрут', 'Байланыс және бағыт', 'Contacts and directions') } },
  { id: 'master', q: l('Как связаться с мастером?', 'Шебермен қалай байланысуға болады?', 'How do I reach a technician?'), keys: /мастер|шебер|связ|байланыс|human|person|technician/i,
    a: (tx) => tx('Нажмите «Написать мастеру» ниже — откроется WhatsApp с историей этого диалога.', 'Төмендегі «Шеберге жазу» батырмасын басыңыз — осы диалог тарихымен WhatsApp ашылады.', 'Tap “Message a technician” below: WhatsApp opens with this conversation attached.') },
]

type Msg = { from: 'bot' | 'user'; text: string; link?: { to: string; label: L } }

export function Consultant() {
  const { t, tx, lang } = useI18n()
  const { chatOpen } = uiStore.use()
  const [msgs, setMsgs] = useState<Msg[]>([])
  const [input, setInput] = useState('')
  const listRef = useRef<HTMLDivElement>(null)
  const close = () => uiStore.set({ chatOpen: false })

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' })
  }, [msgs])
  useEffect(() => setMsgs([]), [lang])
  useEffect(() => {
    if (!chatOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [chatOpen])

  const ask = (q: string, topic?: Topic) => {
    const tp = topic ?? topics.find((x) => x.keys.test(q))
    const answer: Msg = tp
      ? { from: 'bot', text: tp.a(tx, t), link: tp.link }
      : {
          from: 'bot',
          text: tx(
            'На этот вопрос лучше ответит мастер. Нажмите «Написать мастеру» — сообщение уйдёт в WhatsApp.',
            'Бұл сұраққа шебер жақсырақ жауап береді. «Шеберге жазу» батырмасын басыңыз — хабарлама WhatsApp-қа кетеді.',
            'A technician is better placed to answer this. Tap “Message a technician” to send it on WhatsApp.',
          ),
        }
    setMsgs((m) => [...m, { from: 'user', text: q }, answer])
  }
  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const q = input.trim()
    if (!q) return
    ask(q.slice(0, 500))
    setInput('')
  }
  const toMaster = () => {
    const history = msgs.filter((m) => m.from === 'user').map((m) => `— ${m.text}`).join('\n')
    openWhatsApp(composeMessage(`${t(ui.wa.hello)} ${tx('Вопрос мастеру с сайта.', 'Сайттан шеберге сұрақ.', 'A question for a technician from the website.')}`, [[tx('Вопросы', 'Сұрақтар', 'Questions'), history ? '\n' + history : '']]), 'consultant')
  }

  if (!chatOpen) return null
  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="chat-title"
      className="fixed inset-x-0 bottom-0 z-50 flex max-h-[88dvh] flex-col rounded-t-[14px] border border-line-strong bg-graphite shadow-2xl [animation:sheet-up_.35s_var(--ease-out-quart)] md:inset-x-auto md:bottom-6 md:right-6 md:max-h-[640px] md:w-[400px] md:rounded-[12px] md:[animation:panel-in_.35s_var(--ease-out-quart)]"
    >
      <div className="flex items-center gap-3 border-b border-line p-4">
        <span className="grid size-10 place-items-center rounded-full bg-steel text-signal">
          <Bot size={20} aria-hidden="true" />
        </span>
        <div className="mr-auto">
          <h2 id="chat-title" className="font-sans text-[15px] font-semibold tracking-normal">
            {tx('Онлайн-помощник', 'Онлайн-көмекші', 'Online assistant')}
          </h2>
          <p className="text-[12px] text-dim">{tx('Автоматические ответы, не сотрудник сервиса', 'Автоматты жауаптар, сервис қызметкері емес', 'Automatic answers, not a staff member')}</p>
        </div>
        <button type="button" onClick={close} className="grid size-11 place-items-center rounded-full border border-line hover:border-fg" aria-label={t(ui.nav.close)}>
          <X size={18} aria-hidden="true" />
        </button>
      </div>
      <div ref={listRef} className="grid flex-1 content-start gap-3 overflow-y-auto p-4" aria-live="polite">
        <p className="max-w-[85%] rounded-lg rounded-tl-sm bg-steel p-3 text-[14px] leading-relaxed">
          {tx('Здравствуйте! Выберите вопрос или напишите свой.', 'Сәлеметсіз бе! Сұрақты таңдаңыз немесе өзіңіз жазыңыз.', 'Hello! Pick a question or type your own.')}
        </p>
        {msgs.map((m, i) => (
          <div key={i} className={m.from === 'user' ? 'justify-self-end' : ''}>
            <p className={`max-w-[85%] whitespace-pre-line rounded-lg p-3 text-[14px] leading-relaxed ${m.from === 'user' ? 'ml-auto rounded-tr-sm bg-fg text-ink' : 'rounded-tl-sm bg-steel'}`}>{m.text}</p>
            {m.link && (
              <Link to={m.link.to} onClick={close} className="link mt-1.5 inline-flex min-h-9 items-center text-[13px] font-semibold text-signal">
                {t(m.link.label)} →
              </Link>
            )}
          </div>
        ))}
        <div className="mt-1 flex flex-wrap gap-2">
          {topics.map((tp) => (
            <button key={tp.id} type="button" className="chip !min-h-9 text-left !text-[13px]" onClick={() => ask(t(tp.q), tp)}>
              {t(tp.q)}
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-3 border-t border-line p-4" style={{ paddingBottom: 'max(16px, env(safe-area-inset-bottom))' }}>
        <form onSubmit={onSubmit} className="flex gap-2">
          <label htmlFor="chat-input" className="sr-only">
            {tx('Ваш вопрос', 'Сұрағыңыз', 'Your question')}
          </label>
          <input id="chat-input" className="input !min-h-11" value={input} onChange={(e) => setInput(e.target.value)} placeholder={tx('Ваш вопрос…', 'Сұрағыңыз…', 'Your question…')} maxLength={500} autoComplete="off" />
          <button type="submit" className="btn btn-primary btn-sm !min-h-11 !px-3" aria-label={tx('Отправить', 'Жіберу', 'Send')}>
            <Send size={17} aria-hidden="true" />
          </button>
        </form>
        <button type="button" onClick={toMaster} className="btn btn-wa btn-sm w-full">
          <WaIcon size={16} /> {tx('Написать мастеру', 'Шеберге жазу', 'Message a technician')}
        </button>
      </div>
    </div>
  )
}
