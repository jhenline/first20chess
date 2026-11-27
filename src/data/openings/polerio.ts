import type { Opening } from '../../lib/types'
import { n } from '../build'

export const polerio: Opening = {
  id: 'polerio',
  name: 'Polerio Defense (vs Fried Liver)',
  eco: 'C58',
  trainAs: 'black',
  description:
    'Black’s book antidote to the Fried Liver. After 4.Ng5 d5 5.exd5, play …Na5 — attack the c4-bishop and never recapture with the knight, so Nxf7 never arrives.',
  tree: [
    n(
      'e4',
      [
        n(
          'e5',
          [
            n(
              'Nf3',
              [
                n(
                  'Nc6',
                  [
                    n(
                      'Bc4',
                      [
                        n(
                          'Nf6',
                          [
                            n(
                              'Ng5',
                              [
                                n(
                                  'd5',
                                  [
                                    n(
                                      'exd5',
                                      [
                                        n(
                                          'Na5',
                                          [
                                            // Lines 1–8: 6.Bb5+
                                            n(
                                              'Bb5+',
                                              [
                                                n(
                                                  'c6',
                                                  [
                                                    n(
                                                      'dxc6',
                                                      [
                                                        n(
                                                          'bxc6',
                                                          [
                                                            // Line 1: Be2, Nc3
                                                            n(
                                                              'Be2',
                                                              [
                                                                n(
                                                                  'h6',
                                                                  [
                                                                    n(
                                                                      'Nf3',
                                                                      [
                                                                        n(
                                                                          'e4',
                                                                          [
                                                                            n(
                                                                              'Ne5',
                                                                              [
                                                                                n(
                                                                                  'Bd6',
                                                                                  [
                                                                                    n(
                                                                                      'Nc3',
                                                                                      [
                                                                                        n(
                                                                                          'Bxe5',
                                                                                          [
                                                                                            n(
                                                                                              'O-O',
                                                                                              [
                                                                                                n(
                                                                                                  'O-O',
                                                                                                  [],
                                                                                                  'Castle. The knight was undefended, so you are a piece ahead.',
                                                                                                ),
                                                                                              ],
                                                                                              'White castles, a piece down.',
                                                                                            ),
                                                                                          ],
                                                                                          'Take the knight on e5. Nc3 does not defend it, and nothing recaptures.',
                                                                                        ),
                                                                                      ],
                                                                                      'White develops the queen knight, but the knight on e5 is still loose.',
                                                                                    ),
                                                                                    // Line 2: Be2, d4
                                                                                    n(
                                                                                      'd4',
                                                                                      [
                                                                                        n(
                                                                                          'exd3',
                                                                                          [
                                                                                            n(
                                                                                              'Nxd3',
                                                                                              [
                                                                                                n(
                                                                                                  'O-O',
                                                                                                  [
                                                                                                    n(
                                                                                                      'O-O',
                                                                                                      [
                                                                                                        n(
                                                                                                          'Qc7',
                                                                                                          [],
                                                                                                          'The e-file is open and the knight has left e5. Queen to c7 keeps the pressure — activity is your compensation for the pawn.',
                                                                                                        ),
                                                                                                      ],
                                                              'White castles.',
                                                            ),
                                                          ],
                                                          'Castle. A rook belongs on the open e-file.',
                                                        ),
                                                      ],
                                                      'The knight recaptures and steps off e5.',
                                                    ),
                                                  ],
                                                  'Take on d3 and open the center.',
                                                ),
                                              ],
                                              'White challenges the e4-pawn.',
                                                                                    ),
                                                                                    // Line 3: Be2, f4
                                                                                    n(
                                                                                      'f4',
                                                                                      [
                                                                                        n(
                                                                                          'exf3',
                                                                                          [
                                                                                            n(
                                                                                              'Nxf3',
                                                                                              [
                                                                                                n(
                                                                                                  'O-O',
                                                                                                  [
                                                                                                    n(
                                                                                                      'O-O',
                                                                                                      [
                                                                                                        n(
                                                                                                          'Re8',
                                                                                                          [],
                                                                                                          'The e-file is open and the e5-knight is gone. Put the rook on e8 and keep developing.',
                                                                                                        ),
                                                                                                      ],
                                                              'White castles.',
                                                            ),
                                                          ],
                                                          'Castle now that the center has opened.',
                                                        ),
                                                      ],
                                                      'The knight recaptures on f3.',
                                                    ),
                                                  ],
                                                  'Capture en passant. That removes the support for the knight and opens the e-file.',
                                                ),
                                              ],
                                              'White tries to anchor the knight on e5 with a pawn.',
                                                                                    ),
                                                                                  ],
                                                  'Attack the outpost and develop the dark bishop.',
                                                ),
                                              ],
                                              'The knight occupies a central outpost.',
                                            ),
                                          ],
                                          'Advance with tempo against the knight on f3.',
                                        ),
                                      ],
                                      'The knight drops back to f3.',
                                    ),
                                  ],
                                  'Kick the knight off g5 before you push in the center.',
                                ),
                              ],
                              'The modern retreat: White keeps the bishop and the extra pawn.',
                                                            ),
                                                            // Line 4: Bd3
                                                            n(
                                                              'Bd3',
                                                              [
                                                                n(
                                                                  'Nd5',
                                                                  [
                                                                    n(
                                                                      'Nf3',
                                                                      [
                                                                        n(
                                                                          'Bd6',
                                                                          [
                                                                            n(
                                                                              'O-O',
                                                                              [
                                                                                n(
                                                                                  'Nf4',
                                                                                  [
                                                                                    n(
                                                                                      'Re1',
                                                                                      [
                                                                                        n(
                                                                                          'Nxd3',
                                                                                          [],
                                                                                          'Take the light-squared bishop.',
                                                                                        ),
                                                                                      ],
                                                                                      'White puts a rook on the e-file.',
                                                                                    ),
                                                                                  ],
                                                                                  'The knight attacks the bishop on d3.',
                                                                                ),
                                                                              ],
                                                                              'White castles.',
                                                                            ),
                                                                          ],
                                                                          'Develop the dark bishop.',
                                                                        ),
                                                                      ],
                                                                      'The knight on g5 retreats.',
                                                                    ),
                                                                  ],
                                                                  'Put the knight on d5. From here it reaches f4 and the bishop on d3.',
                                                                ),
                                                              ],
                                                              'The bishop drops back to d3, where a knight on d5 can harass it.',
                                                            ),
                                                            // Line 5: Qf3 Bogoljubow
                                                            n(
                                                              'Qf3',
                                                              [
                                                                n(
                                                                  'Rb8',
                                                                  [
                                                                    n(
                                                                      'Bxc6+',
                                                                      [
                                                                        n(
                                                                          'Nxc6',
                                                                          [
                                                                            n(
                                                                              'Qxc6+',
                                                                              [
                                                                                n(
                                                                                  'Nd7',
                                                                                  [
                                                                                    n(
                                                                                      'Nf3',
                                                                                      [
                                                                                        n(
                                                                                          'Be7',
                                                                                          [
                                                                                            n(
                                                                                              'Nc3',
                                                                                              [
                                                                                                n(
                                                                                                  'O-O',
                                                                                                  [
                                                                                                    n(
                                                                                                      'O-O',
                                                                                                      [
                                                                                                        n(
                                                                                                          'Rb6',
                                                                                                          [],
                                                                                                          'The rook steps to the sixth rank and attacks the queen on c6.',
                                                                                                        ),
                                                                                                      ],
                                                                                                      'White castles.',
                                                                                                    ),
                                                                                                  ],
                                                                                                  'Castle the king to safety.',
                                                                                                ),
                                                                                              ],
                                                                                              'White develops the queen knight.',
                                                                                            ),
                                                                                          ],
                                                                                          'Develop the dark bishop and prepare to castle.',
                                                                                        ),
                                                                                      ],
                                                                                      'The knight on g5 drops back to f3.',
                                                                                    ),
                                                                                  ],
                                                                                  'Block the check with the knight. Interposing the bishop loses material.',
                                                                                ),
                                                                              ],
                                                                              'The queen recaptures with check.',
                                                                            ),
                                                                          ],
                                                                          'Recapture with the knight from a5.',
                                                                        ),
                                                                      ],
                                                                      'White grabs on c6 with check.',
                                                                    ),
                                                                  ],
                                                                  'Move the rook onto the open b-file, off the long diagonal.',
                                                                ),
                                                              ],
                                                              'The Bogoljubow try: the queen adds a second attacker against c6.',
                                                            ),
                                                            // Lines 6–7: Ba4
                                                            n(
                                                              'Ba4',
                                                              [
                                                                n(
                                                                  'h6',
                                                                  [
                                                                    n(
                                                                      'Nf3',
                                                                      [
                                                                        n(
                                                                          'e4',
                                                                          [
                                                                            // Line 6: Ne5 blunder, Qd4 fork
                                                                            n(
                                                                              'Ne5',
                                                                              [
                                                                                n(
                                                                                  'Qd4',
                                                                                  [
                                                                                    n(
                                                                                      'O-O',
                                                                                      [
                                                                                        n(
                                                                                          'Qxe5',
                                                                                          [],
                                                                                          'Take the knight. The queen fork has won a piece.',
                                                                                        ),
                                                                                      ],
                                                                                      'White castles and leaves the knight on e5 hanging.',
                                                                                    ),
                                                                                  ],
                                                                                  'Fork the knight on e5 and the bishop on a4.',
                                                                                ),
                                                                              ],
                                                                              'This jump loses material — the queen forks the knight and the bishop.',
                                                                            ),
                                                                            // Line 7: Qe2, the sound reply
                                                                            n(
                                                                              'Qe2',
                                                                              [
                                                                                n(
                                                                                  'Bd6',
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
                                                                                                  'exf3',
                                                                                                  [
                                                                                                    n(
                                                                                                      'Qxf3',
                                                                                                      [
                                                                                                        n(
                                                                                                          'Bg4',
                                                                                                          [],
                                                                                                          'The bishop attacks the queen on f3. You have won a piece for a pawn.',
                                                                                                        ),
                                                                                                      ],
                                                                                                      'The queen recaptures the pawn.',
                                                                                                    ),
                                                                                                  ],
                                                                                                  'Take the knight on f3. Only the queen defends it, so the recapture still leaves you a piece ahead.',
                                                                                                ),
                                                                                              ],
                                                                                              'White develops. The knight on f3 is attacked by the e4-pawn and defended only by the queen.',
                                                                                            ),
                                                                                          ],
                                                                                          'Castle and step out of the pin on the e-file.',
                                                                                        ),
                                                                                      ],
                                                                                      'White castles.',
                                                                                    ),
                                                                                  ],
                                                                                  'Develop the bishop. Leave the e-pawn where it is while the queen pins it.',
                                                                                ),
                                                                              ],
                                                                              'The sound reply. The queen pins your e-pawn to the king.',
                                                                            ),
                                                                          ],
                                                                          'Push the knight again and gain space.',
                                                                        ),
                                                                      ],
                                                                      'The knight retreats.',
                                                                    ),
                                                                  ],
                                                                  'Drive the knight off g5.',
                                                                ),
                                                              ],
                                                              'A common retreat, but the bishop stays on the a5-knight’s diagonal.',
                                                            ),
                                                            // Line 8: Bc4 hangs
                                                            n(
                                                              'Bc4',
                                                              [
                                                                n(
                                                                  'Nxc4',
                                                                  [
                                                                    n(
                                                                      'Qf3',
                                                                      [
                                                                        n(
                                                                          'Nd6',
                                                                          [
                                                                            n(
                                                                              'd3',
                                                                              [
                                                                                n(
                                                                                  'h6',
                                                                                  [
                                                                                    n(
                                                                                      'Ne4',
                                                                                      [
                                                                                        n(
                                                                                          'Ndxe4',
                                                                                          [
                                                                                            n(
                                                                                              'dxe4',
                                                                                              [
                                                                                                n(
                                                                                                  'Bg4',
                                                                                                  [
                                                                                                    n(
                                                                                                      'Qd3',
                                                                                                      [
                                                                                                        n(
                                                                                                          'Rb8',
                                                                                                          [],
                                                                                                          'The rook takes the open b-file. You are a piece ahead, and the queen has been driven off f3.',
                                                                                                        ),
                                                                                                      ],
                                                                                                      'The queen steps off the attack from the bishop.',
                                                                                                    ),
                                                                                                  ],
                                                                                                  'The bishop attacks the queen on f3.',
                                                                                                ),
                                                                                              ],
                                                                                              'White recaptures.',
                                                                                            ),
                                                                                          ],
                                                                                          'Take the knight with the knight from d6.',
                                                                                        ),
                                                                                      ],
                                                                                      'The knight on g5 jumps to e4.',
                                                                                    ),
                                                                                  ],
                                                                                  'Kick the knight. It has to jump forward, and you can take it.',
                                                                                ),
                                                                              ],
                                                                              'White builds a small center after losing the bishop.',
                                                                            ),
                                                                          ],
                                                                          'Park the knight on d6, where it covers key central squares.',
                                                                        ),
                                                                      ],
                                                                      'White develops the queen, a piece down.',
                                                                    ),
                                                                  ],
                                                                  'The bishop stepped onto a square your knight attacks. Take it.',
                                                                ),
                                                              ],
                                                              'The bishop returns to c4, where it is loose.',
                                                            ),
                                                          ],
                                                          'Recapture toward the center and open the b-file.',
                                                        ),
                                                      ],
                                                      'White trades off the advanced d-pawn.',
                                                    ),
                                                    // dxc6 is the only white 7th in this tree
                                                  ],
                                                  'Block the check and attack the pawn on d5.',
                                                ),
                                              ],
                                              'The main line: check, and keep the light-squared bishop.',
                                            ),
                                            // Line 9: Bb3
                                            n(
                                              'Bb3',
                                              [
                                                n(
                                                  'Nxb3',
                                                  [
                                                    n(
                                                      'axb3',
                                                      [
                                                        n(
                                                          'h6',
                                                          [
                                                            n(
                                                              'Nf3',
                                                              [
                                                                n(
                                                                  'e4',
                                                                  [
                                                                    n(
                                                                      'Qe2',
                                                                      [
                                                                        n(
                                                                          'Be7',
                                                                          [
                                                                            n(
                                                                              'Ne5',
                                                                              [
                                                                                n(
                                                                                  'Qxd5',
                                                                                  [
                                                                                    n(
                                                                                      'Nc4',
                                                                                      [
                                                                                        n(
                                                                                          'Bg4',
                                                                                          [
                                                                                            n(
                                                                                              'Ne3',
                                                                                              [
                                                                                                n(
                                                                                                  'Bxe2',
                                                                                                  [],
                                                                                                  'The knight has left f3, so this bishop takes the queen.',
                                                                                                ),
                                                                                              ],
                                                                                              'White attacks the queen, and the f3-knight is no longer blocking the bishop.',
                                                                                            ),
                                                                                          ],
                                                                                          'Develop the bishop on the diagonal toward the queen.',
                                                                                        ),
                                                                                      ],
                                                                                      'The knight steps away and attacks the queen.',
                                                                                    ),
                                                                                  ],
                                                                                  'Take the pawn on d5. The knight on e5 does not defend it.',
                                                                                ),
                                                                              ],
                                                                              'The knight jumps to e5, leaving the d5-pawn loose.',
                                                                            ),
                                                                          ],
                                                                          'Develop the dark bishop. The e-pawn stays pinned, and the d5-pawn is the target.',
                                                                        ),
                                                                      ],
                                                                      'White develops and pins the e-pawn.',
                                                                    ),
                                                                  ],
                                                                  'Gain space and drive the knight.',
                                                                ),
                                                              ],
                                                              'The knight drops back.',
                                                            ),
                                                          ],
                                                          'Kick the knight before it finds a stable square.',
                                                        ),
                                                      ],
                                                      'White recaptures and accepts doubled b-pawns.',
                                                    ),
                                                  ],
                                                  'Trade the knight for the light-squared bishop.',
                                                ),
                                              ],
                                              'White saves the bishop, but the knight on a5 can take it.',
                                            ),
                                            // Line 10: d3 Kieseritzky
                                            n(
                                              'd3',
                                              [
                                                n(
                                                  'h6',
                                                  [
                                                    n(
                                                      'Nf3',
                                                      [
                                                        n(
                                                          'e4',
                                                          [
                                                            n(
                                                              'Qe2',
                                                              [
                                                                n(
                                                                  'Nxc4',
                                                                  [
                                                                    n(
                                                                      'dxc4',
                                                                      [
                                                                        n(
                                                                          'Bc5',
                                                                          [
                                                                            n(
                                                                              'Nfd2',
                                                                              [
                                                                                n(
                                                                                  'O-O',
                                                                                  [
                                                                                    n(
                                                                                      'O-O',
                                                                                      [
                                                                                        n(
                                                                                          'Re8',
                                                                                          [],
                                                                                          'Support the e4-pawn with the rook. Your piece activity is the compensation for the pawn.',
                                                                                        ),
                                                                                      ],
                                                                                      'White castles.',
                                                                                    ),
                                                                                  ],
                                                                                  'Castle and keep the e4 wedge in place.',
                                                                                ),
                                                                              ],
                                                                              'White’s knight attacks the e4-pawn.',
                                                                            ),
                                                                          ],
                                                                          'Develop the bishop toward f2 before you castle.',
                                                                        ),
                                                                      ],
                                                                      'White recaptures, straightens the pawns, and stays a pawn up.',
                                                                    ),
                                                                  ],
                                                                  'Take the bishop. The pin on the e-file does not stop this capture.',
                                                                ),
                                                              ],
                                                              'The queen pins your e-pawn.',
                                                            ),
                                                          ],
                                                          'Advance in the center before White consolidates the extra pawn.',
                                                        ),
                                                      ],
                                                      'The knight retreats.',
                                                    ),
                                                  ],
                                                  'Ask the knight on g5 the question.',
                                                ),
                                              ],
                                              'White guards the bishop. If you trade on c4, dxc4 undoubles the pawns.',
                                            ),
                                          ],
                                          'The Polerio Defense. Attack the bishop on c4 and leave the d5-pawn alone — with no knight on d5, there is no Fried Liver Nxf7.',
                                        ),
                                      ],
                                      'White takes on d5. The Fried Liver only appears if you recapture with the knight.',
                                    ),
                                  ],
                                  'Strike in the center. This is how you meet the knight on g5.',
                                ),
                              ],
                              'The Knight Attack. White hits f7 and is angling for the Fried Liver.',
                            ),
                          ],
                          'The Two Knights Defense: develop the knight and counterattack e4.',
                        ),
                      ],
                      'The Italian bishop eyes f7.',
                    ),
                  ],
                  'Defend e5 and develop.',
                ),
              ],
              'White attacks your e-pawn.',
            ),
          ],
          'Match White in the center.',
        ),
      ],
      'White claims the center.',
    ),
  ],
}
