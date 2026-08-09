import { useState } from 'react'
import { Gift, Copy, Check } from 'lucide-react'
import { Button } from '@components/ui'

interface ReferralCardProps {
  referralLink: string
  referrerReward: number
  refereeReward: number
}

export function ReferralCard({ referralLink, referrerReward, refereeReward }: ReferralCardProps) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    await navigator.clipboard.writeText(referralLink)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-papaya-50 text-accent">
          <Gift className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-display text-sm font-semibold text-foreground">Refer a Friend</p>
          <p className="text-xs text-muted-foreground">
            You get {referrerReward} coins, they get {refereeReward} coins when they sign up.
          </p>
        </div>
      </div>
      <Button variant="outline" size="sm" onClick={handleCopy} className="mt-3 w-full">
        {copied ? <Check className="h-4 w-4 text-success" /> : <Copy className="h-4 w-4" />}
        {copied ? 'Link Copied' : 'Copy Referral Link'}
      </Button>
    </div>
  )
}
