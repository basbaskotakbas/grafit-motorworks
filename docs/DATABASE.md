# База данных (Supabase / PostgreSQL)

Сайт работает без сервера. Эта схема — для следующего шага: хранить заявки, каталог и данные кабинета.
Ключи доступа к базе хранятся **только** на сервере (Edge Function / backend), никогда в клиенте.

## Таблицы

```sql
-- Заявки на запись
create table bookings (
  id            uuid primary key default gen_random_uuid(),
  created_at    timestamptz not null default now(),
  status        text not null default 'new'
                check (status in ('new','confirmed','in_progress','done','cancelled')),
  name          text not null check (char_length(name) between 2 and 60),
  phone         text not null check (phone ~ '^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$'),
  brand         text, model text, year int, engine text, trim text,
  vin           text check (vin is null or vin ~* '^[A-HJ-NPR-Z0-9]{17}$'),
  service       text,
  problem       text check (char_length(problem) <= 1500),
  parts         text[] default '{}',
  estimate      text,
  wish_date     date,
  wish_time     text,
  comment       text check (char_length(comment) <= 800),
  lang          text default 'ru',
  consent_at    timestamptz not null
);

-- Фото к заявке (Supabase Storage, приватный bucket "booking-photos")
create table booking_photos (
  id          uuid primary key default gen_random_uuid(),
  booking_id  uuid references bookings(id) on delete cascade,
  path        text not null,
  created_at  timestamptz default now()
);

-- Каталог запчастей
create table products (
  id               text primary key,
  category         text not null,
  name_ru text not null, name_kk text, name_en text,
  maker            text not null,
  article          text not null,
  specs_ru text, specs_kk text, specs_en text,
  compat           text[] default '{all}',
  price            int not null,
  stock            int not null default 0,
  lead_days        int default 3,
  warranty_months  int,
  kind             text check (kind in ('original','analog')),
  updated_at       timestamptz default now()
);
create index products_search on products using gin (to_tsvector('simple', name_ru || ' ' || article || ' ' || maker));

-- Кабинет клиента
create table clients (
  id         uuid primary key references auth.users(id),
  phone      text unique not null,
  name       text
);
create table vehicles (
  id         uuid primary key default gen_random_uuid(),
  client_id  uuid references clients(id) on delete cascade,
  brand text, model text, year int, vin text
);
create table work_orders (
  id          uuid primary key default gen_random_uuid(),
  vehicle_id  uuid references vehicles(id),
  booking_id  uuid references bookings(id),
  status      text not null,     -- те же 7 статусов, что на экране кабинета
  total       int,
  created_at  timestamptz default now()
);

-- Отзывы (только реальные, с модерацией)
create table reviews (
  id         uuid primary key default gen_random_uuid(),
  name       text not null, car text, work text,
  rating     int check (rating between 1 and 5),
  text       text not null,
  source     text check (source in ('google','2gis','site')),
  published  boolean default false,
  created_at timestamptz default now()
);
```

## Безопасность (RLS)

```sql
alter table bookings enable row level security;
alter table products enable row level security;
alter table work_orders enable row level security;
alter table reviews enable row level security;

-- Каталог и опубликованные отзывы читают все
create policy "read products" on products for select using (true);
create policy "read reviews"  on reviews  for select using (published);

-- Клиент видит только свои заказ-наряды
create policy "own orders" on work_orders for select
  using (vehicle_id in (select v.id from vehicles v where v.client_id = auth.uid()));

-- Вставку в bookings делает только серверная функция с service_role ключом:
-- никаких публичных insert-политик.
```

## Приёмник заявок

Edge Function `bookings` принимает JSON из формы (`src/pages/Booking.tsx`):

1. Проверяет поля так же, как клиент (длина, формат телефона, VIN, согласие), отбрасывает лишние.
2. Ограничивает частоту (например, 5 заявок в час с одного IP) и проверяет honeypot-поле `website` — оно должно быть пустым.
3. Пишет в `bookings`, отправляет уведомление мастеру (Telegram-бот / e-mail / WhatsApp Business API).
4. Возвращает `201` — только тогда сайт показывает «Заявка получена».

URL функции укажите в `.env` → `VITE_BOOKING_ENDPOINT`.
