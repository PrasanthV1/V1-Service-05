import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, Input, Button } from '@components/ui'

interface VerifyPickupOtpDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onVerify: (otp: string) => { ok: boolean }
  isSubmitting: boolean
}

export function VerifyPickupOtpDialog({ open, onOpenChange, onVerify, isSubmitting }: VerifyPickupOtpDialogProps) {
  const [otp, setOtp] = useState('')
  const [error, setError] = useState<string | null>(null)

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    const result = onVerify(otp)
    if (!result.ok) {
      setError('That code doesn\u2019t match. Ask the customer to double check.')
    } else {
      setOtp('')
      setError(null)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Verify pickup code</DialogTitle>
          <DialogDescription>Ask the customer for the 4-digit code shown in their app.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <Input
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 4))}
            inputMode="numeric"
            maxLength={4}
            placeholder="0000"
            className="text-center font-numeric text-2xl tracking-[0.3em]"
            autoFocus
          />
          {error && <p className="text-center text-xs font-medium text-destructive">{error}</p>}
          <Button type="submit" size="lg" isLoading={isSubmitting} disabled={otp.length !== 4}>
            Confirm & Complete Order
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
