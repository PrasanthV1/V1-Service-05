import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@lib/utils'

export interface AccordionEntry {
  question: string
  answer: string
}

export function FaqAccordion({ entries }: { entries: AccordionEntry[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="flex flex-col divide-y divide-border rounded-2xl border border-border bg-card">
      {entries.map((entry, index) => {
        const isOpen = openIndex === index
        return (
          <div key={entry.question}>
            <button
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left"
              aria-expanded={isOpen}
            >
              <span className="font-display text-sm font-semibold text-foreground">{entry.question}</span>
              <ChevronDown
                className={cn('h-4 w-4 shrink-0 text-muted-foreground transition-transform', isOpen && 'rotate-180')}
              />
            </button>
            {isOpen && <p className="px-4 pb-4 text-sm leading-relaxed text-muted-foreground">{entry.answer}</p>}
          </div>
        )
      })}
    </div>
  )
}
