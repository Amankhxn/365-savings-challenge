import { useState } from 'react'
import { formatDateTime, formatRupees } from '../lib/format'
import type { SavingEntry } from '../lib/types'
import Modal, { dangerButton, secondaryButton } from './Modal'

interface Props {
  entry: SavingEntry
  busy: boolean
  onUndo: () => void
  onCancel: () => void
}

export default function UndoModal({ entry, busy, onUndo, onCancel }: Props) {
  const [confirming, setConfirming] = useState(false)
  const amount = formatRupees(entry.number)

  return (
    <Modal title={confirming ? 'Are you sure?' : 'Saved Number'} onClose={onCancel}>
      {confirming ? (
        <p className="mb-6 text-muted">
          This removes number {entry.number} and subtracts {amount} from your total.
        </p>
      ) : (
        <dl className="mb-6 divide-y divide-line rounded-xl border border-line bg-tile px-4">
          {[
            ['Number', String(entry.number)],
            ['Amount', amount],
            ['Date completed', formatDateTime(entry.completedAt)],
          ].map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4 py-3">
              <dt className="text-muted">{label}</dt>
              <dd className="text-right font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
      )}
      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          // A new key per step stops a double-click from skipping the confirmation.
          key={confirming ? 'yes' : 'ask'}
          className={dangerButton}
          disabled={busy}
          onClick={(e) => {
            if (!confirming) setConfirming(true)
            else if (e.detail <= 1) onUndo()
          }}
        >
          {confirming ? 'Yes, Undo' : 'Undo Savings'}
        </button>
        <button className={secondaryButton} onClick={onCancel} data-autofocus>
          Cancel
        </button>
      </div>
    </Modal>
  )
}
