import { CalendarDays } from 'lucide-react'
import type { Stats } from '../hooks/useSavings'
import { TARGET, TOTAL_NUMBERS } from '../lib/constants'
import { formatPercent, formatRupees } from '../lib/format'

export default function SavingsCard({ stats }: { stats: Stats }) {
  return (
    <section className="grid gap-6 rounded-2xl border border-line bg-card p-6 md:grid-cols-[1fr_2fr] md:p-8">
      <div className="border-line md:border-r">
        <h2 className="text-lg font-medium">Total Savings</h2>
        <p className="text-5xl font-bold text-accent-text md:text-6xl" data-testid="total">
          {formatRupees(stats.totalSaved)}
        </p>
        <p className="mt-1 text-muted">Target: {formatRupees(TARGET)}</p>
      </div>
      <div className="flex flex-col justify-center gap-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p data-testid="percent">
            <span className="text-2xl font-bold">{formatPercent(stats.percent)}</span> Completed
          </p>
          <p className="flex items-center gap-2 text-sm">
            <CalendarDays size={22} className="text-accent-text" /> {TOTAL_NUMBERS} Numbers
          </p>
        </div>
        <div
          role="progressbar"
          aria-label="Challenge completion"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Number(stats.percent.toFixed(1))}
          className="h-6 overflow-hidden rounded-full border border-line bg-tile"
        >
          <div
            className="h-full rounded-full bg-accent transition-[width] duration-300"
            style={{ width: `${stats.percent}%` }}
          />
        </div>
      </div>
    </section>
  )
}
