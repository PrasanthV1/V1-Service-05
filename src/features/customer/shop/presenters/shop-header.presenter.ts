import type { Shop, ShopOpenState } from '@types'
import { computeDistanceKm, computeShopOpenState, estimateArrivalMinutes, formatWeeklySchedule } from '@lib/shop-status'

export interface ShopHeaderData {
  id: string
  name: string
  logoUrl: string | null
  bannerUrl: string | null
  about: string
  addressLine: string
  googleMapsUrl: string
  phoneHref: string
  phoneLabel: string
  whatsappUrl: string | null
  openState: ShopOpenState
  weeklySchedule: { day: string; hours: string }[]
  distanceLabel: string | null
  etaLabel: string | null
  rating: number
  totalReviews: number
  ratingBreakdown: { star: 5 | 4 | 3 | 2 | 1; count: number; percent: number }[]
  pickupAvailable: boolean
  deliveryAvailable: boolean
  deliveryChargeInPaise: number
  minimumOrderInPaise: number
  codEnabled: boolean
}

export function mapShopToHeaderData(
  shop: Shop,
  userCoords: { latitude: number; longitude: number } | null
): ShopHeaderData {
  const distanceKm = userCoords ? computeDistanceKm(userCoords, shop.location) : null
  const totalRatings = shop.totalReviews || 1

  return {
    id: shop.id,
    name: shop.name,
    logoUrl: shop.logoUrl,
    bannerUrl: shop.bannerUrl,
    about: shop.about,
    addressLine: [shop.location.address, shop.location.city, shop.location.pincode]
      .filter(Boolean)
      .join(', '),
    googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=${shop.location.latitude},${shop.location.longitude}`,
    phoneHref: `tel:${shop.phone}`,
    phoneLabel: shop.phone,
    whatsappUrl: shop.whatsapp ? `https://wa.me/${shop.whatsapp.replace(/\D/g, '')}` : null,
    openState: computeShopOpenState(shop.businessHours, shop.holidays),
    weeklySchedule: formatWeeklySchedule(shop.businessHours),
    distanceLabel:
      distanceKm !== null
        ? distanceKm < 1
          ? `${Math.round(distanceKm * 1000)} m away`
          : `${distanceKm.toFixed(1)} km away`
        : null,
    etaLabel: distanceKm !== null ? `${estimateArrivalMinutes(distanceKm)} min` : null,
    rating: shop.rating,
    totalReviews: shop.totalReviews,
    ratingBreakdown: ([5, 4, 3, 2, 1] as const).map((star) => {
      const count = shop.ratingBreakdown[String(star) as '5' | '4' | '3' | '2' | '1']
      return { star, count, percent: Math.round((count / totalRatings) * 100) }
    }),
    pickupAvailable: shop.pickupAvailable,
    deliveryAvailable: shop.deliveryAvailable,
    deliveryChargeInPaise: shop.deliveryChargeInPaise,
    minimumOrderInPaise: shop.minimumOrderInPaise,
    codEnabled: shop.codEnabled,
  }
}
