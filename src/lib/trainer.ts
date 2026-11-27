import { useCallback, useEffect, useRef, useState } from 'react'
import { Chess } from 'chess.js'
import type { CompiledLine, Color, Opening, TrainingMode } from './types'
import { compileOpening, isTraineeTurn } from './repertoire'
import { orderLinesForSession, statsKey } from './srs'
import { useStore } from '../store/useStore'
import { getEngine } from './engine'

export type Phase = 'book' | 'playout' | 'lineComplete' | 'gameOver'

export interface MoveRecord {
  san: string
  color: 'w' | 'b'
}

export interface TrainerState {
  phase: Phase
  fen: string
  history: MoveRecord[]
  ply: number
  trainAs: Color
  opening: Opening
  line: CompiledLine
  queueIndex: number
  queueLength: number
  mistakes: number
  lastMistake: { played: string; expected: string; explanation?: string } | null
  expected: string | null
  /** Explanation for the expected book move, if authored. */
  expectedComment: string | null
  /** The most recent auto-played opponent book move, with its explanation. */
  lastOpponentMove: { san: string; comment?: string } | null
  engineThinking: boolean
  result: string | null
  sessionDone: boolean
}

interface QueueItem {
  line: CompiledLine
  opening: Opening
}

function gameResult(chess: Chess): string {
  if (chess.isCheckmate()) return `${chess.turn() === 'w' ? 'Black' : 'White'} wins by checkmate`
  if (chess.isStalemate()) return 'Draw by stalemate'
  if (chess.isInsufficientMaterial()) return 'Draw by insufficient material'
  if (chess.isThreefoldRepetition()) return 'Draw by repetition'
  if (chess.isDraw()) return 'Draw'
  return 'Game over'
}

function orderItems(items: QueueItem[], statsMap: ReturnType<typeof useStore.getState>['stats']): QueueItem[] {
  const orderedLines = orderLinesForSession(
    items.map((i) => i.line),
    statsMap,
  )
  const byKey = new Map(items.map((i) => [statsKey(i.line.openingId, i.line.lineId), i]))
  return orderedLines.map((l) => byKey.get(statsKey(l.openingId, l.lineId))!).filter(Boolean)
}

