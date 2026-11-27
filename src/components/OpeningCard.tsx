import { Link } from 'react-router-dom'
import type { Opening } from '../lib/types'
import type { OpeningProgress } from '../lib/progress'

interface OpeningCardProps {
  opening: Opening
  progress: OpeningProgress
}

export function OpeningCard({ opening, progress }: OpeningCardProps) {
  const pct = progress.total > 0 ? Math.round((progress.mastered / progress.total) * 100) : 0

  return (
    <div className="flex flex-col rounded-xl border border-slate-700 bg-slate-800/50 p-5 shadow-lg transition hover:border-slate-600">
      <div className="mb-2 flex items-start justify-between gap-2">
        <div>
          <h2 className="text-lg font-semibold text-white">{opening.name}</h2>
          <div className="mt-1 flex items-center gap-2 text-xs">
            <span
              className={`rounded px-1.5 py-0.5 font-medium ${
                opening.trainAs === 'white'
                  ? 'bg-slate-200 text-slate-900'
                  : 'bg-slate-900 text-slate-200 ring-1 ring-slate-600'
              }`}
            >
              Play as {opening.trainAs}
            </span>
            {opening.eco && <span className="text-slate-500">ECO {opening.eco}</span>}
          </div>
        </div>
        {progress.due > 0 && (
          <span className="whitespace-nowrap rounded-full bg-emerald-500/20 px-2 py-1 text-xs font-semibold text-emerald-300">
            {progress.due} due
          </span>
        )}
      </div>

      <p className="mb-4 flex-1 text-sm leading-relaxed text-slate-400">{opening.description}</p>

      <div className="mb-4">
        <div className="mb-1 flex justify-between text-xs text-slate-400">
          <span>
            {progress.mastered}/{progress.total} lines mastered
          </span>
          <span>
            {progress.accuracy !== null ? `${Math.round(progress.accuracy * 100)}% accuracy` : 'Not started'}
          </span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-700">
          <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div className="flex gap-2">
        <Link
          to={`/train/${opening.id}?mode=drill`}
          className="flex-1 rounded-lg bg-emerald-600 px-3 py-2 text-center text-sm font-semibold text-white transition hover:bg-emerald-500"
        >
          Drill
        </Link>
        <Link
          to={`/train/${opening.id}?mode=play`}
          className="flex-1 rounded-lg bg-slate-700 px-3 py-2 text-center text-sm font-semibold text-slate-100 transition hover:bg-slate-600"
        >
          Play out
        </Link>
      </div>
    </div>
  )
}
