import { NavLink } from 'react-router-dom'
import { Home, Search, ShoppingCart, ReceiptText, User } from 'lucide-react'
import { cn } from '@lib/utils'
import { ROUTES } from '@config/routes'
import { useCartStore } from '@store'

const NAV_ITEMS = [
  { to: ROUTES.customer.home, label: 'Home', icon: Home },
  { to: ROUTES.customer.search, label: 'Search', icon: Search },
  { to: ROUTES.customer.cart, label: 'Cart', icon: ShoppingCart },
  { to: ROUTES.customer.orders, label: 'Orders', icon: ReceiptText },
  { to: ROUTES.customer.profile, label: 'Profile', icon: User },
] as const

export function BottomNav() {
  const cartCount = useCartStore((state) => state.items.length)

  return (
    <nav
      className="glass-panel fixed inset-x-3 bottom-3 z-40 flex items-center justify-around rounded-3xl px-2 py-2 sm:hidden"
      aria-label="Primary"
    >
      {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === ROUTES.customer.home}
          className={({ isActive }) =>
            cn(
              'relative flex flex-col items-center gap-0.5 rounded-2xl px-4 py-1.5 text-[11px] font-medium font-display transition-colors',
              isActive ? 'text-primary' : 'text-muted-foreground'
            )
          }
        >
          <span className="relative">
            <Icon className="h-5 w-5" strokeWidth={2} />
            {to === ROUTES.customer.cart && cartCount > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 font-numeric text-[9px] font-semibold text-accent-foreground">
                {cartCount}
              </span>
            )}
          </span>
          {label}
        </NavLink>
      ))}
    </nav>
  )
}
