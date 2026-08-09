import { Printer } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, Button, Separator } from '@components/ui'
import { APP_NAME } from '@config/constants'
import type { InvoiceRowData } from '../presenters'

interface InvoiceDetailDialogProps {
  invoice: InvoiceRowData | null
  onOpenChange: (open: boolean) => void
}

export function InvoiceDetailDialog({ invoice, onOpenChange }: InvoiceDetailDialogProps) {
  return (
    <Dialog open={Boolean(invoice)} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Invoice</DialogTitle>
          <DialogDescription>{APP_NAME} · Seller Subscription</DialogDescription>
        </DialogHeader>
        {invoice && (
          <div className="flex flex-col gap-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Invoice ID</span>
              <span className="font-numeric text-foreground">{invoice.id.slice(0, 10).toUpperCase()}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Date</span>
              <span className="font-numeric text-foreground">{invoice.dateLabel}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Plan</span>
              <span className="text-foreground">{invoice.planLabel}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Status</span>
              <span className="capitalize text-foreground">{invoice.status}</span>
            </div>
            <Separator />
            <div className="flex justify-between font-display text-base font-bold text-foreground">
              <span>Amount</span>
              <span className="font-numeric">{invoice.amountLabel}</span>
            </div>
            <Button variant="outline" onClick={() => window.print()} className="mt-2">
              <Printer className="h-4 w-4" />
              Print / Save as PDF
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
