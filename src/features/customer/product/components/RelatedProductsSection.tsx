import { Skeleton } from '@components/ui'
import { ProductCard } from '@components/common'
import type { ProductCardData } from '@features/customer/home/presenters'

interface RelatedProductsSectionProps {
  products: ProductCardData[]
  isLoading: boolean
}

export function RelatedProductsSection({ products, isLoading }: RelatedProductsSectionProps) {
  if (!isLoading && products.length === 0) return null

  return (
    <section>
      <h2 className="mb-3 font-display text-base font-bold text-foreground">Related Products</h2>
      {isLoading ? (
        <div className="flex gap-3 overflow-hidden">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-56 w-40 shrink-0 rounded-2xl" />
          ))}
        </div>
      ) : (
        <div className="scrollbar-none -mx-4 flex gap-3 overflow-x-auto px-4 pb-1 sm:mx-0 sm:grid sm:grid-cols-3 sm:px-0 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  )
}
