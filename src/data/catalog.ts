import { l, type L } from '../i18n/l'
import type { CatalogCat } from './components'

/**
 * КАТАЛОГ ЗАПЧАСТЕЙ — ДЕМОНСТРАЦИОННЫЕ ДАННЫЕ.
 * Артикулы с префиксом DEMO не существуют. Подключите реальную базу (см. docs/DATABASE.md)
 * и замените этот файл загрузкой из API.
 * compat: id марок из data/vehicles.ts или 'all' (универсальная деталь).
 */
export type Product = {
  id: string
  cat: CatalogCat
  name: L
  maker: string
  article: string
  specs: L
  compat: string[] | 'all'
  price: number
  stock: number
  leadDays: number
  warrantyMonths: number | null
  kind: 'original' | 'analog'
}

export const catalogCats: { id: CatalogCat; name: L }[] = [
  { id: 'engine', name: l('Двигатель', 'Қозғалтқыш', 'Engine') },
  { id: 'transmission', name: l('Трансмиссия', 'Трансмиссия', 'Transmission') },
  { id: 'suspension', name: l('Подвеска', 'Аспа', 'Suspension') },
  { id: 'brakes', name: l('Тормозная система', 'Тежегіш жүйесі', 'Brakes') },
  { id: 'electronics', name: l('Электроника', 'Электроника', 'Electronics') },
  { id: 'filters', name: l('Фильтры', 'Сүзгілер', 'Filters') },
  { id: 'fluids', name: l('Масла и жидкости', 'Майлар мен сұйықтықтар', 'Oils and fluids') },
  { id: 'batteries', name: l('Аккумуляторы', 'Аккумуляторлар', 'Batteries') },
  { id: 'cooling', name: l('Система охлаждения', 'Салқындату жүйесі', 'Cooling') },
  { id: 'steering', name: l('Рулевое управление', 'Рульдік басқару', 'Steering') },
  { id: 'wheels', name: l('Колёса и шины', 'Дөңгелектер мен шиналар', 'Wheels and tyres') },
  { id: 'consumables', name: l('Расходные материалы', 'Шығын материалдары', 'Consumables') },
]

const JP = ['toyota', 'lexus', 'nissan', 'honda', 'mazda', 'subaru', 'mitsubishi']
const KR = ['hyundai', 'kia']
const DE = ['bmw', 'mercedes', 'audi', 'volkswagen', 'porsche']
const CN = ['geely', 'chery', 'haval', 'byd']

let n = 0
const P = (cat: CatalogCat, name: L, maker: string, specs: L, compat: string[] | 'all', price: number, stock: number, kind: Product['kind'], warrantyMonths: number | null = 12, leadDays = 3): Product => ({
  id: `p${++n}`,
  cat,
  name,
  maker,
  article: `DEMO-${String(1000 + n * 37).padStart(5, '0')}`,
  specs,
  compat,
  price,
  stock,
  leadDays,
  warrantyMonths,
  kind,
})

