import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../lib/format';

export function CartPage() {
  const { items, updateQuantity, removeItem, subtotal } = useCart();

  if (items.length === 0) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-3xl font-black">Your cart is empty</h1>
        <p className="mt-3 text-slate-600">Add a product to continue checkout.</p>
        <Link className="btn-primary mt-6 justify-center" to="/products">Browse Products</Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-black">Shopping cart</h1>
      <div className="mt-6 overflow-hidden rounded-md border border-slate-200 bg-white">
        {items.map((item) => (
          <div key={item.product.id} className="grid gap-4 border-b border-slate-200 p-4 sm:grid-cols-[72px_1fr_auto] sm:items-center">
            <img className="h-18 w-18 rounded-md object-cover" src={item.product.images[0]} alt={item.product.name} />
            <div>
              <h2 className="font-black">{item.product.name}</h2>
              <p className="text-sm text-slate-600">{formatPrice(item.product.price)}</p>
            </div>
            <div className="flex items-center gap-2">
              <button className="icon-btn" onClick={() => updateQuantity(item.product.id, item.quantity - 1)}><Minus size={16} /></button>
              <span className="w-8 text-center font-bold">{item.quantity}</span>
              <button className="icon-btn" onClick={() => updateQuantity(item.product.id, item.quantity + 1)}><Plus size={16} /></button>
              <button className="icon-btn text-red-600" onClick={() => removeItem(item.product.id)}><Trash2 size={16} /></button>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 rounded-md bg-white p-5 shadow-sm">
        <div className="flex justify-between text-xl font-black">
          <span>Total</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <Link className="btn-primary mt-5 w-full justify-center py-3" to="/checkout">Proceed to Checkout</Link>
      </div>
    </section>
  );
}
