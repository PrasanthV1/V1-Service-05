import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import { ROUTES } from '@config/routes'

interface HomeSearchBarProps {
  onQueryChange: (query: string) => void
}

export function HomeSearchBar({ onQueryChange }: HomeSearchBarProps) {
  const [value, setValue] = useState('')
  const navigate = useNavigate()

  function handleChange(next: string) {
    setValue(next)
    onQueryChange(next)
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (value.trim()) navigate(`${ROUTES.customer.search}?q=${encodeURIComponent(value.trim())}`)
  }

  return (
    <form onSubmit={handleSubmit} className="relative">
      <Search className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-muted-foreground" />
      <input
        value={value}
        onChange={(e) => handleChange(e.target.value)}
        type="search"
        placeholder="Search for shops or products"
        className="h-12 w-full rounded-2xl border border-input bg-surface pl-11 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />
    </form>
  )
}
