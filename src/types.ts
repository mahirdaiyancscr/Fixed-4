export type Product = {
  id: string;
  name: string;
  slug: string;
  price: number;
  short_description: string;
  description: string;
  images: string[];
  stock: number;
  is_featured: boolean;
  is_active: boolean;
  created_at: string;
};

export type Review = {
  id: string;
  product_id: string | null;
  customer_name: string;
  rating: number;
  comment: string;
  is_approved: boolean;
  created_at: string;
  products?: Pick<Product, 'name' | 'slug'> | null;
};

export type Order = {
  id: string;
  customer_name: string;
  phone: string;
  email: string | null;
  address: string;
  notes: string | null;
  total: number;
  status: 'pending' | 'confirmed' | 'delivered' | 'cancelled';
  created_at: string;
  order_items?: OrderItem[];
};

export type OrderItem = {
  id: string;
  order_id: string;
  product_id: string;
  product_name: string;
  quantity: number;
  price: number;
};

export type CartItem = {
  product: Product;
  quantity: number;
};
