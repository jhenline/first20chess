import type { LineStats, Opening } from './types'
import { compileOpening } from './repertoire'
import { isDue, statsKey } from './srs'

export interface OpeningProgress {
  total: number
  due: number
  seen: number
  mastered: number
  accuracy: number | null
}

const MASTERED_INTERVAL_DAYS = 7

export function getOpeningProgress(
  opening: Opening,
  statsMap: Record<string, LineStats>,
): OpeningProgress {
  const lines = compileOpening(opening)
  let due = 0
  let seen = 0
  let mastered = 0
  let attempts = 0
  let correct = 0

  for (const line of lines) {
    const stats = statsMap[statsKey(line.openingId, line.lineId)]
    if (isDue(stats)) due++
    if (stats && stats.attempts > 0) {
      seen++
      attempts += stats.attempts
      correct += stats.correct
      if (stats.intervalDays >= MASTERED_INTERVAL_DAYS) mastered++
    }
  }

  return {
    total: lines.length,
    due,
    seen,
    mastered,
    accuracy: attempts > 0 ? correct / attempts : null,
  }
}
