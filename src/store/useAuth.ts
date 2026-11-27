import { create } from 'zustand'
import { api, ApiError, type User } from '../lib/api'
import { clearLegacyState, readLegacyState } from '../lib/storage'
import { useStore } from './useStore'

interface AuthState {
  user: User | null
  status: 'loading' | 'ready'
  error: string | null
  bootstrap: () => Promise<void>
  login: (email: string, password: string) => Promise<boolean>
  register: (email: string, password: string) => Promise<boolean>
  logout: () => Promise<void>
}

/**
 * After authenticating: import any legacy browser-only progress (the server
 * only accepts it into an empty account), then hydrate the progress store.
 */
async function afterAuth(user: User): Promise<void> {
  const legacy = readLegacyState()
  if (legacy) {
    try {
      await api.importProgress(legacy)
      clearLegacyState()
    } catch {
      // 409 (account already has progress) or offline: skip migration.
    }
  }
  await useStore.getState().hydrate(user.id)
}

export const useAuth = create<AuthState>((set) => ({
  user: null,
  status: 'loading',
  error: null,

  bootstrap: async () => {
    try {
      const user = await api.me()
      if (user) {
        set({ user })
        await afterAuth(user)
      }
    } catch {
      // Treat any failure as logged-out.
    } finally {
      set({ status: 'ready' })
    }
  },

  login: async (email, password) => {
    set({ error: null })
    try {
      const user = await api.login(email, password)
      set({ user })
      await afterAuth(user)
      return true
    } catch (err) {
      set({ error: err instanceof ApiError ? err.message : 'Login failed.' })
      return false
    }
  },

  register: async (email, password) => {
    set({ error: null })
    try {
      const user = await api.register(email, password)
      set({ user })
      await afterAuth(user)
      return true
    } catch (err) {
      set({ error: err instanceof ApiError ? err.message : 'Registration failed.' })
      return false
    }
  },

  logout: async () => {
    try {
      await api.logout()
    } catch {
      // Ignore; clear locally regardless.
    }
    useStore.getState().reset()
    set({ user: null, error: null })
  },
}))
