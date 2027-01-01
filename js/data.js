(() => {
  'use strict';

  const EF = (window.EF = window.EF || {});

  EF.GRID_COLS = 13;
  EF.GRID_ROWS = 7;
  EF.MAX_ELEMENT_Z = 18; // Levels 1-18 cover H through Ar; 19+ coming soon

  // Named atomic numbers for element powers & special mechanics
  EF.Z = {
    H: 1,
    He: 2,
    Li: 3,
    Be: 4,
    B: 5,
    C: 6,
    N: 7,
    O: 8,
    F: 9,
    Ne: 10,
    Na: 11,
    Mg: 12,
    Al: 13,
    Si: 14,
    P: 15,
    S: 16,
    Cl: 17,
    Ar: 18,
    K: 19,
    Ca: 20,
    Sc: 21,
    Ti: 22,
    V: 23,
    Cr: 24,
    Mn: 25,
    Fe: 26,
    Co: 27,
    Ni: 28,
    Cu: 29
  };

  EF.isTouchUI = function isTouchUI() {
    return (
      document.body.classList.contains('touch-active') ||
      (window.matchMedia && window.matchMedia('(hover: none) and (pointer: coarse)').matches)
    );
  };

  EF.ELEMENTS = [
    null,
    {
      z: 1, sym: 'H', name: 'Hydrogen', catLabel: 'Reactive Nonmetal',
      bg1: '#b8f6ff', bg2: '#38bdf8', fg: '#042031', glow: 'rgba(56, 189, 248, 0.45)',
      fact: 'The lightest and most abundant element in the universe — fuel for every star.',
      item: {
        id: 'rocket-fuel',
        icon: '🚀',
        name: 'Hydrogen Fuel Tank',
        desc: 'Pressurized liquid hydrogen fuels real rockets into orbit, leaving only pure water vapor behind.'
      }
    },
    {
      z: 2, sym: 'He', name: 'Helium', catLabel: 'Noble Gas',
      bg1: '#ffe89e', bg2: '#f59e0b', fg: '#2b1600', glow: 'rgba(245, 158, 11, 0.45)',
      fact: 'Named after Helios, the Greek sun god. Real stars fuse hydrogen into helium!',
      power: 'Lets you float across gaps.',
      item: {
        id: 'helium-balloon',
        icon: '🎈',
        name: 'Helium Balloon',
        desc: 'Lighter than air and completely non-flammable — perfect for party balloons and blimps.'
      }
    },
    {
      z: 3, sym: 'Li', name: 'Lithium', catLabel: 'Alkali Metal',
      bg1: '#ffc2cc', bg2: '#f43f5e', fg: '#2f030d', glow: 'rgba(244, 63, 94, 0.42)',
      fact: 'The lightest solid metal — forged in trace amounts right after the Big Bang.',
      power: 'Powers batteries to turn on conveyor belts.',
      item: {
        id: 'lithium-battery',
        icon: '🔋',
        name: 'Lithium-Ion Battery',
        desc: 'Lightweight and energy-dense — rechargeable lithium batteries power phones, laptops, and EVs.'
      }
    },
    {
      z: 4, sym: 'Be', name: 'Beryllium', catLabel: 'Alkaline Earth',
      bg1: '#b7f7d4', bg2: '#10b981', fg: '#03291b', glow: 'rgba(16, 185, 129, 0.42)',
      fact: 'In stars, two helium nuclei briefly form beryllium before catching another helium.',
      item: {
        id: 'emerald-gem',
        icon: '💎',
        name: 'Emerald Gem',
        desc: 'Emeralds and aquamarines are crystals of beryl, a mineral built around beryllium atoms.'
      }
    },
    {
      z: 5, sym: 'B', name: 'Boron', catLabel: 'Metalloid',
      bg1: '#a7f3e8', bg2: '#14b8a6', fg: '#042925', glow: 'rgba(20, 184, 166, 0.42)',
      fact: 'Cosmic rays smashing into heavier atoms in space create most of the universe’s boron.',
      item: {
        id: 'lab-beaker',
        icon: '🧪',
        name: 'Lab Beaker',
        desc: 'Borosilicate glass uses boron so lab beakers can handle sudden heat without cracking.'
      }
    },
    {
      z: 6, sym: 'C', name: 'Carbon', catLabel: 'Nonmetal',
      bg1: '#cbd5e1', bg2: '#475569', fg: '#0b1120', glow: 'rgba(148, 163, 184, 0.45)',
      fact: 'The backbone of all known life — forged inside aging stars.',
      power: 'Gives you a 135% speed boost.',
      item: {
        id: 'diamond',
        icon: '💎',
        name: 'Carbon Diamond',
        desc: 'Under extreme heat and pressure deep underground, pure carbon atoms lock into Earth’s hardest crystal.'
      }
    },
    {
      z: 7, sym: 'N', name: 'Nitrogen', catLabel: 'Nonmetal',
      bg1: '#a5d8ff', bg2: '#2563eb', fg: '#08183d', glow: 'rgba(59, 130, 246, 0.45)',
      fact: 'Makes up 78% of Earth’s atmosphere and drives the CNO fusion cycle in massive stars.',
      item: {
        id: 'plant-fertilizer',
        icon: '🌱',
        name: 'Plant Fertilizer',
        desc: 'Plants need nitrogen to build leaves and proteins — nitrogen fertilizer helps feed the whole world.'
      }
    },
    {
      z: 8, sym: 'O', name: 'Oxygen', catLabel: 'Nonmetal',
      bg1: '#99f6e4', bg2: '#0891b2', fg: '#04252e', glow: 'rgba(6, 182, 212, 0.46)',
      fact: 'Essential for breathing and water — the third most abundant element in the cosmos.',
      power: 'Lets you breathe inside vacuum rooms.',
      item: {
        id: 'astronaut-helmet',
        icon: '👨‍🚀',
        name: 'Astronaut Helmet',
        desc: 'Spacesuits pump pure, breathable oxygen inside the helmet so astronauts can explore the vacuum of space.'
      }
    },
    {
      z: 9, sym: 'F', name: 'Fluorine', catLabel: 'Halogen',
      bg1: '#fef9c3', bg2: '#eab308', fg: '#2b2100', glow: 'rgba(234, 179, 8, 0.46)',
      fact: 'The most chemically reactive element on the entire periodic table.',
      item: {
        id: 'fluoride-toothpaste',
        icon: '🪥',
        name: 'Fluoride Toothpaste',
        desc: 'Tiny amounts of fluoride strengthen tooth enamel and help shield teeth against cavities.'
      }
    },
    {
      z: 10, sym: 'Ne', name: 'Neon', catLabel: 'Noble Gas',
      bg1: '#ffb8df', bg2: '#ec4899', fg: '#2e051a', glow: 'rgba(236, 72, 153, 0.5)',
      fact: 'A noble gas famous for its blazing red-orange glow in glass discharge tubes.',
      power: 'Lights up dark rooms like a lantern.',
      item: {
        id: 'neon-sign',
        icon: '🦩',
        name: 'Neon Flamingo Sign',
        desc: 'Electricity running through neon gas inside bent glass tubes creates a bright, iconic glow.'
      }
    },
    {
      z: 11, sym: 'Na', name: 'Sodium', catLabel: 'Alkali Metal',
      bg1: '#fde68a', bg2: '#d97706', fg: '#2b1400', glow: 'rgba(245, 158, 11, 0.48)',
      fact: 'A soft, silvery metal that fizzes dramatically on contact with water.',
      power: 'Lets you float across water.',
      item: {
        id: 'salt-shaker',
        icon: '🧂',
        name: 'Table Salt Shaker',
        desc: 'Reactive sodium bonds with chlorine to form sodium chloride — everyday table salt!'
      }
    },
    {
      z: 12, sym: 'Mg', name: 'Magnesium', catLabel: 'Alkaline Earth',
      bg1: '#ffffff', bg2: '#cbd5e1', fg: '#0f172a', glow: 'rgba(226, 232, 240, 0.55)',
      fact: 'Sits at the heart of every chlorophyll molecule powering photosynthesis.',
      item: {
        id: 'magnesium-sparkler',
        icon: '🎇',
        name: 'Magnesium Sparkler',
        desc: 'Burning magnesium shines with a dazzling white brilliance used in fireworks and sparklers.'
      }
    },
    {
      z: 13, sym: 'Al', name: 'Aluminum', catLabel: 'Post-transition Metal',
      bg1: '#e2e8f0', bg2: '#94a3b8', fg: '#0f172a', glow: 'rgba(148, 163, 184, 0.42)',
      fact: 'The most abundant metal in Earth’s crust — light, strong, and infinitely recyclable.',
      item: {
        id: 'soda-can',
        icon: '🥫',
        name: 'Aluminum Soda Can',
        desc: 'Feather-light, rust-proof, and infinitely recyclable — billions of drink cans are made of aluminum.'
      }
    },
    {
      z: 14, sym: 'Si', name: 'Silicon', catLabel: 'Metalloid',
      bg1: '#a5f3fc', bg2: '#0284c7', fg: '#062033', glow: 'rgba(2, 132, 199, 0.46)',
      fact: 'Powers computer chips, solar panels, and most of Earth’s sandy beaches.',
      power: 'Powers terminals to control bulldozer bots.',
      item: {
        id: 'silicon-chip',
        icon: '🖥️',
        name: 'Silicon Microchip',
        desc: 'Ultra-pure silicon wafers form the microscopic transistors inside every computer and phone.'
      }
    },
    {
      z: 15, sym: 'P', name: 'Phosphorus', catLabel: 'Nonmetal',
      bg1: '#fed7aa', bg2: '#f97316', fg: '#321202', glow: 'rgba(249, 115, 22, 0.46)',
      fact: 'Its name means “light-bearer.” It holds together DNA’s sugar-phosphate backbone.',
      item: {
        id: 'safety-match',
        icon: '🔥',
        name: 'Safety Match',
        desc: 'Red phosphorus on the striker strip ignites with a quick strike to light safety matches.'
      }
    },
    {
      z: 16, sym: 'S', name: 'Sulfur', catLabel: 'Nonmetal',
      bg1: '#fef08a', bg2: '#ca8a04', fg: '#2a1d00', glow: 'rgba(234, 179, 8, 0.48)',
      fact: 'Bright yellow crystals near volcanoes — formed in stars by fusing two oxygen nuclei.',
      power: 'Blasts open rickety wooden doors.',
      item: {
        id: 'volcano-crystal',
        icon: '🌋',
        name: 'Volcanic Sulfur Crystal',
        desc: 'Bright yellow sulfur crystals form naturally around volcanic vents and hot springs.'
      }
    },
    {
      z: 17, sym: 'Cl', name: 'Chlorine', catLabel: 'Halogen',
      bg1: '#d9f99d', bg2: '#65a30d', fg: '#1a2e05', glow: 'rgba(101, 163, 13, 0.44)',
      fact: 'Pairs with sodium to make everyday table salt (NaCl).',
      power: 'Purifies toxic green water into safe water.',
      item: {
        id: 'vinyl-record',
        icon: '💿',
        name: 'Vinyl Record',
        desc: 'Vinyl records are pressed from PVC (polyvinyl chloride) — a durable plastic made over half from chlorine!'
      }
    },
    {
      z: 18, sym: 'Ar', name: 'Argon', catLabel: 'Noble Gas',
      bg1: '#ddd6fe', bg2: '#8b5cf6', fg: '#1d0d40', glow: 'rgba(139, 92, 246, 0.48)',
      fact: 'Almost 1% of the air you breathe is inert argon gas.',
      item: {
        id: 'argon-bulb',
        icon: '💡',
        name: 'Argon Light Bulb',
        desc: 'Inert argon gas fills classic light bulbs so the white-hot tungsten filament doesn’t burn up.'
      }
    },
    {
      z: 19, sym: 'K', name: 'Potassium', catLabel: 'Alkali Metal',
      bg1: '#f3e8ff', bg2: '#9333ea', fg: '#250842', glow: 'rgba(147, 51, 234, 0.48)',
      fact: 'Vital for nerve impulses and heartbeat rhythm in living cells.',
      item: {
        id: 'banana',
        icon: '🍌',
        name: 'Potassium Banana',
        desc: 'Bananas are famously rich in potassium — an essential electrolyte your nerves and muscles rely on!'
      }
    },
    {
      z: 20, sym: 'Ca', name: 'Calcium', catLabel: 'Alkaline Earth',
      bg1: '#fef9ef', bg2: '#c9b38c', fg: '#261c0d', glow: 'rgba(214, 195, 160, 0.48)',
      fact: 'Builds bones, shells, and coral reefs across the oceans.',
      item: {
        id: 'seashell',
        icon: '🐚',
        name: 'Calcium Seashell',
        desc: 'Ocean mollusks build their sturdy, ribbed shells almost entirely out of calcium carbonate crystals.'
      }
    },
    {
      z: 21, sym: 'Sc', name: 'Scandium', catLabel: 'Transition Metal',
      bg1: '#e0e7ff', bg2: '#6366f1', fg: '#1e1b4b', glow: 'rgba(99, 102, 241, 0.46)',
      fact: 'A rare, silvery transition metal named after Scandinavia — predicted by Mendeleev before its discovery!',
      item: {
        id: 'alloy-bat',
        icon: '⚾',
        name: 'Scandium Baseball Bat',
        desc: 'Blending a pinch of scandium into aluminum creates an ultra-light, super-strong alloy used in pro bats and aircraft.'
      }
    },
    {
      z: 22, sym: 'Ti', name: 'Titanium', catLabel: 'Transition Metal',
      bg1: '#e2e8f0', bg2: '#64748b', fg: '#0f172a', glow: 'rgba(148, 163, 184, 0.48)',
      fact: 'Named after the Titans of Greek mythology — as strong as steel, yet nearly half the weight and impervious to rust.',
      item: {
        id: 'titanium-watch',
        icon: '⌚',
        name: 'Titanium Watch',
        desc: 'Feather-light, scratch-resistant, and rust-proof — titanium makes rugged watches, spacecraft frames, and jet engines.'
      }
    },
    {
      z: 23, sym: 'V', name: 'Vanadium', catLabel: 'Transition Metal',
      bg1: '#c4b5fd', bg2: '#7c3aed', fg: '#1e1038', glow: 'rgba(124, 58, 237, 0.48)',
      fact: 'Named after Vanadis, the Norse goddess of beauty, for the vivid rainbow colors of its chemical compounds.',
      item: {
        id: 'vanadium-wrench',
        icon: '🔧',
        name: 'Vanadium Steel Wrench',
        desc: 'Adding vanadium to steel creates ultra-tough chrome-vanadium alloys used in heavy-duty wrenches and gears.'
      }
    },
    {
      z: 24, sym: 'Cr', name: 'Chromium', catLabel: 'Transition Metal',
      bg1: '#f1f5f9', bg2: '#0284c7', fg: '#082f49', glow: 'rgba(56, 189, 248, 0.5)',
      fact: 'Named from the Greek “chroma” (color) — it gives rubies their red glow and chrome plating its mirror shine.',
      item: {
        id: 'chrome-trophy',
        icon: '🏆',
        name: 'Chrome Trophy',
        desc: 'Electroplated chromium forms an ultra-hard, mirror-bright finish that resists tarnish and shines for decades.'
      }
    },
    {
      z: 25, sym: 'Mn', name: 'Manganese', catLabel: 'Transition Metal',
      bg1: '#f5d0fe', bg2: '#a21caf', fg: '#2e0534', glow: 'rgba(192, 38, 211, 0.48)',
      fact: 'Hardens steel so dramatically that manganese-steel alloys actually get tougher the harder they are hit!',
      item: {
        id: 'steel-safe',
        icon: '🔐',
        name: 'Manganese Steel Safe',
        desc: 'High-manganese steel resists drilling and hammering — making it the metal of choice for bank vaults and safes.'
      }
    },
    {
      z: 26, sym: 'Fe', name: 'Iron', catLabel: 'Transition Metal',
      bg1: '#fecaca', bg2: '#b91c1c', fg: '#2b0606', glow: 'rgba(239, 68, 68, 0.5)',
      fact: 'The heavy metallic heart of Earth’s core — and the final element massive stars can fuse before going supernova!',
      power: 'Magnetically pulls heavy Iron Blocks behind you.',
      item: {
        id: 'iron-skillet',
        icon: '🍳',
        name: 'Cast-Iron Skillet',
        desc: 'Molten iron poured into sand molds makes heavy cast-iron skillets that hold heat evenly and last for generations.'
      }
    },
    {
      z: 27, sym: 'Co', name: 'Cobalt', catLabel: 'Transition Metal',
      bg1: '#93c5fd', bg2: '#1d4ed8', fg: '#0a1945', glow: 'rgba(37, 99, 235, 0.52)',
      fact: 'Used for thousands of years to tint glass and pottery an unmistakable deep royal blue — and named after German “kobold” goblins!',
      item: {
        id: 'cobalt-vase',
        icon: '🏺',
        name: 'Cobalt Blue Vase',
        desc: 'Even a tiny pinch of cobalt oxide turns molten glass and ceramic glaze a dazzling, permanent royal blue.'
      }
    },
    {
      z: 28, sym: 'Ni', name: 'Nickel', catLabel: 'Transition Metal',
      bg1: '#d1fae5', bg2: '#0d9488', fg: '#042f2e', glow: 'rgba(20, 184, 166, 0.48)',
      fact: 'Tough, silvery, and corrosion-resistant — nickel makes stainless steel shine and forms part of Earth’s inner core alongside iron.',
      item: {
        id: 'nickel-coin',
        icon: '🪙',
        name: 'Pure-Nickel 5¢ Coin',
        desc: 'From 1922 to 1981, Canada minted its iconic beaver 5-cent coins from 99.9% pure nickel — tough, shiny, and even magnetic!'
      }
    },
    {
      z: 29, sym: 'Cu', name: 'Copper', catLabel: 'Transition Metal',
      bg1: '#fed7aa', bg2: '#c2410c', fg: '#2b0d02', glow: 'rgba(234, 88, 12, 0.5)',
      fact: 'One of the best conductors of electricity on Earth — reddish-orange when polished, turning sea-green as it oxidizes.',
      power: 'Bridges Copper Sockets to power shuttle platforms.',
      item: {
        id: 'statue-of-liberty',
        icon: '🗽',
        name: 'Statue of Liberty',
        desc: 'Sheathed in 31 tons of pure copper! Originally shiny reddish-brown, decades of ocean air gave Lady Liberty her iconic sea-green patina.'
      }
    }
  ];

  EF.CHARACTERS = [
    {
      id: 'niels', name: 'Niels', fullName: 'Niels Bohr',
      bio: 'Built the Bohr model of the hydrogen atom, revealing how electrons jump between energy levels.',
      skin: '#f7d5ba', skinStroke: '#a16c49', hair: '#524944', tie: '#475569'
    },
    {
      id: 'female-pony', name: 'Cecilia', fullName: 'Cecilia Payne-Gaposchkin',
      bio: 'Proved that stars are made overwhelmingly of hydrogen and helium, transforming modern astronomy.',
      skin: '#fde2c4', skinStroke: '#b47449', hair: '#9c6d3b', tie: '#f43f5e', unlockLevel: 2
    },
    {
      id: 'maxwell', name: 'Maxwell', fullName: 'James Clerk Maxwell',
      bio: 'Unified electricity, magnetism, and light into a single theory of electromagnetic waves.',
      skin: '#f4cfb3', skinStroke: '#9a6845', hair: '#3f2e25', tie: '#dc2626', unlockLevel: 10
    },
    {
      id: 'robot', name: 'Unit-E', fullName: 'Unit-E',
      bio: 'A silicon-powered lab automaton built to haul heavy elements and assist with fusion experiments.',
      skin: '#cbd5e1', skinStroke: '#475569', hair: '#38bdf8', tie: '#22d3ee', unlockLevel: 14
    },
    {
      id: 'male-classic', name: 'Dmitri', fullName: 'Dmitri Mendeleev',
      bio: 'Created the Periodic Table of Elements and boldly predicted undiscovered elements from its gaps.',
      skin: '#f5cfb0', skinStroke: '#9a6b47', hair: '#5c4b41', tie: '#38bdf8', unlockLevel: 18
    },
    {
      id: 'female-bob', name: 'Marie', fullName: 'Marie Curie',
      bio: 'Pioneered research on radioactivity and discovered the elements polonium and radium.',
      skin: '#f3d4bc', skinStroke: '#9c6e4e', hair: '#4a2b20', tie: '#14b8a6', unlockLevel: 84
    },
    {
      id: 'male-einstein', name: 'Albert', fullName: 'Albert Einstein',
      bio: 'Showed that mass and energy are linked by E = mc² — the physics that powers fusion inside stars.',
      skin: '#f5d0b5', skinStroke: '#a16207', hair: '#e5e7eb', tie: '#f59e0b', unlockLevel: 99
    }
  ];

  // Periodic table coordinates: [atomicNumber, symbol, column(1-18), row(1-5)]
  EF.PTABLE_LAYOUT = [
    [1, 'H', 1, 1], [2, 'He', 18, 1],
    [3, 'Li', 1, 2], [4, 'Be', 2, 2], [5, 'B', 13, 2], [6, 'C', 14, 2], [7, 'N', 15, 2], [8, 'O', 16, 2], [9, 'F', 17, 2], [10, 'Ne', 18, 2],
    [11, 'Na', 1, 3], [12, 'Mg', 2, 3], [13, 'Al', 13, 3], [14, 'Si', 14, 3], [15, 'P', 15, 3], [16, 'S', 16, 3], [17, 'Cl', 17, 3], [18, 'Ar', 18, 3],
    [19, 'K', 1, 4], [20, 'Ca', 2, 4], [21, 'Sc', 3, 4], [22, 'Ti', 4, 4], [23, 'V', 5, 4], [24, 'Cr', 6, 4], [25, 'Mn', 7, 4], [26, 'Fe', 8, 4],
    [27, 'Co', 9, 4], [28, 'Ni', 10, 4], [29, 'Cu', 11, 4], [30, 'Zn', 12, 4], [31, 'Ga', 13, 4], [32, 'Ge', 14, 4], [33, 'As', 15, 4],
    [34, 'Se', 16, 4], [35, 'Br', 17, 4], [36, 'Kr', 18, 4],
    [37, 'Rb', 1, 5], [38, 'Sr', 2, 5], [39, 'Y', 3, 5], [40, 'Zr', 4, 5], [41, 'Nb', 5, 5], [42, 'Mo', 6, 5], [43, 'Tc', 7, 5], [44, 'Ru', 8, 5],
    [45, 'Rh', 9, 5], [46, 'Pd', 10, 5], [47, 'Ag', 11, 5], [48, 'Cd', 12, 5], [49, 'In', 13, 5], [50, 'Sn', 14, 5], [51, 'Sb', 15, 5],
    [52, 'Te', 16, 5], [53, 'I', 17, 5], [54, 'Xe', 18, 5]
  ];
})();
