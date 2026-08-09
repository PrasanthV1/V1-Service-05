import { LegalPageLayout, FaqAccordion, type AccordionEntry } from '../components'

const CUSTOMER_FAQS: AccordionEntry[] = [
  {
    question: 'How do I know when my order is ready?',
    answer:
      "You'll get an in-app notification every time your order's status changes — accepted, preparing, ready for pickup or out for delivery, and completed. You can also track it live from Orders > Order Details.",
  },
  {
    question: 'What is the pickup code for?',
    answer:
      'When a shop marks your order "Ready for Pickup," a 4-digit code appears in your order details. Show this code to the shop staff when you collect your order — it confirms the handover.',
  },
  {
    question: 'Can I cancel an order after placing it?',
    answer:
      'Yes, as long as the shop hasn\u2019t started preparing it yet. Once it\u2019s marked "Preparing," cancellation from the app is no longer available — contact the shop directly at that point.',
  },
  {
    question: 'How do V Coins work?',
    answer:
      'You earn V Coins automatically on every completed order, plus bonuses for daily logins and referring friends. Coins can be redeemed for a discount at checkout, up to your order total.',
  },
  {
    question: "Why can't I choose Cash on Delivery for a shop?",
    answer:
      "Each shop decides individually whether to accept Cash on Delivery. If it's not available for a shop, you'll only see online payment options (UPI, card, or net banking) at checkout.",
  },
]

const SELLER_FAQS: AccordionEntry[] = [
  {
    question: 'Does V1 Service take a commission on my sales?',
    answer:
      'No — never. You keep 100% of every sale, including your full delivery charge. The only cost is your flat monthly subscription.',
  },
  {
    question: 'How long does shop verification take?',
    answer:
      "Verification status shows on your Dashboard as soon as you register. We review new shops as quickly as we can — you'll see your status change from \"Pending\" to \"Verified\" once it's approved.",
  },
  {
    question: 'What happens if my subscription expires?',
    answer:
      'Your shop stops appearing to customers until you renew. Renewing before expiry extends from your current end date, so you never lose paid-for days by renewing early.',
  },
  {
    question: 'Can I deactivate a product without deleting it?',
    answer:
      'Yes — use "Deactivate" in Inventory to hide a product from customers while keeping its listing, SKU, and sales history. "Delete" is permanent and separate from this.',
  },
  {
    question: 'How do I know when a new order comes in?',
    answer:
      'New orders trigger an in-app notification and appear at the top of your Orders list under the "New" tab, with a one-tap "Accept Order" action.',
  },
]

export function FaqView() {
  return (
    <LegalPageLayout title="Frequently Asked Questions">
      <div>
        <h2 className="mb-3 font-display text-base font-semibold text-foreground">For Customers</h2>
        <FaqAccordion entries={CUSTOMER_FAQS} />
      </div>

      <div className="mt-4">
        <h2 className="mb-3 font-display text-base font-semibold text-foreground">For Shop Owners</h2>
        <FaqAccordion entries={SELLER_FAQS} />
      </div>
    </LegalPageLayout>
  )
}
