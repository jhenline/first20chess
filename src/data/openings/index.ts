import type { Opening } from '../../lib/types'
import { london } from './london'
import { dutch } from './dutch'
import { italian } from './italian'
import { caroKann } from './carokann'
import { queensGambit } from './queensgambit'

export const openings: Opening[] = [london, dutch, italian, caroKann, queensGambit]

export function getOpening(id: string): Opening | undefined {
  return openings.find((o) => o.id === id)
}
