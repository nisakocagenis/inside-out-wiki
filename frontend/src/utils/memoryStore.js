// Memories are stored in the browser's IndexedDB (photos are too big for localStorage).
// A memory looks like:
// { id, title, note, image (data URL), weights: { joy: 60, sadness: 40 },
//   dominant: 'joy', core: false, createdAt: 1700000000000 }
// A deleted memory gets `fadedAt` and lies in the Memory Dump until it is
// brought back or forgotten for good.

const DB_NAME = 'insideout-memories'
const STORE = 'memories'

function openDb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1)
    req.onupgradeneeded = () => req.result.createObjectStore(STORE, { keyPath: 'id' })
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
}

/** Run one request inside a transaction and resolve with its result. */
async function run(mode, makeRequest) {
  const db = await openDb()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, mode)
    const req = makeRequest(tx.objectStore(STORE))
    tx.oncomplete = () => resolve(req.result)
    tx.onerror = () => reject(tx.error)
  })
}

/** A new memory: the given fields plus an id and the time it was made. */
export const newMemory = (fields) => ({ id: crypto.randomUUID(), createdAt: Date.now(), ...fields })

export const saveMemory = (memory) => run('readwrite', (s) => s.put(memory))
export const deleteMemory = (id) => run('readwrite', (s) => s.delete(id))
export const getMemory = (id) => run('readonly', (s) => s.get(id))

const getAll = () => run('readonly', (s) => s.getAll())

/** All memories that have not faded, newest first. */
export async function getMemories() {
  const all = await getAll()
  return all.filter((m) => !m.fadedAt).sort((a, b) => b.createdAt - a.createdAt)
}

/** The memories lying in the Memory Dump, the one that faded last first. */
export async function getFadedMemories() {
  const all = await getAll()
  return all.filter((m) => m.fadedAt).sort((a, b) => b.fadedAt - a.fadedAt)
}

/** Change some fields of a saved memory. */
async function updateMemory(id, changes) {
  const memory = await getMemory(id)
  if (!memory) return
  await saveMemory({ ...memory, ...changes })
}

export const fadeMemory = (id) => updateMemory(id, { fadedAt: Date.now() })
export const restoreMemory = (id) => updateMemory(id, { fadedAt: null })

/** Remember which island a memory was sent to (or clear it with null). */
export const setMemoryIsland = (id, islandId) => updateMemory(id, { island: islandId })
