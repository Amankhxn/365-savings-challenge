import { TOTAL_NUMBERS } from './constants'
import type { SavingEntry } from './types'

const APP_ID = '365-savings-challenge'

export function downloadBackup(entries: SavingEntry[]) {
  const data = { app: APP_ID, version: 1, exportedAt: new Date().toISOString(), entries }
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `365-savings-backup-${new Date().toLocaleDateString('en-CA')}.json`
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

/** Validates the whole file before anything touches the database. */
export function parseBackup(text: string): SavingEntry[] {
  let data: unknown
  try {
    data = JSON.parse(text)
  } catch {
    throw new Error('This file is not valid JSON.')
  }
  const backup = data as { app?: unknown; version?: unknown; entries?: unknown } | null
  if (backup?.app !== APP_ID || backup.version !== 1 || !Array.isArray(backup.entries)) {
    throw new Error('This is not a 365 Savings Challenge backup.')
  }
  const seen = new Set<number>()
  return backup.entries.map((raw: unknown) => {
    const { number, completedAt } = (raw ?? {}) as Partial<SavingEntry>
    if (!Number.isInteger(number) || number! < 1 || number! > TOTAL_NUMBERS) {
      throw new Error('The backup contains a number outside 1–365.')
    }
    if (seen.has(number!)) throw new Error(`The backup lists number ${number} twice.`)
    if (typeof completedAt !== 'string' || Number.isNaN(Date.parse(completedAt))) {
      throw new Error(`Number ${number} has an invalid date.`)
    }
    seen.add(number!)
    return { number: number!, completedAt }
  })
}
