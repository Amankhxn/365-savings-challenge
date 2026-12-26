import { openDB, type DBSchema, type IDBPDatabase } from 'idb'
import type { SavingEntry } from './types'

interface SavingsDB extends DBSchema {
  savings: { key: number; value: SavingEntry }
}

// Never rename these: a new name means a new, empty database.
const DB_NAME = '365-savings-challenge'
const DB_VERSION = 1
const STORE = 'savings'

let dbPromise: Promise<IDBPDatabase<SavingsDB>> | null = null

function getDB() {
  dbPromise ??= openDB<SavingsDB>(DB_NAME, DB_VERSION, {
    upgrade(db, oldVersion) {
      // Only ever create what is missing, so existing data is never wiped.
      if (oldVersion < 1) db.createObjectStore(STORE, { keyPath: 'number' })
    },
    blocking() {
      // A newer version of the app wants to upgrade: release our connection.
      void dbPromise?.then((db) => db.close())
      dbPromise = null
    },
    terminated() {
      dbPromise = null
    },
  }).catch((error) => {
    dbPromise = null // allow "Try again"
    throw error
  })
  return dbPromise
}

export async function getAllSavings(): Promise<SavingEntry[]> {
  return (await getDB()).getAll(STORE)
}

/** `add` (not `put`) fails if the number already exists, keeping its original date. */
export async function addSaving(entry: SavingEntry): Promise<void> {
  const tx = (await getDB()).transaction(STORE, 'readwrite', { durability: 'strict' })
  await Promise.all([tx.store.add(entry), tx.done])
}

export async function removeSaving(number: number): Promise<void> {
  const tx = (await getDB()).transaction(STORE, 'readwrite', { durability: 'strict' })
  await Promise.all([tx.store.delete(number), tx.done])
}

/** Used by import only. One transaction: either everything is replaced or nothing is. */
export async function replaceAllSavings(entries: SavingEntry[]): Promise<void> {
  const tx = (await getDB()).transaction(STORE, 'readwrite', { durability: 'strict' })
  await Promise.all([tx.store.clear(), ...entries.map((e) => tx.store.put(e)), tx.done])
}
