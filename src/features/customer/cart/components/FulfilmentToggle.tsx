import { Bike, ShoppingBag } from 'lucide-react'
import { cn } from '@lib/utils'
import type { FulfilmentMethod } from '@types'

interface FulfilmentToggleProps {
  value: FulfilmentMethod | null
  onChange: (method: FulfilmentMethod) => void
  pickupAvailable: boolean
  deliveryAvailable: boolean
}

export function FulfilmentToggle({
  value,
  onChange,
  pickupAvailable,
  deliveryAvailable,
}: FulfilmentToggleProps) {
  return (
    <div className="flex rounded-xl bg-secondary p-1">
      <button
        onClick={() => onChange('pickup')}
        disabled={!pickupAvailable}
        className={cn(
          'flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2 text-sm font-semibold font-display transition-colors disabled:cursor-not-allowed disabled:opacity-40',
          value === 'pickup' ? 'bg-surface text-foreground shadow-[var(--shadow-soft-xs)]' : 'text-muted-foreground'
        )}
      >
        <ShoppingBag className="h-4 w-4" />
        Pickup
      </button>
      <button
        onClick={() => onChange('delivery')}
        disabled={!deliveryAvailable}
        className={cn(
          'flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2 text-sm font-semibold font-display transition-colors disabled:cursor-not-allowed disabled:opacity-40',
          value === 'delivery' ? 'bg-surface text-foreground shadow-[var(--shadow-soft-xs)]' : 'text-muted-foreground'
        )}
      >
        <Bike className="h-4 w-4" />
        Delivery
      </button>
    </div>
  )
}
