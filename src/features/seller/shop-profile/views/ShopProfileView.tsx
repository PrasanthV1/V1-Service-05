import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Star, MapPinned } from 'lucide-react'
import { Input, Label, Button, Skeleton } from '@components/ui'
import { ErrorState } from '@components/common'
import type { BusinessHours, ShopHoliday, ShopReview } from '@types'
import { LogoBannerUploader, WeeklyHoursEditor, HolidayManager, SellerReviewItem } from '../components'
import { shopProfileSchema, type ShopProfileFormValues, type ShopProfileFormInput } from '../schemas'

interface ShopProfileViewProps {
  isLoading: boolean
  isError: boolean

  defaultValues: ShopProfileFormInput | null
  logoUrl: string | null
  bannerUrl: string | null
  onLogoChange: (file: File) => void
  onBannerChange: (file: File) => void
  isUploadingLogo: boolean
  isUploadingBanner: boolean
  onUseCurrentLocation: () => void
  isLocating: boolean

  businessHours: BusinessHours[]
  onBusinessHoursChange: (hours: BusinessHours[]) => void
  holidays: ShopHoliday[]
  onHolidaysChange: (holidays: ShopHoliday[]) => void

  rating: number
  totalReviews: number
  reviews: ShopReview[]
  reviewsLoading: boolean
  onReply: (reviewId: string, replyText: string) => Promise<void>

  onSubmit: (values: ShopProfileFormValues) => void
  isSubmitting: boolean
  submitError: string | null
  submitSuccess: boolean
}

