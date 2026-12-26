import { useRef, useState } from 'react'
import { Download, Info, Upload } from 'lucide-react'
import { downloadBackup, parseBackup } from '../lib/backup'
import { formatRupees } from '../lib/format'
import type { SavingEntry } from '../lib/types'
import Modal, { dangerButton, secondaryButton } from './Modal'

interface Props {
  entries: SavingEntry[]
  onImport: (entries: SavingEntry[]) => Promise<boolean>
  onClose: () => void
}

const total = (list: SavingEntry[]) => formatRupees(list.reduce((sum, e) => sum + e.number, 0))

export default function SettingsModal({ entries, onImport, onClose }: Props) {
  const fileInput = useRef<HTMLInputElement>(null)
  const [pending, setPending] = useState<SavingEntry[] | null>(null)
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)

  const readFile = async (file: File | undefined) => {
    if (!file) return
    setMessage('')
    try {
      setPending(parseBackup(await file.text()))
    } catch (e) {
      setMessage((e as Error).message)
    }
  }

  const confirmImport = async () => {
    setBusy(true)
    const ok = await onImport(pending!)
    setBusy(false)
    setPending(null)
    setMessage(ok ? 'Backup restored.' : 'Import failed. Your existing data was not changed.')
  }

  if (pending) {
    return (
      <Modal title="Replace existing data?" onClose={() => setPending(null)}>
        <p className="mb-2 text-muted">
          Current: {entries.length} numbers, {total(entries)}
        </p>
        <p className="mb-6 text-muted">
          Backup: {pending.length} numbers, {total(pending)}
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <button className={dangerButton} onClick={confirmImport} disabled={busy}>
            Replace Data
          </button>
          <button className={secondaryButton} onClick={() => setPending(null)} data-autofocus>
            Cancel
          </button>
        </div>
      </Modal>
    )
  }

  return (
    <Modal title="Backup & Restore" onClose={onClose}>
      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          className={`${secondaryButton} flex items-center justify-center gap-2`}
          onClick={() => downloadBackup(entries)}
        >
          <Download size={18} /> Export JSON
        </button>
        <button
          className={`${secondaryButton} flex items-center justify-center gap-2`}
          onClick={() => fileInput.current?.click()}
        >
          <Upload size={18} /> Import JSON
        </button>
        <input
          ref={fileInput}
          type="file"
          accept="application/json,.json"
          className="hidden"
          onChange={(e) => {
            void readFile(e.target.files?.[0])
            e.target.value = '' // allow choosing the same file again
          }}
        />
      </div>
      <p role="status" className="mt-3 min-h-6 text-sm text-accent-text">
        {message}
      </p>
      <p className="mb-5 flex gap-2 text-sm text-muted">
        <Info size={18} className="mt-0.5 shrink-0" />
        Your progress is stored only in this browser on this device. It does not sync to other
        devices, and clearing browser data will delete it. Export a backup regularly.
      </p>
      <div className="flex">
        <button className={secondaryButton} onClick={onClose} data-autofocus>
          Close
        </button>
      </div>
    </Modal>
  )
}
