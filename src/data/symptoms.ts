import { l, ll, type L, type LList } from '../i18n/l'
import type { SystemId } from './components'

/**
 * Онлайн-помощник по симптомам. Это подсказка, а не диагноз.
 * check: диапазон стоимости проверки (демо), ₸.
 * danger: true — показываем предупреждение о безопасности.
 */
export type Symptom = {
  id: string
  name: L
  causes: LList
  systems: SystemId[]
  parts: string[]
  diagnostics: L
  check: [number, number]
  service: string
  danger?: boolean
}

export const symptoms: Symptom[] = [
  {
    id: 'no-start', name: l('Автомобиль не заводится', 'Көлік от алмайды', 'The car will not start'),
    causes: ll(['Разряженный аккумулятор', 'Неисправный стартер', 'Нет подачи топлива', 'Иммобилайзер или блок управления'], ['Аккумулятордың разрядталуы', 'Стартердің ақауы', 'Отын берілмейді', 'Иммобилайзер немесе басқару блогы'], ['Flat battery', 'Faulty starter', 'No fuel delivery', 'Immobiliser or control module']),
    systems: ['electrical', 'fuel'], parts: ['battery', 'starter', 'fuel', 'ecu'],
    diagnostics: l('Проверка аккумулятора и цепи запуска, давления топлива и компьютерная диагностика.', 'Аккумулятор мен іске қосу тізбегін, отын қысымын тексеру және компьютерлік диагностика.', 'Battery and starting circuit test, fuel pressure check and computer diagnostics.'),
    check: [8000, 20000], service: 'batteries',
  },
  {
    id: 'engine-noise', name: l('Двигатель издаёт необычные звуки', 'Қозғалтқыш әдеттен тыс дыбыс шығарады', 'Unusual noises from the engine'),
    causes: ll(['Растяжение цепи или износ ремня ГРМ', 'Износ вкладышей', 'Свист ремня навесного оборудования', 'Шум турбины'], ['ГТМ шынжырының созылуы немесе белдігінің тозуы', 'Төсемдердің тозуы', 'Аспалы жабдық белдігінің ысқырығы', 'Турбинаның шуы'], ['Timing chain stretch or belt wear', 'Worn bearings', 'Accessory belt squeal', 'Turbo noise']),
    systems: ['engine'], parts: ['timing', 'crankshaft', 'turbo', 'alternator'],
    diagnostics: l('Прослушивание стетоскопом, проверка давления масла и фаз ГРМ.', 'Стетоскоппен тыңдау, май қысымын және ГТМ фазаларын тексеру.', 'Listening with a stethoscope, oil pressure and timing checks.'),
    check: [8000, 18000], service: 'computer-diagnostics',
  },
  {
    id: 'check-engine', name: l('Загорелся Check Engine', 'Check Engine жанды', 'Check Engine light is on'),
    causes: ll(['Пропуски зажигания', 'Неисправность датчика (лямбда, расходомер)', 'Подсос воздуха', 'Неисправность катализатора'], ['От алудың өткізілуі', 'Датчик ақауы (лямбда, шығын өлшегіш)', 'Ауаның сорылуы', 'Катализатор ақауы'], ['Misfires', 'Sensor fault (lambda, airflow)', 'Vacuum leak', 'Catalyst fault']),
    systems: ['engine', 'electrical', 'exhaust'], parts: ['ecu', 'engine', 'exhaust'],
    diagnostics: l('Компьютерная диагностика с чтением кодов и живых параметров.', 'Кодтар мен нақты параметрлерді оқитын компьютерлік диагностика.', 'Computer diagnostics with codes and live data.'),
    check: [8000, 15000], service: 'computer-diagnostics',
  },
  {
    id: 'vibration', name: l('Автомобиль вибрирует', 'Көлік дірілдейді', 'The car vibrates'),
    causes: ll(['Дисбаланс колёс', 'Деформация диска', 'Износ опор двигателя', 'Пропуски зажигания'], ['Дөңгелектердің теңгерімсіздігі', 'Дискінің майысуы', 'Қозғалтқыш тіректерінің тозуы', 'От алудың өткізілуі'], ['Wheel imbalance', 'Bent rim', 'Worn engine mounts', 'Misfires']),
    systems: ['wheels', 'engine', 'suspension'], parts: ['wheel', 'tire', 'engine'],
    diagnostics: l('Балансировка, проверка дисков, опор двигателя и зажигания.', 'Теңгеру, дискілерді, қозғалтқыш тіректерін және от алуды тексеру.', 'Balancing, rim check, engine mounts and ignition test.'),
    check: [6000, 15000], service: 'computer-diagnostics',
  },
  {
    id: 'knock', name: l('Появился стук при движении', 'Жүргенде тарсыл пайда болды', 'Knocking while driving'),
    causes: ll(['Стойки стабилизатора', 'Шаровые опоры и сайлентблоки', 'Опоры амортизаторов', 'Рулевые тяги'], ['Тұрақтандырғыш тіректері', 'Шар тіректері мен сайлентблоктар', 'Амортизатор тіректері', 'Рульдік тартқыштар'], ['Anti-roll bar links', 'Ball joints and bushings', 'Strut top mounts', 'Tie rods']),
    systems: ['suspension', 'steering'], parts: ['controlArm', 'shock', 'steeringRack'],
    diagnostics: l('Осмотр ходовой на подъёмнике и люфт-тест.', 'Көтергіште жүріс бөлігін тексеру және саңылау тесті.', 'Chassis inspection on a lift with a play test.'),
    check: [5000, 10000], service: 'computer-diagnostics', danger: true,
  },
  {
    id: 'brake-squeal', name: l('Скрипят тормоза', 'Тежегіштер шиқылдайды', 'Squealing brakes'),
    causes: ll(['Износ колодок до датчика', 'Износ или коробление дисков', 'Закисание направляющих суппорта'], ['Қалыптардың датчикке дейін тозуы', 'Дискілердің тозуы немесе майысуы', 'Суппорт бағыттауыштарының қышқылдануы'], ['Pads worn to the wear indicator', 'Worn or warped discs', 'Seized caliper slide pins']),
    systems: ['brakes'], parts: ['brakePads', 'brakeDisc', 'caliper'],
    diagnostics: l('Замер толщины колодок и дисков, проверка суппортов.', 'Қалыптар мен дискілердің қалыңдығын өлшеу, суппорттарды тексеру.', 'Pad and disc thickness measurement, caliper check.'),
    check: [4000, 8000], service: 'brake-repair', danger: true,
  },
  {
    id: 'fuel-consumption', name: l('Увеличился расход топлива', 'Жанармай шығыны артты', 'Higher fuel consumption'),
    causes: ll(['Загрязнённый воздушный фильтр', 'Неисправные датчики', 'Грязные форсунки', 'Подклинивание тормозов'], ['Ластанған ауа сүзгісі', 'Ақаулы датчиктер', 'Лас бүріккіштер', 'Тежегіштердің тұрып қалуы'], ['Dirty air filter', 'Faulty sensors', 'Dirty injectors', 'Dragging brakes']),
    systems: ['engine', 'fuel', 'brakes'], parts: ['airFilter', 'fuel', 'ecu', 'caliper'],
    diagnostics: l('Компьютерная диагностика, проверка форсунок и топливных коррекций.', 'Компьютерлік диагностика, бүріккіштер мен отын түзетулерін тексеру.', 'Computer diagnostics, injector and fuel trim checks.'),
    check: [8000, 20000], service: 'computer-diagnostics',
  },
  {
    id: 'overheating', name: l('Двигатель перегревается', 'Қозғалтқыш қызып кетеді', 'The engine overheats'),
    causes: ll(['Утечка антифриза', 'Неисправный термостат или помпа', 'Не включается вентилятор', 'Забитый радиатор'], ['Антифриздің ағуы', 'Термостаттың немесе помпаның ақауы', 'Желдеткіш қосылмайды', 'Бітелген радиатор'], ['Coolant leak', 'Faulty thermostat or water pump', 'Fan not switching on', 'Blocked radiator']),
    systems: ['cooling'], parts: ['radiator', 'engine'],
    diagnostics: l('Опрессовка системы охлаждения, проверка вентилятора и термостата.', 'Салқындату жүйесін қысыммен тексеру, желдеткіш пен термостатты тексеру.', 'Cooling system pressure test, fan and thermostat check.'),
    check: [6000, 15000], service: 'fluids', danger: true,
  },
  {
    id: 'gearbox-jerks', name: l('Коробка передач работает с рывками', 'Беріліс қорабы серпіліспен жұмыс істейді', 'Jerky gear changes'),
    causes: ll(['Низкий уровень или старое масло', 'Износ гидроблока', 'Нужна адаптация', 'Износ сцепления'], ['Төмен деңгей немесе ескі май', 'Гидроблоктың тозуы', 'Бейімдеу қажет', 'Ілінісудің тозуы'], ['Low or old fluid', 'Worn valve body', 'Needs adaptation', 'Worn clutch']),
    systems: ['transmission'], parts: ['gearbox', 'clutch'],
    diagnostics: l('Компьютерная диагностика КПП, проверка масла, тест-драйв.', 'Беріліс қорабының компьютерлік диагностикасы, майды тексеру, сынақ сапары.', 'Gearbox computer diagnostics, fluid check, test drive.'),
    check: [8000, 18000], service: 'atf-service',
  },
  {
    id: 'ac-warm', name: l('Кондиционер не охлаждает', 'Кондиционер салқындатпайды', 'Air con is not cooling'),
    causes: ll(['Утечка хладагента', 'Неисправность компрессора или муфты', 'Засор конденсатора'], ['Хладагенттің ағуы', 'Компрессордың немесе муфтаның ақауы', 'Конденсатордың бітелуі'], ['Refrigerant leak', 'Compressor or clutch fault', 'Blocked condenser']),
    systems: ['climate'], parts: ['ac'],
    diagnostics: l('Замер давления и поиск утечки ультрафиолетом.', 'Қысымды өлшеу және ультракүлгінмен ағуды іздеу.', 'Pressure test and UV leak search.'),
    check: [6000, 12000], service: 'computer-diagnostics',
  },
  {
    id: 'pulls', name: l('Автомобиль тянет в сторону', 'Көлік бір жаққа тартады', 'The car pulls to one side'),
    causes: ll(['Сбит развал-схождение', 'Разное давление в шинах', 'Подклинивает суппорт', 'Износ рычагов'], ['Дөңгелек бұрыштары бұзылған', 'Шиналардағы қысым әртүрлі', 'Суппорт тұрып қалады', 'Иінтіректердің тозуы'], ['Alignment is out', 'Uneven tyre pressures', 'A sticking caliper', 'Worn control arms']),
    systems: ['steering', 'wheels', 'brakes', 'suspension'], parts: ['wheel', 'tire', 'caliper', 'controlArm', 'steeringRack'],
    diagnostics: l('Проверка давления, суппортов и замер углов на стенде.', 'Қысымды, суппорттарды тексеру және стендте бұрыштарды өлшеу.', 'Pressure and caliper check, alignment measurement.'),
    check: [5000, 12000], service: 'computer-diagnostics', danger: true,
  },
  {
    id: 'leak', name: l('Появилась утечка жидкости', 'Сұйықтық ағуы пайда болды', 'A fluid leak'),
    causes: ll(['Моторное масло: прокладки и сальники', 'Антифриз: радиатор, патрубки', 'Тормозная жидкость: суппорт или трубки', 'Масло КПП'], ['Мотор майы: тығыздағыштар мен сальниктер', 'Антифриз: радиатор, келте құбырлар', 'Тежегіш сұйықтығы: суппорт немесе түтіктер', 'Беріліс қорабы майы'], ['Engine oil: gaskets and seals', 'Coolant: radiator or hoses', 'Brake fluid: caliper or lines', 'Gearbox oil']),
    systems: ['engine', 'cooling', 'brakes', 'transmission'], parts: ['engine', 'radiator', 'caliper', 'gearbox'],
    diagnostics: l('Осмотр на подъёмнике с определением типа жидкости и места течи.', 'Сұйықтық түрі мен ағу орнын анықтап көтергіште тексеру.', 'Lift inspection to identify the fluid and the leak point.'),
    check: [5000, 10000], service: 'fluids', danger: true,
  },
  {
    id: 'power-loss', name: l('Снизилась мощность двигателя', 'Қозғалтқыш қуаты төмендеді', 'Loss of engine power'),
    causes: ll(['Недодув турбины', 'Засорённый фильтр или катализатор', 'Пропуски зажигания', 'Низкая компрессия'], ['Турбинаның үрлеу жетіспеушілігі', 'Бітелген сүзгі немесе катализатор', 'От алудың өткізілуі', 'Төмен компрессия'], ['Turbo underboost', 'Clogged filter or catalyst', 'Misfires', 'Low compression']),
    systems: ['engine', 'fuel', 'exhaust'], parts: ['turbo', 'airFilter', 'exhaust', 'pistons'],
    diagnostics: l('Компьютерная диагностика, замер компрессии и давления наддува.', 'Компьютерлік диагностика, компрессия мен үрлеу қысымын өлшеу.', 'Computer diagnostics, compression and boost pressure tests.'),
    check: [10000, 25000], service: 'computer-diagnostics',
  },
]
