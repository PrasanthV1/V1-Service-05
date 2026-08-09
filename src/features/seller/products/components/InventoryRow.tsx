import { Link } from 'react-router-dom'
import { Package, Pencil, Trash2 } from 'lucide-react'
import { cn } from '@lib/utils'
import { Badge } from '@components/ui'
import { ROUTES } from '@config/routes'
import type { InventoryRowData } from '../presenters'

interface InventoryRowProps {
  product: InventoryRowData
  onToggleActive: () => void
  onDelete: () => void
}

export function InventoryRow({ product, onToggleActive, onDelete }: InventoryRowProps) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3">
      <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-secondary">
        {product.imageUrl ? (
          <img src={product.imageUrl} alt="" className="h-full w-full object-cover" />
        ) : (
          <Package className="h-6 w-6 text-muted-foreground" />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <p className="truncate font-display text-sm font-semibold text-foreground">{product.name}</p>
          {product.hasOffer && <Badge variant="accent">Offer</Badge>}
          {!product.isActive && <Badge variant="secondary">Inactive</Badge>}
        </div>
        <p className="text-xs text-muted-foreground">SKU {product.sku}</p>
        <div className="mt-0.5 flex items-center gap-2 text-xs">
          <span className="font-numeric font-medium text-foreground">{product.sellingPriceLabel}</span>
          {product.discountPercent > 0 && (
            <span className="font-numeric text-muted-foreground line-through">{product.mrpLabel}</span>
          )}
          <span
            className={cn(
              'font-numeric',
              product.stockTone === 'out' && 'text-destructive',
              product.stockTone === 'low' && 'text-warning',
              product.stockTone === 'ok' && 'text-muted-foreground'
            )}
          >
            {product.stockLabel}
          </span>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <button
          onClick={onToggleActive}
          className="rounded-lg px-2 py-1 text-xs font-medium font-display text-muted-foreground hover:bg-secondary"
        >
          {product.isActive ? 'Deactivate' : 'Activate'}
        </button>
        <Link
          to={ROUTES.seller.editProduct(product.id)}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground"
          aria-label="Edit product"
        >
          <Pencil className="h-4 w-4" />
        </Link>
        <button
          onClick={onDelete}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
          aria-label="Delete product"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
