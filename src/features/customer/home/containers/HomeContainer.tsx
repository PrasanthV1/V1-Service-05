import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGeolocation } from '@hooks'
import { ROUTES } from '@config/routes'
import type { Category } from '@types'
import { HomeView } from '../views/HomeView'
import {
  useVerifiedShopsQuery,
  useTopLevelCategoriesQuery,
  usePopularProductsQuery,
  useTrendingProductsQuery,
  useOfferProductsQuery,
} from './useHomeQueries'
import { mapShopToCardData, mapProductToCardData } from '../presenters'

export function HomeContainer() {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const { coords } = useGeolocation()

  const shopsQuery = useVerifiedShopsQuery()
  const categoriesQuery = useTopLevelCategoriesQuery()
  const popularQuery = usePopularProductsQuery()
  const trendingQuery = useTrendingProductsQuery()
  const offersQuery = useOfferProductsQuery()

  const shops = useMemo(() => {
    const list = shopsQuery.data ?? []
    const mapped = list.map((shop) => mapShopToCardData(shop, coords))
    // Closer shops first once we have the user's location; otherwise
    // fall back to the rating-desc order the query already returned.
    return coords
      ? [...mapped].sort((a, b) => (a.distanceLabel ?? '').localeCompare(b.distanceLabel ?? ''))
      : mapped
  }, [shopsQuery.data, coords])

  const popularProducts = useMemo(
    () => (popularQuery.data ?? []).map(mapProductToCardData),
    [popularQuery.data]
  )
  const trendingProducts = useMemo(
    () => (trendingQuery.data ?? []).map(mapProductToCardData),
    [trendingQuery.data]
  )
  const offerProducts = useMemo(
    () => (offersQuery.data ?? []).map(mapProductToCardData),
    [offersQuery.data]
  )

  function handleCategorySelect(category: Category) {
    navigate(`${ROUTES.customer.search}?category=${category.slug}`)
  }

  return (
    <HomeView
      searchQuery={searchQuery}
      onSearchQueryChange={setSearchQuery}
      onCategorySelect={handleCategorySelect}
      categories={categoriesQuery.data ?? []}
      categoriesLoading={categoriesQuery.isLoading}
      shops={shops}
      shopsLoading={shopsQuery.isLoading}
      shopsError={shopsQuery.isError}
      onRetryShops={() => shopsQuery.refetch()}
      offerProducts={offerProducts}
      offersLoading={offersQuery.isLoading}
      popularProducts={popularProducts}
      popularLoading={popularQuery.isLoading}
      trendingProducts={trendingProducts}
      trendingLoading={trendingQuery.isLoading}
    />
  )
}
