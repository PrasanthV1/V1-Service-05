import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, Button } from '@components/ui'

interface DeleteProductDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  productName: string | null
  onConfirm: () => void
  isDeleting: boolean
}

export function DeleteProductDialog({
  open,
  onOpenChange,
  productName,
  onConfirm,
  isDeleting,
}: DeleteProductDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete product?</DialogTitle>
          <DialogDescription>
            {productName ? `"${productName}" will be permanently removed from your shop.` : ''} This can&apos;t be
            undone. Past orders won&apos;t be affected.
          </DialogDescription>
        </DialogHeader>
        <div className="flex gap-2">
          <Button variant="outline" className="flex-1" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button variant="destructive" className="flex-1" onClick={onConfirm} isLoading={isDeleting}>
            Delete
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
