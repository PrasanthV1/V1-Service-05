import { FileText } from 'lucide-react'
import { Badge } from '@components/ui'
import type { InvoiceRowData } from '../presenters'

export function InvoiceRow({ invoice, onView }: { invoice: InvoiceRowData; onView: () => void }) {
  return (
    <button
      onClick={onView}
      className="flex w-full items-center gap-3 rounded-xl px-2 py-2.5 text-left hover:bg-secondary"
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary text-muted-foreground">
        <FileText className="h-4 w-4" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-foreground">{invoice.planLabel} Plan</p>
        <p className="text-xs text-muted-foreground">{invoice.dateLabel}</p>
      </div>
      <span className="font-numeric text-sm font-semibold text-foreground">{invoice.amountLabel}</span>
      <Badge variant={invoice.status === 'paid' ? 'success' : invoice.status === 'refunded' ? 'secondary' : 'destructive'}>
        {invoice.status}
      </Badge>
    </button>
  )
}
