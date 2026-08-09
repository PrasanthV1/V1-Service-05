import { Link } from 'react-router-dom'
import { ROUTES } from '@config/routes'
import { LegalPageLayout } from '../components'

export function AboutView() {
  return (
    <LegalPageLayout title="About Us">
      <p>
        V1 Service connects you with grocery shops in your own neighbourhood — the kind you'd
        normally walk to — and lets you order from them online, for pickup or delivery, without
        leaving your local shopkeeper behind.
      </p>

      <p>
        We built V1 Service around one rule: the platform never takes a cut of a sale. Shop
        owners keep 100% of what they earn, including their entire delivery charge. Instead of
        commission, shops pay a small flat monthly subscription. That's the whole business model
        — no hidden percentages, no surprise deductions.
      </p>

      <h2 className="mt-2 font-display text-base font-semibold text-foreground">
        What makes us different
      </h2>
      <ul className="flex list-disc flex-col gap-1.5 pl-5">
        <li>Zero commission on every order, always.</li>
        <li>
          Every shop decides its own prices, delivery charges, working hours, and whether it
          accepts Cash on Delivery — we never override a shop owner's decisions.
        </li>
        <li>
          No delivery-partner fleet. Shops that offer delivery use their own staff, so the person
          bringing your order actually works for the shop you ordered from.
        </li>
        <li>
          Store pickup is verified with a simple 4-digit code, so handovers are quick and
          accountable on both sides.
        </li>
      </ul>

      <h2 className="mt-2 font-display text-base font-semibold text-foreground">Who we are</h2>
      <p>
        V1 Service is run by a small team that believes local grocery shops deserve modern,
        easy-to-use tools without being squeezed by commission-heavy marketplaces. We're just
        getting started, and we're building this with real feedback from the shops and customers
        using it every day.
      </p>

      <p>
        Have a question we haven't answered here? Visit our{' '}
        <Link to={ROUTES.legal.contact} className="text-primary hover:underline">
          Contact Us
        </Link>{' '}
        page — we read every message.
      </p>
    </LegalPageLayout>
  )
}
