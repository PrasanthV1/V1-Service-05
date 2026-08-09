import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis } from 'recharts'
import type { RevenueDayPoint } from '../presenters'

export function RevenueChart({ data }: { data: RevenueDayPoint[] }) {
  const chartData = data.map((point) => ({ ...point, valueInRupees: point.valueInPaise / 100 }))

  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <h2 className="mb-3 font-display text-sm font-semibold text-foreground">Revenue — Last 7 Days</h2>
      <div className="h-52 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="var(--color-border)" />
            <XAxis
              dataKey="dateLabel"
              tickLine={false}
              axisLine={false}
              fontSize={12}
              stroke="var(--color-muted-foreground)"
            />
            <Tooltip
              cursor={{ fill: 'var(--color-secondary)' }}
              contentStyle={{
                borderRadius: 12,
                border: '1px solid var(--color-border)',
                fontSize: 12,
                fontFamily: 'var(--font-body)',
              }}
              formatter={(value) => [`₹${Number(value).toLocaleString('en-IN')}`, 'Revenue']}
            />
            <Bar dataKey="valueInRupees" radius={[6, 6, 0, 0]} fill="var(--color-primary)" maxBarSize={32} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
