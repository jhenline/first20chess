import type { RepNode } from '../lib/types'

/** Concise helper for authoring opening move trees. */
export function n(san: string, children: RepNode[] = [], comment?: string): RepNode {
  return { san, children, comment }
}
