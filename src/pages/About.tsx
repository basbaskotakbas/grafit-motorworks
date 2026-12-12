import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useI18n } from '../i18n'
import { ui } from '../i18n/ui'
import { company } from '../config/company'
import { advantages, processSteps } from '../data/content'
import { useSeo } from '../lib/seo'
import { PageHead, DemoNote } from '../components/Page'
import { Img } from '../components/Img'

export default function About() {
  const { t, tx } = useI18n()
  useSeo(
    tx('О компании', 'Компания туралы', 'About us'),
    tx('Принципы работы автосервиса: диагностика до ремонта, согласование, фотоотчёт и контроль качества.', 'Автосервистің жұмыс қағидаттары: жөндеуге дейін диагностика, келісу, фотоесеп және сапаны бақылау.', 'How we work: diagnostics before repair, your approval, a photo report and quality control.'),
  )
  return (
    <>
      <PageHead
        title={tx('О компании', 'Компания туралы', 'About us')}
        label={company.name}
        lead={tx('Мы ремонтируем автомобили так, как хотели бы, чтобы ремонтировали наш: сначала причина, потом смета, затем работа — с вашего согласия.', 'Біз көліктерді өз көлігімізді жөндегендей жөндейміз: алдымен себеп, содан кейін смета, кейін жұмыс — сіздің келісіміңізбен.', 'We repair cars the way we would want ours repaired: cause first, then an estimate, then the work, with your approval.')}
      >
        <DemoNote>{tx('Год основания, опыт команды, оборудование и сертификаты владелец заполняет в src/config/company.ts. Мы не публикуем непроверенные цифры.', 'Құрылған жылы, команда тәжірибесі, жабдық пен сертификаттарды иесі src/config/company.ts ішінде толтырады. Біз тексерілмеген сандарды жарияламаймыз.', 'The founding year, team experience, equipment and certificates are filled in by the owner in src/config/company.ts. We do not publish unverified figures.')}</DemoNote>
      </PageHead>
      <section className="section !pt-12">
        <div className="wrap grid gap-4 md:grid-cols-[1.4fr_1fr]">
          <div className="frame aspect-[4/3] md:row-span-2 md:aspect-auto">
            <Img k="workshop" eager sizes="(max-width: 768px) 100vw, 60vw" />
          </div>
          <div className="frame aspect-[3/2]">
            <Img k="diagLaptop" sizes="(max-width: 768px) 100vw, 40vw" />
          </div>
          <div className="frame aspect-[3/2]">
            <Img k="engineLaptop" sizes="(max-width: 768px) 100vw, 40vw" />
          </div>
        </div>
      </section>
      <section className="paper section">
        <div className="wrap">
          <h2 className="h-section max-w-2xl">{tx('Принципы работы', 'Жұмыс қағидаттары', 'How we work')}</h2>
          <ul className="mt-12 grid gap-x-10 gap-y-10 border-t border-black/15 pt-10 sm:grid-cols-2 lg:grid-cols-3">
            {company.advantages.map((a) => (
              <li key={a.id} className="grid content-start gap-2">
                <h3 className="text-[1.15rem] tracking-tight">{t(advantages[a.id].title)}</h3>
                <p className="text-[15px] text-[#4b5057]">{t(advantages[a.id].text)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <h2 className="h-section">{tx('Оборудование', 'Жабдық', 'Equipment')}</h2>
            <p className="lead mt-5">{tx('Сканеры дилерского уровня, стенд развал-схождения, балансировка, станция заправки кондиционеров, подъёмники. Точный список и модели добавляет владелец.', 'Дилерлік деңгейдегі сканерлер, бұрыштарды реттеу стенді, теңгеру, кондиционерлерге толтыру станциясы, көтергіштер. Нақты тізім мен модельдерді иесі қосады.', 'Dealer-level scan tools, an alignment rig, wheel balancing, an A/C service station and lifts. The owner adds the exact list and models.')}</p>
            <div className="mt-8 grid grid-cols-2 gap-3">
              <div className="frame aspect-square"><Img k="balancer" sizes="25vw" /></div>
              <div className="frame aspect-square"><Img k="obd" sizes="25vw" /></div>
            </div>
          </div>
          <div>
            <h2 className="h-section">{tx('Процесс', 'Процесс', 'Process')}</h2>
            <ol className="mt-8 divide-y divide-line border-y border-line">
              {processSteps.map((s, i) => (
                <li key={i} className="grid grid-cols-[2.5rem_1fr] gap-3 py-4">
                  <span className="num font-display text-[13px] text-signal">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="text-[1.02rem]">{t(s.title)}</h3>
                    <p className="mt-1 text-[14px] text-muted">{t(s.text)}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/team" className="btn btn-secondary">{t(ui.nav.team)} <ArrowRight size={17} aria-hidden="true" /></Link>
              <Link to="/booking" className="btn btn-primary">{t(ui.cta.book)}</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
