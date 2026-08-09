import { Search } from 'lucide-react'
import type { Category } from '@types'

export type StatusFilter = 'all' | 'active' | 'inactive' | 'low_stock' | 'out_of_stock'

interface InventoryFiltersProps {
  searchQuery: string
  onSearchQueryChange: (value: string) => void
  categories: Category[]
  categoryId: string | null
  onCategoryChange: (categoryId: string | null) => void
  statusFilter: StatusFilter
  onStatusFilterChange: (status: StatusFilter) => void
}

const STATUS_OPTIONS: { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'inactive', label: 'Inactive' },
  { value: 'low_stock', label: 'Low stock' },
  { value: 'out_of_stock', label: 'Out of stock' },
]

export function InventoryFilters({
  searchQuery,
  onSearchQueryChange,
  categories,
  categoryId,
  onCategoryChange,
  statusFilter,
  onStatusFilterChange,
}: InventoryFiltersProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="relative">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          value={searchQuery}
          onChange={(e) => onSearchQueryChange(e.target.value)}
          placeholder="Search by product name or SKU"
          className="h-11 w-full rounded-xl border border-input bg-surface pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        <select
          value={categoryId ?? ''}
          onChange={(e) => onCategoryChange(e.target.value || null)}
          className="h-9 rounded-lg border border-input bg-surface px-3 text-sm text-foreground"
        >
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={(e) => onStatusFilterChange(e.target.value as StatusFilter)}
          className="h-9 rounded-lg border border-input bg-surface px-3 text-sm text-foreground"
        >
          {STATUS_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
