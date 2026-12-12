import { useI18n } from '../i18n'
import { company } from '../config/company'
import { prefsStore } from '../lib/store'
import { useSeo } from '../lib/seo'
import { PageHead, DemoNote } from '../components/Page'

export default function Privacy() {
  const { tx } = useI18n()
  const consent = prefsStore.use((s) => s.consent)
  useSeo(tx('Политика конфиденциальности', 'Құпиялылық саясаты', 'Privacy policy'), tx('Какие данные собирает сайт и зачем.', 'Сайт қандай деректерді және не үшін жинайды.', 'What data the site collects and why.'))
  const sections = [
    [tx('Какие данные мы получаем', 'Біз қандай деректерді аламыз', 'What we receive'), tx('Имя, телефон, данные автомобиля и описание проблемы — только когда вы сами отправляете заявку. Без регистрации и без лишних полей.', 'Аты, телефоны, көлік деректері және мәселе сипаттамасы — тек өтінімді өзіңіз жібергенде. Тіркелусіз және артық өрістерсіз.', 'Name, phone, car details and a description of the problem, only when you send a request yourself. No account and no extra fields.')],
    [tx('Зачем', 'Не үшін', 'Why'), tx('Чтобы связаться с вами, подтвердить запись и подготовить смету.', 'Сізбен байланысу, жазылуды растау және смета дайындау үшін.', 'To contact you, confirm the booking and prepare an estimate.')],
    [tx('Что хранится в браузере', 'Браузерде не сақталады', 'Stored in your browser'), tx('Язык, выбранный автомобиль, расчёты калькулятора, корзина и выбор по cookie хранятся в localStorage вашего устройства и не передаются на сервер.', 'Тіл, таңдалған көлік, калькулятор есептері, себет және cookie таңдауы құрылғыңыздың localStorage ішінде сақталады және серверге жіберілмейді.', 'Language, chosen car, calculator estimates, cart and cookie choice are kept in your device’s localStorage and are not sent to a server.')],
    [tx('Аналитика', 'Аналитика', 'Analytics'), tx('Google Analytics / Tag Manager подключаются только после вашего согласия. Вы можете изменить выбор ниже.', 'Google Analytics / Tag Manager тек сіздің келісіміңізден кейін қосылады. Таңдауды төменде өзгертуге болады.', 'Google Analytics / Tag Manager load only after you agree. You can change your choice below.')],
    [tx('WhatsApp и карты', 'WhatsApp және карталар', 'WhatsApp and maps'), tx('При переходе в WhatsApp, Google Maps или 2GIS действуют правила этих сервисов.', 'WhatsApp, Google Maps немесе 2GIS-ке өткенде осы сервистердің ережелері қолданылады.', 'When you open WhatsApp, Google Maps or 2GIS, their own policies apply.')],
    [tx('Как удалить данные', 'Деректерді қалай жоюға болады', 'Deleting your data'), `${tx('Напишите на', 'Жазыңыз:', 'Write to')} ${company.email}.`],
  ]
  return (
    <>
      <PageHead title={tx('Политика конфиденциальности', 'Құпиялылық саясаты', 'Privacy policy')}>
        <DemoNote>{tx('Шаблон. Перед запуском текст должен проверить юрист с учётом Закона РК «О персональных данных и их защите».', 'Үлгі. Іске қосар алдында мәтінді ҚР «Дербес деректер және оларды қорғау туралы» Заңын ескере отырып заңгер тексеруі керек.', 'A template. Before launch a lawyer should review it against Kazakhstan’s Law on Personal Data and its Protection.')}</DemoNote>
      </PageHead>
      <section className="section !pt-10">
        <div className="wrap max-w-3xl">
          {sections.map(([h, p]) => (
            <section key={h} className="mb-10">
              <h2 className="text-[1.35rem]">{h}</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-metal">{p}</p>
            </section>
          ))}
          <div className="panel flex flex-wrap items-center gap-4 p-6">
            <p className="flex-1 text-[15px]">
              {tx('Аналитика', 'Аналитика', 'Analytics')}: <b>{consent === 'granted' ? tx('разрешена', 'рұқсат етілген', 'allowed') : consent === 'denied' ? tx('отключена', 'өшірілген', 'off') : tx('не выбрано', 'таңдалмаған', 'not chosen')}</b>
            </p>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => prefsStore.set((s) => ({ ...s, consent: 'denied' }))}>{tx('Отключить', 'Өшіру', 'Turn off')}</button>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => (prefsStore.set((s) => ({ ...s, consent: 'granted' })), location.reload())}>{tx('Разрешить', 'Рұқсат ету', 'Allow')}</button>
          </div>
        </div>
      </section>
    </>
  )
}
