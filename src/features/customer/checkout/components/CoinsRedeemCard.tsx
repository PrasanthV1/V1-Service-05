import { Coins, Minus, Plus } from 'lucide-react'
import { formatPaiseToRupees } from '@lib/format'

interface CoinsRedeemCardProps {
  vCoinsBalance: number
  maxRedeemableCoins: number
  coinsToRedeem: number
  onChange: (coins: number) => void
  coinsDiscountInPaise: number
}

export function CoinsRedeemCard({
  vCoinsBalance,
  maxRedeemableCoins,
  coinsToRedeem,
  onChange,
  coinsDiscountInPaise,
}: CoinsRedeemCardProps) {
  if (maxRedeemableCoins <= 0) return null

  const step = 10
  const isUsingCoins = coinsToRedeem > 0

  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-warning/15 text-warning">
            <Coins className="h-4 w-4" />
          </span>
          <div>
            <p className="font-display text-sm font-semibold text-foreground">Use V Coins</p>
            <p className="font-numeric text-xs text-muted-foreground">{vCoinsBalance} available</p>
          </div>
        </div>
        <label className="relative inline-flex cursor-pointer items-center">
          <input
            type="checkbox"
            className="peer sr-only"
            checked={isUsingCoins}
            onChange={(e) => onChange(e.target.checked ? Math.min(step, maxRedeemableCoins) : 0)}
          />
          <div className="h-6 w-11 rounded-full bg-secondary transition-colors peer-checked:bg-primary" />
          <div className="absolute left-1 h-4 w-4 rounded-full bg-white transition-transform peer-checked:translate-x-5" />
        </label>
      </div>

      {isUsingCoins && (
        <div className="mt-3 flex items-center justify-between rounded-xl bg-secondary px-3 py-2">
          <button
            type="button"
            onClick={() => onChange(Math.max(step, coinsToRedeem - step))}
            className="flex h-7 w-7 items-center justify-center rounded-lg text-foreground hover:bg-surface"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <div className="text-center">
            <p className="font-numeric text-sm font-semibold text-foreground">{coinsToRedeem} coins</p>
            <p className="font-numeric text-xs text-primary">− {formatPaiseToRupees(coinsDiscountInPaise)}</p>
          </div>
          <button
            type="button"
            onClick={() => onChange(Math.min(maxRedeemableCoins, coinsToRedeem + step))}
            disabled={coinsToRedeem >= maxRedeemableCoins}
            className="flex h-7 w-7 items-center justify-center rounded-lg text-foreground hover:bg-surface disabled:opacity-40"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  )
}
