import { LegalPageLayout } from '../components'

export function CancellationPolicyView() {
  return (
    <LegalPageLayout title="Cancellation Policy" lastUpdated="August 7, 2026">
      <h2 className="font-display text-base font-semibold text-foreground">Customer cancellations</h2>
      <p>
        You can cancel an order for free while it's still in the <strong>Placed</strong> or{' '}
        <strong>Accepted</strong> stage. Once a shop marks your order as <strong>Preparing</strong>,
        it can no longer be cancelled from the app, since the shop has already started setting
        your items aside. If you need to cancel after that point, contact the shop directly using
        the phone number on their Shop Page.
      </p>

      <h2 className="font-display text-base font-semibold text-foreground">Shop cancellations</h2>
      <p>
        A shop may cancel an order at any point before it's marked <strong>Ready for Pickup</strong>{' '}
        or <strong>Out for Delivery</strong> — typically because an item is out of stock or the
        shop is temporarily unable to fulfil it. You'll be notified immediately, and any online
        payment is refunded in full per our Refund Policy.
      </p>

      <h2 className="font-display text-base font-semibold text-foreground">What happens to V Coins</h2>
      <p>
        If an order is cancelled before payment (Cash on Delivery) or with a full refund (online
        payment), any V Coins redeemed on that order are returned to your wallet automatically.
      </p>

      <h2 className="font-display text-base font-semibold text-foreground">Repeated cancellations</h2>
      <p>
        Shops that cancel orders excessively, or customers who repeatedly cancel after a shop has
        begun preparing an order, may be flagged for review to keep the marketplace reliable for
        everyone.
      </p>
    </LegalPageLayout>
  )
}
