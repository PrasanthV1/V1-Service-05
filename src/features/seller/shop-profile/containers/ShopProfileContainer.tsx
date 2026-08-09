import { useMemo, useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useAuthStore } from '@store'
import { useGeolocation } from '@hooks'
import { shopsRepository, shopReviewsRepository } from '@services/repositories'
import { storageService } from '@services/firebase'
import { QUERY_KEYS } from '@config/constants'
import type { BusinessHours, ShopHoliday } from '@types'
import { ShopProfileView } from '../views/ShopProfileView'
import { useEditableShopQuery, useShopProfileReviewsQuery } from './useShopProfileQueries'
import { mapShopToFormValues, buildShopUpdateFromForm } from '../presenters'
import type { ShopProfileFormValues } from '../schemas'

export function ShopProfileContainer() {
  const user = useAuthStore((state) => state.user)
  const shopId = user?.role === 'seller' ? user.shopId : null
  const queryClient = useQueryClient()

  const shopQuery = useEditableShopQuery(shopId)
  const reviewsQuery = useShopProfileReviewsQuery(shopId)
  const geolocation = useGeolocation()

  const [logoUrl, setLogoUrl] = useState<string | null>(null)
  const [bannerUrl, setBannerUrl] = useState<string | null>(null)
  const [imagesInitialized, setImagesInitialized] = useState(false)
  const [isUploadingLogo, setIsUploadingLogo] = useState(false)
  const [isUploadingBanner, setIsUploadingBanner] = useState(false)

  const [businessHours, setBusinessHours] = useState<BusinessHours[]>([])
  const [holidays, setHolidays] = useState<ShopHoliday[]>([])
  const [structuredInitialized, setStructuredInitialized] = useState(false)

  const [pendingLocation, setPendingLocation] = useState<{ latitude: number; longitude: number } | null>(null)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [submitSuccess, setSubmitSuccess] = useState(false)

  if (shopQuery.data && !imagesInitialized) {
    setLogoUrl(shopQuery.data.logoUrl)
    setBannerUrl(shopQuery.data.bannerUrl)
    setImagesInitialized(true)
  }
  if (shopQuery.data && !structuredInitialized) {
    setBusinessHours(shopQuery.data.businessHours)
    setHolidays(shopQuery.data.holidays)
    setStructuredInitialized(true)
  }

  const defaultValues = useMemo(() => {
    if (!shopQuery.data) return null
    const base = mapShopToFormValues(shopQuery.data)
    return pendingLocation ? { ...base, latitude: pendingLocation.latitude, longitude: pendingLocation.longitude } : base
  }, [shopQuery.data, pendingLocation])

  const saveMutation = useMutation({
    mutationFn: async (values: ShopProfileFormValues) => {
      if (!shopId) throw new Error('Your shop is not set up yet')
      const updates = buildShopUpdateFromForm(values)
      await shopsRepository.update(shopId, { ...updates, logoUrl, bannerUrl, businessHours, holidays })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.shop(shopId ?? '') })
      setSubmitSuccess(true)
      setTimeout(() => setSubmitSuccess(false), 3000)
    },
    onError: (error) => {
      setSubmitError(error instanceof Error ? error.message : 'Could not save your shop profile.')
    },
  })

  const replyMutation = useMutation({
    mutationFn: ({ reviewId, replyText }: { reviewId: string; replyText: string }) =>
      shopReviewsRepository.reply(reviewId, replyText),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEYS.shopReviews(shopId ?? '') }),
  })

  async function handleLogoChange(file: File) {
    if (!shopId) return
    setIsUploadingLogo(true)
    try {
      const url = await storageService.uploadShopAsset(shopId, 'logo', file)
      setLogoUrl(url)
    } catch {
      setSubmitError('Could not upload the logo. Please try again.')
    } finally {
      setIsUploadingLogo(false)
    }
  }

  async function handleBannerChange(file: File) {
    if (!shopId) return
    setIsUploadingBanner(true)
    try {
      const url = await storageService.uploadShopAsset(shopId, 'banner', file)
      setBannerUrl(url)
    } catch {
      setSubmitError('Could not upload the banner. Please try again.')
    } finally {
      setIsUploadingBanner(false)
    }
  }

  function handleUseCurrentLocation() {
    if (geolocation.coords) setPendingLocation(geolocation.coords)
  }

  return (
    <ShopProfileView
      isLoading={shopQuery.isLoading}
      isError={shopQuery.isError}
      defaultValues={defaultValues}
      logoUrl={logoUrl}
      bannerUrl={bannerUrl}
      onLogoChange={handleLogoChange}
      onBannerChange={handleBannerChange}
      isUploadingLogo={isUploadingLogo}
      isUploadingBanner={isUploadingBanner}
      onUseCurrentLocation={handleUseCurrentLocation}
      isLocating={geolocation.status === 'loading'}
      businessHours={businessHours}
      onBusinessHoursChange={setBusinessHours}
      holidays={holidays}
      onHolidaysChange={setHolidays}
      rating={shopQuery.data?.rating ?? 0}
      totalReviews={shopQuery.data?.totalReviews ?? 0}
      reviews={reviewsQuery.data ?? []}
      reviewsLoading={reviewsQuery.isLoading}
      onReply={(reviewId, replyText) => replyMutation.mutateAsync({ reviewId, replyText })}
      onSubmit={(values) => {
        setSubmitError(null)
        saveMutation.mutate(values)
      }}
      isSubmitting={saveMutation.isPending}
      submitError={submitError}
      submitSuccess={submitSuccess}
    />
  )
}
