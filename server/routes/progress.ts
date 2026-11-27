import { Router } from 'express'
import { z } from 'zod'
import { db } from '../db'
import { requireAuth } from '../auth'

export const progressRouter = Router()
progressRouter.use(requireAuth)

interface LineStatsRow {
  opening_id: string
  line_id: string
  attempts: number
  correct: number
  ease: number
  interval_days: number
  due_date: string
  last_reviewed: string | null
}

interface LineStats {
  openingId: string
  lineId: string
  attempts: number
  correct: number
  ease: number
  intervalDays: number
  dueDate: string
  lastReviewed?: string
}

const lineStatsSchema = z.object({
  openingId: z.string().min(1).max(200),
  lineId: z.string().min(1).max(2000),
  attempts: z.number().int().min(0),
  correct: z.number().int().min(0),
  ease: z.number().min(1).max(5),
  intervalDays: z.number().int().min(0),
  dueDate: z.string().min(1).max(40),
  lastReviewed: z.string().max(40).optional(),
})

const statsKey = (openingId: string, lineId: string) => `${openingId}::${lineId}`

function rowToStats(row: LineStatsRow): LineStats {
  return {
    openingId: row.opening_id,
    lineId: row.line_id,
    attempts: row.attempts,
    correct: row.correct,
    ease: row.ease,
    intervalDays: row.interval_days,
    dueDate: row.due_date,
    lastReviewed: row.last_reviewed ?? undefined,
  }
}

function getElo(userId: number): number {
  const row = db.prepare('SELECT elo FROM user_settings WHERE user_id = ?').get(userId) as
    | { elo: number }
    | undefined
  return row?.elo ?? 1500
}

/**
 * Merge a review into a line, tolerant of stale writes from another device:
 * counters are monotonic (max), and scheduling fields come from whichever
 * review happened most recently.
 */
function upsertLine(userId: number, incoming: LineStats): LineStats {
  const existing = db
    .prepare('SELECT * FROM line_stats WHERE user_id = ? AND opening_id = ? AND line_id = ?')
    .get(userId, incoming.openingId, incoming.lineId) as LineStatsRow | undefined

  let merged: LineStats
  if (!existing) {
    merged = incoming
  } else {
    const incomingNewer =
      !existing.last_reviewed ||
      (incoming.lastReviewed ?? '') >= existing.last_reviewed
    merged = {
      openingId: incoming.openingId,
      lineId: incoming.lineId,
      attempts: Math.max(existing.attempts, incoming.attempts),
      correct: Math.max(existing.correct, incoming.correct),
      ease: incomingNewer ? incoming.ease : existing.ease,
      intervalDays: incomingNewer ? incoming.intervalDays : existing.interval_days,
      dueDate: incomingNewer ? incoming.dueDate : existing.due_date,
      lastReviewed: incomingNewer
        ? incoming.lastReviewed
        : (existing.last_reviewed ?? undefined),
    }
  }

  db.prepare(
    `INSERT INTO line_stats
       (user_id, opening_id, line_id, attempts, correct, ease, interval_days, due_date, last_reviewed)
     VALUES (@user_id, @opening_id, @line_id, @attempts, @correct, @ease, @interval_days, @due_date, @last_reviewed)
     ON CONFLICT(user_id, opening_id, line_id) DO UPDATE SET
       attempts = excluded.attempts,
       correct = excluded.correct,
       ease = excluded.ease,
       interval_days = excluded.interval_days,
       due_date = excluded.due_date,
       last_reviewed = excluded.last_reviewed`,
  ).run({
    user_id: userId,
    opening_id: merged.openingId,
    line_id: merged.lineId,
    attempts: merged.attempts,
    correct: merged.correct,
    ease: merged.ease,
    interval_days: merged.intervalDays,
    due_date: merged.dueDate,
    last_reviewed: merged.lastReviewed ?? null,
  })

  return merged
}

progressRouter.get('/progress', (req, res) => {
  const userId = req.userId!
  const rows = db
    .prepare('SELECT * FROM line_stats WHERE user_id = ?')
    .all(userId) as LineStatsRow[]
  const stats: Record<string, LineStats> = {}
  for (const row of rows) stats[statsKey(row.opening_id, row.line_id)] = rowToStats(row)
  res.json({ stats, settings: { elo: getElo(userId) } })
})

progressRouter.put('/progress/line', (req, res) => {
  const parsed = lineStatsSchema.safeParse(req.body)
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid line stats.' })
    return
  }
  const merged = upsertLine(req.userId!, parsed.data)
  res.json({ line: merged })
})

progressRouter.put('/settings', (req, res) => {
  const parsed = z.object({ elo: z.number().int().min(100).max(4000) }).safeParse(req.body)
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid settings.' })
    return
  }
  db.prepare(
    `INSERT INTO user_settings (user_id, elo) VALUES (?, ?)
     ON CONFLICT(user_id) DO UPDATE SET elo = excluded.elo`,
  ).run(req.userId!, parsed.data.elo)
  res.json({ settings: { elo: parsed.data.elo } })
})

progressRouter.delete('/progress', (req, res) => {
  db.prepare('DELETE FROM line_stats WHERE user_id = ?').run(req.userId!)
  res.json({ ok: true })
})

const importSchema = z.object({
  stats: z.record(z.string(), lineStatsSchema),
  settings: z.object({ elo: z.number().int().min(100).max(4000) }).optional(),
})

/** One-time bulk import; only allowed when the account has no progress yet. */
progressRouter.post('/progress/import', (req, res) => {
  const userId = req.userId!
  const parsed = importSchema.safeParse(req.body)
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid import payload.' })
    return
  }
  const count = db
    .prepare('SELECT COUNT(*) AS n FROM line_stats WHERE user_id = ?')
    .get(userId) as { n: number }
  if (count.n > 0) {
    res.status(409).json({ error: 'Account already has progress; import skipped.' })
    return
  }
  const tx = db.transaction(() => {
    for (const line of Object.values(parsed.data.stats)) upsertLine(userId, line)
    if (parsed.data.settings) {
      db.prepare(
        `INSERT INTO user_settings (user_id, elo) VALUES (?, ?)
         ON CONFLICT(user_id) DO UPDATE SET elo = excluded.elo`,
      ).run(userId, parsed.data.settings.elo)
    }
  })
  tx()
  res.json({ ok: true, imported: Object.keys(parsed.data.stats).length })
})
