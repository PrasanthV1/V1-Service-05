import { Link } from 'react-router-dom'
import { Package, Store, CreditCard, Truck, HelpCircle, Mail, ChevronRight } from 'lucide-react'
import { ROUTES } from '@config/routes'
import { LegalPageLayout } from '../components'

const TOPICS = [
  {
    icon: Package,
    title: 'Orders & Tracking',
    description: 'Track an order, understand order status, or get help with a pickup code.',
    to: ROUTES.customer.orders,
  },
  {
    icon: Truck,
    title: 'Delivery & Pickup',
    description: 'Delivery charges, radius, minimum order, and how pickup verification works.',
    to: ROUTES.legal.delivery,
  },
  {
    icon: CreditCard,
    title: 'Payments & Refunds',
    description: 'Payment methods, refund timelines, and what happens when an order is cancelled.',
    to: ROUTES.legal.refund,
  },
  {
    icon: Store,
    title: 'For Shop Owners',
    description: 'Subscriptions, product management, order handling, and shop verification.',
    to: ROUTES.seller.subscription,
  },
  {
    icon: HelpCircle,
    title: 'Frequently Asked Questions',
    description: 'Quick answers to the most common questions.',
    to: ROUTES.legal.faq,
  },
  {
    icon: Mail,
    title: 'Still stuck?',
    description: "Message our support team directly — we'll get back to you.",
    to: ROUTES.legal.contact,
  },
]

export function HelpCenterView() {
  return (
    <LegalPageLayout title="Help Center">
      <p>Browse a topic below, or head straight to our FAQ or Contact Us page.</p>

      <div className="mt-2 flex flex-col gap-2">
        {TOPICS.map(({ icon: Icon, title, description, to }) => (
          <Link
            key={title}
            to={to}
            className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 hover:bg-secondary"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-basil-50 text-primary">
              <Icon className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-display text-sm font-semibold text-foreground">{title}</p>
              <p className="text-xs text-muted-foreground">{description}</p>
            </div>
            <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
          </Link>
        ))}
      </div>
    </LegalPageLayout>
  )
}
