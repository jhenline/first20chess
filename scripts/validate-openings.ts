import { openings } from '../src/data/openings/index'
import { compileOpening } from '../src/lib/repertoire'

const TARGET = 10
let totalMissing = 0
let ok = true

for (const o of openings) {
  const lines = compileOpening(o)
  let missing = 0
  for (const l of lines) {
    if (l.sans.length !== l.comments.length) {
      console.error(`${o.id}: length mismatch ${l.lineId}`)
      ok = false
    }
    for (let i = 0; i < l.sans.length; i++) {
      if (!l.comments[i]) {
        missing++
        totalMissing++
        console.warn(`${o.id}: missing comment ply ${i + 1} ${l.sans[i]} in [${l.sans.join(' ')}]`)
      }
    }
  }
  const status = lines.length === TARGET ? 'OK' : 'WRONG COUNT'
  console.log(`${o.name}: ${lines.length} lines (${status}), ${missing} missing comments`)
  if (lines.length !== TARGET) ok = false
}

console.log(`\nTotal lines: ${openings.reduce((s, o) => s + compileOpening(o).length, 0)}`)
if (!ok || totalMissing > 0) process.exit(1)
