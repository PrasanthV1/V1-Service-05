import { Link } from 'react-router-dom'
import { Package, Plus, Minus, ShoppingCart } from 'lucide-react'
import { ROUTES } from '@config/routes'
import { PriceTag } from '@components/common/PriceTag'
import type { ProductCardData } from '@features/customer/home/presenters'

interface ProductCardProps {
  product: ProductCardData
  cartQuantity?: number
  onAddToCart?: () => void
  onIncrement?: () => void
  onDecrement?: () => void
}

export function ProductCard({
  product,
  cartQuantity = 0,
  onAddToCart,
  onIncrement,
  onDecrement,
}: ProductCardProps) {
  const showCartControls = Boolean(onAddToCart)

  return (
    <div className="group flex w-40 shrink-0 flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-soft-xs)] transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft-sm)] sm:w-full">
      <Link to={ROUTES.customer.product(product.id)} className="contents">
        <div className="relative flex h-32 w-full items-center justify-center overflow-hidden bg-secondary">
          {product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt=""
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <Package className="h-8 w-8 text-muted-foreground" />
          )}
          {product.discountPercent > 0 && (
            <span className="absolute left-2 top-2 rounded-full bg-accent px-2 py-0.5 text-[10px] font-semibold font-display text-accent-foreground">
              {product.discountPercent}% OFF
            </span>
          )}
          {!product.inStock && (
            <span className="absolute inset-0 flex items-center justify-center bg-background/70 text-xs font-semibold font-display text-muted-foreground">
              Out of stock
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col gap-1 p-3">
          <h3 className="line-clamp-2 min-h-[2.2em] font-display text-[13px] font-medium leading-tight text-foreground">
            {product.name}
          </h3>
          <span className="text-xs text-muted-foreground">{product.weight}</span>
          <PriceTag
            mrpInPaise={product.mrpInPaise}
            sellingPriceInPaise={product.sellingPriceInPaise}
            size="sm"
            className={showCartControls ? '' : 'mt-auto'}
          />
        </div>
      </Link>

      {showCartControls && (
        <div className="px-3 pb-3">
          {!product.inStock ? (
            <span className="block text-center text-xs font-medium text-muted-foreground">
              Unavailable
            </span>
          ) : cartQuantity > 0 ? (
            <div className="flex items-center justify-between rounded-xl bg-primary/10 px-1 py-1">
              <button
                onClick={onDecrement}
                className="flex h-7 w-7 items-center justify-center rounded-lg text-primary hover:bg-primary/15"
                aria-label="Decrease quantity"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="font-numeric text-sm font-semibold text-primary">{cartQuantity}</span>
              <button
                onClick={onIncrement}
                className="flex h-7 w-7 items-center justify-center rounded-lg text-primary hover:bg-primary/15"
                aria-label="Increase quantity"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={onAddToCart}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-primary py-1.5 text-xs font-semibold font-display text-primary hover:bg-primary/10"
            >
              <ShoppingCart className="h-3.5 w-3.5" />
              Add
            </button>
          )}
        </div>
      )}
    </div>
  )
}
