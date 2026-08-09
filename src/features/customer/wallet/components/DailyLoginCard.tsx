import { motion, AnimatePresence } from 'framer-motion'
import { CalendarCheck2, Gift } from 'lucide-react'
import { Button } from '@components/ui'

interface DailyLoginCardProps {
  rewardAmount: number
  alreadyClaimed: boolean
  onClaim: () => void
  isClaiming: boolean
  justClaimed: boolean
}

export function DailyLoginCard({ rewardAmount, alreadyClaimed, onClaim, isClaiming, justClaimed }: DailyLoginCardProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-4">
      <AnimatePresence>
        {justClaimed && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="pointer-events-none absolute inset-0 flex items-center justify-center bg-primary/95 text-primary-foreground"
          >
            <motion.div
              initial={{ y: 10 }}
              animate={{ y: 0 }}
              className="flex flex-col items-center gap-1"
            >
              <Gift className="h-8 w-8" />
              <p className="font-display text-sm font-bold">+{rewardAmount} Coins!</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-basil-50 text-primary">
          <CalendarCheck2 className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-display text-sm font-semibold text-foreground">Daily Login Reward</p>
          <p className="text-xs text-muted-foreground">Open the app every day to earn {rewardAmount} coins.</p>
        </div>
        <Button size="sm" onClick={onClaim} isLoading={isClaiming} disabled={alreadyClaimed}>
          {alreadyClaimed ? 'Claimed' : 'Claim'}
        </Button>
      </div>
    </div>
  )
}
