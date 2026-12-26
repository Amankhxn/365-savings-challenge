/** One completed number. `number` is the primary key, so duplicates are impossible. */
export interface SavingEntry {
  number: number
  /** ISO 8601 timestamp */
  completedAt: string
}

export type Filter = 'all' | 'available' | 'completed'
