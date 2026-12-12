import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useI18n } from '../i18n'
import { ui } from '../i18n/ui'
import { company } from '../config/company'
import { advantages, processSteps } from '../data/content'
import { useSeo } from '../lib/seo'
import { PageHead } from '../components/Page'
import { Img } from '../components/Img'

export default function About() {
  const { t, tx } = useI18n()
  useSeo(
    tx('О компании', 'Компания туралы', 'About us'),
    tx('Kaskad PRO в Шымкенте: центр замены масла, Kaskad PRO Detailing и официальный Mobil 1 Center. 5.0 в 2ГИС и Яндекс Картах, номинант 2GIS Awards 2026.', 'Шымкенттегі Kaskad PRO: май ауыстыру орталығы, Kaskad PRO Detailing және ресми Mobil 1 Center. 2ГИС пен Яндекс Карталарда 5.0, 2GIS Awards 2026 номинанты.', 'Kaskad PRO in Shymkent: oil change centre, Kaskad PRO Detailing and an official Mobil 1 Center. Rated 5.0 on 2GIS and Yandex Maps, a 2GIS Awards 2026 nominee.'),
  )
  return (
    <>
      <PageHead
        title={tx('О компании', 'Компания туралы', 'About us')}
        label={company.name}
        lead={tx('Под одной крышей — центр замены масла, Kaskad PRO Detailing и официальный Mobil 1 Center в Казахстане. Обслуживаем автомобиль и ухаживаем за ним, пока вы отдыхаете в зоне ожидания с кофе.', 'Бір шатыр астында — май ауыстыру орталығы, Kaskad PRO Detailing және Қазақстандағы ресми Mobil 1 Center. Сіз күту аймағында кофе ішіп отырғанда көлігіңізге қызмет көрсетіп, күтім жасаймыз.', 'Under one roof: an oil change centre, Kaskad PRO Detailing and an official Mobil 1 Center in Kazakhstan. We service and care for your car while you relax with a coffee in the waiting area.')}
      >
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
          <h2 className="h-section max-w-2xl">{tx('Почему выбирают Kaskad PRO', 'Неге Kaskad PRO-ны таңдайды', 'Why drivers choose Kaskad PRO')}</h2>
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
            <h2 className="h-section">{tx('Комфорт и оплата', 'Жайлылық және төлем', 'Comfort and payment')}</h2>
            <p className="lead mt-5">{tx('Зона ожидания, Wi-Fi и кофейня — чай или кофе бесплатно по жетону. Постоянным клиентам скидка 5%.', 'Күту аймағы, Wi-Fi және кофехана — шай немесе кофе жетон бойынша тегін. Тұрақты клиенттерге 5% жеңілдік.', 'A waiting area, Wi-Fi and a coffee bar with free tea or coffee by token. Regular customers get 5% off.')} {t(company.payment)}</p>
            <div className="mt-8 grid grid-cols-2 gap-3">
              <div className="frame aspect-square"><Img k="dipstick" sizes="25vw" /></div>
              <div className="frame aspect-square"><Img k="headlightHand" sizes="25vw" /></div>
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
