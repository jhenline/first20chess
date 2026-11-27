import type { Opening } from '../../lib/types'
import { n } from '../build'

export const queensGambit: Opening = {
  id: 'queens-gambit',
  name: "Queen's Gambit",
  eco: 'D06',
  trainAs: 'white',
  description:
    "Offer the c4 pawn to pressure Black's center. A principled, classical way to fight for the d5 square and an advantage in space.",
  tree: [
    n(
      'd4',
      [
        n(
          'd5',
          [
            n(
              'c4',
              [
                // Line 1: QGD extended
                n(
                  'e6',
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
                                  'Be7',
                                  [
                                    n(
                                      'e3',
                                      [
                                        n(
                                          'O-O',
                                          [
                                            n(
                                              'Nf3',
                                              [
                                                n(
                                                  'Nbd7',
                                                  [
                                                    n(
                                                      'Bd3',
                                                      [
                                                        n(
                                                          'c5',
                                                          [],
                                                          'A classic QGD tabiya: O-O next, Rc1, and a small but lasting space advantage.',
                                                        ),
                                                      ],
                                                      'Develop the bishop and prepare to castle.',
                                                    ),
                                                  ],
                                                  'Black completes development.',
                                                ),
                                              ],
                                              'Develop and prepare to castle.',
                                            ),
                                          ],
                                          'Black castles.',
                                        ),
                                      ],
                                      'Build the pawn chain and support d4.',
                                    ),
                                  ],
                                  'Black breaks the pin and prepares to castle.',
                                ),
                              ],
                              'Pin the knight defending d5 — indirect central pressure.',
                            ),
                          ],
                          'Black develops and adds a defender to d5.',
                        ),
                      ],
                      'Develop with a third attacker on d5.',
                    ),
                  ],
                  'The Declined: Black keeps the d5 strong point.',
                ),
                // Line 2: QGA extended
                n(
                  'dxc4',
                  [
                    n(
                      'Nf3',
                      [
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
                                      'Bxc4',
                                      [
                                        n(
                                          'c5',
                                          [
                                            n(
                                              'O-O',
                                              [
                                                n(
                                                  'a6',
                                                  [
                                                    n(
                                                      'Re1',
                                                      [],
                                                      'You have reclaimed the pawn with a strong center — plan dxc5 and piece activity on the c-file.',
                                                    ),
                                                  ],
                                                  'Black prevents Nb5.',
                                                ),
                                              ],
                                              'Castle and connect rooks.',
                                            ),
                                          ],
                                          'Black strikes at your center.',
                                        ),
                                      ],
                                      'Recapture the pawn with the bishop — your lead in development is the compensation.',
                                    ),
                                  ],
                                  'Black solidifies before further development.',
                                ),
                              ],
                              'Open the f1-bishop\u2019s diagonal to reclaim c4.',
                            ),
                          ],
                          'Black develops before deciding how to fight for the center.',
                        ),
                      ],
                      'Develop first — stop Black\u2019s ...e5 break and prepare e3.',
                    ),
                  ],
                  'The Accepted: Black grabs the pawn but surrenders the center.',
                ),
                // Line 3: Slav extended
                n(
                  'c6',
                  [
                    n(
                      'Nf3',
                      [
                        n(
                          'Nf6',
                          [
                            n(
                              'Nc3',
                              [
                                n(
                                  'dxc4',
                                  [
                                    n(
                                      'a4',
                                      [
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
                                                      'Bxc4',
                                                      [],
                                                      'You have regained the pawn with a slight space edge — O-O and Rc1 follow.',
                                                    ),
                                                  ],
                                                  'Black solidifies the center.',
                                                ),
                                              ],
                                              'Prepare to recapture on c4 with the bishop.',
                                            ),
                                          ],
                                          'Black develops the bishop before you recapture.',
                                        ),
                                      ],
                                      'Prevent ...b5 and prepare to regain the c4 pawn.',
                                    ),
                                  ],
                                  'Black takes the pawn, planning ...b5 to keep it.',
                                ),
                              ],
                              'Add pressure on d5 and prepare e4.',
                            ),
                          ],
                          'Black develops and holds the center.',
                        ),
                      ],
                      'Simple development — keep the central tension.',
                    ),
                  ],
                  'The Slav: Black supports d5 without blocking the c8-bishop.',
                ),
                // Line 4: QGD ...Nbd7
                n(
                  'e6',
                  [
                    n(
                      'Nc3',
                      [
                        n(
                          'Nbd7',
                          [
                            n(
                              'Nf3',
                              [
                                n(
                                  'Bd6',
                                  [
                                    n(
                                      'e3',
                                      [
                                        n(
                                          'Qe7',
                                          [
                                            n(
                                              'b3',
                                              [
                                                n(
                                                  'h6',
                                                  [
                                                    n(
                                                      'Bb2',
                                                      [
                                                        n(
                                                          'c5',
                                                          [
                                                            n(
                                                              'Rc1',
                                                              [],
                                                              'Your fianchettoed bishop is strong on the long diagonal — a typical Orthodox QGD setup.',
                                                            ),
                                                          ],
                                                          'Black strikes at the center.',
                                                        ),
                                                      ],
                                                      'Develop the bishop on the long diagonal.',
                                                    ),
                                                  ],
                                                  'Black prevents any Bg5 ideas before finishing development.',
                                                ),
                                              ],
                                              'Prepare to fianchetto — the natural way to develop the c1-bishop.',
                                            ),
                                          ],
                                          'Black connects the queen and king.',
                                        ),
                                      ],
                                      'Build the pawn chain.',
                                    ),
                                  ],
                                  'Black develops the bishop actively.',
                                ),
                              ],
                              'Develop and control e5.',
                            ),
                          ],
                          'A solid developing move — Black avoids the Bg5 pin.',
                        ),
                      ],
                      'Develop and attack d5.',
                    ),
                  ],
                  'The Orthodox QGD — Black develops the knight before ...Nf6.',
                ),
                // Line 5: QGD ...h6 Anti-Bg5
                n(
                  'e6',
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
                                  'h6',
                                  [
                                    n(
                                      'Bxf6',
                                      [
                                        n(
                                          'Qxf6',
                                          [
                                            n(
                                              'e3',
                                              [
                                                n(
                                                  'Bd6',
                                                  [
                                                    n(
                                                      'Nf3',
                                                      [
                                                        n(
                                                          'O-O',
                                                          [],
                                                          'You have doubled Black\u2019s pawns but kept a solid center — O-O and Bd3 next.',
                                                        ),
                                                      ],
                                                      'Develop and prepare to castle.',
                                                    ),
                                                  ],
                                                  'Black develops the bishop to an active square.',
                                                ),
                                              ],
                                              'Build the pawn chain.',
                                            ),
                                          ],
                                          'Black recaptures with the queen, keeping the bishop pair.',
                                        ),
                                      ],
                                      'Exchange bishops — Black\u2019s pawn structure is slightly weakened.',
                                    ),
                                  ],
                                  'Black asks what your bishop on g5 is doing.',
                                ),
                              ],
                              'Pin the knight on f6.',
                            ),
                          ],
                          'Black develops.',
                        ),
                      ],
                      'Develop and pressure d5.',
                    ),
                  ],
                  'Black prevents the Bg5 pin with an early ...h6.',
                ),
                // Line 6: QGA ...a6
                n(
                  'dxc4',
                  [
                    n(
                      'Nf3',
                      [
                        n(
                          'a6',
                          [
                            n(
                              'e3',
                              [
                                n(
                                  'b5',
                                  [
                                    n(
                                      'a4',
                                      [
                                        n(
                                          'Bb7',
                                          [
                                            n(
                                              'Bxc4',
                                              [
                                                n(
                                                  'Nf6',
                                                  [
                                                    n(
                                                      'O-O',
                                                      [],
                                                      'You have regained the pawn with active pieces — Re1 and d5 ideas follow.',
                                                    ),
                                                  ],
                                                  'Black develops.',
                                                ),
                                              ],
                                              'Recapture with the bishop on the open diagonal.',
                                            ),
                                          ],
                                          'Black fianchettoes the bishop to protect the b5 pawn.',
                                        ),
                                      ],
                                      'Undermine the b5 pawn chain.',
                                    ),
                                  ],
                                  'Black tries to hold the extra pawn with ...b5.',
                                ),
                              ],
                              'Prepare Bxc4 and support the center.',
                            ),
                          ],
                          'Black prevents Nb5 and prepares ...b5 to keep the pawn.',
                        ),
                      ],
                      'Develop and prepare e3.',
                    ),
                  ],
                  'The QGA with ...a6 — Black tries to hang onto the c4 pawn.',
                ),
                // Line 7: Slav ...Bf5
                n(
                  'c6',
                  [
                    n(
                      'Nf3',
                      [
                        n(
                          'Bf5',
                          [
                            n(
                              'Nc3',
                              [
                                n(
                                  'e6',
                                  [
                                    n(
                                      'Nh4',
                                      [
                                        n(
                                          'Bg6',
                                          [
                                            n(
                                              'Nxg6',
                                              [
                                                n(
                                                  'hxg6',
                                                  [
                                                    n(
                                                      'e4',
                                                      [],
                                                      'You have traded bishops and opened the center — a clear space advantage.',
                                                    ),
                                                  ],
                                                  'Black recaptures, opening the h-file.',
                                                ),
                                              ],
                                              'Exchange bishops and damage Black\u2019s pawn structure.',
                                            ),
                                          ],
                                          'Black retreats the bishop to a safe square.',
                                        ),
                                      ],
                                      'Chase the bishop and gain a tempo.',
                                    ),
                                  ],
                                  'Black solidifies d5.',
                                ),
                              ],
                              'Develop and prepare e4.',
                            ),
                          ],
                          'Black develops the bishop outside the pawn chain.',
                        ),
                      ],
                      'Develop naturally.',
                    ),
                  ],
                  'The Slav with an early ...Bf5 — active bishop development.',
                ),
                // Line 8: Slav Exchange
                n(
                  'c6',
                  [
                    n(
                      'Nf3',
                      [
                        n(
                          'Nf6',
                          [
                            n(
                              'cxd5',
                              [
                                n(
                                  'cxd5',
                                  [
                                    n(
                                      'Nc3',
                                      [
                                        n(
                                          'e6',
                                          [
                                            n(
                                              'Bg5',
                                              [
                                                n(
                                                  'Be7',
                                                  [
                                                    n(
                                                      'e3',
                                                      [
                                                        n(
                                                          'O-O',
                                                          [],
                                                          'A symmetrical structure but you have the bishop pair and more space — O-O and Bd3 next.',
                                                        ),
                                                      ],
                                                      'Black castles.',
                                                    ),
                                                  ],
                                                  'Black breaks the pin.',
                                                ),
                                              ],
                                              'Pin the f6 knight.',
                                            ),
                                          ],
                                          'Black solidifies.',
                                        ),
                                      ],
                                      'Develop and control the center.',
                                    ),
                                  ],
                                  'Recapture toward the center — open c-file for your rooks.',
                                ),
                              ],
                              'Release the tension with an equal pawn exchange.',
                            ),
                          ],
                          'Black develops.',
                        ),
                      ],
                      'Develop and keep options open.',
                    ),
                  ],
                  'The Slav Exchange — simplified but still playable for White.',
                ),
                // Line 9: Albin ...e5 with ...Nc6 recovery
                n(
                  'e5',
                  [
                    n(
                      'dxe5',
                      [
                        n(
                          'Nc6',
                          [
                            n(
                              'Nf3',
                              [
                                n(
                                  'Bf5',
                                  [
                                    n(
                                      'e3',
                                      [
                                        n(
                                          'Nf6',
                                          [
                                            n(
                                              'b3',
                                              [
                                                n(
                                                  'Be7',
                                                  [
                                                    n(
                                                      'Bb2',
                                                      [
                                                        n(
                                                          'O-O',
                                                          [],
                                                          'You have a solid center and a strong fianchettoed bishop — a comfortable edge.',
                                                        ),
                                                      ],
                                                      'Develop the bishop on the long diagonal.',
                                                    ),
                                                  ],
                                                  'Black develops and prepares to castle.',
                                                ),
                                              ],
                                              'Prepare to fianchetto the c1-bishop.',
                                            ),
                                          ],
                                          'Develop the knight toward the center.',
                                        ),
                                      ],
                                      'Support the center and open the c1-bishop\u2019s diagonal.',
                                    ),
                                  ],
                                  'Develop the bishop outside the pawn chain.',
                                ),
                              ],
                              'Develop and prepare e3.',
                            ),
                          ],
                          'The standard recovery — develop with tempo.',
                        ),
                      ],
                      'Take the offered pawn and open the center.',
                    ),
                  ],
                  'The Albin Countergambit — Black strikes at the center with ...e5.',
                ),
                // Line 10: Chigorin ...Nc6
                n(
                  'Nc6',
                  [
                    n(
                      'Nc3',
                      [
                        n(
                          'dxc4',
                          [
                            n(
                              'Nf3',
                              [
                                n(
                                  'Bg4',
                                  [
                                    n(
                                      'e3',
                                      [
                                        n(
                                          'e6',
                                          [
                                            n(
                                              'Bxc4',
                                              [
                                                n(
                                                  'Nf6',
                                                  [
                                                    n(
                                                      'O-O',
                                                      [],
                                                      'You have regained the pawn with a lead in development — Re1 and h3 follow.',
                                                    ),
                                                  ],
                                                  'Black develops.',
                                                ),
                                              ],
                                              'Recapture the pawn with the bishop.',
                                            ),
                                          ],
                                          'Black solidifies.',
                                        ),
                                      ],
                                      'Prepare Bxc4 and support the center.',
                                    ),
                                  ],
                                  'Black pins your knight — a typical Chigorin idea.',
                                ),
                              ],
                              'Develop and prepare e3.',
                            ),
                          ],
                          'Black takes the pawn, accepting a slightly passive position.',
                        ),
                      ],
                      'Develop and support the e4 break.',
                    ),
                  ],
                  'The Chigorin Defense — Black develops the knight to c6 early.',
                ),
              ],
              'The gambit move: offer the c-pawn to deflect Black\u2019s d5-pawn from the center.',
            ),
          ],
          'Black stakes a symmetric claim in the center.',
        ),
      ],
      'Take the center first — combined with c4, you will pressure d5 from the wing.',
    ),
  ],
}
