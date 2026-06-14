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

do $$
begin
  alter publication supabase_realtime add table public.orders;
exception
  when duplicate_object then null;
end $$;

do $$
begin
  alter publication supabase_realtime add table public.order_items;
exception
  when duplicate_object then null;
end $$;
