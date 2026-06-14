import { useEffect, useState } from 'react';
import { Check, Trash2 } from 'lucide-react';
import { ReviewStars } from '../../components/ReviewStars';
import { hasSupabaseConfig, supabase } from '../../lib/supabase';
import type { Review } from '../../types';

export function AdminReviews() {
  const [reviews, setReviews] = useState<Review[]>([]);

  async function loadReviews() {
    if (!hasSupabaseConfig) return;
    const { data } = await supabase
      .from('reviews')
      .select('*, products(name, slug)')
      .order('created_at', { ascending: false });
    setReviews(data || []);
  }

  async function approveReview(id: string) {
    await supabase.from('reviews').update({ is_approved: true }).eq('id', id);
    loadReviews();
  }

  async function deleteReview(id: string) {
    await supabase.from('reviews').delete().eq('id', id);
    loadReviews();
  }

  useEffect(() => {
    loadReviews();
  }, []);

  return (
    <section className="p-5 sm:p-8">
      <h1 className="text-3xl font-black">Customer reviews</h1>
      <div className="mt-6 grid gap-4">
        {reviews.map((review) => (
          <article key={review.id} className="rounded-md border border-slate-200 bg-white p-5">
            <div className="flex flex-col justify-between gap-3 sm:flex-row">
              <div>
                <ReviewStars rating={review.rating} />
                <p className="mt-3 text-slate-700">{review.comment}</p>
                <p className="mt-3 text-sm font-bold">{review.customer_name}</p>
                <p className="text-xs text-slate-500">{review.products?.name || 'General review'}</p>
              </div>
              <div className="flex gap-2">
                {!review.is_approved && (
                  <button className="icon-btn text-trust" onClick={() => approveReview(review.id)}><Check size={16} /></button>
                )}
                <button className="icon-btn text-red-600" onClick={() => deleteReview(review.id)}><Trash2 size={16} /></button>
              </div>
            </div>
          </article>
        ))}
        {reviews.length === 0 && <p className="rounded-md bg-white p-5 text-slate-600">No reviews yet.</p>}
      </div>
    </section>
  );
}
