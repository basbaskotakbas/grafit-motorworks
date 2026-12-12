import { Link } from 'react-router-dom'
import { useI18n } from '../i18n'
import { ui } from '../i18n/ui'
import { useSeo } from '../lib/seo'

export default function NotFound() {
  const { t, tx } = useI18n()
  useSeo(tx('Страница не найдена', 'Бет табылмады', 'Page not found'), tx('Такой страницы нет.', 'Мұндай бет жоқ.', 'This page does not exist.'))
  return (
    <section className="grid min-h-[80vh] place-items-center pt-[68px]">
      <div className="wrap grid justify-items-start gap-6">
        <p className="label label-signal">404</p>
        <h1 className="h-section max-w-xl">{tx('Страница не найдена', 'Бет табылмады', 'Page not found')}</h1>
        <p className="lead max-w-md">{tx('Возможно, ссылка устарела. Вернитесь на главную или запишитесь на сервис.', 'Мүмкін, сілтеме ескірген. Басты бетке оралыңыз немесе сервиске жазылыңыз.', 'The link may be out of date. Go back home or book a service.')}</p>
        <div className="flex flex-wrap gap-3">
          <Link to="/" className="btn btn-secondary">{t(ui.nav.home)}</Link>
          <Link to="/booking" className="btn btn-primary">{t(ui.cta.book)}</Link>
        </div>
      </div>
    </section>
  )
}
