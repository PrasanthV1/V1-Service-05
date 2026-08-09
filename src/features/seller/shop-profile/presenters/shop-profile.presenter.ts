import type { Shop } from '@types'
import type { ShopProfileFormValues, ShopProfileFormInput } from '../schemas'

export function mapShopToFormValues(shop: Shop): ShopProfileFormInput {
  return {
    name: shop.name,
    about: shop.about,
    addressLine: shop.location.address,
    city: shop.location.city,
    state: shop.location.state,
    pincode: shop.location.pincode,
    latitude: shop.location.latitude,
    longitude: shop.location.longitude,
    phone: shop.phone,
    whatsapp: shop.whatsapp ?? '',
    pickupAvailable: shop.pickupAvailable,
    deliveryAvailable: shop.deliveryAvailable,
    deliveryRadiusKm: shop.deliveryRadiusKm,
    deliveryCharge: shop.deliveryChargeInPaise / 100,
    minimumOrder: shop.minimumOrderInPaise / 100,
    codEnabled: shop.codEnabled,
  }
}

export function buildShopUpdateFromForm(values: ShopProfileFormValues): Partial<Shop> {
  return {
    name: values.name,
    about: values.about ?? '',
    location: {
      address: values.addressLine,
      city: values.city,
      state: values.state,
      pincode: values.pincode,
      latitude: values.latitude,
      longitude: values.longitude,
    },
    phone: values.phone,
    whatsapp: values.whatsapp?.trim() ? values.whatsapp.trim() : null,
    pickupAvailable: values.pickupAvailable,
    deliveryAvailable: values.deliveryAvailable,
    deliveryRadiusKm: values.deliveryRadiusKm,
    deliveryChargeInPaise: Math.round(values.deliveryCharge * 100),
    minimumOrderInPaise: Math.round(values.minimumOrder * 100),
    codEnabled: values.codEnabled,
  }
}
