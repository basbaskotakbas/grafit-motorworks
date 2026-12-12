import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { GitCompare, Heart, Minus, Plus, Search, ShoppingCart, X } from 'lucide-react'
import { useI18n } from '../i18n'
import { ui } from '../i18n/ui'
import { catalogCats, products, type Product } from '../data/catalog'
import { brandById } from '../data/vehicles'
import { useSeo } from '../lib/seo'
import { tenge } from '../lib/format'
import { shopStore, vehicleStore } from '../lib/store'
import { composeMessage, openWhatsApp } from '../lib/contact'
import { track } from '../lib/analytics'
import { PageHead, DemoNote } from '../components/Page'
import { WaIcon } from '../components/Chrome'
import { vehicleLabel } from '../components/VehiclePicker'

type Sort = 'relevance' | 'price-asc' | 'price-desc' | 'stock'

function fits(p: Product, brand: string) {
  return p.compat === 'all' || !brand || p.compat.includes(brand)
}

export default function Parts() {
  const { t, tx, lang } = useI18n()
  useSeo(
    tx('Каталог автозапчастей', 'Автобөлшектер каталогы', 'Car parts catalogue'),
    tx('Поиск запчастей по названию и артикулу, подбор по автомобилю, оригинал и аналоги. Заказ через WhatsApp.', 'Бөлшектерді атауы мен артикулы бойынша іздеу, көлік бойынша таңдау, түпнұсқа мен аналогтар. WhatsApp арқылы тапсырыс.', 'Search parts by name or part number, filter for your car, original and aftermarket. Order on WhatsApp.'),
  )
  const [params, setParams] = useSearchParams()
  const cat = params.get('cat') ?? ''
  const [q, setQ] = useState('')
  const [kind, setKind] = useState<'' | Product['kind']>('')
  const [inStock, setInStock] = useState(false)
  const [onlyFit, setOnlyFit] = useState(true)
  const [onlyFav, setOnlyFav] = useState(false)
  const [sort, setSort] = useState<Sort>('relevance')
  const [cartOpen, setCartOpen] = useState(false)
  const [compareOpen, setCompareOpen] = useState(false)
  const { v } = vehicleStore.use()
  const shop = shopStore.use()
  const brand = brandById(v.brand)

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase()
    let r = products.filter(
      (p) =>
        (!cat || p.cat === cat) &&
        (!kind || p.kind === kind) &&
        (!inStock || p.stock > 0) &&
        (!onlyFit || fits(p, v.brand)) &&
        (!onlyFav || shop.fav.includes(p.id)) &&
        (!needle || p.article.toLowerCase().includes(needle) || p.maker.toLowerCase().includes(needle) || t(p.name).toLowerCase().includes(needle)),
    )
    if (sort === 'price-asc') r = [...r].sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') r = [...r].sort((a, b) => b.price - a.price)
    if (sort === 'stock') r = [...r].sort((a, b) => b.stock - a.stock)
    return r
  }, [q, cat, kind, inStock, onlyFit, onlyFav, sort, v.brand, shop.fav, t])

  useEffect(() => {
    if (!q.trim()) return
    const id = setTimeout(() => track('part_search', { query_length: q.trim().length }), 800)
    return () => clearTimeout(id)
  }, [q])

  const cartItems = Object.entries(shop.cart).map(([id, n]) => ({ p: products.find((x) => x.id === id)!, n })).filter((x) => x.p)
  const cartCount = cartItems.reduce((s, x) => s + x.n, 0)
  const cartSum = cartItems.reduce((s, x) => s + x.n * x.p.price, 0)
  const setQty = (id: string, n: number) =>
    shopStore.set((s) => {
      const cart = { ...s.cart }
      if (n <= 0) delete cart[id]
      else cart[id] = Math.min(99, n)
      return { ...s, cart }
    })
  const toggleIn = (key: 'fav' | 'compare', id: string) =>
    shopStore.set((s) => {
      const has = s[key].includes(id)
      const nextList = has ? s[key].filter((x) => x !== id) : key === 'compare' ? [...s[key], id].slice(-3) : [...s[key], id]
      return { ...s, [key]: nextList }
    })

  const order = () =>
    openWhatsApp(
      composeMessage(`${t(ui.wa.hello)} ${tx('Хочу заказать запчасти.', 'Бөлшектерге тапсырыс бергім келеді.', 'I would like to order parts.')}`, [
        [tx('Автомобиль', 'Көлік', 'Car'), vehicleLabel(v)],
        ['VIN', v.vin],
        [tx('Позиции', 'Позициялар', 'Items'), cartItems.map((x) => `• ${t(x.p.name)} ${x.p.maker} ${x.p.article} × ${x.n}`).join('\n')],
        [tx('Сумма по каталогу', 'Каталог бойынша сома', 'Catalogue total'), tenge(cartSum, lang)],
      ], tx('Прошу проверить совместимость и наличие.', 'Сәйкестігі мен бар-жоғын тексеруді сұраймын.', 'Please check fitment and availability.')),
      'parts-order',
    )

  const compare = products.filter((p) => shop.compare.includes(p.id))

  return (
    <>
      <PageHead
        title={tx('Каталог запчастей', 'Бөлшектер каталогы', 'Parts catalogue')}
        label={t(ui.nav.parts)}
        lead={tx('Поиск по названию, производителю или артикулу. Совместимость и наличие подтверждает менеджер перед заказом.', 'Атауы, өндірушісі немесе артикулы бойынша іздеу. Сәйкестігі мен бар-жоғын менеджер тапсырыс алдында растайды.', 'Search by name, maker or part number. A manager confirms fitment and stock before ordering.')}
      >
        <DemoNote>
          {tx('Демонстрационный каталог: артикулы DEMO-… и остатки не настоящие. Подключите складскую базу — см. docs/DATABASE.md.', 'Демо-каталог: DEMO-… артикулдары мен қалдықтар нақты емес. Қойма базасын қосыңыз — docs/DATABASE.md қараңыз.', 'Demo catalogue: DEMO-… part numbers and stock are not real. Connect a stock database; see docs/DATABASE.md.')}
        </DemoNote>
      </PageHead>

      <section className="section !pt-10">
        <div className="wrap grid gap-10 lg:grid-cols-[260px_1fr]">
          <aside className="grid content-start gap-8">
            <label className="field">
              <span>{tx('Поиск', 'Іздеу', 'Search')}</span>
              <span className="relative">
                <Search size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-dim" aria-hidden="true" />
                <input className="input !pl-10" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={tx('Колодки, DEMO-…', 'Қалыптар, DEMO-…', 'Brake pads, DEMO-…')} />
              </span>
            </label>
            <div>
              <p className="label mb-3">{tx('Категория', 'Санат', 'Category')}</p>
              <div className="flex flex-wrap gap-1.5 lg:grid lg:gap-1">
                <button type="button" aria-pressed={!cat} onClick={() => setParams({}, { replace: true })} className="chip lg:justify-start">
                  {tx('Все', 'Барлығы', 'All')}
                </button>
                {catalogCats.map((c) => (
                  <button key={c.id} type="button" aria-pressed={cat === c.id} onClick={() => setParams({ cat: c.id }, { replace: true })} className="chip lg:justify-start">
                    {t(c.name)}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid gap-3 text-[15px]">
              <p className="label">{tx('Фильтры', 'Сүзгілер', 'Filters')}</p>
              <label className="flex min-h-10 items-center gap-3">
                <input type="checkbox" checked={onlyFit} onChange={(e) => setOnlyFit(e.target.checked)} className="size-4 accent-[#ff5b1f]" />
                {brand ? `${tx('Подходит для', 'Сәйкес келеді', 'Fits')} ${brand.name}` : tx('Подбор по авто (выберите марку)', 'Көлік бойынша (марканы таңдаңыз)', 'Fit my car (choose a make)')}
              </label>
              <label className="flex min-h-10 items-center gap-3">
                <input type="checkbox" checked={inStock} onChange={(e) => setInStock(e.target.checked)} className="size-4 accent-[#ff5b1f]" />
                {tx('В наличии', 'Қоймада бар', 'In stock')}
              </label>
              <label className="flex min-h-10 items-center gap-3">
                <input type="checkbox" checked={onlyFav} onChange={(e) => setOnlyFav(e.target.checked)} className="size-4 accent-[#ff5b1f]" />
                {tx('Избранное', 'Таңдаулылар', 'Favourites')} ({shop.fav.length})
              </label>
              <div className="flex rounded-full border border-line p-1" role="radiogroup" aria-label={tx('Тип', 'Түрі', 'Type')}>
                {([['', tx('Все', 'Барлығы', 'All')], ['original', t(ui.common.original)], ['analog', t(ui.common.analog)]] as const).map(([k, label]) => (
                  <button key={k} type="button" role="radio" aria-checked={kind === k} onClick={() => setKind(k)} className="min-h-9 flex-1 rounded-full px-2 text-[13px] font-semibold text-muted transition aria-checked:bg-fg aria-checked:text-ink">
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          <div>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <p className="text-[14px] text-muted">
                {tx('Найдено', 'Табылды', 'Found')}: <span className="num text-fg">{list.length}</span>
              </p>
              <label className="flex items-center gap-2 text-[14px] text-muted">
                {tx('Сортировка', 'Сұрыптау', 'Sort')}
                <select className="input !min-h-10 !w-auto !py-1.5 text-[14px]" value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
                  <option value="relevance">{tx('По умолчанию', 'Әдепкі', 'Default')}</option>
                  <option value="price-asc">{tx('Сначала дешевле', 'Алдымен арзан', 'Price: low to high')}</option>
                  <option value="price-desc">{tx('Сначала дороже', 'Алдымен қымбат', 'Price: high to low')}</option>
                  <option value="stock">{tx('По наличию', 'Бар болуы бойынша', 'By stock')}</option>
                </select>
              </label>
            </div>
            {list.length ? (
              <ul className="grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2 xl:grid-cols-3">
                {list.map((p) => {
                  const inCart = shop.cart[p.id] ?? 0
                  const fav = shop.fav.includes(p.id)
                  const cmp = shop.compare.includes(p.id)
                  return (
                    <li key={p.id} className="grid content-between gap-5 bg-ink p-5 transition-colors hover:bg-graphite">
                      <div className="grid gap-2">
                        <div className="flex items-start justify-between gap-2">
                          <span className={`tag ${p.kind === 'original' ? '' : 'text-metal'}`}>{p.kind === 'original' ? t(ui.common.original) : t(ui.common.analog)}</span>
                          <div className="-mr-2 -mt-2 flex">
                            <button type="button" aria-pressed={fav} onClick={() => toggleIn('fav', p.id)} className="grid size-10 place-items-center rounded-full text-dim transition hover:text-fg aria-pressed:text-signal" aria-label={tx('В избранное', 'Таңдаулыларға', 'Favourite')}>
                              <Heart size={17} fill={fav ? 'currentColor' : 'none'} aria-hidden="true" />
                            </button>
                            <button type="button" aria-pressed={cmp} onClick={() => toggleIn('compare', p.id)} className="grid size-10 place-items-center rounded-full text-dim transition hover:text-fg aria-pressed:text-signal" aria-label={tx('Сравнить', 'Салыстыру', 'Compare')}>
                              <GitCompare size={17} aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                        <h3 className="text-[1.05rem] leading-snug tracking-tight">{t(p.name)}</h3>
                        <p className="num text-[13px] text-dim">
                          {p.maker} · {p.article}
                        </p>
                        <p className="text-[13px] text-muted">{t(p.specs)}</p>
                        <p className={`text-[13px] ${p.stock > 0 ? 'text-ok' : 'text-warn'}`}>
                          {p.stock > 0 ? `${tx('В наличии', 'Қоймада бар', 'In stock')}: ${p.stock}` : `${tx('Под заказ', 'Тапсырыспен', 'To order')}: ${p.leadDays} ${tx('дн.', 'күн', 'days')}`}
                          {!fits(p, v.brand) && <span className="ml-2 text-warn">· {tx('может не подойти', 'сәйкес келмеуі мүмкін', 'may not fit')}</span>}
                        </p>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="num font-display text-[1.2rem] font-medium">{tenge(p.price, lang)}</span>
                        {inCart ? (
                          <div className="flex items-center rounded-full border border-line-strong">
                            <button type="button" className="grid size-10 place-items-center" onClick={() => setQty(p.id, inCart - 1)} aria-label={tx('Меньше', 'Азайту', 'Less')}>
                              <Minus size={15} aria-hidden="true" />
                            </button>
                            <span className="num min-w-6 text-center text-[14px]">{inCart}</span>
                            <button type="button" className="grid size-10 place-items-center" onClick={() => setQty(p.id, inCart + 1)} aria-label={tx('Больше', 'Көбейту', 'More')}>
                              <Plus size={15} aria-hidden="true" />
                            </button>
                          </div>
                        ) : (
                          <button type="button" className="btn btn-secondary btn-sm" onClick={() => setQty(p.id, 1)}>
                            <ShoppingCart size={15} aria-hidden="true" /> {tx('В корзину', 'Себетке', 'Add')}
                          </button>
                        )}
                      </div>
                    </li>
                  )
                })}
              </ul>
            ) : (
              <div className="grid gap-4 rounded-md border border-dashed border-line-strong p-8 text-muted">
                <p>{tx('Ничего не найдено. Измените фильтры или спросите менеджера — подберём по VIN.', 'Ештеңе табылмады. Сүзгілерді өзгертіңіз немесе менеджерден сұраңыз — VIN бойынша таңдаймыз.', 'Nothing found. Change the filters or ask a manager; we can match by VIN.')}</p>
                <button
                  type="button"
                  className="btn btn-wa w-fit"
                  onClick={() => openWhatsApp(composeMessage(`${t(ui.wa.hello)} ${tx('Нужна запчасть.', 'Бөлшек керек.', 'I need a part.')}`, [[tx('Автомобиль', 'Көлік', 'Car'), vehicleLabel(v)], ['VIN', v.vin], [tx('Запрос', 'Сұрау', 'Request'), q]]), 'parts-empty')}
                >
                  <WaIcon /> {tx('Подобрать по VIN', 'VIN бойынша таңдау', 'Match by VIN')}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Плавающая панель корзины и сравнения */}
      {(cartCount > 0 || compare.length > 0) && (
        <div className="fixed inset-x-0 bottom-[76px] z-40 md:bottom-6">
          <div className="wrap flex justify-center gap-2">
            {compare.length > 1 && (
              <button type="button" className="btn btn-secondary bg-graphite shadow-2xl" onClick={() => setCompareOpen(true)}>
                <GitCompare size={17} aria-hidden="true" /> {tx('Сравнить', 'Салыстыру', 'Compare')} ({compare.length})
              </button>
            )}
            {cartCount > 0 && (
              <button type="button" className="btn btn-primary shadow-2xl" onClick={() => setCartOpen(true)}>
                <ShoppingCart size={17} aria-hidden="true" /> <span className="num">{cartCount} · {tenge(cartSum, lang)}</span>
              </button>
            )}
          </div>
        </div>
      )}

      <Modal open={cartOpen} onClose={() => setCartOpen(false)} title={tx('Корзина', 'Себет', 'Cart')}>
        {cartItems.length ? (
          <div className="grid gap-5">
            <ul className="divide-y divide-line border-y border-line">
              {cartItems.map(({ p, n }) => (
                <li key={p.id} className="flex items-center gap-4 py-4">
                  <div className="flex-1">
                    <p className="font-medium">{t(p.name)}</p>
                    <p className="num text-[13px] text-dim">{p.maker} · {p.article}</p>
                  </div>
                  <div className="flex items-center rounded-full border border-line-strong">
                    <button type="button" className="grid size-9 place-items-center" onClick={() => setQty(p.id, n - 1)} aria-label={tx('Меньше', 'Азайту', 'Less')}><Minus size={14} aria-hidden="true" /></button>
                    <span className="num min-w-6 text-center text-[14px]">{n}</span>
                    <button type="button" className="grid size-9 place-items-center" onClick={() => setQty(p.id, n + 1)} aria-label={tx('Больше', 'Көбейту', 'More')}><Plus size={14} aria-hidden="true" /></button>
                  </div>
                  <span className="num w-28 text-right">{tenge(p.price * n, lang)}</span>
                </li>
              ))}
            </ul>
            <p className="flex justify-between text-[17px]">
              <span>{tx('Итого по каталогу', 'Каталог бойынша барлығы', 'Catalogue total')}</span>
              <b className="num">{tenge(cartSum, lang)}</b>
            </p>
            <p className="text-[13px] text-dim">{tx('Онлайн-оплаты нет: менеджер проверит совместимость и наличие и ответит в WhatsApp.', 'Онлайн-төлем жоқ: менеджер сәйкестігі мен бар-жоғын тексеріп, WhatsApp-та жауап береді.', 'No online payment: a manager checks fitment and stock and replies on WhatsApp.')}</p>
            <button type="button" className="btn btn-wa" onClick={order}>
              <WaIcon /> {tx('Заказать через WhatsApp', 'WhatsApp арқылы тапсырыс беру', 'Order on WhatsApp')}
            </button>
          </div>
        ) : (
          <p className="text-muted">{tx('Корзина пуста.', 'Себет бос.', 'The cart is empty.')}</p>
        )}
      </Modal>

      <Modal open={compareOpen} onClose={() => setCompareOpen(false)} title={tx('Сравнение', 'Салыстыру', 'Comparison')} wide>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-[14px]">
            <thead>
              <tr className="border-b border-line">
                <th className="py-3 pr-4 font-normal text-dim" />
                {compare.map((p) => (
                  <th key={p.id} className="py-3 pr-4 align-top font-semibold">
                    {t(p.name)}
                    <button type="button" className="ml-2 align-middle text-dim hover:text-fg" onClick={() => toggleIn('compare', p.id)} aria-label={tx('Убрать', 'Алып тастау', 'Remove')}>
                      <X size={14} aria-hidden="true" />
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                [tx('Производитель', 'Өндіруші', 'Maker'), (p: Product) => p.maker],
                [tx('Артикул', 'Артикул', 'Part no.'), (p: Product) => p.article],
                [tx('Тип', 'Түрі', 'Type'), (p: Product) => (p.kind === 'original' ? t(ui.common.original) : t(ui.common.analog))],
                [tx('Цена', 'Бағасы', 'Price'), (p: Product) => tenge(p.price, lang)],
                [tx('Наличие', 'Бар болуы', 'Stock'), (p: Product) => (p.stock > 0 ? String(p.stock) : `${p.leadDays} ${tx('дн.', 'күн', 'days')}`)],
                [tx('Гарантия', 'Кепілдік', 'Warranty'), (p: Product) => (p.warrantyMonths ? `${p.warrantyMonths} ${tx('мес.', 'ай', 'mo')}` : '—')],
                [tx('Характеристики', 'Сипаттамалары', 'Specs'), (p: Product) => t(p.specs)],
              ].map(([label, fn]) => (
                <tr key={label as string} className="border-b border-line">
                  <th scope="row" className="py-3 pr-4 font-normal text-dim">{label as string}</th>
                  {compare.map((p) => (
                    <td key={p.id} className="num py-3 pr-4">{(fn as (p: Product) => string)(p)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Modal>
    </>
  )
}

function Modal({ open, onClose, title, children, wide }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode; wide?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null)
  const { tx } = useI18n()
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      className={`m-auto w-[calc(100%-2rem)] ${wide ? 'max-w-4xl' : 'max-w-xl'} rounded-md border border-line-strong bg-graphite p-0 text-fg backdrop:bg-black/70 backdrop:backdrop-blur-sm`}
    >
      <div className="flex items-center justify-between border-b border-line px-6 py-4">
        <h2 className="text-[1.25rem]">{title}</h2>
        <button type="button" onClick={onClose} className="grid size-10 place-items-center rounded-full hover:bg-steel" aria-label={tx('Закрыть', 'Жабу', 'Close')}>
          <X size={18} aria-hidden="true" />
        </button>
      </div>
      <div className="max-h-[70vh] overflow-y-auto p-6">{children}</div>
    </dialog>
  )
}
