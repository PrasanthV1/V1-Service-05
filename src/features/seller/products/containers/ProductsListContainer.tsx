import { useMemo, useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useAuthStore } from '@store'
import { useTopLevelCategoriesQuery } from '@hooks'
import { productsRepository } from '@services/repositories'
import { QUERY_KEYS } from '@config/constants'
import { ProductsListView } from '../views/ProductsListView'
import { useSellerInventoryQuery } from './useProductManagementQueries'
import { mapProductToInventoryRow, type InventoryRowData } from '../presenters'
import type { StatusFilter } from '../components'

export function ProductsListContainer() {
  const user = useAuthStore((state) => state.user)
  const shopId = user?.role === 'seller' ? user.shopId : null
  const queryClient = useQueryClient()

  const inventoryQuery = useSellerInventoryQuery(shopId)
  const categoriesQuery = useTopLevelCategoriesQuery()

  const [searchQuery, setSearchQuery] = useState('')
  const [categoryId, setCategoryId] = useState<string | null>(null)
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [deleteTarget, setDeleteTarget] = useState<InventoryRowData | null>(null)

  function invalidateInventory() {
    queryClient.invalidateQueries({ queryKey: QUERY_KEYS.shopProducts(shopId ?? '') })
  }

  const toggleActiveMutation = useMutation({
    mutationFn: ({ productId, isActive }: { productId: string; isActive: boolean }) =>
      productsRepository.setActive(productId, isActive),
    onSuccess: invalidateInventory,
  })

  const deleteMutation = useMutation({
    mutationFn: (productId: string) => productsRepository.delete(productId),
    onSuccess: () => {
      invalidateInventory()
      setDeleteTarget(null)
    },
  })

  const allRows = useMemo(
    () => (inventoryQuery.data ?? []).map(mapProductToInventoryRow),
    [inventoryQuery.data]
  )

  const filteredRows = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return allRows.filter((row) => {
      if (query && !row.name.toLowerCase().includes(query) && !row.sku.toLowerCase().includes(query)) {
        return false
      }
      if (categoryId && row.categoryId !== categoryId) return false
      if (statusFilter === 'active' && !row.isActive) return false
      if (statusFilter === 'inactive' && row.isActive) return false
      if (statusFilter === 'low_stock' && row.stockTone !== 'low') return false
      if (statusFilter === 'out_of_stock' && row.stockTone !== 'out') return false
      return true
    })
  }, [allRows, searchQuery, categoryId, statusFilter])

  function handleToggleActive(productId: string) {
    const product = allRows.find((row) => row.id === productId)
    if (!product) return
    toggleActiveMutation.mutate({ productId, isActive: !product.isActive })
  }

  return (
    <ProductsListView
      isLoading={inventoryQuery.isLoading}
      isError={inventoryQuery.isError}
      onRetry={() => inventoryQuery.refetch()}
      products={filteredRows}
      totalCount={allRows.length}
      categories={categoriesQuery.data ?? []}
      searchQuery={searchQuery}
      onSearchQueryChange={setSearchQuery}
      categoryId={categoryId}
      onCategoryChange={setCategoryId}
      statusFilter={statusFilter}
      onStatusFilterChange={setStatusFilter}
      onToggleActive={handleToggleActive}
      deleteTarget={deleteTarget}
      onRequestDelete={setDeleteTarget}
      onCancelDelete={() => setDeleteTarget(null)}
      onConfirmDelete={() => deleteTarget && deleteMutation.mutate(deleteTarget.id)}
      isDeleting={deleteMutation.isPending}
    />
  )
}
