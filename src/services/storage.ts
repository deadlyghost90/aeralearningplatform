/**
 * Local persistence layer for the Phase 1 demo.
 *
 * This is intentionally a thin wrapper over browser localStorage so the whole
 * demo (progress, XP, likes, messages, published content) survives reloads
 * without a backend. In a real deployment these read/write calls would be
 * replaced by an API client — keep all access to demo state behind this module
 * and the hooks in `features/state` rather than reading localStorage in
 * components.
 */

const NS = 'aera.demo.v1'

export function loadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(`${NS}.${key}`)
    if (raw === null) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export function saveJSON<T>(key: string, value: T): void {
  try {
    localStorage.setItem(`${NS}.${key}`, JSON.stringify(value))
  } catch {
    // Storage may be full or unavailable (private mode). The demo degrades
    // to in-memory state; nothing user-facing breaks.
  }
}

export function removeKey(key: string): void {
  try {
    localStorage.removeItem(`${NS}.${key}`)
  } catch {
    /* ignore */
  }
}

export function resetAll(): void {
  try {
    const keys: string[] = []
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i)
      if (k && k.startsWith(NS)) keys.push(k)
    }
    keys.forEach((k) => localStorage.removeItem(k))
  } catch {
    /* ignore */
  }
}
