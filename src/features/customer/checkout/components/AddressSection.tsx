import { Plus, MapPinOff } from 'lucide-react'
import type { CustomerAddress } from '@types'
import { AddressCard } from './AddressCard'

interface AddressSectionProps {
  addresses: CustomerAddress[]
  selectedAddressId: string | null
  onSelect: (addressId: string) => void
  onAddNew: () => void
}

export function AddressSection({ addresses, selectedAddressId, onSelect, onAddNew }: AddressSectionProps) {
  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <h2 className="mb-3 font-display text-sm font-semibold text-foreground">Delivery Address</h2>

      {addresses.length === 0 ? (
        <div className="flex flex-col items-center gap-2 py-4 text-center">
          <MapPinOff className="h-6 w-6 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">No saved addresses yet.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {addresses.map((address) => (
            <AddressCard
              key={address.id}
              address={address}
              selected={address.id === selectedAddressId}
              onSelect={() => onSelect(address.id)}
            />
          ))}
        </div>
      )}

      <button
        onClick={onAddNew}
        className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-border py-2.5 text-sm font-medium font-display text-primary hover:bg-basil-50"
      >
        <Plus className="h-4 w-4" />
        Add new address
      </button>
    </div>
  )
}
