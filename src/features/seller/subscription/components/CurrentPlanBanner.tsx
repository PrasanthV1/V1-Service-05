import { CalendarClock, ShieldAlert } from 'lucide-react'
import { Button } from '@components/ui'
import type { CurrentPlanStatus } from '../presenters'

interface CurrentPlanBannerProps {
  status: CurrentPlanStatus
  onRenew: () => void
  isRenewing: boolean
}

export function CurrentPlanBanner({ status, onRenew, isRenewing }: CurrentPlanBannerProps) {
  if (!status.planName) {
    return (
      <div className="rounded-2xl border border-dashed border-border bg-card p-4 text-center text-sm text-muted-foreground">
        You don&apos;t have an active subscription yet. Choose a plan below to get started.
      </div>
    )
  }

  if (status.isExpired) {
    return (
      <div className="flex items-center justify-between gap-3 rounded-2xl bg-destructive/10 p-4">
        <div className="flex items-center gap-3">
          <ShieldAlert className="h-5 w-5 shrink-0 text-destructive" />
          <div>
            <p className="font-display text-sm font-semibold text-destructive">{status.planName} plan expired</p>
            <p className="text-xs text-destructive/80">Renew to keep your shop live and accepting orders.</p>
          </div>
        </div>
        <Button size="sm" variant="destructive" onClick={onRenew} isLoading={isRenewing}>
          Renew
        </Button>
      </div>
    )
  }

  const isEndingSoon = status.daysRemaining <= 5

  return (
    <div
      className={`flex items-center justify-between gap-3 rounded-2xl p-4 ${
        isEndingSoon ? 'bg-warning/10' : 'bg-basil-50'
      }`}
    >
      <div className="flex items-center gap-3">
        <CalendarClock className={`h-5 w-5 shrink-0 ${isEndingSoon ? 'text-warning' : 'text-primary'}`} />
        <div>
          <p className="font-display text-sm font-semibold text-foreground">{status.planName} plan active</p>
          <p className="text-xs text-muted-foreground">
            Renews on {status.expiryLabel} · {status.daysRemaining} day{status.daysRemaining !== 1 ? 's' : ''} left
          </p>
        </div>
      </div>
      {isEndingSoon && (
        <Button size="sm" variant="outline" onClick={onRenew} isLoading={isRenewing}>
          Renew Now
        </Button>
      )}
    </div>
  )
}