export function useTrainer(openings: Opening[], mode: TrainingMode) {
  const recordLineResult = useStore((s) => s.recordLineResult)
  const elo = useStore((s) => s.elo)

  const chessRef = useRef(new Chess())
  const queueRef = useRef<QueueItem[]>([])
  const idxRef = useRef(0)
  const mistakesRef = useRef(0)
  const recordedRef = useRef(false)
  const engineBusyRef = useRef(false)
  const eloRef = useRef(elo)
  eloRef.current = elo

  const [state, setState] = useState<TrainerState | null>(null)
  const [flipped, setFlipped] = useState(false)

  const recordBook = useCallback(
    (item: QueueItem) => {
      if (recordedRef.current) return
      recordedRef.current = true
      recordLineResult(item.line, mistakesRef.current === 0)
    },
    [recordLineResult],
  )

  /** Play any automatic opponent (book) moves, then determine the resulting phase. */
  const autoAdvance = useCallback(
    (
      chess: Chess,
      item: QueueItem,
      startPly: number,
      history: MoveRecord[],
    ): {
      ply: number
      phase: Phase
      result: string | null
      expected: string | null
      expectedComment: string | null
      lastOpponentMove: { san: string; comment?: string } | null
    } => {
      const trainAs = item.opening.trainAs
      let ply = startPly
      let lastOpponentMove: { san: string; comment?: string } | null = null

      while (ply < item.line.sans.length && !isTraineeTurn(trainAs, ply)) {
        const mv = chess.move(item.line.sans[ply])
        history.push({ san: mv.san, color: mv.color })
        lastOpponentMove = { san: mv.san, comment: item.line.comments[ply] }
        ply++
      }

      if (ply >= item.line.sans.length) {
        recordBook(item)
        const phase: Phase = mode === 'drill' ? 'lineComplete' : 'playout'
        return { ply, phase, result: null, expected: null, expectedComment: null, lastOpponentMove }
      }

      return {
        ply,
        phase: 'book',
        result: null,
        expected: item.line.sans[ply],
        expectedComment: item.line.comments[ply] ?? null,
        lastOpponentMove,
      }
    },
    [mode, recordBook],
  )

  const startLine = useCallback(
    (index: number) => {
      const item = queueRef.current[index]
      if (!item) {
        setState((prev) => (prev ? { ...prev, sessionDone: true } : prev))
        return
      }

      idxRef.current = index
      mistakesRef.current = 0
      recordedRef.current = false
      const chess = new Chess()
      chessRef.current = chess
      const history: MoveRecord[] = []
      const adv = autoAdvance(chess, item, 0, history)

      setState({
        phase: adv.phase,
        fen: chess.fen(),
        history,
        ply: adv.ply,
        trainAs: item.opening.trainAs,
        opening: item.opening,
        line: item.line,
        queueIndex: index,
        queueLength: queueRef.current.length,
        mistakes: 0,
        lastMistake: null,
        expected: adv.expected,
        expectedComment: adv.expectedComment,
        lastOpponentMove: adv.lastOpponentMove,
        engineThinking: false,
        result: adv.result,
        sessionDone: false,
      })
    },
    [autoAdvance],
  )

  // Build the session queue (SRS-ordered) and start whenever the inputs change.
  useEffect(() => {
    const items: QueueItem[] = openings.flatMap((o) =>
      compileOpening(o).map((line) => ({ line, opening: o })),
    )
    queueRef.current = orderItems(items, useStore.getState().stats)
    idxRef.current = 0
    startLine(0)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openings, mode])

  // Drive the engine during play-out mode.
  useEffect(() => {
    if (!state || state.phase !== 'playout') return
    const item = queueRef.current[idxRef.current]
    if (!item) return
    const chess = chessRef.current
    const traineeChar = item.opening.trainAs === 'white' ? 'w' : 'b'
    if (chess.turn() === traineeChar || chess.isGameOver()) return
    if (engineBusyRef.current) return

    engineBusyRef.current = true
    setState((s) => (s ? { ...s, engineThinking: true } : s))
    const fen = chess.fen()

    getEngine()
      .getBestMove(fen, { elo: eloRef.current })
      .then((uci) => {
        engineBusyRef.current = false
        const c = chessRef.current
        if (c.fen() !== fen) {
          setState((s) => (s ? { ...s, engineThinking: false } : s))
          return
        }
        let mv
        try {
          mv = c.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] ?? 'q' })
        } catch {
          mv = null
        }
        if (!mv) {
          setState((s) => (s ? { ...s, engineThinking: false } : s))
          return
        }
        setState((s) => {
          if (!s) return s
          const history = [...s.history, { san: mv.san, color: mv.color }]
          const over = c.isGameOver()
          return {
            ...s,
            fen: c.fen(),
            history,
            ply: s.ply + 1,
            phase: over ? 'gameOver' : 'playout',
            result: over ? gameResult(c) : null,
            engineThinking: false,
          }
        })
      })
      .catch(() => {
        engineBusyRef.current = false
        setState((s) => (s ? { ...s, engineThinking: false } : s))
      })
  }, [state?.fen, state?.phase])

  const makeUserMove = useCallback(
    (from: string, to: string, promotion?: string): boolean => {
      const st = state
      if (!st) return false
      const item = queueRef.current[idxRef.current]
      if (!item) return false
      const chess = chessRef.current
      const traineeChar = item.opening.trainAs === 'white' ? 'w' : 'b'

      if (st.phase === 'book') {
        if (!isTraineeTurn(item.opening.trainAs, st.ply)) return false

        const clone = new Chess(chess.fen())
        let mv
        try {
          mv = clone.move({ from, to, promotion: promotion ?? 'q' })
        } catch {
          mv = null
        }
        if (!mv) return false

        const expected = item.line.sans[st.ply]
        if (mv.san !== expected) {
          mistakesRef.current += 1
          setState({
            ...st,
            mistakes: st.mistakes + 1,
            lastMistake: {
              played: mv.san,
              expected,
              explanation: item.line.comments[st.ply],
            },
            expected,
          })
          return false
        }

        const real = chess.move({ from, to, promotion: promotion ?? 'q' })
        const history = [...st.history, { san: real.san, color: real.color }]
        const adv = autoAdvance(chess, item, st.ply + 1, history)
        setState({
          ...st,
          fen: chess.fen(),
          history,
          ply: adv.ply,
          phase: adv.phase,
          result: adv.result,
          expected: adv.expected,
          expectedComment: adv.expectedComment,
          lastOpponentMove: adv.lastOpponentMove,
          lastMistake: null,
        })
        return true
      }

      if (st.phase === 'playout') {
        if (chess.turn() !== traineeChar) return false
        const clone = new Chess(chess.fen())
        let mv
        try {
          mv = clone.move({ from, to, promotion: promotion ?? 'q' })
        } catch {
          mv = null
        }
        if (!mv) return false

        const real = chess.move({ from, to, promotion: promotion ?? 'q' })
        const history = [...st.history, { san: real.san, color: real.color }]
        const over = chess.isGameOver()
        setState({
          ...st,
          fen: chess.fen(),
          history,
          ply: st.ply + 1,
          phase: over ? 'gameOver' : 'playout',
          result: over ? gameResult(chess) : null,
        })
        return true
      }

      return false
    },
    [state, autoAdvance],
  )

  const nextLine = useCallback(() => startLine(idxRef.current + 1), [startLine])
  const retryLine = useCallback(() => startLine(idxRef.current), [startLine])
  const restart = useCallback(() => startLine(0), [startLine])
  const dismissMistake = useCallback(
    () => setState((s) => (s ? { ...s, lastMistake: null } : s)),
    [],
  )
  const toggleFlip = useCallback(() => setFlipped((f) => !f), [])

  const orientation: Color = state
    ? flipped
      ? state.trainAs === 'white'
        ? 'black'
        : 'white'
      : state.trainAs
    : 'white'

  return {
    state,
    orientation,
    makeUserMove,
    nextLine,
    retryLine,
    restart,
    dismissMistake,
    toggleFlip,
  }
}
