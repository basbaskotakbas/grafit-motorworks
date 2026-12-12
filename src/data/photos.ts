import { l, type L } from '../i18n/l'

/**
 * Фотографии. Сейчас это временные лицензированные снимки (Wikimedia Commons, CC BY / CC BY-SA),
 * авторы указаны в подвале. Замените файлы в public/assets/img фотографиями сервиса,
 * сохранив ключи — и они появятся во всех разделах.
 */
export type Photo = { id: string; alt: L; sizes: number[]; w: number; h: number }

const p = (id: string, alt: L, sizes: number[], w = 4, h = 3): Photo => ({ id, alt, sizes, w, h })

export const photos = {
  hero: p('f188690231', l('Фара тёмного автомобиля в каплях воды', 'Су тамшылары бар қара көліктің шамы', 'Headlight of a dark car with water drops'), [500, 960, 1280], 3, 2),
  headlightHand: p('f194578926', l('Мастер проверяет состояние кузова у фары', 'Шебер шам маңындағы шанақты тексеруде', 'Technician checking the body near the headlight'), [500, 960], 3, 2),
  climate: p('f196089299', l('Блок управления климатом в салоне', 'Салондағы климатты басқару блогы', 'Climate control panel in the cabin'), [500, 960], 3, 2),
  workshop: p('f14922901', l('Цех с подъёмниками и автомобилями', 'Көтергіштері мен көліктері бар цех', 'Workshop bays with lifts and cars'), [500, 960], 4, 3),
  diagLaptop: p('f194394740', l('Компьютерная диагностика двигателя с ноутбуком', 'Қозғалтқышты ноутбукпен компьютерлік диагностикалау', 'Computer diagnostics of an engine with a laptop'), [500, 960], 3, 2),
  obd: p('f107516763', l('Подключение диагностического сканера к разъёму OBD', 'Диагностикалық сканерді OBD ұясына қосу', 'Connecting a scan tool to the OBD port'), [500, 960], 3, 2),
  balancer: p('f200134494', l('Балансировочный стенд и инструмент шиномонтажа', 'Теңгеру стенді және шина жөндеу құралы', 'Wheel balancer and tyre tools'), [500, 960], 2, 3),
  engineBay: p('f147019481', l('Работа в моторном отсеке', 'Мотор бөлігіндегі жұмыс', 'Work in the engine bay'), [500], 3, 4),
  shock: p('f195948223', l('Замена амортизатора с пружиной', 'Серіппелі амортизаторды ауыстыру', 'Replacing a strut with its spring'), [500], 2, 3),
  suspension: p('f186889555', l('Подвеска и колесо со снятым кузовным элементом', 'Аспа және дөңгелек', 'Suspension and wheel up close'), [500, 960], 2, 3),
  brakes: p('f70439455', l('Тормозной диск и суппорт на ступице', 'Түпкідегі тежегіш дискі мен суппорт', 'Brake disc and caliper on the hub'), [500, 960], 4, 3),
  bodywork: p('f196010819', l('Обработка детали на станке в цеху', 'Цехтағы станокта бөлшекті өңдеу', 'Machining a part in the workshop'), [500, 960], 3, 2),
  doorLatch: p('f187102550', l('Ремонт замка двери отвёрткой', 'Есік құлпын бұрағышпен жөндеу', 'Repairing a door latch with a screwdriver'), [500, 960], 3, 2),
  battery: p('f194319883', l('Проверка напряжения аккумулятора тестером', 'Аккумулятор кернеуін тестермен тексеру', 'Testing battery voltage'), [500, 960], 3, 2),
  lift: p('f194578889', l('Автомобиль на подъёмнике для осмотра', 'Тексеруге арналған көтергіштегі көлік', 'Car raised on a lift for inspection'), [500, 960], 2, 3),
  engineCover: p('f197345520', l('Осмотр подкапотного пространства', 'Капот астын тексеру', 'Inspecting the engine bay'), [500, 960], 3, 4),
  engineLaptop: p('f194784616', l('Мастер у открытого капота с диагностическим оборудованием', 'Ашық капот жанындағы шебер', 'Technician at an open bonnet with diagnostic gear'), [500, 960], 3, 2),
  toolbox: p('f204544048', l('Инструментальная тележка в рабочей зоне', 'Жұмыс аймағындағы құрал арбасы', 'Tool trolley in the work area'), [500, 960], 2, 3),
  engineHands: p('f193450165', l('Руки мастера у двигателя', 'Қозғалтқыш жанындағы шебердің қолдары', 'Technician’s hands at the engine'), [500, 960], 2, 3),
  dipstick: p('f194714986', l('Щуп уровня масла', 'Май деңгейінің щупы', 'Oil dipstick'), [500, 960], 3, 2),
  paint: p('f195357696', l('Капли воды на свежем лакокрасочном покрытии', 'Жаңа бояу қабатындағы су тамшылары', 'Water beading on fresh paint'), [500, 960], 3, 2),
  wash: p('f77741967', l('Мойка автомобиля пеной', 'Көлікті көбікпен жуу', 'Foam wash of a car'), [500, 960], 16, 9),
  fan: p('f80346822', l('Вентилятор радиатора системы охлаждения', 'Салқындату жүйесі радиаторының желдеткіші', 'Cooling system radiator fan'), [500, 960], 4, 3),
  timing: p('f117458652', l('Зубчатые ремни и шкивы привода', 'Тісті белдіктер мен шкивтер', 'Toothed belts and pulleys'), [500, 960], 3, 2),
} satisfies Record<string, Photo>

export type PhotoKey = keyof typeof photos

export const src = (ph: Photo, w: number) => `/assets/img/photo-${ph.id}-${w}.jpg`
export const srcSet = (ph: Photo) => ph.sizes.map((w) => `${src(ph, w)} ${w}w`).join(', ')
