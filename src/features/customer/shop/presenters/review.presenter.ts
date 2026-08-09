import type { ShopReview } from '@types'
import { formatRelativeTime } from '@lib/format'

export interface ReviewItemData {
  id: string
  customerName: string
  customerPhotoUrl: string | null
  rating: 1 | 2 | 3 | 4 | 5
  comment: string
  sellerReply: string | null
  timeLabel: string
}

export function mapReviewToItemData(review: ShopReview): ReviewItemData {
  return {
    id: review.id,
    customerName: review.customerName,
    customerPhotoUrl: review.customerPhotoUrl,
    rating: review.rating,
    comment: review.comment,
    sellerReply: review.sellerReply,
    timeLabel: formatRelativeTime(review.createdAt),
  }
}
