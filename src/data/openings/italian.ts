import type { Opening } from '../../lib/types'
import { n } from '../build'

export const italian: Opening = {
  id: 'italian',
  name: 'Italian Game',
  eco: 'C50',
  trainAs: 'white',
  description:
    'A classical open game for White. Develop the bishop to c4 eyeing f7, and build a strong center with the slow but solid Giuoco Pianissimo (c3 and d3).',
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
                        // Line 1: Giuoco Piano ...Bc5 — extended pianissimo
                        n(
                          'Bc5',
                          [
                            n(
                              'c3',
                              [
                                n(
                                  'Nf6',
                                  [
                                    n(
                                      'd3',
                                      [
                                        n(
                                          'd6',
                                          [
                                            n(
                                              'O-O',
                                              [
                                                n(
                                                  'O-O',
                                                  [
                                                    n(
                                                      'Re1',
                                                      [
                                                        n(
                                                          'a6',
                                                          [
                                                            n(
                                                              'h3',
                                                              [],
                                                              'The full pianissimo setup: plan Nbd2-f1-g3, Qe2, and the thematic d4 break when everything is ready.',
                                                            ),
                                                          ],
                                                          'Black prevents Nb5 and prepares ...Ba7.',
                                                        ),
                                                      ],
                                                      'Support the e4 pawn and prepare Nbd2.',
                                                    ),
                                                  ],
                                                  'Black castles into a solid but slightly passive structure.',
                                                ),
                                              ],
                                              'Castle and connect rooks before the central break.',
                                            ),
                                          ],
                                          'Black solidifies e5 and prepares ...Be6 or ...Bg4.',
                                        ),
                                      ],
                                      'Defend e4 quietly — save the d4 push for when your pieces are coordinated.',
                                    ),
                                  ],
                                  'Black develops and counterattacks e4.',
                                ),
                              ],
                              'Prepare the d4 break and blunt the c5-bishop — the patient plan.',
                            ),
                          ],
                          'The Giuoco Piano: Black mirrors your bishop on the open diagonal.',
                        ),
                        // Line 2: Two Knights ...Nf6
                        n(
                          'Nf6',
                          [
                            n(
                              'd3',
                              [
                                n(
                                  'Bc5',
                                  [
                                    n(
                                      'c3',
                                      [
                                        n(
                                          'd6',
                                          [
                                            n(
                                              'O-O',
                                              [
                                                n(
                                                  'O-O',
                                                  [
                                                    n(
                                                      'Re1',
                                                      [
                                                        n(
                                                          'a6',
                                                          [],
                                                          'A full transposition to the pianissimo: Nbd2, h3, and d4 are all on the agenda.',
                                                        ),
                                                      ],
                                                      'Prepare Nbd2 and a slow buildup.',
                                                    ),
                                                  ],
                                                  'Black castles into a familiar structure.',
                                                ),
                                              ],
                                              'Castle and prepare Re1.',
                                            ),
                                          ],
                                          'Black solidifies before further development.',
                                        ),
                                      ],
                                      'Prepare d4 and give your c4-bishop a retreat on b3 if needed.',
                                    ),
                                  ],
                                  'Black transposes into Giuoco Piano territory.',
                                ),
                              ],
                              'The modern choice: quietly defend e4 and sidestep sharp Two Knights tactics.',
                            ),
                          ],
                          'The Two Knights Defense — Black counterattacks e4 before ...Bc5.',
                        ),
                        // Line 3: ...Be7 slow Italian
                        n(
                          'Be7',
                          [
                            n(
                              'O-O',
                              [
                                n(
                                  'Nf6',
                                  [
                                    n(
                                      'd3',
                                      [
                                        n(
                                          'O-O',
                                          [
                                            n(
                                              'Re1',
                                              [
                                                n(
                                                  'd6',
                                                  [
                                                    n(
                                                      'Nbd2',
                                                      [
                                                        n(
                                                          'a6',
                                                          [],
                                                          'A quiet Italian: plan c3, h3, and a slow d4 break with full kingside development.',
                                                        ),
                                                      ],
                                                      'Black prevents Nb5 ideas.',
                                                    ),
                                                  ],
                                                  'Black solidifies the center.',
                                                ),
                                              ],
                                              'Support e4 and prepare Nbd2.',
                                            ),
                                          ],
                                          'Black matches your castling.',
                                        ),
                                      ],
                                      'Build the pawn chain and prepare Nbd2.',
                                    ),
                                  ],
                                  'Black develops the kingside knight.',
                                ),
                              ],
                              'Castle first — the most natural move in open positions.',
                            ),
                          ],
                          'A solid developing move — Black avoids the sharp ...Bc5 lines.',
                        ),
                        // Line 4: ...a6
                        n(
                          'a6',
                          [
                            n(
                              'O-O',
                              [
                                n(
                                  'Nf6',
                                  [
                                    n(
                                      'd3',
                                      [
                                        n(
                                          'Be7',
                                          [
                                            n(
                                              'Re1',
                                              [
                                                n(
                                                  'O-O',
                                                  [
                                                    n(
                                                      'Nbd2',
                                                      [
                                                        n(
                                                          'd6',
                                                          [],
                                                          'Black has a solid setup — continue with h3, c3, and prepare the d4 break.',
                                                        ),
                                                      ],
                                                      'Black solidifies before playing ...d5.',
                                                    ),
                                                  ],
                                                  'Black castles.',
                                                ),
                                              ],
                                              'Prepare Nbd2 and support e4.',
                                            ),
                                          ],
                                          'Black develops the bishop to a safe square.',
                                        ),
                                      ],
                                      'Quiet development — the Italian plan remains the same.',
                                    ),
                                  ],
                                  'Black develops and attacks e4.',
                                ),
                              ],
                              'Castle while Black spends a tempo on ...a6.',
                            ),
                          ],
                          'Black prevents Nb5 and prepares ...d5 or ...Ba7.',
                        ),
                        // Line 5: ...h6
                        n(
                          'h6',
                          [
                            n(
                              'd3',
                              [
                                n(
                                  'Nf6',
                                  [
                                    n(
                                      'Nbd2',
                                      [
                                        n(
                                          'Be7',
                                          [
                                            n(
                                              'O-O',
                                              [
                                                n(
                                                  'O-O',
                                                  [
                                                    n(
                                                      'Re1',
                                                      [
                                                        n(
                                                          'd6',
                                                          [],
                                                          'Black spent a tempo on ...h6 — use the extra time for c3 and a well-prepared d4.',
                                                        ),
                                                      ],
                                                      'Black solidifies the center.',
                                                    ),
                                                  ],
                                                  'Black castles.',
                                                ),
                                              ],
                                              'Castle and connect rooks.',
                                            ),
                                          ],
                                          'Black develops the bishop safely.',
                                        ),
                                      ],
                                      'Develop without allowing ...Ng4 tricks.',
                                    ),
                                  ],
                                  'Black develops and attacks e4.',
                                ),
                              ],
                              'Quiet development — ...h6 did nothing to challenge your center.',
                            ),
                          ],
                          'Black prevents Ng5 ideas but loses a tempo.',
                        ),
                        // Line 6: Early ...d5
                        n(
                          'd5',
                          [
                            n(
                              'exd5',
                              [
                                n(
                                  'Qxd5',
                                  [
                                    n(
                                      'd4',
                                      [
                                        n(
                                          'Bb4+',
                                          [
                                            n(
                                              'Bd2',
                                              [
                                                n(
                                                  'Bxd2+',
                                                  [
                                                    n(
                                                      'Qxd2',
                                                      [
                                                        n(
                                                          'Nf6',
                                                          [],
                                                          'You have a lead in development and a space advantage — castle and look for c4.',
                                                        ),
                                                      ],
                                                      'Black finishes development.',
                                                    ),
                                                  ],
                                                  'Recapture with the queen, keeping central control.',
                                                ),
                                              ],
                                              'Block the check and offer a trade of bishops.',
                                            ),
                                          ],
                                          'Black checks and tries to disrupt your development.',
                                        ),
                                      ],
                                      'Strike back in the center — open lines favor your better development.',
                                    ),
                                  ],
                                  'Black recaptures with the queen, centralizing it on the open diagonal.',
                                ),
                              ],
                              'Open the position — your piece activity gives you the edge.',
                            ),
                          ],
                          'Black strikes at the center immediately — a risky but active try.',
                        ),
                        // Line 7: Hungarian-style ...Be7 (before Nf6)
                        n(
                          'Be7',
                          [
                            n(
                              'd3',
                              [
                                n(
                                  'Nf6',
                                  [
                                    n(
                                      'O-O',
                                      [
                                        n(
                                          'O-O',
                                          [
                                            n(
                                              'Re1',
                                              [
                                                n(
                                                  'd6',
                                                  [
                                                    n(
                                                      'c3',
                                                      [
                                                        n(
                                                          'a6',
                                                          [],
                                                          'A Hungarian-style setup: Nbd2, h3, and a slow d4 break remain the plan.',
                                                        ),
                                                      ],
                                                      'Black prevents Nb5.',
                                                    ),
                                                  ],
                                                  'Black solidifies e5.',
                                                ),
                                              ],
                                              'Support e4 and prepare Nbd2.',
                                            ),
                                          ],
                                          'Black castles.',
                                        ),
                                      ],
                                      'Develop and attack e4.',
                                    ),
                                  ],
                                  'Build the pawn chain before Black plays ...d5.',
                                ),
                              ],
                              'Quiet development against the Hungarian Defense.',
                            ),
                          ],
                          'The Hungarian Defense — solid but slightly passive.',
                        ),
                        // Line 8: ...d6 Philidor-style
                        n(
                          'd6',
                          [
                            n(
                              'd3',
                              [
                                n(
                                  'Be7',
                                  [
                                    n(
                                      'O-O',
                                      [
                                        n(
                                          'Nf6',
                                          [
                                            n(
                                              'Re1',
                                              [
                                                n(
                                                  'O-O',
                                                  [
                                                    n(
                                                      'Nbd2',
                                                      [
                                                        n(
                                                          'a6',
                                                          [],
                                                          'A solid Philidor structure: h3, c3, and the d4 break are all still on the table.',
                                                        ),
                                                      ],
                                                      'Black prevents Nb5.',
                                                    ),
                                                  ],
                                                  'Black castles.',
                                                ),
                                              ],
                                              'Prepare Nbd2 and support e4.',
                                            ),
                                          ],
                                          'Black develops the kingside.',
                                        ),
                                      ],
                                      'Castle into a safe position.',
                                    ),
                                  ],
                                  'Black develops the bishop to e7.',
                                ),
                              ],
                              'Build the pawn chain against Black\u2019s solid ...d6 setup.',
                            ),
                          ],
                          'The Philidor Defense — Black defends e5 without developing the f8-bishop yet.',
                        ),
                        // Line 9: Evans Gambit declined (...Bb6)
                        n(
                          'Bc5',
                          [
                            n(
                              'b4',
                              [
                                n(
                                  'Bb6',
                                  [
                                    n(
                                      'c3',
                                      [
                                        n(
                                          'd6',
                                          [
                                            n(
                                              'd3',
                                              [
                                                n(
                                                  'Nf6',
                                                  [
                                                    n(
                                                      'O-O',
                                                      [
                                                        n(
                                                          'O-O',
                                                          [],
                                                          'The Evans is declined but you keep a space edge — Re1 and Nbd2 follow naturally.',
                                                        ),
                                                      ],
                                                      'Black castles.',
                                                    ),
                                                  ],
                                                  'Black develops.',
                                                ),
                                              ],
                                              'Solidify e4 and prepare Nbd2.',
                                            ),
                                          ],
                                          'Black solidifies the center.',
                                        ),
                                      ],
                                      'Support the b4 pawn and prepare d4.',
                                    ),
                                  ],
                                  'Black declines the gambit but retreats the bishop.',
                                ),
                              ],
                              'Offer the b-pawn for rapid development and open lines.',
                            ),
                          ],
                          'The Evans Gambit — Black can accept or decline with ...Bb6.',
                        ),
                        // Line 10: ...Be7 — alternate move order
                        n(
                          'Be7',
                          [
                            n(
                              'd3',
                              [
                                n(
                                  'Nf6',
                                  [
                                    n(
                                      'O-O',
                                      [
                                        n(
                                          'O-O',
                                          [
                                            n(
                                              'Nbd2',
                                              [
                                                n(
                                                  'd6',
                                                  [
                                                    n(
                                                      'Re1',
                                                      [
                                                        n(
                                                          'a6',
                                                          [
                                                            n(
                                                              'h3',
                                                              [],
                                                              'Complete the setup with c3 next and prepare the thematic d4 central break.',
                                                            ),
                                                          ],
                                                          'Black prevents Nb5 ideas.',
                                                        ),
                                                      ],
                                                      'Support e4 and prepare c3.',
                                                    ),
                                                  ],
                                                  'Black solidifies e5.',
                                                ),
                                              ],
                                              'Develop the knight toward its ideal square.',
                                            ),
                                          ],
                                          'Black castles.',
                                        ),
                                      ],
                                      'Castle before Black can exploit an open king.',
                                    ),
                                  ],
                                  'Black develops and attacks e4.',
                                ),
                              ],
                              'Build the pawn chain — a flexible move order against ...Be7.',
                            ),
                          ],
                          'Black develops the bishop before committing to ...Bc5.',
                        ),
                      ],
                      'The Italian bishop: aim at f7 and prepare to castle.',
                    ),
                  ],
                  'Black defends e5 while developing.',
                ),
              ],
              'Develop with tempo by attacking the e5 pawn.',
            ),
          ],
          'Black meets you symmetrically in the center.',
        ),
      ],
      'Claim the center and open lines for your queen and king\u2019s bishop.',
    ),
  ],
}
