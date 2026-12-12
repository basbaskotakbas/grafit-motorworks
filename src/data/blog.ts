import { l, type L } from '../i18n/l'
import type { PhotoKey } from './photos'

export type Post = {
  slug: string
  photo: PhotoKey
  date: string
  minutes: number
  service: string
  title: L
  lead: L
  sections: { h: L; p: L }[]
}

export const posts: Post[] = [
  {
    slug: 'when-to-change-engine-oil', photo: 'dipstick', date: '2026-10-02', minutes: 4, service: 'oil-change',
    title: l('Когда необходимо менять моторное масло?', 'Мотор майын қашан ауыстыру керек?', 'When should you change engine oil?'),
    lead: l('Интервал в сервисной книжке рассчитан на идеальные условия. В городе с пробками и пылью масло стареет быстрее.', 'Сервис кітапшасындағы аралық мінсіз жағдайға есептелген. Кептелісі мен шаңы көп қалада май тезірек ескіреді.', 'The service book interval assumes ideal conditions. In dusty city traffic oil ages faster.'),
    sections: [
      { h: l('Ориентир по пробегу и времени', 'Жүріс пен уақыт бойынша бағдар', 'Mileage and time'), p: l('Для городского режима разумный интервал — 7–10 тыс. км или раз в год, что наступит раньше. Турбированным моторам и машинам, которые много стоят в пробках, лучше ближе к 7 тыс. км.', 'Қалалық режим үшін қисынды аралық — 7–10 мың км немесе жылына бір рет, қайсысы бұрын келсе. Турбиналы моторларға және кептелісте көп тұратын көліктерге 7 мың км-ге жақын болғаны жақсы.', 'For city driving a sensible interval is 7,000–10,000 km or once a year, whichever comes first. Turbo engines and cars that idle in traffic are better closer to 7,000 km.') },
      { h: l('Моточасы важнее километров', 'Мотосағат километрден маңыздырақ', 'Engine hours matter more than kilometres'), p: l('В пробке двигатель работает, а одометр почти стоит. Если средняя скорость по бортовому компьютеру ниже 25 км/ч, сокращайте интервал.', 'Кептелісте қозғалтқыш жұмыс істейді, ал одометр дерлік тұрады. Борттық компьютер бойынша орташа жылдамдық 25 км/сағ төмен болса, аралықты қысқартыңыз.', 'In traffic the engine runs while the odometer barely moves. If the trip computer shows an average under 25 km/h, shorten the interval.') },
      { h: l('Какое масло выбрать', 'Қандай май таңдау керек', 'Which oil to choose'), p: l('Главное — допуск производителя, а не бренд. Мы подбираем масло по VIN и показываем допуск на канистре перед заливкой.', 'Ең бастысы — брендтен гөрі өндірушінің рұқсаты. Біз майды VIN бойынша таңдап, құяр алдында канистрдегі рұқсатты көрсетеміз.', 'What matters is the maker’s approval, not the brand. We match oil by VIN and show you the approval on the can before filling.') },
    ],
  },
  {
    slug: 'brake-pad-wear', photo: 'brakes', date: '2026-09-18', minutes: 3, service: 'brake-repair',
    title: l('Как определить износ тормозных колодок?', 'Тежегіш қалыптарының тозуын қалай анықтауға болады?', 'How to tell if brake pads are worn'),
    lead: l('Колодки изнашиваются постепенно, и водитель привыкает к изменениям. Вот признаки, которые стоит проверить.', 'Қалыптар біртіндеп тозады, жүргізуші өзгерістерге үйреніп кетеді. Тексеруге тұрарлық белгілер мынау.', 'Pads wear gradually and drivers get used to the change. Here are the signs worth checking.'),
    sections: [
      { h: l('Звук', 'Дыбыс', 'Sound'), p: l('Высокий писк при лёгком торможении — часто работа индикатора износа. Скрежет металла означает, что накладка закончилась и страдает диск.', 'Жеңіл тежегендегі жоғары шиқыл — көбіне тозу индикаторының жұмысы. Металл қыржылы жапсырманың біткенін және дискінің зақымдалып жатқанын білдіреді.', 'A high squeal under light braking is often the wear indicator. Metal grinding means the lining is gone and the disc is suffering.') },
      { h: l('Толщина', 'Қалыңдық', 'Thickness'), p: l('Через спицы диска видна накладка. Если осталось меньше 3 мм — пора менять. На ТО мы замеряем каждую колодку и фотографируем.', 'Диск шабақтары арқылы жапсырма көрінеді. 3 мм-ден аз қалса — ауыстыратын уақыт. ТҚ-да біз әр қалыпты өлшеп, суретке түсіреміз.', 'You can see the lining through the wheel spokes. Under 3 mm it is time to replace them. At a service we measure every pad and photograph it.') },
      { h: l('Поведение автомобиля', 'Көліктің мінезі', 'How the car behaves'), p: l('Увеличился тормозной путь, педаль ушла глубже, машину уводит — не откладывайте визит. Это вопрос безопасности.', 'Тежеу жолы ұзарды, педаль тереңдеді, көлікті бір жаққа тартады — сапарды кейінге қалдырмаңыз. Бұл қауіпсіздік мәселесі.', 'Longer stopping, a deeper pedal or the car pulling: do not put off a visit. This is a safety issue.') },
    ],
  },
  {
    slug: 'why-check-engine', photo: 'obd', date: '2026-09-04', minutes: 4, service: 'computer-diagnostics',
    title: l('Почему загорается Check Engine?', 'Check Engine неге жанады?', 'Why does the Check Engine light come on?'),
    lead: l('Лампа сообщает, что блок управления записал ошибку. Причина может быть простой — или серьёзной.', 'Шам басқару блогының қатені жазғанын хабарлайды. Себебі қарапайым немесе күрделі болуы мүмкін.', 'The light means a control module has stored a fault. The cause can be simple or serious.'),
    sections: [
      { h: l('Горит или мигает', 'Жанады ма, жыпылықтай ма', 'Steady or flashing'), p: l('Постоянный свет — запишитесь на диагностику в ближайшие дни. Мигающая лампа обычно означает пропуски зажигания: снизьте нагрузку и не ездите далеко.', 'Тұрақты жарық — жақын күндері диагностикаға жазылыңыз. Жыпылықтаған шам әдетте от алудың өткізілуін білдіреді: жүктемені азайтып, алысқа бармаңыз.', 'A steady light: book diagnostics within days. A flashing light usually means misfires: ease off and avoid long trips.') },
      { h: l('Частые причины', 'Жиі себептер', 'Common causes'), p: l('Неплотно закрытая крышка бака, датчик кислорода, катушка зажигания, подсос воздуха, катализатор.', 'Бак қақпағының тығыз жабылмауы, оттегі датчигі, от алдыру катушкасы, ауаның сорылуы, катализатор.', 'A loose fuel cap, oxygen sensor, ignition coil, vacuum leak, catalytic converter.') },
      { h: l('Почему код — ещё не диагноз', 'Неге код әлі диагноз емес', 'Why a code is not a diagnosis'), p: l('Код указывает на систему, а не на деталь. Мастер проверяет параметры и подтверждает причину до замены чего-либо.', 'Код бөлшекті емес, жүйені көрсетеді. Шебер бір нәрсені ауыстырмас бұрын параметрлерді тексеріп, себебін растайды.', 'A code points to a system, not a part. A technician checks the data and confirms the cause before replacing anything.') },
    ],
  },
  {
    slug: 'prepare-car-for-winter', photo: 'battery', date: '2026-10-20', minutes: 5, service: 'scheduled-maintenance',
    title: l('Как подготовить автомобиль к зиме?', 'Көлікті қысқа қалай дайындау керек?', 'How to get your car ready for winter'),
    lead: l('Короткий чек-лист перед первыми морозами, который экономит время и нервы в январе.', 'Алғашқы аяздар алдындағы қысқа чек-парақ, қаңтарда уақыт пен жүйкені үнемдейді.', 'A short checklist before the first frosts that saves time and stress in January.'),
    sections: [
      { h: l('Аккумулятор', 'Аккумулятор', 'Battery'), p: l('На морозе ёмкость падает. Проверьте батарею нагрузочной вилкой: если ей больше 4 лет, замер обязателен.', 'Аязда сыйымдылық төмендейді. Батареяны жүктеме айырымен тексеріңіз: 4 жастан асса, өлшеу міндетті.', 'Capacity drops in the cold. Load-test the battery; if it is over 4 years old, testing is a must.') },
      { h: l('Жидкости', 'Сұйықтықтар', 'Fluids'), p: l('Проверьте температуру замерзания антифриза и залейте незамерзающую жидкость в бачок омывателя.', 'Антифриздің қату температурасын тексеріп, жуғыш бакқа қатпайтын сұйықтық құйыңыз.', 'Check the coolant’s freezing point and fill the washer reservoir with winter fluid.') },
      { h: l('Шины и тормоза', 'Шиналар мен тежегіштер', 'Tyres and brakes'), p: l('Зимние шины с протектором не менее 4 мм, проверка колодок и тормозной жидкости.', 'Протекторы кемінде 4 мм қысқы шиналар, қалыптар мен тежегіш сұйықтығын тексеру.', 'Winter tyres with at least 4 mm of tread, plus a check of pads and brake fluid.') },
    ],
  },
  {
    slug: 'timing-belt-when', photo: 'timing', date: '2026-08-21', minutes: 4, service: 'timing-belt-chain',
    title: l('Когда нужно менять ремень ГРМ?', 'ГТМ белдігін қашан ауыстыру керек?', 'When should you replace the timing belt?'),
    lead: l('Ремень ГРМ редко предупреждает о скором обрыве. Поэтому его меняют по регламенту, а не по ощущениям.', 'ГТМ белдігі үзілетінін сирек ескертеді. Сондықтан оны сезім бойынша емес, регламент бойынша ауыстырады.', 'A timing belt rarely warns you before it breaks, so it is replaced on schedule, not by feel.'),
    sections: [
      { h: l('Интервал', 'Аралық', 'Interval'), p: l('Обычно 60–120 тыс. км или 5–6 лет. Точное значение зависит от двигателя — мы сверяем его по VIN.', 'Әдетте 60–120 мың км немесе 5–6 жыл. Нақты мәні қозғалтқышқа байланысты — біз оны VIN бойынша тексереміз.', 'Usually 60,000–120,000 km or 5–6 years. The exact figure depends on the engine; we check it by VIN.') },
      { h: l('Что менять вместе с ремнём', 'Белдікпен бірге не ауыстыру керек', 'What to replace with the belt'), p: l('Ролики, натяжитель и часто помпу. Работа та же, а повторная разборка обходится дороже.', 'Роликтер, керігіш және көбіне помпа. Жұмыс сол, ал қайта бөлшектеу қымбатқа түседі.', 'Idlers, the tensioner and often the water pump. The labour is the same, and taking it apart twice costs more.') },
      { h: l('А если цепь?', 'Ал шынжыр болса?', 'And if it is a chain?'), p: l('Цепь служит дольше, но растягивается. Шелест на холодный запуск и ошибки фаз — повод для проверки.', 'Шынжыр ұзағырақ қызмет етеді, бірақ созылады. Суықта іске қосқандағы сыбдыр және фаза қателері — тексеруге себеп.', 'Chains last longer but stretch. A rattle on cold start or timing codes are a reason to check.') },
    ],
  },
  {
    slug: 'bad-shock-absorbers', photo: 'shock', date: '2026-08-07', minutes: 3, service: 'suspension-repair',
    title: l('Как понять, что амортизаторы неисправны?', 'Амортизаторлардың ақаулы екенін қалай түсінуге болады?', 'How to tell your shock absorbers are worn'),
    lead: l('Изношенные амортизаторы не только ухудшают комфорт, но и увеличивают тормозной путь.', 'Тозған амортизаторлар жайлылықты нашарлатып қана қоймай, тежеу жолын да ұзартады.', 'Worn shocks do not just spoil comfort: they also lengthen braking distances.'),
    sections: [
      { h: l('Простой тест', 'Қарапайым тест', 'A simple test'), p: l('Резко нажмите на угол кузова и отпустите. Если машина качнулась больше полутора раз — амортизатор стоит проверить.', 'Шанақ бұрышын қатты басып, жіберіңіз. Көлік бір жарым реттен көп тербелсе — амортизаторды тексерген жөн.', 'Push down hard on a corner and let go. If it bounces more than one and a half times, have the shock checked.') },
      { h: l('Признаки в дороге', 'Жолдағы белгілер', 'Signs on the road'), p: l('Клевки при торможении, крены в поворотах, «плавание» на волнах асфальта и пятнистый износ шин.', 'Тежегенде алға шұғу, бұрылыста қисаю, асфальт толқынында «жүзу» және шиналардың дақты тозуы.', 'Nose-dive under braking, body roll, floating over dips and patchy tyre wear.') },
      { h: l('Менять парой', 'Жұппен ауыстыру', 'Replace in pairs'), p: l('Амортизаторы на одной оси меняют вместе, чтобы автомобиль вёл себя одинаково с обеих сторон.', 'Бір осьтегі амортизаторлар көлік екі жағынан бірдей жүруі үшін бірге ауыстырылады.', 'Shocks on one axle are replaced together so the car behaves the same on both sides.') },
    ],
  },
  {
    slug: 'choosing-quality-parts', photo: 'toolbox', date: '2026-07-24', minutes: 5, service: 'scheduled-maintenance',
    title: l('Как выбрать качественные запчасти?', 'Сапалы бөлшектерді қалай таңдауға болады?', 'How to choose quality parts'),
    lead: l('Оригинал или аналог — не вопрос «хорошо или плохо». Это вопрос задачи, бюджета и производителя.', 'Түпнұсқа ма, аналог па — «жақсы ма, жаман ба» деген сұрақ емес. Бұл міндет, бюджет және өндіруші туралы сұрақ.', 'Original or aftermarket is not a question of good or bad. It is about the job, the budget and the maker.'),
    sections: [
      { h: l('Оригинал', 'Түпнұсқа', 'Original'), p: l('Деталь с логотипом производителя автомобиля. Гарантированная совместимость, но цена выше.', 'Көлік өндірушісінің логотипі бар бөлшек. Үйлесімділігі кепілді, бірақ бағасы жоғары.', 'Carries the carmaker’s logo. Guaranteed fit, but a higher price.') },
      { h: l('Качественный аналог', 'Сапалы аналог', 'Quality aftermarket'), p: l('Многие производители поставляют детали на конвейер и продают их под своим брендом дешевле.', 'Көптеген өндірушілер бөлшектерді конвейерге жеткізіп, оларды өз брендімен арзанырақ сатады.', 'Many suppliers make parts for the factory line and sell them under their own brand for less.') },
      { h: l('Как решаем мы', 'Біз қалай шешеміз', 'How we decide'), p: l('Мы предлагаем оба варианта с ценами и сроками и объясняем разницу. Выбор остаётся за вами.', 'Біз екі нұсқаны бағасы мен мерзімімен ұсынып, айырмашылығын түсіндіреміз. Таңдау өзіңізде.', 'We offer both options with prices and lead times and explain the difference. The choice is yours.') },
    ],
  },
  {
    slug: 'higher-fuel-consumption', photo: 'engineCover', date: '2026-07-10', minutes: 4, service: 'computer-diagnostics',
    title: l('Почему автомобиль расходует больше топлива?', 'Көлік неге көбірек отын жұмсайды?', 'Why is my car using more fuel?'),
    lead: l('Рост расхода на 10–15% — заметный сигнал. Часто причина находится за час.', 'Шығынның 10–15%-ға өсуі — айтарлықтай белгі. Көбіне себебі бір сағатта табылады.', 'A 10–15% rise in fuel use is a clear signal. The cause is often found within an hour.'),
    sections: [
      { h: l('Простые причины', 'Қарапайым себептер', 'Simple causes'), p: l('Низкое давление в шинах, грязный воздушный фильтр, лишний груз, зимний прогрев.', 'Шиналардағы төмен қысым, лас ауа сүзгісі, артық жүк, қысқы қыздыру.', 'Low tyre pressures, a dirty air filter, extra weight, winter warm-ups.') },
      { h: l('Технические причины', 'Техникалық себептер', 'Technical causes'), p: l('Датчики кислорода и расхода воздуха, форсунки, термостат, подклинивающий суппорт.', 'Оттегі және ауа шығыны датчиктері, бүріккіштер, термостат, тұрып қалатын суппорт.', 'Oxygen and airflow sensors, injectors, the thermostat, a dragging caliper.') },
      { h: l('Что делаем', 'Не істейміз', 'What we do'), p: l('Компьютерная диагностика с анализом топливных коррекций показывает, куда уходит топливо.', 'Отын түзетулерін талдайтын компьютерлік диагностика отынның қайда кететінін көрсетеді.', 'Computer diagnostics with a fuel trim analysis shows where the fuel is going.') },
    ],
  },
]

export const postBySlug = (slug: string) => posts.find((p) => p.slug === slug)
