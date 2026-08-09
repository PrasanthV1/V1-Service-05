import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useAuthStore } from '@store'
import { useTopLevelCategoriesQuery } from '@hooks'
import { productsRepository } from '@services/repositories'
import { storageService } from '@services/firebase'
import { QUERY_KEYS } from '@config/constants'
import { ROUTES } from '@config/routes'
import { ProductFormView } from '../views/ProductFormView'
import { useSellerProductQuery } from './useProductManagementQueries'
import { mapProductToFormValues, buildProductFromForm } from '../presenters'
import type { ProductFormValues } from '../schemas'

export function ProductFormContainer() {
  const { productId } = useParams<{ productId: string }>()
  const mode = productId ? 'edit' : 'create'
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const user = useAuthStore((state) => state.user)
  const shopId = user?.role === 'seller' ? user.shopId : null

  const productQuery = useSellerProductQuery(productId)
  const categoriesQuery = useTopLevelCategoriesQuery()

  const [images, setImages] = useState<string[]>([])
  const [imagesInitialized, setImagesInitialized] = useState(false)
  const [isUploadingImages, setIsUploadingImages] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  if (productQuery.data && !imagesInitialized) {
    setImages(productQuery.data.images)
    setImagesInitialized(true)
  }

  const defaultValues = useMemo(
    () => (productQuery.data ? mapProductToFormValues(productQuery.data) : null),
    [productQuery.data]
  )

  const saveMutation = useMutation({
    mutationFn: async (values: ProductFormValues) => {
      if (!shopId) throw new Error('Your shop is not set up yet')

      const id = mode === 'edit' && productId ? productId : productsRepository.newId()
      const product = buildProductFromForm(values, {
        id,
        shopId,
        images,
        existingRating: productQuery.data?.rating,
        existingTotalReviews: productQuery.data?.totalReviews,
        existingCreatedAt: productQuery.data?.createdAt,
      })

      if (mode === 'edit') {
        await productsRepository.update(id, product)
      } else {
        await productsRepository.create(product)
      }
      return product
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.shopProducts(shopId ?? '') })
      navigate(ROUTES.seller.products)
    },
    onError: (error) => {
      setSubmitError(error instanceof Error ? error.message : 'Could not save this product. Please try again.')
    },
  })

  async function handleAddImages(files: File[]) {
    if (!shopId) return
    setIsUploadingImages(true)
    try {
      const tempProductId = productId ?? 'draft-' + Date.now()
      const uploaded = await Promise.all(
        files.map((file) => storageService.uploadProductImage(shopId, tempProductId, file))
      )
      setImages((prev) => [...prev, ...uploaded])
    } catch {
      setSubmitError('Could not upload one or more images. Please try again.')
    } finally {
      setIsUploadingImages(false)
    }
  }

  function handleRemoveImage(index: number) {
    setImages((prev) => prev.filter((_, i) => i !== index))
  }

  return (
    <ProductFormView
      mode={mode}
      isLoading={mode === 'edit' && productQuery.isLoading}
      isError={mode === 'edit' && productQuery.isError}
      defaultValues={defaultValues}
      categories={categoriesQuery.data ?? []}
      images={images}
      onAddImages={handleAddImages}
      onRemoveImage={handleRemoveImage}
      isUploadingImages={isUploadingImages}
      onSubmit={(values) => {
        setSubmitError(null)
        saveMutation.mutate(values)
      }}
      isSubmitting={saveMutation.isPending}
      submitError={submitError}
    />
  )
}
