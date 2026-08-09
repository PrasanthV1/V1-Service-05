import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { cn } from '@lib/utils'

interface WishlistButtonProps {
  isWishlisted: boolean
  onToggle: () => void
  disabled?: boolean
}

export function WishlistButton({ isWishlisted, onToggle, disabled }: WishlistButtonProps) {
  return (
    <motion.button
      onClick={onToggle}
      disabled={disabled}
      whileTap={{ scale: 0.85 }}
      className={cn(
        'flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors',
        isWishlisted
          ? 'border-accent bg-accent/10 text-accent'
          : 'border-border text-muted-foreground hover:text-accent'
      )}
      aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
      aria-pressed={isWishlisted}
    >
      <Heart className={cn('h-5 w-5', isWishlisted && 'fill-accent')} />
    </motion.button>
  )
}
