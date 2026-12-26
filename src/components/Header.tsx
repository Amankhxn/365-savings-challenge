import { Moon, PiggyBank, Settings, Sun } from 'lucide-react'

interface Props {
  dark: boolean
  onToggleTheme: () => void
  onOpenSettings: () => void
}

const iconButton =
  'grid size-11 place-items-center rounded-2xl border border-line bg-card transition hover:border-accent-text'

export default function Header({ dark, onToggleTheme, onOpenSettings }: Props) {
  return (
    <header className="flex items-start justify-between gap-3">
      <div className="flex min-w-0 items-center gap-3 sm:gap-5">
        <PiggyBank className="size-10 shrink-0 text-accent-text sm:size-16" strokeWidth={1.6} />
        <div>
          <h1 className="text-xl font-bold tracking-tight sm:text-3xl">365 Savings Challenge</h1>
          <p className="text-sm text-muted sm:text-lg">Save today. Grow tomorrow.</p>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className={iconButton} onClick={onOpenSettings} aria-label="Backup and restore">
          <Settings size={20} />
        </button>
        <button
          className={iconButton}
          onClick={onToggleTheme}
          aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {dark ? <Moon size={20} /> : <Sun size={20} />}
        </button>
      </div>
    </header>
  )
}
