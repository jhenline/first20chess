import path from 'node:path'

export const isProd = process.env.NODE_ENV === 'production'

export const config = {
  port: Number(process.env.PORT ?? 3001),
  /** Where the SQLite file lives. Override with DB_PATH in production. */
  dbPath: process.env.DB_PATH ?? path.join(process.cwd(), 'data', 'chess-trainer.db'),
  /** Set to 'false' to lock down sign-ups (e.g. a personal instance). */
  allowRegistration: (process.env.ALLOW_REGISTRATION ?? 'true') !== 'false',
  /** Session lifetime in days. */
  sessionDays: Number(process.env.SESSION_DAYS ?? 30),
  isProd,
}
