import type { Product, Review } from '../types';

const productImages = [
  'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1585386959984-a41552231658?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=1200&q=80',
];

export const fallbackProducts: Product[] = [
  {
    id: 'demo-1',
    name: 'TrustWave Smart Watch',
    slug: 'trustwave-smart-watch',
    price: 3490,
    short_description: 'A reliable daily smartwatch with health tracking and long battery life.',
    description:
      'Stay connected with a crisp display, heart-rate tracking, sleep insights, call alerts, and up to seven days of battery life. Built for customers who want dependable features without overpaying.',
    images: [productImages[0], productImages[1]],
    stock: 12,
    is_featured: true,
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: 'demo-2',
    name: 'Premium Wireless Earbuds',
    slug: 'premium-wireless-earbuds',
    price: 2190,
    short_description: 'Clear calls, rich sound, compact case, and comfortable all-day fit.',
    description:
      'These earbuds are tuned for clean vocals and balanced bass, with touch controls, low-latency mode, and a pocket-friendly charging case for daily travel.',
    images: [productImages[1], productImages[2]],
    stock: 18,
    is_featured: true,
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: 'demo-3',
    name: 'Comfort Running Shoes',
    slug: 'comfort-running-shoes',
    price: 2990,
    short_description: 'Lightweight everyday shoes with breathable mesh and cushioned soles.',
    description:
      'A practical pair for walking, office commutes, and light workouts. The breathable upper and cushioned sole help keep your feet comfortable throughout the day.',
    images: [productImages[2], productImages[3]],
    stock: 9,
    is_featured: true,
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: 'demo-4',
    name: 'Daily Care Gift Set',
    slug: 'daily-care-gift-set',
    price: 1590,
    short_description: 'A polished personal-care bundle packed for gifting.',
    description:
      'A simple, useful gift set with carefully selected everyday care items. Ideal for birthdays, office gifts, and thoughtful family purchases.',
    images: [productImages[3], productImages[0]],
    stock: 15,
    is_featured: false,
    is_active: true,
    created_at: new Date().toISOString(),
  },
];

export const fallbackReviews: Review[] = [
  {
    id: 'review-1',
    product_id: 'demo-1',
    customer_name: 'Nusrat Jahan',
    rating: 5,
    comment: 'Fast delivery and the product quality felt exactly as promised.',
    is_approved: true,
    created_at: new Date().toISOString(),
  },
  {
    id: 'review-2',
    product_id: 'demo-2',
    customer_name: 'Arif Rahman',
    rating: 5,
    comment: 'Clean packaging, good support, and very smooth checkout experience.',
    is_approved: true,
    created_at: new Date().toISOString(),
  },
  {
    id: 'review-3',
    product_id: 'demo-3',
    customer_name: 'Maliha Islam',
    rating: 4,
    comment: 'Comfortable product and the team confirmed my order quickly.',
    is_approved: true,
    created_at: new Date().toISOString(),
  },
];
