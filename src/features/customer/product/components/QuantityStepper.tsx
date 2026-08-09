import { Minus, Plus } from 'lucide-react'

interface QuantityStepperProps {
  quantity: number
  onIncrement: () => void
  onDecrement: () => void
  max?: number
}

export function QuantityStepper({ quantity, onIncrement, onDecrement, max = 99 }: QuantityStepperProps) {
  return (
    <div className="flex items-center gap-1 rounded-xl border border-border">
      <button
        onClick={onDecrement}
        className="flex h-11 w-11 items-center justify-center text-foreground hover:bg-secondary"
        aria-label="Decrease quantity"
      >
        <Minus className="h-4 w-4" />
      </button>
      <span className="w-8 text-center font-numeric text-sm font-semibold text-foreground">{quantity}</span>
      <button
        onClick={onIncrement}
        disabled={quantity >= max}
        className="flex h-11 w-11 items-center justify-center text-foreground hover:bg-secondary disabled:opacity-40"
        aria-label="Increase quantity"
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  )
}
