import { Link } from 'react-router-dom'
import { useI18n } from '../i18n'
import { ui } from '../i18n/ui'
import { faq } from '../data/content'
import { useSeo } from '../lib/seo'
import { openWhatsApp } from '../lib/contact'
import { PageHead } from '../components/Page'
import { WaIcon, useConsultMessage } from '../components/Chrome'

export default function Faq() {
  const { t, tx } = useI18n()
  const msg = useConsultMessage()
  useSeo(tx('Частые вопросы', 'Жиі қойылатын сұрақтар', 'Frequently asked questions'), tx('Сроки, цены, запчасти клиента, гарантия, оплата и запись.', 'Мерзімдер, бағалар, клиенттің бөлшектері, кепілдік, төлем және жазылу.', 'Timing, prices, your own parts, warranty, payment and booking.'))
  return (
    <>
      <PageHead title={t(ui.nav.faq)} label="FAQ" />
      <section className="section !pt-10">
        <div className="wrap grid gap-12 lg:grid-cols-[1.6fr_1fr]">
          <div className="border-t border-line">
            {faq.map((f, i) => (
              <details key={i} className="group border-b border-line">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-[17px] font-medium [&::-webkit-details-marker]:hidden">
                  {t(f.q)}
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-muted transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="pb-6 pr-10 text-[15px] leading-relaxed text-muted">{t(f.a)}</p>
              </details>
            ))}
          </div>
          <aside className="panel grid content-start gap-4 p-6 lg:sticky lg:top-24 lg:self-start">
            <h2 className="text-[1.3rem]">{tx('Не нашли ответ?', 'Жауап таппадыңыз ба?', 'Did not find an answer?')}</h2>
            <p className="text-[15px] text-muted">{tx('Напишите мастеру — ответим в рабочее время.', 'Шеберге жазыңыз — жұмыс уақытында жауап береміз.', 'Message a technician; we reply during opening hours.')}</p>
            <button type="button" className="btn btn-wa" onClick={() => openWhatsApp(msg, 'faq')}><WaIcon /> WhatsApp</button>
            <Link to="/booking" className="btn btn-secondary">{t(ui.cta.book)}</Link>
          </aside>
        </div>
      </section>
    </>
  )
}
