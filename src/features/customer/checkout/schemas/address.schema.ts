import { z } from 'zod'

export const addressSchema = z.object({
  label: z.enum(['Home', 'Work', 'Other']),
  line1: z.string().trim().min(4, 'Enter your house/flat and street'),
  line2: z.string().trim().optional(),
  city: z.string().trim().min(2, 'Enter your city'),
  state: z.string().trim().min(2, 'Enter your state'),
  pincode: z.string().trim().regex(/^\d{6}$/, 'Enter a valid 6-digit pincode'),
})
export type AddressFormValues = z.infer<typeof addressSchema>
