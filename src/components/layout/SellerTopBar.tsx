import { Bell } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ROUTES } from '@config/routes'
import { APP_NAME } from '@config/constants'
import { useAuthStore } from '@store'
import { useUnreadNotificationsCount } from '@hooks'

export function SellerTopBar() {
  const user = useAuthStore((state) => state.user)
  const unreadCount = useUnreadNotificationsCount(user?.uid)

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between border-b border-border bg-card px-4 py-3 lg:hidden">
      <div>
        <span className="font-display text-base font-extrabold tracking-tight text-primary">
          {APP_NAME}
        </span>
        <p className="text-[11px] text-muted-foreground">Seller Console</p>
      </div>
      <Link
        to={ROUTES.seller.notifications}
        className="relative flex h-9 w-9 items-center justify-center rounded-full hover:bg-secondary"
        aria-label="Notifications"
      >
        <Bell className="h-5 w-5" />
        {unreadCount > 0 && <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-accent" />}
      </Link>
    </header>
  )
}
