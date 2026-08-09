import type { SubscriptionInvoice } from '@types'
import { formatPaiseToRupees } from '@lib/format'

export interface InvoiceRowData {
  id: string
  planLabel: string
  amountLabel: string
  status: SubscriptionInvoice['status']
  dateLabel: string
}

const PLAN_LABEL: Record<string, string> = { starter: 'Starter', growth: 'Growth', premium: 'Premium' }

export function mapInvoiceToRowData(invoice: SubscriptionInvoice): InvoiceRowData {
  return {
    id: invoice.id,
    planLabel: PLAN_LABEL[invoice.planId] ?? invoice.planId,
    amountLabel: formatPaiseToRupees(invoice.amountInPaise),
    status: invoice.status,
    dateLabel: invoice.paidAt
      ? new Date(invoice.paidAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
      : 'Pending',
  }
}
