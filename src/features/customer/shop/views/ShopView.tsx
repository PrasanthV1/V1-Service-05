import { Package } from 'lucide-react'
import { Skeleton } from '@components/ui'
import { EmptyState, ErrorState, ProductCard } from '@components/common'
import type { Category } from '@types'
import { ShopHeader, BusinessHoursList, CategoryTabs, ReviewsSection } from '../components'
import type { ShopHeaderData, ReviewItemData } from '../presenters'
import type { ProductCardData } from '@features/customer/home/presenters'

interface ShopViewProps {
  isLoading: boolean
  isError: boolean
  onRetry: () => void
  shop: ShopHeaderData | null

  categories: Category[]
  activeCategoryId: string | null
  onCategorySelect: (categoryId: string | null) => void

  products: ProductCardData[]
  productsLoading: boolean

  cartQuantities: Record<string, number>
  onAddToCart: (product: ProductCardData) => void
  onIncrement: (productId: string) => void
  onDecrement: (productId: string) => void

  reviews: ReviewItemData[]
  reviewsLoading: boolean
}

export function ShopView({
  isLoading,
  isError,
  onRetry,
  shop,
  categories,
  activeCategoryId,
  onCategorySelect,
  products,
  productsLoading,
  cartQuantities,
  onAddToCart,
  onIncrement,
  onDecrement,
  reviews,
  reviewsLoading,
}: ShopViewProps) {
  if (isLoading) {
    return (
      <div className="flex flex-col gap-4">
        <Skeleton className="h-56 w-full rounded-3xl" />
        <Skeleton className="h-32 w-full rounded-2xl" />
      </div>
    )
  }

  if (isError || !shop) {
    return <ErrorState title="Couldn't load this shop" onRetry={onRetry} />
  }

  return (
    <div className="flex flex-col gap-5">
      <ShopHeader shop={shop} />

      <section>
        <h2 className="mb-3 font-display text-base font-bold text-foreground">Products</h2>
        {categories.length > 0 && (
          <div className="mb-3">
            <CategoryTabs
              categories={categories}
              activeCategoryId={activeCategoryId}
              onSelect={onCategorySelect}
            />
          </div>
        )}

        {productsLoading ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-56 rounded-2xl" />
            ))}
          </div>
        ) : products.length === 0 ? (
          <EmptyState
            icon={<Package className="h-8 w-8" />}
            title="No products in this category yet"
            description="Check back soon, or browse other categories."
          />
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                cartQuantity={cartQuantities[product.id] ?? 0}
                onAddToCart={() => onAddToCart(product)}
                onIncrement={() => onIncrement(product.id)}
                onDecrement={() => onDecrement(product.id)}
              />
            ))}
          </div>
        )}
      </section>

      <BusinessHoursList schedule={shop.weeklySchedule} />

      <ReviewsSection shop={shop} reviews={reviews} isLoading={reviewsLoading} />
    </div>
  )
}
