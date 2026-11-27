/**
 * Score trainee book moves against Stockfish.
 *
 * Usage: npx tsx scripts/audit-lines.ts [openingId]
 * Default opening is polerio. Exits 1 when a trainee move is more than
 * 50 centipawns worse than the engine's best move at depth 12.
 * Opponent moves are not judged.
 */
import { spawn, type ChildProcessWithoutNullStreams } from 'node:child_process'
import path from 'node:path'
import { Chess } from 'chess.js'
import { openings } from '../src/data/openings/index'
import { compileOpening, isTraineeTurn } from '../src/lib/repertoire'

const DEPTH = 12
const GAP_CP = 50
const ENGINE = path.resolve('node_modules/stockfish/bin/stockfish-18-lite-single.js')

class Stockfish {
  private proc: ChildProcessWithoutNullStreams
  private waiters: Array<(line: string) => void> = []
  private buffer: string[] = []

  constructor() {
    this.proc = spawn(process.execPath, [ENGINE], { stdio: ['pipe', 'pipe', 'pipe'] })
    this.proc.stdout.on('data', (chunk: Buffer) => {
      for (const line of chunk.toString().split('\n')) {
        const text = line.trim()
        if (!text) continue
        const waiter = this.waiters.shift()
        if (waiter) waiter(text)
        else this.buffer.push(text)
      }
    })
  }

  private nextLine(): Promise<string> {
    const buffered = this.buffer.shift()
    if (buffered !== undefined) return Promise.resolve(buffered)
    return new Promise((resolve) => this.waiters.push(resolve))
  }

  send(cmd: string) {
    this.proc.stdin.write(cmd + '\n')
  }

  async until(pred: (line: string) => boolean): Promise<string> {
    for (;;) {
      const line = await this.nextLine()
      if (pred(line)) return line
    }
  }

  async ready() {
    this.send('uci')
    await this.until((l) => l.startsWith('uciok'))
    this.send('isready')
    await this.until((l) => l.startsWith('readyok'))
    this.send('ucinewgame')
    this.send('isready')
    await this.until((l) => l.startsWith('readyok'))
  }

  /** Score of the best move, or of `uciMove` when provided (side-to-move cp). */
  async score(fen: string, uciMove?: string): Promise<{ cp: number; bestmove: string }> {
    this.send('position fen ' + fen)
    this.send('go depth ' + DEPTH + (uciMove ? ' searchmoves ' + uciMove : ''))
    let cp = 0
    for (;;) {
      const line = await this.nextLine()
      if (line.startsWith('info ') && line.includes(` depth ${DEPTH} `)) {
        const mate = line.match(/ score mate (-?\d+)/)
        const pawn = line.match(/ score cp (-?\d+)/)
        if (mate) cp = (Number(mate[1]) > 0 ? 1 : -1) * (10000 - Math.abs(Number(mate[1])) * 10)
        else if (pawn) cp = Number(pawn[1])
      }
      if (line.startsWith('bestmove ')) {
        return { cp, bestmove: line.split(/\s+/)[1] }
      }
    }
  }

  quit() {
    this.send('quit')
    this.proc.kill()
  }
}

function toUci(fen: string, san: string): string {
  const game = new Chess(fen)
  const mv = game.move(san)
  return mv.from + mv.to + (mv.promotion ?? '')
}

function toSan(fen: string, uci: string): string {
  const game = new Chess(fen)
  const mv = game.move({
    from: uci.slice(0, 2),
    to: uci.slice(2, 4),
    promotion: uci.slice(4) || undefined,
  })
  return mv.san
}

const openingId = process.argv[2] ?? 'polerio'
const opening = openings.find((o) => o.id === openingId)
if (!opening) {
  console.error('Unknown opening: ' + openingId)
  process.exit(1)
}

const engine = new Stockfish()
await engine.ready()

const seen = new Set<string>()
let flagged = 0

for (const line of compileOpening(opening)) {
  const game = new Chess()
  for (let ply = 0; ply < line.sans.length; ply++) {
    const san = line.sans[ply]
    if (isTraineeTurn(opening.trainAs, ply)) {
      const fen = game.fen()
      const key = fen + ' ' + san
      if (!seen.has(key)) {
        seen.add(key)
        const bookUci = toUci(fen, san)
        const best = await engine.score(fen)
        const bestSan = toSan(fen, best.bestmove)
        let bookCp = best.cp
        if (best.bestmove !== bookUci) {
          bookCp = (await engine.score(fen, bookUci)).cp
        }
        const gap = best.cp - bookCp
        if (gap > GAP_CP) {
          flagged++
          console.log(
            `FLAG ${opening.id} ply ${ply + 1}: book ${san} (${bookCp}cp) vs ${bestSan} (${best.cp}cp), gap ${gap}`,
          )
          console.log('  after [' + line.sans.slice(0, ply).join(' ') + ']')
        }
      }
    }
    game.move(san)
  }
}

engine.quit()
console.log(`\n${opening.name}: ${seen.size} trainee positions, ${flagged} flagged`)
process.exit(flagged > 0 ? 1 : 0)
