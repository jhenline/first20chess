import type { MoveRecord } from '../lib/trainer'
import { lichessAnalysisUrl } from '../lib/lichess'

interface MoveListProps {
  history: MoveRecord[]
  /** Full authored book line. Pass only after that line has been played out. */
  bookLine?: string[]
}

function numberedSans(sans: string[]): string {
  const parts: string[] = []
  for (let i = 0; i < sans.length; i++) {
    if (i % 2 === 0) parts.push(`${i / 2 + 1}.${sans[i]}`)
    else parts.push(sans[i])
  }
  return parts.join(' ')
}

export function MoveList({ history, bookLine }: MoveListProps) {
  const rows: { num: number; white?: string; black?: string }[] = []
  history.forEach((move, i) => {
    const rowIndex = Math.floor(i / 2)
    if (!rows[rowIndex]) rows[rowIndex] = { num: rowIndex + 1 }
    if (move.color === 'w') rows[rowIndex].white = move.san
    else rows[rowIndex].black = move.san
  })

  const positionUrl = lichessAnalysisUrl(history.map((move) => move.san))

  return (
    <div className="rounded-lg bg-slate-800/60 p-3 text-sm">
      <h3 className="mb-2 font-semibold text-slate-300">Moves</h3>
      {rows.length === 0 ? (
        <p className="text-slate-500">No moves yet.</p>
      ) : (
        <ol className="grid grid-cols-[auto_1fr_1fr] gap-x-3 gap-y-1 font-mono">
          {rows.map((row) => (
            <li key={row.num} className="contents">
              <span className="text-slate-500">{row.num}.</span>
              <span className="text-slate-100">{row.white ?? ''}</span>
              <span className="text-slate-100">{row.black ?? ''}</span>
            </li>
          ))}
        </ol>
      )}
      <p className="mt-3 text-xs leading-snug text-slate-500">
        These lines are a handwritten repertoire. The Lichess explorer is the check against master
        games.
      </p>
      <a
        href={positionUrl}
        target="_blank"
        rel="noreferrer"
        className="mt-2 inline-block text-emerald-400 hover:underline"
      >
        Check this position on Lichess
      </a>
      {bookLine && bookLine.length > 0 && (
        <div className="mt-3 border-t border-slate-700/80 pt-3">
          <h4 className="mb-1 font-semibold text-slate-300">Book line</h4>
          <p className="font-mono text-xs leading-relaxed text-slate-100">{numberedSans(bookLine)}</p>
          <a
            href={lichessAnalysisUrl(bookLine)}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-block text-emerald-400 hover:underline"
          >
            Open this line on Lichess
          </a>
        </div>
      )}
    </div>
  )
}
