import { l, ll, type L, type LList } from '../i18n/l'
import type { PhotoKey } from './photos'

/**
 * КАТАЛОГ УСЛУГ — редактируемый список.
 * price: базовый диапазон работ, ₸ (демо, для массового сегмента; на сайте пересчитывается под автомобиль).
 * hours: примерное время выполнения.
 * parts: связанные компоненты 3D-модели (id из data/components.ts).
 */
export type Service = {
  slug: string
  group: 'diag' | 'engine' | 'chassis' | 'electric' | 'tyres' | 'climate' | 'body' | 'care'
  photo: PhotoKey
  featured?: boolean
  name: L
  short: L
  price: [number, number]
  hours: [number, number]
  signs: LList
  steps: LList
  parts: string[]
}

export const serviceGroups: Record<Service['group'], L> = {
  diag: l('Диагностика', 'Диагностика', 'Diagnostics'),
  engine: l('Двигатель и трансмиссия', 'Қозғалтқыш және трансмиссия', 'Engine and drivetrain'),
  chassis: l('Ходовая, подвеска, тормоза', 'Жүріс бөлігі, аспа, тежегіштер', 'Chassis, suspension, brakes'),
  electric: l('Автоэлектрика', 'Автоэлектрика', 'Auto electrics'),
  tyres: l('Колёса и шины', 'Дөңгелектер мен шиналар', 'Wheels and tyres'),
  climate: l('Климат и охлаждение', 'Климат және салқындату', 'Climate and cooling'),
  body: l('Кузов и покраска', 'Шанақ және бояу', 'Body and paint'),
  care: l('Уход и обслуживание', 'Күтім және қызмет көрсету', 'Care and maintenance'),
}

