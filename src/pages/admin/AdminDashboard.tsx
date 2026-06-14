import { Boxes, MessageSquare, ReceiptText } from 'lucide-react';

const stats = [
  { label: 'Products', value: 'Manage', icon: Boxes },
  { label: 'Orders', value: 'Track', icon: ReceiptText },
  { label: 'Reviews', value: 'Approve', icon: MessageSquare },
];

export function AdminDashboard() {
  return (
    <section className="p-5 sm:p-8">
      <h1 className="text-3xl font-black">Dashboard</h1>
      <p className="mt-2 text-slate-600">Manage products, customer orders, and customer reviews.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-md border border-slate-200 bg-white p-5">
            <stat.icon className="text-trust" />
            <p className="mt-4 text-2xl font-black">{stat.value}</p>
            <p className="text-sm font-semibold text-slate-500">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
