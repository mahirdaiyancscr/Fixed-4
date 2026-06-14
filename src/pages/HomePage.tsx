import { ArrowRight, BadgeCheck, Headphones, ShieldCheck, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { ReviewStars } from '../components/ReviewStars';
import { SectionHeader } from '../components/SectionHeader';
import { useProducts } from '../hooks/useProducts';
import { useReviews } from '../hooks/useReviews';

const trustPoints = [
  { icon: ShieldCheck, label: 'Quality checked' },
  { icon: Truck, label: 'Reliable delivery' },
  { icon: Headphones, label: 'Helpful support' },
  { icon: BadgeCheck, label: 'Secure checkout' },
];

export function HomePage() {
  const { products } = useProducts({ featured: true });
  const { reviews } = useReviews();

  return (
    <>
      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:px-8 lg:py-20">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-trust">TrustWave BD</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-black tracking-tight text-ink sm:text-5xl lg:text-6xl">
              Small catalog, carefully chosen products, trusted delivery.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
              Shop a focused collection of practical products with clear pricing, responsive support,
              and an order process built for confidence.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link className="btn-primary justify-center px-6 py-3" to="/products">
                Shop Products <ArrowRight size={18} />
              </Link>
              <Link className="btn-secondary justify-center px-6 py-3" to="/contact">
                Contact Us
              </Link>
            </div>
          </div>
          <div className="relative">
            <img
              className="aspect-[5/4] w-full rounded-md object-cover shadow-soft"
              src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1400&q=80"
              alt="Customer shopping online"
            />
            <div className="absolute bottom-4 left-4 rounded-md bg-white p-4 shadow-soft">
              <p className="text-2xl font-black">3-5</p>
              <p className="text-sm font-semibold text-slate-600">curated products only</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-paper">
        <div className="mx-auto grid max-w-7xl gap-3 px-4 py-6 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {trustPoints.map((point) => (
            <div key={point.label} className="flex items-center gap-3 rounded-md bg-white p-4">
              <point.icon className="text-trust" size={22} />
              <span className="font-bold">{point.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Featured"
          title="Best picks for everyday customers"
          text="A compact selection keeps buying simple and inventory quality easier to control."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.slice(0, 3).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <SectionHeader
              eyebrow="About"
              title="Built for trust, not clutter"
              text="TrustWave BD serves shoppers who want reliable product information, quick support, and a clean purchase experience."
            />
          </div>
          <div className="grid gap-4">
            {reviews.slice(0, 3).map((review) => (
              <article key={review.id} className="rounded-md border border-slate-200 p-5">
                <ReviewStars rating={review.rating} />
                <p className="mt-3 text-slate-700">"{review.comment}"</p>
                <p className="mt-3 text-sm font-bold">{review.customer_name}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-5 px-4 py-12 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <h2 className="text-3xl font-black">Ready to place an order?</h2>
            <p className="mt-2 text-slate-300">Browse the catalog or call +880 1712-345678 for quick help.</p>
          </div>
          <Link className="btn-primary bg-white text-ink hover:bg-slate-100" to="/products">
            View Products <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
