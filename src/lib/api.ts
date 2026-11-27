import type { LineStats, Settings } from './types'

export interface User {
  id: number
  email: string
}

export interface ProgressResponse {
  stats: Record<string, LineStats>
  settings: Settings
}

export class ApiError extends Error {
  status: number
  constructor(message: string, status: number) {
    super(message)
    this.status = status
  }
}

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    credentials: 'include',
    headers: options?.body ? { 'Content-Type': 'application/json' } : undefined,
    ...options,
  })
  const isJson = res.headers.get('content-type')?.includes('application/json')
  const data = isJson ? await res.json() : null
  if (!res.ok) {
    throw new ApiError(data?.error ?? `Request failed (${res.status})`, res.status)
  }
  return data as T
}

export const api = {
  me: () => request<{ user: User | null }>('/api/auth/me').then((r) => r.user),

  register: (email: string, password: string) =>
    request<{ user: User }>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }).then((r) => r.user),

  login: (email: string, password: string) =>
    request<{ user: User }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }).then((r) => r.user),

  logout: () => request<{ ok: true }>('/api/auth/logout', { method: 'POST' }),

  getProgress: () => request<ProgressResponse>('/api/progress'),

  putLine: (line: LineStats) =>
    request<{ line: LineStats }>('/api/progress/line', {
      method: 'PUT',
      body: JSON.stringify(line),
    }).then((r) => r.line),

  putSettings: (elo: number) =>
    request<{ settings: Settings }>('/api/settings', {
      method: 'PUT',
      body: JSON.stringify({ elo }),
    }),

  deleteProgress: () => request<{ ok: true }>('/api/progress', { method: 'DELETE' }),

  importProgress: (payload: ProgressResponse) =>
    request<{ ok: true; imported: number }>('/api/progress/import', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
}
