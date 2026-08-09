import type { LucideIcon } from 'lucide-react'
import { cn } from '@lib/utils'

interface MetricCardProps {
  icon: LucideIcon
  label: string
  value: string
  tone?: 'default' | 'warning'
}

export function MetricCard({ icon: Icon, label, value, tone = 'default' }: MetricCardProps) {
  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <div className="mb-2 flex items-center justify-between">
        <span
          className={cn(
            'flex h-9 w-9 items-center justify-center rounded-xl',
            tone === 'warning' ? 'bg-warning/15 text-warning' : 'bg-basil-50 text-primary'
          )}
        >
          <Icon className="h-4.5 w-4.5" />
        </span>
      </div>
      <p className="font-numeric text-xl font-bold text-foreground">{value}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  )
}
