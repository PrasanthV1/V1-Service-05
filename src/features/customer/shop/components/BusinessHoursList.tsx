import { Clock } from 'lucide-react'
import type { ShopHeaderData } from '../presenters'

export function BusinessHoursList({ schedule }: { schedule: ShopHeaderData['weeklySchedule'] }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <div className="mb-3 flex items-center gap-2 font-display text-sm font-semibold text-foreground">
        <Clock className="h-4 w-4 text-muted-foreground" />
        Business Hours
      </div>
      <dl className="flex flex-col gap-1.5 text-sm">
        {schedule.map((entry) => (
          <div key={entry.day} className="flex items-center justify-between">
            <dt className="text-muted-foreground">{entry.day}</dt>
            <dd className="font-numeric text-foreground">{entry.hours}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
