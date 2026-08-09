import { useState } from 'react'
import { Plus, X, CalendarOff } from 'lucide-react'
import { Input, Button } from '@components/ui'
import type { ShopHoliday } from '@types'

interface HolidayManagerProps {
  holidays: ShopHoliday[]
  onChange: (holidays: ShopHoliday[]) => void
}

export function HolidayManager({ holidays, onChange }: HolidayManagerProps) {
  const [date, setDate] = useState('')
  const [reason, setReason] = useState('')

  function handleAdd() {
    if (!date || holidays.some((h) => h.date === date)) return
    onChange([...holidays, { date, reason: reason.trim() || undefined }].sort((a, b) => a.date.localeCompare(b.date)))
    setDate('')
    setReason('')
  }

  function handleRemove(targetDate: string) {
    onChange(holidays.filter((h) => h.date !== targetDate))
  }

  const upcoming = holidays.filter((h) => h.date >= new Date().toISOString().slice(0, 10))

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-auto font-numeric" />
        <Input
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="Reason (optional)"
          className="min-w-[140px] flex-1"
        />
        <Button type="button" variant="outline" onClick={handleAdd} disabled={!date}>
          <Plus className="h-4 w-4" />
          Add
        </Button>
      </div>

      {upcoming.length === 0 ? (
        <p className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
          <CalendarOff className="h-3.5 w-3.5" />
          No upcoming holidays set.
        </p>
      ) : (
        <div className="mt-3 flex flex-col gap-1.5">
          {upcoming.map((holiday) => (
            <div
              key={holiday.date}
              className="flex items-center justify-between rounded-xl bg-secondary px-3 py-2 text-sm"
            >
              <span className="font-numeric text-foreground">
                {new Date(holiday.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                {holiday.reason ? ` · ${holiday.reason}` : ''}
              </span>
              <button
                type="button"
                onClick={() => handleRemove(holiday.date)}
                className="text-muted-foreground hover:text-destructive"
                aria-label="Remove holiday"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
