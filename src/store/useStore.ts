import { create } from 'zustand'
import type { CompiledLine, LineStats } from '../lib/types'
import { defaultState, loadCache, saveCache } from '../lib/storage'
import { newStats, reviewLine, statsKey } from '../lib/srs'
import { api } from '../lib/api'

interface StoreState {
  stats: Record<string, LineStats>
  elo: number
  userId: number | null
  hydrated: boolean

  /** Load a user's progress: cache first for instant paint, then the server. */
  hydrate: (userId: number) => Promise<void>
  /** Clear in-memory progress (on logout). */
  reset: () => void

  recordLineResult: (line: CompiledLine, correct: boolean) => void
  setElo: (elo: number) => void
  getStats: (openingId: string, lineId: string) => LineStats | undefined
  resetProgress: () => void
}

export const useStore = create<StoreState>((set, get) => ({
  stats: {},
  elo: defaultState.settings.elo,
  userId: null,
  hydrated: false,

  hydrate: async (userId) => {
    const cached = loadCache(userId)
    set({ userId, stats: cached.stats, elo: cached.settings.elo, hydrated: false })
    try {
      const server = await api.getProgress()
      set({ stats: server.stats, elo: server.settings.elo, hydrated: true })
      saveCache(userId, { stats: server.stats, settings: { elo: server.settings.elo } })
    } catch {
      // Offline or transient error: keep the cached values.
      set({ hydrated: true })
    }
  },

  reset: () => set({ stats: {}, elo: defaultState.settings.elo, userId: null, hydrated: false }),

  recordLineResult: (line, correct) => {
    const { stats, elo, userId } = get()
    const key = statsKey(line.openingId, line.lineId)
    const prev = stats[key] ?? newStats(line.openingId, line.lineId)
    const updated = reviewLine(prev, correct)
    const nextStats = { ...stats, [key]: updated }
    set({ stats: nextStats })
    if (userId !== null) {
      saveCache(userId, { stats: nextStats, settings: { elo } })
      api
        .putLine(updated)
        .then((serverLine) =>
          set((s) => ({ stats: { ...s.stats, [key]: serverLine } })),
        )
        .catch(() => {})
    }
  },

  setElo: (elo) => {
    const { stats, userId } = get()
    set({ elo })
    if (userId !== null) {
      saveCache(userId, { stats, settings: { elo } })
      api.putSettings(elo).catch(() => {})
    }
  },

  getStats: (openingId, lineId) => get().stats[statsKey(openingId, lineId)],

  resetProgress: () => {
    const { elo, userId } = get()
    set({ stats: {} })
    if (userId !== null) {
      saveCache(userId, { stats: {}, settings: { elo } })
      api.deleteProgress().catch(() => {})
    }
  },
}))
