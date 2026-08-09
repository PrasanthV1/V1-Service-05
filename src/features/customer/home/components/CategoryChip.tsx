import { Layers } from 'lucide-react'
import type { Category } from '@types'

export function CategoryChip({ category, onSelect }: { category: Category; onSelect: (category: Category) => void }) {
  return (
    <button
      onClick={() => onSelect(category)}
      className="flex w-20 shrink-0 flex-col items-center gap-1.5 text-center"
    >
      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-basil-50 text-primary transition-transform duration-150 active:scale-95">
        {category.iconUrl ? (
          <img src={category.iconUrl} alt="" className="h-9 w-9 object-contain" />
        ) : (
          <Layers className="h-6 w-6" />
        )}
      </span>
      <span className="line-clamp-2 text-[11px] font-medium leading-tight text-foreground">
        {category.name}
      </span>
    </button>
  )
}
