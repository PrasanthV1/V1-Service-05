import { cn } from '@lib/utils'
import type { SellerStatusGroup } from '../presenters'

const TABS: { group: SellerStatusGroup | 'all'; label: string }[] = [
  { group: 'all', label: 'All' },
  { group: 'new', label: 'New' },
  { group: 'accepted', label: 'Accepted' },
  { group: 'preparing', label: 'Preparing' },
  { group: 'ready', label: 'Ready' },
  { group: 'completed', label: 'Completed' },
  { group: 'cancelled', label: 'Cancelled' },
]

interface SellerStatusTabsProps {
  active: SellerStatusGroup | 'all'
  onChange: (group: SellerStatusGroup | 'all') => void
  counts: Partial<Record<SellerStatusGroup | 'all', number>>
}

export function SellerStatusTabs({ active, onChange, counts }: SellerStatusTabsProps) {
  return (
    <div className="scrollbar-none -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:px-0">
      {TABS.map(({ group, label }) => (
        <button
          key={group}
          onClick={() => onChange(group)}
          className={cn(
            'shrink-0 rounded-full px-4 py-1.5 text-sm font-medium font-display transition-colors',
            active === group
              ? 'bg-primary text-primary-foreground'
              : 'bg-secondary text-muted-foreground hover:text-foreground'
          )}
        >
          {label}
          {Boolean(counts[group]) && <span className="ml-1.5 font-numeric">{counts[group]}</span>}
        </button>
      ))}
    </div>
  )
}
