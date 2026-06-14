import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Boxes, LayoutDashboard, LogOut, MessageSquare, ReceiptText } from 'lucide-react';
import { supabase } from '../../lib/supabase';

const links = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/products', label: 'Products', icon: Boxes },
  { href: '/admin/orders', label: 'Orders', icon: ReceiptText },
  { href: '/admin/reviews', label: 'Reviews', icon: MessageSquare },
];

export function AdminLayout() {
  const navigate = useNavigate();

  async function logout() {
    await supabase.auth.signOut();
    navigate('/admin/login');
  }

  return (
    <div className="min-h-screen bg-paper">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-slate-200 bg-white p-5 md:block">
        <p className="text-xl font-black">TrustWave Admin</p>
        <nav className="mt-8 grid gap-2">
          {links.map((link) => (
            <NavLink
              key={link.href}
              to={link.href}
              end={link.href === '/admin'}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-md px-3 py-3 text-sm font-bold ${isActive ? 'bg-trust text-white' : 'text-slate-600 hover:bg-slate-50'}`
              }
            >
              <link.icon size={18} /> {link.label}
            </NavLink>
          ))}
        </nav>
        <button className="btn-secondary mt-8 w-full justify-center" onClick={logout}>
          <LogOut size={17} /> Logout
        </button>
      </aside>
      <main className="md:pl-64">
        <div className="border-b border-slate-200 bg-white p-4 md:hidden">
          <div className="flex flex-wrap gap-2">
            {links.map((link) => (
              <NavLink key={link.href} to={link.href} className="btn-secondary text-xs">
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>
        <Outlet />
      </main>
    </div>
  );
}
