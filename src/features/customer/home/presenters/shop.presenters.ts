import type { Shop, ShopOpenState } from '@types'
import { computeDistanceKm, computeShopOpenState, estimateArrivalMinutes } from '@lib/shop-status'

export interface NearbyShopCardData {
  id: string
  name: string
  logoUrl: string | null
  bannerUrl: string | null
  rating: number
  totalReviews: number
  distanceLabel: string | null
  etaLabel: string | null
  openState: ShopOpenState
  deliveryAvailable: boolean
  pickupAvailable: boolean
}

export function mapShopToCardData(
  shop: Shop,
  userCoords: { latitude: number; longitude: number } | null
): NearbyShopCardData {
  const distanceKm = userCoords ? computeDistanceKm(userCoords, shop.location) : null

  return {
    id: shop.id,
    name: shop.name,
    logoUrl: shop.logoUrl,
    bannerUrl: shop.bannerUrl,
    rating: shop.rating,
    totalReviews: shop.totalReviews,
    distanceLabel:
      distanceKm !== null
        ? distanceKm < 1
          ? `${Math.round(distanceKm * 1000)} m`
          : `${distanceKm.toFixed(1)} km`
        : null,
    etaLabel: distanceKm !== null ? `${estimateArrivalMinutes(distanceKm)} min` : null,
    openState: computeShopOpenState(shop.businessHours, shop.holidays),
    deliveryAvailable: shop.deliveryAvailable,
    pickupAvailable: shop.pickupAvailable,
  }
}
