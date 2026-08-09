import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Package } from 'lucide-react'
import { cn } from '@lib/utils'

export function ProductImageGallery({ images }: { images: string[] }) {
  const [activeIndex, setActiveIndex] = useState(0)

  if (images.length === 0) {
    return (
      <div className="flex h-72 w-full items-center justify-center rounded-3xl bg-secondary sm:h-96">
        <Package className="h-12 w-12 text-muted-foreground" />
      </div>
    )
  }

  return (
    <div>
      <div className="relative h-72 w-full overflow-hidden rounded-3xl bg-secondary sm:h-96">
        <AnimatePresence mode="wait">
          <motion.img
            key={activeIndex}
            src={images[activeIndex]}
            alt=""
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="h-full w-full object-cover"
          />
        </AnimatePresence>
      </div>

      {images.length > 1 && (
        <div className="mt-3 flex justify-center gap-2">
          {images.map((image, index) => (
            <button
              key={image + index}
              onClick={() => setActiveIndex(index)}
              className={cn(
                'h-2 rounded-full transition-all duration-200',
                index === activeIndex ? 'w-6 bg-primary' : 'w-2 bg-border'
              )}
              aria-label={`View image ${index + 1}`}
            />
          ))}
        </div>
      )}

      {images.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto">
          {images.map((image, index) => (
            <button
              key={image + index}
              onClick={() => setActiveIndex(index)}
              className={cn(
                'h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 transition-colors',
                index === activeIndex ? 'border-primary' : 'border-transparent'
              )}
            >
              <img src={image} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
