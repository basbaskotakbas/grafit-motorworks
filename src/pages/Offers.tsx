import { Link } from 'react-router-dom'
import { useI18n } from '../i18n'
import { ui } from '../i18n/ui'
import { offers } from '../data/content'
import { serviceBySlug } from '../data/services'
import { useSeo } from '../lib/seo'
import { composeMessage, openWhatsApp } from '../lib/contact'
import { PageHead, DemoNote } from '../components/Page'
import { Img } from '../components/Img'
import { WaIcon } from '../components/Chrome'

export default function Offers() {
  const { t, tx, lang } = useI18n()
  useSeo(tx('Акции и специальные предложения', 'Акциялар және арнайы ұсыныстар', 'Offers'), tx('Комплексное ТО, сезонная диагностика, шиномонтаж с хранением и программа для постоянных клиентов.', 'Кешенді ТҚ, маусымдық диагностика, сақтаумен шина жөндеу және тұрақты клиенттерге арналған бағдарлама.', 'Full service, seasonal checks, tyre change with storage and a loyalty programme.'))
  const list = offers.filter((o) => o.active && (!o.validUntil || new Date(o.validUntil) >= new Date()))
  return (
    <>
      <PageHead title={t(ui.nav.offers)} label={tx('Предложения', 'Ұсыныстар', 'Offers')} lead={tx('Без таймеров и выдуманных скидок. Условия каждого предложения указаны полностью.', 'Таймерсіз және ойдан шығарылған жеңілдіктерсіз. Әр ұсыныстың шарттары толық көрсетілген.', 'No countdowns or made-up discounts. Each offer’s terms are stated in full.')}>
        <DemoNote>{tx('Шаблоны предложений. Размер скидки и сроки задаёт владелец в src/data/content.ts.', 'Ұсыныс үлгілері. Жеңілдік мөлшері мен мерзімін иесі src/data/content.ts ішінде белгілейді.', 'Offer templates. The owner sets the discount and dates in src/data/content.ts.')}</DemoNote>
      </PageHead>
      <section className="section !pt-10">
        <div className="wrap grid gap-6 md:grid-cols-2">
          {list.map((o) => {
            const s = serviceBySlug(o.service)
            return (
              <article key={o.id} className="panel grid overflow-hidden md:grid-cols-[200px_1fr]">
                <div className="frame aspect-[16/9] rounded-none md:aspect-auto"><Img k={o.photo} sizes="(max-width: 768px) 100vw, 200px" /></div>
                <div className="grid content-between gap-5 p-6">
                  <div className="grid gap-2">
                    <h2 className="text-[1.3rem]">{t(o.title)}</h2>
                    <p className="text-[15px] text-metal">{t(o.text)}</p>
                    <p className="text-[13px] text-dim">{tx('Условия', 'Шарттары', 'Terms')}: {t(o.conditions)}</p>
                    {o.validUntil && <p className="text-[13px] text-dim">{tx('Действует до', 'Дейін жарамды', 'Valid until')} {new Date(o.validUntil).toLocaleDateString(lang === 'kk' ? 'kk-KZ' : lang === 'en' ? 'en-GB' : 'ru-RU')}</p>}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Link to={`/booking?service=${o.service}`} className="btn btn-primary btn-sm">{t(ui.cta.bookShort)}</Link>
                    <button type="button" className="btn btn-wa btn-sm" onClick={() => openWhatsApp(composeMessage(`${t(ui.wa.hello)} ${tx('Интересует предложение.', 'Ұсыныс қызықтырады.', 'I am interested in an offer.')}`, [[tx('Предложение', 'Ұсыныс', 'Offer'), t(o.title)], [tx('Услуга', 'Қызмет', 'Service'), s ? t(s.name) : '']]), 'offer')}>
                      <WaIcon size={15} /> {tx('Уточнить', 'Нақтылау', 'Ask')}
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>
    </>
  )
}
