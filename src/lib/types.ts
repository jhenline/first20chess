export type Color = 'white' | 'black'

export interface RepNode {
  san: string
  comment?: string
  children: RepNode[]
}

export interface Opening {
  id: string
  name: string
  eco?: string
  trainAs: Color
  description: string
  tree: RepNode[]
}

/** A single root-to-leaf path through an opening's move tree. */
export interface CompiledLine {
  openingId: string
  lineId: string
  /** Canonical SAN moves, alternating colors starting with White. */
  sans: string[]
  /** Per-ply explanations, parallel to `sans`. */
  comments: (string | undefined)[]
  /** Optional comment attached to the final move of the line. */
  comment?: string
}

/** Spaced-repetition stats for a single line (simplified SM-2). */
export interface LineStats {
  openingId: string
  lineId: string
  attempts: number
  correct: number
  ease: number
  intervalDays: number
  /** ISO date string for when this line is next due. */
  dueDate: string
  lastReviewed?: string
}

export type TrainingMode = 'drill' | 'play'

export interface Settings {
  /** Stockfish opponent strength used in play-out mode. */
  elo: number
}
