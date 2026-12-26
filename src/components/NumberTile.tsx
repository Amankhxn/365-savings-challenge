import { memo } from 'react'
import { Check } from 'lucide-react'

interface Props {
  number: number
  completed: boolean
  onSelect: (number: number) => void
}

function NumberTile({ number, completed, onSelect }: Props) {
  return (
    <button
      onClick={() => onSelect(number)}
      aria-label={`₹${number}, ${completed ? 'completed' : 'available'}`}
      data-number={number}
      className={`relative h-12 rounded-xl border text-base font-semibold tabular-nums transition hover:-translate-y-0.5 ${
        completed
          ? 'border-accent bg-accent text-on-accent hover:brightness-95'
          : 'border-line bg-tile hover:border-accent-text'
      }`}
    >
      {number}
      {completed && <Check className="absolute top-1 right-1 size-3" strokeWidth={4} />}
    </button>
  )
}

export default memo(NumberTile)
