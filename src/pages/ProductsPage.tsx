import { ProductCard } from '../components/ProductCard';
import { SectionHeader } from '../components/SectionHeader';
import { useProducts } from '../hooks/useProducts';

export function ProductsPage() {
  const { products, loading, error } = useProducts();

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Catalog"
        title="All TrustWave BD products"
        text="Simple product choices with transparent pricing and product details before checkout."
      />
      {error && <p className="mb-6 rounded-md bg-red-50 p-4 text-sm text-red-700">{error}</p>}
      {loading ? (
        <p className="text-center text-slate-600">Loading products...</p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
