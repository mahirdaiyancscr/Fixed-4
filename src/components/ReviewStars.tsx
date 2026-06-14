import { Star } from 'lucide-react';

export function ReviewStars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1 text-gold" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((value) => (
        <Star key={value} size={16} fill={value <= rating ? 'currentColor' : 'none'} />
      ))}
    </div>
  );
}
