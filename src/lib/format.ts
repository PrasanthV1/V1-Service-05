/**
 * All money in the app is stored in paise (integer) to avoid float
 * rounding bugs — see Order/Product/Shop types. These helpers are the
 * ONLY place paise-to-rupee conversion should happen; presenters call
 * these rather than each doing their own `/ 100`.
 */
export function formatPaiseToRupees(paise: number): string {
  return (paise / 100).toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: paise % 100 === 0 ? 0 : 2,
  })
}

export function formatDiscountPercent(mrpInPaise: number, sellingPriceInPaise: number): number {
  if (mrpInPaise <= 0 || sellingPriceInPaise >= mrpInPaise) return 0
  return Math.round(((mrpInPaise - sellingPriceInPaise) / mrpInPaise) * 100)
}

export function formatDistance(km: number): string {
  return km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(1)} km`
}

export function formatRelativeTime(isoDate: string): string {
  const diffMs = Date.now() - new Date(isoDate).getTime()
  const diffMin = Math.round(diffMs / 60000)
  if (diffMin < 1) return 'just now'
  if (diffMin < 60) return `${diffMin}m ago`
  const diffHr = Math.round(diffMin / 60)
  if (diffHr < 24) return `${diffHr}h ago`
  const diffDay = Math.round(diffHr / 24)
  return `${diffDay}d ago`
}
