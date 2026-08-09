import { z } from 'zod'

export const productFormSchema = z
  .object({
    name: z.string().trim().min(2, 'Enter a product name'),
    description: z.string().trim().max(2000, 'Keep the description under 2000 characters').optional(),
    categoryId: z.string().min(1, 'Choose a category'),
    brand: z.string().trim().optional(),
    weight: z.string().trim().min(1, 'Enter a weight or unit, e.g. "500 g"'),
    sku: z.string().trim().min(1, 'SKU is required'),
    barcode: z.string().trim().optional(),

    mrp: z.coerce.number({ error: 'Enter the MRP' }).positive('MRP must be greater than 0'),
    sellingPrice: z.coerce.number({ error: 'Enter the selling price' }).positive('Selling price must be greater than 0'),
    stockQuantity: z.coerce.number({ error: 'Enter stock quantity' }).int().min(0, 'Stock cannot be negative'),

    isActive: z.boolean(),

    hasOffer: z.boolean(),
    offerDiscountPercent: z.coerce.number().min(1).max(90).optional(),
    offerValidUntil: z.string().optional(),
  })
  .refine((data) => data.sellingPrice <= data.mrp, {
    message: 'Selling price cannot be higher than MRP',
    path: ['sellingPrice'],
  })
  .refine((data) => !data.hasOffer || (data.offerDiscountPercent && data.offerValidUntil), {
    message: 'Set a discount % and end date for the offer',
    path: ['offerDiscountPercent'],
  })

export type ProductFormValues = z.infer<typeof productFormSchema>
export type ProductFormInput = z.input<typeof productFormSchema>
