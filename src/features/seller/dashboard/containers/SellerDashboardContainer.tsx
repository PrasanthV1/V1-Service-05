import { useMemo } from 'react'
import { useAuthStore } from '@store'
import { SellerDashboardView } from '../views/SellerDashboardView'
import { useSellerShopQuery, useSellerOrdersQuery, useSellerProductsQuery } from './useDashboardQueries'
import { computeDashboardMetrics } from '../presenters'

export function SellerDashboardContainer() {
  const user = useAuthStore((state) => state.user)
  const shopId = user?.role === 'seller' ? user.shopId : null

  const shopQuery = useSellerShopQuery(shopId)
  const ordersQuery = useSellerOrdersQuery(shopId)
  const productsQuery = useSellerProductsQuery(shopId)

  const isLoading = shopQuery.isLoading || ordersQuery.isLoading || productsQuery.isLoading
  const isError = shopQuery.isError || ordersQuery.isError || productsQuery.isError

  const metrics = useMemo(() => {
    if (!ordersQuery.data || !productsQuery.data) return null
    return computeDashboardMetrics(ordersQuery.data, productsQuery.data)
  }, [ordersQuery.data, productsQuery.data])

  return (
    <SellerDashboardView
      isLoading={isLoading}
      isError={isError}
      onRetry={() => {
        shopQuery.refetch()
        ordersQuery.refetch()
        productsQuery.refetch()
      }}
      shopName={shopQuery.data?.name ?? null}
      verificationStatus={shopQuery.data?.verificationStatus ?? null}
      metrics={metrics}
      recentOrders={ordersQuery.data ?? []}
    />
  )
}
