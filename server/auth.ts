import crypto from 'node:crypto'
import bcrypt from 'bcryptjs'
import type { NextFunction, Request, Response } from 'express'
import { db } from './db'
import { config } from './config'

const COOKIE_NAME = 'sid'

export function hashPassword(password: string): string {
  return bcrypt.hashSync(password, 10)
}

export function verifyPassword(password: string, hash: string): boolean {
  return bcrypt.compareSync(password, hash)
}

export function createSession(userId: number): string {
  const token = crypto.randomBytes(32).toString('hex')
  const expires = new Date(Date.now() + config.sessionDays * 24 * 60 * 60 * 1000)
  db.prepare('INSERT INTO sessions (token, user_id, expires_at) VALUES (?, ?, ?)').run(
    token,
    userId,
    expires.toISOString(),
  )
  return token
}

export function destroySession(token: string): void {
  db.prepare('DELETE FROM sessions WHERE token = ?').run(token)
}

function userIdForToken(token: string | undefined): number | null {
  if (!token) return null
  const row = db
    .prepare('SELECT user_id AS userId, expires_at AS expiresAt FROM sessions WHERE token = ?')
    .get(token) as { userId: number; expiresAt: string } | undefined
  if (!row) return null
  if (new Date(row.expiresAt).getTime() <= Date.now()) {
    destroySession(token)
    return null
  }
  return row.userId
}

export function setSessionCookie(res: Response, token: string): void {
  res.cookie(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: config.isProd,
    maxAge: config.sessionDays * 24 * 60 * 60 * 1000,
    path: '/',
  })
}

export function clearSessionCookie(res: Response): void {
  res.clearCookie(COOKIE_NAME, { path: '/' })
}

export function getSessionToken(req: Request): string | undefined {
  return req.cookies?.[COOKIE_NAME]
}

/** Attaches req.userId when a valid session cookie is present. */
export function attachUser(req: Request, _res: Response, next: NextFunction): void {
  const uid = userIdForToken(getSessionToken(req))
  if (uid) req.userId = uid
  next()
}

/** Rejects the request with 401 when there is no authenticated user. */
export function requireAuth(req: Request, res: Response, next: NextFunction): void {
  if (!req.userId) {
    res.status(401).json({ error: 'Not authenticated' })
    return
  }
  next()
}
