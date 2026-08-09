import type { ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { ROUTES } from '@config/routes'
import { APP_NAME } from '@config/constants'

const RELATED_LINKS = [
  { to: ROUTES.legal.about, label: 'About Us' },
  { to: ROUTES.legal.terms, label: 'Terms' },
  { to: ROUTES.legal.privacy, label: 'Privacy' },
  { to: ROUTES.legal.refund, label: 'Refunds' },
  { to: ROUTES.legal.cancellation, label: 'Cancellations' },
  { to: ROUTES.legal.delivery, label: 'Delivery' },
  { to: ROUTES.legal.cookies, label: 'Cookies' },
  { to: ROUTES.legal.help, label: 'Help Center' },
  { to: ROUTES.legal.faq, label: 'FAQ' },
  { to: ROUTES.legal.contact, label: 'Contact Us' },
]

interface LegalPageLayoutProps {
  title: string
  lastUpdated?: string
  children: ReactNode
}

export function LegalPageLayout({ title, lastUpdated, children }: LegalPageLayoutProps) {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-background">
      <header className="glass-panel sticky top-0 z-30 flex items-center gap-3 rounded-none border-x-0 border-t-0 px-4 py-3">
        <button
          onClick={() => navigate(-1)}
          className="flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground hover:bg-secondary hover:text-foreground"
          aria-label="Go back"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <Link to={ROUTES.root} className="font-display text-base font-extrabold tracking-tight text-primary">
          {APP_NAME}
        </Link>
      </header>

      <main className="mx-auto max-w-2xl px-4 py-8">
        <h1 className="font-display text-2xl font-bold text-foreground">{title}</h1>
        {lastUpdated && <p className="mt-1 text-sm text-muted-foreground">Last updated {lastUpdated}</p>}

        <div className="prose-legal mt-6 flex flex-col gap-4 text-sm leading-relaxed text-foreground">
          {children}
        </div>

        <nav className="mt-10 flex flex-wrap gap-x-4 gap-y-2 border-t border-border pt-6 text-xs">
          {RELATED_LINKS.map((link) => (
            <Link key={link.to} to={link.to} className="text-muted-foreground hover:text-primary hover:underline">
              {link.label}
            </Link>
          ))}
        </nav>
      </main>
    </div>
  )
}