export function ShopProfileView({
  isLoading,
  isError,
  defaultValues,
  logoUrl,
  bannerUrl,
  onLogoChange,
  onBannerChange,
  isUploadingLogo,
  isUploadingBanner,
  onUseCurrentLocation,
  isLocating,
  businessHours,
  onBusinessHoursChange,
  holidays,
  onHolidaysChange,
  rating,
  totalReviews,
  reviews,
  reviewsLoading,
  onReply,
  onSubmit,
  isSubmitting,
  submitError,
  submitSuccess,
}: ShopProfileViewProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ShopProfileFormInput, unknown, ShopProfileFormValues>({
    resolver: zodResolver(shopProfileSchema),
    values: defaultValues ?? undefined,
    defaultValues: {
      name: '',
      about: '',
      addressLine: '',
      city: '',
      state: '',
      pincode: '',
      latitude: 0,
      longitude: 0,
      phone: '',
      whatsapp: '',
      pickupAvailable: true,
      deliveryAvailable: false,
      deliveryRadiusKm: 3,
      deliveryCharge: 0,
      minimumOrder: 0,
      codEnabled: false,
    },
  })

  if (isLoading) {
    return (
      <div className="flex flex-col gap-4">
        <Skeleton className="h-48 w-full rounded-2xl" />
        <Skeleton className="h-64 w-full rounded-2xl" />
      </div>
    )
  }

  if (isError) {
    return <ErrorState title="Couldn't load your shop profile" />
  }

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-5 font-display text-lg font-bold text-foreground">Shop Profile</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5" noValidate>
        <div className="pb-8">
          <LogoBannerUploader
            logoUrl={logoUrl}
            bannerUrl={bannerUrl}
            onLogoChange={onLogoChange}
            onBannerChange={onBannerChange}
            isUploadingLogo={isUploadingLogo}
            isUploadingBanner={isUploadingBanner}
          />
        </div>

        <section className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4">
          <h2 className="font-display text-sm font-semibold text-foreground">Basic Info</h2>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="name">Shop name</Label>
            <Input id="name" {...register('name')} />
            {errors.name && <p className="text-xs font-medium text-destructive">{errors.name.message}</p>}
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="about">About</Label>
            <textarea
              id="about"
              rows={3}
              className="rounded-xl border border-input bg-surface px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              {...register('about')}
            />
          </div>
        </section>

        <section className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4">
          <h2 className="font-display text-sm font-semibold text-foreground">Address</h2>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="addressLine">Address</Label>
            <Input id="addressLine" {...register('addressLine')} />
            {errors.addressLine && <p className="text-xs font-medium text-destructive">{errors.addressLine.message}</p>}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="city">City</Label>
              <Input id="city" {...register('city')} />
              {errors.city && <p className="text-xs font-medium text-destructive">{errors.city.message}</p>}
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="state">State</Label>
              <Input id="state" {...register('state')} />
              {errors.state && <p className="text-xs font-medium text-destructive">{errors.state.message}</p>}
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="pincode">Pincode</Label>
            <Input id="pincode" className="font-numeric" maxLength={6} {...register('pincode')} />
            {errors.pincode && <p className="text-xs font-medium text-destructive">{errors.pincode.message}</p>}
          </div>

          <Button type="button" variant="outline" size="sm" onClick={onUseCurrentLocation} isLoading={isLocating} className="w-fit">
            <MapPinned className="h-4 w-4" />
            Use my current location for map pin
          </Button>
        </section>

        <section className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4">
          <h2 className="font-display text-sm font-semibold text-foreground">Contact</h2>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" className="font-numeric" {...register('phone')} />
              {errors.phone && <p className="text-xs font-medium text-destructive">{errors.phone.message}</p>}
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="whatsapp">WhatsApp (optional)</Label>
              <Input id="whatsapp" className="font-numeric" {...register('whatsapp')} />
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4">
          <h2 className="font-display text-sm font-semibold text-foreground">Pickup & Delivery</h2>
          <div className="flex gap-4">
            <label className="flex items-center gap-2 text-sm text-foreground">
              <input type="checkbox" className="h-4 w-4 rounded border-input accent-primary" {...register('pickupAvailable')} />
              Pickup available
            </label>
            <label className="flex items-center gap-2 text-sm text-foreground">
              <input type="checkbox" className="h-4 w-4 rounded border-input accent-primary" {...register('deliveryAvailable')} />
              Delivery available
            </label>
          </div>
          {errors.deliveryAvailable && (
            <p className="text-xs font-medium text-destructive">{errors.deliveryAvailable.message}</p>
          )}

          <div className="grid grid-cols-3 gap-3">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="deliveryRadiusKm">Delivery radius (km)</Label>
              <Input id="deliveryRadiusKm" type="number" step="0.5" className="font-numeric" {...register('deliveryRadiusKm')} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="deliveryCharge">Delivery charge (₹)</Label>
              <Input id="deliveryCharge" type="number" step="1" className="font-numeric" {...register('deliveryCharge')} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="minimumOrder">Minimum order (₹)</Label>
              <Input id="minimumOrder" type="number" step="1" className="font-numeric" {...register('minimumOrder')} />
            </div>
          </div>

          <label className="flex items-center gap-2 text-sm text-foreground">
            <input type="checkbox" className="h-4 w-4 rounded border-input accent-primary" {...register('codEnabled')} />
            Accept Cash on Delivery
          </label>
        </section>

        <section className="rounded-2xl border border-border bg-card p-4">
          <h2 className="mb-3 font-display text-sm font-semibold text-foreground">Business Hours</h2>
          <WeeklyHoursEditor hours={businessHours} onChange={onBusinessHoursChange} />
        </section>

        <section className="rounded-2xl border border-border bg-card p-4">
          <h2 className="mb-3 font-display text-sm font-semibold text-foreground">Holidays</h2>
          <HolidayManager holidays={holidays} onChange={onHolidaysChange} />
        </section>

        {submitError && (
          <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {submitError}
          </p>
        )}
        {submitSuccess && (
          <p className="rounded-lg bg-success/10 px-3 py-2 text-sm text-success">Shop profile saved.</p>
        )}

        <Button type="submit" size="lg" isLoading={isSubmitting} disabled={isUploadingLogo || isUploadingBanner}>
          Save Changes
        </Button>
      </form>

      <section className="mt-6 rounded-2xl border border-border bg-card p-4">
        <h2 className="mb-3 font-display text-sm font-semibold text-foreground">Ratings & Reviews</h2>
        <div className="mb-3 flex items-center gap-2">
          <Star className="h-5 w-5 fill-warning text-warning" />
          <span className="font-numeric text-lg font-bold text-foreground">{rating.toFixed(1)}</span>
          <span className="text-sm text-muted-foreground">({totalReviews} reviews)</span>
        </div>

        {reviewsLoading ? (
          <p className="text-sm text-muted-foreground">Loading reviews…</p>
        ) : reviews.length === 0 ? (
          <p className="text-sm text-muted-foreground">No reviews yet.</p>
        ) : (
          <div>
            {reviews.map((review) => (
              <SellerReviewItem key={review.id} review={review} onReply={(text) => onReply(review.id, text)} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
