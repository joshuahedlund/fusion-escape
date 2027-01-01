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
      id: 7,
      tableZ: 7,
      title: 'Nitrogen Wing',
      capZ: 7,
      cols: 19,
      rows: 11,
      allowPickup: true,
      instruction: {
        kind: 'weight-tip',
        text: 'Heavier elements take longer to push or carry.<br>Tip: Bring lighter elements to heavier ones, not the other way around.'
      },
      spawn: { x: 2, y: 5 },
      flag: { x: 17, y: 5 },
      goals: [{ z: 7, count: 1 }],
      canisters: [
        { x: 16, y: 5, z: 7, count: 1 }
      ],
      walls: [
        // North Wing divider (y=3, doorways at x=4 and x=12)
        { x: 1, y: 3 }, { x: 2, y: 3 }, { x: 3, y: 3 },
        { x: 5, y: 3 }, { x: 6, y: 3 }, { x: 7, y: 3 }, { x: 8, y: 3 }, { x: 9, y: 3 }, { x: 10, y: 3 }, { x: 11, y: 3 },
        { x: 13, y: 3 }, { x: 14, y: 3 }, { x: 15, y: 3 },
        // South Wing divider (y=7, doorways at x=5 and x=11)
        { x: 1, y: 7 }, { x: 2, y: 7 }, { x: 3, y: 7 }, { x: 4, y: 7 },
        { x: 6, y: 7 }, { x: 7, y: 7 }, { x: 8, y: 7 }, { x: 9, y: 7 }, { x: 10, y: 7 },
        { x: 12, y: 7 }, { x: 13, y: 7 }, { x: 14, y: 7 }, { x: 15, y: 7 }
      ],
      pits: [],
      blocks: [
        { x: 1, y: 1, z: 1 },
        { x: 8, y: 1, z: 1 },
        { x: 1, y: 8, z: 1 },
        { x: 8, y: 8, z: 2 },
        { x: 1, y: 4, z: 2 }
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
        // Tunnel 2 (South, x=11, y=10..16): alternating right/left cubbies aligned with standing tiles (y=10..14)
        for (let y = 10; y <= 16; y++) open.add(`11,${y}`);
        open.add('12,10');
        open.add('10,11');
        open.add('12,12');
        open.add('10,13');
        open.add('12,14');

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
      pits: [],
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
        // Room 1: fuse He (2) + He (2) + C (6) = Ne (10) to light up the darkroom maze
        { x: 3, y: 7, z: 2 },
        { x: 2, y: 2, z: 6 },
        { x: 4, y: 2, z: 2 },
        // Room 3: fuse H (1) + He (2) = Li (3) to power belt18 and release O (8) -> Ne (10) + O (8) = Ar (18)
        { x: 16, y: 2, z: 8 },
        { x: 16, y: 5, z: 1 },
        { x: 18, y: 6, z: 2 }
      ]
    },
    {
      id: 19,
      tableZ: 19,
      title: 'Demolition Order',
      capZ: 19,
      cols: 19,
      rows: 13,
      allowPickup: true,
      spawn: { x: 6, y: 6 },
      flag: { x: 17, y: 6 },
      goals: [{ z: 19, count: 1 }],
      canisters: [
        { x: 16, y: 6, z: 19, count: 1 }
      ],
      batteries: [
        // Embedded in the North Vault west wall right next to the hopper belt (6,2)
        { x: 7, y: 2, z: 3, powerId: 'belt19' }
      ],
      conveyors: [
        // Sealed top-left hopper belt: all start OFF; delivers O (8) + O (8) -> auto-fuses into S (16) in the hub!
        { x: 2, y: 2, dx: 1, dy: 0, powerId: 'belt19' },
        { x: 3, y: 2, dx: 1, dy: 0, powerId: 'belt19' },
        { x: 4, y: 2, dx: 1, dy: 0, powerId: 'belt19' },
        { x: 5, y: 2, dx: 1, dy: 0, powerId: 'belt19' },
        { x: 6, y: 2, dx: 0, dy: 1, powerId: 'belt19' },
        { x: 6, y: 3, dx: 0, dy: 1, powerId: 'belt19' },
        { x: 6, y: 4, dx: 0, dy: 1, powerId: 'belt19' }
      ],
      woodDoors: [
        // Three rickety wooden doors — blast South -> North -> East!
        { x: 10, y: 3 },
        { x: 10, y: 9 },
        { x: 13, y: 6 }
      ],
      pits: [],
      walls: [
        // Top-left sealed Sulfur hopper (x=1..5, y=1..3; belt exits at 5,2)
        { x: 1, y: 3 }, { x: 2, y: 3 }, { x: 3, y: 3 }, { x: 4, y: 3 }, { x: 5, y: 3 },
        { x: 5, y: 1 },
        // North Vault (x=7..12, y=1..3; Li battery embedded at 7,2; door at 10,3)
        { x: 7, y: 1 }, { x: 7, y: 3 },
        { x: 8, y: 3 }, { x: 9, y: 3 }, { x: 11, y: 3 }, { x: 12, y: 3 },
        { x: 12, y: 1 }, { x: 12, y: 2 },
        // South Vault (x=7..12, y=9..11; door at 10,9)
        { x: 7, y: 9 }, { x: 7, y: 10 }, { x: 7, y: 11 },
        { x: 8, y: 9 }, { x: 9, y: 9 }, { x: 11, y: 9 }, { x: 12, y: 9 },
        { x: 12, y: 10 }, { x: 12, y: 11 },
        // East Vault (x=13..15, y=4..8; door at 13,6; K loader embedded in standard exit wall at 16,6)
        { x: 13, y: 4 }, { x: 13, y: 5 }, { x: 13, y: 7 }, { x: 13, y: 8 },
        { x: 14, y: 4 }, { x: 15, y: 4 },
        { x: 14, y: 8 }, { x: 15, y: 8 }
      ],
      blocks: [
        // Hub: starting O (8) + O (8) = first S (16)
        { x: 3, y: 5, z: 8 },
        { x: 3, y: 7, z: 8 },
        // Sealed top-left hopper: O (8) + O (8) = third S (16) once Li powers belt19
        { x: 2, y: 2, z: 8 },
        { x: 4, y: 2, z: 8 },
        // North Vault: half of K (19)
        { x: 11, y: 2, z: 8 },
        // South Vault: Li (3) key for North battery, Na (11) half of K (19), and second S (16) refill
        { x: 8, y: 10, z: 3 },
        { x: 11, y: 10, z: 11 },
        { x: 9, y: 11, z: 8 },
        { x: 11, y: 11, z: 8 }
      ]
    },
    {
      id: 20,
      tableZ: 20,
      title: 'Remote Purify',
      capZ: 20,
      cols: 20,
      rows: 12,
      allowPickup: true,
      instruction: {
        kind: 'portal-drop',
        text: 'Drop or push an element straight into a portal<br>to send it through without stepping in yourself!'
      },
      spawn: { x: 2, y: 7 },
      flag: { x: 18, y: 8 },
      goals: [{ z: 20, count: 1 }],
      canisters: [
        { x: 17, y: 8, z: 20, count: 1 }
      ],
      batteries: [
        // Embedded in the Hopper wall: fuse H (1) + He (2) = Li (3) to dump Cl (17) #1 into Pool 1
        { x: 3, y: 3, z: 3, powerId: 'belt20' }
      ],
      conveyors: [
        // Hopper belt carrying Cl (17) #1 straight into Toxic Pool 1 at (6,2)
        { x: 2, y: 2, dx: 1, dy: 0, powerId: 'belt20' },
        { x: 3, y: 2, dx: 1, dy: 0, powerId: 'belt20' },
        { x: 4, y: 2, dx: 1, dy: 0, powerId: 'belt20' },
        { x: 5, y: 2, dx: 1, dy: 0, powerId: 'belt20' }
      ],
      portals: [
        // Purple portal: North-East Island niche -> South Lab shore right beside Toxic Pool 2 (8,6)
        { id: 'p1', pairId: 'p2', x: 15, y: 2, color: '#a855f7' },
        { id: 'p2', pairId: 'p1', x: 7, y: 6, color: '#a855f7' }
      ],
      toxicWaters: [
        // Pool 1 (North): blocks access from West Lab to North-East Island (purify via Hopper belt!)
        { x: 6, y: 1 }, { x: 7, y: 1 }, { x: 8, y: 1 },
        { x: 6, y: 2 }, { x: 7, y: 2 }, { x: 8, y: 2 },
        { x: 6, y: 3 }, { x: 7, y: 3 }, { x: 8, y: 3 },
        { x: 6, y: 4 }, { x: 7, y: 4 }, { x: 8, y: 4 },
        // Pool 2 (South): blocks access to the Ca (20) East Vault (purify via Portal p1 -> p2!)
        { x: 8, y: 6 }, { x: 9, y: 6 }, { x: 10, y: 6 },
        { x: 8, y: 7 }, { x: 9, y: 7 }, { x: 10, y: 7 },
        { x: 8, y: 8 }, { x: 9, y: 8 }, { x: 10, y: 8 },
        { x: 8, y: 9 }, { x: 9, y: 9 }, { x: 10, y: 9 },
        { x: 8, y: 10 }, { x: 9, y: 10 }, { x: 10, y: 10 }
      ],
      pits: [],
      walls: [
        // North-West Cl Hopper walls (battery at 3,3; belt exits at 5,2)
        { x: 1, y: 3 }, { x: 2, y: 3 }, { x: 4, y: 3 }, { x: 5, y: 3 },
        { x: 5, y: 1 },
        // Horizontal divider separating North wing (y=1..4) and South wing (y=6..10) up to standard exit wall (x=17)
        ...Array.from({ length: 11 }, (_, i) => ({ x: 6 + i, y: 5 })),
        // Niche around p1 (15,2) so blocks always enter moving RIGHT (+1, 0) -> eject straight into Pool 2 (8,6)
        { x: 15, y: 1 }, { x: 16, y: 2 }, { x: 15, y: 3 },
        // Wall-box around p2 (7,6) opening only onto Pool 2 (8,6) -> forces remote portal drop!
        { x: 6, y: 6 }, { x: 6, y: 7 }, { x: 7, y: 7 }
      ],
      blocks: [
        // Hopper: pre-loaded Cl (17) #1 ready to drop into Pool 1
        { x: 2, y: 2, z: 17 },
        // West Lab: H (1) + He (2) = Li (3) for Hopper battery, plus reusable Na (11)
        { x: 2, y: 5, z: 1 },
        { x: 4, y: 5, z: 2 },
        { x: 2, y: 9, z: 11 },
        // North-East Island: O (8) + F (9) = Cl (17) #2 -> send through portal p1 into Pool 2!
        { x: 11, y: 2, z: 8 },
        { x: 13, y: 2, z: 9 },
        // East Vault (far side of Pool 2): fuse with reusable Na (11) -> Ca (20)
        { x: 13, y: 8, z: 9 }
      ]
    },
    {
      id: 21,
      tableZ: 21,
      title: 'Scandium Dispatch',
      capZ: 21,
      cols: 23,
      rows: 13,
      allowPickup: true,
      spawn: { x: 18, y: 5 },
      flag: { x: 21, y: 6 },
      goals: [{ z: 21, count: 1 }],
      canisters: [
        { x: 20, y: 6, z: 21, count: 1 }
      ],
      terminals: [
        // Silicon terminal embedded in the Bot Bay's east wall, reachable via the middle corridor (y=5)
        { x: 8, y: 5, z: 14, botId: 'bot21' }
      ],
      bots: [
        // Push-only bulldozer bot inside the West Bot Bay (x=1..7, y=1..12)
        { id: 'bot21', x: 3, y: 6, fx: 1, fy: 0 }
      ],
      botZones: [
        ...Array.from({ length: 7 }, (_, dx) =>
          Array.from({ length: 11 }, (_, dy) => ({ x: 1 + dx, y: 1 + dy }))
        ).flat()
      ],
      conveyors: [
        // 3 one-way Bot dispatch chutes (Bot Bay -> 3 hazard rooms)
        { x: 8, y: 3, dx: 1, dy: 0, powerId: null },
        { x: 8, y: 7, dx: 1, dy: 0, powerId: null },
        { x: 8, y: 11, dx: 1, dy: 0, powerId: null },
        // 3 one-way Scientist entry chutes (from corridors y=1, y=5, y=9 down into each hazard room)
        { x: 10, y: 2, dx: 0, dy: 1, powerId: null },
        { x: 10, y: 6, dx: 0, dy: 1, powerId: null },
        { x: 10, y: 10, dx: 0, dy: 1, powerId: null }
      ],
      pits: [
        // Room 1 (Top, y=3): Pit gap (float across with He (2))
        { x: 11, y: 3 }, { x: 12, y: 3 }, { x: 13, y: 3 }, { x: 14, y: 3 }
      ],
      vacuums: [
        // Room 2 (Middle, y=7): Starry vacuum gap (breathe across with O (8))
        { x: 11, y: 7 }, { x: 12, y: 7 }, { x: 13, y: 7 }, { x: 14, y: 7 }
      ],
      waters: [
        // Room 3 (Bottom, y=11): Shimmering water gap (float across with Na (11))
        { x: 11, y: 11 }, { x: 12, y: 11 }, { x: 13, y: 11 }, { x: 14, y: 11 }
      ],
      walls: [
        // Bot Bay east divider wall (x=8), open at chutes (8,3), (8,7), (8,11) and terminal (8,5)
        { x: 8, y: 1 }, { x: 8, y: 2 }, { x: 8, y: 4 }, { x: 8, y: 6 },
        { x: 8, y: 8 }, { x: 8, y: 9 }, { x: 8, y: 10 },
        // Room 1 top wall (y=2, entry chute at 10,2) & bottom seal wall (y=4)
        { x: 9, y: 2 }, { x: 11, y: 2 }, { x: 12, y: 2 }, { x: 13, y: 2 }, { x: 14, y: 2 }, { x: 15, y: 2 }, { x: 16, y: 2 },
        { x: 9, y: 4 }, { x: 10, y: 4 }, { x: 11, y: 4 }, { x: 12, y: 4 }, { x: 13, y: 4 }, { x: 14, y: 4 }, { x: 15, y: 4 }, { x: 16, y: 4 },
        // Room 2 top wall (y=6, entry chute at 10,6) & bottom seal wall (y=8)
        { x: 9, y: 6 }, { x: 11, y: 6 }, { x: 12, y: 6 }, { x: 13, y: 6 }, { x: 14, y: 6 }, { x: 15, y: 6 }, { x: 16, y: 6 },
        { x: 9, y: 8 }, { x: 10, y: 8 }, { x: 11, y: 8 }, { x: 12, y: 8 }, { x: 13, y: 8 }, { x: 14, y: 8 }, { x: 15, y: 8 }, { x: 16, y: 8 },
        // Room 3 top wall (y=10, entry chute at 10,10); uses the bottom border wall (y=12) as its bottom wall
        { x: 9, y: 10 }, { x: 11, y: 10 }, { x: 12, y: 10 }, { x: 13, y: 10 }, { x: 14, y: 10 }, { x: 15, y: 10 }, { x: 16, y: 10 }
      ],
      blocks: [
        // East Lab: fuse N (7) + N (7) = Si (14) to power the bot terminal at (8,5)
        { x: 18, y: 3, z: 7 },
        { x: 18, y: 8, z: 7 },
        // West Bot Bay (scrambled order!): sort He (2) -> Top, O (8) -> Middle, Na (11) -> Bottom -> fuse 2+8+11 = Sc (21)!
        { x: 4, y: 3, z: 11 },
        { x: 5, y: 7, z: 2 },
        { x: 4, y: 10, z: 8 }
      ]
    },
    {
      id: 22,
      tableZ: 22,
      title: 'Blast in the Dark',
      capZ: 22,
      cols: 20,
      rows: 11,
      allowPickup: true,
      spawn: { x: 2, y: 5 },
      flag: { x: 18, y: 5 },
      goals: [{ z: 22, count: 1 }],
      canisters: [
        { x: 17, y: 5, z: 22, count: 1 }
      ],
      woodDoors: [
        // 3 close-together doors along x=12: Top (12,2) & Middle (12,5) are 1-tile empty closets; Bottom (12,8) holds Mg (12) + exit to lit hall!
        { x: 12, y: 2 },
        { x: 12, y: 5 },
        { x: 12, y: 8 }
      ],
      darks: [
        // Darkroom + closets/exit doorway (x=6..14, y=1..9); x=15..16 is a lit exit hall!
        ...Array.from({ length: 9 }, (_, dx) =>
          Array.from({ length: 9 }, (_, dy) => ({ x: 6 + dx, y: 1 + dy }))
        ).flat()
      ],
      pits: [],
      walls: [
        // Entry lab / Darkroom divider (x=5, open doorway at 5,5)
        { x: 5, y: 1 }, { x: 5, y: 2 }, { x: 5, y: 3 }, { x: 5, y: 4 },
        { x: 5, y: 6 }, { x: 5, y: 7 }, { x: 5, y: 8 }, { x: 5, y: 9 },
        // Single central wall baffle (x=8, y=3..7) -> clean, countable route around top or bottom
        { x: 8, y: 3 }, { x: 8, y: 4 }, { x: 8, y: 5 }, { x: 8, y: 6 }, { x: 8, y: 7 },
        // Door wall along x=12 (open only at wooden doors y=2, y=5, y=8)
        { x: 12, y: 1 }, { x: 12, y: 3 }, { x: 12, y: 4 }, { x: 12, y: 6 }, { x: 12, y: 7 }, { x: 12, y: 9 },
        // Top 1-tile empty decoy closet (13,2): solid back wall at (14,2) so Neon clearly shows it's empty!
        { x: 13, y: 1 }, { x: 14, y: 1 }, { x: 14, y: 2 }, { x: 13, y: 3 }, { x: 14, y: 3 },
        // Middle 1-tile empty decoy closet (13,5): solid back wall at (14,5) so Neon clearly shows it's empty!
        { x: 13, y: 4 }, { x: 14, y: 4 }, { x: 14, y: 5 }, { x: 13, y: 6 }, { x: 14, y: 6 },
        // Bottom real vault (13,8) opening through (14,8) straight into the lit East Exit Hall (x=15..16)
        { x: 13, y: 7 }, { x: 14, y: 7 }, { x: 13, y: 9 }, { x: 14, y: 9 }
      ],
      blocks: [
        // Entry lab: fuse Be (4) + C (6) = Ne (10) lantern, and O (8) + O (8) = S (16) bomb
        { x: 2, y: 2, z: 4 },
        { x: 4, y: 2, z: 6 },
        { x: 2, y: 8, z: 8 },
        { x: 4, y: 8, z: 8 },
        // Sitting immediately behind the bottom wooden door (12,8) so it pops into full view with Neon!
        { x: 13, y: 8, z: 12 }
      ]
    },
    {
      id: 23,
      tableZ: 23,
      title: 'Bulldozer Shift',
      capZ: 23,
      cols: 16,
      rows: 11,
      allowPickup: true,
      spawn: { x: 10, y: 4 },
      flag: { x: 14, y: 5 },
      goals: [{ z: 23, count: 1 }],
      canisters: [
        { x: 13, y: 5, z: 23, count: 1 }
      ],
      terminals: [
        // Single Silicon terminal controlling bot23 across BOTH tight 6x4 rooms via the purple portal!
        { x: 7, y: 4, z: 14, botId: 'bot23' }
      ],
      bots: [
        { id: 'bot23', x: 1, y: 2, fx: 1, fy: 0 }
      ],
      botZones: [
        // Tight 6x4 Room 1 (x=1..6, y=1..4) + Tight 6x4 Room 2 (x=1..6, y=6..9)
        ...Array.from({ length: 6 }, (_, dx) =>
          Array.from({ length: 4 }, (_, dy) => ({ x: 1 + dx, y: 1 + dy }))
        ).flat(),
        ...Array.from({ length: 6 }, (_, dx) =>
          Array.from({ length: 4 }, (_, dy) => ({ x: 1 + dx, y: 6 + dy }))
        ).flat()
      ],
      portals: [
        // Purple portal connecting Bot Room 1 (6,3) -> Bot Room 2 (1,7)
        { id: 'p1', pairId: 'p2', x: 6, y: 3, color: '#a855f7' },
        { id: 'p2', pairId: 'p1', x: 1, y: 7, color: '#a855f7' }
      ],
      conveyors: [
        // 1-way RIGHT delivery chute from Bot Room 2 (7,8) into the East Scientist Lab (8,8)
        { x: 7, y: 8, dx: 1, dy: 0, powerId: null }
      ],
      pits: [],
      walls: [
        // Divider between West Bot Rooms and East Scientist Lab (x=7; open at terminal 7,4 and chute 7,8)
        { x: 7, y: 1 }, { x: 7, y: 2 }, { x: 7, y: 3 },
        { x: 7, y: 5 }, { x: 7, y: 6 }, { x: 7, y: 7 }, { x: 7, y: 9 },
        // Horizontal divider between Bot Room 1 (y=1..4) and Bot Room 2 (y=6..9)
        { x: 1, y: 5 }, { x: 2, y: 5 }, { x: 3, y: 5 }, { x: 4, y: 5 }, { x: 5, y: 5 }, { x: 6, y: 5 },
        // Room 1 tight Sokoban pillars (6x4)
        { x: 3, y: 1 }, { x: 2, y: 4 }, { x: 6, y: 4 },
        // Room 2 tight Sokoban pillars (6x4)
        { x: 3, y: 6 }, { x: 2, y: 9 }, { x: 5, y: 9 }
      ],
      blocks: [
        // East Scientist Lab: N (7) + N (7) right in front of terminal (7,4) for instant reset, plus He (2) for V (23)
        { x: 8, y: 4, z: 7 },
        { x: 9, y: 4, z: 7 },
        { x: 11, y: 2, z: 2 },
        // Bot Room 1 (6x4): 5 Sc (21) push-crates blocking the route to Portal p1 (6,3)
        { x: 2, y: 2, z: 21 },
        { x: 4, y: 2, z: 21 },
        { x: 5, y: 2, z: 21 },
        { x: 3, y: 3, z: 21 },
        { x: 5, y: 3, z: 21 },
        // Bot Room 2 (6x4): 4 Sc (21) push-crates blocking the route to delivery chute (7,8)
        { x: 2, y: 7, z: 21 },
        { x: 5, y: 7, z: 21 },
        { x: 3, y: 8, z: 21 },
        { x: 4, y: 8, z: 21 }
      ]
    },
    {
      id: 24,
      tableZ: 24,
      title: 'Carbon Loop',
      capZ: 24,
      cols: 23,
      rows: 13,
      noRightWall: true,
      allowPickup: true,
      spawn: { x: 8, y: 1 },
      flag: { x: 14, y: 6 },
      goals: [{ z: 24, count: 1 }],
      canisters: [
        { x: 13, y: 6, z: 24, count: 1 }
      ],
      woodDoors: [
        // Rickety wooden door inside the Central Hub sealing the Chromium (24) Exit Vault!
        { x: 11, y: 6 }
      ],
      conveyors: [
        // Outer perimeter clockwise conveyor loop (x=1..21, y=1..11)
        ...Array.from({ length: 20 }, (_, i) => ({ x: 1 + i, y: 1, dx: 1, dy: 0, powerId: null })),
        ...Array.from({ length: 10 }, (_, i) => ({ x: 21, y: 1 + i, dx: 0, dy: 1, powerId: null })),
        ...Array.from({ length: 20 }, (_, i) => ({ x: 21 - i, y: 11, dx: -1, dy: 0, powerId: null })),
        ...Array.from({ length: 10 }, (_, i) => ({ x: 1, y: 11 - i, dx: 0, dy: -1, powerId: null }))
      ],
      pits: [],
      walls: [
        // Inner perimeter wall ring framing all interior rooms (y=2, y=10, x=2, x=20)
        // Generous 5-tile runway from every corner before each doorway: x=6, x=11, x=16
        ...Array.from({ length: 19 }, (_, i) => 2 + i)
          .filter((x) => x !== 6 && x !== 11 && x !== 16)
          .map((x) => ({ x, y: 2 })),
        ...Array.from({ length: 19 }, (_, i) => 2 + i)
          .filter((x) => x !== 6 && x !== 11 && x !== 16)
          .map((x) => ({ x, y: 10 })),
        ...Array.from({ length: 7 }, (_, i) => ({ x: 2, y: 3 + i })),
        ...Array.from({ length: 7 }, (_, i) => ({ x: 20, y: 3 + i })),
        // Dividers separating the 4 corner respite rooms from the Central Hub (x=7, x=15)
        ...Array.from({ length: 7 }, (_, i) => ({ x: 7, y: 3 + i })),
        ...Array.from({ length: 7 }, (_, i) => ({ x: 15, y: 3 + i })),
        // Solid spacers between NW/SW (x=3..6, y=5..7) and NE/SE (x=16..19, y=5..7)
        ...Array.from({ length: 4 }, (_, dx) =>
          Array.from({ length: 3 }, (_, dy) => ({ x: 3 + dx, y: 5 + dy }))
        ).flat(),
        ...Array.from({ length: 4 }, (_, dx) =>
          Array.from({ length: 3 }, (_, dy) => ({ x: 16 + dx, y: 5 + dy }))
        ).flat(),
        // Central Chromium Exit Vault walls (y=5 and y=7 along x=11..14; wooden door at 11,6; Cr loader at 13,6)
        { x: 11, y: 5 }, { x: 12, y: 5 }, { x: 13, y: 5 }, { x: 14, y: 5 },
        { x: 11, y: 7 }, { x: 12, y: 7 }, { x: 13, y: 7 }, { x: 14, y: 7 }
      ],
      blocks: [
        // NW Room (x=3..6, y=3..4): C (6) #1 + O (8) #1
        { x: 4, y: 3, z: 6 },
        { x: 5, y: 3, z: 8 },
        // NE Room (x=16..19, y=3..4): C (6) #2
        { x: 18, y: 3, z: 6 },
        // SW Room (x=3..6, y=8..9): C (6) #3
        { x: 4, y: 9, z: 6 },
        // SE Room (x=16..19, y=8..9): O (8) #2 + C (6) #4
        { x: 17, y: 9, z: 8 },
        { x: 18, y: 9, z: 6 }
      ]
    },
    {
      id: 25,
      tableZ: 25,
      title: 'Elemental River',
      capZ: 25,
      cols: 32,
      rows: 12,
      noRightWall: true,
      allowPickup: true,
      spawn: { x: 1, y: 8 },
      flag: { x: 1, y: 2 },
      goals: [{ z: 25, count: 1 }],
      canisters: [
        { x: 2, y: 2, z: 25, count: 1, arrowDir: -1 }
      ],
      waters: (() => {
        // Bottom 4-row clean-water river extending all the way to the east wall (x=1..30, y=7..10),
        // excluding the 2-square start island (1,8)-(2,8) and the two floating word islands
        const dry = new Set([
          '1,8', '2,8',
          '6,7', '7,7', '8,7', '9,7', '10,7',
          '16,10', '17,10', '18,10', '19,10'
        ]);
        const list = [];
        for (let x = 1; x <= 30; x++) {
          for (let y = 7; y <= 10; y++) {
            if (!dry.has(`${x},${y}`)) list.push({ x, y });
          }
        }
        return list;
      })(),
      toxicWaters: (() => {
        // Top 4-row toxic-water river (x=10..24, y=1..4), with both word islands off the bottom row (y=1 and y=2)
        const dry = new Set([
          '11,1', '12,1', '13,1', '14,1', '15,1', '16,1',
          '19,2', '20,2', '21,2', '22,2', '23,2'
        ]);
        const list = [];
        for (let x = 10; x <= 24; x++) {
          for (let y = 1; y <= 4; y++) {
            if (!dry.has(`${x},${y}`)) list.push({ x, y });
          }
        }
        return list;
      })(),
      pits: [],
      walls: [
        // 2-row horizontal stone embankment dividing Top Toxic River (y=1..4) from Bottom Clean River (y=7..10)
        ...Array.from({ length: 24 }, (_, i) => ({ x: 1 + i, y: 5 })),
        ...Array.from({ length: 24 }, (_, i) => ({ x: 1 + i, y: 6 })),
        // Mini exit wall on NW Finale Island framing Mn (25) loader at (2,2) & pedestal at (1,2)
        { x: 2, y: 1 }, { x: 2, y: 3 }, { x: 2, y: 4 }
      ],
      blocks: [
        // SW 2-square Start Island: just you (1,8) and Na (2,8)!
        { x: 2, y: 8, z: 11 },

        // Floating inside Bottom 4-row Clean River: "P H O Ne S" (y=7) & "Sc O Ne S" (y=10)
        { x: 6, y: 7, z: 15 }, { x: 7, y: 7, z: 1 }, { x: 8, y: 7, z: 8 }, { x: 9, y: 7, z: 10 }, { x: 10, y: 7, z: 16 },
        { x: 16, y: 10, z: 21 }, { x: 17, y: 10, z: 8 }, { x: 18, y: 10, z: 10 }, { x: 19, y: 10, z: 16 },

        // East Shore: "C O Ne S" one row above the y=6 shoreline (y=5) -> climb onto y=6 and drop Na (11) onto C (6)!
        { x: 26, y: 5, z: 6 }, { x: 27, y: 5, z: 8 }, { x: 28, y: 5, z: 10 }, { x: 29, y: 5, z: 16 },
        // East Shore: "Li O N S" (y=2) -> fuse Li (3) + O (8) = new Na (11) to swim back west!
        { x: 26, y: 2, z: 3 }, { x: 27, y: 2, z: 8 }, { x: 28, y: 2, z: 7 }, { x: 29, y: 2, z: 16 },

        // Floating inside Top 4-row Toxic River (upper rows only): "S P O O N S" (y=1) & "S H Ar K S" (y=2)
        { x: 11, y: 1, z: 16 }, { x: 12, y: 1, z: 15 }, { x: 13, y: 1, z: 8 }, { x: 14, y: 1, z: 8 }, { x: 15, y: 1, z: 7 }, { x: 16, y: 1, z: 16 },
        { x: 19, y: 2, z: 16 }, { x: 20, y: 2, z: 1 }, { x: 21, y: 2, z: 18 }, { x: 22, y: 2, z: 19 }, { x: 23, y: 2, z: 16 },

        // NW Finale Island — "S O C K S" & "Cl O C K S" (C+K=25, Cl+O=25, or Na+O+C=25!)
        { x: 4, y: 1, z: 16 }, { x: 5, y: 1, z: 8 }, { x: 6, y: 1, z: 6 }, { x: 7, y: 1, z: 19 }, { x: 8, y: 1, z: 16 },
        { x: 4, y: 4, z: 17 }, { x: 5, y: 4, z: 8 }, { x: 6, y: 4, z: 6 }, { x: 7, y: 4, z: 19 }, { x: 8, y: 4, z: 16 }
      ]
    },
    {
      id: 26,
      tableZ: 26,
      title: 'Magnetic Pull',
      capZ: 26,
      cols: 16,
      rows: 5,
      allowPickup: true,
      discoverInstruction: {
        kind: 'iron-pull',
        text: 'Hold Iron (Fe), face a heavy Iron Block, and press Space<br>to magnetically pull it behind you. Press Space again to release!'
      },
      spawn: { x: 1, y: 2 },
      flag: { x: 14, y: 2 },
      goals: [{ z: 26, count: 1 }],
      canisters: [
        { x: 13, y: 2, z: 26, count: 1 }
      ],
      ironBlocks: [
        // Plug #1 at Start Room doorway (4,2), Plug #2 at far end of tunnel (8,2) -> park both in the 3x3 Start Room!
        { x: 4, y: 2 },
        { x: 8, y: 2 },
        // Plug #3 right in front of the Fe (26) Loader (12,2)
        { x: 12, y: 2 }
      ],
      pits: [],
      walls: [
        // Solid stone framing the 1-wide tunnel (x=4..8, y=1 and y=3)
        ...Array.from({ length: 5 }, (_, i) => ({ x: 4 + i, y: 1 })),
        ...Array.from({ length: 5 }, (_, i) => ({ x: 4 + i, y: 3 })),
        // Vestibule nibs framing the final Iron Block (12,2) right in front of the Fe (26) Loader (13,2)
        { x: 12, y: 1 }, { x: 12, y: 3 }
      ],
      blocks: [
        // Tight 3x3 Start Room (x=1..3, y=1..3): Mn (25) + H (1) = Fe (26)
        { x: 2, y: 1, z: 25 },
        { x: 2, y: 3, z: 1 }
      ]
    },
    {
      id: 27,
      tableZ: 27,
      title: 'Round Trip',
      capZ: 27,
      cols: 25,
      rows: 9,
      noRightWall: true,
      allowPickup: true,
      spawn: { x: 12, y: 4 },
      flag: { x: 12, y: 1 },
      goals: [{ z: 27, count: 1 }],
      canisters: [
        { x: 12, y: 2, z: 27, count: 1, arrowDir: 0 }
      ],
      batteries: [
        // Wing 1 (West) return-belt battery (reachable from West Wing at 6,5)
        { x: 7, y: 5, z: 3, powerId: 'westRet27' },
        // Wing 2 (East) return-belt battery (reachable from East Wing at 18,5)
        { x: 17, y: 5, z: 3, powerId: 'eastRet27' }
      ],
      conveyors: [
        // Wing 1 (West) two-way tunnel: always-on outbound LEFT (y=3), Li-powered return RIGHT (y=6)
        { x: 9, y: 3, dx: -1, dy: 0, powerId: null },
        { x: 8, y: 3, dx: -1, dy: 0, powerId: null },
        { x: 7, y: 3, dx: -1, dy: 0, powerId: null },
        { x: 7, y: 6, dx: 1, dy: 0, powerId: 'westRet27' },
        { x: 8, y: 6, dx: 1, dy: 0, powerId: 'westRet27' },
        { x: 9, y: 6, dx: 1, dy: 0, powerId: 'westRet27' },
        // Wing 2 (East) two-way tunnel: always-on outbound RIGHT (y=3), Li-powered return LEFT (y=6)
        { x: 15, y: 3, dx: 1, dy: 0, powerId: null },
        { x: 16, y: 3, dx: 1, dy: 0, powerId: null },
        { x: 17, y: 3, dx: 1, dy: 0, powerId: null },
        { x: 17, y: 6, dx: -1, dy: 0, powerId: 'eastRet27' },
        { x: 16, y: 6, dx: -1, dy: 0, powerId: 'eastRet27' },
        { x: 15, y: 6, dx: -1, dy: 0, powerId: 'eastRet27' }
      ],
      ironBlocks: [
        // Wing 1 (West): plugs the He (2) pocket (3,3) and the mirrored H (1) alcove (4,6)
        { x: 3, y: 3 },
        { x: 4, y: 6 },
        // Wing 2 (East): plugs the Li (3) pocket (21,3) and the H (1) alcove (20,6)
        { x: 21, y: 3 },
        { x: 20, y: 6 }
      ],
      pits: [],
      walls: [
        // North wall band (y=1) framing the Cobalt Vase pedestal at (12,1)
        ...Array.from({ length: 23 }, (_, i) => 1 + i)
          .filter((x) => x !== 12)
          .map((x) => ({ x, y: 1 })),
        // Central Hub North exit wall (y=2, x=7..17, open at Co (27) loader 12,2)
        { x: 7, y: 2 }, { x: 8, y: 2 }, { x: 9, y: 2 }, { x: 10, y: 2 }, { x: 11, y: 2 },
        { x: 13, y: 2 }, { x: 14, y: 2 }, { x: 15, y: 2 }, { x: 16, y: 2 }, { x: 17, y: 2 },
        // West tunnel framing (x=7..9, y=4, y=5 except battery at 7,5, and y=7)
        { x: 7, y: 4 }, { x: 8, y: 4 }, { x: 9, y: 4 },
        { x: 8, y: 5 }, { x: 9, y: 5 },
        { x: 7, y: 7 }, { x: 8, y: 7 }, { x: 9, y: 7 },
        // East tunnel framing (x=15..17, y=4, y=5 except battery at 17,5, and y=7)
        { x: 15, y: 4 }, { x: 16, y: 4 }, { x: 17, y: 4 },
        { x: 15, y: 5 }, { x: 16, y: 5 },
        { x: 15, y: 7 }, { x: 16, y: 7 }, { x: 17, y: 7 },
        // West Wing He (2) pocket (x=1..3, y=2..4) & mirrored H (1) alcove (4,7)
        { x: 3, y: 2 }, { x: 3, y: 4 }, { x: 1, y: 4 }, { x: 2, y: 4 },
        { x: 3, y: 7 }, { x: 5, y: 7 },
        // East Wing Li (3) pocket (x=21..23, y=2..4) & mirrored H (1) alcove (20,7)
        { x: 21, y: 2 }, { x: 21, y: 4 }, { x: 22, y: 4 }, { x: 23, y: 4 },
        { x: 19, y: 7 }, { x: 21, y: 7 }
      ],
      blocks: [
        // Central Hub: carry B (5) west to fuse with Sc (21) = Fe (26)!
        { x: 12, y: 6, z: 5 },
        // West Wing: Sc (21) -> Fe (26), plus He (2) in the pocket + H (1) in the south alcove -> fuse Li (3)!
        { x: 5, y: 4, z: 21 },
        { x: 1, y: 3, z: 2 },
        { x: 4, y: 7, z: 1 },
        // East Wing: Li (3) in the east pocket + H (1) in the south alcove
        { x: 23, y: 3, z: 3 },
        { x: 20, y: 7, z: 1 }
      ]
    },
    {
      id: 28,
      tableZ: 28,
      title: 'Twin Portals',
      capZ: 28,
      cols: 20,
      rows: 12,
      allowPickup: true,
      spawn: { x: 5, y: 8 },
      flag: { x: 18, y: 9 },
      goals: [{ z: 28, count: 1 }],
      canisters: [
        { x: 17, y: 9, z: 28, count: 1 }
      ],
      terminals: [
        // Two Silicon terminals right below the two side-by-side top Bot Rooms
        { x: 2, y: 6, z: 14, botId: 'bot28a' },
        { x: 8, y: 6, z: 14, botId: 'bot28b' }
      ],
      bots: [
        { id: 'bot28a', x: 2, y: 4, fx: 1, fy: 0 },
        { id: 'bot28b', x: 8, y: 4, fx: 1, fy: 0 }
      ],
      botZones: [
        // Roomy 5x5 Bot Room A (Top-Left: x=1..5, y=1..5) + 5x5 Bot Room B (Top-Right: x=7..11, y=1..5)
        ...Array.from({ length: 5 }, (_, dx) =>
          Array.from({ length: 5 }, (_, dy) => ({ x: 1 + dx, y: 1 + dy }))
        ).flat(),
        ...Array.from({ length: 5 }, (_, dx) =>
          Array.from({ length: 5 }, (_, dy) => ({ x: 7 + dx, y: 1 + dy }))
        ).flat()
      ],
      conveyors: [
        // 2-tile pass-through chutes: < < on row 2 (leaves 5,3 open in Room A), > > on row 3 (leaves 7,2 open in Room B)!
        { x: 6, y: 2, dx: -1, dy: 0, powerId: null },
        { x: 5, y: 2, dx: -1, dy: 0, powerId: null },
        { x: 6, y: 3, dx: 1, dy: 0, powerId: null },
        { x: 7, y: 3, dx: 1, dy: 0, powerId: null }
      ],
      portals: [
        // Purple portal: Bot A pushes S (16) DOWN into p1 (3,5) -> fires DOWN out of p2 (12,6) into Wooden Door (12,7)!
        { id: 'p1', pairId: 'p2', x: 3, y: 5, color: '#a855f7' },
        { id: 'p2', pairId: 'p1', x: 12, y: 6, color: '#a855f7' },
        // Cyan portal: Bot B pushes Cl (17) DOWN into c1 (9,5) -> fires DOWN out of c2 (14,6) into Toxic Pool (14,7)!
        { id: 'c1', pairId: 'c2', x: 9, y: 5, color: '#22d3ee' },
        { id: 'c2', pairId: 'c1', x: 14, y: 6, color: '#22d3ee' }
      ],
      toxicWaters: [
        // Toxic Pool behind the Wooden Door right before the Ni (28) loader (x=13..14, y=7..10)!
        ...Array.from({ length: 2 }, (_, dx) =>
          Array.from({ length: 4 }, (_, dy) => ({ x: 13 + dx, y: 7 + dy }))
        ).flat()
      ],
      woodDoors: [
        // Rickety Wooden Door blocking entry to the Toxic Pool & East Exit (12,7) — blast via Bot A's Purple Portal!
        { x: 12, y: 7 }
      ],
      pits: [],
      walls: [
        // Shared vertical divider between Bot Room A & Bot Room B (x=6; pass-through chutes at 6,2 and 6,3)
        { x: 6, y: 1 }, { x: 6, y: 4 }, { x: 6, y: 5 },
        // Down-facing portal niches inside Bot Room A (around p1 3,5) & Bot Room B (around c1 9,5)
        { x: 2, y: 5 }, { x: 4, y: 5 }, { x: 8, y: 5 }, { x: 10, y: 5 },
        // Solid stone framing top-right above the Door, Toxic Pool & East Vault (x=12..16, y=1..6; open at p2 12,6 & c2 14,6)
        ...Array.from({ length: 5 }, (_, dx) =>
          Array.from({ length: 6 }, (_, dy) => ({ x: 12 + dx, y: 1 + dy }))
        ).flat().filter((w) => !(w.y === 6 && (w.x === 12 || w.x === 14))),
        // Horizontal divider below the two Bot Rooms (y=6, x=1..11; open at terminals 2,6 & 8,6)
        { x: 1, y: 6 }, { x: 3, y: 6 }, { x: 4, y: 6 }, { x: 5, y: 6 }, { x: 6, y: 6 },
        { x: 7, y: 6 }, { x: 9, y: 6 }, { x: 10, y: 6 }, { x: 11, y: 6 },
        // Wooden Door wall below (12,7) sealing off the Toxic Pool (12,8..10)
        { x: 12, y: 8 }, { x: 12, y: 9 }, { x: 12, y: 10 }
      ],
      blocks: [
        // Bottom Lab: fresh Si (14) recipes right under each terminal — B(5)+F(9)=14 & H(1)+Al(13)=14 — plus Na (11)!
        { x: 2, y: 7, z: 5 },
        { x: 2, y: 8, z: 9 },
        { x: 8, y: 7, z: 1 },
        { x: 8, y: 8, z: 13 },
        { x: 10, y: 9, z: 11 },
        // Bot Room A (5x5): N (7) + Be (4) -> pass Be (4) right on row 3, receive F (9) left on row 2 -> fuse S (16) -> p1!
        { x: 3, y: 3, z: 4 },
        { x: 2, y: 2, z: 7 },
        // Bot Room B (5x5): F (9) + Al (13) -> pass F (9) left on row 2, receive Be (4) right on row 4 -> fuse Cl (17) -> c1!
        { x: 9, y: 2, z: 9 },
        { x: 10, y: 3, z: 13 },
        // Far shore right before the Ni (28) loader: Cl (17) waiting to fuse with your Na (11) -> Ni (28)!
        { x: 15, y: 9, z: 17 }
      ]
    },
    {
      id: 29,
      tableZ: 29,
      title: 'Copper Circuit',
      capZ: 29,
      cols: 20,
      rows: 9,
      allowPickup: true,
      spawn: { x: 9, y: 4 },
      flag: { x: 18, y: 4 },
      goals: [{ z: 29, count: 1 }],
      discoverInstruction: {
        kind: 'copper-circuit',
        text: 'Copper conducts electricity!<br>Drop <strong>Cu (29)</strong> on a Copper Socket to power its shuttle rail — and pick it up anytime to move power to another socket.'
      },
      canisters: [
        { x: 17, y: 4, z: 29, count: 1 }
      ],
      copperSockets: [
        // Socket A powers West Shuttle A (reaching West Room & mid-rail North Pocket)
        { id: 'c1', x: 8, y: 3, wire: [[8, 3], [8, 4], [7, 4]] },
        // Socket B powers East Shuttle B (reaching the Cu 29 exit loader)
        { id: 'c2', x: 11, y: 3, wire: [[11, 3], [11, 4], [12, 4]] }
      ],
      shuttles: [
        { id: 's1', circuitId: 'c1', path: [[7, 4], [6, 4], [5, 4], [4, 4], [3, 4]], startIdx: 0 },
        { id: 's2', circuitId: 'c2', path: [[12, 4], [13, 4], [14, 4], [15, 4]], startIdx: 0 }
      ],
      pits: [],
      walls: [
        // West chasm framing (x=3..7): 2 wall columns on each side of the mid-rail North Pocket (x=5, y=1..3)
        ...Array.from({ length: 5 }, (_, dx) =>
          Array.from({ length: 3 }, (_, dy) => ({ x: 3 + dx, y: 1 + dy }))
        ).flat().filter((w) => w.x !== 5),
        ...Array.from({ length: 5 }, (_, dx) =>
          Array.from({ length: 3 }, (_, dy) => ({ x: 3 + dx, y: 5 + dy }))
        ).flat(),
        // East chasm framing around Shuttle B (x=12..16, y=1..3 & y=5..7)
        ...Array.from({ length: 5 }, (_, dx) =>
          Array.from({ length: 3 }, (_, dy) => ({ x: 12 + dx, y: 1 + dy }))
        ).flat(),
        ...Array.from({ length: 5 }, (_, dx) =>
          Array.from({ length: 3 }, (_, dy) => ({ x: 12 + dx, y: 5 + dy }))
        ).flat()
      ],
      blocks: [
        // Central Hub: fuse Ni (28) + H (1) = Cu (29) #1 to power Socket A!
        { x: 9, y: 6, z: 28 },
        { x: 10, y: 6, z: 1 },
        // Mid-rail North Pocket (step UP off Shuttle A at 5,4): S (16)
        { x: 5, y: 2, z: 16 },
        // West Room (ride Shuttle A all the way west): Al (13) -> fuse Al + S = Cu (29) #2!
        { x: 1, y: 4, z: 13 }
      ]
    }
  ];

  EF.LEVELS.sort((a, b) => a.id - b.id);
  EF.MAX_ELEMENT_Z = Math.max(...EF.LEVELS.map((l) => l.tableZ));
})();
