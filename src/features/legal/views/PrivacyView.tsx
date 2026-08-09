import { LegalPageLayout } from '../components'

export function PrivacyView() {
  return (
    <LegalPageLayout title="Privacy Policy" lastUpdated="August 7, 2026">
      <p>
        This policy explains what information V1 Service collects, why, and how it's used. We
        collect only what's needed to run the marketplace — nothing is sold to third parties.
      </p>

      <h2 className="font-display text-base font-semibold text-foreground">Information we collect</h2>
      <ul className="flex list-disc flex-col gap-1.5 pl-5">
        <li>
          <strong className="text-foreground">Account details</strong> — name, email, phone
          number, and password (handled by Firebase Authentication; we never see or store your
          raw password).
        </li>
        <li>
          <strong className="text-foreground">Order information</strong> — items purchased,
          delivery address, payment method, and order status history.
        </li>
        <li>
          <strong className="text-foreground">Location</strong> — only if you grant permission,
          used to show nearby shops and estimate delivery distance. You can deny this and still
          use the app by browsing shops manually.
        </li>
        <li>
          <strong className="text-foreground">Payment information</strong> — processed directly
          by Razorpay; V1 Service does not store your card, UPI, or bank details.
        </li>
        <li>
          <strong className="text-foreground">Shop data</strong> (sellers only) — shop address,
          business hours, product catalog, and subscription/billing history.
        </li>
      </ul>

      <h2 className="font-display text-base font-semibold text-foreground">How we use it</h2>
      <p>
        Your information is used to process orders, show you relevant shops and products,
        calculate delivery charges and ETAs, send order status notifications, and — for
        sellers — manage your subscription and shop listing. We do not use your data to sell
        targeted advertising, and V1 Service does not display third-party ads.
      </p>

      <h2 className="font-display text-base font-semibold text-foreground">Who can see your data</h2>
      <p>
        A shop only sees the details of orders placed with that specific shop (your name, phone,
        delivery address for that order, and what you bought) — never your order history with
        other shops. We use Google Firebase for authentication, database, and file storage, and
        Razorpay for payment processing; both act as data processors under their own security
        commitments.
      </p>

      <h2 className="font-display text-base font-semibold text-foreground">Your choices</h2>
      <ul className="flex list-disc flex-col gap-1.5 pl-5">
        <li>You can edit or delete saved addresses at any time from Checkout.</li>
        <li>You can request account deletion by contacting support.</li>
        <li>Location permission can be revoked at any time from your browser or device settings.</li>
      </ul>

      <h2 className="font-display text-base font-semibold text-foreground">Contact</h2>
      <p>
        Questions about this policy can be sent through our Contact Us page.
      </p>
    </LegalPageLayout>
  )
}
