import { useState } from 'react'
import { Star, Send } from 'lucide-react'
import { Button } from '@components/ui'
import { formatRelativeTime } from '@lib/format'
import type { ShopReview } from '@types'

interface SellerReviewItemProps {
  review: ShopReview
  onReply: (replyText: string) => Promise<void>
}

export function SellerReviewItem({ review, onReply }: SellerReviewItemProps) {
  const [draft, setDraft] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit() {
    if (!draft.trim()) return
    setIsSubmitting(true)
    try {
      await onReply(draft.trim())
      setDraft('')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="border-b border-border py-4 last:border-b-0">
      <div className="flex items-center justify-between">
        <p className="font-display text-sm font-semibold text-foreground">{review.customerName}</p>
        <span className="text-xs text-muted-foreground">{formatRelativeTime(review.createdAt)}</span>
      </div>
      <div className="mt-0.5 flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className={i < review.rating ? 'h-3.5 w-3.5 fill-warning text-warning' : 'h-3.5 w-3.5 text-border'} />
        ))}
      </div>
      <p className="mt-1.5 text-sm text-foreground">{review.comment}</p>

      {review.sellerReply ? (
        <div className="mt-2 rounded-xl bg-secondary px-3 py-2 text-xs text-muted-foreground">
          <span className="font-semibold text-foreground">Your reply: </span>
          {review.sellerReply}
        </div>
      ) : (
        <div className="mt-2 flex gap-2">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Write a reply…"
            className="h-9 flex-1 rounded-lg border border-input bg-surface px-3 text-xs text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          <Button size="sm" variant="outline" onClick={handleSubmit} isLoading={isSubmitting} disabled={!draft.trim()}>
            <Send className="h-3.5 w-3.5" />
          </Button>
        </div>
      )}
    </div>
  )
}
