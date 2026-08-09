import { Check, Crown } from 'lucide-react'
import { cn } from '@lib/utils'
import { Button } from '@components/ui'
import type { PlanCardData } from '../presenters'

interface PlanCardProps {
  plan: PlanCardData
  isDowngrade: boolean
  onSelect: () => void
  isProcessing: boolean
}

export function PlanCard({ plan, isDowngrade, onSelect, isProcessing }: PlanCardProps) {
  const isPremium = plan.id === 'premium'

  return (
    <div
      className={cn(
        'flex flex-col gap-3 rounded-2xl border p-5',
        plan.isCurrent ? 'border-primary bg-basil-50' : isPremium ? 'border-warning bg-warning/5' : 'border-border bg-card'
      )}
    >
      <div className="flex items-center justify-between">
        <h3 className="flex items-center gap-1.5 font-display text-base font-bold text-foreground">
          {plan.name}
          {isPremium && <Crown className="h-4 w-4 text-warning" />}
        </h3>
        {plan.isCurrent && (
          <span className="rounded-full bg-primary px-2.5 py-0.5 text-[11px] font-semibold font-display text-primary-foreground">
            Current
          </span>
        )}
      </div>

      <p className="font-numeric text-2xl font-extrabold text-foreground">{plan.priceLabel}</p>

      <ul className="flex flex-1 flex-col gap-2">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2 text-sm text-muted-foreground">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            {feature}
          </li>
        ))}
      </ul>

      <Button
        variant={plan.isCurrent ? 'outline' : isPremium ? 'accent' : 'default'}
        disabled={plan.isCurrent}
        onClick={onSelect}
        isLoading={isProcessing}
      >
        {plan.isCurrent ? 'Current Plan' : isDowngrade ? 'Switch Plan' : 'Upgrade'}
      </Button>
    </div>
  )
}
