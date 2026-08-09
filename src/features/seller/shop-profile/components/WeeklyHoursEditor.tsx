import type { BusinessHours } from '@types'

const DAYS: { key: BusinessHours['day']; label: string }[] = [
  { key: 'mon', label: 'Monday' },
  { key: 'tue', label: 'Tuesday' },
  { key: 'wed', label: 'Wednesday' },
  { key: 'thu', label: 'Thursday' },
  { key: 'fri', label: 'Friday' },
  { key: 'sat', label: 'Saturday' },
  { key: 'sun', label: 'Sunday' },
]

interface WeeklyHoursEditorProps {
  hours: BusinessHours[]
  onChange: (hours: BusinessHours[]) => void
}

function getEntry(hours: BusinessHours[], day: BusinessHours['day']): BusinessHours {
  return (
    hours.find((h) => h.day === day) ?? { day, isOpen: day !== 'sun', openTime: '09:00', closeTime: '21:00' }
  )
}

export function WeeklyHoursEditor({ hours, onChange }: WeeklyHoursEditorProps) {
  function updateDay(day: BusinessHours['day'], patch: Partial<BusinessHours>) {
    const current = getEntry(hours, day)
    const next = { ...current, ...patch }
    const withoutDay = hours.filter((h) => h.day !== day)
    onChange([...withoutDay, next])
  }

  return (
    <div className="flex flex-col divide-y divide-border">
      {DAYS.map(({ key, label }) => {
        const entry = getEntry(hours, key)
        return (
          <div key={key} className="flex flex-wrap items-center gap-3 py-2.5 first:pt-0 last:pb-0">
            <label className="flex w-28 shrink-0 items-center gap-2 text-sm text-foreground">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-input accent-primary"
                checked={entry.isOpen}
                onChange={(e) => updateDay(key, { isOpen: e.target.checked })}
              />
              {label}
            </label>
            {entry.isOpen ? (
              <div className="flex items-center gap-2 text-sm">
                <input
                  type="time"
                  value={entry.openTime}
                  onChange={(e) => updateDay(key, { openTime: e.target.value })}
                  className="rounded-lg border border-input bg-surface px-2 py-1 font-numeric text-xs text-foreground"
                />
                <span className="text-muted-foreground">to</span>
                <input
                  type="time"
                  value={entry.closeTime}
                  onChange={(e) => updateDay(key, { closeTime: e.target.value })}
                  className="rounded-lg border border-input bg-surface px-2 py-1 font-numeric text-xs text-foreground"
                />
              </div>
            ) : (
              <span className="text-xs text-muted-foreground">Closed</span>
            )}
          </div>
        )
      })}
    </div>
  )
}
