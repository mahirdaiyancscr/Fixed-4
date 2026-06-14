import { useEffect, useState } from 'react';
import { formatPrice } from '../../lib/format';
import { hasSupabaseConfig, supabase } from '../../lib/supabase';
import type { Order } from '../../types';

export function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [message, setMessage] = useState('');

  async function loadOrders() {
    if (!hasSupabaseConfig) return;
    const { data, error } = await supabase
      .from('orders')
      .select('*, order_items(*)')
      .order('created_at', { ascending: false });

    if (error) {
      setMessage(error.message);
      return;
    }

    setMessage('');
    setOrders(data || []);
  }

  async function updateStatus(id: string, status: Order['status']) {
    const { error } = await supabase.from('orders').update({ status }).eq('id', id);
    if (error) {
      setMessage(error.message);
      return;
    }
    loadOrders();
  }

  useEffect(() => {
    loadOrders();

    if (!hasSupabaseConfig) return undefined;

    const channel = supabase
      .channel('admin-orders')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, loadOrders)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'order_items' }, loadOrders)
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return (
    <section className="p-5 sm:p-8">
      <h1 className="text-3xl font-black">Customer orders</h1>
      {message && <p className="mt-4 rounded-md bg-red-50 p-3 text-sm text-red-700">{message}</p>}
      <div className="mt-6 grid gap-4">
        {orders.map((order) => (
          <article key={order.id} className="rounded-md border border-slate-200 bg-white p-5">
            <div className="flex flex-col justify-between gap-3 sm:flex-row">
              <div>
                <p className="text-lg font-black">{order.customer_name}</p>
                <p className="text-sm text-slate-600">{order.phone} · {order.email || 'No email'}</p>
                <p className="mt-2 text-sm text-slate-600">{order.address}</p>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-xl font-black text-trust">{formatPrice(order.total)}</p>
                <select className="field mt-2" value={order.status} onChange={(e) => updateStatus(order.id, e.target.value as Order['status'])}>
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </div>
            <div className="mt-4 rounded-md bg-slate-50 p-3 text-sm">
              {order.order_items?.map((item) => (
                <p key={item.id}>{item.product_name} x {item.quantity} - {formatPrice(item.price)}</p>
              ))}
              {order.notes && <p className="mt-2 text-slate-600">Notes: {order.notes}</p>}
            </div>
          </article>
        ))}
        {orders.length === 0 && <p className="rounded-md bg-white p-5 text-slate-600">No orders yet.</p>}
      </div>
    </section>
  );
}