export const products: Product[] = [
  P('filters', l('Масляный фильтр', 'Май сүзгісі', 'Oil filter'), 'OEM', l('Резьба M20×1,5, высота 75 мм', 'Бұранда M20×1,5, биіктігі 75 мм', 'Thread M20×1.5, height 75 mm'), JP, 6500, 24, 'original'),
  P('filters', l('Масляный фильтр', 'Май сүзгісі', 'Oil filter'), 'Mann-Filter', l('Резьба M20×1,5, обратный клапан', 'Бұранда M20×1,5, кері клапан', 'Thread M20×1.5, anti-drainback valve'), [...JP, ...KR], 3200, 40, 'analog'),
  P('filters', l('Воздушный фильтр', 'Ауа сүзгісі', 'Air filter'), 'Mahle', l('Панельный, 255×190 мм', 'Панельдік, 255×190 мм', 'Panel, 255×190 mm'), KR, 4800, 18, 'analog'),
  P('filters', l('Салонный фильтр угольный', 'Көмірлі салон сүзгісі', 'Activated carbon cabin filter'), 'Bosch', l('С активированным углём', 'Белсендірілген көмірмен', 'With activated carbon'), 'all', 5600, 30, 'analog'),
  P('filters', l('Топливный фильтр', 'Отын сүзгісі', 'Fuel filter'), 'OEM', l('Дизельный, с датчиком воды', 'Дизельдік, су датчигімен', 'Diesel, with water sensor'), DE, 24000, 4, 'original'),
  P('fluids', l('Моторное масло 5W-30, 4 л', 'Мотор майы 5W-30, 4 л', 'Engine oil 5W-30, 4 L'), 'Mobil', l('Синтетика, ACEA C3, API SP', 'Синтетика, ACEA C3, API SP', 'Synthetic, ACEA C3, API SP'), 'all', 28500, 36, 'analog', null),
  P('fluids', l('Моторное масло 0W-20, 4 л', 'Мотор майы 0W-20, 4 л', 'Engine oil 0W-20, 4 L'), 'OEM', l('Синтетика, ILSAC GF-6', 'Синтетика, ILSAC GF-6', 'Synthetic, ILSAC GF-6'), JP, 32000, 20, 'original', null),
  P('fluids', l('Антифриз G12++, 5 л', 'Антифриз G12++, 5 л', 'Coolant G12++, 5 L'), 'Liqui Moly', l('Концентрат, до −40 °C после разведения', 'Концентрат, сұйылтқаннан кейін −40 °C дейін', 'Concentrate, to −40 °C diluted'), 'all', 14500, 15, 'analog', null),
  P('fluids', l('Тормозная жидкость DOT 4, 1 л', 'Тежегіш сұйықтығы DOT 4, 1 л', 'Brake fluid DOT 4, 1 L'), 'Castrol', l('Температура кипения 260 °C', 'Қайнау температурасы 260 °C', 'Boiling point 260 °C'), 'all', 5900, 25, 'analog', null),
  P('fluids', l('Масло АКПП ATF, 4 л', 'АБҚ майы ATF, 4 л', 'ATF gearbox fluid, 4 L'), 'Shell', l('Для 6- и 8-ступенчатых АКПП', '6 және 8 сатылы АБҚ үшін', 'For 6- and 8-speed automatics'), 'all', 31000, 8, 'analog', null),
  P('brakes', l('Колодки тормозные передние', 'Алдыңғы тежегіш қалыптары', 'Front brake pads'), 'Brembo', l('Керамика, с датчиком износа', 'Керамика, тозу датчигімен', 'Ceramic, with wear sensor'), DE, 38000, 10, 'analog', 12),
  P('brakes', l('Колодки тормозные передние', 'Алдыңғы тежегіш қалыптары', 'Front brake pads'), 'OEM', l('Оригинальный комплект на ось', 'Оське арналған түпнұсқа жиынтық', 'Genuine set per axle'), JP, 32000, 6, 'original', 12),
  P('brakes', l('Колодки тормозные задние', 'Артқы тежегіш қалыптары', 'Rear brake pads'), 'TRW', l('Низкометаллические', 'Төмен металды', 'Low-metallic'), [...KR, ...CN], 14000, 14, 'analog', 12),
  P('brakes', l('Диск тормозной передний', 'Алдыңғы тежегіш дискісі', 'Front brake disc'), 'Brembo', l('Вентилируемый, Ø 320 мм', 'Желдетілетін, Ø 320 мм', 'Ventilated, Ø 320 mm'), DE, 46000, 6, 'analog', 12),
  P('brakes', l('Диск тормозной передний', 'Алдыңғы тежегіш дискісі', 'Front brake disc'), 'OEM', l('Вентилируемый, Ø 296 мм', 'Желдетілетін, Ø 296 мм', 'Ventilated, Ø 296 mm'), JP, 52000, 0, 'original', 12, 7),
  P('brakes', l('Суппорт тормозной передний', 'Алдыңғы тежегіш суппорты', 'Front brake caliper'), 'TRW', l('Восстановленный, с обменом', 'Қалпына келтірілген, айырбаспен', 'Remanufactured, exchange'), KR, 42000, 2, 'analog', 6),
  P('suspension', l('Амортизатор передний', 'Алдыңғы амортизатор', 'Front shock absorber'), 'Bilstein', l('Газомасляный, B4', 'Газ-майлы, B4', 'Gas-charged, B4'), DE, 68000, 4, 'analog', 24),
  P('suspension', l('Амортизатор передний', 'Алдыңғы амортизатор', 'Front shock absorber'), 'KYB', l('Газомасляный, Excel-G', 'Газ-майлы, Excel-G', 'Gas-charged, Excel-G'), [...JP, ...KR], 36000, 9, 'analog', 12),
  P('suspension', l('Пружина подвески передняя', 'Алдыңғы аспа серіппесі', 'Front coil spring'), 'Sachs', l('Стандартная жёсткость', 'Стандартты қаттылық', 'Standard rate'), KR, 22000, 6, 'analog', 12),
  P('suspension', l('Рычаг передний нижний', 'Алдыңғы төменгі иінтірек', 'Front lower control arm'), 'Lemförder', l('С сайлентблоками и шаровой', 'Сайлентблоктар мен шар тірегімен', 'With bushings and ball joint'), DE, 58000, 3, 'analog', 12),
  P('suspension', l('Стойка стабилизатора', 'Тұрақтандырғыш тірегі', 'Anti-roll bar link'), 'Febi', l('Длина 285 мм', 'Ұзындығы 285 мм', 'Length 285 mm'), [...JP, ...KR, ...CN], 7800, 30, 'analog', 12),
  P('steering', l('Наконечник рулевой тяги', 'Рульдік тартқыш ұштығы', 'Tie rod end'), 'TRW', l('Левый / правый', 'Сол / оң', 'Left / right'), [...JP, ...KR], 9500, 16, 'analog', 12),
  P('steering', l('Рулевая рейка', 'Рульдік рейка', 'Steering rack'), 'OEM', l('С электроусилителем', 'Электр күшейткішімен', 'Electric power steering'), JP, 420000, 0, 'original', 12, 14),
  P('engine', l('Комплект ремня ГРМ с помпой', 'Помпасы бар ГТМ белдігі жиынтығы', 'Timing belt kit with water pump'), 'Gates', l('Ремень, ролики, помпа', 'Белдік, роликтер, помпа', 'Belt, idlers, pump'), [...JP, ...KR], 72000, 5, 'analog', 24),
  P('engine', l('Комплект цепи ГРМ', 'ГТМ шынжыры жиынтығы', 'Timing chain kit'), 'Febi', l('Цепь, натяжитель, успокоители', 'Шынжыр, керігіш, тыныштандырғыштар', 'Chain, tensioner, guides'), DE, 115000, 2, 'analog', 12),
  P('engine', l('Свеча зажигания иридиевая', 'Иридий от алдыру білтесі', 'Iridium spark plug'), 'NGK', l('Ресурс до 100 тыс. км', 'Ресурсы 100 мың км дейін', 'Up to 100,000 km'), 'all', 6900, 60, 'analog', null),
  P('engine', l('Прокладка клапанной крышки', 'Клапан қақпағының тығыздағышы', 'Valve cover gasket'), 'Elring', l('Резина, комплект', 'Резеңке, жиынтық', 'Rubber, set'), KR, 8500, 12, 'analog', 6),
  P('engine', l('Турбокомпрессор', 'Турбокомпрессор', 'Turbocharger'), 'Garrett', l('Восстановленный, с прокладками', 'Тығыздағыштарымен қалпына келтірілген', 'Remanufactured, with gaskets'), DE, 290000, 0, 'analog', 12, 10),
  P('electronics', l('Генератор', 'Генератор', 'Alternator'), 'Valeo', l('14 В, 150 А', '14 В, 150 А', '14 V, 150 A'), DE, 98000, 2, 'analog', 12),
  P('electronics', l('Стартер', 'Стартер', 'Starter motor'), 'Denso', l('1,4 кВт', '1,4 кВт', '1.4 kW'), JP, 78000, 3, 'analog', 12),
  P('electronics', l('Датчик кислорода (лямбда-зонд)', 'Оттегі датчигі (лямбда-зонд)', 'Oxygen sensor'), 'Bosch', l('Широкополосный, 5 контактов', 'Кең жолақты, 5 түйіспе', 'Wideband, 5-wire'), 'all', 36000, 7, 'analog', 12),
  P('batteries', l('Аккумулятор 75 А·ч', 'Аккумулятор 75 А·сағ', 'Battery 75 Ah'), 'Varta', l('EFB, пусковой ток 730 А', 'EFB, іске қосу тогы 730 А', 'EFB, 730 A cold cranking'), 'all', 62000, 8, 'analog', 24),
  P('batteries', l('Аккумулятор 95 А·ч AGM', 'Аккумулятор 95 А·сағ AGM', 'Battery 95 Ah AGM'), 'Bosch', l('Для систем старт-стоп, 850 А', 'Старт-стоп жүйелері үшін, 850 А', 'For start-stop, 850 A'), 'all', 98000, 4, 'analog', 24),
  P('cooling', l('Радиатор охлаждения', 'Салқындату радиаторы', 'Radiator'), 'Nissens', l('Алюминий, паяный', 'Алюминий, дәнекерленген', 'Brazed aluminium'), KR, 48000, 3, 'analog', 12),
  P('cooling', l('Термостат', 'Термостат', 'Thermostat'), 'Wahler', l('Открытие 88 °C', 'Ашылуы 88 °C', 'Opens at 88 °C'), [...KR, ...JP], 12500, 10, 'analog', 12),
  P('wheels', l('Шина зимняя 225/60 R17', 'Қысқы шина 225/60 R17', 'Winter tyre 225/60 R17'), 'Nokian', l('Нешипованная, 103T', 'Шипсіз, 103T', 'Studless, 103T'), 'all', 54000, 16, 'analog', null),
  P('wheels', l('Шина летняя 235/55 R19', 'Жазғы шина 235/55 R19', 'Summer tyre 235/55 R19'), 'Michelin', l('Индекс 105V', 'Индекс 105V', 'Rating 105V'), 'all', 78000, 8, 'analog', null),
  P('transmission', l('Комплект сцепления', 'Ілінісу жиынтығы', 'Clutch kit'), 'Sachs', l('Диск, корзина, выжимной', 'Диск, себет, мойынтірек', 'Disc, plate, bearing'), [...KR, ...CN], 96000, 2, 'analog', 12),
  P('transmission', l('Фильтр АКПП с прокладкой', 'Тығыздағышы бар АБҚ сүзгісі', 'Automatic gearbox filter with gasket'), 'OEM', l('Для 8-ступенчатой АКПП', '8 сатылы АБҚ үшін', 'For 8-speed automatic'), DE, 38000, 3, 'original', 12),
  P('consumables', l('Очиститель тормозов, 500 мл', 'Тежегіш тазалағыш, 500 мл', 'Brake cleaner, 500 ml'), 'Liqui Moly', l('Аэрозоль', 'Аэрозоль', 'Aerosol'), 'all', 3200, 50, 'analog', null),
  P('consumables', l('Щётки стеклоочистителя, комплект', 'Әйнек тазалағыш щеткалары, жиынтық', 'Wiper blades, set'), 'Bosch', l('Бескаркасные, 650 + 400 мм', 'Қаңқасыз, 650 + 400 мм', 'Flat blades, 650 + 400 mm'), 'all', 14500, 20, 'analog', 6),
]
