import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { addSaving, getAllSavings, removeSaving, replaceAllSavings } from '../lib/db'
import { TARGET, TOTAL_NUMBERS } from '../lib/constants'
import type { SavingEntry } from '../lib/types'

type Status = 'loading' | 'ready' | 'error'

/**
 * IndexedDB is the source of truth. React state is only a copy of it, re-read
 * after every write. Nothing is ever written just because the app loaded.
 */
export function useSavings() {
  const [entries, setEntries] = useState<SavingEntry[]>([])
  const [status, setStatus] = useState<Status>('loading')
  const [error, setError] = useState<string | null>(null)
  const channel = useRef<BroadcastChannel | null>(null)

  const reload = useCallback(async () => {
    try {
      setEntries(await getAllSavings())
      setStatus('ready')
    } catch (e) {
      console.error(e)
      setStatus('error')
    }
  }, [])

  useEffect(() => {
    void reload()
    // Keep other open tabs in sync.
    if ('BroadcastChannel' in window) {
      channel.current = new BroadcastChannel('365-savings')
      channel.current.onmessage = () => void reload()
    }
    return () => channel.current?.close()
  }, [reload])

  const write = useCallback(
    async (action: () => Promise<void>) => {
      setError(null)
      try {
        await action()
        channel.current?.postMessage('changed')
        return true
      } catch (e) {
        console.error(e)
        setError(
          (e as DOMException).name === 'ConstraintError'
            ? 'That number is already marked as saved.'
            : 'Could not save your change. Check browser storage and try again.',
        )
        return false
      } finally {
        await reload()
      }
    },
    [reload],
  )

  const save = useCallback(
    (number: number) =>
      write(async () => {
        await addSaving({ number, completedAt: new Date().toISOString() })
        // Ask the browser not to evict our data when disk space runs low.
        void navigator.storage?.persist?.().catch(() => {})
      }),
    [write],
  )
  const undo = useCallback((number: number) => write(() => removeSaving(number)), [write])
  const replaceAll = useCallback(
    (next: SavingEntry[]) => write(() => replaceAllSavings(next)),
    [write],
  )

  const completed = useMemo(() => new Map(entries.map((e) => [e.number, e])), [entries])

  const stats = useMemo(() => {
    const totalSaved = [...completed.keys()].reduce((sum, n) => sum + n, 0)
    return {
      totalSaved,
      count: completed.size,
      remaining: TARGET - totalSaved,
      percent: (completed.size / TOTAL_NUMBERS) * 100,
    }
  }, [completed])

  return { entries, completed, stats, status, error, save, undo, replaceAll, reload }
}

export type Stats = ReturnType<typeof useSavings>['stats']
