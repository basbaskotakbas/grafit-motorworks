import { l, ll, type L, type LList } from '../i18n/l'
import type { LineId } from '../config/company'
import type { PhotoKey } from './photos'

/**
 * КАТАЛОГ УСЛУГ Kaskad PRO — два направления:
 *  maintenance — ТО и замена масла (официальный Mobil 1 Center), линия +7 701 541 55 45
 *  detailing   — Kaskad PRO Detailing, линия +7 701 101 01 55
 * price: ориентировочный диапазон стоимости работ, ₸ (на сайте пересчитывается под автомобиль; точную цену называет мастер).
 * hours: примерное время выполнения.
 * parts: связанные компоненты 3D-модели (id из data/components.ts).
 */
export type Service = {
  slug: string
  group: 'maintenance' | 'detailing'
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
  maintenance: l('ТО и замена масла · Mobil 1 Center', 'ТҚ және май ауыстыру · Mobil 1 Center', 'Service & oil change · Mobil 1 Center'),
  detailing: l('Детейлинг · Kaskad PRO Detailing', 'Детейлинг · Kaskad PRO Detailing', 'Detailing · Kaskad PRO Detailing'),
}

export const services: Service[] = [
  /* ---------------- ТО и замена масла (официальный Mobil 1 Center) ---------------- */
  {
    slug: 'oil-change', group: 'maintenance', photo: 'dipstick', featured: true,
    name: l('Замена масла, в том числе аппаратная', 'Май ауыстыру, соның ішінде аппараттық', 'Oil change, including machine flush'),
    short: l('Замена моторного масла и фильтра, аппаратная замена с промывкой. Бесплатно при покупке масла в нашем центре.', 'Мотор майы мен сүзгіні ауыстыру, жуумен аппараттық ауыстыру. Майды біздің орталықтан сатып алсаңыз — тегін.', 'Engine oil and filter change, or a machine change with flush. Free when you buy the oil from us.'),
    price: [3000, 8000], hours: [0.5, 1],
    signs: ll(['Прошло 7–10 тыс. км или год', 'Масло тёмное и густое на щупе', 'Горит лампа давления масла'], ['7–10 мың км немесе бір жыл өтті', 'Щуптағы май қара және қою', 'Май қысымы шамы жанады'], ['7,000–10,000 km or a year has passed', 'Oil on the dipstick is dark and thick', 'The oil pressure light is on']),
    steps: ll(['Подбор масла и фильтра по допуску производителя', 'Слив старого масла или аппаратная откачка с промывкой', 'Замена фильтра и заливка нового масла', 'Проверка уровня и сброс сервисного интервала'], ['Өндіруші рұқсаты бойынша май мен сүзгіні таңдау', 'Ескі майды төгу немесе жуумен аппараттық сору', 'Сүзгіні ауыстыру және жаңа май құю', 'Деңгейді тексеру және сервис аралығын тастау'], ['Oil and filter matched to the maker’s specification', 'Old oil drained, or extracted by machine with a flush', 'Filter replaced, new oil filled', 'Level check and service reminder reset']),
    parts: ['oilFilter', 'engine'],
  },
  {
    slug: 'atf-service', group: 'maintenance', photo: 'engineLaptop', featured: true,
    name: l('Обслуживание и промывка АКПП', 'АКПП-ға қызмет көрсету және жуу', 'Automatic transmission service and flush'),
    short: l('Частичная или аппаратная замена масла в АКПП, вариаторе и роботе с промывкой и заменой фильтра.', 'АКПП, вариатор және роботта майды ішінара немесе аппараттық ауыстыру, жуу және сүзгіні ауыстыру.', 'Partial or machine fluid change for automatics, CVTs and dual-clutch boxes, with a flush and new filter.'),
    price: [15000, 60000], hours: [1, 3],
    signs: ll(['Рывки или удары при переключении', 'Прошло 40–60 тыс. км без замены масла', 'Пробуксовка или задержка включения передачи'], ['Ауыстырып қосқанда серпіліс немесе соққы', 'Май ауыстырусыз 40–60 мың км өтті', 'Тайғанау немесе беріліс қосылуының кешігуі'], ['Jerks or thumps when shifting', '40,000–60,000 km without a fluid change', 'Slipping or delayed gear engagement']),
    steps: ll(['Проверка уровня и состояния масла', 'Подбор жидкости по допуску коробки', 'Аппаратная промывка и замена фильтра', 'Контроль уровня на прогретой коробке и тест-драйв'], ['Майдың деңгейі мен күйін тексеру', 'Қорап рұқсаты бойынша сұйықтықты таңдау', 'Аппараттық жуу және сүзгіні ауыстыру', 'Қызған қорапта деңгейді бақылау және сынақ сапары'], ['Fluid level and condition checked', 'Fluid matched to the gearbox specification', 'Machine flush and filter replacement', 'Level set on a warm gearbox, then a test drive']),
    parts: ['gearbox'],
  },
  {
    slug: 'oil-selection', group: 'maintenance', photo: 'engineCover', featured: true,
    name: l('Подбор масел, в том числе для китайских авто', 'Майларды таңдау, соның ішінде қытай көліктеріне', 'Oil selection, including Chinese cars'),
    short: l('Подбираем масло по допуску и VIN: Mobil 1 и другие бренды для японских, корейских, европейских и китайских авто.', 'VIN және рұқсат бойынша май таңдаймыз: жапон, корей, еуропа және қытай көліктеріне Mobil 1 және басқа брендтер.', 'Oil matched to the specification and VIN: Mobil 1 and other brands for Japanese, Korean, European and Chinese cars.'),
    price: [0, 0], hours: [0.25, 0.5],
    signs: ll(['Новый автомобиль, в том числе китайский', 'Не знаете допуск и вязкость', 'Хотите перейти на синтетику'], ['Жаңа көлік, соның ішінде қытай көлігі', 'Рұқсат пен тұтқырлықты білмейсіз', 'Синтетикаға ауысқыңыз келеді'], ['A new car, Chinese makes included', 'You do not know the spec or viscosity', 'You want to switch to synthetic']),
    steps: ll(['Проверка VIN и сервисной документации', 'Определение допусков и вязкости', 'Подбор масла и фильтров из наличия', 'Рекомендация по интервалу замены'], ['VIN және сервистік құжаттарды тексеру', 'Рұқсаттар мен тұтқырлықты анықтау', 'Қоймадағы май мен сүзгілерді таңдау', 'Ауыстыру аралығы бойынша ұсыныс'], ['VIN and service documents checked', 'Specification and viscosity confirmed', 'Oil and filters picked from stock', 'Advice on the change interval']),
    parts: ['engine', 'oilFilter'],
  },
  {
    slug: 'fluids', group: 'maintenance', photo: 'toolbox', featured: true,
    name: l('Спецжидкости и фильтры', 'Арнайы сұйықтықтар мен сүзгілер', 'Special fluids and filters'),
    short: l('Антифриз, тормозная жидкость, ГУР, трансмиссионные масла; воздушный, салонный и топливный фильтры.', 'Антифриз, тежегіш сұйықтығы, ГКР, трансмиссиялық майлар; ауа, салон және отын сүзгілері.', 'Coolant, brake fluid, power steering and gear oils; air, cabin and fuel filters.'),
    price: [3000, 25000], hours: [0.5, 2],
    signs: ll(['Жидкость потемнела', 'Пришёл срок по регламенту', 'Пыль и запах из дефлекторов'], ['Сұйықтық қарайып кетті', 'Регламент бойынша мерзімі келді', 'Дефлекторлардан шаң мен иіс'], ['The fluid has darkened', 'It is due by the schedule', 'Dust or smell from the vents']),
    steps: ll(['Проверка состояния жидкостей и фильтров', 'Подбор по допускам производителя', 'Замена с промывкой при необходимости', 'Контроль уровней и герметичности'], ['Сұйықтықтар мен сүзгілердің күйін тексеру', 'Өндіруші рұқсаттары бойынша таңдау', 'Қажет болса жуып ауыстыру', 'Деңгейлер мен саңылаусыздықты бақылау'], ['Fluids and filters checked', 'Matched to the maker’s specifications', 'Replaced, with a flush if needed', 'Levels and seals checked']),
    parts: ['airFilter', 'radiator', 'caliper'],
  },
  {
    slug: 'decarbonization', group: 'maintenance', photo: 'engineHands',
    name: l('Раскоксовка двигателя', 'Қозғалтқышты күйеден тазарту', 'Engine decarbonising'),
    short: l('Очистка поршневых колец и камеры сгорания от нагара без разборки двигателя.', 'Қозғалтқышты бөлшектемей поршень сақиналары мен жану камерасын күйеден тазарту.', 'Carbon removed from piston rings and combustion chambers without stripping the engine.'),
    price: [10000, 30000], hours: [1, 3],
    signs: ll(['Вырос расход масла', 'Двигатель потерял тягу', 'Сизый дым при запуске'], ['Май шығыны артты', 'Қозғалтқыш тартуын жоғалтты', 'Іске қосқанда көкшіл түтін'], ['Oil consumption has gone up', 'The engine has lost pull', 'Bluish smoke on start-up']),
    steps: ll(['Замер компрессии', 'Заливка состава в цилиндры', 'Выдержка и прокрутка двигателя', 'Замена масла и контрольный замер'], ['Компрессияны өлшеу', 'Цилиндрлерге құрам құю', 'Ұстау және қозғалтқышты айналдыру', 'Май ауыстыру және бақылау өлшемі'], ['Compression test', 'Cleaner applied into the cylinders', 'Soak time and engine cranking', 'Oil change and a follow-up measurement']),
    parts: ['engine', 'pistons'],
  },
  {
    slug: 'computer-diagnostics', group: 'maintenance', photo: 'diagLaptop', featured: true,
    name: l('Компьютерная диагностика', 'Компьютерлік диагностика', 'Computer diagnostics'),
    short: l('Считывание ошибок всех блоков, живые параметры датчиков и расшифровка результата простым языком.', 'Барлық блоктардың қателерін оқу, датчиктердің нақты параметрлері және нәтижені қарапайым тілмен түсіндіру.', 'Fault codes from every module, live sensor data and a plain-language explanation of the result.'),
    price: [5000, 12000], hours: [0.5, 1],
    signs: ll(['Горит Check Engine или другая лампа', 'Двигатель работает неровно', 'Вырос расход топлива'], ['Check Engine немесе басқа шам жанады', 'Қозғалтқыш біркелкі жұмыс істемейді', 'Жанармай шығыны артты'], ['Check Engine or another warning light is on', 'The engine runs unevenly', 'Fuel consumption has gone up']),
    steps: ll(['Подключение сканера к разъёму OBD', 'Чтение ошибок и параметров всех блоков', 'Проверка датчиков под нагрузкой', 'Отчёт и рекомендации'], ['Сканерді OBD ұясына қосу', 'Барлық блоктардың қателері мен параметрлерін оқу', 'Датчиктерді жүктемемен тексеру', 'Есеп және ұсыныстар'], ['Scan tool connected to the OBD port', 'Faults and data read from every module', 'Sensors checked under load', 'Report and recommendations']),
    parts: ['ecu', 'engine', 'battery'],
  },
  {
    slug: 'ev-service', group: 'maintenance', photo: 'battery',
    name: l('Обслуживание электромобилей', 'Электромобильдерге қызмет көрсету', 'Electric vehicle service'),
    short: l('ТО электромобилей и гибридов: диагностика, жидкости системы охлаждения батареи, тормоза, фильтры.', 'Электромобильдер мен гибридтерге ТҚ: диагностика, батареяны салқындату жүйесінің сұйықтықтары, тежегіштер, сүзгілер.', 'Servicing for EVs and hybrids: diagnostics, battery coolant, brakes and filters.'),
    price: [10000, 40000], hours: [1, 3],
    signs: ll(['Подошёл плановый пробег', 'Снизился запас хода', 'Ошибки на приборной панели'], ['Жоспарлы жүріс жетті', 'Жүріс қоры азайды', 'Аспаптар тақтасында қателер'], ['Scheduled mileage is due', 'Range has dropped', 'Warnings on the dashboard']),
    steps: ll(['Компьютерная диагностика систем', 'Проверка жидкостей и охлаждения батареи', 'Осмотр тормозов и подвески', 'Замена салонного фильтра и отчёт'], ['Жүйелердің компьютерлік диагностикасы', 'Сұйықтықтар мен батарея салқындатуын тексеру', 'Тежегіштер мен аспаны тексеру', 'Салон сүзгісін ауыстыру және есеп'], ['Computer diagnostics of all systems', 'Fluids and battery cooling checked', 'Brakes and suspension inspected', 'Cabin filter replaced, report issued']),
    parts: ['battery', 'ecu', 'radiator'],
  },
  {
    slug: 'brake-repair', group: 'maintenance', photo: 'brakes', featured: true,
    name: l('Тормозная система', 'Тежегіш жүйесі', 'Brake system'),
    short: l('Колодки, диски, обслуживание суппортов и замена тормозной жидкости.', 'Қалыптар, дискілер, суппорттарға қызмет көрсету және тежегіш сұйықтығын ауыстыру.', 'Pads, discs, caliper servicing and brake fluid replacement.'),
    price: [6000, 40000], hours: [0.5, 3],
    signs: ll(['Скрип или скрежет при торможении', 'Педаль стала мягкой или проваливается', 'Руль бьёт при торможении'], ['Тежегенде шиқыл немесе қыржыл', 'Педаль жұмсарды немесе түсіп кетеді', 'Тежегенде руль соғады'], ['Squeal or grinding when braking', 'The pedal feels soft or sinks', 'The steering wheel shakes when braking']),
    steps: ll(['Осмотр и замер дисков и колодок', 'Проверка жидкости на влагу', 'Замена и обслуживание суппортов', 'Прокачка и проверка на ходу'], ['Дискілер мен қалыптарды тексеру және өлшеу', 'Сұйықтықты ылғалдылыққа тексеру', 'Суппорттарды ауыстыру және қызмет көрсету', 'Айдау және жүрісте тексеру'], ['Discs and pads inspected and measured', 'Fluid tested for moisture', 'Calipers serviced or replaced', 'Bleeding and a road test']),
    parts: ['brakeDisc', 'brakePads', 'caliper'],
  },
  {
    slug: 'batteries', group: 'maintenance', photo: 'battery',
    name: l('Аккумуляторы', 'Аккумуляторлар', 'Batteries'),
    short: l('Проверка, подбор и замена аккумулятора, тест генератора и стартера.', 'Аккумуляторды тексеру, таңдау және ауыстыру, генератор мен стартерді тексеру.', 'Battery testing, selection and replacement, plus an alternator and starter check.'),
    price: [2000, 6000], hours: [0.25, 0.75],
    signs: ll(['Двигатель тяжело заводится', 'Аккумулятору больше 4–5 лет', 'Аккумулятор садится за ночь'], ['Қозғалтқыш қиын от алады', 'Аккумуляторға 4–5 жылдан асты', 'Аккумулятор бір түнде отырып қалады'], ['The engine is slow to start', 'The battery is over 4–5 years old', 'The battery goes flat overnight']),
    steps: ll(['Тест аккумулятора нагрузочной вилкой', 'Проверка генератора и тока утечки', 'Подбор по ёмкости и пусковому току', 'Установка и сохранение настроек'], ['Аккумуляторды жүктеме ашасымен тексеру', 'Генератор мен ағу тогын тексеру', 'Сыйымдылық пен іске қосу тогы бойынша таңдау', 'Орнату және баптауларды сақтау'], ['Battery load test', 'Alternator and drain current checked', 'Matched by capacity and cranking current', 'Fitted with your settings preserved']),
    parts: ['battery', 'alternator', 'starter'],
  },
  {
    slug: 'parts-chemicals', group: 'maintenance', photo: 'workshop',
    name: l('Запчасти и автохимия', 'Бөлшектер мен автохимия', 'Parts and car care products'),
    short: l('Масла, фильтры, расходники и автохимия в наличии и под заказ. Опт и розница.', 'Майлар, сүзгілер, шығын материалдары және автохимия қоймада және тапсырыспен. Көтерме және бөлшек.', 'Oils, filters, consumables and car care products in stock or to order. Wholesale and retail.'),
    price: [0, 0], hours: [0.25, 0.5],
    signs: ll(['Нужны расходники к ТО', 'Ищете оригинал или проверенный аналог', 'Закупаете для автопарка оптом'], ['ТҚ үшін шығын материалдары керек', 'Түпнұсқа немесе тексерілген аналог іздейсіз', 'Автопаркке көтерме сатып аласыз'], ['You need service consumables', 'You want an original or a proven alternative', 'You buy wholesale for a fleet']),
    steps: ll(['Подбор по VIN или каталогу', 'Проверка наличия и сроков поставки', 'Варианты: оригинал или аналог', 'Выдача или установка в сервисе'], ['VIN немесе каталог бойынша таңдау', 'Қолда бар-жоғын және жеткізу мерзімін тексеру', 'Нұсқалар: түпнұсқа немесе аналог', 'Беру немесе сервисте орнату'], ['Matched by VIN or catalogue', 'Stock and delivery times checked', 'Options: original or alternative', 'Collected or fitted in the workshop']),
    parts: ['oilFilter', 'airFilter'],
  },

  /* ---------------- Детейлинг (Kaskad PRO Detailing) ---------------- */
  {
    slug: 'ppf', group: 'detailing', photo: 'paint', featured: true,
    name: l('Бронеплёнка', 'Қорғаныш пленкасы', 'Paint protection film'),
    short: l('Защитная полиуретановая плёнка — глянцевая или матовая, на отдельные зоны или в круг.', 'Қорғаныш полиуретан пленкасы — жылтыр немесе күңгірт, жеке аймақтарға немесе толық.', 'Polyurethane protection film, gloss or matte, on selected panels or the whole car.'),
    price: [60000, 1200000], hours: [6, 48],
    signs: ll(['Новый автомобиль', 'Сколы от камней на трассе', 'Хотите сменить глянец на мат'], ['Жаңа көлік', 'Трассада тастан шақпалар', 'Жылтырды күңгіртке ауыстырғыңыз келеді'], ['A new car', 'Stone chips from the highway', 'You want to switch from gloss to matte']),
    steps: ll(['Мойка и подготовка поверхности', 'Раскрой плёнки под кузов', 'Оклейка с заворотом кромок', 'Сушка и финальный контроль'], ['Жуу және бетті дайындау', 'Пленканы шанаққа қарай пішу', 'Жиектерін қайыра желімдеу', 'Кептіру және соңғы бақылау'], ['Wash and surface prep', 'Film cut to the body', 'Applied with wrapped edges', 'Curing and final check']),
    parts: [],
  },
  {
    slug: 'polishing', group: 'detailing', photo: 'headlightHand', featured: true,
    name: l('Полировка и керамика', 'Жылтырату және керамика', 'Polishing and ceramic coating'),
    short: l('Абразивная и защитная полировка кузова и фар, керамическое покрытие.', 'Шанақ пен шамдарды абразивті және қорғаныш жылтырату, керамикалық жабын.', 'Machine and protective polishing of paint and headlights, ceramic coating.'),
    price: [40000, 250000], hours: [4, 24],
    signs: ll(['Паутинка и мелкие царапины', 'Тусклый лак', 'Помутневшие фары'], ['Өрмек тәрізді ұсақ сызаттар', 'Күңгірт лак', 'Бұлдыраған шамдар'], ['Swirl marks and fine scratches', 'Dull paint', 'Cloudy headlights']),
    steps: ll(['Мойка и обезжиривание', 'Замер толщины ЛКП', 'Полировка в несколько этапов', 'Нанесение керамики'], ['Жуу және майсыздандыру', 'Бояу қалыңдығын өлшеу', 'Бірнеше кезеңмен жылтырату', 'Керамика жағу'], ['Wash and degrease', 'Paint thickness measured', 'Multi-stage polishing', 'Ceramic coating applied']),
    parts: [],
  },
  {
    slug: 'interior-cleaning', group: 'detailing', photo: 'wash', featured: true,
    name: l('Химчистка салона', 'Салонды химиялық тазалау', 'Interior deep cleaning'),
    short: l('Глубокая чистка сидений, потолка, ковров и пластика, удаление пятен и запахов.', 'Орындықтарды, төбені, кілемдерді және пластикті терең тазалау, дақтар мен иістерді кетіру.', 'Deep clean of seats, headliner, carpets and trim, with stain and odour removal.'),
    price: [25000, 80000], hours: [4, 10],
    signs: ll(['Пятна и запахи в салоне', 'Подготовка к продаже', 'После зимы или поездок с детьми'], ['Салондағы дақтар мен иістер', 'Сатуға дайындық', 'Қыстан немесе балалармен сапардан кейін'], ['Stains and smells in the cabin', 'Getting ready to sell', 'After winter or trips with kids']),
    steps: ll(['Осмотр и выбор программы', 'Сухая чистка и пылесос', 'Химчистка и пароочистка', 'Сушка и финальный контроль'], ['Тексеру және бағдарламаны таңдау', 'Құрғақ тазалау және шаңсорғыш', 'Химиялық және бумен тазалау', 'Кептіру және соңғы бақылау'], ['Inspection and choice of programme', 'Dry clean and vacuum', 'Shampoo and steam clean', 'Drying and final check']),
    parts: [],
  },
  {
    slug: 'leather-restoration', group: 'detailing', photo: 'climate',
    name: l('Реставрация кожи и руля', 'Тері мен рульді қалпына келтіру', 'Leather and steering wheel restoration'),
    short: l('Восстановление цвета и структуры кожи сидений, перетяжка и реставрация руля.', 'Орындық терісінің түсі мен құрылымын қалпына келтіру, рульді қаптау және қалпына келтіру.', 'Colour and texture restored on leather seats; steering wheel retrimmed or restored.'),
    price: [15000, 120000], hours: [3, 16],
    signs: ll(['Потёртости и трещины на коже', 'Залоснился руль', 'Выцвел цвет сидений'], ['Терідегі сырылу мен жарықтар', 'Руль жылтырап кетті', 'Орындықтардың түсі оңды'], ['Scuffs and cracks in the leather', 'A shiny, worn steering wheel', 'Faded seat colour']),
    steps: ll(['Очистка и обезжиривание кожи', 'Шлифовка и заполнение трещин', 'Покраска в цвет', 'Защитное покрытие'], ['Теріні тазалау және майсыздандыру', 'Тегістеу және жарықтарды толтыру', 'Түсіне қарай бояу', 'Қорғаныш жабын'], ['Leather cleaned and degreased', 'Sanding and crack filling', 'Colour-matched dye', 'Protective top coat']),
    parts: [],
  },
  {
    slug: 'upholstery', group: 'detailing', photo: 'doorLatch',
    name: l('Перетяжка салона', 'Салонды қаптау', 'Interior retrimming'),
    short: l('Перетяжка сидений, дверных карт, потолка и панелей кожей, экокожей или алькантарой.', 'Орындықтарды, есік карталарын, төбені және панельдерді терімен, экотерімен немесе алькантарамен қаптау.', 'Seats, door cards, headliner and panels retrimmed in leather, faux leather or Alcantara.'),
    price: [50000, 900000], hours: [16, 120],
    signs: ll(['Износ или порывы обивки', 'Хотите обновить интерьер', 'Провис потолок'], ['Қаптаманың тозуы немесе жыртылуы', 'Интерьерді жаңартқыңыз келеді', 'Төбе салбырап қалды'], ['Worn or torn upholstery', 'You want a fresh interior', 'A sagging headliner']),
    steps: ll(['Выбор материала, цвета и строчки', 'Демонтаж элементов салона', 'Раскрой и пошив', 'Сборка и контроль'], ['Материалды, түсті және тігісті таңдау', 'Салон элементтерін бөлшектеу', 'Пішу және тігу', 'Құрастыру және бақылау'], ['Material, colour and stitching chosen', 'Interior parts removed', 'Cutting and sewing', 'Refitting and inspection']),
    parts: [],
  },
  {
    slug: 'covers-mats', group: 'detailing', photo: 'workshop',
    name: l('Пошив чехлов и ковриков (EVA, 3D)', 'Тыстар мен кілемшелер тігу (EVA, 3D)', 'Custom seat covers and mats (EVA, 3D)'),
    short: l('Чехлы по лекалам вашего автомобиля, коврики EVA и 3D для салона и багажника.', 'Көлігіңіздің үлгісі бойынша тыстар, салон мен жүксалғышқа EVA және 3D кілемшелер.', 'Seat covers patterned for your car, EVA and 3D mats for the cabin and boot.'),
    price: [15000, 180000], hours: [1, 24],
    signs: ll(['Новый автомобиль', 'Износились штатные коврики', 'Хотите защитить сиденья'], ['Жаңа көлік', 'Зауыттық кілемшелер тозды', 'Орындықтарды қорғағыңыз келеді'], ['A new car', 'Worn factory mats', 'You want to protect the seats']),
    steps: ll(['Выбор материала и цвета', 'Снятие лекал или подбор по модели', 'Пошив', 'Примерка и установка'], ['Материал мен түсті таңдау', 'Үлгі алу немесе модель бойынша таңдау', 'Тігу', 'Өлшеп көру және орнату'], ['Material and colour chosen', 'Patterns taken or matched by model', 'Sewing', 'Fitting and installation']),
    parts: [],
  },
  {
    slug: 'pdr', group: 'detailing', photo: 'bodywork',
    name: l('Удаление вмятин без покраски (PDR)', 'Ойықтарды боямай түзету (PDR)', 'Paintless dent repair (PDR)'),
    short: l('Удаляем вмятины от града, дверей и парковки с сохранением заводского ЛКП.', 'Бұршақтан, есіктен және тұрақтан қалған ойықтарды зауыттық бояуды сақтай отырып түзетеміз.', 'Hail, door and parking dents removed while keeping the factory paint.'),
    price: [10000, 150000], hours: [1, 16],
    signs: ll(['Вмятины после града', 'Вмятина от двери на парковке', 'ЛКП не повреждено'], ['Бұршақтан кейінгі ойықтар', 'Тұрақта есіктен қалған ойық', 'Бояу зақымдалмаған'], ['Hail dents', 'A door ding from a car park', 'The paint is not broken']),
    steps: ll(['Осмотр под специальной лампой', 'Доступ к вмятине с обратной стороны', 'Вытягивание и выправление', 'Контроль геометрии под светом'], ['Арнайы шам астында тексеру', 'Ойыққа кері жағынан қол жеткізу', 'Тарту және түзету', 'Жарықта геометрияны бақылау'], ['Inspection under a reflection lamp', 'Access from behind the panel', 'Pulling and pushing the metal back', 'Shape checked under the light']),
    parts: [],
  },
  {
    slug: 'soundproofing', group: 'detailing', photo: 'engineBay',
    name: l('Шумоизоляция', 'Шуды оқшаулау', 'Sound deadening'),
    short: l('Вибро- и шумоизоляция дверей, пола, арок, потолка и багажника.', 'Есіктерді, еденді, доңғалақ қуыстарын, төбені және жүксалғышты діріл мен шудан оқшаулау.', 'Vibration and noise insulation for doors, floor, wheel arches, roof and boot.'),
    price: [40000, 400000], hours: [6, 40],
    signs: ll(['Шум от шин и дороги', 'Дребезжат двери и панели', 'Хотите улучшить звук аудиосистемы'], ['Шина мен жолдан шу', 'Есіктер мен панельдер сылдырлайды', 'Аудиожүйе дыбысын жақсартқыңыз келеді'], ['Tyre and road noise', 'Rattling doors and panels', 'You want better audio']),
    steps: ll(['Выбор зон и материалов', 'Демонтаж обшивки', 'Укладка вибро- и шумоизоляции', 'Сборка без скрипов'], ['Аймақтар мен материалдарды таңдау', 'Қаптаманы шешу', 'Діріл және шу оқшаулағышын төсеу', 'Сықырсыз құрастыру'], ['Areas and materials chosen', 'Trim removed', 'Deadening and insulation laid', 'Reassembled rattle-free']),
    parts: [],
  },
  {
    slug: 'tinting', group: 'detailing', photo: 'hero',
    name: l('Тонировка', 'Тонировка', 'Window tinting'),
    short: l('Тонировка стёкол плёнкой, атермальные плёнки и тонировка фар.', 'Әйнектерді пленкамен тонировкалау, атермалды пленкалар және шамдарды тонировкалау.', 'Window tint film, heat-rejecting athermal films and headlight tint.'),
    price: [15000, 120000], hours: [2, 6],
    signs: ll(['Жарко в салоне летом', 'Хотите больше приватности', 'Старая плёнка пузырится'], ['Жазда салон ыстық', 'Көбірек жекелік қалайсыз', 'Ескі пленка көпіршіктенді'], ['A hot cabin in summer', 'You want more privacy', 'Old film is bubbling']),
    steps: ll(['Подбор плёнки и светопропускания', 'Снятие старой плёнки при необходимости', 'Нанесение плёнки', 'Сушка и рекомендации по уходу'], ['Пленка мен жарық өткізуді таңдау', 'Қажет болса ескі пленканы алу', 'Пленканы жапсыру', 'Кептіру және күтім бойынша ұсыныстар'], ['Film and light transmission chosen', 'Old film removed if needed', 'Film applied', 'Curing and care advice']),
    parts: [],
  },
  {
    slug: 'glass-replacement', group: 'detailing', photo: 'lift',
    name: l('Замена автостёкол', 'Автоәйнектерді ауыстыру', 'Auto glass replacement'),
    short: l('Замена лобового, боковых и заднего стекла с вклейкой на качественный клей.', 'Алдыңғы, бүйір және артқы әйнекті сапалы желіммен желімдеп ауыстыру.', 'Windscreen, side and rear glass replaced and bonded with quality adhesive.'),
    price: [15000, 60000], hours: [1, 4],
    signs: ll(['Трещина на лобовом стекле', 'Скол в зоне обзора', 'Разбито боковое стекло'], ['Алдыңғы әйнекте жарық', 'Көру аймағында шақпа', 'Бүйір әйнек сынған'], ['A crack in the windscreen', 'A chip in the driver’s view', 'A broken side window']),
    steps: ll(['Подбор стекла по VIN и опциям', 'Демонтаж старого стекла', 'Подготовка проёма и вклейка', 'Выдержка клея и проверка герметичности'], ['VIN мен опциялар бойынша әйнек таңдау', 'Ескі әйнекті шешу', 'Ойықты дайындау және желімдеу', 'Желімді ұстау және саңылаусыздықты тексеру'], ['Glass matched by VIN and options', 'Old glass removed', 'Frame prepared and glass bonded', 'Adhesive cure and leak check']),
    parts: [],
  },
  {
    slug: 'cameras-parking', group: 'detailing', photo: 'obd',
    name: l('Установка камер и парктроников', 'Камералар мен парктрониктер орнату', 'Cameras and parking sensors'),
    short: l('Камеры заднего и переднего вида, парктроники, видеорегистраторы с аккуратной прокладкой проводки.', 'Артқы және алдыңғы көрініс камералары, парктрониктер, сымдарды ұқыпты тартып бейнетіркегіштер орнату.', 'Front and rear cameras, parking sensors and dash cams, with tidy wiring.'),
    price: [15000, 90000], hours: [1, 5],
    signs: ll(['Сложно парковаться', 'Нет штатной камеры', 'Нужен видеорегистратор'], ['Тұраққа қою қиын', 'Зауыттық камера жоқ', 'Бейнетіркегіш керек'], ['Parking is awkward', 'No factory camera', 'You need a dash cam']),
    steps: ll(['Подбор оборудования под автомобиль', 'Разметка и сверление при необходимости', 'Прокладка проводки и подключение', 'Настройка и проверка работы'], ['Көлікке жабдық таңдау', 'Қажет болса белгілеу және бұрғылау', 'Сымдарды тарту және қосу', 'Баптау және жұмысын тексеру'], ['Equipment chosen for your car', 'Marking and drilling if needed', 'Wiring routed and connected', 'Set-up and a function check']),
    parts: ['battery'],
  },
]

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug)

/** Какой линии (телефон/WhatsApp) относится услуга: детейлинг — своя линия, остальное — центр замены масла */
export const lineForService = (slug: string | undefined): LineId => (serviceBySlug(slug ?? '')?.group === 'detailing' ? 'detailing' : 'oil')
