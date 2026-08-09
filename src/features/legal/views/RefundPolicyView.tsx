import { LegalPageLayout } from '../components'

export function RefundPolicyView() {
  return (
    <LegalPageLayout title="Refund Policy" lastUpdated="August 7, 2026">
      <p>
        Because every shop on V1 Service manages its own inventory and fulfilment, refund
        eligibility depends on the shop and the reason for the refund. This page explains the
        general rules that apply across the platform.
      </p>

      <h2 className="font-display text-base font-semibold text-foreground">When you're eligible for a refund</h2>
      <ul className="flex list-disc flex-col gap-1.5 pl-5">
        <li>An order is cancelled by the shop before it's marked "Preparing."</li>
        <li>An item you paid for was missing, damaged, or substituted without your consent.</li>
        <li>An online payment was deducted but the order was never confirmed by the shop.</li>
      </ul>

      <h2 className="font-display text-base font-semibold text-foreground">How refunds are processed</h2>
      <p>
        For online payments (UPI, card, net banking), approved refunds are issued back to your
        original payment method via Razorpay, typically within 5–7 business days depending on
        your bank. For Cash on Delivery orders that are cancelled before payment, no refund is
        needed since no payment was collected.
      </p>

      <h2 className="font-display text-base font-semibold text-foreground">V Coins used on a refunded order</h2>
      <p>
        If you redeemed V Coins on an order that's later refunded, the coins are credited back to
        your wallet. Coins earned from that purchase are removed if the order is fully refunded.
      </p>

      <h2 className="font-display text-base font-semibold text-foreground">What isn't covered</h2>
      <p>
        Change-of-mind cancellations after a shop has already started preparing your order are
        handled at the shop's discretion — see our Cancellation Policy. V1 Service facilitates
        the refund process but does not independently guarantee refunds on behalf of a shop; for
        disputes, contact the shop directly through the order details, or reach out via our
        Contact Us page and we'll help mediate.
      </p>
    </LegalPageLayout>
  )
}
