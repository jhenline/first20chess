import { Link } from 'react-router-dom'
import { openings } from '../data/openings'
import { OpeningCard } from '../components/OpeningCard'
import { getOpeningProgress } from '../lib/progress'
import { useStore } from '../store/useStore'

export function Home() {
  const stats = useStore((s) => s.stats)
  const progresses = openings.map((o) => ({ opening: o, progress: getOpeningProgress(o, stats) }))
  const totalDue = progresses.reduce((sum, p) => sum + p.progress.due, 0)

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Chess Opening Trainer</h1>
          <p className="mt-1 text-slate-400">
            Memorize openings by repetition. Drill lines, get mistakes flagged, then play them out
            against Stockfish.
          </p>
        </div>
        <Link
          to="/stats"
          className="self-start rounded-lg border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:bg-slate-800"
        >
          View stats
        </Link>
      </header>

      <div className="mb-6 flex flex-wrap items-center gap-4 rounded-xl border border-slate-700 bg-slate-800/40 p-4">
        <div className="flex-1">
          <p className="text-sm text-slate-400">Lines due for review across all openings</p>
          <p className="text-2xl font-bold text-emerald-400">{totalDue}</p>
        </div>
        <Link
          to="/train/all?mode=drill"
          className={`rounded-lg px-5 py-2.5 text-sm font-semibold transition ${
            totalDue > 0
              ? 'bg-emerald-600 text-white hover:bg-emerald-500'
              : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
          }`}
        >
          {totalDue > 0 ? 'Start daily review' : 'Practice all lines'}
        </Link>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {progresses.map(({ opening, progress }) => (
          <OpeningCard key={opening.id} opening={opening} progress={progress} />
        ))}
      </div>
    </div>
  )
}
