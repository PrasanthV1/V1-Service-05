import { cn } from '@lib/utils'
import type { Category } from '@types'

interface CategoryTabsProps {
  categories: Category[]
  activeCategoryId: string | null
  onSelect: (categoryId: string | null) => void
}

export function CategoryTabs({ categories, activeCategoryId, onSelect }: CategoryTabsProps) {
  return (
    <div className="scrollbar-none -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
      <button
        onClick={() => onSelect(null)}
        className={cn(
          'shrink-0 rounded-full px-4 py-1.5 text-sm font-medium font-display transition-colors',
          activeCategoryId === null
            ? 'bg-primary text-primary-foreground'
            : 'bg-secondary text-muted-foreground hover:text-foreground'
        )}
      >
        All
      </button>
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onSelect(category.id)}
          className={cn(
            'shrink-0 rounded-full px-4 py-1.5 text-sm font-medium font-display transition-colors',
            activeCategoryId === category.id
              ? 'bg-primary text-primary-foreground'
              : 'bg-secondary text-muted-foreground hover:text-foreground'
          )}
        >
          {category.name}
        </button>
      ))}
    </div>
  )
}
