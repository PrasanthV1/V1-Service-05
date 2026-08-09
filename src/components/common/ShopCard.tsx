import { Link } from 'react-router-dom'
import { Star, Bike, Store as StoreIcon } from 'lucide-react'
import { cn } from '@lib/utils'
import { ROUTES } from '@config/routes'
import type { NearbyShopCardData } from '@features/customer/home/presenters'

export function ShopCard({ shop }: { shop: NearbyShopCardData }) {
  return (
    <Link
      to={ROUTES.customer.shop(shop.id)}
      className="group flex w-64 shrink-0 flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-soft-sm)] transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft-md)] sm:w-full"
    >
      <div className="relative h-28 w-full overflow-hidden bg-secondary">
        {shop.bannerUrl ? (
          <img
            src={shop.bannerUrl}
            alt=""
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-muted-foreground">
            <StoreIcon className="h-8 w-8" />
          </div>
        )}
        <span
          className={cn(
            'absolute left-2 top-2 rounded-full px-2 py-0.5 text-[11px] font-semibold font-display',
            shop.openState.isOpenNow
              ? 'bg-success text-success-foreground'
              : 'bg-secondary text-muted-foreground'
          )}
        >
          {shop.openState.isOpenNow ? 'Open' : 'Closed'}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-1.5 p-3">
        <h3 className="truncate font-display text-sm font-semibold text-foreground">
          {shop.name}
        </h3>

        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="flex items-center gap-0.5 font-numeric font-medium text-foreground">
            <Star className="h-3.5 w-3.5 fill-warning text-warning" />
            {shop.rating.toFixed(1)}
          </span>
          <span>({shop.totalReviews})</span>
          {shop.distanceLabel && (
            <>
              <span aria-hidden>·</span>
              <span className="font-numeric">{shop.distanceLabel}</span>
            </>
          )}
        </div>

        <div className="mt-auto flex items-center justify-between pt-1">
          <span className="truncate text-xs text-muted-foreground">{shop.openState.label}</span>
          {shop.deliveryAvailable && shop.etaLabel && (
            <span className="flex shrink-0 items-center gap-1 font-numeric text-xs font-medium text-primary">
              <Bike className="h-3.5 w-3.5" />
              {shop.etaLabel}
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}
