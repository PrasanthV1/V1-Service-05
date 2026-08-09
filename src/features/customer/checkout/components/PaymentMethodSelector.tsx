import { Smartphone, CreditCard, Landmark, Banknote } from 'lucide-react'
import { cn } from '@lib/utils'
import type { PaymentMethod } from '@types'

interface PaymentOption {
  method: PaymentMethod
  label: string
  description: string
  icon: typeof Smartphone
}

const ONLINE_OPTIONS: PaymentOption[] = [
  { method: 'upi', label: 'UPI', description: 'Google Pay, PhonePe, Paytm & more', icon: Smartphone },
  { method: 'card', label: 'Card', description: 'Debit or Credit card · wallets supported', icon: CreditCard },
  { method: 'netbanking', label: 'Net Banking', description: 'All major banks', icon: Landmark },
]

interface PaymentMethodSelectorProps {
  value: PaymentMethod | null
  onChange: (method: PaymentMethod) => void
  codEnabled: boolean
}

export function PaymentMethodSelector({ value, onChange, codEnabled }: PaymentMethodSelectorProps) {
  const options: PaymentOption[] = codEnabled
    ? [...ONLINE_OPTIONS, { method: 'cod', label: 'Cash on Delivery', description: 'Pay when you receive your order', icon: Banknote }]
    : ONLINE_OPTIONS

  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <h2 className="mb-3 font-display text-sm font-semibold text-foreground">Payment Method</h2>
      <div className="flex flex-col gap-2">
        {options.map(({ method, label, description, icon: Icon }) => (
          <button
            key={method}
            onClick={() => onChange(method)}
            className={cn(
              'flex items-center gap-3 rounded-2xl border p-3.5 text-left transition-colors',
              value === method ? 'border-primary bg-basil-50' : 'border-border hover:bg-secondary'
            )}
          >
            <span
              className={cn(
                'flex h-9 w-9 shrink-0 items-center justify-center rounded-full',
                value === method ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground'
              )}
            >
              <Icon className="h-4.5 w-4.5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-display text-sm font-semibold text-foreground">{label}</p>
              <p className="text-xs text-muted-foreground">{description}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
