import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Input, Label, Button, Skeleton } from '@components/ui'
import { ErrorState } from '@components/common'
import type { Category } from '@types'
import { ImageUploader } from '../components'
import { productFormSchema, type ProductFormValues, type ProductFormInput } from '../schemas'

interface ProductFormViewProps {
  mode: 'create' | 'edit'
  isLoading: boolean
  isError: boolean
  defaultValues: ProductFormInput | null
  categories: Category[]
  images: string[]
  onAddImages: (files: File[]) => void
  onRemoveImage: (index: number) => void
  isUploadingImages: boolean
  onSubmit: (values: ProductFormValues) => void
  isSubmitting: boolean
  submitError: string | null
}

export function ProductFormView({
  mode,
  isLoading,
  isError,
  defaultValues,
  categories,
  images,
  onAddImages,
  onRemoveImage,
  isUploadingImages,
  onSubmit,
  isSubmitting,
  submitError,
}: ProductFormViewProps) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<ProductFormInput, unknown, ProductFormValues>({
    resolver: zodResolver(productFormSchema),
    values: defaultValues ?? undefined,
    defaultValues: {
      name: '',
      description: '',
      categoryId: '',
      brand: '',
      weight: '',
      sku: '',
      barcode: '',
      mrp: 0,
      sellingPrice: 0,
      stockQuantity: 0,
      isActive: true,
      hasOffer: false,
    },
  })

  const hasOffer = watch('hasOffer')
  const isActive = watch('isActive')

  if (isLoading) {
    return (
      <div className="flex flex-col gap-4">
        <Skeleton className="h-8 w-48 rounded-lg" />
        <Skeleton className="h-64 w-full rounded-2xl" />
      </div>
    )
  }

  if (isError) {
    return <ErrorState title="Couldn't load this product" />
  }

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-5 font-display text-lg font-bold text-foreground">
        {mode === 'create' ? 'Add Product' : 'Edit Product'}
      </h1>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5" noValidate>
        <section className="rounded-2xl border border-border bg-card p-4">
          <h2 className="mb-3 font-display text-sm font-semibold text-foreground">Photos</h2>
          <ImageUploader
            images={images}
            onAdd={onAddImages}
            onRemove={onRemoveImage}
            isUploading={isUploadingImages}
          />
        </section>

        <section className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4">
          <h2 className="font-display text-sm font-semibold text-foreground">Basic Details</h2>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="name">Product name</Label>
            <Input id="name" placeholder="Basmati Rice" {...register('name')} />
            {errors.name && <p className="text-xs font-medium text-destructive">{errors.name.message}</p>}
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="description">Description</Label>
            <textarea
              id="description"
              rows={3}
              placeholder="Describe the product…"
              className="rounded-xl border border-input bg-surface px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              {...register('description')}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="categoryId">Category</Label>
              <select
                id="categoryId"
                className="h-11 rounded-xl border border-input bg-surface px-3 text-sm text-foreground"
                {...register('categoryId')}
              >
                <option value="">Select…</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
              {errors.categoryId && (
                <p className="text-xs font-medium text-destructive">{errors.categoryId.message}</p>
              )}
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="brand">Brand (optional)</Label>
              <Input id="brand" {...register('brand')} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="weight">Weight / Unit</Label>
              <Input id="weight" placeholder="500 g" {...register('weight')} />
              {errors.weight && <p className="text-xs font-medium text-destructive">{errors.weight.message}</p>}
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="sku">SKU</Label>
              <Input id="sku" className="font-numeric" {...register('sku')} />
              {errors.sku && <p className="text-xs font-medium text-destructive">{errors.sku.message}</p>}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="barcode">Barcode (optional)</Label>
            <Input id="barcode" className="font-numeric" {...register('barcode')} />
          </div>
        </section>

        <section className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4">
          <h2 className="font-display text-sm font-semibold text-foreground">Pricing & Stock</h2>
          <div className="grid grid-cols-3 gap-3">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="mrp">MRP (₹)</Label>
              <Input id="mrp" type="number" step="0.01" className="font-numeric" {...register('mrp')} />
              {errors.mrp && <p className="text-xs font-medium text-destructive">{errors.mrp.message}</p>}
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="sellingPrice">Selling Price (₹)</Label>
              <Input id="sellingPrice" type="number" step="0.01" className="font-numeric" {...register('sellingPrice')} />
              {errors.sellingPrice && (
                <p className="text-xs font-medium text-destructive">{errors.sellingPrice.message}</p>
              )}
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="stockQuantity">Stock</Label>
              <Input id="stockQuantity" type="number" className="font-numeric" {...register('stockQuantity')} />
              {errors.stockQuantity && (
                <p className="text-xs font-medium text-destructive">{errors.stockQuantity.message}</p>
              )}
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-sm font-semibold text-foreground">Special Offer</h2>
            <label className="flex items-center gap-2 text-sm text-muted-foreground">
              <input type="checkbox" className="h-4 w-4 rounded border-input accent-primary" {...register('hasOffer')} />
              Enable
            </label>
          </div>
          {hasOffer && (
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="offerDiscountPercent">Discount %</Label>
                <Input
                  id="offerDiscountPercent"
                  type="number"
                  className="font-numeric"
                  {...register('offerDiscountPercent')}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="offerValidUntil">Valid until</Label>
                <Input id="offerValidUntil" type="date" className="font-numeric" {...register('offerValidUntil')} />
              </div>
              {errors.offerDiscountPercent && (
                <p className="col-span-2 text-xs font-medium text-destructive">
                  {errors.offerDiscountPercent.message}
                </p>
              )}
            </div>
          )}
        </section>

        <section className="flex items-center justify-between rounded-2xl border border-border bg-card p-4">
          <div>
            <h2 className="font-display text-sm font-semibold text-foreground">Listing Status</h2>
            <p className="text-xs text-muted-foreground">Inactive products are hidden from customers.</p>
          </div>
          <button
            type="button"
            onClick={() => setValue('isActive', !isActive)}
            className={
              isActive
                ? 'rounded-full bg-primary px-4 py-1.5 text-xs font-semibold font-display text-primary-foreground'
                : 'rounded-full bg-secondary px-4 py-1.5 text-xs font-semibold font-display text-muted-foreground'
            }
          >
            {isActive ? 'Active' : 'Inactive'}
          </button>
        </section>

        {submitError && (
          <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {submitError}
          </p>
        )}

        <Button type="submit" size="lg" isLoading={isSubmitting} disabled={isUploadingImages}>
          {mode === 'create' ? 'Add Product' : 'Save Changes'}
        </Button>
      </form>
    </div>
  )
}
