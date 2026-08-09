import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Coins } from 'lucide-react'
import { V_COINS_RULES } from '@config/constants'
import { formatPaiseToRupees } from '@lib/format'

function useCountUp(target: number, durationMs = 900) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    let start: number | null = null
    let frame: number

    function step(timestamp: number) {
      if (start === null) start = timestamp
      const progress = Math.min((timestamp - start) / durationMs, 1)
      const eased = 1 - (1 - progress) ** 3
      setValue(Math.round(eased * target))
      if (progress < 1) frame = requestAnimationFrame(step)
    }

    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [target, durationMs])

  return value
}

export function CoinBalanceHero({ balance }: { balance: number }) {
  const animatedBalance = useCountUp(balance)

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-warning via-warning/90 to-papaya-500 p-6 text-center text-white shadow-[var(--shadow-soft-lg)]">
      {/* Floating decorative coins */}
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="absolute text-2xl opacity-20"
          style={{ left: `${20 + i * 30}%`, top: `${10 + i * 15}%` }}
          animate={{ y: [0, -10, 0], rotate: [0, 15, 0] }}
          transition={{ duration: 3 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
        >
          <Coins className="h-6 w-6" />
        </motion.span>
      ))}

      <motion.div
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 14 }}
        className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/20 backdrop-blur"
      >
        <Coins className="h-8 w-8" />
      </motion.div>

      <p className="relative mt-3 text-xs font-medium uppercase tracking-wide text-white/80">
        V Coins Balance
      </p>
      <p className="relative font-numeric text-4xl font-extrabold tabular-nums">{animatedBalance}</p>
      <p className="relative mt-1 text-xs text-white/80">
        Worth {formatPaiseToRupees(balance * V_COINS_RULES.coinValueInPaise)} at checkout
      </p>
    </div>
  )
}
