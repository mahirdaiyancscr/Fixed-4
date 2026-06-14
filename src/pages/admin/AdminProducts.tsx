import { FormEvent, useEffect, useState } from 'react';
import { Edit, Save, Trash2, X } from 'lucide-react';
import { formatPrice, toSlug } from '../../lib/format';
import { hasSupabaseConfig, supabase } from '../../lib/supabase';
import type { Product } from '../../types';

const emptyForm = {
  name: '',
  price: '',
  short_description: '',
  description: '',
  images: '',
  stock: '0',
  is_featured: false,
  is_active: true,
};

export function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [editing, setEditing] = useState<Product | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState('');

  async function loadProducts() {
    if (!hasSupabaseConfig) return;
    const { data } = await supabase.from('products').select('*').order('created_at', { ascending: false });
    setProducts(data || []);
  }

  useEffect(() => {
    loadProducts();
  }, []);

  function startEdit(product: Product) {
    setEditing(product);
    setForm({
      name: product.name,
      price: String(product.price),
      short_description: product.short_description,
      description: product.description,
      images: product.images.join(', '),
      stock: String(product.stock),
      is_featured: product.is_featured,
      is_active: product.is_active,
    });
  }

  async function saveProduct(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!hasSupabaseConfig) {
      setMessage('Connect Supabase to manage products.');
      return;
    }

    const payload = {
      name: form.name,
      slug: toSlug(form.name),
      price: Number(form.price),
      short_description: form.short_description,
      description: form.description,
      images: form.images.split(',').map((image) => image.trim()).filter(Boolean),
      stock: Number(form.stock),
      is_featured: form.is_featured,
      is_active: form.is_active,
    };

    const response = editing
      ? await supabase.from('products').update(payload).eq('id', editing.id)
      : await supabase.from('products').insert(payload);

    if (response.error) {
      setMessage(response.error.message);
      return;
    }

    setMessage(editing ? 'Product updated.' : 'Product added.');
    setEditing(null);
    setForm(emptyForm);
    loadProducts();
  }

  async function deleteProduct(id: string) {
    if (!hasSupabaseConfig || !confirm('Delete this product?')) return;
    await supabase.from('products').delete().eq('id', id);
    loadProducts();
  }

  return (
    <section className="grid gap-6 p-5 sm:p-8 xl:grid-cols-[420px_1fr]">
      <form className="h-fit rounded-md border border-slate-200 bg-white p-5" onSubmit={saveProduct}>
        <h1 className="text-2xl font-black">{editing ? 'Edit product' : 'Add product'}</h1>
        <input className="field mt-5" placeholder="Product name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        <input className="field mt-3" type="number" placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
        <input className="field mt-3" placeholder="Short description" value={form.short_description} onChange={(e) => setForm({ ...form, short_description: e.target.value })} required />
        <textarea className="field mt-3 min-h-28" placeholder="Full description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
        <textarea className="field mt-3 min-h-24" placeholder="Image URLs, comma separated" value={form.images} onChange={(e) => setForm({ ...form, images: e.target.value })} required />
        <input className="field mt-3" type="number" placeholder="Stock" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
        <label className="mt-4 flex items-center gap-2 text-sm font-bold">
          <input type="checkbox" checked={form.is_featured} onChange={(e) => setForm({ ...form, is_featured: e.target.checked })} />
          Featured product
        </label>
        <label className="mt-2 flex items-center gap-2 text-sm font-bold">
          <input type="checkbox" checked={form.is_active} onChange={(e) => setForm({ ...form, is_active: e.target.checked })} />
          Active product
        </label>
        <div className="mt-5 flex gap-2">
          <button className="btn-primary" type="submit"><Save size={17} /> Save</button>
          {editing && (
            <button className="btn-secondary" type="button" onClick={() => { setEditing(null); setForm(emptyForm); }}>
              <X size={17} /> Cancel
            </button>
          )}
        </div>
        {message && <p className="mt-3 text-sm text-slate-600">{message}</p>}
      </form>

      <div className="rounded-md border border-slate-200 bg-white">
        <div className="border-b border-slate-200 p-5">
          <h2 className="text-2xl font-black">Products</h2>
        </div>
        <div className="divide-y divide-slate-200">
          {products.map((product) => (
            <div key={product.id} className="grid gap-4 p-4 sm:grid-cols-[70px_1fr_auto] sm:items-center">
              <img className="h-16 w-16 rounded-md object-cover" src={product.images[0]} alt={product.name} />
              <div>
                <p className="font-black">{product.name}</p>
                <p className="text-sm text-slate-600">{formatPrice(product.price)} · Stock {product.stock}</p>
              </div>
              <div className="flex gap-2">
                <button className="icon-btn" onClick={() => startEdit(product)}><Edit size={16} /></button>
                <button className="icon-btn text-red-600" onClick={() => deleteProduct(product.id)}><Trash2 size={16} /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
