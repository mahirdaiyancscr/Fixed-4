import { FormEvent, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { ReviewStars } from '../components/ReviewStars';
import { useCart } from '../context/CartContext';
import { useProduct } from '../hooks/useProducts';
import { useReviews } from '../hooks/useReviews';
import { formatPrice } from '../lib/format';
import { hasSupabaseConfig, supabase } from '../lib/supabase';

export function ProductDetailsPage() {
  const { slug } = useParams();
  const { product, loading } = useProduct(slug);
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const { reviews, refresh } = useReviews(product?.id);
  const [reviewStatus, setReviewStatus] = useState('');

  async function submitReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!product || !hasSupabaseConfig) {
      setReviewStatus('Connect Supabase to save customer reviews.');
      return;
    }

    const form = new FormData(event.currentTarget);
    const { error } = await supabase.from('reviews').insert({
      product_id: product.id,
      customer_name: String(form.get('customer_name')),
      rating: Number(form.get('rating')),
      comment: String(form.get('comment')),
      is_approved: false,
    });

    setReviewStatus(error ? error.message : 'Thank you. Your review is waiting for approval.');
    if (!error) {
      event.currentTarget.reset();
      refresh();
    }
  }

  if (loading) return <div className="mx-auto max-w-7xl px-4 py-12">Loading product...</div>;
  if (!product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center">
        <h1 className="text-3xl font-black">Product not found</h1>
        <Link className="mt-5 inline-flex text-trust font-bold" to="/products">Back to products</Link>
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <img
            src={product.images[activeImage]}
            alt={product.name}
            className="aspect-square w-full rounded-md object-cover shadow-soft"
          />
          <div className="mt-4 grid grid-cols-4 gap-3">
            {product.images.map((image, index) => (
              <button
                key={image}
                className={`aspect-square overflow-hidden rounded-md border-2 ${activeImage === index ? 'border-trust' : 'border-transparent'}`}
                onClick={() => setActiveImage(index)}
              >
                <img src={image} alt={`${product.name} ${index + 1}`} className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm font-black uppercase tracking-[0.18em] text-trust">Product details</p>
          <h1 className="mt-3 text-4xl font-black tracking-tight">{product.name}</h1>
          <p className="mt-4 text-3xl font-black text-trust">{formatPrice(product.price)}</p>
          <p className="mt-6 text-lg leading-8 text-slate-600">{product.description}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <label className="flex items-center gap-3 rounded-md border border-slate-200 bg-white px-4 py-3 font-bold">
              Qty
              <input
                className="w-16 rounded-md border border-slate-200 px-2 py-1"
                min="1"
                type="number"
                value={quantity}
                onChange={(event) => setQuantity(Number(event.target.value))}
              />
            </label>
            <button className="btn-primary px-6 py-3" onClick={() => addItem(product, quantity)}>
              <ShoppingCart size={18} /> Add to Cart
            </button>
          </div>
        </div>
      </div>

      <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_0.8fr]">
        <div>
          <h2 className="text-2xl font-black">Customer reviews</h2>
          <div className="mt-5 grid gap-4">
            {reviews.length === 0 && <p className="text-slate-600">No reviews yet.</p>}
            {reviews.map((review) => (
              <article key={review.id} className="rounded-md border border-slate-200 bg-white p-5">
                <ReviewStars rating={review.rating} />
                <p className="mt-3 text-slate-700">{review.comment}</p>
                <p className="mt-3 text-sm font-bold">{review.customer_name}</p>
              </article>
            ))}
          </div>
        </div>
        <form className="rounded-md border border-slate-200 bg-white p-5" onSubmit={submitReview}>
          <h3 className="text-xl font-black">Write a review</h3>
          <input className="field mt-4" name="customer_name" placeholder="Your name" required />
          <select className="field mt-3" name="rating" defaultValue="5">
            <option value="5">5 stars</option>
            <option value="4">4 stars</option>
            <option value="3">3 stars</option>
            <option value="2">2 stars</option>
            <option value="1">1 star</option>
          </select>
          <textarea className="field mt-3 min-h-28" name="comment" placeholder="Your review" required />
          <button className="btn-primary mt-4 w-full justify-center" type="submit">Submit Review</button>
          {reviewStatus && <p className="mt-3 text-sm text-slate-600">{reviewStatus}</p>}
        </form>
      </div>
    </section>
  );
}
