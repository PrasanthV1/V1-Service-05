import { Separator } from '@components/ui'
import type { OrderSummary } from '../presenters'

export function OrderSummaryCard({ summary }: { summary: OrderSummary }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <h2 className="mb-3 font-display text-sm font-semibold text-foreground">Order Summary</h2>
      <div className="flex flex-col gap-2 text-sm">
        <div className="flex justify-between text-muted-foreground">
          <span>Subtotal</span>
          <span className="font-numeric text-foreground">{summary.labels.subtotal}</span>
        </div>
        <div className="flex justify-between text-muted-foreground">
          <span>Delivery charge</span>
          <span className="font-numeric text-foreground">{summary.labels.deliveryCharge}</span>
        </div>
        <div className="flex justify-between text-muted-foreground">
          <span>Tax</span>
          <span className="font-numeric text-foreground">{summary.labels.tax}</span>
        </div>
        {summary.discountInPaise > 0 && (
          <div className="flex justify-between text-primary">
            <span>Coupon discount</span>
            <span className="font-numeric">− {summary.labels.discount}</span>
          </div>
        )}
      </div>
      <Separator className="my-3" />
      <div className="flex justify-between font-display text-base font-bold text-foreground">
        <span>Total</span>
        <span className="font-numeric">{summary.labels.total}</span>
      </div>
    </div>
  )
}
