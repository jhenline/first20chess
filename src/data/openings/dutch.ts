import type { Opening } from '../../lib/types'
import { n } from '../build'

export const dutch: Opening = {
  id: 'dutch-leningrad',
  name: 'Dutch Defense (Leningrad)',
  eco: 'A87',
  trainAs: 'black',
  description:
    'An aggressive answer to 1.d4 for Black. Play ...f5 and fianchetto the king bishop (Leningrad setup) to fight for the e4 square and attack on the kingside.',
  tree: [
    n(
      'd4',
      [
        n(
          'f5',
          [
            // Line 1: Main Leningrad vs c4 + g3
            n(
              'c4',
              [
                n(
                  'Nf6',
                  [
                    n(
                      'g3',
                      [
                        n(
                          'g6',
                          [
                            n(
                              'Bg2',
                              [
                                n(
                                  'Bg7',
                                  [
                                    n(
                                      'Nf3',
                                      [
                                        n(
                                          'O-O',
                                          [
                                            n(
                                              'Nc3',
                                              [
                                                n(
                                                  'd6',
                                                  [
                                                    n(
                                                      'Bf4',
                                                      [
                                                        n(
                                                          'e5',
                                                          [
                                                            n(
                                                              'dxe5',
                                                              [
                                                                n(
                                                                  'Re8',
                                                                  [],
                                                                  'Your rook supports the e-pawn and the ...e5 break has opened the position — look for kingside counterplay.',
                                                                ),
                                                              ],
                                                              'Recapture on e5 and keep central tension.',
                                                            ),
                                                          ],
                                                          'The thematic Leningrad break — challenge White\u2019s center.',
                                                        ),
                                                      ],
                                                      'Develop and eye the e5 pawn you are about to strike.',
                                                    ),
                                                  ],
                                                  'Prepare the ...e5 break and support the f5 pawn.',
                                                ),
                                              ],
                                              'Develop and reinforce d4 and e5.',
                                            ),
                                          ],
                                          'Castle before the central fight — your king belongs on g8 behind the fianchetto.',
                                        ),
                                      ],
                                      'White develops and guards e5 before you break with ...e5.',
                                    ),
                                  ],
                                  'Complete the Leningrad fianchetto — this bishop supports ...e5 and shelters your king.',
                                ),
                              ],
                              'White\u2019s bishop takes the long diagonal; fight back with your own fianchetto.',
                            ),
                          ],
                          'The Leningrad move: mirror the fianchetto so your bishop fights for the center.',
                        ),
                      ],
                      'White fianchettoes — the standard anti-Dutch setup.',
                    ),
                  ],
                  'Natural development that doubles down on your control of e4.',
                ),
              ],
              'White builds a broad pawn center and takes control of d5.',
            ),
            // Line 2: Early g3 without c4
            n(
              'g3',
              [
                n(
                  'Nf6',
                  [
                    n(
                      'Bg2',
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
                                      'O-O',
                                      [
                                        n(
                                          'O-O',
                                          [
                                            n(
                                              'Nc3',
                                              [
                                                n(
                                                  'd6',
                                                  [
                                                    n(
                                                      'Bf4',
                                                      [
                                                        n(
                                                          'e5',
                                                          [
                                                            n(
                                                              'dxe5',
                                                              [
                                                                n(
                                                                  'Re8',
                                                                  [],
                                                                  'Same Leningrad structure as the main line — your ...e5 break is in and the rook eyes the half-open e-file.',
                                                                ),
                                                              ],
                                                              'Take back on e5 and keep the position dynamic.',
                                                            ),
                                                          ],
                                                          'Strike at White\u2019s center with the standard Leningrad pawn break.',
                                                        ),
                                                      ],
                                                      'Develop actively and prepare to meet ...e5.',
                                                    ),
                                                  ],
                                                  'Support ...e5 and keep the f5 chain solid.',
                                                ),
                                              ],
                                              'Develop and reinforce the center.',
                                            ),
                                          ],
                                          'White castles — mirror with ...O-O once your fianchetto is complete.',
                                        ),
                                      ],
                                      'Castle into safety behind the fianchetto.',
                                    ),
                                  ],
                                  'Fianchetto the bishop and aim at the center.',
                                ),
                              ],
                              'White develops and keeps a guard on e5.',
                            ),
                          ],
                          'Stick to the Leningrad plan regardless of White\u2019s move order.',
                        ),
                      ],
                      'White\u2019s bishop takes the long diagonal.',
                    ),
                  ],
                  'Develop and keep clamping down on e4.',
                ),
              ],
              'White heads straight for the fianchetto, delaying or skipping c4.',
            ),
            // Line 4: vs Bg5
            n(
              'c4',
              [
                n(
                  'Nf6',
                  [
                    n(
                      'Bg5',
                      [
                        n(
                          'g6',
                          [
                            n(
                              'e3',
                              [
                                n(
                                  'Bg7',
                                  [
                                    n(
                                      'Nc3',
                                      [
                                        n(
                                          'O-O',
                                          [
                                            n(
                                              'Qc2',
                                              [
                                                n(
                                                  'd6',
                                                  [
                                                    n(
                                                      'Bd3',
                                                      [
                                                        n(
                                                          'e5',
                                                          [
                                                            n(
                                                              'dxe5',
                                                              [
                                                                n(
                                                                  'Re8',
                                                                  [],
                                                                  'You have castled, played ...d6, and broken with ...e5 — a typical Leningrad fight against the Bg5 pin.',
                                                                ),
                                                              ],
                                                              'Recapture and keep central tension.',
                                                            ),
                                                          ],
                                                          'Break the pin\u2019s logic by striking at the center.',
                                                        ),
                                                      ],
                                                      'Develop the bishop and connect rooks.',
                                                    ),
                                                  ],
                                                  'Prepare ...e5 and solidify the kingside.',
                                                ),
                                              ],
                                              'White prepares kingside castling.',
                                            ),
                                          ],
                                          'Castle into the fianchetto before White\u2019s attack gains steam.',
                                        ),
                                      ],
                                      'Develop and support the center.',
                                    ),
                                  ],
                                  'Complete the fianchetto — the bishop is untouchable on g7.',
                                ),
                              ],
                              'Solidify the center and blunt the pin.',
                            ),
                          ],
                          'Fianchetto and neutralize the g5 bishop\u2019s pressure.',
                        ),
                      ],
                      'White pins your knight — the Leningrad setup is the answer.',
                    ),
                  ],
                  'Develop and fight for e4.',
                ),
              ],
              'White builds the center and pins your knight.',
            ),
            // Line 5: Anti-Leningrad with e3 + Bd3
            n(
              'c4',
              [
                n(
                  'Nf6',
                  [
                    n(
                      'e3',
                      [
                        n(
                          'g6',
                          [
                            n(
                              'Nc3',
                              [
                                n(
                                  'Bg7',
                                  [
                                    n(
                                      'Bd3',
                                      [
                                        n(
                                          'O-O',
                                          [
                                            n(
                                              'Qc2',
                                              [
                                                n(
                                                  'd6',
                                                  [
                                                    n(
                                                      'Nge2',
                                                      [
                                                        n(
                                                          'e5',
                                                          [
                                                            n(
                                                              'dxe5',
                                                              [
                                                                n(
                                                                  'Re8',
                                                                  [],
                                                                  'White tried the classical setup with Bd3, but your ...e5 break keeps the position sharp and equal.',
                                                                ),
                                                              ],
                                                              'Recapture on e5.',
                                                            ),
                                                          ],
                                                          'The thematic central break — do not let White build a bind.',
                                                        ),
                                                      ],
                                                      'Develop the knight and prepare to meet ...e5.',
                                                    ),
                                                  ],
                                                  'Prepare ...e5 and support f5.',
                                                ),
                                              ],
                                              'White connects the queen and eyes the kingside.',
                                            ),
                                          ],
                                          'Castle behind the fianchetto before White\u2019s attack arrives.',
                                        ),
                                      ],
                                      'White\u2019s classical anti-Dutch — develop and prepare to castle.',
                                    ),
                                  ],
                                  'Complete the Leningrad fianchetto.',
                                ),
                              ],
                              'Develop and keep options open.',
                            ),
                          ],
                          'Fianchetto rather than ...e6 — keep the Leningrad character.',
                        ),
                      ],
                      'White plays solidly, aiming for Bd3 and a slow buildup.',
                    ),
                  ],
                  'Develop naturally.',
                ),
              ],
              'White takes space on the queenside.',
            ),
            // Line 6: London transpose (Nc3 + Bf4)
            n(
              'Nc3',
              [
                n(
                  'Nf6',
                  [
                    n(
                      'Bf4',
                      [
                        n(
                          'g6',
                          [
                            n(
                              'e3',
                              [
                                n(
                                  'Bg7',
                                  [
                                    n(
                                      'Nf3',
                                      [
                                        n(
                                          'O-O',
                                          [
                                            n(
                                              'Be2',
                                              [
                                                n(
                                                  'd6',
                                                  [
                                                    n(
                                                      'Qd2',
                                                      [
                                                        n(
                                                          'e5',
                                                          [
                                                            n(
                                                              'dxe5',
                                                              [
                                                                n(
                                                                  'Re8',
                                                                  [],
                                                                  'White\u2019s London setup transposes, but your ...e5 break still gives you a playable Leningrad middlegame.',
                                                                ),
                                                              ],
                                                              'Recapture and keep the pawn tension.',
                                                            ),
                                                          ],
                                                          'Break in the center — the Leningrad plan works against the London too.',
                                                        ),
                                                      ],
                                                      'Connect rooks and prepare for ...e5.',
                                                    ),
                                                  ],
                                                  'Support ...e5 and keep f5 defended.',
                                                ),
                                              ],
                                              'Develop the bishop and prepare to castle.',
                                            ),
                                          ],
                                          'Castle into safety behind the fianchetto.',
                                        ),
                                      ],
                                      'White develops and guards e5.',
                                    ),
                                  ],
                                  'Complete the fianchetto on the long diagonal.',
                                ),
                              ],
                              'Build a solid pawn triangle.',
                            ),
                          ],
                          'Fianchetto — the Leningrad setup handles the London well.',
                        ),
                      ],
                      'White develops the bishop outside the pawn chain.',
                    ),
                  ],
                  'Develop and control e4.',
                ),
              ],
              'White develops the knight first — often transposes to a London.',
            ),
            // Line 7: vs h3 + g4
            n(
              'c4',
              [
                n(
                  'Nf6',
                  [
                    n(
                      'h3',
                      [
                        n(
                          'g6',
                          [
                            n(
                              'g4',
                              [
                                n(
                                  'Bg7',
                                  [
                                    n(
                                      'Nc3',
                                      [
                                        n(
                                          'O-O',
                                          [
                                            n(
                                              'Bg2',
                                              [
                                                n(
                                                  'd6',
                                                  [
                                                    n(
                                                      'Bf4',
                                                      [
                                                        n(
                                                          'e5',
                                                          [
                                                            n(
                                                              'dxe5',
                                                              [
                                                                n(
                                                                  'Re8',
                                                                  [],
                                                                  'White grabbed kingside space with g4, but your ...e5 break opens the center and activates the g7 bishop.',
                                                                ),
                                                              ],
                                                              'Recapture and keep the position dynamic.',
                                                            ),
                                                          ],
                                                          'Strike back in the center — do not let White\u2019s pawn storm run unchecked.',
                                                        ),
                                                      ],
                                                      'Develop and prepare to meet your ...e5 break.',
                                                    ),
                                                  ],
                                                  'Prepare the thematic ...e5 pawn break.',
                                                ),
                                              ],
                                              'Fianchetto the bishop and connect rooks.',
                                            ),
                                          ],
                                          'Castle before White\u2019s kingside expansion becomes dangerous.',
                                        ),
                                      ],
                                      'Develop and support the center.',
                                    ),
                                  ],
                                  'Complete the fianchetto — your best piece in the Leningrad.',
                                ),
                              ],
                              'White grabs aggressive kingside space.',
                            ),
                          ],
                          'Fianchetto and prepare to meet White\u2019s pawn storm.',
                        ),
                      ],
                      'White prepares an early g4 push.',
                    ),
                  ],
                  'Develop and fight for e4.',
                ),
              ],
              'White takes queenside space and prepares a kingside pawn storm.',
            ),
            // Line 8: Early ...g6 vs c4
            n(
              'c4',
              [
                n(
                  'g6',
                  [
                    n(
                      'Nc3',
                      [
                        n(
                          'Bg7',
                          [
                            n(
                              'Nf3',
                              [
                                n(
                                  'Nf6',
                                  [
                                    n(
                                      'g3',
                                      [
                                        n(
                                          'O-O',
                                          [
                                            n(
                                              'Bg2',
                                              [
                                                n(
                                                  'd6',
                                                  [
                                                    n(
                                                      'Bf4',
                                                      [
                                                        n(
                                                          'e5',
                                                          [
                                                            n(
                                                              'dxe5',
                                                              [
                                                                n(
                                                                  'Re8',
                                                                  [],
                                                                  'You fianchettoed before ...Nf6 and still reached the classic ...d6 and ...e5 plan — a flexible Leningrad order.',
                                                                ),
                                                              ],
                                                              'Recapture on e5.',
                                                            ),
                                                          ],
                                                          'The central break — your main strategic goal in the Leningrad.',
                                                        ),
                                                      ],
                                                      'Develop and eye the e5 pawn.',
                                                    ),
                                                  ],
                                                  'Prepare ...e5 and support f5.',
                                                ),
                                              ],
                                              'White fianchettoes and prepares to castle.',
                                            ),
                                          ],
                                          'Castle into the fianchetto shelter.',
                                        ),
                                      ],
                                      'White heads for a kingside fianchetto.',
                                    ),
                                  ],
                                  'Develop the knight and control e4.',
                                ),
                              ],
                              'White develops the kingside knight.',
                            ),
                          ],
                          'Complete the fianchetto before White finishes development.',
                        ),
                      ],
                      'Develop and reinforce d4.',
                    ),
                  ],
                  'Fianchetto first — a flexible Leningrad move order.',
                ),
              ],
              'White builds the queenside pawn center.',
            ),
            // Line 9: Stonewall-style ...e6
            n(
              'c4',
              [
                n(
                  'e6',
                  [
                    n(
                      'Nf3',
                      [
                        n(
                          'Nf6',
                          [
                            n(
                              'g3',
                              [
                                n(
                                  'Be7',
                                  [
                                    n(
                                      'Bg2',
                                      [
                                        n(
                                          'O-O',
                                          [
                                            n(
                                              'O-O',
                                              [
                                                n(
                                                  'd6',
                                                  [
                                                    n(
                                                      'Nc3',
                                                      [
                                                        n(
                                                          'e5',
                                                          [
                                                            n(
                                                              'dxe5',
                                                              [
                                                                n(
                                                                  'Re8',
                                                                  [],
                                                                  'A solid hybrid: ...e6 and ...Be7 keep flexibility, then ...e5 still breaks open the center Leningrad-style.',
                                                                ),
                                                              ],
                                                              'Recapture and keep central tension.',
                                                            ),
                                                          ],
                                                          'Break in the center even from a slightly stonewall-style setup.',
                                                        ),
                                                      ],
                                                      'Develop and prepare to meet ...e5.',
                                                    ),
                                                  ],
                                                  'Support ...e5 and keep the f5 chain solid.',
                                                ),
                                              ],
                                              'White castles — match with ...O-O when ready.',
                                            ),
                                          ],
                                          'Castle before the central struggle heats up.',
                                        ),
                                      ],
                                      'Develop the bishop and connect rooks.',
                                    ),
                                  ],
                                  'Develop classically before committing to ...g6.',
                                ),
                              ],
                              'White fianchettoes on the kingside.',
                            ),
                          ],
                          'Develop the knight and fight for e4.',
                        ),
                      ],
                      'White develops and keeps the option of e4.',
                    ),
                  ],
                  'A flexible Dutch move — solidify before fianchettoing.',
                ),
              ],
              'White takes queenside space.',
            ),
            // Line 10: ...d6 Stonewall order
            n(
              'c4',
              [
                n(
                  'd6',
                  [
                    n(
                      'Nf3',
                      [
                        n(
                          'Nf6',
                          [
                            n(
                              'g3',
                              [
                                n(
                                  'g6',
                                  [
                                    n(
                                      'Bg2',
                                      [
                                        n(
                                          'Bg7',
                                          [
                                            n(
                                              'O-O',
                                              [
                                                n(
                                                  'O-O',
                                                  [
                                                    n(
                                                      'Nc3',
                                                      [
                                                        n(
                                                          'e5',
                                                          [
                                                            n(
                                                              'dxe5',
                                                              [
                                                                n(
                                                                  'Re8',
                                                                  [],
                                                                  'The ...d6 and ...e5 plan from a stonewall move order still leads to a fighting Leningrad middlegame.',
                                                                ),
                                                              ],
                                                              'Recapture on e5.',
                                                            ),
                                                          ],
                                                          'Break open the center — the thematic Dutch pawn break.',
                                                        ),
                                                      ],
                                                      'Develop and reinforce the center.',
                                                    ),
                                                  ],
                                                  'White castles — your turn to complete kingside development.',
                                                ),
                                              ],
                                              'Castle behind the fianchetto.',
                                            ),
                                          ],
                                          'Complete the Leningrad fianchetto.',
                                        ),
                                      ],
                                      'White\u2019s bishop takes the long diagonal.',
                                    ),
                                  ],
                                  'Fianchetto and prepare ...Bg7.',
                                ),
                              ],
                              'White heads for a kingside fianchetto.',
                            ),
                          ],
                          'Develop and keep pressure on e4.',
                        ),
                      ],
                      'White develops the kingside knight.',
                    ),
                  ],
                  'Support f5 and keep options flexible before fianchettoing.',
                ),
              ],
              'White builds the queenside center.',
            ),
          ],
          'The Dutch: grab a firm hold on the e4 square and signal kingside ambitions.',
        ),
      ],
      'White grabs central space — the Dutch is an ambitious reply that immediately fights for e4.',
    ),
    // Line 3: vs 1.Nf3
    n(
      'Nf3',
      [
        n(
          'f5',
          [
            n(
              'g3',
              [
                n(
                  'Nf6',
                  [
                    n(
                      'Bg2',
                      [
                        n(
                          'g6',
                          [
                            n(
                              'Nc3',
                              [
                                n(
                                  'Bg7',
                                  [
                                    n(
                                      'O-O',
                                      [
                                        n(
                                          'O-O',
                                          [
                                            n(
                                              'd4',
                                              [
                                                n(
                                                  'd6',
                                                  [
                                                    n(
                                                      'Bf4',
                                                      [
                                                        n(
                                                          'e5',
                                                          [
                                                            n(
                                                              'dxe5',
                                                              [
                                                                n(
                                                                  'Re8',
                                                                  [],
                                                                  'After 1.Nf3 you still reach the Leningrad: ...g6, ...Bg7, ...O-O, then ...d6 and the ...e5 break.',
                                                                ),
                                                              ],
                                                              'Recapture on e5.',
                                                            ),
                                                          ],
                                                          'Strike at the center — the Leningrad plan works from any move order.',
                                                        ),
                                                      ],
                                                      'Develop actively and prepare to meet ...e5.',
                                                    ),
                                                  ],
                                                  'Prepare the thematic ...e5 break.',
                                                ),
                                              ],
                                              'Claim the center now that development is underway.',
                                            ),
                                          ],
                                          'White castles — mirror with ...O-O.',
                                        ),
                                      ],
                                      'Castle into safety behind the fianchetto.',
                                    ),
                                  ],
                                  'Complete the Leningrad fianchetto.',
                                ),
                              ],
                              'Develop and support d4.',
                            ),
                          ],
                          'The Leningrad fianchetto — your setup does not depend on White\u2019s first move.',
                        ),
                      ],
                      'White\u2019s bishop takes the long diagonal.',
                    ),
                  ],
                  'Develop and clamp down on e4.',
                ),
              ],
              'White fianchettoes, steering toward main-line Leningrad positions.',
            ),
          ],
          'Stake your claim to e4 — play almost always transposes to the Leningrad Dutch.',
        ),
      ],
      'A flexible first move — you can still steer the game into Dutch waters immediately.',
    ),
  ],
}
