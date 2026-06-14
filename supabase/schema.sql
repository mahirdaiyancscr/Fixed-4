create extension if not exists "pgcrypto";

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  price numeric(10, 2) not null check (price >= 0),
  short_description text not null,
  description text not null,
  images text[] not null default '{}',
  stock integer not null default 0 check (stock >= 0),
  is_featured boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  phone text not null,
  email text,
  address text not null,
  notes text,
  total numeric(10, 2) not null check (total >= 0),
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'delivered', 'cancelled')),
  created_at timestamptz not null default now()
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  product_name text not null,
  quantity integer not null check (quantity > 0),
  price numeric(10, 2) not null check (price >= 0)
);

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references public.products(id) on delete cascade,
  customer_name text not null,
  rating integer not null check (rating between 1 and 5),
  comment text not null,
  is_approved boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.admin_users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text,
  created_at timestamptz not null default now()
);

alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.reviews enable row level security;
alter table public.admin_users enable row level security;

create policy "Public can read active products"
  on public.products for select
  using (is_active = true);

create policy "Public can create orders"
  on public.orders for insert
  with check (true);

create policy "Public can create order items"
  on public.order_items for insert
  with check (true);

create policy "Public can read approved reviews"
  on public.reviews for select
  using (is_approved = true);

create policy "Public can create reviews"
  on public.reviews for insert
  with check (true);

create policy "Admins manage products"
  on public.products for all
  using (exists (select 1 from public.admin_users where id = auth.uid()))
  with check (exists (select 1 from public.admin_users where id = auth.uid()));

create policy "Admins read orders"
  on public.orders for select
  using (exists (select 1 from public.admin_users where id = auth.uid()));

create policy "Admins update orders"
  on public.orders for update
  using (exists (select 1 from public.admin_users where id = auth.uid()))
  with check (exists (select 1 from public.admin_users where id = auth.uid()));

create policy "Admins read order items"
  on public.order_items for select
  using (exists (select 1 from public.admin_users where id = auth.uid()));

create policy "Admins manage reviews"
  on public.reviews for all
  using (exists (select 1 from public.admin_users where id = auth.uid()))
  with check (exists (select 1 from public.admin_users where id = auth.uid()));

create policy "Admins read admin users"
  on public.admin_users for select
  using (id = auth.uid());

create or replace function public.create_order(order_payload jsonb, item_payload jsonb)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  new_order_id uuid;
  item jsonb;
  item_product_id uuid;
  calculated_total numeric(10, 2) := 0;
begin
  if jsonb_typeof(item_payload) <> 'array' or jsonb_array_length(item_payload) = 0 then
    raise exception 'Order must include at least one item.';
  end if;

  if nullif(trim(order_payload->>'customer_name'), '') is null then
    raise exception 'Customer name is required.';
  end if;

  if nullif(trim(order_payload->>'phone'), '') is null then
    raise exception 'Phone number is required.';
  end if;

  if nullif(trim(order_payload->>'address'), '') is null then
    raise exception 'Delivery address is required.';
  end if;

  for item in select value from jsonb_array_elements(item_payload)
  loop
    if coalesce((item->>'quantity')::integer, 0) < 1 then
      raise exception 'Order item quantity must be greater than zero.';
    end if;

    if coalesce((item->>'price')::numeric, -1) < 0 then
      raise exception 'Order item price cannot be negative.';
    end if;

    calculated_total := calculated_total + ((item->>'quantity')::integer * (item->>'price')::numeric);
  end loop;

  insert into public.orders (customer_name, phone, email, address, notes, total, status)
  values (
    trim(order_payload->>'customer_name'),
    trim(order_payload->>'phone'),
    nullif(trim(coalesce(order_payload->>'email', '')), ''),
    trim(order_payload->>'address'),
    nullif(trim(coalesce(order_payload->>'notes', '')), ''),
    calculated_total,
    'pending'
  )
  returning id into new_order_id;

  for item in select value from jsonb_array_elements(item_payload)
  loop
    item_product_id := null;

    if coalesce(item->>'product_id', '') ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$' then
      item_product_id := (item->>'product_id')::uuid;
    end if;

    insert into public.order_items (order_id, product_id, product_name, quantity, price)
    values (
      new_order_id,
      item_product_id,
      trim(item->>'product_name'),
      (item->>'quantity')::integer,
      (item->>'price')::numeric
    );
  end loop;

  return new_order_id;
end;
$$;

grant execute on function public.create_order(jsonb, jsonb) to anon, authenticated;

insert into public.products (name, slug, price, short_description, description, images, stock, is_featured, is_active)
values
  (
    'TrustWave Smart Watch',
    'trustwave-smart-watch',
    3490,
    'A reliable daily smartwatch with health tracking and long battery life.',
    'Stay connected with a crisp display, heart-rate tracking, sleep insights, call alerts, and up to seven days of battery life.',
    array[
      'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1585386959984-a41552231658?auto=format&fit=crop&w=1200&q=80'
    ],
    12,
    true,
    true
  ),
  (
    'Premium Wireless Earbuds',
    'premium-wireless-earbuds',
    2190,
    'Clear calls, rich sound, compact case, and comfortable all-day fit.',
    'Balanced sound, touch controls, low-latency mode, and a compact charging case for daily use.',
    array[
      'https://images.unsplash.com/photo-1585386959984-a41552231658?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80'
    ],
    18,
    true,
    true
  ),
  (
    'Comfort Running Shoes',
    'comfort-running-shoes',
    2990,
    'Lightweight everyday shoes with breathable mesh and cushioned soles.',
    'A practical pair for walking, office commutes, and light workouts with breathable upper material.',
    array[
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=1200&q=80'
    ],
    9,
    true,
    true
  )
on conflict (slug) do nothing;
