(() => {
  'use strict';

  const EF = (window.EF = window.EF || {});

  // Pitch frequencies (Hz) for C major lead, bass, and harmony pad voices
  const NOTE = {
    E2: 82.41,
    F2: 87.31,
    G2: 98.0,
    A2: 110.0,
    B2: 123.47,
    C3: 130.81,
    D3: 146.83,
    E3: 164.81,
    F3: 174.61,
    G3: 196.0,
    A3: 220.0,
    B3: 246.94,
    C4: 261.63,
    D4: 293.66,
    E4: 329.63,
    F4: 349.23,
    G4: 392.0,
    A4: 440.0,
    B4: 493.88,
    C5: 523.25,
    D5: 587.33,
    E5: 659.25
  };

  // 5-Row Periodic Table Soundtrack Architecture:
  // - Row 1 / Shell 1 (L1-2:  H-He)  -> Voice 1: Percussion (L1: warm kick/thump -> L2: + crisp rim/hat)
  // - Row 2 / Shell 2 (L3-10: Li-Ne) -> Voice 2: Warm Lead Melody (1 -> 8 notes, C4..C5 full octave on Neon)
  // - Row 3 / Shell 3 (L11-18: Na-Ar)-> Voice 3: Plucked Bassline (1 -> 8 bass tones: C3 -> G2 -> ...)
  // - Row 4 / Shell 4 (L19-36: K-Kr) -> Voice 4: Harmony Pads (1 -> 18 notes across ~2.5 octaves C3..F5, building chords note-by-note!)
  // - Row 5 / Shell 5 (L37-54: Rb-Xe)-> Voice 5: High Arpeggio / Bell Sparkle
  // Notation: null = rest, 'C4' = normal, 'C4!' = accented, 'c4' (lowercase) = soft ghost note.
  // Drums: 'K'/'k' = kick/thump (normal/soft), 'H'/'h' = rim/hat (accent/soft).
  const MUSIC_BPM = 116;

  const ROW1_DRUMS = [
    'K', null, 'h', null, 'H', null, 'k', null,
    'K', null, 'h', 'k', 'H', null, 'h', null
  ];

  const LEVEL_TRACKS = {
    1: {
      // Row 1 (1/2 — H): 1 percussive sound (warm kick/woodblock pulse)
      drums: [
        'K', null, null, 'k', null, 'K', null, null,
        'K', null, 'k', null, null, 'K', null, 'k'
      ]
    },
    2: {
      // Row 1 (2/2 — Noble Gas He): 2 percussive sounds (kick + rim/hat) — Row 1 complete!
      drums: ROW1_DRUMS
    },
    3: {
      // Row 2 (1/8 — Li): Voice 2 Lead enters with 1 note (C4) over Row 1 beat
      drums: ROW1_DRUMS,
      lead: [
        'C4!', null, null, 'c4', null, 'C4', null, null,
        null, 'C4', null, 'c4', 'C4!', null, null, null
      ]
    },
    4: {
      // Row 2 (2/8 — Be): 2 lead notes (C4, D4) — airy Helium float bounce
      drums: ROW1_DRUMS,
      lead: [
        'C4!', null, 'D4', null, 'C4', null, 'd4', null,
        'D4!', null, 'C4', 'd4', 'D4', null, 'C4', null
      ]
    },
    5: {
      // Row 2 (3/8 — B): 3 lead notes (C4, D4, E4) — upbeat conveyor groove
      drums: ROW1_DRUMS,
      lead: [
        'C4!', null, 'D4', null, 'E4!', null, 'D4', null,
        'D4', null, 'E4', 'd4', 'D4', null, 'C4', null
      ]
    },
    6: {
      // Row 2 (4/8 — C): 4 lead notes (C4, D4, E4, F4) — curious quantum portals
      drums: ROW1_DRUMS,
      lead: [
        'C4!', null, 'E4', null, 'F4!', null, 'E4', null,
        'D4', null, 'F4', null, 'E4', 'd4', 'C4', null,
        'C4!', 'd4', 'E4', null, 'F4', null, 'D4', null,
        'E4', null, 'D4', null, 'C4', null, null, null
      ]
    },
    7: {
      // Row 2 (5/8 — N): 5 lead notes (C4..G4) — wide wing exploration
      drums: ROW1_DRUMS,
      lead: [
        'C4!', 'd4', 'E4', null, 'G4!', null, 'E4', null,
        'F4', null, 'D4', null, 'E4', null, 'C4', null,
        'C4!', null, 'E4', 'f4', 'G4!', null, 'F4', 'e4',
        'D4', null, 'E4', null, 'C4', null, null, null
      ]
    },
    8: {
      // Row 2 (6/8 — O): 6 lead notes (C4..A4)
      drums: ROW1_DRUMS,
      lead: [
        'C4!', null, 'E4', null, 'G4', null, 'A4!', null,
        'G4', null, 'E4', null, 'F4', null, 'D4', null,
        'C4!', null, 'E4', 'g4', 'A4!', null, 'G4', null,
        'F4', null, 'E4', 'd4', 'C4', null, null, null
      ]
    },
    9: {
      // Row 2 (7/8 — F): 7 lead notes (C4..B4) — energetic Carbon boost
      drums: ROW1_DRUMS,
      lead: [
        'C4!', null, 'E4', 'g4', 'A4', null, 'B4!', null,
        'A4', null, 'G4', 'f4', 'E4', null, 'D4', null,
        'E4!', null, 'G4', null, 'B4!', null, 'A4', 'g4',
        'F4', null, 'E4', 'd4', 'C4', null, null, null
      ]
    },
    10: {
      // Row 2 (8/8 — Noble Gas Ne): Full 8-note C-major octave (C4..C5) — Row 2 complete!
      drums: [
        'K', null, null, null, 'H', null, 'h', null,
        'K', null, 'k', null, 'H', null, null, 'h'
      ],
      lead: [
        'C4!', null, 'E4', null, 'G4', null, 'C5!', null,
        'B4', null, 'A4', null, 'G4', null, 'E4', null,
        'F4!', null, 'A4', null, 'G4', 'e4', 'C5!', null,
        'B4', 'a4', 'G4', 'f4', 'E4', null, 'C4', null
      ]
    },
    11: {
      // Row 3 (1/8 — Na): Voice 3 Plucked Bass enters with 1 note (C3) over Row 1 + Row 2
      drums: ROW1_DRUMS,
      lead: [
        'C4!', null, 'G4', null, 'A4', null, 'C5!', null,
        'B4', null, 'G4', null, 'E4', null, 'D4', null,
        'E4!', null, 'A4', null, 'C5!', null, 'A4', null,
        'G4', null, 'F4', 'e4', 'D4', null, 'C4', null
      ],
      bass: [
        'C3!', null, null, 'c3', null, 'C3', null, null,
        'C3!', null, 'c3', null, 'C3', null, null, null
      ]
    },
    12: {
      // Row 3 (2/8 — Mg): Voice 3 Bass expands to 2 notes (C3, G2) — Magnesium finale
      drums: ROW1_DRUMS,
      lead: [
        'C4!', 'e4', 'G4', null, 'C5!', null, 'B4', 'a4',
        'G4', null, 'E4', 'g4', 'A4', null, 'G4', null,
        'F4!', 'a4', 'C5!', null, 'B4', null, 'A4', 'g4',
        'E4', null, 'D4', 'e4', 'C4', null, null, null
      ],
      bass: [
        'C3!', null, 'c3', null, 'C3', null, 'c3', null,
        'G2!', null, 'g2', null, 'G2', null, 'g2', null
      ]
    },
    13: {
      // Row 3 (3/8 — Al): Voice 3 Bass expands to 3 notes (C3, G2, A2) — Aluminum Express
      drums: ROW1_DRUMS,
      lead: [
        'E4!', null, 'G4', null, 'C5!', null, 'B4', null,
        'A4', null, 'G4', 'e4', 'G4', null, 'E4', null,
        'A4!', null, 'C5', null, 'B4', 'a4', 'G4', null,
        'F4', null, 'E4', 'd4', 'C4', null, null, null
      ],
      bass: [
        'C3!', null, 'c3', null, 'C3', null, null, null,
        'G2!', null, 'g2', null, 'G2', null, null, null,
        'A2!', null, 'a2', null, 'A2', null, null, null,
        'G2!', null, 'g2', null, 'C3', null, null, null
      ]
    },
    14: {
      // Row 3 (4/8 — Si): Voice 3 Bass expands to 4 notes (C3, G2, A2, F2) — Silicon Shadows
      drums: ROW1_DRUMS,
      lead: [
        'C4!', null, 'E4', null, 'G4', null, 'B4!', null,
        'A4', null, 'G4', 'e4', 'D4', null, 'E4', null,
        'F4!', null, 'A4', null, 'C5!', null, 'B4', 'a4',
        'G4', null, 'E4', 'd4', 'C4', null, null, null
      ],
      bass: [
        'C3!', null, 'c3', null, 'C3', null, null, null,
        'G2!', null, 'g2', null, 'G2', null, null, null,
        'A2!', null, 'a2', null, 'A2', null, null, null,
        'F2!', null, 'f2', null, 'G2', null, null, null
      ]
    },
    15: {
      // Row 3 (5/8 — P): Voice 3 Bass expands to 5 notes (C3, G2, A2, F2, D3) — Phosphorus Spiral
      drums: ROW1_DRUMS,
      lead: [
        'G4!', null, 'A4', null, 'C5!', null, 'A4', null,
        'G4', null, 'E4', 'g4', 'A4', null, 'G4', null,
        'F4!', null, 'A4', 'g4', 'F4', null, 'D4', null,
        'E4', null, 'G4', 'f4', 'E4', null, 'C4', null
      ],
      bass: [
        'C3!', null, 'c3', null, 'C3', null, null, null,
        'A2!', null, 'a2', null, 'A2', null, null, null,
        'F2!', null, 'f2', null, 'D3!', null, 'd3', null,
        'G2!', null, 'g2', null, 'G2', null, null, null
      ]
    },
    16: {
      // Row 3 (6/8 — S): Voice 3 Bass expands to 6 notes (C3, G2, A2, F2, D3, E3) — Sulfur Mines
      drums: ROW1_DRUMS,
      lead: [
        'E4!', null, 'D4', null, 'C4', null, 'E4', null,
        'G4!', null, 'F4', 'e4', 'D4', null, 'E4', null,
        'A4!', null, 'G4', null, 'F4', null, 'E4', 'd4',
        'E4', null, 'G4', null, 'C4', null, null, null
      ],
      bass: [
        'C3!', null, 'c3', null, 'E3!', null, 'e3', null,
        'A2!', null, 'a2', null, 'G2', null, null, null,
        'F2!', null, 'f2', null, 'D3!', null, 'd3', null,
        'G2!', null, 'g2', null, 'C3', null, null, null
      ]
    },
    17: {
      // Row 3 (7/8 — Cl): Voice 3 Bass expands to 7 notes (C3, G2, A2, F2, D3, E3, B2) — Chlorine Pool
      drums: ROW1_DRUMS,
      lead: [
        'C4!', null, 'E4', 'g4', 'B4!', null, 'G4', null,
        'A4', null, 'G4', 'e4', 'F4', null, 'E4', null,
        'D4!', null, 'F4', null, 'A4!', null, 'C5', 'b4',
        'A4', null, 'G4', 'f4', 'E4', null, 'C4', null
      ],
      bass: [
        'C3!', null, 'c3', null, 'B2!', null, 'b2', null,
        'A2!', null, 'a2', null, 'E3', null, null, null,
        'F2!', null, 'f2', null, 'D3!', null, 'd3', null,
        'G2!', null, 'g2', null, 'C3', null, null, null
      ]
    },
    18: {
      // Row 3 (8/8 — Ar): Voice 3 Bass completes all 8 tones (C3, G2, A2, F2, D3, E3, B2, F3) — Argon Shadows
      drums: ROW1_DRUMS,
      lead: [
        'G4!', null, 'E4', 'g4', 'C5!', null, 'B4', 'a4',
        'G4', null, 'A4', 'b4', 'C5!', null, 'G4', null,
        'F4!', null, 'A4', 'c5', 'B4', null, 'G4', 'e4',
        'D4', null, 'E4', 'g4', 'C4!', null, null, null
      ],
      bass: [
        'C3!', null, 'e3', null, 'B2!', null, 'g2', null,
        'A2!', null, 'c3', null, 'E3!', null, 'd3', null,
        'F3!', null, 'f2', null, 'D3!', null, 'a2', null,
        'G2!', null, 'b2', null, 'C3!', null, null, null
      ]
    },
    19: {
      // Row 4 / Shell 4 (1/18 — K): 64-step A-B; Pad note 1/18 (C4) — Demolition Order
      drums: ROW1_DRUMS,
      lead: [
        // Phrase A (bars 1-4)
        'E4!', null, 'G4', 'a4', 'C5!', null, 'G4', null,
        'A4', null, 'G4', 'e4', 'D4', null, 'E4', null,
        'C4!', null, 'E4', 'g4', 'A4!', null, 'G4', 'e4',
        'F4', null, 'E4', 'd4', 'E4', null, null, null,
        // Phrase B (bars 5-8 — melodic lift & cadence)
        'G4!', null, 'A4', 'b4', 'C5!', null, 'D5', 'c5',
        'E5!', null, 'D5', 'c5', 'A4', null, 'G4', null,
        'A4!', null, 'C5', 'a4', 'G4!', null, 'E4', 'g4',
        'F4', null, 'D4', 'e4', 'C4!', null, null, null
      ],
      bass: [
        'C3!', null, 'c3', null, 'E3!', null, 'e3', null,
        'A2!', null, 'a2', null, 'G2', null, 'd3', null,
        'F2!', null, 'f2', null, 'D3!', null, 'b2', null,
        'G2!', null, 'g2', null, 'G2', null, 'b2', null,
        'C3!', null, 'g2', null, 'E3!', null, 'c3', null,
        'A2!', null, 'e3', null, 'G2!', null, 'd3', null,
        'F2!', null, 'c3', null, 'E3!', null, 'g2', null,
        'D3!', null, 'g2', null, 'C3!', null, null, null
      ],
      pad: [
        ['C4'], null, null, null, null, null, null, null,
        null, null, null, null, null, null, null, null,
        ['C4'], null, null, null, null, null, null, null,
        null, null, null, null, null, null, null, null,
        ['C4'], null, null, null, null, null, null, null,
        null, null, null, null, null, null, null, null,
        ['C4'], null, null, null, null, null, null, null,
        null, null, null, null, null, null, null, null
      ]
    },
    20: {
      // Row 4 / Shell 4 (2/18 — Ca): 64-step A-B; Pad notes 2/18 (C4, G4 — open 5th!) — Remote Purify
      drums: ROW1_DRUMS,
      lead: [
        // Phrase A (bars 1-4)
        'G4!', null, 'E4', 'g4', 'A4!', null, 'C5', null,
        'B4', null, 'A4', 'g4', 'E4', null, 'D4', null,
        'E4!', null, 'G4', 'a4', 'C5!', null, 'A4', 'g4',
        'E4', null, 'D4', 'e4', 'G4', null, null, null,
        // Phrase B (bars 5-8 — shimmering upper-register answer)
        'C5!', null, 'D5', 'c5', 'E5!', null, 'C5', null,
        'A4!', null, 'C5', 'b4', 'A4', null, 'G4', null,
        'E4!', null, 'A4', 'c5', 'D5!', null, 'C5', 'a4',
        'G4', null, 'E4', 'd4', 'C4!', null, null, null
      ],
      bass: [
        'C3!', null, 'g2', null, 'A2!', null, 'e3', null,
        'F2!', null, 'c3', null, 'G2!', null, 'd3', null,
        'C3!', null, 'e3', null, 'A2!', null, 'c3', null,
        'F2!', null, 'g2', null, 'G2', null, 'b2', null,
        'C3!', null, 'e3', null, 'C3!', null, 'g2', null,
        'A2!', null, 'e3', null, 'A2!', null, 'c3', null,
        'F2!', null, 'a2', null, 'D3!', null, 'f2', null,
        'G2!', null, 'd3', null, 'C3!', null, null, null
      ],
      pad: [
        ['C4', 'G4'], null, null, null, null, null, null, null,
        ['C4'], null, null, null, null, null, null, null,
        ['C4', 'G4'], null, null, null, null, null, null, null,
        ['G4'], null, null, null, null, null, null, null,
        ['C4', 'G4'], null, null, null, null, null, null, null,
        ['C4'], null, null, null, null, null, null, null,
        ['G4'], null, null, null, null, null, null, null,
        ['C4', 'G4'], null, null, null, null, null, null, null
      ]
    },
    21: {
      // Row 4 / Shell 4 (3/18 — Sc): 64-step A-B; Pad notes 3/18 (+E4 -> first full C major triad!) — Scandium Dispatch
      drums: ROW1_DRUMS,
      lead: [
        // Phrase A (bars 1-4)
        'C5!', null, 'B4', 'a4', 'G4!', null, 'E4', 'g4',
        'A4!', null, 'C5', 'b4', 'A4', null, 'G4', null,
        'F4!', null, 'A4', 'c5', 'B4!', null, 'G4', 'e4',
        'D4', null, 'F4', 'e4', 'G4', null, null, null,
        // Phrase B (bars 5-8 — upbeat factory stride)
        'E5!', null, 'D5', 'c5', 'A4!', null, 'C5', null,
        'D5!', null, 'C5', 'a4', 'G4', null, 'E4', 'g4',
        'A4!', null, 'F4', 'a4', 'C5!', null, 'A4', 'g4',
        'E4', null, 'D4', 'e4', 'C4!', null, null, null
      ],
      bass: [
        'C3!', null, 'e3', null, 'A2!', null, 'c3', null,
        'F2!', null, 'a2', null, 'G2!', null, 'b2', null,
        'C3!', null, 'g2', null, 'F2!', null, 'c3', null,
        'D3!', null, 'g2', null, 'G2', null, 'd3', null,
        'C3!', null, 'g2', null, 'A2!', null, 'e3', null,
        'F2!', null, 'c3', null, 'C3!', null, 'g2', null,
        'F2!', null, 'a2', null, 'A2!', null, 'e3', null,
        'D3!', null, 'g2', null, 'C3!', null, null, null
      ],
      pad: [
        ['C4', 'E4', 'G4'], null, null, null, null, null, null, null,
        ['C4', 'E4'], null, null, null, null, null, null, null,
        ['E4', 'G4'], null, null, null, null, null, null, null,
        ['C4', 'G4'], null, null, null, null, null, null, null,
        ['C4', 'E4', 'G4'], null, null, null, null, null, null, null,
        ['C4', 'E4'], null, null, null, null, null, null, null,
        ['E4', 'G4'], null, null, null, null, null, null, null,
        ['C4', 'E4', 'G4'], null, null, null, null, null, null, null
      ]
    },
    22: {
      // Row 4 / Shell 4 (4/18 — Ti): 64-step A-B; Pad notes 4/18 (+A3 -> unlocks A minor!) — Blast in the Dark
      drums: ROW1_DRUMS,
      lead: [
        // Phrase A (bars 1-4)
        'E4!', null, 'G4', 'b4', 'C5!', null, 'A4', null,
        'G4', null, 'E4', 'g4', 'A4!', null, 'E4', null,
        'F4!', null, 'A4', 'c5', 'B4', null, 'G4', 'd4',
        'E4', null, 'G4', 'a4', 'B4', null, null, null,
        // Phrase B (bars 5-8 — mysterious Am lift resolving bright)
        'A4!', null, 'C5', 'e5', 'D5!', null, 'C5', 'b4',
        'A4!', null, 'G4', 'e4', 'F4', null, 'A4', null,
        'G4!', null, 'B4', 'd5', 'C5!', null, 'A4', 'g4',
        'E4', null, 'D4', 'g4', 'C5!', null, null, null
      ],
      bass: [
        'C3!', null, 'g2', null, 'A2!', null, 'e3', null,
        'F2!', null, 'c3', null, 'A2!', null, 'e2', null,
        'F2!', null, 'a2', null, 'G2!', null, 'd3', null,
        'G2!', null, 'b2', null, 'G2', null, 'd3', null,
        'A2!', null, 'e3', null, 'A2!', null, 'c3', null,
        'F2!', null, 'c3', null, 'F2!', null, 'a2', null,
        'G2!', null, 'd3', null, 'G2!', null, 'b2', null,
        'G2!', null, 'd3', null, 'C3!', null, null, null
      ],
      pad: [
        ['C4', 'E4', 'G4'], null, null, null, null, null, null, null,
        ['A3', 'C4', 'E4'], null, null, null, null, null, null, null,
        ['A3', 'C4'], null, null, null, null, null, null, null,
        ['C4', 'G4'], null, null, null, null, null, null, null,
        ['A3', 'C4', 'E4'], null, null, null, null, null, null, null,
        ['A3', 'E4', 'G4'], null, null, null, null, null, null, null,
        ['C4', 'E4', 'G4'], null, null, null, null, null, null, null,
        ['C4', 'E4', 'G4'], null, null, null, null, null, null, null
      ]
    },
    23: {
      // Row 4 / Shell 4 (5/18 — V): 64-step A-B; Pad notes 5/18 (+F3 -> unlocks F major!) — Bulldozer Shift
      drums: ROW1_DRUMS,
      lead: [
        // Phrase A (bars 1-4)
        'G4!', null, 'A4', 'g4', 'E4!', null, 'C4', 'e4',
        'G4!', null, 'B4', 'a4', 'G4', null, 'E4', null,
        'A4!', null, 'C5', 'b4', 'A4!', null, 'F4', 'a4',
        'G4', null, 'B4', 'd4', 'G4', null, null, null,
        // Phrase B (bars 5-8 — playful bridge)
        'B4!', null, 'G4', 'b4', 'E5!', null, 'D5', 'b4',
        'C5!', null, 'A4', 'c5', 'D5', null, 'C5', null,
        'E5!', null, 'C5', 'a4', 'B4!', null, 'G4', 'b4',
        'A4', null, 'G4', 'd4', 'C5!', null, null, null
      ],
      bass: [
        'C3!', null, 'e3', null, 'A2!', null, 'c3', null,
        'E3!', null, 'b2', null, 'E2', null, 'g2', null,
        'F2!', null, 'a2', null, 'D3!', null, 'f2', null,
        'G2!', null, 'b2', null, 'G2', null, 'd3', null,
        'E2!', null, 'b2', null, 'E3!', null, 'g2', null,
        'F2!', null, 'c3', null, 'F2!', null, 'a2', null,
        'A2!', null, 'e3', null, 'G2!', null, 'd3', null,
        'G2!', null, 'b2', null, 'C3!', null, null, null
      ],
      pad: [
        ['C4', 'E4', 'G4'], null, null, null, ['A3', 'C4', 'E4'], null, null, null,
        ['C4', 'E4', 'G4'], null, null, null, null, null, null, null,
        ['F3', 'A3', 'C4'], null, null, null, null, null, null, null,
        ['C4', 'G4'], null, null, null, null, null, null, null,
        ['A3', 'C4', 'E4'], null, null, null, null, null, null, null,
        ['F3', 'A3', 'C4'], null, null, null, null, null, null, null,
        ['A3', 'C4', 'E4'], null, null, null, ['F3', 'C4', 'G4'], null, null, null,
        ['C4', 'E4', 'G4'], null, null, null, null, null, null, null
      ]
    },
    24: {
      // Row 4 / Shell 4 (6/18 — Cr): 64-step A-B; Pad notes 6/18 (+D4 -> unlocks Dm & Cadd9!) — Carbon Loop
      drums: ROW1_DRUMS,
      lead: [
        // Phrase A (bars 1-4 — spinning carousel motif)
        'C5!', null, 'G4', 'e4', 'G4!', null, 'A4', 'b4',
        'C5!', null, 'E5', 'd5', 'C5', null, 'A4', null,
        'F4!', null, 'A4', 'c5', 'D5!', null, 'C5', 'a4',
        'G4!', null, 'B4', 'a4', 'G4', null, null, null,
        // Phrase B (bars 5-8 — soaring loop answer & turnaround)
        'E5!', null, 'D5', 'c5', 'B4!', null, 'G4', 'b4',
        'C5!', null, 'A4', 'f4', 'A4', null, 'D5', null,
        'C5!', null, 'A4', 'c5', 'B4!', null, 'G4', 'd4',
        'E4', null, 'G4', 'b4', 'C5!', null, null, null
      ],
      bass: [
        'C3!', null, 'g2', null, 'E3!', null, 'c3', null,
        'A2!', null, 'e3', null, 'A2!', null, 'c3', null,
        'F2!', null, 'c3', null, 'D3!', null, 'a2', null,
        'G2!', null, 'd3', null, 'G2!', null, 'b2', null,
        'E2!', null, 'b2', null, 'E3!', null, 'g2', null,
        'F2!', null, 'a2', null, 'D3!', null, 'f2', null,
        'A2!', null, 'e3', null, 'G2!', null, 'd3', null,
        'G2!', null, 'b2', null, 'C3!', null, null, null
      ],
      pad: [
        ['C4', 'E4', 'G4'], null, null, null, null, null, null, null,
        ['A3', 'C4', 'E4'], null, null, null, null, null, null, null,
        ['F3', 'A3', 'C4'], null, null, null, ['F3', 'A3', 'D4'], null, null, null,
        ['D4', 'G4'], null, null, null, null, null, null, null,
        ['C4', 'D4', 'G4'], null, null, null, null, null, null, null,
        ['F3', 'A3', 'C4'], null, null, null, ['F3', 'A3', 'D4'], null, null, null,
        ['A3', 'C4', 'E4'], null, null, null, ['D4', 'G4'], null, null, null,
        ['C4', 'E4', 'G4'], null, null, null, null, null, null, null
      ]
    },
    25: {
      // Row 4 / Shell 4 (7/18 — Mn): 64-step A-B; Pad notes 7/18 (+B3 -> unlocks Em & Cmaj7!) — Elemental River
      drums: ROW1_DRUMS,
      lead: [
        // Phrase A (bars 1-4 — sunny floating melody)
        'E4!', null, 'G4', 'c5', 'A4!', null, 'G4', null,
        'E4', null, 'G4', 'a4', 'C5!', null, 'B4', 'a4',
        'G4!', null, 'E4', 'd4', 'F4!', null, 'A4', 'g4',
        'E4', null, 'D4', 'e4', 'G4', null, null, null,
        // Phrase B (bars 5-8 — playful ripple climb & bright resolution)
        'C5!', null, 'B4', 'c5', 'D5!', null, 'E5', 'd5',
        'C5!', null, 'A4', 'g4', 'A4', null, 'C5', null,
        'B4!', null, 'G4', 'a4', 'B4!', null, 'D5', 'c5',
        'A4', null, 'G4', 'e4', 'C5!', null, null, null
      ],
      bass: [
        'C3!', null, 'g2', null, 'A2!', null, 'e3', null,
        'C3!', null, 'e3', null, 'F2!', null, 'c3', null,
        'E2!', null, 'b2', null, 'D3!', null, 'a2', null,
        'G2!', null, 'd3', null, 'G2!', null, 'b2', null,
        'C3!', null, 'e3', null, 'G2!', null, 'b2', null,
        'A2!', null, 'e3', null, 'F2!', null, 'c3', null,
        'G2!', null, 'd3', null, 'B2!', null, 'g2', null,
        'F2!', null, 'g2', null, 'C3!', null, null, null
      ],
      pad: [
        ['C4', 'E4', 'G4'], null, null, null, ['A3', 'C4', 'E4'], null, null, null,
        ['B3', 'C4', 'E4', 'G4'], null, null, null, ['F3', 'A3', 'C4'], null, null, null,
        ['B3', 'E4', 'G4'], null, null, null, ['F3', 'A3', 'D4'], null, null, null,
        ['B3', 'D4', 'G4'], null, null, null, null, null, null, null,
        ['C4', 'E4', 'G4'], null, null, null, ['B3', 'D4', 'G4'], null, null, null,
        ['A3', 'C4', 'E4'], null, null, null, ['F3', 'A3', 'C4'], null, null, null,
        ['B3', 'E4', 'G4'], null, null, null, ['B3', 'D4', 'G4'], null, null, null,
        ['C4', 'E4', 'G4'], null, null, null, null, null, null, null
      ]
    },
    26: {
      // Row 4 / Shell 4 (8/18 — Fe): 64-step A-B; Pad notes 8/18 (+G3 -> full root-position G major!) — Magnetic Pull
      drums: ROW1_DRUMS,
      lead: [
        // Phrase A (bars 1-4 — punchy metallic groove)
        'C5!', null, 'G4', 'c5', 'E5!', null, 'D5', 'c5',
        'A4!', null, 'C5', 'a4', 'G4', null, 'E4', null,
        'F4!', null, 'A4', 'c5', 'D5!', null, 'B4', 'g4',
        'E4', null, 'G4', 'b4', 'G4', null, null, null,
        // Phrase B (bars 5-8 — soaring magnetic pull & turnaround)
        'A4!', null, 'E5', 'd5', 'C5!', null, 'B4', 'a4',
        'G4!', null, 'B4', 'd5', 'E5', null, 'C5', null,
        'F4!', null, 'A4', 'd5', 'C5!', null, 'B4', 'a4',
        'G4', null, 'B4', 'd5', 'C5!', null, null, null
      ],
      bass: [
        'C3!', null, 'g2', null, 'E3!', null, 'c3', null,
        'A2!', null, 'e3', null, 'E2!', null, 'b2', null,
        'F2!', null, 'c3', null, 'D3!', null, 'a2', null,
        'G2!', null, 'd3', null, 'G2!', null, 'b2', null,
        'A2!', null, 'e3', null, 'F2!', null, 'c3', null,
        'E2!', null, 'b2', null, 'C3!', null, 'g2', null,
        'D3!', null, 'a2', null, 'F2!', null, 'c3', null,
        'G2!', null, 'b2', null, 'C3!', null, null, null
      ],
      pad: [
        ['C4', 'E4', 'G4'], null, null, null, ['G3', 'B3', 'E4'], null, null, null,
        ['A3', 'C4', 'E4'], null, null, null, ['B3', 'E4', 'G4'], null, null, null,
        ['F3', 'A3', 'C4'], null, null, null, ['F3', 'A3', 'D4'], null, null, null,
        ['G3', 'B3', 'D4'], null, null, null, null, null, null, null,
        ['A3', 'C4', 'E4'], null, null, null, ['F3', 'A3', 'C4'], null, null, null,
        ['G3', 'B3', 'E4'], null, null, null, ['C4', 'E4', 'G4'], null, null, null,
        ['F3', 'A3', 'D4'], null, null, null, ['F3', 'A3', 'C4'], null, null, null,
        ['G3', 'B3', 'D4'], null, null, null, ['C4', 'E4', 'G4'], null, null, null
      ]
    },
    27: {
      // Row 4 / Shell 4 (9/18 — Co): 64-step A-B; Pad notes 9/18 (+F4 -> unlocks G7 & F6/Dm7 upper voicing!) — Round Trip
      drums: ROW1_DRUMS,
      lead: [
        // Phrase A (bars 1-4 — crisp back-and-forth shuttle motif)
        'G4!', null, 'C5', 'b4', 'A4!', null, 'G4', 'e4',
        'F4!', null, 'A4', 'g4', 'E4', null, 'G4', null,
        'D4!', null, 'F4', 'a4', 'G4!', null, 'B4', 'a4',
        'G4', null, 'E4', 'd4', 'G4', null, null, null,
        // Phrase B (bars 5-8 — return-belt lift & bright cadence)
        'C5!', null, 'E5', 'd5', 'C5!', null, 'A4', 'c5',
        'B4!', null, 'D5', 'c5', 'B4', null, 'G4', null,
        'A4!', null, 'C5', 'a4', 'B4!', null, 'G4', 'f4',
        'E4', null, 'D4', 'e4', 'C5!', null, null, null
      ],
      bass: [
        'C3!', null, 'g2', null, 'A2!', null, 'e3', null,
        'F2!', null, 'c3', null, 'C3!', null, 'g2', null,
        'D3!', null, 'a2', null, 'G2!', null, 'd3', null,
        'G2!', null, 'b2', null, 'G2!', null, 'd3', null,
        'C3!', null, 'e3', null, 'F2!', null, 'a2', null,
        'G2!', null, 'd3', null, 'E2!', null, 'b2', null,
        'F2!', null, 'c3', null, 'G2!', null, 'd3', null,
        'G2!', null, 'b2', null, 'C3!', null, null, null
      ],
      pad: [
        ['C4', 'E4', 'G4'], null, null, null, ['A3', 'C4', 'E4'], null, null, null,
        ['F3', 'A3', 'C4', 'F4'], null, null, null, ['C4', 'E4', 'G4'], null, null, null,
        ['F3', 'A3', 'D4', 'F4'], null, null, null, ['G3', 'B3', 'D4', 'F4'], null, null, null,
        ['G3', 'B3', 'D4'], null, null, null, null, null, null, null,
        ['C4', 'E4', 'G4'], null, null, null, ['F3', 'A3', 'C4', 'F4'], null, null, null,
        ['G3', 'B3', 'D4', 'F4'], null, null, null, ['G3', 'B3', 'E4'], null, null, null,
        ['F3', 'A3', 'C4'], null, null, null, ['G3', 'B3', 'D4', 'F4'], null, null, null,
        ['C4', 'E4', 'G4'], null, null, null, null, null, null, null
      ]
    },
    28: {
      // Row 4 / Shell 4 (10/18 — Ni): 64-step A-B; Pad notes 10/18 (+A4 -> unlocks soaring Fmaj7/Am upper voicings!) — Twin Portals
      drums: ROW1_DRUMS,
      lead: [
        // Phrase A (bars 1-4 — rhythmic dual-bot call & response)
        'E4!', null, 'G4', 'c5', 'B4!', null, 'G4', 'e4',
        'A4!', null, 'C5', 'b4', 'A4', null, 'E4', null,
        'F4!', null, 'A4', 'c5', 'D5!', null, 'C5', 'a4',
        'B4!', null, 'G4', 'a4', 'G4', null, null, null,
        // Phrase B (bars 5-8 — portal warp lift & bright cadence)
        'C5!', null, 'D5', 'e5', 'C5!', null, 'A4', 'c5',
        'B4!', null, 'G4', 'b4', 'D5', null, 'B4', null,
        'A4!', null, 'C5', 'e5', 'D5!', null, 'B4', 'g4',
        'E4', null, 'G4', 'b4', 'C5!', null, null, null
      ],
      bass: [
        'C3!', null, 'g2', null, 'E3!', null, 'b2', null,
        'A2!', null, 'e3', null, 'A2!', null, 'c3', null,
        'F2!', null, 'c3', null, 'D3!', null, 'a2', null,
        'G2!', null, 'd3', null, 'G2!', null, 'b2', null,
        'C3!', null, 'e3', null, 'A2!', null, 'e3', null,
        'G2!', null, 'd3', null, 'E2!', null, 'b2', null,
        'F2!', null, 'c3', null, 'G2!', null, 'd3', null,
        'G2!', null, 'b2', null, 'C3!', null, null, null
      ],
      pad: [
        ['C4', 'E4', 'G4'], null, null, null, ['G3', 'B3', 'E4'], null, null, null,
        ['A3', 'C4', 'E4', 'A4'], null, null, null, ['A3', 'E4', 'A4'], null, null, null,
        ['F3', 'A3', 'C4', 'F4'], null, null, null, ['F3', 'A3', 'D4', 'A4'], null, null, null,
        ['G3', 'B3', 'D4', 'F4'], null, null, null, null, null, null, null,
        ['C4', 'E4', 'G4'], null, null, null, ['A3', 'C4', 'E4', 'A4'], null, null, null,
        ['G3', 'B3', 'D4'], null, null, null, ['G3', 'B3', 'E4'], null, null, null,
        ['F3', 'A3', 'C4', 'A4'], null, null, null, ['G3', 'B3', 'D4', 'F4'], null, null, null,
        ['C4', 'E4', 'G4'], null, null, null, null, null, null, null
      ]
    },
    29: {
      // Row 4 / Shell 4 (11/18 — Cu): 64-step A-B; Pad notes 11/18 (+C5 -> sparkling full-octave C & Am7 voicings!) — Copper Circuit
      drums: ROW1_DRUMS,
      lead: [
        // Phrase A (bars 1-4 — crisp electric shuttle pulse)
        'C4!', null, 'E4', 'g4', 'C5!', null, 'A4', 'g4',
        'E4!', null, 'G4', 'a4', 'G4', null, 'E4', null,
        'F4!', null, 'A4', 'c5', 'B4!', null, 'G4', 'a4',
        'G4', null, 'E4', 'd4', 'E4', null, null, null,
        // Phrase B (bars 5-8 — glowing circuit lift & warm return)
        'A4!', null, 'C5', 'e5', 'D5!', null, 'C5', 'a4',
        'G4!', null, 'B4', 'd5', 'C5', null, 'G4', null,
        'F4!', null, 'A4', 'c5', 'E5!', null, 'D5', 'b4',
        'C5', null, 'G4', 'e4', 'C5!', null, null, null
      ],
      bass: [
        'C3!', null, 'g2', null, 'C3!', null, 'e3', null,
        'A2!', null, 'e3', null, 'E2!', null, 'b2', null,
        'F2!', null, 'c3', null, 'G2!', null, 'd3', null,
        'C3!', null, 'g2', null, 'G2', null, 'b2', null,
        'A2!', null, 'e3', null, 'D3!', null, 'a2', null,
        'G2!', null, 'd3', null, 'E3!', null, 'b2', null,
        'F2!', null, 'c3', null, 'G2!', null, 'd3', null,
        'G2!', null, 'b2', null, 'C3!', null, null, null
      ],
      pad: [
        ['C4', 'E4', 'G4', 'C5'], null, null, null, ['C4', 'G4', 'C5'], null, null, null,
        ['A3', 'C4', 'E4', 'A4'], null, null, null, ['G3', 'B3', 'E4'], null, null, null,
        ['F3', 'A3', 'C4', 'F4'], null, null, null, ['G3', 'B3', 'D4', 'F4'], null, null, null,
        ['C4', 'E4', 'G4', 'C5'], null, null, null, null, null, null, null,
        ['A3', 'C4', 'E4', 'C5'], null, null, null, ['F3', 'A3', 'D4', 'A4'], null, null, null,
        ['G3', 'B3', 'D4', 'G4'], null, null, null, ['C4', 'E4', 'G4', 'C5'], null, null, null,
        ['F3', 'A3', 'C4', 'A4'], null, null, null, ['G3', 'B3', 'D4', 'F4'], null, null, null,
        ['C4', 'E4', 'G4', 'C5'], null, null, null, null, null, null, null
      ]
    },
    cutscene: {
      // Cozy, melody-free museum-lab ambient pad wash (distinct from puzzle tracks)
      bpm: 76,
      pad: [
        ['C4', 'E4', 'G4'], null, null, null, null, null, null, null,
        ['A3', 'C4', 'E4'], null, null, null, null, null, null, null,
        ['F3', 'A3', 'C4'], null, null, null, null, null, null, null,
        ['G3', 'B3', 'D4'], null, null, null, null, null, null, null
      ]
    }
  };

  function parseStep(token) {
    if (!token) return null;
    const accent = token.endsWith('!');
    const raw = accent ? token.slice(0, -1) : token;
    const soft = raw[0] === raw[0].toLowerCase();
    const freq = NOTE[raw.toUpperCase()];
    if (!freq) return null;
    return { freq, accent, soft };
  }

  // Handles Web Audio sound effects and progressive procedural background music.
  class SoundFX {
    constructor() {
      this.enabled = true;
      this.ctx = null;
      this.unlocked = false;
      this.musicTrack = null;
      this.musicTimer = null;
      this.musicStep = 0;
      this.nextNoteTime = 0;
      this.onStateChange = null;

      // Unlock / resume Web Audio on user gestures (required on iOS Safari and after app switches)
      const gestureUnlock = () => this.unlock();
      window.addEventListener('touchstart', gestureUnlock, { passive: true });
      window.addEventListener('pointerdown', gestureUnlock, { passive: true });
      window.addEventListener('keydown', gestureUnlock, { passive: true });

      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          this.pauseMusicLoop();
        } else if (this.enabled && this.musicTrack != null) {
          this.startMusicLoop();
        }
      });
    }

    isAudible() {
      if (!this.enabled) return false;
      if (this.ctx && this.ctx.state !== 'running') return false;
      return true;
    }

    setPlaybackSession() {
      try {
        if (navigator.audioSession && navigator.audioSession.type !== 'playback') {
          navigator.audioSession.type = 'playback';
        }
      } catch (_) {
        // Ignore on browsers without AudioSession API
      }
    }

    unlock() {
      if (!this.enabled) return;
      this.setPlaybackSession();
      const ctx = this.ensure();
      if (!ctx) return;
      if (ctx.state === 'suspended' || ctx.state === 'interrupted') {
        ctx.resume().catch(() => {});
      }
      if (!this.unlocked) {
        try {
          // Play a 1-sample silent HTML5 <audio> clip to switch iOS Safari's
          // audio session to playback (same effect as unmuting a video element).
          const silentAudio = new Audio(
            'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'
          );
          silentAudio.setAttribute('playsinline', '');
          const p = silentAudio.play();
          if (p && typeof p.catch === 'function') p.catch(() => {});

          const buf = ctx.createBuffer(1, 1, 22050);
          const src = ctx.createBufferSource();
          src.buffer = buf;
          src.connect(ctx.destination);
          src.start(0);
          this.unlocked = true;
        } catch (_) {
          // Ignore unlock buffer errors
        }
      }
    }

    ensure() {
      if (!this.enabled) return null;
      this.setPlaybackSession();
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
          this.ctx.onstatechange = () => {
            if (this.ctx && this.ctx.state !== 'running') {
              this.unlocked = false;
            }
            if (this.onStateChange) this.onStateChange();
          };
        }
      }
      if (this.ctx && (this.ctx.state === 'suspended' || this.ctx.state === 'interrupted')) {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    tone(freq, dur, type = 'sine', gain = 0.08, delay = 0) {
      const ctx = this.ensure();
      if (!ctx) return;
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(gain, now + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    }

    pickup(z) {
      this.tone(360 - z * 18, 0.09, 'triangle', 0.065);
      this.tone(480 - z * 18, 0.08, 'sine', 0.05, 0.04);
    }

    drop(z) {
      this.tone(180 - z * 10, 0.09, 'triangle', 0.06);
    }

    fuse(z, isNew) {
      const base = Math.min(560, 240 + z * 24);
      this.tone(base, 0.2, 'triangle', 0.045);
      this.tone(base * 1.25, 0.24, 'sine', 0.038, 0.045);
      if (isNew) {
        this.tone(base * 1.5, 0.3, 'sine', 0.04, 0.095);
        this.tone(base * 2, 0.36, 'triangle', 0.032, 0.16);
      }
    }

    blocked() {
      this.tone(165, 0.11, 'sawtooth', 0.04);
      this.tone(128, 0.12, 'sawtooth', 0.035, 0.06);
    }

    doorOpen() {
      [523.25, 659.25, 783.99, 1046.5].forEach((n, i) => this.tone(n, 0.35, 'triangle', 0.07, i * 0.08));
    }

    portal() {
      this.tone(320, 0.14, 'sine', 0.08, 0);
      this.tone(580, 0.16, 'triangle', 0.07, 0.04);
      this.tone(880, 0.22, 'sine', 0.06, 0.09);
    }

    win() {
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((n, i) => this.tone(n, 0.45, 'triangle', 0.08, i * 0.085));
    }

    setEnabled(enabled) {
      this.enabled = enabled;
      if (!enabled) {
        this.pauseMusicLoop();
      } else if (this.musicTrack != null) {
        this.startMusicLoop();
      }
    }

    scheduleLeadNote(ctx, time, info, stepDur) {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(info.freq, time);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(info.accent ? 1900 : 1450, time);

      const peak = info.accent ? 0.046 : info.soft ? 0.022 : 0.034;
      const dur = Math.min(0.42, stepDur * (info.accent ? 1.85 : 1.45));
      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.exponentialRampToValueAtTime(peak, time + 0.014);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + dur);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(time);
      osc.stop(time + dur + 0.03);
    }

    scheduleBassNote(ctx, time, info, stepDur) {
      // Warm sawtooth filtered around 760 Hz so upper harmonics stay clearly audible on phone/laptop speakers
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(info.freq, time);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(info.accent ? 860 : 620, time);

      const peak = info.accent ? 0.044 : info.soft ? 0.022 : 0.034;
      const dur = Math.min(0.32, stepDur * 1.45);
      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.exponentialRampToValueAtTime(peak, time + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + dur);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(time);
      osc.stop(time + dur + 0.03);
    }

    scheduleDrum(ctx, time, token) {
      if (token === 'K' || token === 'k') {
        const soft = token === 'k';
        // Single fixed-pitch warm kick + mid woodblock attack (only velocity varies between K and k)
        const body = ctx.createOscillator();
        const bodyGain = ctx.createGain();
        body.type = 'sine';
        body.frequency.setValueAtTime(185, time);
        body.frequency.exponentialRampToValueAtTime(62, time + 0.085);
        bodyGain.gain.setValueAtTime(0.0001, time);
        bodyGain.gain.exponentialRampToValueAtTime(soft ? 0.055 : 0.11, time + 0.005);
        bodyGain.gain.exponentialRampToValueAtTime(0.0001, time + 0.11);
        body.connect(bodyGain);
        bodyGain.connect(ctx.destination);
        body.start(time);
        body.stop(time + 0.13);

        const knock = ctx.createOscillator();
        const knockGain = ctx.createGain();
        knock.type = 'triangle';
        knock.frequency.setValueAtTime(380, time);
        knock.frequency.exponentialRampToValueAtTime(160, time + 0.03);
        knockGain.gain.setValueAtTime(0.0001, time);
        knockGain.gain.exponentialRampToValueAtTime(soft ? 0.024 : 0.048, time + 0.003);
        knockGain.gain.exponentialRampToValueAtTime(0.0001, time + 0.035);
        knock.connect(knockGain);
        knockGain.connect(ctx.destination);
        knock.start(time);
        knock.stop(time + 0.045);
      } else if (token === 'H' || token === 'h') {
        const accent = token === 'H';
        // Single fixed-pitch crisp woody rimshot/hat (only velocity varies between H and h)
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(1480, time);
        osc.frequency.exponentialRampToValueAtTime(680, time + 0.038);
        gain.gain.setValueAtTime(0.0001, time);
        gain.gain.exponentialRampToValueAtTime(accent ? 0.046 : 0.02, time + 0.003);
        gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.045);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(time);
        osc.stop(time + 0.055);
      }
    }

    schedulePadChord(ctx, time, noteNames, stepDur) {
      const dur = stepDur * 7.2;
      const peak = 0.026 / Math.sqrt(Math.max(1, noteNames.length));
      for (const name of noteNames) {
        const freq = NOTE[name];
        if (!freq) continue;
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, time);
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(900, time);
        gain.gain.setValueAtTime(0.0001, time);
        gain.gain.exponentialRampToValueAtTime(peak, time + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0001, time + dur);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        osc.start(time);
        osc.stop(time + dur + 0.05);
      }
    }

    tickMusicScheduler() {
      if (!this.enabled || document.hidden || this.musicTrack == null) return;
      const ctx = this.ctx;
      if (!ctx || ctx.state !== 'running') return;
      const numericCount = Object.keys(LEVEL_TRACKS).filter((k) => /^\d+$/.test(k)).length || 1;
      const track = LEVEL_TRACKS[this.musicTrack] || LEVEL_TRACKS[((this.musicTrack - 1) % numericCount) + 1];
      if (!track) return;

      const stepDur = 60 / (track.bpm || MUSIC_BPM) / 2; // eighth-note steps
      if (this.nextNoteTime < ctx.currentTime - 0.15) {
        this.nextNoteTime = ctx.currentTime + 0.04;
      }

      while (this.nextNoteTime < ctx.currentTime + 0.14) {
        const s = this.musicStep;
        if (track.drums) {
          const drumToken = track.drums[s % track.drums.length];
          if (drumToken) this.scheduleDrum(ctx, this.nextNoteTime, drumToken);
        }

        if (track.lead) {
          const leadToken = track.lead[s % track.lead.length];
          const leadInfo = parseStep(leadToken);
          if (leadInfo) this.scheduleLeadNote(ctx, this.nextNoteTime, leadInfo, stepDur);
        }

        if (track.bass) {
          const bassToken = track.bass[s % track.bass.length];
          const bassInfo = parseStep(bassToken);
          if (bassInfo) this.scheduleBassNote(ctx, this.nextNoteTime, bassInfo, stepDur);
        }

        if (track.pad) {
          const chord = track.pad[s % track.pad.length];
          if (chord) this.schedulePadChord(ctx, this.nextNoteTime, chord, stepDur);
        }

        this.nextNoteTime += stepDur;
        this.musicStep += 1;
      }
    }

    startMusicLoop() {
      if (this.musicTimer) return;
      if (this.ctx) this.nextNoteTime = this.ctx.currentTime + 0.06;
      this.musicTimer = setInterval(() => this.tickMusicScheduler(), 50);
    }

    pauseMusicLoop() {
      if (this.musicTimer) {
        clearInterval(this.musicTimer);
        this.musicTimer = null;
      }
    }

    talkBlip(excited = false) {
      if (!this.enabled) return;
      const ctx = this.ensure();
      if (!ctx || ctx.state !== 'running') return;
      const t = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const base = excited ? 350 : 255;
      const jitter = (Math.random() - 0.5) * 44;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(base + jitter, t);
      osc.frequency.exponentialRampToValueAtTime((base + jitter) * 0.86, t + 0.032);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(excited ? 0.045 : 0.032, t + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.036);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.042);
    }

    playMusic(trackId) {
      if (this.musicTrack === trackId && this.musicTimer) return;
      this.musicTrack = trackId;
      this.musicStep = 0;
      if (this.ctx) this.nextNoteTime = this.ctx.currentTime + 0.08;
      if (this.enabled && !document.hidden) {
        this.startMusicLoop();
      }
    }

    stopMusic() {
      this.musicTrack = null;
      this.pauseMusicLoop();
    }
  }

  EF.SoundFX = SoundFX;
})();
