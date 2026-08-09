import { Receipt } from 'lucide-react'
import { Skeleton } from '@components/ui'
import { EmptyState, ErrorState } from '@components/common'
import { CurrentPlanBanner, PlanCard, InvoiceRow, InvoiceDetailDialog } from '../components'
import type { CurrentPlanStatus, InvoiceRowData, PlanCardData } from '../presenters'

interface SubscriptionViewProps {
  isLoading: boolean
  isError: boolean
  onRetry: () => void

  planStatus: CurrentPlanStatus
  onRenew: () => void
  isRenewing: boolean

  plans: PlanCardData[]
  onSelectPlan: (planId: PlanCardData['id']) => void
  processingPlanId: string | null

  invoices: InvoiceRowData[]
  invoicesLoading: boolean
  selectedInvoice: InvoiceRowData | null
  onSelectInvoice: (invoice: InvoiceRowData | null) => void

  actionError: string | null
}

export function SubscriptionView({
  isLoading,
  isError,
  onRetry,
  planStatus,
  onRenew,
  isRenewing,
  plans,
  onSelectPlan,
  processingPlanId,
  invoices,
  invoicesLoading,
  selectedInvoice,
  onSelectInvoice,
  actionError,
}: SubscriptionViewProps) {
  if (isLoading) {
    return (
      <div className="flex flex-col gap-4">
        <Skeleton className="h-16 w-full rounded-2xl" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-72 rounded-2xl" />
          ))}
        </div>
      </div>
    )
  }

  if (isError) {
    return <ErrorState title="Couldn't load your subscription" onRetry={onRetry} />
  }

  const currentRank = plans.find((p) => p.isCurrent)?.rank ?? -1

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-lg font-bold text-foreground">Subscription</h1>
        <p className="text-sm text-muted-foreground">No commission, ever — just a flat monthly plan.</p>
      </div>

      <CurrentPlanBanner status={planStatus} onRenew={onRenew} isRenewing={isRenewing} />

      {actionError && (
        <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {actionError}
        </p>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {plans.map((plan) => (
          <PlanCard
            key={plan.id}
            plan={plan}
            isDowngrade={plan.rank < currentRank}
            onSelect={() => onSelectPlan(plan.id)}
            isProcessing={processingPlanId === plan.id}
          />
        ))}
      </div>

      <div className="rounded-2xl border border-border bg-card p-4">
        <h2 className="mb-2 font-display text-sm font-semibold text-foreground">Payment History</h2>
        {invoicesLoading ? (
          <div className="flex flex-col gap-2">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-12 w-full rounded-xl" />
            ))}
          </div>
        ) : invoices.length === 0 ? (
          <EmptyState icon={<Receipt className="h-8 w-8" />} title="No invoices yet" description="Your payment history will show up here." />
        ) : (
          <div className="flex flex-col divide-y divide-border">
            {invoices.map((invoice) => (
              <InvoiceRow key={invoice.id} invoice={invoice} onView={() => onSelectInvoice(invoice)} />
            ))}
          </div>
        )}
      </div>

      <InvoiceDetailDialog invoice={selectedInvoice} onOpenChange={(open) => !open && onSelectInvoice(null)} />
    </div>
  )
}
