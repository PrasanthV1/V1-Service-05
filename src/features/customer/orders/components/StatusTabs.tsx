import { cn } from '@lib/utils'
import type { OrderStatusGroup } from '../presenters'

const TABS: { group: OrderStatusGroup; label: string }[] = [
  { group: 'all', label: 'All' },
  { group: 'pending', label: 'Pending' },
  { group: 'preparing', label: 'Preparing' },
  { group: 'ready', label: 'Ready' },
  { group: 'completed', label: 'Completed' },
  { group: 'cancelled', label: 'Cancelled' },
]

interface StatusTabsProps {
  active: OrderStatusGroup
  onChange: (group: OrderStatusGroup) => void
}

export function StatusTabs({ active, onChange }: StatusTabsProps) {
  return (
    <div className="scrollbar-none -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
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
        </button>
      ))}
    </div>
  )
}
