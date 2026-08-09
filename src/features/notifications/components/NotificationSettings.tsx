import { Package, Tag, Info } from 'lucide-react'
import type { NotificationCategory } from '@types'

const CATEGORIES: { key: NotificationCategory; label: string; description: string; icon: typeof Package }[] = [
  { key: 'order', label: 'Order updates', description: 'Status changes on your orders', icon: Package },
  { key: 'offer', label: 'Offers', description: 'Deals and discounts from shops', icon: Tag },
  { key: 'system', label: 'System', description: 'Account and app announcements', icon: Info },
]

interface NotificationSettingsProps {
  enabled: Record<NotificationCategory, boolean>
  onToggle: (category: NotificationCategory) => void
}

export function NotificationSettings({ enabled, onToggle }: NotificationSettingsProps) {
  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <h2 className="mb-3 font-display text-sm font-semibold text-foreground">Notification Settings</h2>
      <div className="flex flex-col divide-y divide-border">
        {CATEGORIES.map(({ key, label, description, icon: Icon }) => (
          <div key={key} className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary text-muted-foreground">
              <Icon className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-foreground">{label}</p>
              <p className="text-xs text-muted-foreground">{description}</p>
            </div>
            <label className="relative inline-flex cursor-pointer items-center">
              <input
                type="checkbox"
                className="peer sr-only"
                checked={enabled[key]}
                onChange={() => onToggle(key)}
              />
              <div className="h-6 w-11 rounded-full bg-secondary transition-colors peer-checked:bg-primary" />
              <div className="absolute left-1 h-4 w-4 rounded-full bg-white transition-transform peer-checked:translate-x-5" />
            </label>
          </div>
        ))}
      </div>
    </div>
  )
}
