import type { Opening } from '../../lib/types'
import { n } from '../build'

export const london: Opening = {
  id: 'london',
  name: 'London System',
  eco: 'D02',
  trainAs: 'white',
  description:
    'A solid, easy-to-learn system for White: build the pawn triangle (d4, e3, c3) and develop the dark-squared bishop to f4 before it gets blocked in.',
  tree: [
    n(
      'd4',
      [
        n(
          'd5',
          [
            n(
              'Bf4',
              [
                // Line 1: Classical ...Nf6 ...e6 ...Bd6
                n(
                  'Nf6',
                  [
                    n(
                      'e3',
                      [
                        n(
                          'e6',
                          [
                            n(
                              'Nf3',
                              [
                                n(
                                  'Bd6',
                                  [
                                    n(
                                      'Bg3',
                                      [
                                        n(
                                          'h5',
                                          [
                                            n(
                                              'h3',
                                              [
                                                n(
                                                  'Nbd7',
                                                  [
                                                    n(
                                                      'Bd3',
                                                      [
                                                        n(
                                                          'O-O',
                                                          [],
                                                          'Both sides castled: your triangle is set — plan Nbd2, Qe2, and a slow kingside or central expansion.',
                                                        ),
                                                      ],
                                                      'Develop the light-squared bishop toward the kingside and connect your rooks.',
                                                    ),
                                                  ],
                                                  'Black finishes development on the queenside.',
                                                ),
                                              ],
                                              'Give your f4-bishop a safe retreat square on g2 if Black ever plays ...Ne4.',
                                            ),
                                          ],
                                          'A typical London idea: gain space on the kingside and threaten ...h4.',
                                        ),
                                      ],
                                      'Keep the bishop on the long diagonal rather than trading your best London piece.',
                                    ),
                                  ],
                                  'Black challenges your f4-bishop — the standard anti-London idea.',
                                ),
                              ],
                              'Develop and prepare to castle while reinforcing e5.',
                            ),
                          ],
                          'Black solidifies the center and frees the f8-bishop for ...Bd6.',
                        ),
                        // Line 2: ...c5 counterstrike
                        n(
                          'c5',
                          [
                            n(
                              'Nf3',
                              [
                                n(
                                  'Nc6',
                                  [
                                    n(
                                      'c3',
                                      [
                                        n(
                                          'Qb6',
                                          [
                                            n(
                                              'Qc2',
                                              [
                                                n(
                                                  'e6',
                                                  [
                                                    n(
                                                      'Bd3',
                                                      [
                                                        n(
                                                          'Bd6',
                                                          [],
                                                          'The position is balanced: your pawn triangle holds and Black\u2019s queen is no longer attacking b2.',
                                                        ),
                                                      ],
                                                      'Complete development and eye the kingside — the natural London follow-up.',
                                                    ),
                                                  ],
                                                  'Black solidifies before challenging your bishop.',
                                                ),
                                              ],
                                              'Defend b2 and keep the queen centralized for a future e4 break.',
                                            ),
                                          ],
                                          'Black targets your b2 pawn — the most common tactical try against the c3 setup.',
                                        ),
                                      ],
                                      'Lock in the London triangle: d4 is defended twice and c5 is under control.',
                                    ),
                                  ],
                                  'Black adds another attacker to the d4 pawn.',
                                ),
                              ],
                              'Develop without rushing to resolve the center tension — your structure is sound.',
                            ),
                          ],
                          'The standard counterstrike against the London center.',
                        ),
                        // Line 8: ...Ne4 early challenge
                        n(
                          'Ne4',
                          [
                            n(
                              'Nbd2',
                              [
                                n(
                                  'e6',
                                  [
                                    n(
                                      'Nxe4',
                                      [
                                        n(
                                          'dxe4',
                                          [
                                            n(
                                              'Nf3',
                                              [
                                                n(
                                                  'Bd6',
                                                  [
                                                    n(
                                                      'Bg3',
                                                      [],
                                                      'You have traded knights but kept a strong center — castle and enjoy a slight space edge.',
                                                    ),
                                                  ],
                                                  'Black challenges your remaining bishop.',
                                                ),
                                              ],
                                              'Develop and prepare to castle.',
                                            ),
                                          ],
                                          'Black recaptures, opening the position.',
                                        ),
                                      ],
                                      'Take the knight and open the position — your bishop remains strong.',
                                    ),
                                  ],
                                  'Black supports the knight and prepares ...Bd6.',
                                ),
                              ],
                              'The standard response: attack the knight while developing.',
                            ),
                          ],
                          'Black jumps the knight to e4, trying to disrupt your setup before you castle.',
                        ),
                        // Line 10: ...Nbd7 before ...e6
                        n(
                          'Nbd7',
                          [
                            n(
                              'Nf3',
                              [
                                n(
                                  'e6',
                                  [
                                    n(
                                      'Bd3',
                                      [
                                        n(
                                          'c5',
                                          [
                                            n(
                                              'c3',
                                              [
                                                n(
                                                  'Bd6',
                                                  [
                                                    n(
                                                      'Bg3',
                                                      [
                                                        n(
                                                          'O-O',
                                                          [],
                                                          'Both sides castled in a typical slow London — your structure is slightly more harmonious.',
                                                        ),
                                                      ],
                                                      'Keep the bishop active rather than allowing a trade on f4.',
                                                    ),
                                                  ],
                                                  'Black finally challenges your strong bishop.',
                                                ),
                                              ],
                                              'Support d4 before Black can exploit the tension with ...cxd4.',
                                            ),
                                          ],
                                          'Black strikes at the center now that development is underway.',
                                        ),
                                      ],
                                      'Develop the c1-bishop and prepare to castle kingside.',
                                    ),
                                  ],
                                  'Black prepares ...c5 and ...Bd6 in standard fashion.',
                                ),
                              ],
                              'Develop and control e5 before Black plays ...c5.',
                            ),
                          ],
                          'A flexible developing move — Black avoids immediate ...e6 and prepares ...c5.',
                        ),
                      ],
                      'Support d4 and open lines for your remaining pieces.',
                    ),
                  ],
                  'Natural development, contesting e4.',
                ),
                // Line 4: Early ...c5 (before ...Nf6)
                n(
                  'c5',
                  [
                    n(
                      'e3',
                      [
                        n(
                          'Nc6',
                          [
                            n(
                              'Nf3',
                              [
                                n(
                                  'cxd4',
                                  [
                                    n(
                                      'exd4',
                                      [
                                        n(
                                          'Qb6',
                                          [
                                            n(
                                              'c3',
                                              [
                                                n(
                                                  'e6',
                                                  [
                                                    n(
                                                      'Bd3',
                                                      [
                                                        n(
                                                          'Be7',
                                                          [],
                                                          'A typical IQP structure: your d4 pawn is isolated but well supported — aim for O-O and piece activity.',
                                                        ),
                                                      ],
                                                      'Develop and prepare to castle — the isolated d-pawn is not a weakness yet.',
                                                    ),
                                                  ],
                                                  'Black solidifies before finishing development.',
                                                ),
                                              ],
                                              'Defend b2 and keep the center fixed.',
                                            ),
                                          ],
                                          'Black targets b2 after the pawn exchange.',
                                        ),
                                      ],
                                      'Recapture toward the center — you keep a space edge and open the e-file.',
                                    ),
                                  ],
                                  'Black exchanges in the center to open lines.',
                                ),
                              ],
                              'Develop without blocking the c1-bishop.',
                            ),
                          ],
                          'Black develops and adds pressure to d4.',
                        ),
                      ],
                      'Support d4 and prepare to recapture if Black exchanges on d4.',
                    ),
                  ],
                  'An immediate strike at your center before finishing development.',
                ),
                // Line 5: ...Nc6
                n(
                  'Nc6',
                  [
                    n(
                      'e3',
                      [
                        n(
                          'Nf6',
                          [
                            n(
                              'Nf3',
                              [
                                n(
                                  'e6',
                                  [
                                    n(
                                      'Bd3',
                                      [
                                        n(
                                          'Bd6',
                                          [
                                            n(
                                              'Bg3',
                                              [
                                                n(
                                                  'O-O',
                                                  [],
                                                  'Standard London development: both sides castled with your bishop pair and solid center intact.',
                                                ),
                                              ],
                                              'Avoid trading your best piece — keep pressure on the long diagonal.',
                                            ),
                                          ],
                                          'Black challenges your f4-bishop.',
                                        ),
                                      ],
                                      'Develop the light-squared bishop and connect rooks after castling.',
                                    ),
                                  ],
                                  'Black solidifies the center.',
                                ),
                              ],
                              'Develop and prepare O-O.',
                            ),
                          ],
                          'Black develops the kingside knight.',
                        ),
                      ],
                      'Build the pawn chain before Black plays ...e6 and ...Bd6.',
                    ),
                  ],
                  'Black develops the queenside knight first — a solid but slightly passive setup.',
                ),
                // Line 6: ...Bf5 Hippo
                n(
                  'Bf5',
                  [
                    n(
                      'e3',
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
                                      'Bd3',
                                      [
                                        n(
                                          'Bxd3',
                                          [
                                            n(
                                              'Qxd3',
                                              [
                                                n(
                                                  'Nbd7',
                                                  [
                                                    n(
                                                      'O-O',
                                                      [],
                                                      'You have traded bishops but kept a solid center — develop Nbd2 and look for c4 to gain space.',
                                                    ),
                                                  ],
                                                  'Black completes development.',
                                                ),
                                              ],
                                              'Recapture with the queen, keeping central control and an eye on the kingside.',
                                            ),
                                          ],
                                          'Black offers to simplify by trading bishops.',
                                        ),
                                      ],
                                      'Challenge Black\u2019s active bishop and prepare to castle.',
                                    ),
                                  ],
                                  'Natural development.',
                                ),
                              ],
                              'Develop and control e5.',
                            ),
                          ],
                          'Black supports the center and prepares to develop.',
                        ),
                      ],
                      'Build the pawn triangle while Black\u2019s bishop is already active on f5.',
                    ),
                  ],
                  'The Hippo setup: Black develops the bishop outside the pawn chain early.',
                ),
                // Line 7: ...e6 before ...Nf6
                n(
                  'e6',
                  [
                    n(
                      'e3',
                      [
                        n(
                          'Nf6',
                          [
                            n(
                              'Nf3',
                              [
                                n(
                                  'c5',
                                  [
                                    n(
                                      'c3',
                                      [
                                        n(
                                          'Nc6',
                                          [
                                            n(
                                              'Bd3',
                                              [
                                                n(
                                                  'Be7',
                                                  [
                                                    n(
                                                      'O-O',
                                                      [],
                                                      'A quiet, equal position with your London structure fully in place — plan Nbd2 and a slow buildup.',
                                                    ),
                                                  ],
                                                  'Black develops the bishop to a safe square.',
                                                ),
                                              ],
                                              'Develop and prepare to castle.',
                                            ),
                                          ],
                                          'Black adds pressure to d4.',
                                        ),
                                      ],
                                      'Support d4 and complete the London triangle.',
                                    ),
                                  ],
                                  'Black strikes at the center.',
                                ),
                              ],
                              'Develop naturally.',
                            ),
                          ],
                          'Black develops and prepares ...c5.',
                        ),
                      ],
                      'Build the pawn chain — Black has committed to ...e6 before developing the f8-bishop.',
                    ),
                  ],
                  'A solid but slightly passive response — Black locks in the structure early.',
                ),
                // Line 9: ...c6 Slav-style
                n(
                  'c6',
                  [
                    n(
                      'e3',
                      [
                        n(
                          'Qa5',
                          [
                            n(
                              'Nc3',
                              [
                                n(
                                  'Nf6',
                                  [
                                    n(
                                      'Nf3',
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
                                                      'O-O',
                                                      [],
                                                      'Both sides developed: your e2-bishop is ready to challenge Black\u2019s g4-bishop after you castle.',
                                                    ),
                                                  ],
                                                  'Black solidifies the center.',
                                                ),
                                              ],
                                              'Develop the bishop and prepare to castle — a natural response to ...Bg4.',
                                            ),
                                          ],
                                          'Black pins your knight, trying to disrupt your development.',
                                        ),
                                      ],
                                      'Develop and prepare to meet ...Bg4 with Be2.',
                                    ),
                                  ],
                                  'Black develops the kingside.',
                                ),
                              ],
                              'Develop with tempo — the knight attacks the queen on a5.',
                            ),
                          ],
                          'Black targets your b2 pawn from a5 in a Slav-style structure.',
                        ),
                      ],
                      'Build the pawn chain against Black\u2019s solid ...c6 setup.',
                    ),
                  ],
                  'A Slav-like structure — Black supports d5 without blocking the c8-bishop.',
                ),
              ],
              'The defining London move: develop the dark-squared bishop outside the d4-e3 pawn chain before e3 would lock it in.',
            ),
          ],
          'Black stakes an equal claim in the center.',
        ),
        // Line 3: ...Nf6 King's Indian setup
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
                                              'O-O',
                                              [
                                                n(
                                                  'c5',
                                                  [
                                                    n(
                                                      'h3',
                                                      [
                                                        n(
                                                          'Nc6',
                                                          [],
                                                          'A typical KID-vs-London battle: your solid structure meets Black\u2019s ...c5 break — plan Nbd2 and a central response.',
                                                        ),
                                                      ],
                                                      'Prevent ...Ng4 ideas and give your bishop a retreat square.',
                                                    ),
                                                  ],
                                                  'Black strikes at the center with the thematic pawn break.',
                                                ),
                                              ],
                                              'Castle and connect your rooks.',
                                            ),
                                          ],
                                          'Black supports ...c5 and prepares ...Nbd7.',
                                        ),
                                      ],
                                      'Develop the bishop and prepare to castle.',
                                    ),
                                  ],
                                  'Black castles and prepares ...d6 and ...c5.',
                                ),
                              ],
                              'Develop and control e5.',
                            ),
                          ],
                          'The fianchettoed bishop eyes your center from afar.',
                        ),
                      ],
                      'Same London recipe: e3 supports d4 with the bishop already outside the chain.',
                    ),
                  ],
                  'Black fianchettoes, heading for a King\u2019s Indian structure.',
                ),
              ],
              'The London works against nearly everything — bishop out before locking the chain.',
            ),
          ],
          'A flexible developing move — Black may transpose into a King\u2019s Indian setup.',
        ),
      ],
      'Stake a claim in the center — the first move of the London against almost any reply.',
    ),
  ],
}
