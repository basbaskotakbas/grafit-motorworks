import { UserRound } from 'lucide-react'
import { useI18n } from '../i18n'
import { ui } from '../i18n/ui'
import { team, teamRoles } from '../data/content'
import { useSeo } from '../lib/seo'
import { PageHead, DemoNote } from '../components/Page'

export default function Team() {
  const { t, tx } = useI18n()
  useSeo(tx('Команда сервиса', 'Сервис командасы', 'Our team'), tx('Мастера, специализации и сертификаты.', 'Шеберлер, мамандануы және сертификаттар.', 'Technicians, specialisms and certificates.'))
  return (
    <>
      <PageHead title={t(ui.nav.team)} label={tx('Люди', 'Адамдар', 'People')} lead={tx('Каждой системой автомобиля занимается профильный мастер.', 'Көліктің әр жүйесімен бейінді шебер айналысады.', 'Each system of the car is handled by a specialist.')}>
        {!team.length && (
          <DemoNote>{tx('Данные сотрудников не выдумываются. Добавьте реальных мастеров — имя, фото, опыт и сертификаты — в src/data/content.ts (массив team). Ниже — только структура должностей.', 'Қызметкерлердің деректері ойдан шығарылмайды. Нақты шеберлерді — атын, фотосын, тәжірибесін және сертификаттарын — src/data/content.ts (team массиві) ішіне қосыңыз. Төменде — тек лауазымдар құрылымы.', 'Staff details are never invented. Add real technicians (name, photo, experience, certificates) in src/data/content.ts (the team array). Below is only the role structure.')}</DemoNote>
        )}
      </PageHead>
      <section className="section !pt-10">
        <div className="wrap">
          <ul className="grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {(team.length ? team.map((m) => ({ role: m.role, name: m.name, years: m.years, photo: m.photo, certs: m.certificates })) : teamRoles.map((r) => ({ role: r, name: '', years: null, photo: null, certs: [] as string[] }))).map((m, i) => (
              <li key={i} className="grid gap-4 bg-ink p-6">
                <div className="grid aspect-[4/3] place-items-center overflow-hidden rounded-sm bg-graphite">
                  {m.photo ? <img src={m.photo} alt={m.name} className="h-full w-full object-cover" loading="lazy" /> : <UserRound size={44} className="text-line-strong" aria-hidden="true" />}
                </div>
                <div>
                  <p className="text-[13px] text-dim">{t(m.role)}</p>
                  <h2 className="mt-1 text-[1.15rem]">{m.name || tx('Фото и имя мастера', 'Шебердің фотосы мен аты', 'Technician photo and name')}</h2>
                  {m.years != null && <p className="mt-1 text-[14px] text-muted">{tx('Опыт', 'Тәжірибе', 'Experience')}: {m.years}</p>}
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-16">
            <h2 className="h-section">{tx('Сертификаты', 'Сертификаттар', 'Certificates')}</h2>
            <p className="mt-6 max-w-xl rounded-md border border-dashed border-line-strong p-6 text-muted">
              {tx('Сертификаты появятся здесь после того, как владелец загрузит сканы реальных документов.', 'Сертификаттар иесі нақты құжаттардың сканерлерін жүктегеннен кейін осында пайда болады.', 'Certificates appear here once the owner uploads scans of real documents.')}
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
