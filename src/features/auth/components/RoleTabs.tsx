import { Link, useLocation } from 'react-router-dom'
import { cn } from '@lib/utils'

interface RoleTabsProps {
  customerTo: string
  sellerTo: string
}

export function RoleTabs({ customerTo, sellerTo }: RoleTabsProps) {
  const { pathname } = useLocation()
  const isSeller = pathname === sellerTo

  return (
    <div className="mb-6 flex rounded-xl bg-secondary p-1">
      <Link
        to={customerTo}
        className={cn(
          'flex-1 rounded-lg py-2 text-center text-sm font-semibold font-display transition-colors',
          !isSeller ? 'bg-surface text-foreground shadow-[var(--shadow-soft-xs)]' : 'text-muted-foreground'
        )}
      >
        Customer
      </Link>
      <Link
        to={sellerTo}
        className={cn(
          'flex-1 rounded-lg py-2 text-center text-sm font-semibold font-display transition-colors',
          isSeller ? 'bg-surface text-foreground shadow-[var(--shadow-soft-xs)]' : 'text-muted-foreground'
        )}
      >
        Shop Owner
      </Link>
    </div>
  )
}
