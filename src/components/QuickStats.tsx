import { ChartNoAxesColumnIncreasing, CircleCheck, Coins, Target } from 'lucide-react'
import type { Stats } from '../hooks/useSavings'
import { TOTAL_NUMBERS } from '../lib/constants'
import { formatRupees } from '../lib/format'

export default function QuickStats({ stats }: { stats: Stats }) {
  const items = [
    { label: 'Total Saved', value: formatRupees(stats.totalSaved), Icon: Coins, color: 'text-amber-400' },
    { label: 'Completed', value: `${stats.count}/${TOTAL_NUMBERS}`, Icon: CircleCheck, color: 'text-accent-text' },
    { label: 'Remaining', value: formatRupees(stats.remaining), Icon: Target, color: 'text-red-400' },
  ]

  return (
    <section className="rounded-2xl border border-line bg-card p-5 md:px-8">
      <h2 className="mb-3 flex items-center gap-3 font-medium">
        <ChartNoAxesColumnIncreasing size={22} className="text-accent-text" /> Quick Stats
      </h2>
      <dl className="grid divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {items.map(({ label, value, Icon, color }) => (
          <div key={label} className="flex items-center gap-4 py-3 sm:justify-center">
            <Icon className={`size-10 shrink-0 ${color}`} />
            <div className="flex flex-col">
              <dt className="order-2 text-sm text-muted">{label}</dt>
              <dd className="text-xl font-bold" data-testid={label}>
                {value}
              </dd>
            </div>
          </div>
        ))}
      </dl>
    </section>
  )
}
