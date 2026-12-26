import { formatRupees } from '../lib/format'
import Modal, { primaryButton, secondaryButton } from './Modal'

interface Props {
  number: number
  busy: boolean
  onConfirm: () => void
  onCancel: () => void
}

export default function ConfirmationModal({ number, busy, onConfirm, onCancel }: Props) {
  return (
    <Modal title="Confirm Your Savings" onClose={onCancel}>
      <dl className="mb-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-line bg-tile p-3">
          <dt className="text-sm text-muted">Number</dt>
          <dd className="text-2xl font-bold">{number}</dd>
        </div>
        <div className="rounded-xl border border-line bg-tile p-3">
          <dt className="text-sm text-muted">Amount</dt>
          <dd className="text-2xl font-bold text-accent-text">{formatRupees(number)}</dd>
        </div>
      </dl>
      <p className="mb-6 text-muted">
        Have you transferred {formatRupees(number)} to your savings account?
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <button className={primaryButton} onClick={onConfirm} disabled={busy}>
          Confirm Savings
        </button>
        <button className={secondaryButton} onClick={onCancel} data-autofocus>
          Cancel
        </button>
      </div>
    </Modal>
  )
}
