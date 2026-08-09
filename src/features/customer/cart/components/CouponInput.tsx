import { useState } from 'react'
import { Tag, X, Loader2 } from 'lucide-react'
import { Input, Button } from '@components/ui'
import type { AppliedCoupon } from '@types'

interface CouponInputProps {
  appliedCoupon: AppliedCoupon | null
  onApply: (code: string) => Promise<{ ok: boolean; message?: string }>
  onRemove: () => void
}

export function CouponInput({ appliedCoupon, onApply, onRemove }: CouponInputProps) {
  const [code, setCode] = useState('')
  const [isApplying, setIsApplying] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleApply() {
    if (!code.trim()) return
    setError(null)
    setIsApplying(true)
    const result = await onApply(code)
    setIsApplying(false)
    if (!result.ok) {
      setError(result.message ?? 'Invalid coupon code')
    } else {
      setCode('')
    }
  }

  if (appliedCoupon) {
    return (
      <div className="flex items-center justify-between rounded-xl bg-basil-50 px-3 py-2.5">
        <div className="flex items-center gap-2 text-sm font-medium text-primary">
          <Tag className="h-4 w-4" />
          <span className="font-numeric font-semibold">{appliedCoupon.code}</span>
          <span className="text-xs text-primary/80">applied</span>
        </div>
        <button onClick={onRemove} className="text-primary hover:text-primary/70" aria-label="Remove coupon">
          <X className="h-4 w-4" />
        </button>
      </div>
    )
  }

  return (
    <div>
      <div className="flex gap-2">
        <Input
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
          placeholder="Enter coupon code"
          className="font-numeric"
          hasError={Boolean(error)}
          onKeyDown={(e) => e.key === 'Enter' && handleApply()}
        />
        <Button variant="outline" onClick={handleApply} disabled={isApplying || !code.trim()}>
          {isApplying ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Apply'}
        </Button>
      </div>
      {error && <p className="mt-1.5 text-xs font-medium text-destructive">{error}</p>}
    </div>
  )
}
