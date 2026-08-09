import { LegalPageLayout } from '../components'

export function CookiePolicyView() {
  return (
    <LegalPageLayout title="Cookie Policy" lastUpdated="August 7, 2026">
      <p>
        V1 Service uses a small amount of local browser storage to make the app work smoothly.
        We don't use cookies for third-party advertising or tracking.
      </p>

      <h2 className="font-display text-base font-semibold text-foreground">What we store locally</h2>
      <ul className="flex list-disc flex-col gap-1.5 pl-5">
        <li>
          <strong className="text-foreground">Your session</strong> — Firebase Authentication
          keeps you signed in, either until you sign out or, if you didn't choose "Remember me,"
          until you close the browser tab.
        </li>
        <li>
          <strong className="text-foreground">Your cart</strong> — items you've added, so they're
          still there if you close the app and come back.
        </li>
        <li>
          <strong className="text-foreground">Your theme preference</strong> — light, dark, or
          system default.
        </li>
        <li>
          <strong className="text-foreground">Notification display settings</strong> — which
          notification categories you've chosen to show or hide.
        </li>
      </ul>

      <h2 className="font-display text-base font-semibold text-foreground">Third-party storage</h2>
      <p>
        Razorpay's checkout widget may set its own cookies or local storage while processing a
        payment, governed by Razorpay's own privacy practices — V1 Service doesn't control or
        access this data.
      </p>

      <h2 className="font-display text-base font-semibold text-foreground">Managing storage</h2>
      <p>
        You can clear your browser's local storage at any time from your browser settings, which
        will sign you out and clear your saved cart. This won't affect data already saved to your
        account (like order history), since that lives on our servers, not your device.
      </p>
    </LegalPageLayout>
  )
}
