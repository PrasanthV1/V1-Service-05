import type { Category } from '@types'
import { Skeleton } from '@components/ui'
import { ShopCard, ProductCard, EmptyState } from '@components/common'
import { ShoppingBasket, Store, Sparkles, TrendingUp } from 'lucide-react'
import { SectionHeader, CategoryChip, OfferCard, HomeSearchBar } from '../components'
import type { NearbyShopCardData, ProductCardData } from '../presenters'

interface HomeViewProps {
  searchQuery: string
  onSearchQueryChange: (query: string) => void
  onCategorySelect: (category: Category) => void

  categories: Category[]
  categoriesLoading: boolean

  shops: NearbyShopCardData[]
  shopsLoading: boolean
  shopsError: boolean
  onRetryShops: () => void

  offerProducts: ProductCardData[]
  offersLoading: boolean

  popularProducts: ProductCardData[]
  popularLoading: boolean

  trendingProducts: ProductCardData[]
  trendingLoading: boolean
}

function HorizontalScroller({ children }: { children: React.ReactNode }) {
  return (
    <div className="scrollbar-none -mx-4 flex gap-3 overflow-x-auto px-4 pb-1 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 lg:grid-cols-4">
      {children}
    </div>
  )
}

function CardSkeletonRow({ count, height }: { count: number; height: string }) {
  return (
    <div className="flex gap-3 overflow-hidden">
      {Array.from({ length: count }).map((_, i) => (
        <Skeleton key={i} className={`w-40 shrink-0 ${height} rounded-2xl sm:w-full`} />
      ))}
    </div>
  )
}

export function HomeView({
  searchQuery,
  onSearchQueryChange,
  onCategorySelect,
  categories,
  categoriesLoading,
  shops,
  shopsLoading,
  shopsError,
  onRetryShops,
  offerProducts,
  offersLoading,
  popularProducts,
  popularLoading,
  trendingProducts,
  trendingLoading,
}: HomeViewProps) {
  const query = searchQuery.trim().toLowerCase()
  const filteredShops = query ? shops.filter((s) => s.name.toLowerCase().includes(query)) : shops

  return (
    <div className="flex flex-col gap-7">
      <HomeSearchBar onQueryChange={onSearchQueryChange} />

      {/* Categories */}
      <section>
        <SectionHeader title="Categories" />
        {categoriesLoading ? (
          <div className="flex gap-3 overflow-hidden">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-[88px] w-20 shrink-0 rounded-2xl" />
            ))}
          </div>
        ) : categories.length === 0 ? (
          <EmptyState
            icon={<ShoppingBasket className="h-8 w-8" />}
            title="No categories yet"
            description="Categories will appear here once shops add their catalog."
          />
        ) : (
          <div className="scrollbar-none -mx-4 flex gap-4 overflow-x-auto px-4 pb-1">
            {categories.map((category) => (
              <CategoryChip key={category.id} category={category} onSelect={onCategorySelect} />
            ))}
          </div>
        )}
      </section>

      {/* Offers */}
      {(offersLoading || offerProducts.length > 0) && (
        <section>
          <SectionHeader
            title="Today's Offers"
            action={<Sparkles className="h-4 w-4 text-accent" />}
          />
          {offersLoading ? (
            <CardSkeletonRow count={3} height="h-24" />
          ) : (
            <div className="scrollbar-none -mx-4 flex gap-3 overflow-x-auto px-4 pb-1 sm:mx-0 sm:grid sm:grid-cols-2 sm:px-0 lg:grid-cols-3">
              {offerProducts.map((product) => (
                <OfferCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </section>
      )}

      {/* Nearby shops */}
      <section>
        <SectionHeader title="Nearby Grocery Shops" />
        {shopsLoading ? (
          <CardSkeletonRow count={3} height="h-52" />
        ) : shopsError ? (
          <EmptyState
            icon={<Store className="h-8 w-8" />}
            title="Couldn't load shops"
            description="Check your connection and try again."
            actionLabel="Retry"
            onAction={onRetryShops}
          />
        ) : filteredShops.length === 0 ? (
          <EmptyState
            icon={<Store className="h-8 w-8" />}
            title={query ? 'No shops match your search' : 'No shops nearby yet'}
            description={query ? 'Try a different search term.' : 'Verified shops will show up here as they join V1 Service.'}
          />
        ) : (
          <HorizontalScroller>
            {filteredShops.map((shop) => (
              <ShopCard key={shop.id} shop={shop} />
            ))}
          </HorizontalScroller>
        )}
      </section>

      {/* Popular products */}
      <section>
        <SectionHeader title="Popular Products" />
        {popularLoading ? (
          <CardSkeletonRow count={4} height="h-56" />
        ) : popularProducts.length === 0 ? (
          <EmptyState title="No popular products yet" />
        ) : (
          <HorizontalScroller>
            {popularProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </HorizontalScroller>
        )}
      </section>

      {/* Trending products */}
      <section>
        <SectionHeader
          title="Trending Products"
          action={<TrendingUp className="h-4 w-4 text-primary" />}
        />
        {trendingLoading ? (
          <CardSkeletonRow count={4} height="h-56" />
        ) : trendingProducts.length === 0 ? (
          <EmptyState title="No trending products yet" />
        ) : (
          <HorizontalScroller>
            {trendingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </HorizontalScroller>
        )}
      </section>
    </div>
  )
}
