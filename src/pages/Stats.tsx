import { Link } from 'react-router-dom'
import { openings } from '../data/openings'
import { getOpeningProgress } from '../lib/progress'
import { useStore } from '../store/useStore'

export function Stats() {
  const stats = useStore((s) => s.stats)
  const resetProgress = useStore((s) => s.resetProgress)

  const rows = openings.map((o) => ({ opening: o, progress: getOpeningProgress(o, stats) }))

  const onReset = () => {
    if (confirm('Reset all training progress? This cannot be undone.')) resetProgress()
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <Link to="/" className="text-sm text-slate-400 hover:text-white">
          ← All openings
        </Link>
        <button
          onClick={onReset}
          className="rounded-lg border border-red-500/40 px-3 py-1.5 text-sm font-medium text-red-300 hover:bg-red-500/10"
        >
          Reset progress
        </button>
      </div>

      <h1 className="mb-6 text-2xl font-bold text-white">Your progress</h1>

      <div className="overflow-hidden rounded-xl border border-slate-700">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-800 text-slate-400">
            <tr>
              <th className="px-4 py-3 font-medium">Opening</th>
              <th className="px-4 py-3 font-medium">Lines</th>
              <th className="px-4 py-3 font-medium">Mastered</th>
              <th className="px-4 py-3 font-medium">Due</th>
              <th className="px-4 py-3 font-medium">Accuracy</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {rows.map(({ opening, progress }) => (
              <tr key={opening.id} className="bg-slate-900/40">
                <td className="px-4 py-3">
                  <Link to={`/train/${opening.id}?mode=drill`} className="font-medium text-white hover:text-emerald-300">
                    {opening.name}
                  </Link>
                  <span className="ml-2 text-xs text-slate-500">({opening.trainAs})</span>
                </td>
                <td className="px-4 py-3 text-slate-300">{progress.total}</td>
                <td className="px-4 py-3 text-slate-300">{progress.mastered}</td>
                <td className="px-4 py-3">
                  {progress.due > 0 ? (
                    <span className="font-semibold text-emerald-300">{progress.due}</span>
                  ) : (
                    <span className="text-slate-500">0</span>
                  )}
                </td>
                <td className="px-4 py-3 text-slate-300">
                  {progress.accuracy !== null ? `${Math.round(progress.accuracy * 100)}%` : '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-4 text-xs text-slate-500">
        Lines become &ldquo;mastered&rdquo; once their spaced-repetition interval reaches a week.
        Mistakes reset a line so it resurfaces sooner.
      </p>
    </div>
  )
}
