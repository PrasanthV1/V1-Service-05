import { ShieldAlert, ShieldX } from 'lucide-react'
import type { ShopVerificationStatus } from '@types'

const CONFIG: Record<ShopVerificationStatus, { icon: typeof ShieldAlert; text: string; className: string } | null> = {
  pending: {
    icon: ShieldAlert,
    text: "Your shop is pending verification. You'll be able to go live once it's approved.",
    className: 'bg-warning/10 text-warning',
  },
  rejected: {
    icon: ShieldX,
    text: 'Your shop verification was rejected. Contact support for details.',
    className: 'bg-destructive/10 text-destructive',
  },
  verified: null,
}

export function VerificationBanner({ status }: { status: ShopVerificationStatus }) {
  const config = CONFIG[status]
  if (!config) return null

  const Icon = config.icon
  return (
    <div className={`flex items-center gap-3 rounded-2xl p-4 text-sm font-medium ${config.className}`}>
      <Icon className="h-5 w-5 shrink-0" />
      {config.text}
    </div>
  )
}
