import { Link, NavLink, Outlet } from 'react-router-dom';
import { Facebook, Instagram, Mail, Menu, Phone, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products' },
  { label: 'Contact', href: '/contact' },
];

export function Layout() {
  const [open, setOpen] = useState(false);
  const { itemCount } = useCart();

  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-3" aria-label="TrustWave BD home">
            <span className="grid h-10 w-10 place-items-center rounded-md bg-trust text-lg font-black text-white">
              T
            </span>
            <span>
              <span className="block text-lg font-black tracking-tight">TrustWave BD</span>
              <span className="block text-xs font-medium text-slate-500">Trusted online shopping</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-7 md:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) =>
                  `text-sm font-semibold transition hover:text-trust ${isActive ? 'text-trust' : 'text-slate-600'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link className="btn-secondary relative px-3" to="/cart" aria-label="Shopping cart">
              <ShoppingBag size={19} />
              {itemCount > 0 && (
                <span className="absolute -right-2 -top-2 grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-xs font-bold text-white">
                  {itemCount}
                </span>
              )}
            </Link>
            <button className="btn-secondary px-3 md:hidden" onClick={() => setOpen((value) => !value)}>
              {open ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>

        {open && (
          <nav className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
            {navItems.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        )}
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3 lg:px-8">
          <div>
            <p className="text-lg font-black">TrustWave BD</p>
            <p className="mt-3 max-w-sm text-sm leading-6 text-slate-600">
              A focused ecommerce store for carefully selected products, responsive customer support,
              and reliable delivery across Bangladesh.
            </p>
          </div>
          <div>
            <p className="font-bold">Contact</p>
            <div className="mt-3 space-y-2 text-sm text-slate-600">
              <p className="flex items-center gap-2"><Phone size={16} /> +880 1712-345678</p>
              <p className="flex items-center gap-2"><Mail size={16} /> hello@trustwavebd.com</p>
            </div>
          </div>
          <div>
            <p className="font-bold">Follow</p>
            <div className="mt-3 flex gap-2">
              <a className="icon-btn" href="https://facebook.com" aria-label="Facebook"><Facebook size={18} /></a>
              <a className="icon-btn" href="https://instagram.com" aria-label="Instagram"><Instagram size={18} /></a>
            </div>
            <Link className="mt-5 inline-flex text-sm font-bold text-trust" to="/admin/login">
              Admin login
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
