import { Chess } from 'chess.js'
import type { CompiledLine, Color, Opening, RepNode } from './types'

/**
 * Enumerate every root-to-leaf path in an opening's move tree and normalize the
 * moves to canonical SAN by replaying them through chess.js. Invalid authored
 * moves are skipped with a console warning so a single typo can't break the app.
 */
export function compileOpening(opening: Opening): CompiledLine[] {
  const lines: CompiledLine[] = []

  const walk = (
    nodes: RepNode[],
    prefix: string[],
    prefixComments: (string | undefined)[],
    game: Chess,
  ) => {
    for (const node of nodes) {
      const clone = new Chess(game.fen())
      let san: string
      try {
        san = clone.move(node.san).san
      } catch {
        console.warn(
          `[repertoire] Invalid move "${node.san}" in opening "${opening.id}" after [${prefix.join(' ')}]`,
        )
        continue
      }
      const sans = [...prefix, san]
      const comments = [...prefixComments, node.comment]
      if (node.children.length === 0) {
        lines.push({
          openingId: opening.id,
          lineId: sans.join(' '),
          sans,
          comments,
          comment: node.comment,
        })
      } else {
        walk(node.children, sans, comments, clone)
      }
    }
  }

  walk(opening.tree, [], [], new Chess())
  return lines
}

/** Compile every opening once. */
export function compileOpenings(openings: Opening[]): CompiledLine[] {
  return openings.flatMap(compileOpening)
}

/** Whether the side to move at the given (0-based) ply is the side being trained. */
export function isTraineeTurn(trainAs: Color, ply: number): boolean {
  const whiteToMove = ply % 2 === 0
  const traineeIsWhite = trainAs === 'white'
  return whiteToMove === traineeIsWhite
}

/**
 * Navigate the opening tree along a path of canonical SANs and return the SANs
 * of the available continuations at that node (used for mistake detection and
 * to surface acceptable alternatives).
 */
export function getAllowedSans(opening: Opening, path: string[]): string[] {
  const game = new Chess()
  let nodes: RepNode[] = opening.tree

  for (const expected of path) {
    const match = findMatchingChild(nodes, game, expected)
    if (!match) return []
    game.move(match.canonical)
    nodes = match.node.children
  }

  return nodes
    .map((n) => safeCanonical(game, n.san))
    .filter((s): s is string => s !== null)
}

/** Pick a book reply for the opponent (random among authored variations). */
export function pickOpponentReply(opening: Opening, path: string[]): string | null {
  const allowed = getAllowedSans(opening, path)
  if (allowed.length === 0) return null
  return allowed[Math.floor(Math.random() * allowed.length)]
}

function findMatchingChild(
  nodes: RepNode[],
  game: Chess,
  canonicalSan: string,
): { node: RepNode; canonical: string } | null {
  for (const node of nodes) {
    const canonical = safeCanonical(game, node.san)
    if (canonical === canonicalSan) return { node, canonical }
  }
  return null
}

function safeCanonical(game: Chess, san: string): string | null {
  try {
    const clone = new Chess(game.fen())
    return clone.move(san).san
  } catch {
    return null
  }
}