export const services: Service[] = [
  {
    slug: 'computer-diagnostics', group: 'diag', photo: 'diagLaptop', featured: true,
    name: l('Компьютерная диагностика', 'Компьютерлік диагностика', 'Computer diagnostics'),
    short: l('Считывание ошибок всех блоков, живые параметры датчиков и расшифровка результата простым языком.', 'Барлық блоктардың қателерін оқу, датчиктердің нақты параметрлері және нәтижені қарапайым тілмен түсіндіру.', 'Fault codes from every module, live sensor data and a plain-language explanation of the result.'),
    price: [8000, 15000], hours: [0.5, 1],
    signs: ll(['Горит Check Engine или другая лампа', 'Двигатель работает неровно', 'Вырос расход топлива'], ['Check Engine немесе басқа шам жанады', 'Қозғалтқыш біркелкі жұмыс істемейді', 'Жанармай шығыны артты'], ['Check Engine or another warning light is on', 'The engine runs unevenly', 'Fuel consumption has gone up']),
    steps: ll(['Подключение сканера к разъёму OBD', 'Чтение ошибок и параметров всех блоков', 'Проверка датчиков под нагрузкой', 'Отчёт и план работ с ценами'], ['Сканерді OBD ұясына қосу', 'Барлық блоктардың қателері мен параметрлерін оқу', 'Датчиктерді жүктемемен тексеру', 'Есеп және бағасы бар жұмыс жоспары'], ['Scan tool connected to the OBD port', 'Faults and data read from every module', 'Sensors checked under load', 'Report and a priced work plan']),
    parts: ['ecu', 'engine', 'battery'],
  },
  {
    slug: 'engine-repair', group: 'engine', photo: 'engineHands', featured: true,
    name: l('Ремонт двигателя', 'Қозғалтқышты жөндеу', 'Engine repair'),
    short: l('От замены прокладок и датчиков до капитального ремонта с дефектовкой каждой детали.', 'Тығыздағыштар мен датчиктерді ауыстырудан бастап әр бөлшекті ақаулау арқылы күрделі жөндеуге дейін.', 'From gaskets and sensors to a full rebuild with every part measured and inspected.'),
    price: [25000, 450000], hours: [2, 40],
    signs: ll(['Стук или шум в двигателе', 'Синий или чёрный дым из выхлопа', 'Расход масла больше литра на 1000 км'], ['Қозғалтқыштағы тарсыл немесе шу', 'Шығарудан көк немесе қара түтін', '1000 км-ге бір литрден көп май шығыны'], ['Knocking or noise from the engine', 'Blue or black exhaust smoke', 'Burning more than a litre of oil per 1,000 km']),
    steps: ll(['Диагностика и замер компрессии', 'Согласование объёма работ и запчастей', 'Разборка, дефектовка, ремонт', 'Сборка, запуск и контрольная поездка'], ['Диагностика және компрессияны өлшеу', 'Жұмыс көлемі мен бөлшектерді келісу', 'Бөлшектеу, ақаулау, жөндеу', 'Құрастыру, іске қосу және бақылау сапары'], ['Diagnostics and compression test', 'Scope of work and parts agreed with you', 'Strip-down, inspection, repair', 'Reassembly, start-up and a test drive']),
    parts: ['engine', 'pistons', 'crankshaft', 'turbo', 'timing'],
  },
  {
    slug: 'transmission-repair', group: 'engine', photo: 'engineLaptop',
    name: l('Ремонт коробки передач', 'Беріліс қорабын жөндеу', 'Gearbox repair'),
    short: l('Механика, автомат, вариатор и робот: диагностика, замена масла, ремонт и адаптация.', 'Механика, автомат, вариатор және робот: диагностика, май ауыстыру, жөндеу және бейімдеу.', 'Manual, automatic, CVT and dual-clutch: diagnostics, fluid change, repair and adaptation.'),
    price: [20000, 600000], hours: [2, 24],
    signs: ll(['Рывки или удары при переключении', 'Пробуксовка, обороты растут без разгона', 'Шум или вой при движении'], ['Ауыстырып қосқанда серпіліс немесе соққы', 'Тайғанау, айналым үдеусіз өседі', 'Жүргенде шу немесе ысқырық'], ['Jerks or thumps when shifting', 'Slipping: revs rise without acceleration', 'Whining or noise while driving']),
    steps: ll(['Компьютерная диагностика блока КПП', 'Проверка уровня и состояния масла', 'Ремонт или замена узлов', 'Адаптация и тест-драйв'], ['Беріліс қорабы блогының компьютерлік диагностикасы', 'Май деңгейі мен күйін тексеру', 'Түйіндерді жөндеу немесе ауыстыру', 'Бейімдеу және сынақ сапары'], ['Computer diagnostics of the gearbox module', 'Fluid level and condition check', 'Repair or replacement of units', 'Adaptation and a test drive']),
    parts: ['gearbox', 'clutch'],
  },
  {
    slug: 'oil-change', group: 'care', photo: 'dipstick', featured: true,
    name: l('Замена моторного масла', 'Мотор майын ауыстыру', 'Engine oil change'),
    short: l('Масло по допуску производителя, новый фильтр и проверка уровней всех жидкостей.', 'Өндіруші рұқсаты бойынша май, жаңа сүзгі және барлық сұйықтық деңгейлерін тексеру.', 'Oil to the maker’s specification, a new filter and a check of every fluid level.'),
    price: [5000, 9000], hours: [0.5, 1],
    signs: ll(['Прошло 7–10 тыс. км или год', 'Масло тёмное и густое на щупе', 'Горит лампа давления масла'], ['7–10 мың км немесе бір жыл өтті', 'Щуптағы май қара және қою', 'Май қысымы шамы жанады'], ['7,000–10,000 km or a year has passed', 'Oil on the dipstick is dark and thick', 'The oil pressure light is on']),
    steps: ll(['Подбор масла и фильтра по VIN', 'Слив старого масла', 'Замена фильтра и заливка нового масла', 'Проверка уровня и сброс сервисного интервала'], ['VIN бойынша май мен сүзгіні таңдау', 'Ескі майды төгу', 'Сүзгіні ауыстыру және жаңа май құю', 'Деңгейді тексеру және сервис аралығын тастау'], ['Oil and filter matched to your VIN', 'Old oil drained', 'Filter replaced, new oil filled', 'Level check and service reminder reset']),
    parts: ['oilFilter', 'engine'],
  },
  {
    slug: 'scheduled-maintenance', group: 'care', photo: 'engineCover', featured: true,
    name: l('Плановое техническое обслуживание', 'Жоспарлы техникалық қызмет көрсету', 'Scheduled maintenance'),
    short: l('ТО по регламенту производителя: фильтры, жидкости, свечи и осмотр по чек-листу.', 'Өндіруші регламенті бойынша ТҚ: сүзгілер, сұйықтықтар, білтелер және чек-парақ бойынша тексеру.', 'Service to the maker’s schedule: filters, fluids, plugs and a checklist inspection.'),
    price: [15000, 45000], hours: [1.5, 4],
    signs: ll(['Подошёл пробег по сервисной книжке', 'Скоро дальняя поездка', 'Автомобиль куплен с рук'], ['Сервис кітапшасы бойынша жүріс жетті', 'Жақында алыс сапар', 'Көлік қолдан сатып алынды'], ['The service book mileage is due', 'A long trip is coming up', 'The car was bought second-hand']),
    steps: ll(['Сверка с регламентом по VIN', 'Замена масла, фильтров и жидкостей', 'Осмотр по чек-листу из 40 пунктов', 'Отчёт с рекомендациями'], ['VIN бойынша регламентпен салыстыру', 'Майды, сүзгілерді және сұйықтықтарды ауыстыру', '40 тармақтық чек-парақ бойынша тексеру', 'Ұсыныстары бар есеп'], ['Schedule checked against your VIN', 'Oil, filters and fluids replaced', 'A 40-point checklist inspection', 'Report with recommendations']),
    parts: ['oilFilter', 'airFilter', 'brakePads', 'battery'],
  },
  {
    slug: 'chassis-repair', group: 'chassis', photo: 'suspension',
    name: l('Ремонт ходовой части', 'Жүріс бөлігін жөндеу', 'Running gear repair'),
    short: l('Шаровые, сайлентблоки, ступичные подшипники и стойки стабилизатора с диагностикой на подъёмнике.', 'Шар тіректері, сайлентблоктар, күпшек мойынтіректері және тұрақтандырғыш тіректері көтергіште диагностикамен.', 'Ball joints, bushings, wheel bearings and anti-roll bar links, checked on a lift.'),
    price: [10000, 120000], hours: [1, 6],
    signs: ll(['Стук на неровностях', 'Гул от колеса, растущий со скоростью', 'Неровный износ шин'], ['Кедір-бұдырда тарсыл', 'Жылдамдықпен күшейетін дөңгелектен гуіл', 'Шиналардың біркелкі емес тозуы'], ['Knocking over bumps', 'Humming from a wheel that grows with speed', 'Uneven tyre wear']),
    steps: ll(['Осмотр на подъёмнике и люфт-тест', 'Согласование деталей', 'Замена изношенных элементов', 'Развал-схождение при необходимости'], ['Көтергіште тексеру және саңылау тесті', 'Бөлшектерді келісу', 'Тозған элементтерді ауыстыру', 'Қажет болса дөңгелек бұрыштарын реттеу'], ['Lift inspection and play test', 'Parts agreed with you', 'Worn parts replaced', 'Wheel alignment if needed']),
    parts: ['controlArm', 'shock', 'spring'],
  },
  {
    slug: 'suspension-repair', group: 'chassis', photo: 'shock', featured: true,
    name: l('Ремонт подвески', 'Аспаны жөндеу', 'Suspension repair'),
    short: l('Амортизаторы, пружины, рычаги и пневмоподвеска: возвращаем устойчивость и комфорт.', 'Амортизаторлар, серіппелер, иінтіректер және пневмоаспа: тұрақтылық пен жайлылықты қайтарамыз.', 'Shocks, springs, control arms and air suspension: stability and comfort restored.'),
    price: [15000, 250000], hours: [1.5, 8],
    signs: ll(['Автомобиль раскачивается после кочки', 'Кузов кренится в поворотах', 'Подтёки масла на амортизаторе'], ['Көлік кедірден кейін тербеледі', 'Бұрылыста шанақ қисаяды', 'Амортизатордағы май іздері'], ['The car keeps bouncing after a bump', 'The body leans in corners', 'Oil weeping on a shock absorber']),
    steps: ll(['Тест амортизаторов и осмотр', 'Подбор оригинала или аналога', 'Замена парами по оси', 'Развал-схождение и тест-драйв'], ['Амортизаторларды тексеру', 'Түпнұсқа немесе аналогты таңдау', 'Осьтер бойынша жұппен ауыстыру', 'Бұрыштарды реттеу және сынақ сапары'], ['Shock test and inspection', 'Original or aftermarket chosen with you', 'Replaced in pairs per axle', 'Alignment and a test drive']),
    parts: ['shock', 'spring', 'controlArm'],
  },
  {
    slug: 'brake-repair', group: 'chassis', photo: 'brakes', featured: true,
    name: l('Ремонт тормозной системы', 'Тежегіш жүйесін жөндеу', 'Brake repair'),
    short: l('Колодки, диски, суппорты и тормозная жидкость с замером толщины дисков.', 'Дискілердің қалыңдығын өлшеумен қалыптар, дискілер, суппорттар және тежегіш сұйықтығы.', 'Pads, discs, calipers and brake fluid, with disc thickness measured.'),
    price: [8000, 90000], hours: [1, 4],
    signs: ll(['Скрип или скрежет при торможении', 'Педаль стала мягкой или проваливается', 'Руль бьёт при торможении'], ['Тежегенде шиқыл немесе қыржыл', 'Педаль жұмсарды немесе түсіп кетеді', 'Тежегенде руль соғады'], ['Squeal or grinding when braking', 'The pedal feels soft or sinks', 'The steering wheel shakes when braking']),
    steps: ll(['Осмотр и замер дисков и колодок', 'Проверка жидкости на влагу', 'Замена и обслуживание суппортов', 'Прокачка и проверка на ходу'], ['Дискілер мен қалыптарды тексеру және өлшеу', 'Сұйықтықты ылғалдылыққа тексеру', 'Суппорттарды ауыстыру және қызмет көрсету', 'Айдау және жүрісте тексеру'], ['Discs and pads inspected and measured', 'Fluid tested for moisture', 'Calipers serviced or replaced', 'Bleeding and a road test']),
    parts: ['brakeDisc', 'brakePads', 'caliper'],
  },
  {
    slug: 'auto-electrics', group: 'electric', photo: 'battery', featured: true,
    name: l('Автоэлектрика', 'Автоэлектрика', 'Auto electrics'),
    short: l('Поиск утечек тока, ремонт проводки, стартера, генератора и электронных блоков.', 'Ток ағуын іздеу, сымдарды, стартерді, генераторды және электрондық блоктарды жөндеу.', 'Finding current drains, repairing wiring, starters, alternators and control modules.'),
    price: [8000, 80000], hours: [1, 6],
    signs: ll(['Аккумулятор садится за ночь', 'Мигают приборы или фары', 'Стартер щёлкает, но не крутит'], ['Аккумулятор бір түнде отырып қалады', 'Аспаптар немесе шамдар жыпылықтайды', 'Стартер шыртылдайды, бірақ айналдырмайды'], ['The battery goes flat overnight', 'Dashboard or headlights flicker', 'The starter clicks but does not crank']),
    steps: ll(['Замер напряжения и тока утечки', 'Проверка генератора и стартера', 'Поиск неисправности по схеме', 'Ремонт и контрольный замер'], ['Кернеу мен ағу тогын өлшеу', 'Генератор мен стартерді тексеру', 'Схема бойынша ақауды іздеу', 'Жөндеу және бақылау өлшемі'], ['Voltage and drain current measured', 'Alternator and starter tested', 'Fault traced on the wiring diagram', 'Repair and a check measurement']),
    parts: ['battery', 'alternator', 'starter', 'ecu'],
  },
  {
    slug: 'tyre-service', group: 'tyres', photo: 'balancer', featured: true,
    name: l('Шиномонтаж', 'Шина жөндеу', 'Tyre fitting'),
    short: l('Сезонная замена, балансировка, ремонт проколов и хранение комплектов.', 'Маусымдық ауыстыру, теңгеру, тесіктерді жөндеу және жиынтықтарды сақтау.', 'Seasonal changeover, balancing, puncture repair and tyre storage.'),
    price: [8000, 25000], hours: [0.5, 1.5],
    signs: ll(['Смена сезона', 'Вибрация руля на скорости', 'Колесо теряет давление'], ['Маусым ауысуы', 'Жылдамдықта рульдің дірілі', 'Дөңгелек қысымын жоғалтады'], ['Change of season', 'Steering vibration at speed', 'A tyre keeps losing pressure']),
    steps: ll(['Снятие колёс и осмотр шин', 'Демонтаж и монтаж на стенде', 'Балансировка', 'Затяжка динамометрическим ключом'], ['Дөңгелектерді шешу және шиналарды тексеру', 'Стендте бөлшектеу және орнату', 'Теңгеру', 'Динамометрлік кілтпен тарту'], ['Wheels removed, tyres inspected', 'Tyres changed on the machine', 'Balancing', 'Torqued with a torque wrench']),
    parts: ['tire', 'wheel'],
  },
  {
    slug: 'wheel-alignment', group: 'tyres', photo: 'workshop',
    name: l('Развал-схождение', 'Дөңгелек бұрыштарын реттеу', 'Wheel alignment'),
    short: l('Регулировка углов установки колёс с распечаткой замеров до и после.', 'Дөңгелек бұрыштарын реттеу, өлшемдер «дейін» және «кейін» басып шығарылады.', 'Wheel angles adjusted, with a printout of readings before and after.'),
    price: [9000, 16000], hours: [0.75, 1.5],
    signs: ll(['Автомобиль уводит в сторону', 'Руль стоит криво на прямой', 'Шины стираются по краю'], ['Көлік бір жаққа тартады', 'Түзу жолда руль қисық тұрады', 'Шиналар шетінен тозады'], ['The car pulls to one side', 'The steering wheel is off-centre on a straight road', 'Tyres wear on one edge']),
    steps: ll(['Проверка давления и подвески', 'Замер углов на стенде', 'Регулировка', 'Распечатка до/после'], ['Қысым мен аспаны тексеру', 'Стендте бұрыштарды өлшеу', 'Реттеу', '«Дейін/кейін» басып шығару'], ['Pressures and suspension checked', 'Angles measured on the rig', 'Adjustment', 'Before/after printout']),
    parts: ['wheel', 'steeringRack', 'controlArm'],
  },
  {
    slug: 'ac-repair', group: 'climate', photo: 'climate',
    name: l('Ремонт кондиционеров', 'Кондиционерлерді жөндеу', 'Air conditioning repair'),
    short: l('Заправка с проверкой герметичности, ремонт компрессора и антибактериальная обработка.', 'Саңылаусыздықты тексерумен толтыру, компрессорды жөндеу және бактерияға қарсы өңдеу.', 'Recharge with a leak test, compressor repair and an antibacterial clean.'),
    price: [12000, 150000], hours: [1, 5],
    signs: ll(['Кондиционер дует тёплым воздухом', 'Неприятный запах из дефлекторов', 'Компрессор шумит при включении'], ['Кондиционер жылы ауа үрлейді', 'Дефлекторлардан жағымсыз иіс', 'Қосқанда компрессор шулайды'], ['The air con blows warm air', 'A bad smell from the vents', 'The compressor is noisy when switched on']),
    steps: ll(['Замер давления в системе', 'Поиск утечки с ультрафиолетом', 'Ремонт и вакуумирование', 'Заправка по массе фреона'], ['Жүйедегі қысымды өлшеу', 'Ультракүлгінмен ағуды іздеу', 'Жөндеу және вакуумдау', 'Фреон массасы бойынша толтыру'], ['System pressures measured', 'Leak search with UV dye', 'Repair and vacuum test', 'Recharge by refrigerant weight']),
    parts: ['ac'],
  },
  {
    slug: 'cooling-system', group: 'climate', photo: 'fan',
    name: l('Ремонт системы охлаждения', 'Салқындату жүйесін жөндеу', 'Cooling system repair'),
    short: l('Радиаторы, помпы, термостаты, патрубки и замена антифриза с опрессовкой.', 'Радиаторлар, помпалар, термостаттар, келте құбырлар және қысыммен тексеріп антифризді ауыстыру.', 'Radiators, water pumps, thermostats, hoses and coolant change with a pressure test.'),
    price: [10000, 120000], hours: [1, 6],
    signs: ll(['Стрелка температуры выше нормы', 'Уходит антифриз', 'Сладкий запах в салоне'], ['Температура көрсеткіші нормадан жоғары', 'Антифриз азаяды', 'Салонда тәтті иіс'], ['The temperature gauge reads high', 'Coolant level keeps dropping', 'A sweet smell in the cabin']),
    steps: ll(['Опрессовка системы', 'Проверка вентилятора и термостата', 'Замена неисправных узлов', 'Заливка и удаление воздуха'], ['Жүйені қысыммен тексеру', 'Желдеткіш пен термостатты тексеру', 'Ақаулы түйіндерді ауыстыру', 'Құю және ауаны шығару'], ['System pressure test', 'Fan and thermostat checked', 'Faulty units replaced', 'Refill and air bleed']),
    parts: ['radiator'],
  },
  {
    slug: 'body-repair', group: 'body', photo: 'bodywork',
    name: l('Кузовной ремонт', 'Шанақты жөндеу', 'Body repair'),
    short: l('Восстановление геометрии, рихтовка, замена элементов и ремонт после ДТП.', 'Геометрияны қалпына келтіру, түзету, элементтерді ауыстыру және апаттан кейінгі жөндеу.', 'Frame geometry, panel beating, panel replacement and accident repair.'),
    price: [25000, 800000], hours: [4, 80],
    signs: ll(['Вмятины и повреждения после ДТП', 'Неравные зазоры между деталями', 'Очаги коррозии'], ['Апаттан кейінгі ойықтар мен зақымдар', 'Бөлшектер арасындағы тең емес саңылаулар', 'Коррозия ошақтары'], ['Dents and accident damage', 'Uneven gaps between panels', 'Spots of corrosion']),
    steps: ll(['Осмотр и фотофиксация', 'Смета и согласование', 'Рихтовка или замена деталей', 'Контроль зазоров и геометрии'], ['Тексеру және фотоға түсіру', 'Смета және келісу', 'Бөлшектерді түзету немесе ауыстыру', 'Саңылаулар мен геометрияны бақылау'], ['Inspection and photos', 'Estimate and approval', 'Panel repair or replacement', 'Gap and geometry check']),
    parts: [],
  },
  {
    slug: 'painting', group: 'body', photo: 'paint',
    name: l('Покраска автомобиля', 'Көлікті бояу', 'Car painting'),
    short: l('Компьютерный подбор цвета, покраска элементов и всего кузова в камере.', 'Түсті компьютермен таңдау, элементтерді және бүкіл шанақты камерада бояу.', 'Computer colour matching, panel and full-body painting in a booth.'),
    price: [35000, 900000], hours: [8, 80],
    signs: ll(['Сколы и царапины до металла', 'Выгоревший лак', 'Деталь после кузовного ремонта'], ['Металлға дейінгі сызаттар мен шақпалар', 'Түсі оңған лак', 'Шанақ жөндеуінен кейінгі бөлшек'], ['Chips and scratches down to metal', 'Faded clear coat', 'A panel after body repair']),
    steps: ll(['Подбор цвета по коду и спектрофотометру', 'Подготовка и грунтование', 'Покраска в камере', 'Сушка и полировка стыков'], ['Түсті код пен спектрофотометр бойынша таңдау', 'Дайындау және грунттау', 'Камерада бояу', 'Кептіру және түйіспелерді жылтырату'], ['Colour matched by code and spectrophotometer', 'Preparation and primer', 'Painting in the booth', 'Curing and blending']),
    parts: [],
  },
  {
    slug: 'polishing', group: 'care', photo: 'headlightHand',
    name: l('Полировка', 'Жылтырату', 'Polishing'),
    short: l('Абразивная и защитная полировка кузова и фар, керамические покрытия.', 'Шанақ пен шамдарды абразивті және қорғаныш жылтырату, керамикалық жабындар.', 'Machine and protective polishing of paint and headlights, ceramic coatings.'),
    price: [30000, 180000], hours: [4, 16],
    signs: ll(['Паутинка и мелкие царапины', 'Тусклый лак', 'Помутневшие фары'], ['Өрмек тәрізді ұсақ сызаттар', 'Күңгірт лак', 'Бұлдыраған шамдар'], ['Swirl marks and fine scratches', 'Dull paint', 'Cloudy headlights']),
    steps: ll(['Мойка и обезжиривание', 'Замер толщины ЛКП', 'Полировка в несколько этапов', 'Защитный состав'], ['Жуу және майсыздандыру', 'Бояу қалыңдығын өлшеу', 'Бірнеше кезеңмен жылтырату', 'Қорғаныш құрам'], ['Wash and degrease', 'Paint thickness measured', 'Multi-stage polishing', 'Protective coat']),
    parts: [],
  },
  {
    slug: 'detailing', group: 'care', photo: 'wash',
    name: l('Детейлинг', 'Детейлинг', 'Detailing'),
    short: l('Глубокая очистка салона, химчистка, обработка кожи и подкапотного пространства.', 'Салонды терең тазалау, химиялық тазалау, теріні және капот астын өңдеу.', 'Deep interior clean, upholstery shampoo, leather care and engine bay detailing.'),
    price: [25000, 150000], hours: [3, 12],
    signs: ll(['Пятна и запахи в салоне', 'Подготовка к продаже', 'После зимы'], ['Салондағы дақтар мен иістер', 'Сатуға дайындық', 'Қыстан кейін'], ['Stains and smells in the cabin', 'Getting ready to sell', 'After winter']),
    steps: ll(['Осмотр и выбор программы', 'Химчистка и пароочистка', 'Обработка кожи и пластика', 'Финальный контроль'], ['Тексеру және бағдарламаны таңдау', 'Химиялық және бумен тазалау', 'Тері мен пластикті өңдеу', 'Соңғы бақылау'], ['Inspection and choice of programme', 'Shampoo and steam clean', 'Leather and trim care', 'Final check']),
    parts: [],
  },
  {
    slug: 'pre-purchase-inspection', group: 'diag', photo: 'lift',
    name: l('Предпродажная диагностика', 'Сатып алу алдындағы диагностика', 'Pre-purchase inspection'),
    short: l('Проверка автомобиля перед покупкой: кузов, двигатель, электроника и ходовая за один визит.', 'Сатып алу алдында көлікті тексеру: шанақ, қозғалтқыш, электроника және жүріс бөлігі бір сапарда.', 'A car checked before you buy: body, engine, electronics and chassis in one visit.'),
    price: [20000, 40000], hours: [1.5, 3],
    signs: ll(['Покупаете автомобиль с пробегом', 'Продавец торопит со сделкой', 'Нет сервисной истории'], ['Жүрісі бар көлік сатып аласыз', 'Сатушы мәмілені асықтырады', 'Сервистік тарих жоқ'], ['You are buying a used car', 'The seller is rushing the deal', 'There is no service history']),
    steps: ll(['Замер толщины краски по кузову', 'Компьютерная диагностика всех блоков', 'Осмотр на подъёмнике', 'Отчёт с фото и оценкой вложений'], ['Шанақ бойынша бояу қалыңдығын өлшеу', 'Барлық блоктардың компьютерлік диагностикасы', 'Көтергіште тексеру', 'Фотосы және шығын бағасы бар есеп'], ['Paint depth measured across the body', 'Computer diagnostics of every module', 'Inspection on a lift', 'Report with photos and expected costs']),
    parts: ['engine', 'gearbox', 'shock', 'brakeDisc'],
  },
  {
    slug: 'timing-belt-chain', group: 'engine', photo: 'timing', featured: true,
    name: l('Замена ремня и цепи ГРМ', 'ГТМ белдігі мен шынжырын ауыстыру', 'Timing belt and chain replacement'),
    short: l('Замена комплекта ГРМ с роликами и помпой, установка меток по спецификации.', 'ГТМ жиынтығын роликтермен және помпамен ауыстыру, белгілерді спецификация бойынша орнату.', 'Timing kit with tensioners and water pump, set to the maker’s marks.'),
    price: [30000, 160000], hours: [3, 10],
    signs: ll(['Подошёл пробег замены ГРМ', 'Шелест или звон спереди двигателя', 'Ошибка рассогласования валов'], ['ГТМ ауыстыру жүрісі жетті', 'Қозғалтқыштың алдынан сыбдыр немесе сыңғыр', 'Біліктердің сәйкессіздік қатесі'], ['The timing service mileage is due', 'Rattle or whine at the front of the engine', 'Camshaft/crankshaft correlation fault']),
    steps: ll(['Подбор комплекта по VIN', 'Снятие навесного и защиты', 'Замена по меткам', 'Проверка фаз и запуск'], ['VIN бойынша жиынтықты таңдау', 'Аспалы жабдықты және қорғанысты шешу', 'Белгілер бойынша ауыстыру', 'Фазаларды тексеру және іске қосу'], ['Kit matched to your VIN', 'Ancillaries and covers removed', 'Replaced to the timing marks', 'Timing verified, engine started']),
    parts: ['timing', 'engine'],
  },
  {
    slug: 'fluids', group: 'care', photo: 'toolbox',
    name: l('Замена технических жидкостей', 'Техникалық сұйықтықтарды ауыстыру', 'Fluid replacement'),
    short: l('Тормозная, охлаждающая, трансмиссионная жидкость и ГУР по допускам производителя.', 'Өндіруші рұқсаты бойынша тежегіш, салқындатқыш, трансмиссиялық сұйықтық және ГКР.', 'Brake, coolant, transmission and power steering fluid to the maker’s specification.'),
    price: [6000, 40000], hours: [0.5, 2],
    signs: ll(['Жидкость потемнела', 'Пришёл срок по регламенту', 'Низкий уровень в бачке'], ['Сұйықтық қарайып кетті', 'Регламент бойынша мерзімі келді', 'Бактағы деңгей төмен'], ['The fluid has darkened', 'It is due by the schedule', 'Low level in the reservoir']),
    steps: ll(['Проверка состояния жидкостей', 'Подбор по допускам', 'Замена с промывкой при необходимости', 'Контроль уровней и герметичности'], ['Сұйықтықтардың күйін тексеру', 'Рұқсаттар бойынша таңдау', 'Қажет болса жуып ауыстыру', 'Деңгейлер мен саңылаусыздықты бақылау'], ['Fluid condition tested', 'Matched to specifications', 'Replaced, with a flush if needed', 'Levels and seals checked']),
    parts: ['radiator', 'gearbox', 'caliper'],
  },
]

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug)
