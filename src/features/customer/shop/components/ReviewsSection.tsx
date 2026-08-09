import { Star } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@components/ui'
import { EmptyState } from '@components/common'
import type { ShopHeaderData, ReviewItemData } from '../presenters'

function RatingBreakdownBars({ breakdown }: { breakdown: ShopHeaderData['ratingBreakdown'] }) {
  return (
    <div className="flex flex-col gap-1.5">
      {breakdown.map(({ star, percent, count }) => (
        <div key={star} className="flex items-center gap-2 text-xs">
          <span className="w-8 shrink-0 text-muted-foreground">{star}★</span>
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-secondary">
            <div className="h-full rounded-full bg-warning" style={{ width: `${percent}%` }} />
          </div>
          <span className="w-8 shrink-0 text-right font-numeric text-muted-foreground">{count}</span>
        </div>
      ))}
    </div>
  )
}

function ReviewCard({ review }: { review: ReviewItemData }) {
  return (
    <div className="flex gap-3 border-b border-border py-4 last:border-b-0">
      <Avatar>
        <AvatarImage src={review.customerPhotoUrl ?? undefined} alt="" />
        <AvatarFallback>{review.customerName.charAt(0).toUpperCase()}</AvatarFallback>
      </Avatar>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <p className="font-display text-sm font-semibold text-foreground">{review.customerName}</p>
          <span className="shrink-0 text-xs text-muted-foreground">{review.timeLabel}</span>
        </div>
        <div className="mt-0.5 flex items-center gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={i < review.rating ? 'h-3.5 w-3.5 fill-warning text-warning' : 'h-3.5 w-3.5 text-border'}
            />
          ))}
        </div>
        <p className="mt-1.5 text-sm text-foreground">{review.comment}</p>
        {review.sellerReply && (
          <div className="mt-2 rounded-xl bg-secondary px-3 py-2 text-xs text-muted-foreground">
            <span className="font-semibold text-foreground">Shop reply: </span>
            {review.sellerReply}
          </div>
        )}
      </div>
    </div>
  )
}

interface ReviewsSectionProps {
  shop: ShopHeaderData
  reviews: ReviewItemData[]
  isLoading: boolean
}

export function ReviewsSection({ shop, reviews, isLoading }: ReviewsSectionProps) {
  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <h2 className="mb-3 font-display text-sm font-semibold text-foreground">Ratings & Reviews</h2>

      <div className="mb-4 flex items-center gap-4">
        <div className="text-center">
          <p className="font-numeric text-3xl font-bold text-foreground">{shop.rating.toFixed(1)}</p>
          <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={i < Math.round(shop.rating) ? 'h-3.5 w-3.5 fill-warning text-warning' : 'h-3.5 w-3.5 text-border'}
              />
            ))}
          </div>
          <p className="mt-0.5 text-xs text-muted-foreground">{shop.totalReviews} reviews</p>
        </div>
        <div className="flex-1">
          <RatingBreakdownBars breakdown={shop.ratingBreakdown} />
        </div>
      </div>

      {isLoading ? (
        <p className="text-sm text-muted-foreground">Loading reviews…</p>
      ) : reviews.length === 0 ? (
        <EmptyState title="No reviews yet" description="Be the first to review this shop after your order." />
      ) : (
        <div>
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      )}
    </div>
  )
}
