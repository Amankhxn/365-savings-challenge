import { useState } from 'react'
import { Search } from 'lucide-react'
import { NUMBERS } from '../lib/constants'
import type { Filter, SavingEntry } from '../lib/types'
import NumberTile from './NumberTile'

interface Props {
  completed: Map<number, SavingEntry>
  onSelect: (number: number) => void
}

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'available', label: 'Available' },
  { id: 'completed', label: 'Completed' },
]

export default function NumberGrid({ completed, onSelect }: Props) {
  const [filter, setFilter] = useState<Filter>('all')
  const [query, setQuery] = useState('')

  // "15" shows 15 and 150–159.
  const visible = NUMBERS.filter(
    (n) =>
      (filter === 'all' || completed.has(n) === (filter === 'completed')) &&
      String(n).startsWith(query),
  )

  return (
    <section className="rounded-2xl border border-line bg-card p-4 md:p-8">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-2" role="group" aria-label="Filter numbers">
          {FILTERS.map(({ id, label }) => (
            <button
              key={id}
              aria-pressed={filter === id}
              onClick={() => setFilter(id)}
              className={`flex-1 rounded-full border px-4 py-2.5 text-sm font-medium transition sm:flex-none sm:px-6 ${
                filter === id
                  ? 'border-accent bg-accent text-on-accent'
                  : 'border-line bg-tile hover:border-accent-text'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-3 rounded-2xl border border-line bg-tile px-4 focus-within:border-accent-text sm:w-72">
          <Search size={18} className="text-muted" />
          <input
            type="search"
            inputMode="numeric"
            maxLength={3}
            value={query}
            onChange={(e) => setQuery(e.target.value.replace(/\D/g, ''))}
            placeholder="Search number..."
            aria-label="Search number"
            className="w-full bg-transparent py-3 text-base outline-none placeholder:text-muted"
          />
        </label>
      </div>

      {visible.length === 0 ? (
        <p className="py-10 text-center text-muted">
          {filter === 'completed' && !query ? 'No numbers completed yet.' : 'No matching numbers.'}
        </p>
      ) : (
        // Padding keeps the hover lift and focus ring from being clipped by the scroll area.
        <div className="-m-1 grid max-h-[60vh] grid-cols-5 gap-2 overflow-y-auto p-1 sm:grid-cols-8 md:max-h-96 md:grid-cols-10 md:gap-3">
          {visible.map((n) => (
            <NumberTile key={n} number={n} completed={completed.has(n)} onSelect={onSelect} />
          ))}
        </div>
      )}
    </section>
  )
}
