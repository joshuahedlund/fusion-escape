(() => {
  'use strict';

  const EF = (window.EF = window.EF || {});

  const DEFAULT_WALL_RIGHT = EF.GRID_COLS - 3; // 10
  const DEFAULT_FLAG_COL = EF.GRID_COLS - 2;   // 11

  // Level schema:
  //   id, tableZ, title, capZ, allowPickup, spawn:{x,y}, flag:{x,y}, cols (optional)
  //   goals:[{z, count}]
  //   canisters:[{x, y, z, count}]              // Loader-gates (transform into OPEN → when full)
  //   batteries:[{x, y, z, powerId}]            // Optional sockets powering conveyors
  //   conveyors:[{x, y, dx, dy, powerId}]       // Optional directional belts
  //   walls:[{x, y}], pits:[{x, y}]
  //   blocks:[{x, y, z}]
  //   instruction: { title, body }              // Reserved for upcoming instructional modals
  EF.LEVELS = [
    {
      id: 1,
      tableZ: 1,
      title: 'First Light',
      capZ: 1,
      allowPickup: false,
      instruction: {
        kind: 'push-load',
        text: 'Push elements into the loader<br>to open the gate.'
      },
      spawn: { x: 1, y: 3 },
      flag: { x: DEFAULT_FLAG_COL, y: 3 },
      goals: [{ z: 1, count: 3 }],
      canisters: [
        { x: DEFAULT_WALL_RIGHT, y: 3, z: 1, count: 3 }
      ],
      walls: [
        { x: 1, y: 2 },
        { x: 2, y: 2 },
        { x: 1, y: 4 },
        { x: 2, y: 4 }
      ],
      pits: [],
      blocks: [
        { x: 4, y: 3, z: 1 },
        { x: 5, y: 2, z: 1 },
        { x: 7, y: 4, z: 1 }
      ]
    },
    {
      id: 2,
      tableZ: 2,
      title: 'Push to Fuse',
      capZ: 2,
      allowPickup: false,
      allowPickupOnDiscover: true,
      instruction: {
        kind: 'push-fuse',
        text: 'Push an element into another element<br>to fuse them.'
      },
      discoverInstruction: {
        kind: 'pickup-float',
        text: 'Press Space to pick up Helium — it makes you float!<br>Use this to cross the gap.'
      },
      spawn: { x: 1, y: 3 },
      flag: { x: DEFAULT_FLAG_COL, y: 3 },
      goals: [{ z: 2, count: 2 }],
      canisters: [
        { x: DEFAULT_WALL_RIGHT, y: 3, z: 2, count: 2 }
      ],
      walls: [
        { x: 1, y: 2 },
        { x: 2, y: 2 },
        { x: 1, y: 4 },
        { x: 2, y: 4 }
      ],
      pits: [
        { x: 6, y: 1 },
        { x: 6, y: 2 },
        { x: 6, y: 3 },
        { x: 6, y: 4 },
        { x: 6, y: 5 }
      ],
      blocks: [
        // Left side: push-fuse H + H -> He #1 to float across the gap
        { x: 3, y: 3, z: 1 },
        { x: 4, y: 3, z: 1 },
        // Right side: push-fuse a second H + H -> He #2 to finish loading the gate
        { x: 8, y: 2, z: 1 },
        { x: 8, y: 4, z: 1 }
      ]
    },
    {
      id: 3,
      tableZ: 3,
      title: 'Lifting Lab',
      capZ: 3,
      cols: 15,
      rows: 9,
      allowPickup: true,
      instruction: {
        kind: 'pickup-fuse',
        text: 'Press Space to pick up elements.<br>Drop one onto another to fuse them!'
      },
      discoverInstruction: {
        kind: 'conveyor',
        text: 'Load Lithium (Li) into the battery<br>to turn on the conveyor belt.'
      },
      spawn: { x: 8, y: 4 },
      flag: { x: 13, y: 4 },
      goals: [{ z: 3, count: 2 }],
      canisters: [
        { x: 12, y: 4, z: 3, count: 2 }
      ],
      batteries: [
        // Embedded in the vertical dividing wall directly touching the conveyor belt at (5,4)
        { x: 5, y: 3, z: 3, powerId: 'belt3' }
      ],
      conveyors: [
        // Straight horizontal conveyor belt delivering items past the vertical wall (x=5) into the Main Lab
        { x: 2, y: 4, dx: 1, dy: 0, powerId: 'belt3' },
        { x: 3, y: 4, dx: 1, dy: 0, powerId: 'belt3' },
        { x: 4, y: 4, dx: 1, dy: 0, powerId: 'belt3' },
        { x: 5, y: 4, dx: 1, dy: 0, powerId: 'belt3' }
      ],
      walls: [
        // Vertical dividing wall sealing the Left Supply Room (battery at (5,3), belt chute at (5,4))
        { x: 5, y: 1 }, { x: 5, y: 2 },
        { x: 5, y: 5 }, { x: 5, y: 6 }, { x: 5, y: 7 }
      ],
      pits: [],
      blocks: [
        // Main Lab corners: lift & fuse 3 H -> Li (3) to power the battery
        { x: 6, y: 1, z: 1 },
        { x: 11, y: 1, z: 1 },
        { x: 11, y: 7, z: 1 },
        // Left Supply Room: 2 Li (3) waiting on the straight belt -> dispense past the wall into Main Lab
        { x: 2, y: 4, z: 3 },
        { x: 4, y: 4, z: 3 }
      ]
    },
    {
      id: 4,
      tableZ: 4,
      title: 'Stepping Stones',
      capZ: 4,
      cols: 15,
      rows: 9,
      allowPickup: true,
      spawn: { x: 2, y: 4 },
      flag: { x: 13, y: 4 },
      goals: [{ z: 4, count: 1 }],
      canisters: [
        { x: 12, y: 4, z: 4, count: 1 }
      ],
      walls: [
        // Chasm pillars guiding the float path through the center stepping-stone island
        { x: 6, y: 1 }, { x: 6, y: 2 },
        { x: 6, y: 6 }, { x: 6, y: 7 }
      ],
      pits: [
        // Wide pit chasm (x=4..8, y=1..7) around the 3x3 Center Stepping-Stone Island (x=5..7, y=3..5)
        ...Array.from({ length: 7 }, (_, i) => ({ x: 4, y: i + 1 })),
        { x: 5, y: 1 }, { x: 5, y: 2 }, { x: 5, y: 6 }, { x: 5, y: 7 },
        { x: 7, y: 1 }, { x: 7, y: 2 }, { x: 7, y: 6 }, { x: 7, y: 7 },
        ...Array.from({ length: 7 }, (_, i) => ({ x: 8, y: i + 1 }))
      ],
      blocks: [
        // Left shore: fuse H + H -> He (2), then float across the islands to the right shore
        { x: 2, y: 2, z: 1 },
        { x: 2, y: 6, z: 1 },
        // Center island decoy: fusing He + H -> Li (3) here loses your float!
        { x: 6, y: 4, z: 1 },
        // Right shore: fuse with your He (2) -> Be (4)
        { x: 10, y: 2, z: 1 },
        { x: 10, y: 6, z: 1 }
      ]
    },
    {
      id: 5,
      tableZ: 5,
      title: 'Boron Wings',
      capZ: 5,
      cols: 17,
      rows: 13,
      allowPickup: true,
      instruction: {
        kind: 'conveyor-ride',
        text: 'You can ride on conveyor belts too!'
      },
      spawn: { x: 3, y: 7 },
      flag: { x: 15, y: 7 },
      goals: [{ z: 5, count: 1 }],
      canisters: [
        { x: 14, y: 7, z: 5, count: 1 }
      ],
      batteries: [
        { x: 9, y: 4, z: 3, powerId: 'northBelt' }
      ],
      conveyors: [
        // Li-powered one-way return chute from North Wing down into Center Hub
        { x: 10, y: 3, dx: 0, dy: 1, powerId: 'northBelt' },
        { x: 10, y: 4, dx: 0, dy: 1, powerId: 'northBelt' },
        { x: 10, y: 5, dx: 0, dy: 1, powerId: 'northBelt' }
      ],
      walls: [
        // Divider above Center Hub (open entrance at x=3,4 and return chute at x=10)
        { x: 1, y: 5 }, { x: 2, y: 5 },
        { x: 5, y: 5 }, { x: 6, y: 5 }, { x: 7, y: 5 }, { x: 8, y: 5 }, { x: 9, y: 5 },
        { x: 11, y: 5 }, { x: 12, y: 5 }, { x: 13, y: 5 },
        // North Wing side wall framing return chute
        { x: 11, y: 1 }, { x: 11, y: 2 }, { x: 11, y: 3 }, { x: 11, y: 4 },
        // Divider below Center Hub (open doorways at x=3,4 and x=9,10)
        { x: 1, y: 9 }, { x: 2, y: 9 },
        { x: 5, y: 9 }, { x: 6, y: 9 }, { x: 7, y: 9 }, { x: 8, y: 9 },
        { x: 11, y: 9 }, { x: 12, y: 9 }, { x: 13, y: 9 }
      ],
      pits: [
        // North Wing Helium float gap
        { x: 5, y: 1 },
        { x: 5, y: 2 },
        { x: 5, y: 3 },
        { x: 5, y: 4 }
      ],
      blocks: [
        // Center Hub: fuse H + H -> He #1 to float north across the gap
        { x: 4, y: 6, z: 1 },
        { x: 5, y: 6, z: 1 },
        // North Wing (across Helium gap): 2 H + 1 He (make Li for battery, bring Li/He+H back down!)
        { x: 7, y: 1, z: 1 },
        { x: 8, y: 1, z: 1 },
        { x: 7, y: 2, z: 2 },
        // South Wing: final He to combine with what you bring down from the North Wing -> Boron (B)
        { x: 5, y: 10, z: 2 }
      ]
    },
    {
      id: 6,
      tableZ: 6,
      title: 'Carbon Vault',
      capZ: 6,
      cols: 17,
      rows: 11,
      allowPickup: true,
      instruction: {
        kind: 'portal',
        text: 'Step onto a portal to teleport to its pair.<br>Pushed elements teleport too!'
      },
      discoverInstruction: {
        kind: 'carbon-boost',
        text: 'Carbon Fiber! Carrying Carbon (C) gives you a speed boost!'
      },
      spawn: { x: 2, y: 5 },
      flag: { x: 15, y: 5 },
      goals: [{ z: 6, count: 2 }],
      canisters: [
        { x: 14, y: 5, z: 6, count: 2 }
      ],
      portals: [
        { id: 'a1', pairId: 'a2', x: 7, y: 2, color: '#a855f7', label: 'A' },
        { id: 'a2', pairId: 'a1', x: 12, y: 5, color: '#a855f7', label: 'A' }
      ],
      walls: [
        // Solid divider isolating the Carbon gate vault on the right
        { x: 10, y: 1 }, { x: 10, y: 2 }, { x: 10, y: 3 }, { x: 10, y: 4 }, { x: 10, y: 5 },
        { x: 10, y: 6 }, { x: 10, y: 7 }, { x: 10, y: 8 }, { x: 10, y: 9 },
        // Top and bottom seals around the vault room (x=11..13, y=3..7)
        { x: 11, y: 1 }, { x: 12, y: 1 }, { x: 13, y: 1 },
        { x: 11, y: 2 }, { x: 12, y: 2 }, { x: 13, y: 2 },
        { x: 11, y: 8 }, { x: 12, y: 8 }, { x: 13, y: 8 },
        { x: 11, y: 9 }, { x: 12, y: 9 }, { x: 13, y: 9 }
      ],
      pits: [],
      blocks: [
        { x: 3, y: 2, z: 1 },
        { x: 4, y: 3, z: 1 },
        { x: 2, y: 8, z: 4 },
        { x: 5, y: 7, z: 2 },
        { x: 7, y: 8, z: 3 },
        { x: 8, y: 5, z: 1 }
      ]
    },
    {
      id: 8,
      tableZ: 8,
      title: 'Oxygen Bay',
      capZ: 8,
      cols: 23,
      rows: 11,
      allowPickup: true,
      discoverInstruction: {
        kind: 'oxygen-vac',
        text: 'Carrying Oxygen (O) lets you breathe<br>inside vacuum rooms!'
      },
      spawn: { x: 2, y: 5 },
      flag: { x: 21, y: 5 },
      goals: [{ z: 8, count: 1 }],
      canisters: [
        { x: 20, y: 5, z: 8, count: 1 }
      ],
      conveyors: [
        // Always-on one-way return belt (←) so you can return empty-handed for the next He
        { x: 12, y: 4, dx: -1, dy: 0, powerId: null }
      ],
      pits: [
        { x: 12, y: 1 }, { x: 12, y: 2 }, { x: 12, y: 3 },
        { x: 12, y: 5 }, { x: 12, y: 6 }, { x: 12, y: 7 }, { x: 12, y: 8 }, { x: 12, y: 9 }
      ],
      vacuums: Array.from({ length: 9 }, (_, ry) =>
        Array.from({ length: 2 }, (_, rx) => ({ x: 16 + rx, y: 1 + ry }))
      ).flat(),
      walls: [
        // West Wing Lab horizontal dividers (North Wing y=1..2, Hub y=4..6, South Wing y=8..9)
        { x: 1, y: 3 }, { x: 2, y: 3 }, { x: 3, y: 3 }, { x: 5, y: 3 }, { x: 6, y: 3 }, { x: 7, y: 3 }, { x: 8, y: 3 }, { x: 10, y: 3 }, { x: 11, y: 3 },
        { x: 1, y: 7 }, { x: 2, y: 7 }, { x: 3, y: 7 }, { x: 4, y: 7 }, { x: 6, y: 7 }, { x: 7, y: 7 }, { x: 9, y: 7 }, { x: 10, y: 7 }, { x: 11, y: 7 },
        // West airlock wall framing doorway into starry vacuum room
        { x: 15, y: 1 }, { x: 15, y: 2 }, { x: 15, y: 3 },
        { x: 15, y: 7 }, { x: 15, y: 8 }, { x: 15, y: 9 },
        // East airlock wall framing doorway into pressurized loader vestibule
        { x: 18, y: 1 }, { x: 18, y: 2 }, { x: 18, y: 3 },
        { x: 18, y: 7 }, { x: 18, y: 8 }, { x: 18, y: 9 }
      ],
      blocks: [
        // 4 He total (sum = 8) on the west side of the Helium gap -> ferry across & fuse O (8)
        { x: 3, y: 2, z: 1 },
        { x: 8, y: 2, z: 1 },
        { x: 6, y: 5, z: 2 },
        { x: 3, y: 8, z: 2 },
        { x: 9, y: 8, z: 2 }
      ]
    },
    {
      id: 9,
      tableZ: 9,
      title: 'Fluorine Relay',
      capZ: 9,
      cols: 21,
      rows: 13,
      allowPickup: true,
      spawn: { x: 2, y: 6 },
      flag: { x: 19, y: 6 },
      goals: [{ z: 9, count: 1 }],
      canisters: [
        { x: 18, y: 6, z: 9, count: 1 }
      ],
      portals: [
        { id: 'p1', pairId: 'p2', x: 4, y: 2, color: '#a855f7' },
        { id: 'p2', pairId: 'p1', x: 7, y: 2, color: '#a855f7' },
        { id: 'c1', pairId: 'c2', x: 9, y: 4, color: '#22d3ee' },
        { id: 'c2', pairId: 'c1', x: 7, y: 8, color: '#22d3ee' },
        { id: 'g1', pairId: 'g2', x: 9, y: 10, color: '#f59e0b' },
        { id: 'g2', pairId: 'g1', x: 14, y: 6, color: '#f59e0b' }
      ],
      walls: [
        // Isolate Room A (x=1..5) from Middle Column (x=7..10)
        ...Array.from({ length: 11 }, (_, i) => ({ x: 6, y: i + 1 })),
        // Divide Middle Column into Room B (y=1..5) and Room C (y=7..11)
        { x: 7, y: 6 }, { x: 8, y: 6 }, { x: 9, y: 6 }, { x: 10, y: 6 },
        // Isolate Final Vault (x=12..17, y=4..8)
        ...Array.from({ length: 11 }, (_, i) => ({ x: 11, y: i + 1 })),
        ...Array.from({ length: 6 }, (_, i) => ({ x: 12 + i, y: 1 })),
        ...Array.from({ length: 6 }, (_, i) => ({ x: 12 + i, y: 2 })),
        ...Array.from({ length: 6 }, (_, i) => ({ x: 12 + i, y: 3 })),
        ...Array.from({ length: 6 }, (_, i) => ({ x: 12 + i, y: 9 })),
        ...Array.from({ length: 6 }, (_, i) => ({ x: 12 + i, y: 10 })),
        ...Array.from({ length: 6 }, (_, i) => ({ x: 12 + i, y: 11 }))
      ],
      pits: [],
      blocks: [
        // Room A (H + He -> Li)
        { x: 2, y: 3, z: 1 },
        { x: 4, y: 5, z: 2 },
        // Room B (add Li -> Carbon speed boost!)
        { x: 9, y: 2, z: 3 },
        // Room C (add Li -> Fluorine for the final gate)
        { x: 9, y: 8, z: 3 }
      ]
    },
    {
      id: 10,
      tableZ: 10,
      title: 'Neon Darkroom',
      capZ: 10,
      cols: 19,
      rows: 11,
      allowPickup: true,
      discoverInstruction: {
        kind: 'neon-light',
        text: 'Carrying Neon (Ne) lights up dark rooms!'
      },
      spawn: { x: 2, y: 5 },
      flag: { x: 17, y: 2 },
      goals: [{ z: 10, count: 1 }],
      canisters: [
        { x: 16, y: 2, z: 10, count: 1 }
      ],
      walls: [
        // Divider framing doorway into the dark wing
        { x: 10, y: 1 }, { x: 10, y: 2 }, { x: 10, y: 3 },
        { x: 10, y: 7 }, { x: 10, y: 8 }, { x: 10, y: 9 },
        // Small baffle inside the dark wing so the lantern spotlight shines
        { x: 13, y: 3 }, { x: 13, y: 4 }, { x: 13, y: 6 }, { x: 13, y: 7 }
      ],
      darks: Array.from({ length: 11 }, (_, ry) =>
        Array.from({ length: 7 }, (_, rx) => ({ x: 11 + rx, y: ry }))
      ).flat(),
      pits: [],
      blocks: [
        { x: 3, y: 2, z: 1 },
        { x: 5, y: 3, z: 1 },
        { x: 4, y: 7, z: 2 },
        { x: 7, y: 8, z: 2 },
        { x: 8, y: 2, z: 4 }
      ]
    },
    {
      id: 11,
      tableZ: 11,
      title: 'Sodium Crossing',
      capZ: 11,
      cols: 23,
      rows: 11,
      allowPickup: true,
      discoverInstruction: {
        kind: 'sodium-water',
        text: 'Carrying Sodium (Na) lets you float<br>across water!'
      },
      spawn: { x: 2, y: 5 },
      flag: { x: 21, y: 5 },
      goals: [{ z: 11, count: 1 }],
      canisters: [
        { x: 20, y: 5, z: 11, count: 1 }
      ],
      walls: [
        // West airlock wall separating Room 1 from starry vacuum room
        { x: 8, y: 1 }, { x: 8, y: 2 }, { x: 8, y: 3 },
        { x: 8, y: 7 }, { x: 8, y: 8 }, { x: 8, y: 9 },
        // East airlock wall separating vacuum room from pressurized middle island
        { x: 11, y: 1 }, { x: 11, y: 2 }, { x: 11, y: 3 },
        { x: 11, y: 7 }, { x: 11, y: 8 }, { x: 11, y: 9 },
        // Small rocks inside the water channel for visual flair
        { x: 16, y: 2 }, { x: 16, y: 8 }
      ],
      vacuums: Array.from({ length: 9 }, (_, ry) =>
        Array.from({ length: 2 }, (_, rx) => ({ x: 9 + rx, y: 1 + ry }))
      ).flat(),
      waters: Array.from({ length: 9 }, (_, ry) =>
        Array.from({ length: 3 }, (_, rx) => ({ x: 15 + rx, y: 1 + ry }))
      ).flat().filter((w) => !(w.x === 16 && (w.y === 2 || w.y === 8))),
      pits: [],
      blocks: [
        // Room 1: fuse He (2) + He (2) + Be (4) -> O (8) to cross the vacuum room
        { x: 3, y: 2, z: 2 },
        { x: 5, y: 8, z: 2 },
        { x: 6, y: 3, z: 4 },
        // Middle Island: fuse O (8) + Li (3) -> Na (11) to float across the water channel!
        { x: 13, y: 3, z: 3 }
      ]
    },
    {
      id: 12,
      tableZ: 12,
      title: 'Magnesium Run',
      capZ: 12,
      cols: 21,
      rows: 13,
      allowPickup: true,
      instruction: {
        kind: 'carbon-boost',
        text: 'Tip: 2 Carbons (C) sprint much faster<br>than hauling 1 Magnesium (Mg)!'
      },
      spawn: { x: 3, y: 3 },
      flag: { x: 19, y: 10 },
      goals: [{ z: 12, count: 1 }],
      canisters: [
        { x: 18, y: 10, z: 12, count: 1 }
      ],
      conveyors: [
        // L-shaped always-on return conveyor: bottom edge LEFT -> corner (1,11) -> left edge UP
        ...Array.from({ length: 15 }, (_, i) => ({ x: 16 - i, y: 11, dx: -1, dy: 0, powerId: null })),
        ...Array.from({ length: 9 }, (_, i) => ({ x: 1, y: 11 - i, dx: 0, dy: -1, powerId: null }))
      ],
      walls: [
        // Switchback divider 1 (east doorway at x=15..17)
        ...Array.from({ length: 13 }, (_, i) => ({ x: 2 + i, y: 5 })),
        // Switchback divider 2 (west doorway at x=2..4)
        ...Array.from({ length: 13 }, (_, i) => ({ x: 5 + i, y: 8 }))
      ],
      pits: [],
      blocks: [
        { x: 2, y: 2, z: 3 },
        { x: 4, y: 2, z: 3 },
        { x: 2, y: 4, z: 3 },
        { x: 4, y: 4, z: 3 }
      ]
    },
    {
      id: 13,
      tableZ: 13,
      title: 'Aluminum Express',
      capZ: 13,
      cols: 24,
      rows: 12,
      noRightWall: true,
      allowPickup: true,
      instruction: {
        kind: 'conveyor-drop',
        text: 'You can push or drop blocks onto conveyor belts<br>without riding on the belt yourself!'
      },
      spawn: { x: 2, y: 5 },
      flag: { x: 1, y: 10 },
      goals: [{ z: 13, count: 3 }],
      canisters: [
        { x: 2, y: 10, z: 13, count: 3, arrowDir: 0 }
      ],
      batteries: [
        { x: 4, y: 9, z: 3, powerId: 'belt13' }
      ],
      conveyors: [
        // Long return conveyor belt along the bottom row going left into the Al loader (powered by Li battery)
        ...Array.from({ length: 20 }, (_, i) => ({ x: 3 + i, y: 10, dx: -1, dy: 0, powerId: 'belt13' }))
      ],
      vacuums: [
        // Full-height Space Gap 1 (x=6..7, y=1..9)
        ...Array.from({ length: 9 }, (_, i) => ({ x: 6, y: i + 1 })),
        ...Array.from({ length: 9 }, (_, i) => ({ x: 7, y: i + 1 })),
        // Full-height Space Gap 2 (x=12..13, y=1..9)
        ...Array.from({ length: 9 }, (_, i) => ({ x: 12, y: i + 1 })),
        ...Array.from({ length: 9 }, (_, i) => ({ x: 13, y: i + 1 })),
        // Full-height Space Gap 3 (x=18..19, y=1..9)
        ...Array.from({ length: 9 }, (_, i) => ({ x: 18, y: i + 1 })),
        ...Array.from({ length: 9 }, (_, i) => ({ x: 19, y: i + 1 }))
      ],
      walls: [
        // Seal the Start Room from the bottom-left exit alcove & belt (Li battery sits at x=4, y=9)
        { x: 1, y: 9 }, { x: 2, y: 9 }, { x: 3, y: 9 }, { x: 5, y: 9 }
      ],
      pits: [],
      blocks: [
        // Start Room: 4 He -> fuse into O (8)
        { x: 2, y: 2, z: 2 },
        { x: 4, y: 2, z: 2 },
        { x: 2, y: 4, z: 2 },
        { x: 4, y: 4, z: 2 },
        // Start Room: 3 H near the Li battery (4,9) -> fuse into Li (3) to power the belt
        { x: 3, y: 8, z: 1 },
        { x: 4, y: 8, z: 1 },
        { x: 5, y: 8, z: 1 },
        // Section 1: C (6) directly left of N (7) -> Al (13)
        { x: 9, y: 6, z: 6 },
        { x: 10, y: 6, z: 7 },
        // Section 2: Ne (10) down near the belt + He (2) + H (1) = Al (13)
        { x: 15, y: 8, z: 10 },
        { x: 16, y: 5, z: 2 },
        { x: 15, y: 3, z: 1 },
        // Section 3: B (5) + your O (8) = Al (13)
        { x: 21, y: 5, z: 5 }
      ]
    },
    {
      id: 14,
      tableZ: 14,
      title: 'Silicon Control',
      capZ: 14,
      cols: 23,
      rows: 11,
      allowPickup: true,
      discoverInstruction: {
        kind: 'silicon-terminal',
        text: 'Load Silicon (Si) into a terminal to power it on.<br>Press Space at the terminal to connect.'
      },
      spawn: { x: 14, y: 5 },
      flag: { x: 21, y: 5 },
      goals: [{ z: 14, count: 2 }],
      canisters: [
        { x: 20, y: 5, z: 14, count: 2 }
      ],
      terminals: [
        // Computer terminal embedded in the dividing wall between Main Lab (right) and Bot Bay (left)
        { x: 10, y: 5, z: 14, botId: 'bot1' }
      ],
      bots: [
        // Push-only wheeled bulldozer bot inside the sealed Bot Bay
        { id: 'bot1', x: 3, y: 5, fx: 1, fy: 0 }
      ],
      conveyors: [
        // Single-tile one-way delivery chute in the dividing wall (Bot Bay -> Main Lab)
        { x: 10, y: 7, dx: 1, dy: 0, powerId: null }
      ],
      botZones: [
        // Distinct industrial floor shading for the push-only Bot Bay (x=1..9, y=1..9)
        ...Array.from({ length: 9 }, (_, dx) =>
          Array.from({ length: 9 }, (_, dy) => ({ x: 1 + dx, y: 1 + dy }))
        ).flat()
      ],
      walls: [
        // Dividing wall sealing the Bot Bay (x=1..9) from the Main Lab (x=11..19),
        // with Si terminal at (10,5) and one-way delivery conveyor chute at (10,7)
        { x: 10, y: 1 }, { x: 10, y: 2 }, { x: 10, y: 3 }, { x: 10, y: 4 },
        { x: 10, y: 6 }, { x: 10, y: 8 }, { x: 10, y: 9 },
        // Light pillars inside the Bot Bay (keeping row y=7 clear for the delivery chute)
        { x: 5, y: 2 }, { x: 5, y: 5 }
      ],
      pits: [],
      blocks: [
        // Main Lab (right): fuse N (7) + N (7) = Si (14) to power the terminal
        { x: 13, y: 3, z: 7 },
        { x: 15, y: 3, z: 7 },
        // Bot Bay (left): four N (7) blocks -> deliver/fuse into 2 Si (14) for the loader!
        { x: 3, y: 3, z: 7 },
        { x: 7, y: 3, z: 7 },
        { x: 3, y: 6, z: 7 },
        { x: 7, y: 6, z: 7 }
      ]
    },
    {
      id: 15,
      tableZ: 15,
      title: 'Phosphorus Spiral',
      capZ: 15,
      cols: 23,
      rows: 13,
      allowPickup: true,
      spawn: { x: 3, y: 2 },
      flag: { x: 21, y: 6 },
      goals: [{ z: 15, count: 1 }],
      canisters: [
        { x: 20, y: 6, z: 15, count: 1 }
      ],
      portals: [
        // Purple portal: center of the 7x7 conveyor spiral -> Final Loader Room
        { id: 'p1', pairId: 'p2', x: 11, y: 6, color: '#a855f7' },
        { id: 'p2', pairId: 'p1', x: 16, y: 6, color: '#a855f7' },
        // Cyan return portal: Final Loader Room -> one-way chute in Room 1B
        { id: 'c1', pairId: 'c2', x: 16, y: 10, color: '#22d3ee' },
        { id: 'c2', pairId: 'c1', x: 1, y: 5, color: '#22d3ee' }
      ],
      conveyors: [
        // One-way exit chute out of return portal c2 (1,5) -> pushes right into Room 1B
        { x: 2, y: 5, dx: 1, dy: 0, powerId: null },
        // One-way UP conveyor dividing Room 1B (middle) -> Room 1A (top)
        { x: 3, y: 4, dx: 0, dy: -1, powerId: null },
        // Top entry belt from Room 1A into the 7x7 clockwise conveyor spiral (x=8..14, y=3..9)
        { x: 7, y: 3, dx: 1, dy: 0, powerId: null },
        // Bottom entry belt from Room 1C (past the Helium gap) straight into the spiral's outer ring!
        { x: 7, y: 9, dx: 1, dy: 0, powerId: null },
        // Ring 1 (outer 7x7): top -> right -> bottom -> left
        ...Array.from({ length: 6 }, (_, i) => ({ x: 8 + i, y: 3, dx: 1, dy: 0, powerId: null })),
        ...Array.from({ length: 6 }, (_, i) => ({ x: 14, y: 3 + i, dx: 0, dy: 1, powerId: null })),
        ...Array.from({ length: 6 }, (_, i) => ({ x: 14 - i, y: 9, dx: -1, dy: 0, powerId: null })),
        ...Array.from({ length: 5 }, (_, i) => ({ x: 8, y: 9 - i, dx: 0, dy: -1, powerId: null })),
        // Ring 2 (middle 5x5): turn in at (8,4) -> top -> right -> bottom -> left
        { x: 8, y: 4, dx: 1, dy: 0, powerId: null },
        ...Array.from({ length: 4 }, (_, i) => ({ x: 9 + i, y: 4, dx: 1, dy: 0, powerId: null })),
        ...Array.from({ length: 4 }, (_, i) => ({ x: 13, y: 4 + i, dx: 0, dy: 1, powerId: null })),
        ...Array.from({ length: 4 }, (_, i) => ({ x: 13 - i, y: 8, dx: -1, dy: 0, powerId: null })),
        ...Array.from({ length: 3 }, (_, i) => ({ x: 9, y: 8 - i, dx: 0, dy: -1, powerId: null })),
        // Ring 3 (inner 3x3): turn in at (9,5) -> top -> right -> bottom -> left -> center portal (11,6)
        { x: 9, y: 5, dx: 1, dy: 0, powerId: null },
        { x: 10, y: 5, dx: 1, dy: 0, powerId: null },
        { x: 11, y: 5, dx: 1, dy: 0, powerId: null },
        { x: 12, y: 5, dx: 0, dy: 1, powerId: null },
        { x: 12, y: 6, dx: 0, dy: 1, powerId: null },
        { x: 12, y: 7, dx: -1, dy: 0, powerId: null },
        { x: 11, y: 7, dx: -1, dy: 0, powerId: null },
        { x: 10, y: 7, dx: 0, dy: -1, powerId: null },
        { x: 10, y: 6, dx: 1, dy: 0, powerId: null }
      ],
      pits: [
        // Helium gap separating Room 1B (middle) from Room 1C (bottom)
        { x: 1, y: 8 }, { x: 2, y: 8 }, { x: 3, y: 8 }, { x: 4, y: 8 }, { x: 5, y: 8 }, { x: 6, y: 8 }
      ],
      walls: [
        // Horizontal divider between Room 1A (top) and Room 1B (middle), with one-way UP belt at (3,4)
        { x: 1, y: 4 }, { x: 2, y: 4 }, { x: 4, y: 4 }, { x: 5, y: 4 }, { x: 6, y: 4 },
        // Seal one-way return chute below c2 (1,5) and (2,5)
        { x: 1, y: 6 }, { x: 2, y: 6 },
        // Frame the spiral room on the left (x=7, open at y=3 for 1A and y=9 for 1C)
        { x: 7, y: 1 }, { x: 7, y: 2 }, { x: 7, y: 4 }, { x: 7, y: 5 },
        { x: 7, y: 6 }, { x: 7, y: 7 }, { x: 7, y: 8 }, { x: 7, y: 10 }, { x: 7, y: 11 },
        // Frame top & bottom of the 7x7 spiral square (y=1..2 and y=10..11 across x=8..14)
        ...Array.from({ length: 7 }, (_, i) => ({ x: 8 + i, y: 1 })),
        ...Array.from({ length: 7 }, (_, i) => ({ x: 8 + i, y: 2 })),
        ...Array.from({ length: 7 }, (_, i) => ({ x: 8 + i, y: 10 })),
        ...Array.from({ length: 7 }, (_, i) => ({ x: 8 + i, y: 11 })),
        // Frame the spiral room on the right (x=15)
        ...Array.from({ length: 11 }, (_, i) => ({ x: 15, y: i + 1 }))
      ],
      blocks: [
        // 1st Boron (5) in Room 1A (top) -> send into spiral
        { x: 5, y: 2, z: 5 },
        // 2nd Boron (5) in Room 1B (middle, via Cyan return portal) -> send UP one-way belt into 1A -> spiral
        { x: 5, y: 6, z: 5 },
        // 3rd Boron (5) in Room 1C (bottom, across Helium gap!) -> feed into bottom spiral entry (7,9)
        { x: 4, y: 9, z: 5 },
        // Helium (2) waiting in Room 3 -> carry back through Cyan return portal to cross the gap into 1C!
        { x: 18, y: 10, z: 2 }
      ]
    },
    {
      id: 16,
      tableZ: 16,
      title: 'Sulfur Mines',
      capZ: 16,
      cols: 23,
      rows: 18,
      allowPickup: true,
      instruction: {
        kind: 'turn-drop',
        text: 'Tip: When you pick up an item, you can turn and drop it<br>in a different direction without moving squares.'
      },
      discoverInstruction: {
        kind: 'sulfur-blast',
        text: 'Drop or push Sulfur (S) into rickety wooden doors<br>to blast them open!'
      },
      spawn: { x: 1, y: 8 },
      flag: { x: 21, y: 8 },
      goals: [{ z: 16, count: 1 }],
      canisters: [
        { x: 20, y: 8, z: 16, count: 1 }
      ],
      woodDoors: [
        // Rickety wooden mine barricade sealing off the East Gallery from the North Chamber
        { x: 13, y: 2 }
      ],
      vacuums: [
        // Tunnel 3 (North): starry vacuum shaft requiring Oxygen (O) from Tunnel 2
        { x: 11, y: 3 }, { x: 11, y: 4 }, { x: 11, y: 5 }, { x: 11, y: 6 }
      ],
      pits: [],
      walls: (() => {
        // Carve the mine tunnels out of solid rock (x=1..19, y=1..16)
        const open = new Set();
        // Central hub (x=10..12, y=7..9)
        for (let y = 7; y <= 9; y++) for (let x = 10; x <= 12; x++) open.add(`${x},${y}`);
        // Tunnel 1 (West, y=8, x=1..9)
        for (let x = 1; x <= 9; x++) open.add(`${x},8`);
        // Tunnel 3 (North vacuum shaft x=11, y=3..6 + pressurized North Chamber x=10..12, y=1..2)
        for (let y = 3; y <= 6; y++) open.add(`11,${y}`);
        for (let y = 1; y <= 2; y++) for (let x = 10; x <= 12; x++) open.add(`${x},${y}`);
        // Wooden door doorway at (13,2) + East Mine Gallery down to East Chamber & loader (20,8)
        for (let x = 13; x <= 17; x++) open.add(`${x},2`);
        for (let y = 2; y <= 8; y++) open.add(`17,${y}`);
        for (let y = 7; y <= 9; y++) for (let x = 15; x <= 19; x++) open.add(`${x},${y}`);
        // Tunnel 2 (South, x=11, y=10..16): 1-wide entrance at (11,10), then alternating right/left cubbies
        for (let y = 10; y <= 16; y++) open.add(`11,${y}`);
        open.add('12,11');
        open.add('10,12');
        open.add('12,13');
        open.add('10,14');
        open.add('12,15');

        const result = [];
        for (let y = 1; y <= 16; y++) {
          for (let x = 1; x <= 19; x++) {
            if (!open.has(`${x},${y}`)) result.push({ x, y });
          }
        }
        return result;
      })(),
      blocks: [
        // Tunnel 1 (West): 1 blank space at (2,8), then 6 Mg (12) blocks to dig through
        { x: 3, y: 8, z: 12 },
        { x: 4, y: 8, z: 12 },
        { x: 5, y: 8, z: 12 },
        { x: 6, y: 8, z: 12 },
        { x: 7, y: 8, z: 12 },
        { x: 8, y: 8, z: 12 },
        // Tunnel 2 (South): 5 Na (11) blocks starting inside the tunnel (y=11..15) with right/left cubbies, O (8) at end
        { x: 11, y: 11, z: 11 },
        { x: 11, y: 12, z: 11 },
        { x: 11, y: 13, z: 11 },
        { x: 11, y: 14, z: 11 },
        { x: 11, y: 15, z: 11 },
        { x: 11, y: 16, z: 8 },
        // North Chamber (past vacuum tunnel): 2nd O (8) -> fuse with your O (8) = S (16), then blast the wooden door!
        { x: 10, y: 1, z: 8 },
        // East Chamber (beyond blasted door): B (5) + Na (11) = S (16) for the loader!
        { x: 16, y: 7, z: 5 },
        { x: 18, y: 9, z: 11 }
      ]
    },
    {
      id: 17,
      tableZ: 17,
      title: 'Chlorine Pool',
      capZ: 17,
      cols: 23,
      rows: 11,
      allowPickup: true,
      discoverInstruction: {
        kind: 'chlorine-pool',
        text: 'Drop Chlorine (Cl) into toxic green water<br>to purify it so you can swim with Sodium (Na)!'
      },
      spawn: { x: 2, y: 5 },
      flag: { x: 21, y: 5 },
      goals: [{ z: 17, count: 1 }],
      canisters: [
        { x: 20, y: 5, z: 17, count: 1 }
      ],
      walls: [
        // Pool-deck divider separating the upper Cl bay from the lower Na bay
        { x: 5, y: 5 }, { x: 6, y: 5 }, { x: 7, y: 5 }, { x: 8, y: 5 }, { x: 9, y: 5 },
        // Decorative rocks inside the toxic pool
        { x: 11, y: 2 }, { x: 12, y: 8 }
      ],
      toxicWaters: Array.from({ length: 9 }, (_, ry) =>
        Array.from({ length: 4 }, (_, rx) => ({ x: 10 + rx, y: 1 + ry }))
      ).flat().filter((w) => !((w.x === 11 && w.y === 2) || (w.x === 12 && w.y === 8))),
      pits: [],
      blocks: [
        // Upper West Bay: O (8) + F (9) = Cl (17) to purify the toxic green pool!
        { x: 4, y: 2, z: 8 },
        { x: 7, y: 2, z: 9 },
        // Lower West Bay: B (5) + C (6) = Na (11) to float across the purified blue water!
        { x: 4, y: 8, z: 5 },
        { x: 7, y: 8, z: 6 },
        // East Pool Deck: fuse your Na (11) + C (6) = Cl (17) for the loader!
        { x: 16, y: 5, z: 6 }
      ]
    },
    {
      id: 18,
      tableZ: 18,
      title: 'Argon Shadows',
      capZ: 18,
      cols: 23,
      rows: 11,
      allowPickup: true,
      spawn: { x: 2, y: 7 },
      flag: { x: 21, y: 5 },
      goals: [{ z: 18, count: 1 }],
      canisters: [
        { x: 20, y: 5, z: 18, count: 1 }
      ],
      batteries: [
        { x: 17, y: 3, z: 3, powerId: 'belt18' }
      ],
      conveyors: [
        // Delivery belt inside Room 3's upper vault: pushes O (8) right and down onto (19, 4)
        { x: 16, y: 2, dx: 1, dy: 0, powerId: 'belt18' },
        { x: 17, y: 2, dx: 1, dy: 0, powerId: 'belt18' },
        { x: 18, y: 2, dx: 1, dy: 0, powerId: 'belt18' },
        { x: 19, y: 2, dx: 0, dy: 1, powerId: 'belt18' },
        { x: 19, y: 3, dx: 0, dy: 1, powerId: 'belt18' }
      ],
      portals: [
        // Purple portal: Room 1 upper island -> Room 2 darkroom maze entrance
        { id: 'p1', pairId: 'p2', x: 5, y: 2, color: '#a855f7' },
        { id: 'p2', pairId: 'p1', x: 8, y: 2, color: '#a855f7' },
        // Cyan portal: hidden in Room 2 darkroom maze -> Room 3
        { id: 'c1', pairId: 'c2', x: 13, y: 9, color: '#22d3ee' },
        { id: 'c2', pairId: 'c1', x: 15, y: 8, color: '#22d3ee' }
      ],
      pits: [
        // Room 1 horizontal gap separating start floor from the upper Neon island
        { x: 1, y: 4 }, { x: 2, y: 4 }, { x: 3, y: 4 }, { x: 4, y: 4 }, { x: 5, y: 4 }, { x: 6, y: 4 }
      ],
      darks: [
        // Full-height darkroom maze in Room 2 (x=8..13, y=1..9)
        ...Array.from({ length: 6 }, (_, dx) =>
          Array.from({ length: 9 }, (_, dy) => ({ x: 8 + dx, y: 1 + dy }))
        ).flat()
      ],
      walls: [
        // Room 1 / Room 2 divider (x=7)
        ...Array.from({ length: 9 }, (_, i) => ({ x: 7, y: i + 1 })),
        // Room 2 / Room 3 divider (x=14)
        ...Array.from({ length: 9 }, (_, i) => ({ x: 14, y: i + 1 })),
        // Room 2 gentle darkroom maze baffles
        { x: 8, y: 3 }, { x: 9, y: 3 }, { x: 10, y: 3 }, { x: 11, y: 3 },
        { x: 10, y: 6 }, { x: 11, y: 6 }, { x: 12, y: 6 }, { x: 13, y: 6 },
        { x: 9, y: 8 }, { x: 10, y: 8 }, { x: 11, y: 8 },
        // Room 3 upper vault wall (Li battery sits at x=17, y=3; delivery chute opens at x=19, y=3)
        { x: 15, y: 3 }, { x: 16, y: 3 }, { x: 18, y: 3 }
      ],
      blocks: [
        // Room 1: float He (2) across the gap to fuse He (2) + He (2) + C (6) = Ne (10)
        { x: 3, y: 7, z: 2 },
        { x: 2, y: 2, z: 6 },
        { x: 4, y: 2, z: 2 },
        // Room 3: fuse H (1) + He (2) = Li (3) to power belt18 and release O (8) -> Ne (10) + O (8) = Ar (18)
        { x: 16, y: 2, z: 8 },
        { x: 16, y: 5, z: 1 },
        { x: 18, y: 6, z: 2 }
      ]
    }
  ];

  // ---------- Procedural Wing-Lab Builder for Levels 7-20 ----------
  // Builds gradually expanding rooms with horizontal/vertical wings and nested
  // sub-wings (no extra mechanics yet). The sum of starting blocks strictly equals
  // target Z, so every valid fusion sequence is guaranteed solvable with zero soft-locks.
  function makeWingLevel({ id, title, cols, rows, nest, flagY, parts, instruction, extraPits, extraConveyors, maxBlockX }) {
    const wallRight = cols - 3;
    const flagCol = cols - 2;
    const midY = Math.floor(rows / 2);
    const northWallY = Math.max(3, Math.floor(rows * 0.34));
    const southWallY = Math.min(rows - 4, Math.ceil(rows * 0.66));
    const splitX = Math.floor(wallRight * 0.52);

    const wallSet = new Set();
    const addWall = (x, y) => {
      if (x > 0 && x < wallRight && y > 0 && y < rows - 1) {
        wallSet.add(`${x},${y}`);
      }
    };

    // Main horizontal dividers separating North Wing, Center Hub, and South Wing
    const northDoorXs = new Set([Math.max(2, Math.floor(splitX * 0.5)), Math.min(wallRight - 2, Math.floor((splitX + wallRight) / 2))]);
    const southDoorXs = new Set([Math.max(2, Math.floor(splitX * 0.5) + 1), Math.min(wallRight - 2, Math.floor((splitX + wallRight) / 2) - 1)]);

    for (let x = 1; x < wallRight; x++) {
      if (!northDoorXs.has(x)) addWall(x, northWallY);
      if (!southDoorXs.has(x)) addWall(x, southWallY);
    }

    // Optional vertical sub-dividers creating nested wings-within-wings
    if (nest >= 1) {
      for (let y = 1; y < northWallY; y++) {
        if (y !== Math.max(1, northWallY - 1)) addWall(splitX, y);
      }
      for (let y = southWallY + 1; y < rows - 1; y++) {
        if (y !== Math.min(rows - 2, southWallY + 1)) addWall(splitX, y);
      }
    }

    // Deeper nested inner-rooms for levels 13+
    if (nest >= 2) {
      const westX = Math.max(3, Math.floor(splitX * 0.48));
      const eastX = Math.min(wallRight - 3, Math.floor((splitX + wallRight) / 2) + 1);

      for (let y = 1; y < northWallY; y++) {
        if (y !== 1) addWall(westX, y);
      }
      for (let y = southWallY + 1; y < rows - 1; y++) {
        if (y !== rows - 2) addWall(eastX, y);
      }

      // Subtle central pillar dividers framing inner alcoves
      const hubTop = northWallY + 2;
      const hubBot = southWallY - 2;
      if (hubBot >= hubTop && nest >= 3) {
        for (let y = northWallY + 1; y < southWallY; y++) {
          if (y !== midY) addWall(splitX, y);
        }
      }
    }

    // Clear spawn & loader approach tiles so player is never trapped
    const spawn = { x: 2, y: midY };
    wallSet.delete(`${spawn.x},${spawn.y}`);
    wallSet.delete(`${spawn.x + 1},${spawn.y}`);
    wallSet.delete(`${wallRight - 1},${midY}`);
    wallSet.delete(`${wallRight - 2},${midY}`);

    // Collect open floor tiles grouped by wing/zone for even distribution
    const zones = [[], [], [], [], []]; // 0: Hub, 1: NW, 2: NE, 3: SW, 4: SE
    const occupied = new Set([`${spawn.x},${spawn.y}`, `${wallRight - 1},${midY}`]);

    const pitSet = new Set((extraPits || []).map((p) => `${p.x},${p.y}`));
    const conveyorSet = new Set((extraConveyors || []).map((c) => `${c.x},${c.y}`));
    const xLimit = maxBlockX != null ? maxBlockX : wallRight;

    for (let y = 1; y < rows - 1; y++) {
      for (let x = 1; x < xLimit; x++) {
        const key = `${x},${y}`;
        if (wallSet.has(key) || occupied.has(key) || pitSet.has(key) || conveyorSet.has(key)) continue;
        // Avoid placing blocks directly inside single-tile doorway openings
        if ((y === northWallY && northDoorXs.has(x)) || (y === southWallY && southDoorXs.has(x))) continue;
        if (y < northWallY) zones[x < splitX ? 1 : 2].push({ x, y });
        else if (y > southWallY) zones[x < splitX ? 3 : 4].push({ x, y });
        else zones[0].push({ x, y });
      }
    }

    // Distribute blocks deterministically across zones
    const blocks = [];
    parts.forEach((z, idx) => {
      const zOrder = [1, 2, 3, 4, 0];
      let picked = null;
      for (let attempt = 0; attempt < 5; attempt++) {
        const list = zones[zOrder[(idx + attempt) % 5]];
        if (list.length > 0) {
          const pickIdx = Math.floor((list.length * (idx * 7 + 3)) % list.length);
          picked = list.splice(pickIdx, 1)[0];
          break;
        }
      }
      if (picked) blocks.push({ x: picked.x, y: picked.y, z });
    });

    const el = EF.ELEMENTS[id];
    const walls = [...wallSet].map((k) => {
      const [x, y] = k.split(',').map(Number);
      return { x, y };
    });

    return {
      id,
      tableZ: id,
      title,
      capZ: id,
      cols,
      rows,
      allowPickup: true,
      spawn,
      flag: { x: flagCol, y: Math.max(1, Math.min(rows - 2, flagY)) },
      instruction,
      goals: [{ z: id, count: 1 }],
      canisters: [{ x: wallRight, y: midY, z: id, count: 1 }],
      walls,
      pits: extraPits || [],
      conveyors: extraConveyors || [],
      blocks
    };
  }

  const WING_LEVEL_SPECS = [
    {
      id: 7,
      title: 'Nitrogen Wing',
      cols: 19,
      rows: 11,
      nest: 0,
      flagY: 5,
      parts: [1, 1, 1, 2, 2],
      instruction: {
        kind: 'weight-tip',
        text: 'Heavier elements take longer to push or carry.<br>Tip: Bring lighter elements to heavier ones, not the other way around.'
      }
    }             // sum 7
  ];

  for (const spec of WING_LEVEL_SPECS) {
    EF.LEVELS.push(makeWingLevel(spec));
  }

  EF.LEVELS.sort((a, b) => a.id - b.id);
})();
