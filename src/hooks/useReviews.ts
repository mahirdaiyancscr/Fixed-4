import { useEffect, useState } from 'react';
import { fallbackReviews } from '../data/fallback';
import { hasSupabaseConfig, supabase } from '../lib/supabase';
import type { Review } from '../types';

export function useReviews(productId?: string) {
  const initialReviews = productId
    ? fallbackReviews.filter((review) => review.product_id === productId)
    : fallbackReviews;
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [loading, setLoading] = useState(hasSupabaseConfig);

  async function loadReviews() {
    if (!hasSupabaseConfig) return;

    setLoading(true);
    let query = supabase
      .from('reviews')
      .select('*, products(name, slug)')
      .eq('is_approved', true)
      .order('created_at', { ascending: false });

    if (productId) {
      query = query.eq('product_id', productId);
    }

    const { data } = await query;
    setReviews(data || []);
    setLoading(false);
  }

  useEffect(() => {
    loadReviews();
  }, [productId]);

  return { reviews, loading, refresh: loadReviews };
}
