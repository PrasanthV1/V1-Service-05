import { z } from 'zod'

export const shopProfileSchema = z
  .object({
    name: z.string().trim().min(2, 'Enter your shop name'),
    about: z.string().trim().max(1000, 'Keep this under 1000 characters').optional(),

    addressLine: z.string().trim().min(4, 'Enter your shop address'),
    city: z.string().trim().min(2, 'Enter your city'),
    state: z.string().trim().min(2, 'Enter your state'),
    pincode: z.string().trim().regex(/^\d{6}$/, 'Enter a valid 6-digit pincode'),
    latitude: z.coerce.number(),
    longitude: z.coerce.number(),

    phone: z.string().trim().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit mobile number'),
    whatsapp: z.string().trim().optional(),

    pickupAvailable: z.boolean(),
    deliveryAvailable: z.boolean(),
    deliveryRadiusKm: z.coerce.number().min(0, 'Cannot be negative'),
    deliveryCharge: z.coerce.number().min(0, 'Cannot be negative'),
    minimumOrder: z.coerce.number().min(0, 'Cannot be negative'),
    codEnabled: z.boolean(),
  })
  .refine((data) => data.pickupAvailable || data.deliveryAvailable, {
    message: 'Enable at least one of Pickup or Delivery',
    path: ['deliveryAvailable'],
  })

export type ShopProfileFormValues = z.infer<typeof shopProfileSchema>
export type ShopProfileFormInput = z.input<typeof shopProfileSchema>
