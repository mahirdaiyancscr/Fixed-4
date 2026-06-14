import { Link } from 'react-router-dom';
import { Eye, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../lib/format';
import type { Product } from '../types';

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <article className="group overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
      <Link to={`/products/${product.slug}`} className="block aspect-[4/3] overflow-hidden bg-slate-100">
        <img
          src={product.images[0]}
          alt={product.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </Link>
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-black leading-tight">{product.name}</h3>
          <p className="shrink-0 font-black text-trust">{formatPrice(product.price)}</p>
        </div>
        <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-600">{product.short_description}</p>
        <div className="mt-5 grid grid-cols-2 gap-2">
          <Link className="btn-secondary justify-center" to={`/products/${product.slug}`}>
            <Eye size={17} /> Details
          </Link>
          <button className="btn-primary justify-center" onClick={() => addItem(product)}>
            <ShoppingCart size={17} /> Add
          </button>
        </div>
      </div>
    </article>
  );
}
