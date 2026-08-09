import { Star } from 'lucide-react'
import { EmptyState } from '@components/common'
import type { ProductReviewItemData } from '../presenters'

interface ProductReviewsSectionProps {
  rating: number
  totalReviews: number
  reviews: ProductReviewItemData[]
  isLoading: boolean
}

export function ProductReviewsSection({ rating, totalReviews, reviews, isLoading }: ProductReviewsSectionProps) {
  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="font-display text-sm font-semibold text-foreground">Ratings & Reviews</h2>
        <span className="flex items-center gap-1 font-numeric text-sm font-medium text-foreground">
          <Star className="h-4 w-4 fill-warning text-warning" />
          {rating.toFixed(1)} ({totalReviews})
        </span>
      </div>

      {isLoading ? (
        <p className="text-sm text-muted-foreground">Loading reviews…</p>
      ) : reviews.length === 0 ? (
        <EmptyState title="No reviews yet" description="Be the first to review this product after your order." />
      ) : (
        <div className="flex flex-col divide-y divide-border">
          {reviews.map((review) => (
            <div key={review.id} className="py-3 first:pt-0 last:pb-0">
              <div className="flex items-center justify-between">
                <p className="font-display text-sm font-semibold text-foreground">{review.customerName}</p>
                <span className="text-xs text-muted-foreground">{review.timeLabel}</span>
              </div>
              <div className="mt-0.5 flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={i < review.rating ? 'h-3.5 w-3.5 fill-warning text-warning' : 'h-3.5 w-3.5 text-border'}
                  />
                ))}
              </div>
              <p className="mt-1 text-sm text-foreground">{review.comment}</p>
              {review.images.length > 0 && (
                <div className="mt-2 flex gap-2">
                  {review.images.map((image, i) => (
                    <img key={i} src={image} alt="" className="h-14 w-14 rounded-lg object-cover" />
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
