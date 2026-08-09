import { Star, MapPin, Phone, MessageCircle, Bike, ShoppingBag, Store } from 'lucide-react'
import { cn } from '@lib/utils'
import { Badge } from '@components/ui'
import { formatPaiseToRupees } from '@lib/format'
import type { ShopHeaderData } from '../presenters'

export function ShopHeader({ shop }: { shop: ShopHeaderData }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-[var(--shadow-soft-sm)]">
      <div className="relative h-40 w-full bg-secondary sm:h-56">
        {shop.bannerUrl ? (
          <img src={shop.bannerUrl} alt="" className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-muted-foreground">
            <Store className="h-10 w-10" />
          </div>
        )}
      </div>

      <div className="flex gap-4 px-5 pt-0">
        <div className="-mt-8 flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-4 border-card bg-surface shadow-[var(--shadow-soft-sm)]">
          {shop.logoUrl ? (
            <img src={shop.logoUrl} alt="" className="h-full w-full object-cover" />
          ) : (
            <Store className="h-8 w-8 text-muted-foreground" />
          )}
        </div>
        <div className="min-w-0 flex-1 pt-3">
          <div className="flex items-start justify-between gap-2">
            <h1 className="truncate font-display text-lg font-bold text-foreground">{shop.name}</h1>
            <Badge variant={shop.openState.isOpenNow ? 'success' : 'secondary'}>
              {shop.openState.isOpenNow ? 'Open' : 'Closed'}
            </Badge>
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
            <span className="flex items-center gap-1 font-numeric font-medium text-foreground">
              <Star className="h-4 w-4 fill-warning text-warning" />
              {shop.rating.toFixed(1)}
            </span>
            <span>({shop.totalReviews} reviews)</span>
            {shop.distanceLabel && <span>· {shop.distanceLabel}</span>}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 px-5 pb-5 pt-4">
        <p className="text-sm text-muted-foreground">{shop.openState.label}</p>

        {shop.about && <p className="text-sm text-foreground">{shop.about}</p>}

        <a
          href={shop.googleMapsUrl}
          target="_blank"
          rel="noreferrer"
          className="flex items-start gap-2 text-sm text-foreground hover:text-primary"
        >
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
          <span>{shop.addressLine || 'View on Google Maps'}</span>
        </a>

        <div className="flex flex-wrap gap-2">
          {shop.pickupAvailable && (
            <span className="flex items-center gap-1 rounded-full bg-basil-50 px-3 py-1 text-xs font-medium font-display text-primary">
              <ShoppingBag className="h-3.5 w-3.5" />
              Pickup available
            </span>
          )}
          {shop.deliveryAvailable && (
            <span className="flex items-center gap-1 rounded-full bg-basil-50 px-3 py-1 text-xs font-medium font-display text-primary">
              <Bike className="h-3.5 w-3.5" />
              Delivery {shop.etaLabel ? `· ${shop.etaLabel}` : ''}
            </span>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3 rounded-2xl bg-secondary p-3 text-xs text-muted-foreground sm:grid-cols-3">
          <div>
            <p className="font-semibold text-foreground">Min. order</p>
            <p className="font-numeric">{formatPaiseToRupees(shop.minimumOrderInPaise)}</p>
          </div>
          {shop.deliveryAvailable && (
            <div>
              <p className="font-semibold text-foreground">Delivery charge</p>
              <p className="font-numeric">{formatPaiseToRupees(shop.deliveryChargeInPaise)}</p>
            </div>
          )}
          <div>
            <p className="font-semibold text-foreground">Cash on delivery</p>
            <p>{shop.codEnabled ? 'Available' : 'Not available'}</p>
          </div>
        </div>

        <div className="flex gap-2">
          <a
            href={shop.phoneHref}
            className={cn(
              'flex flex-1 items-center justify-center gap-2 rounded-xl border border-border py-2.5 text-sm font-semibold font-display text-foreground hover:bg-secondary'
            )}
          >
            <Phone className="h-4 w-4" />
            Call
          </a>
          {shop.whatsappUrl && (
            <a
              href={shop.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#25D366] py-2.5 text-sm font-semibold font-display text-white hover:brightness-95"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
