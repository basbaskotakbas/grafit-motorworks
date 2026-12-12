import { Link } from 'react-router-dom'
import { useI18n } from '../i18n'
import { ui } from '../i18n/ui'
import { estimateStore, vehicleStore } from '../lib/store'
import { tengeRange } from '../lib/format'
import { useSeo } from '../lib/seo'
import { PageHead } from '../components/Page'
import { vehicleLabel } from '../components/VehiclePicker'

const STATUSES = [
  ['Заявка принята', 'Өтінім қабылданды', 'Request received'],
  ['Автомобиль на диагностике', 'Көлік диагностикада', 'Car in diagnostics'],
  ['Смета на согласовании', 'Смета келісуде', 'Estimate awaiting approval'],
  ['Ожидание запчастей', 'Бөлшектерді күту', 'Waiting for parts'],
  ['В ремонте', 'Жөндеуде', 'Under repair'],
  ['Контроль качества', 'Сапаны бақылау', 'Quality check'],
  ['Готов к выдаче', 'Беруге дайын', 'Ready for collection'],
] as const

export default function Account() {
  const { t, tx, lang } = useI18n()
  useSeo(tx('Личный кабинет (демо)', 'Жеке кабинет (демо)', 'Client account (demo)'), tx('Демонстрация будущего личного кабинета.', 'Болашақ жеке кабинеттің демонстрациясы.', 'A preview of the future client account.'))
  const { v } = vehicleStore.use()
  const { saved } = estimateStore.use()
  return (
    <>
      <PageHead title={tx('Личный кабинет', 'Жеке кабинет', 'Client account')} label={t(ui.common.demo)} lead={tx('Так будет выглядеть кабинет после подключения сервера: история ремонтов, статус автомобиля, документы и напоминания о ТО.', 'Сервер қосылғаннан кейін кабинет осылай көрінеді: жөндеу тарихы, көлік мәртебесі, құжаттар және ТҚ туралы еске салғыштар.', 'This is how the account will look once a server is connected: repair history, car status, documents and service reminders.')}>
        <p className="rounded-md border border-danger/40 bg-danger/10 p-4 text-[15px] text-[#ffb4a8]" role="note">
          {tx('Демонстрационный режим. Вход, авторизация и реальные статусы ремонта не работают — сервер не подключён. Ничего из показанного ниже не относится к вашему автомобилю.', 'Демо режимі. Кіру, авторизация және жөндеудің нақты мәртебелері жұмыс істемейді — сервер қосылмаған. Төменде көрсетілгендердің ешқайсысы сіздің көлігіңізге қатысты емес.', 'Demo mode. Sign-in, authentication and real repair statuses do not work: no server is connected. Nothing shown below relates to your car.')}
        </p>
      </PageHead>
      <section className="section !pt-10">
        <div className="wrap grid gap-10 lg:grid-cols-2">
          <div className="panel p-6">
            <h2 className="mb-6 text-[1.3rem]">{tx('Пример: статус ремонта', 'Мысал: жөндеу мәртебесі', 'Example: repair status')}</h2>
            <ol className="grid gap-0">
              {STATUSES.map((s, i) => (
                <li key={i} className="relative grid grid-cols-[1.5rem_1fr] gap-3 pb-5 last:pb-0">
                  <span className={`relative z-10 mt-1 size-3.5 rounded-full border-2 ${i < 3 ? 'border-signal bg-signal' : i === 3 ? 'border-signal bg-ink' : 'border-line-strong bg-ink'}`} aria-hidden="true" />
                  {i < STATUSES.length - 1 && <span className="absolute left-[6px] top-5 h-full w-px bg-line" aria-hidden="true" />}
                  <span className={i <= 3 ? 'text-fg' : 'text-dim'}>{tx(s[0], s[1], s[2])}{i === 3 && <span className="tag tag-demo ml-2">{t(ui.common.demo)}</span>}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="grid content-start gap-6">
            <div className="panel p-6">
              <h2 className="mb-3 text-[1.3rem]">{tx('Сохранено на этом устройстве', 'Осы құрылғыда сақталған', 'Saved on this device')}</h2>
              <p className="text-[15px] text-muted">{tx('Автомобиль', 'Көлік', 'Car')}: <span className="text-fg">{vehicleLabel(v) || '—'}</span></p>
              {saved.length ? (
                <ul className="mt-4 grid gap-2 text-[14px]">
                  {saved.map((s) => (
                    <li key={s.id} className="flex justify-between gap-4 border-b border-line pb-2">
                      <span>{vehicleLabel(s.vehicle) || '—'} · {s.items.length} {tx('поз.', 'поз.', 'items')}</span>
                      <span className="num">{tengeRange(s.total, lang)}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-[14px] text-dim">{tx('Сохранённых расчётов нет.', 'Сақталған есептер жоқ.', 'No saved estimates.')}</p>
              )}
              <Link to="/calculator" className="link mt-4 inline-flex min-h-11 items-center text-[14px] font-semibold">{t(ui.cta.calc)} →</Link>
            </div>
            <div className="panel p-6">
              <h2 className="mb-3 text-[1.3rem]">{tx('Что появится после подключения', 'Қосылғаннан кейін не пайда болады', 'Coming once connected')}</h2>
              <ul className="grid gap-2 text-[15px] text-muted">
                {[
                  tx('Вход по номеру телефона с кодом', 'Телефон нөмірі мен код арқылы кіру', 'Sign-in by phone number and code'),
                  tx('История ремонтов и заказ-наряды', 'Жөндеу тарихы және тапсырыс-нарядтар', 'Repair history and work orders'),
                  tx('Фотоотчёты и рекомендации мастера', 'Фотоесептер мен шебер ұсыныстары', 'Photo reports and technician advice'),
                  tx('Напоминания о ТО', 'ТҚ туралы еске салғыштар', 'Service reminders'),
                ].map((x) => <li key={x}>• {x}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
