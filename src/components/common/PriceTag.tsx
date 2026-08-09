import { cn } from '@lib/utils'
import { formatDiscountPercent, formatPaiseToRupees } from '@lib/format'

interface PriceTagProps {
  mrpInPaise: number
  sellingPriceInPaise: number
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizeMap = {
  sm: { price: 'text-sm', mrp: 'text-xs' },
  md: { price: 'text-base', mrp: 'text-sm' },
  lg: { price: 'text-2xl', mrp: 'text-base' },
} as const

/**
 * Signature price treatment used everywhere money is shown to a
 * customer: selling price in mono/tabular figures, MRP struck through
 * next to it when discounted, and the discount badge in Papaya.
 */
export function PriceTag({ mrpInPaise, sellingPriceInPaise, size = 'md', className }: PriceTagProps) {
  const isOnOffer = sellingPriceInPaise < mrpInPaise
  const discountPercent = formatDiscountPercent(mrpInPaise, sellingPriceInPaise)
  const s = sizeMap[size]

  return (
    <div className={cn('flex flex-wrap items-baseline gap-2', className)}>
      <span className={cn('font-numeric font-semibold text-foreground', s.price)}>
        {formatPaiseToRupees(sellingPriceInPaise)}
      </span>
      {isOnOffer && (
        <>
          <span className={cn('font-numeric text-muted-foreground line-through', s.mrp)}>
            {formatPaiseToRupees(mrpInPaise)}
          </span>
          <span className="rounded-full bg-accent/10 px-2 py-0.5 text-xs font-semibold font-display text-accent">
            {discountPercent}% off
          </span>
        </>
      )}
    </div>
  )
}
