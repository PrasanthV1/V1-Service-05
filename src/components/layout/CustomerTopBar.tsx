import { Link } from 'react-router-dom'
import { Bell, LogOut, MapPin, Coins } from 'lucide-react'
import { ROUTES } from '@config/routes'
import { useAuthStore } from '@store'
import { useLogout } from '@features/auth/containers'
import { useUnreadNotificationsCount } from '@hooks'
import heroImage from '../../assets/hero.png'

interface CustomerTopBarProps {
  locationLabel?: string
}

export function CustomerTopBar({ locationLabel = 'Set your location' }: CustomerTopBarProps) {
  const logout = useLogout()
  const user = useAuthStore((state) => state.user)
  const vCoinsBalance = user?.role === 'customer' ? user.vCoinsBalance : null
  const unreadNotificationCount = useUnreadNotificationsCount(user?.uid)

  return (
    <header className="glass-panel sticky top-0 z-30 flex items-center justify-between gap-3 rounded-none border-x-0 border-t-0 px-4 py-3 sm:rounded-b-2xl">
      <div className="flex flex-col">
        <Link to={ROUTES.customer.home} className="flex items-center">
          <img src={heroImage} alt="V1 Service" className="h-9 w-auto object-contain" />
        </Link>
        <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
          <MapPin className="h-3.5 w-3.5" />
          <span className="max-w-[200px] truncate">{locationLabel}</span>
        </button>
      </div>

      <div className="flex items-center gap-1">
        {vCoinsBalance !== null && (
          <Link
            to={ROUTES.customer.wallet}
            className="flex items-center gap-1 rounded-full bg-warning/15 px-2.5 py-1.5 text-xs font-semibold font-numeric text-warning hover:brightness-95"
          >
            <Coins className="h-3.5 w-3.5" />
            {vCoinsBalance}
          </Link>
        )}
        <Link
          to={ROUTES.customer.notifications}
          className="relative flex h-10 w-10 items-center justify-center rounded-full hover:bg-secondary"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />
          {unreadNotificationCount > 0 && (
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-accent" />
          )}
        </Link>
        <button
          onClick={() => logout()}
          className="flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground hover:bg-secondary hover:text-destructive"
          aria-label="Log out"
        >
          <LogOut className="h-5 w-5" />
        </button>
      </div>
    </header>
  )
}
