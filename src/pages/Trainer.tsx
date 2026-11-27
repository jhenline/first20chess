import { useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { Chess } from 'chess.js'
import { openings, getOpening } from '../data/openings'
import { useTrainer } from '../lib/trainer'
import { isTraineeTurn } from '../lib/repertoire'
import type { TrainingMode } from '../lib/types'
import { useStore } from '../store/useStore'
import { Board } from '../components/Board'
import { MoveList } from '../components/MoveList'
import { MistakeBanner } from '../components/MistakeBanner'
import { DifficultySlider } from '../components/DifficultySlider'

const HIGHLIGHT: React.CSSProperties = { backgroundColor: 'rgba(16, 185, 129, 0.45)' }

export function Trainer() {
  const { openingId } = useParams()
  const [searchParams] = useSearchParams()
  const elo = useStore((s) => s.elo)
  const setElo = useStore((s) => s.setElo)
  const [showHint, setShowHint] = useState(false)

  const openingsList = useMemo(() => {
    if (openingId === 'all') return openings
    const o = getOpening(openingId ?? '')
    return o ? [o] : []
  }, [openingId])

  const mode: TrainingMode =
    openingId === 'all' ? 'drill' : searchParams.get('mode') === 'play' ? 'play' : 'drill'

  const trainer = useTrainer(openingsList, mode)
  const { state, orientation, makeUserMove, nextLine, retryLine, restart, dismissMistake, toggleFlip } =
    trainer

  if (openingsList.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-white">Opening not found</h1>
        <Link to="/" className="mt-4 inline-block text-emerald-400 hover:underline">
          Back to openings
        </Link>
      </div>
    )
  }

  if (!state) {
    return <div className="px-4 py-16 text-center text-slate-400">Loading trainer…</div>
  }

  const myTurn = isTraineeTurn(state.trainAs, state.ply)
  const allowDragging =
    (state.phase === 'book' || state.phase === 'playout') && myTurn && !state.engineThinking

  // Highlight the correct move's squares when a mistake was just made, or when hint is shown.
  const squareStyles: Record<string, React.CSSProperties> = {}
  const revealSan = state.lastMistake?.expected ?? (showHint ? state.expected : null)
  if (revealSan && state.phase === 'book') {
    try {
      const clone = new Chess(state.fen)
      const mv = clone.move(revealSan)
      squareStyles[mv.from] = HIGHLIGHT
      squareStyles[mv.to] = HIGHLIGHT
    } catch {
      // ignore
    }
  }

  const isLastLine = state.queueIndex >= state.queueLength - 1
  const accuracyPct = Math.max(0, 100 - state.mistakes * 100)

  const statusText = (() => {
    if (state.engineThinking) return 'Stockfish is thinking…'
    if (state.phase === 'book') return myTurn ? 'Your move — follow the book line' : 'Opponent to move'
    if (state.phase === 'playout') return myTurn ? 'Your move' : 'Stockfish to move'
    return ''
  })()

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <div className="mb-4 flex items-center justify-between">
        <Link to="/" className="text-sm text-slate-400 hover:text-white">
          ← All openings
        </Link>
        <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-medium text-slate-300">
          {mode === 'play' ? 'Play-out mode' : 'Drill mode'}
          {openingId === 'all' && ' · Daily review'}
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="mx-auto w-full max-w-[560px]">
          <Board
            fen={state.fen}
            orientation={orientation}
            allowDragging={allowDragging}
            onDrop={makeUserMove}
            squareStyles={squareStyles}
          />
          <div className="mt-3 flex gap-2">
            <button
              onClick={toggleFlip}
              className="rounded-lg bg-slate-700 px-3 py-2 text-sm font-medium text-slate-100 hover:bg-slate-600"
            >
              Flip board
            </button>
            {state.phase === 'book' && myTurn && (
              <button
                onClick={() => setShowHint((s) => !s)}
                className="rounded-lg bg-slate-700 px-3 py-2 text-sm font-medium text-slate-100 hover:bg-slate-600"
              >
                {showHint ? 'Hide hint' : 'Show hint'}
              </button>
            )}
            <button
              onClick={retryLine}
              className="rounded-lg bg-slate-700 px-3 py-2 text-sm font-medium text-slate-100 hover:bg-slate-600"
            >
              Restart line
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <div className="rounded-lg bg-slate-800/60 p-4">
            <h2 className="text-lg font-semibold text-white">{state.opening.name}</h2>
            <p className="mt-1 text-sm text-slate-400">{state.opening.description}</p>
            <p className="mt-3 text-sm font-medium text-emerald-300">{statusText}</p>
            {state.phase === 'book' && state.lastOpponentMove?.comment && (
              <p className="mt-1.5 text-xs leading-snug text-slate-400">
                Opponent played{' '}
                <span className="font-mono font-semibold text-slate-300">
                  {state.lastOpponentMove.san}
                </span>{' '}
                — {state.lastOpponentMove.comment}
              </p>
            )}
            <p className="mt-1 text-xs text-slate-500">
              Line {state.queueIndex + 1} of {state.queueLength} · Mistakes this line:{' '}
              {state.mistakes}
            </p>
          </div>

          {state.lastMistake && (
            <MistakeBanner
              played={state.lastMistake.played}
              expected={state.lastMistake.expected}
              explanation={state.lastMistake.explanation}
              onDismiss={dismissMistake}
            />
          )}

          {showHint && state.expected && !state.lastMistake && state.phase === 'book' && (
            <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm text-emerald-200">
              <p>
                Book move: <span className="font-mono font-semibold">{state.expected}</span>
              </p>
              {state.expectedComment && (
                <p className="mt-1.5 leading-snug text-emerald-100/80">{state.expectedComment}</p>
              )}
            </div>
          )}

          {state.phase === 'lineComplete' && (
            <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-4">
              <h3 className="font-semibold text-emerald-300">Line complete!</h3>
              <p className="mt-1 text-sm text-slate-300">
                {state.mistakes === 0
                  ? 'Flawless — no mistakes.'
                  : `${state.mistakes} mistake${state.mistakes > 1 ? 's' : ''} (${accuracyPct}% clean).`}
              </p>
              {state.line.comment && (
                <p className="mt-2 text-sm text-slate-400">{state.line.comment}</p>
              )}
              <div className="mt-3 flex gap-2">
                <button
                  onClick={nextLine}
                  className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-500"
                >
                  {isLastLine ? 'Finish session' : 'Next line'}
                </button>
                <button
                  onClick={retryLine}
                  className="rounded-lg bg-slate-700 px-4 py-2 text-sm font-semibold text-slate-100 hover:bg-slate-600"
                >
                  Repeat
                </button>
              </div>
            </div>
          )}

          {state.phase === 'gameOver' && (
            <div className="rounded-lg border border-sky-500/40 bg-sky-500/10 p-4">
              <h3 className="font-semibold text-sky-300">Game over</h3>
              <p className="mt-1 text-sm text-slate-300">{state.result}</p>
              <div className="mt-3 flex gap-2">
                <button
                  onClick={nextLine}
                  className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-500"
                >
                  {isLastLine ? 'Finish' : 'Next line'}
                </button>
                <button
                  onClick={retryLine}
                  className="rounded-lg bg-slate-700 px-4 py-2 text-sm font-semibold text-slate-100 hover:bg-slate-600"
                >
                  Play again
                </button>
              </div>
            </div>
          )}

          {state.sessionDone && (
            <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-4">
              <h3 className="font-semibold text-emerald-300">Session complete</h3>
              <p className="mt-1 text-sm text-slate-300">
                You worked through all {state.queueLength} lines. Come back later for the next review.
              </p>
              <div className="mt-3 flex gap-2">
                <button
                  onClick={restart}
                  className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-500"
                >
                  Run again
                </button>
                <Link
                  to="/"
                  className="rounded-lg bg-slate-700 px-4 py-2 text-sm font-semibold text-slate-100 hover:bg-slate-600"
                >
                  Home
                </Link>
              </div>
            </div>
          )}

          {mode === 'play' && <DifficultySlider elo={elo} onChange={setElo} />}

          <MoveList
            history={state.history}
            bookLine={state.phase === 'book' ? undefined : state.line.sans}
          />
        </div>
      </div>
    </div>
  )
}
