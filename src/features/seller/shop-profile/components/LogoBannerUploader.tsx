import { useRef } from 'react'
import { Camera, Loader2, Store } from 'lucide-react'

interface LogoBannerUploaderProps {
  logoUrl: string | null
  bannerUrl: string | null
  onLogoChange: (file: File) => void
  onBannerChange: (file: File) => void
  isUploadingLogo: boolean
  isUploadingBanner: boolean
}

export function LogoBannerUploader({
  logoUrl,
  bannerUrl,
  onLogoChange,
  onBannerChange,
  isUploadingLogo,
  isUploadingBanner,
}: LogoBannerUploaderProps) {
  const logoInputRef = useRef<HTMLInputElement>(null)
  const bannerInputRef = useRef<HTMLInputElement>(null)

  return (
    <div className="relative">
      <div className="relative h-36 w-full overflow-hidden rounded-2xl bg-secondary sm:h-48">
        {bannerUrl ? (
          <img src={bannerUrl} alt="" className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-muted-foreground">
            <Store className="h-8 w-8" />
          </div>
        )}
        <button
          type="button"
          onClick={() => bannerInputRef.current?.click()}
          disabled={isUploadingBanner}
          className="absolute bottom-2 right-2 flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 text-xs font-medium text-white hover:bg-black/75"
        >
          {isUploadingBanner ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Camera className="h-3.5 w-3.5" />}
          Change banner
        </button>
      </div>

      <div className="absolute -bottom-8 left-4 flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl border-4 border-background bg-surface shadow-[var(--shadow-soft-sm)]">
        {logoUrl ? (
          <img src={logoUrl} alt="" className="h-full w-full object-cover" />
        ) : (
          <Store className="h-7 w-7 text-muted-foreground" />
        )}
        <button
          type="button"
          onClick={() => logoInputRef.current?.click()}
          disabled={isUploadingLogo}
          className="absolute inset-0 flex items-center justify-center bg-black/40 text-white opacity-0 hover:opacity-100"
          aria-label="Change logo"
        >
          {isUploadingLogo ? <Loader2 className="h-4 w-4 animate-spin" /> : <Camera className="h-4 w-4" />}
        </button>
      </div>

      <input
        ref={logoInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => e.target.files?.[0] && onLogoChange(e.target.files[0])}
      />
      <input
        ref={bannerInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => e.target.files?.[0] && onBannerChange(e.target.files[0])}
      />
    </div>
  )
}
