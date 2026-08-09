import { Link } from 'react-router-dom'
import { Package, Plus } from 'lucide-react'
import { Skeleton, Button } from '@components/ui'
import { EmptyState, ErrorState } from '@components/common'
import { ROUTES } from '@config/routes'
import type { Category } from '@types'
import { InventoryFilters, InventoryRow, DeleteProductDialog, type StatusFilter } from '../components'
import type { InventoryRowData } from '../presenters'

interface ProductsListViewProps {
  isLoading: boolean
  isError: boolean
  onRetry: () => void
  products: InventoryRowData[]
  totalCount: number

  categories: Category[]
  searchQuery: string
  onSearchQueryChange: (value: string) => void
  categoryId: string | null
  onCategoryChange: (categoryId: string | null) => void
  statusFilter: StatusFilter
  onStatusFilterChange: (status: StatusFilter) => void

  onToggleActive: (productId: string) => void
  deleteTarget: InventoryRowData | null
  onRequestDelete: (product: InventoryRowData) => void
  onCancelDelete: () => void
  onConfirmDelete: () => void
  isDeleting: boolean
}

export function ProductsListView({
  isLoading,
  isError,
  onRetry,
  products,
  totalCount,
  categories,
  searchQuery,
  onSearchQueryChange,
  categoryId,
  onCategoryChange,
  statusFilter,
  onStatusFilterChange,
  onToggleActive,
  deleteTarget,
  onRequestDelete,
  onCancelDelete,
  onConfirmDelete,
  isDeleting,
}: ProductsListViewProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-lg font-bold text-foreground">Products</h1>
          <p className="text-sm text-muted-foreground">{totalCount} total</p>
        </div>
        <Link to={ROUTES.seller.newProduct}>
          <Button>
            <Plus className="h-4 w-4" />
            Add Product
          </Button>
        </Link>
      </div>

      <InventoryFilters
        searchQuery={searchQuery}
        onSearchQueryChange={onSearchQueryChange}
        categories={categories}
        categoryId={categoryId}
        onCategoryChange={onCategoryChange}
        statusFilter={statusFilter}
        onStatusFilterChange={onStatusFilterChange}
      />

      {isLoading ? (
        <div className="flex flex-col gap-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-20 w-full rounded-2xl" />
          ))}
        </div>
      ) : isError ? (
        <ErrorState title="Couldn't load your products" onRetry={onRetry} />
      ) : products.length === 0 ? (
        <EmptyState
          icon={<Package className="h-8 w-8" />}
          title={totalCount === 0 ? 'No products yet' : 'No products match your filters'}
          description={totalCount === 0 ? 'Add your first product to start selling.' : 'Try a different search or filter.'}
          actionLabel={totalCount === 0 ? 'Add Product' : undefined}
          onAction={totalCount === 0 ? () => (window.location.href = ROUTES.seller.newProduct) : undefined}
        />
      ) : (
        <div className="flex flex-col gap-2">
          {products.map((product) => (
            <InventoryRow
              key={product.id}
              product={product}
              onToggleActive={() => onToggleActive(product.id)}
              onDelete={() => onRequestDelete(product)}
            />
          ))}
        </div>
      )}

      <DeleteProductDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && onCancelDelete()}
        productName={deleteTarget?.name ?? null}
        onConfirm={onConfirmDelete}
        isDeleting={isDeleting}
      />
    </div>
  )
}
