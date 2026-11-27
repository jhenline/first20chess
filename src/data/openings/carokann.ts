import type { Opening } from '../../lib/types'
import { n } from '../build'

export const caroKann: Opening = {
  id: 'caro-kann',
  name: 'Caro-Kann Defense',
  eco: 'B12',
  trainAs: 'black',
  description:
    'A rock-solid answer to 1.e4 for Black. Support the ...d5 break with ...c6 to get a sound pawn structure and an easy game for the light-squared bishop.',
  tree: [
    n(
      'e4',
      [
        n(
          'c6',
          [
            // Line 1: Classical extended
            n(
              'd4',
              [
                n(
                  'd5',
                  [
                    n(
                      'Nc3',
                      [
                        n(
                          'dxe4',
                          [
                            n(
                              'Nxe4',
                              [
                                n(
                                  'Bf5',
                                  [
                                    n(
                                      'Ng3',
                                      [
                                        n(
                                          'Bg6',
                                          [
                                            n(
                                              'Nf3',
                                              [
                                                n(
                                                  'Nd7',
                                                  [
                                                    n(
                                                      'Bd3',
                                                      [
                                                        n(
                                                          'e6',
                                                          [],
                                                          'Your bishop is active on g6 and the structure is solid — plan ...Ngf6, ...Be7, and ...O-O.',
                                                        ),
                                                      ],
                                                      'White develops and eyes your bishop.',
                                                    ),
                                                  ],
                                                  'Develop the knight and prepare ...Ngf6.',
                                                ),
                                              ],
                                              'White develops and controls e5.',
                                            ),
                                          ],
                                          'Retreat the bishop to a safe square after White chases it.',
                                        ),
                                      ],
                                      'White attacks your bishop — retreat rather than trade.',
                                    ),
                                  ],
                                  'The key Caro-Kann move: develop this bishop before ...e6 walls it in.',
                                ),
                              ],
                              'White recaptures and centralizes the knight.',
                            ),
                          ],
                          'Trade off White\u2019s center pawn — your structure stays flawless.',
                        ),
                      ],
                      'The Classical: White defends e4 with a piece.',
                    ),
                  ],
                  'Challenge e4 immediately — your ...c6 support makes this safe.',
                ),
              ],
              'White takes the full center, which you immediately challenge.',
            ),
            // Line 2: Advance extended
            n(
              'd4',
              [
                n(
                  'd5',
                  [
                    n(
                      'e5',
                      [
                        n(
                          'Bf5',
                          [
                            n(
                              'Nf3',
                              [
                                n(
                                  'e6',
                                  [
                                    n(
                                      'Be2',
                                      [
                                        n(
                                          'Nd7',
                                          [
                                            n(
                                              'O-O',
                                              [
                                                n(
                                                  'Ne7',
                                                  [
                                                    n(
                                                      'Nfd2',
                                                      [],
                                                      'Your bishop is out and the structure is rock solid — plan ...c5 to strike at the e5 chain.',
                                                    ),
                                                  ],
                                                  'Reposition the knight toward c6 or f5.',
                                                ),
                                              ],
                                              'White castles.',
                                            ),
                                          ],
                                          'Develop the knight and prepare ...c5.',
                                        ),
                                      ],
                                      'White develops quietly.',
                                    ),
                                  ],
                                  'Solidify d5 and free the f8-bishop.',
                                ),
                              ],
                              'White develops and prepares Be2.',
                            ),
                          ],
                          'Get the bishop out before ...e6 — the whole point of the Caro-Kann.',
                        ),
                      ],
                      'The Advance: White gains space but tells you exactly where to strike with ...c5.',
                    ),
                  ],
                  'Challenge the center.',
                ),
              ],
              'White builds a pawn center.',
            ),
            // Line 3: Exchange extended
            n(
              'd4',
              [
                n(
                  'd5',
                  [
                    n(
                      'exd5',
                      [
                        n(
                          'cxd5',
                          [
                            n(
                              'Bd3',
                              [
                                n(
                                  'Nc6',
                                  [
                                    n(
                                      'c3',
                                      [
                                        n(
                                          'Nf6',
                                          [
                                            n(
                                              'Bd2',
                                              [
                                                n(
                                                  'Bf5',
                                                  [
                                                    n(
                                                      'Ne2',
                                                      [
                                                        n(
                                                          'Bg4',
                                                          [
                                                            n(
                                                              'f3',
                                                              [],
                                                              'Challenge the pin and prepare to gain space on the kingside.',
                                                            ),
                                                          ],
                                                          'Pin the knight on f3 — a standard Exchange Caro idea.',
                                                        ),
                                                      ],
                                                      'Develop the knight and support the e4 break.',
                                                    ),
                                                  ],
                                                  'Develop the bishop before White can challenge it.',
                                                ),
                                              ],
                                              'Develop the light-squared bishop and prepare ...Bf5.',
                                            ),
                                          ],
                                          'Develop the kingside knight.',
                                        ),
                                      ],
                                      'White builds a slow center.',
                                    ),
                                  ],
                                  'Develop with pressure on d4.',
                                ),
                              ],
                              'White claims the b1-h7 diagonal.',
                            ),
                          ],
                          'Recapture toward the center — healthy structure and the half-open c-file.',
                        ),
                      ],
                      'The Exchange: White releases tension early.',
                    ),
                  ],
                  'Challenge e4.',
                ),
              ],
              'White takes the center.',
            ),
            // Line 4: Panov Attack
            n(
              'd4',
              [
                n(
                  'd5',
                  [
                    n(
                      'exd5',
                      [
                        n(
                          'cxd5',
                          [
                            n(
                              'c4',
                              [
                                n(
                                  'Nf6',
                                  [
                                    n(
                                      'Nc3',
                                      [
                                        n(
                                          'e6',
                                          [
                                            n(
                                              'Nf3',
                                              [
                                                n(
                                                  'Be7',
                                                  [
                                                    n(
                                                      'Bd3',
                                                      [],
                                                      'A typical Panov IQP for White — your solid structure gives you easy equality.',
                                                    ),
                                                  ],
                                                  'Develop the bishop and prepare to castle.',
                                                ),
                                              ],
                                              'White develops.',
                                            ),
                                          ],
                                          'Solidify the center.',
                                        ),
                                      ],
                                      'Develop and support d5.',
                                    ),
                                  ],
                                  'Develop and attack the d5 pawn.',
                                ),
                              ],
                              'The Panov: White builds a big center against your isolated d-pawn.',
                            ),
                          ],
                          'Recapture toward the center.',
                        ),
                      ],
                      'Exchange on d5.',
                    ),
                  ],
                  'Challenge e4.',
                ),
              ],
              'White takes the center.',
            ),
            // Line 5: Two Knights
            n(
              'd4',
              [
                n(
                  'd5',
                  [
                    n(
                      'Nc3',
                      [
                        n(
                          'dxe4',
                          [
                            n(
                              'Nxe4',
                              [
                                n(
                                  'Nd7',
                                  [
                                    n(
                                      'Nf3',
                                      [
                                        n(
                                          'Ngf6',
                                          [
                                            n(
                                              'Bd3',
                                              [
                                                n(
                                                  'e6',
                                                  [
                                                    n(
                                                      'O-O',
                                                      [
                                                        n(
                                                          'Be7',
                                                          [],
                                                          'A solid Two Knights Caro — your pieces are well placed for ...O-O and ...O-O.',
                                                        ),
                                                      ],
                                                      'Develop the bishop and prepare to castle.',
                                                    ),
                                                  ],
                                                  'Solidify the center.',
                                                ),
                                              ],
                                              'White develops the bishop.',
                                            ),
                                          ],
                                          'Develop the kingside knight with tempo.',
                                        ),
                                      ],
                                      'White develops.',
                                    ),
                                  ],
                                  'Develop the knight and attack White\u2019s central knight.',
                                ),
                              ],
                              'White recaptures.',
                            ),
                          ],
                          'Exchange in the center.',
                        ),
                      ],
                      'Two Knights setup — develop before capturing.',
                    ),
                  ],
                  'Challenge e4.',
                ),
              ],
              'White develops the knight first.',
            ),
            // Line 6: Fantasy Variation
            n(
              'd4',
              [
                n(
                  'd5',
                  [
                    n(
                      'f3',
                      [
                        n(
                          'e6',
                          [
                            n(
                              'Nc3',
                              [
                                n(
                                  'Bb4',
                                  [
                                    n(
                                      'a3',
                                      [
                                        n(
                                          'Bxc3+',
                                          [
                                            n(
                                              'bxc3',
                                              [
                                                n(
                                                  'Nf6',
                                                  [
                                                    n(
                                                      'Bd3',
                                                      [
                                                        n(
                                                          'O-O',
                                                          [],
                                                          'White\u2019s pawn storm is slow — your solid development gives you a fine game.',
                                                        ),
                                                      ],
                                                      'Develop and prepare to castle kingside.',
                                                    ),
                                                  ],
                                                  'Develop and prepare to castle.',
                                                ),
                                              ],
                                              'Recapture toward the center — the doubled pawns are not a big deal.',
                                            ),
                                          ],
                                          'Trade the bishop for the knight and damage White\u2019s structure.',
                                        ),
                                      ],
                                      'Force a decision on the pin.',
                                    ),
                                  ],
                                  'Develop with a pin on the c3 knight.',
                                ),
                              ],
                              'White develops.',
                            ),
                          ],
                          'Solidify before White\u2019s f3-e4 push.',
                        ),
                      ],
                      'The Fantasy Variation — White prepares an aggressive e4 push.',
                    ),
                  ],
                  'Challenge e4.',
                ),
              ],
              'White builds the center.',
            ),
            // Line 7: Advance ...c5 break
            n(
              'd4',
              [
                n(
                  'd5',
                  [
                    n(
                      'e5',
                      [
                        n(
                          'Bf5',
                          [
                            n(
                              'Nf3',
                              [
                                n(
                                  'e6',
                                  [
                                    n(
                                      'Be2',
                                      [
                                        n(
                                          'c5',
                                          [
                                            n(
                                              'O-O',
                                              [
                                                n(
                                                  'Nc6',
                                                  [
                                                    n(
                                                      'c3',
                                                      [],
                                                      'You have struck at the base of the e5 chain — the position is balanced with chances for both sides.',
                                                    ),
                                                  ],
                                                  'Develop and add pressure to d4.',
                                                ),
                                              ],
                                              'White castles.',
                                            ),
                                          ],
                                          'The thematic break against the Advance Variation.',
                                        ),
                                      ],
                                      'White develops.',
                                    ),
                                  ],
                                  'Solidify before the break.',
                                ),
                              ],
                              'White develops.',
                            ),
                          ],
                          'Develop the bishop outside the pawn chain.',
                        ),
                      ],
                      'White locks the center.',
                    ),
                  ],
                  'Challenge e4.',
                ),
              ],
              'White builds the center.',
            ),
            // Line 8: Exchange ...Bg4
            n(
              'd4',
              [
                n(
                  'd5',
                  [
                    n(
                      'exd5',
                      [
                        n(
                          'cxd5',
                          [
                            n(
                              'Nc3',
                              [
                                n(
                                  'Nf6',
                                  [
                                    n(
                                      'Bg5',
                                      [
                                        n(
                                          'Bg4',
                                          [
                                            n(
                                              'Be2',
                                              [
                                                n(
                                                  'e6',
                                                  [
                                                    n(
                                                      'h3',
                                                      [
                                                        n(
                                                          'Be7',
                                                          [],
                                                          'You have active pieces and a solid structure — plan ...O-O and ...Nd7.',
                                                        ),
                                                      ],
                                                      'Ask the bishop what it is doing before castling.',
                                                    ),
                                                  ],
                                                  'Solidify the center.',
                                                ),
                                              ],
                                              'Develop and break the pin.',
                                            ),
                                          ],
                                          'Pin White\u2019s f3 knight — a standard Exchange Caro idea.',
                                        ),
                                      ],
                                      'White pins your knight.',
                                    ),
                                  ],
                                  'Develop before White plays Bd3.',
                                ),
                              ],
                              'Develop and support d5.',
                            ),
                          ],
                          'Recapture toward the center.',
                        ),
                      ],
                      'Exchange on d5.',
                    ),
                  ],
                  'Challenge e4.',
                ),
              ],
              'White takes the center.',
            ),
            // Line 9: Bb5 sideline
            n(
              'd4',
              [
                n(
                  'd5',
                  [
                    n(
                      'Nc3',
                      [
                        n(
                          'dxe4',
                          [
                            n(
                              'Nxe4',
                              [
                                n(
                                  'Bf5',
                                  [
                                    n(
                                      'Ng3',
                                      [
                                        n(
                                          'Bg6',
                                          [
                                            n(
                                              'Bb5+',
                                              [
                                                n(
                                                  'Nd7',
                                                  [
                                                    n(
                                                      'Nf3',
                                                      [
                                                        n(
                                                          'e6',
                                                          [],
                                                          'Your bishop is safe on g6 and development is on track — plan ...Ngf6 and ...Be7.',
                                                        ),
                                                      ],
                                                      'Solidify the center.',
                                                    ),
                                                  ],
                                                  'Block the check and develop.',
                                                ),
                                              ],
                                              'White checks to disrupt your development.',
                                            ),
                                          ],
                                          'Retreat the bishop to safety.',
                                        ),
                                      ],
                                      'White attacks the bishop.',
                                    ),
                                  ],
                                  'Develop before ...e6.',
                                ),
                              ],
                              'White recaptures.',
                            ),
                          ],
                          'Exchange in the center.',
                        ),
                      ],
                      'White develops with Nc3.',
                    ),
                  ],
                  'Challenge e4.',
                ),
              ],
              'White builds the center.',
            ),
            // Line 10: Gurgenidze / ...g6
            n(
              'd4',
              [
                n(
                  'd5',
                  [
                    n(
                      'Nc3',
                      [
                        n(
                          'g6',
                          [
                            n(
                              'Nf3',
                              [
                                n(
                                  'Bg7',
                                  [
                                    n(
                                      'e5',
                                      [
                                        n(
                                          'c5',
                                          [
                                            n(
                                              'Be2',
                                              [
                                                n(
                                                  'Nc6',
                                                  [
                                                    n(
                                                      'O-O',
                                                      [
                                                        n(
                                                          'Bxe5',
                                                          [
                                                            n(
                                                              'Nxe5',
                                                              [
                                                                n(
                                                                  'f6',
                                                                  [
                                                                    n(
                                                                      'Bf4',
                                                                      [],
                                                                      'A modern Caro setup: your pieces are active and the long diagonal is yours.',
                                                                    ),
                                                                  ],
                                                                  'Kick the knight and claim the e5 square.',
                                                                ),
                                                              ],
                                                              'Recapture the pawn with the knight.',
                                                            ),
                                                          ],
                                                          'Capture the advanced pawn with the bishop.',
                                                        ),
                                                      ],
                                                      'Castle into a solid structure.',
                                                    ),
                                                  ],
                                                  'Develop and attack the d4 pawn.',
                                                ),
                                              ],
                                              'Develop the bishop and prepare to castle.',
                                            ),
                                          ],
                                          'Strike at the white center — the thematic pawn break.',
                                        ),
                                      ],
                                      'Gain space in the center.',
                                    ),
                                  ],
                                  'Complete the fianchetto.',
                                ),
                              ],
                              'White develops.',
                            ),
                          ],
                          'A modern approach — fianchetto before ...dxe4.',
                        ),
                      ],
                      'Develop the knight.',
                    ),
                  ],
                  'Challenge e4.',
                ),
              ],
              'White takes the center.',
            ),
          ],
          'The Caro-Kann move: prepare a supported ...d5 while keeping the c8-bishop\u2019s diagonal open.',
        ),
      ],
      'White\u2019s most popular first move.',
    ),
  ],
}
