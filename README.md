# TrustWave BD Ecommerce

A lightweight React, TypeScript, Tailwind CSS, and Supabase ecommerce website for a small catalog of 3-5 products.

## Features

- Responsive storefront with home, products, product details, cart, checkout, reviews, and contact pages
- Supabase-powered products, orders, reviews, and admin authentication
- Admin dashboard for adding, editing, deleting products, viewing orders, updating order status, and approving reviews
- Demo product fallback when Supabase variables are not configured
- Ready for Vercel deployment

## Project Structure

```text
src/
  components/          Shared storefront and admin components
  context/             Cart state
  data/                Demo fallback data
  hooks/               Supabase data hooks
  lib/                 Supabase client and formatting helpers
  pages/               Customer pages
  pages/admin/         Admin pages
supabase/schema.sql    Database tables, policies, and starter products
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env` from `.env.example`:

```bash
cp .env.example .env
```

3. Add your Supabase project URL and anon key:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

4. Run the SQL in `supabase/schema.sql` inside the Supabase SQL editor.

5. Create an admin user in Supabase Authentication, then add that user to `admin_users`:

```sql
insert into public.admin_users (id, email, full_name)
values ('AUTH_USER_UUID', 'admin@example.com', 'TrustWave Admin');
```

6. Start the local app:

```bash
npm run dev
```

## Deployment To Vercel

1. Push the project to GitHub.
2. Import the repository in Vercel.
3. Add these environment variables in Vercel:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Use the default Vercel build settings:
   - Build command: `npm run build`
   - Output directory: `dist`
5. Deploy.

## Notes

- Public customers can read active products, submit orders, and submit reviews.
- Reviews are hidden until an admin approves them.
- Admin access is controlled by Supabase Auth plus the `admin_users` table.
- For production, replace the starter product image URLs with your own optimized product photos.
