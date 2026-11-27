import type { LineStats, Settings } from './types'

/** The old browser-only key, kept so we can offer a one-time import into an account. */
const LEGACY_KEY = 'chess-trainer-state-v1'

export interface PersistedState {
  stats: Record<string, LineStats>
  settings: Settings
}

export const defaultState: PersistedState = {
  stats: {},
  settings: { elo: 1500 },
}

function safeParse(raw: string | null): PersistedState | null {
  if (!raw) return null
  try {
    const parsed = JSON.parse(raw) as Partial<PersistedState>
    return {
      stats: parsed.stats ?? {},
      settings: { ...defaultState.settings, ...parsed.settings },
    }
  } catch {
    return null
  }
}

/** Read progress saved by the old localStorage-only version of the app, if any. */
export function readLegacyState(): PersistedState | null {
  if (typeof localStorage === 'undefined') return null
  const state = safeParse(localStorage.getItem(LEGACY_KEY))
  if (!state || Object.keys(state.stats).length === 0) return null
  return state
}

export function clearLegacyState(): void {
  if (typeof localStorage === 'undefined') return
  localStorage.removeItem(LEGACY_KEY)
}

const cacheKey = (userId: number) => `chess-trainer-cache-${userId}`

/** Per-user cache for instant paint and read-only offline use; server is source of truth. */
export function loadCache(userId: number): PersistedState {
  if (typeof localStorage === 'undefined') return structuredClone(defaultState)
  return safeParse(localStorage.getItem(cacheKey(userId))) ?? structuredClone(defaultState)
}

export function saveCache(userId: number, state: PersistedState): void {
  if (typeof localStorage === 'undefined') return
  try {
    localStorage.setItem(cacheKey(userId), JSON.stringify(state))
  } catch {
    // Ignore quota / serialization errors.
  }
}
