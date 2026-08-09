import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, Button } from '@components/ui'

interface CancelOrderDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  orderNumber: string | null
  onConfirm: () => void
  isCancelling: boolean
}

export function CancelOrderDialog({ open, onOpenChange, orderNumber, onConfirm, isCancelling }: CancelOrderDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Cancel this order?</DialogTitle>
          <DialogDescription>
            {orderNumber ? `Order ${orderNumber} ` : 'This order '}will be cancelled and the customer notified. This
            can&apos;t be undone.
          </DialogDescription>
        </DialogHeader>
        <div className="flex gap-2">
          <Button variant="outline" className="flex-1" onClick={() => onOpenChange(false)}>
            Keep Order
          </Button>
          <Button variant="destructive" className="flex-1" onClick={onConfirm} isLoading={isCancelling}>
            Cancel Order
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
