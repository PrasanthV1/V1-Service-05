import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Package,
  ClipboardList,
  Store,
  CreditCard,
  Bell,
  LogOut,
} from 'lucide-react'
import { cn } from '@lib/utils'
import { ROUTES } from '@config/routes'
import { useAuthStore } from '@store'
import { useLogout } from '@features/auth/containers'
import { useUnreadNotificationsCount } from '@hooks'
import heroImage from '../../assets/hero.png'

const NAV_ITEMS = [
  { to: ROUTES.seller.dashboard, label: 'Dashboard', icon: LayoutDashboard },
  { to: ROUTES.seller.orders, label: 'Orders', icon: ClipboardList },
  { to: ROUTES.seller.products, label: 'Products', icon: Package },
  { to: ROUTES.seller.shopProfile, label: 'Shop Profile', icon: Store },
  { to: ROUTES.seller.subscription, label: 'Subscription', icon: CreditCard },
  { to: ROUTES.seller.notifications, label: 'Notifications', icon: Bell },
] as const

export function SellerSidebar() {
  const logout = useLogout()
  const user = useAuthStore((state) => state.user)
  const unreadCount = useUnreadNotificationsCount(user?.uid)

  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-border bg-card px-4 py-6 lg:flex">
      <div className="mb-8 px-2">
        <div className="mb-3 flex items-center">
          <img src={heroImage} alt="V1 Service" className="h-10 w-auto object-contain" />
        </div>
        <p className="text-xs text-muted-foreground">Seller Console</p>
      </div>

      <nav className="flex flex-1 flex-col gap-1">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === ROUTES.seller.dashboard}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium font-display transition-colors',
                isActive
                  ? 'bg-primary/10 text-primary'
                  : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
              )
            }
          >
            <Icon className="h-4.5 w-4.5" strokeWidth={2} />
            {label}
            {to === ROUTES.seller.notifications && unreadCount > 0 && (
              <span className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 font-numeric text-[10px] font-semibold text-accent-foreground">
                {unreadCount}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      <button
        onClick={() => logout()}
        className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium font-display text-muted-foreground transition-colors hover:bg-secondary hover:text-destructive"
      >
        <LogOut className="h-4.5 w-4.5" strokeWidth={2} />
        Log out
      </button>
    </aside>
  )
}
