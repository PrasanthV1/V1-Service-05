import { Link } from 'react-router-dom'
import { Tag } from 'lucide-react'
import { ROUTES } from '@config/routes'
import type { ProductCardData } from '@features/customer/home/presenters'

export function OfferCard({ product }: { product: ProductCardData }) {
  return (
    <Link
      to={ROUTES.customer.product(product.id)}
      className="flex w-72 shrink-0 items-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-br from-papaya-500 to-papaya-600 p-4 text-white shadow-[var(--shadow-soft-md)] sm:w-full"
    >
      <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white/15">
        {product.imageUrl ? (
          <img src={product.imageUrl} alt="" className="h-full w-full object-cover" />
        ) : (
          <Tag className="h-6 w-6" />
        )}
      </div>
      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-white/80">
          Limited time
        </p>
        <p className="truncate font-display text-sm font-semibold">{product.name}</p>
        <p className="font-numeric text-sm font-bold">{product.discountPercent}% off</p>
      </div>
    </Link>
  )
}
