import { Minus, Plus, Trash2, Package } from 'lucide-react'
import { motion } from 'framer-motion'
import { PriceTag } from '@components/common'
import type { CartItem } from '@types'

interface CartItemRowProps {
  item: CartItem
  onIncrement: () => void
  onDecrement: () => void
  onRemove: () => void
}

export function CartItemRow({ item, onIncrement, onDecrement, onRemove }: CartItemRowProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, height: 0 }}
      className="flex items-center gap-3 py-3"
    >
      <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-secondary">
        {item.imageUrl ? (
          <img src={item.imageUrl} alt="" className="h-full w-full object-cover" />
        ) : (
          <Package className="h-6 w-6 text-muted-foreground" />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <p className="line-clamp-1 font-display text-sm font-medium text-foreground">{item.name}</p>
        <p className="text-xs text-muted-foreground">{item.weight}</p>
        <PriceTag mrpInPaise={item.mrpInPaise} sellingPriceInPaise={item.sellingPriceInPaise} size="sm" className="mt-1" />
      </div>

      <div className="flex flex-col items-end gap-2">
        <button
          onClick={onRemove}
          className="text-muted-foreground hover:text-destructive"
          aria-label={`Remove ${item.name}`}
        >
          <Trash2 className="h-4 w-4" />
        </button>
        <div className="flex items-center gap-1 rounded-lg border border-border">
          <button
            onClick={onDecrement}
            className="flex h-8 w-8 items-center justify-center text-foreground hover:bg-secondary"
            aria-label="Decrease quantity"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <span className="w-6 text-center font-numeric text-sm font-semibold text-foreground">
            {item.quantity}
          </span>
          <button
            onClick={onIncrement}
            disabled={item.quantity >= item.maxStock}
            className="flex h-8 w-8 items-center justify-center text-foreground hover:bg-secondary disabled:opacity-40"
            aria-label="Increase quantity"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  )
}
