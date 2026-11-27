import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import { z } from 'zod'
import { db } from '../db'
import { config } from '../config'
import {
  clearSessionCookie,
  createSession,
  destroySession,
  getSessionToken,
  hashPassword,
  setSessionCookie,
  verifyPassword,
} from '../auth'

export const authRouter = Router()

const credentials = z.object({
  email: z.string().email().max(255),
  password: z.string().min(8).max(200),
})

interface UserRow {
  id: number
  email: string
  password_hash: string
}

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many attempts, please try again later.' },
})

authRouter.post('/register', authLimiter, (req, res) => {
  if (!config.allowRegistration) {
    res.status(403).json({ error: 'Registration is disabled on this instance.' })
    return
  }
  const parsed = credentials.safeParse(req.body)
  if (!parsed.success) {
    res.status(400).json({ error: 'Enter a valid email and a password of at least 8 characters.' })
    return
  }
  const email = parsed.data.email.toLowerCase().trim()
  const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email)
  if (existing) {
    res.status(409).json({ error: 'An account with that email already exists.' })
    return
  }
  const info = db
    .prepare('INSERT INTO users (email, password_hash) VALUES (?, ?)')
    .run(email, hashPassword(parsed.data.password))
  const userId = Number(info.lastInsertRowid)
  db.prepare('INSERT INTO user_settings (user_id, elo) VALUES (?, 1500)').run(userId)

  const token = createSession(userId)
  setSessionCookie(res, token)
  res.status(201).json({ user: { id: userId, email } })
})

authRouter.post('/login', authLimiter, (req, res) => {
  const parsed = credentials.safeParse(req.body)
  if (!parsed.success) {
    res.status(400).json({ error: 'Enter a valid email and password.' })
    return
  }
  const email = parsed.data.email.toLowerCase().trim()
  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email) as UserRow | undefined
  if (!user || !verifyPassword(parsed.data.password, user.password_hash)) {
    res.status(401).json({ error: 'Invalid email or password.' })
    return
  }
  const token = createSession(user.id)
  setSessionCookie(res, token)
  res.json({ user: { id: user.id, email: user.email } })
})

authRouter.post('/logout', (req, res) => {
  const token = getSessionToken(req)
  if (token) destroySession(token)
  clearSessionCookie(res)
  res.json({ ok: true })
})

authRouter.get('/me', (req, res) => {
  if (!req.userId) {
    res.json({ user: null })
    return
  }
  const user = db.prepare('SELECT id, email FROM users WHERE id = ?').get(req.userId) as
    | { id: number; email: string }
    | undefined
  res.json({ user: user ?? null })
})
