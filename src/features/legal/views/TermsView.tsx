import { LegalPageLayout } from '../components'

export function TermsView() {
  return (
    <LegalPageLayout title="Terms & Conditions" lastUpdated="August 7, 2026">
      <p>
        By creating an account or using V1 Service, you agree to these terms. Please read them
        alongside our Privacy Policy, Refund Policy, and Cancellation Policy.
      </p>

      <h2 className="font-display text-base font-semibold text-foreground">1. Accounts</h2>
      <p>
        V1 Service has two account types: Customer and Shop Owner (Seller). You must provide
        accurate information when registering and are responsible for keeping your login secure.
        A single email can only be registered under one role.
      </p>

      <h2 className="font-display text-base font-semibold text-foreground">2. Orders and pricing</h2>
      <p>
        Every product's price, stock, and availability is set entirely by the shop selling it.
        V1 Service does not set, inspect, or approve prices, and never takes a percentage of any
        sale — shops pay only a flat monthly subscription. Delivery charges, when applicable,
        belong entirely to the shop and are never modified by the platform.
      </p>

      <h2 className="font-display text-base font-semibold text-foreground">3. Fulfilment</h2>
      <p>
        Shops choose to offer Pickup, Delivery, or both. There is no platform-operated delivery
        fleet — deliveries are carried out by the shop's own staff. Pickup orders are verified
        using a one-time code shown in your app; you must present this code to collect your
        order.
      </p>

      <h2 className="font-display text-base font-semibold text-foreground">4. Payments</h2>
      <p>
        Online payments (UPI, cards, net banking) are processed by Razorpay. Cash on Delivery is
        available only where the individual shop has enabled it. See our Refund Policy for how
        refunds are handled.
      </p>

      <h2 className="font-display text-base font-semibold text-foreground">5. Seller subscriptions</h2>
      <p>
        Sellers access the platform via a monthly subscription (Starter, Growth, or Premium).
        Subscriptions do not renew automatically — you'll need to manually renew before your
        plan expires to keep your shop visible to customers. Subscription fees are non-refundable
        except where required by law.
      </p>

      <h2 className="font-display text-base font-semibold text-foreground">6. V Coins</h2>
      <p>
        V Coins are a loyalty reward with no cash value outside the platform. They can be earned
        through purchases, daily logins, and referrals, and redeemed for discounts at checkout,
        subject to the rates shown in the app at the time. V1 Service may adjust earning rates or
        discontinue the program with reasonable notice.
      </p>

      <h2 className="font-display text-base font-semibold text-foreground">7. Prohibited conduct</h2>
      <p>
        You may not use V1 Service to list illegal products, misrepresent a shop's identity or
        location, manipulate reviews or ratings, or attempt to circumvent the app's order or
        payment flow.
      </p>

      <h2 className="font-display text-base font-semibold text-foreground">8. Limitation of liability</h2>
      <p>
        V1 Service provides the platform connecting customers and shops but is not a party to
        the sale itself. Product quality, order accuracy, and fulfilment are the responsibility
        of the individual shop.
      </p>

      <h2 className="font-display text-base font-semibold text-foreground">9. Changes to these terms</h2>
      <p>
        We may update these terms as the platform evolves. Continued use of V1 Service after an
        update means you accept the revised terms.
      </p>
    </LegalPageLayout>
  )
}
