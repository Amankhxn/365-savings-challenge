import { useCallback, useState } from 'react'
import ConfirmationModal from './components/ConfirmationModal'
import Header from './components/Header'
import NumberGrid from './components/NumberGrid'
import QuickStats from './components/QuickStats'
import SavingsCard from './components/SavingsCard'
import SettingsModal from './components/SettingsModal'
import UndoModal from './components/UndoModal'
import { useSavings } from './hooks/useSavings'

export default function App() {
  const { entries, completed, stats, status, error, save, undo, replaceAll, reload } = useSavings()
  const [selected, setSelected] = useState<number | null>(null)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [busy, setBusy] = useState(false)
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))

  const toggleTheme = () => {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light')
    } catch {
      // The theme just won't be remembered.
    }
  }

  const run = async (action: () => Promise<boolean>) => {
    setBusy(true)
    await action()
    setBusy(false)
    setSelected(null)
  }

  const close = useCallback(() => setSelected(null), [])
  const selectedEntry = selected === null ? undefined : completed.get(selected)

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-4 p-4 sm:gap-6 sm:p-8">
      <Header dark={dark} onToggleTheme={toggleTheme} onOpenSettings={() => setSettingsOpen(true)} />

      {status === 'loading' && (
        <p role="status" className="py-20 text-center text-muted">
          Loading your savings…
        </p>
      )}

      {/* Never show an empty grid if loading failed: it would look like lost progress. */}
      {status === 'error' && (
        <div role="alert" className="rounded-2xl border border-red-500/40 bg-card p-8 text-center">
          <p className="mb-1 font-semibold">Couldn’t open your saved data.</p>
          <p className="mb-5 text-muted">
            Nothing has been changed. Check that browser storage is allowed, then try again.
          </p>
          <button
            onClick={() => void reload()}
            className="rounded-xl bg-accent px-6 py-3 font-semibold text-on-accent"
          >
            Try again
          </button>
        </div>
      )}

      {status === 'ready' && (
        <>
          {error && (
            <p role="alert" className="rounded-xl border border-red-500/40 bg-card p-4 text-red-500">
              {error}
            </p>
          )}
          <SavingsCard stats={stats} />
          <NumberGrid completed={completed} onSelect={setSelected} />
          <QuickStats stats={stats} />
          <p className="text-center text-xs text-muted">
            Saved in this browser only. It doesn’t sync across devices and is lost if browser data is
            cleared, so export a backup from settings.
          </p>
        </>
      )}

      {selected !== null &&
        (selectedEntry ? (
          <UndoModal
            key={selected}
            entry={selectedEntry}
            busy={busy}
            onUndo={() => void run(() => undo(selected))}
            onCancel={close}
          />
        ) : (
          <ConfirmationModal
            number={selected}
            busy={busy}
            onConfirm={() => void run(() => save(selected))}
            onCancel={close}
          />
        ))}

      {settingsOpen && (
        <SettingsModal entries={entries} onImport={replaceAll} onClose={() => setSettingsOpen(false)} />
      )}
    </main>
  )
}
