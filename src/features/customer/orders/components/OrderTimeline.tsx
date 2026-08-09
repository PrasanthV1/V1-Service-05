import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { cn } from '@lib/utils'
import type { TimelineStepData } from '../presenters'

export function OrderTimeline({ steps }: { steps: TimelineStepData[] }) {
  return (
    <div className="flex flex-col">
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1
        return (
          <div key={step.status} className="flex gap-3">
            <div className="flex flex-col items-center">
              <span
                className={cn(
                  'relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 transition-colors',
                  step.state === 'done' && 'border-primary bg-primary text-primary-foreground',
                  step.state === 'current' && 'border-primary bg-basil-50 text-primary',
                  step.state === 'upcoming' && 'border-border bg-surface text-muted-foreground'
                )}
              >
                {step.state === 'done' ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  <span className="font-numeric text-[11px] font-bold">{index + 1}</span>
                )}
                {step.state === 'current' && (
                  <motion.span
                    className="absolute h-7 w-7 rounded-full bg-primary/30"
                    animate={{ scale: [1, 1.6], opacity: [0.6, 0] }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
                  />
                )}
              </span>
              {!isLast && (
                <span
                  className={cn(
                    'w-0.5 flex-1 transition-colors',
                    step.state === 'done' ? 'bg-primary' : 'bg-border'
                  )}
                  style={{ minHeight: '2rem' }}
                />
              )}
            </div>

            <div className={cn('pb-6', isLast && 'pb-0')}>
              <p
                className={cn(
                  'font-display text-sm font-semibold',
                  step.state === 'upcoming' ? 'text-muted-foreground' : 'text-foreground'
                )}
              >
                {step.label}
              </p>
              {step.timeLabel && <p className="text-xs text-muted-foreground">{step.timeLabel}</p>}
            </div>
          </div>
        )
      })}
    </div>
  )
}
