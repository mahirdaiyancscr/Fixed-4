import { useEffect, useState } from 'react';
import { fallbackProducts } from '../data/fallback';
import { hasSupabaseConfig, supabase } from '../lib/supabase';
import type { Product } from '../types';

export function useProducts(options?: { featured?: boolean }) {
  const [products, setProducts] = useState<Product[]>(fallbackProducts);
  const [loading, setLoading] = useState(hasSupabaseConfig);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadProducts() {
      if (!hasSupabaseConfig) return;

      setLoading(true);
      let query = supabase
        .from('products')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: false });

      if (options?.featured) {
        query = query.eq('is_featured', true);
      }

      const { data, error: requestError } = await query;

      if (requestError) {
        setError(requestError.message);
      } else {
        setProducts(data || []);
      }

      setLoading(false);
    }

    loadProducts();
  }, [options?.featured]);

  return { products, loading, error };
}

export function useProduct(slug: string | undefined) {
  const fallbackProduct = fallbackProducts.find((product) => product.slug === slug) || null;
  const [product, setProduct] = useState<Product | null>(fallbackProduct);
  const [loading, setLoading] = useState(hasSupabaseConfig);

  useEffect(() => {
    async function loadProduct() {
      if (!slug || !hasSupabaseConfig) return;

      setLoading(true);
      const { data } = await supabase.from('products').select('*').eq('slug', slug).single();
      setProduct(data || null);
      setLoading(false);
    }

    loadProduct();
  }, [slug]);

  return { product, loading };
}
