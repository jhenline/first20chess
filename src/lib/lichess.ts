/**
 * Lichess analysis board for a sequence of SAN moves, starting from the initial position.
 * Lichess reads this as PGN, with underscores standing in for spaces.
 */
export function lichessAnalysisUrl(sans: string[]): string {
  if (sans.length === 0) return 'https://lichess.org/analysis'
  const tokens: string[] = []
  for (let i = 0; i < sans.length; i++) {
    const san = encodeURIComponent(sans[i])
    tokens.push(i % 2 === 0 ? `${i / 2 + 1}.${san}` : san)
  }
  return `https://lichess.org/analysis/pgn/${tokens.join('_')}`
}
