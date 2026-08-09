import { AnimatePresence, motion } from 'framer-motion'
import { ShoppingCart } from 'lucide-react'
import { Button } from '@components/ui'
import { QuantityStepper } from './QuantityStepper'

interface ProductActionBarProps {
  inStock: boolean
  cartQuantity: number
  onAddToCart: () => void
  onIncrement: () => void
  onDecrement: () => void
  onBuyNow: () => void
  justAdded: boolean
}

export function ProductActionBar({
  inStock,
  cartQuantity,
  onAddToCart,
  onIncrement,
  onDecrement,
  onBuyNow,
  justAdded,
}: ProductActionBarProps) {
  return (
    <div className="glass-panel fixed inset-x-3 bottom-3 z-40 flex items-center gap-3 rounded-2xl p-3 sm:sticky sm:bottom-4 sm:inset-x-auto">
      <AnimatePresence>
        {justAdded && (
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute -top-9 left-3 rounded-full bg-primary px-3 py-1 text-xs font-semibold font-display text-primary-foreground"
          >
            Added to cart
          </motion.span>
        )}
      </AnimatePresence>

      {!inStock ? (
        <Button className="flex-1" size="lg" disabled>
          Out of Stock
        </Button>
      ) : cartQuantity > 0 ? (
        <QuantityStepper quantity={cartQuantity} onIncrement={onIncrement} onDecrement={onDecrement} />
      ) : (
        <Button variant="outline" size="lg" className="flex-1" onClick={onAddToCart}>
          <ShoppingCart className="h-4 w-4" />
          Add to Cart
        </Button>
      )}

      <Button size="lg" className="flex-1" disabled={!inStock} onClick={onBuyNow}>
        Buy Now
      </Button>
    </div>
  )
}
