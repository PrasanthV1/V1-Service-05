import { useRef } from 'react'
import { ImagePlus, X, Loader2 } from 'lucide-react'

interface ImageUploaderProps {
  images: string[]
  onAdd: (files: File[]) => void
  onRemove: (index: number) => void
  isUploading: boolean
}

export function ImageUploader({ images, onAdd, onRemove, isUploading }: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? [])
    if (files.length > 0) onAdd(files)
    event.target.value = ''
  }

  return (
    <div>
      <div className="flex flex-wrap gap-3">
        {images.map((url, index) => (
          <div key={url + index} className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-border">
            <img src={url} alt="" className="h-full w-full object-cover" />
            <button
              type="button"
              onClick={() => onRemove(index)}
              className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80"
              aria-label="Remove image"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={isUploading}
          className="flex h-24 w-24 shrink-0 flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-border text-muted-foreground hover:border-primary hover:text-primary disabled:opacity-50"
        >
          {isUploading ? <Loader2 className="h-5 w-5 animate-spin" /> : <ImagePlus className="h-5 w-5" />}
          <span className="text-[11px] font-medium">{isUploading ? 'Uploading' : 'Add photo'}</span>
        </button>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={handleFileChange}
      />
      <p className="mt-2 text-xs text-muted-foreground">First photo is used as the main image.</p>
    </div>
  )
}
