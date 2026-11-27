/**
 * Thin UCI wrapper around the Stockfish 18 lite (single-threaded) WASM build,
 * which is loaded as a Web Worker from /public/stockfish.
 */

const ENGINE_URL = '/stockfish/stockfish-18-lite-single.js'

export interface BestMoveOptions {
  /** Opponent strength in Elo. */
  elo: number
  /** Max thinking time per move in milliseconds. */
  movetime?: number
}

export class ChessEngine {
  private worker: Worker | null = null
  private readyPromise: Promise<void> | null = null
  private listeners = new Set<(line: string) => void>()
  private currentElo = -1

  /** Lazily create the worker and complete the UCI handshake. */
  init(): Promise<void> {
    if (this.readyPromise) return this.readyPromise

    this.readyPromise = new Promise<void>((resolve, reject) => {
      try {
        const worker = new Worker(ENGINE_URL)
        this.worker = worker

        worker.onmessage = (e: MessageEvent) => {
          const line = typeof e.data === 'string' ? e.data : String(e.data)
          for (const l of this.listeners) l(line)
        }
        worker.onerror = (e) => reject(e)

        const onReady = (line: string) => {
          if (line.startsWith('uciok')) {
            this.send('isready')
          } else if (line.startsWith('readyok')) {
            this.listeners.delete(onReady)
            resolve()
          }
        }
        this.listeners.add(onReady)
        this.send('uci')
      } catch (err) {
        reject(err)
      }
    })

    return this.readyPromise
  }

  private send(cmd: string) {
    this.worker?.postMessage(cmd)
  }

  /**
   * Configure engine strength. Stockfish's UCI_Elo only goes down to ~1320, so
   * for weaker opponents we fall back to lowering the Skill Level instead.
   */
  setStrength(elo: number) {
    if (elo === this.currentElo) return
    this.currentElo = elo

    if (elo < 1320) {
      this.send('setoption name UCI_LimitStrength value false')
      // Map ~600..1320 onto Skill Level 0..20.
      const skill = clamp(Math.round((elo - 600) / 36), 0, 20)
      this.send(`setoption name Skill Level value ${skill}`)
    } else {
      this.send('setoption name Skill Level value 20')
      this.send('setoption name UCI_LimitStrength value true')
      this.send(`setoption name UCI_Elo value ${clamp(elo, 1320, 3190)}`)
    }
  }

  /** Ask the engine for the best move from a FEN. Resolves with a UCI move (e.g. "e2e4"). */
  async getBestMove(fen: string, opts: BestMoveOptions): Promise<string> {
    await this.init()
    this.setStrength(opts.elo)

    // Weaker settings get less thinking time for snappier, more human play.
    const movetime = opts.movetime ?? (opts.elo < 1320 ? 200 : Math.min(1500, 200 + (opts.elo - 1320)))

    return new Promise<string>((resolve) => {
      const onLine = (line: string) => {
        if (line.startsWith('bestmove')) {
          this.listeners.delete(onLine)
          const move = line.split(/\s+/)[1]
          resolve(move)
        }
      }
      this.listeners.add(onLine)
      this.send('ucinewgame')
      this.send(`position fen ${fen}`)
      this.send(`go movetime ${Math.round(movetime)}`)
    })
  }

  dispose() {
    this.worker?.terminate()
    this.worker = null
    this.readyPromise = null
    this.listeners.clear()
    this.currentElo = -1
  }
}

function clamp(n: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, n))
}

let singleton: ChessEngine | null = null

export function getEngine(): ChessEngine {
  if (!singleton) singleton = new ChessEngine()
  return singleton
}
