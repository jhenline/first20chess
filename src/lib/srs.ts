import type { CompiledLine, LineStats } from './types'

const DAY_MS = 24 * 60 * 60 * 1000
const MIN_EASE = 1.3
const DEFAULT_EASE = 2.5

export function statsKey(openingId: string, lineId: string): string {
  return `${openingId}::${lineId}`
}

export function newStats(openingId: string, lineId: string): LineStats {
  return {
    openingId,
    lineId,
    attempts: 0,
    correct: 0,
    ease: DEFAULT_EASE,
    intervalDays: 0,
    dueDate: new Date().toISOString(),
  }
}

/**
 * Update a line's spaced-repetition schedule after a review.
 * Simplified SM-2: correct answers grow the interval; mistakes reset it so the
 * line resurfaces in the same session.
 */
export function reviewLine(prev: LineStats, correct: boolean): LineStats {
  const now = Date.now()
  let { ease, intervalDays } = prev

  if (correct) {
    ease = Math.min(3.0, ease + 0.1)
    if (intervalDays < 1) intervalDays = 1
    else if (intervalDays < 3) intervalDays = 3
    else intervalDays = Math.round(intervalDays * ease)
  } else {
    ease = Math.max(MIN_EASE, ease - 0.2)
    intervalDays = 0
  }

  return {
    ...prev,
    attempts: prev.attempts + 1,
    correct: prev.correct + (correct ? 1 : 0),
    ease,
    intervalDays,
    dueDate: new Date(now + intervalDays * DAY_MS).toISOString(),
    lastReviewed: new Date(now).toISOString(),
  }
}

export function isDue(stats: LineStats | undefined): boolean {
  if (!stats) return true
  return new Date(stats.dueDate).getTime() <= Date.now()
}

/**
 * Order lines for a training session: due lines first (never-seen ones before
 * previously-seen overdue ones, then by how overdue), followed by the rest.
 */
export function orderLinesForSession(
  lines: CompiledLine[],
  statsMap: Record<string, LineStats>,
): CompiledLine[] {
  const score = (line: CompiledLine): number => {
    const stats = statsMap[statsKey(line.openingId, line.lineId)]
    if (!stats) return -Infinity // brand-new lines first
    return new Date(stats.dueDate).getTime()
  }
  return [...lines].sort((a, b) => score(a) - score(b))
}

export function countDue(
  lines: CompiledLine[],
  statsMap: Record<string, LineStats>,
): number {
  return lines.filter((l) => isDue(statsMap[statsKey(l.openingId, l.lineId)])).length
}
