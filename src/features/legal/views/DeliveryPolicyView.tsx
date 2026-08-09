import { LegalPageLayout } from '../components'

export function DeliveryPolicyView() {
  return (
    <LegalPageLayout title="Delivery Policy" lastUpdated="August 7, 2026">
      <p>
        V1 Service doesn't operate its own delivery fleet. Every shop decides, independently,
        whether it offers Pickup, Delivery, or both — and if it offers delivery, that delivery is
        carried out by the shop's own staff.
      </p>

      <h2 className="font-display text-base font-semibold text-foreground">Delivery charges</h2>
      <p>
        Delivery charges are set entirely by the individual shop and belong 100% to that shop —
        V1 Service never adds, changes, or takes a share of a delivery fee. You'll always see the
        exact charge on the Shop Page and again at Checkout before you pay.
      </p>

      <h2 className="font-display text-base font-semibold text-foreground">Delivery radius</h2>
      <p>
        Each shop sets its own delivery radius. If you're outside a shop's delivery area, only
        Pickup will be available for that shop, if the shop supports it.
      </p>

      <h2 className="font-display text-base font-semibold text-foreground">Delivery time estimates</h2>
      <p>
        Estimated delivery times shown in the app are approximate, based on distance from the
        shop, and aren't a guarantee. Actual times can vary with traffic, order volume, and item
        availability.
      </p>

      <h2 className="font-display text-base font-semibold text-foreground">Store pickup</h2>
      <p>
        For pickup orders, you'll get a notification and a 4-digit code once your order is ready.
        Show this code to the shop staff to collect your order — this keeps handovers quick and
        confirms the right person is receiving the order.
      </p>

      <h2 className="font-display text-base font-semibold text-foreground">Minimum order value</h2>
      <p>
        Some shops set a minimum order value for delivery. If your cart is below that amount, the
        app will let you know how much more to add before you can check out with delivery
        selected.
      </p>
    </LegalPageLayout>
  )
}
