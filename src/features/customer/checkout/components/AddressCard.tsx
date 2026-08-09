import { Home, Briefcase, MapPin, Check } from 'lucide-react'
import { cn } from '@lib/utils'
import type { CustomerAddress } from '@types'

const ICONS = { Home, Work: Briefcase, Other: MapPin } as const

export function AddressCard({
  address,
  selected,
  onSelect,
}: {
  address: CustomerAddress
  selected: boolean
  onSelect: () => void
}) {
  const Icon = ICONS[address.label]

  return (
    <button
      onClick={onSelect}
      className={cn(
        'flex w-full items-start gap-3 rounded-2xl border p-3.5 text-left transition-colors',
        selected ? 'border-primary bg-basil-50' : 'border-border hover:bg-secondary'
      )}
    >
      <span
        className={cn(
          'flex h-9 w-9 shrink-0 items-center justify-center rounded-full',
          selected ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground'
        )}
      >
        <Icon className="h-4.5 w-4.5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-display text-sm font-semibold text-foreground">{address.label}</p>
        <p className="truncate text-xs text-muted-foreground">
          {address.line1}
          {address.line2 ? `, ${address.line2}` : ''}, {address.city}, {address.state} –{' '}
          {address.pincode}
        </p>
      </div>
      {selected && <Check className="h-5 w-5 shrink-0 text-primary" />}
    </button>
  )
}
