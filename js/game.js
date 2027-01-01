(() => {
  'use strict';

  const EF = (window.EF = window.EF || {});
  const { GRID_COLS, GRID_ROWS, MAX_ELEMENT_Z, ELEMENTS, LEVELS, Z } = EF;

  const STORAGE_KEY = 'element-fusion-progress-v1';

  function trackEvent(name, params = {}) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', name, params);
    }
  }

  const sfx = new EF.SoundFX();
  const keys = new Set();

  let tileSize = 68;
  let viewW = 0;
  let viewH = 0;
  let camX = 0;
  let camY = 0;
  let roomTransition = 0;
  let lastFrame = performance.now();

  const state = {
    levelIndex: 0,
    blocks: [],
    ironBlocks: [],
    pulledIronId: null,
    canisters: [],
    batteries: [],
    terminals: [],
    bots: [],
    activeBotId: null,
    seenBotInstruction: false,
    conveyors: [],
    portals: [],
    copperSockets: [],
    shuttles: [],
    canisterMap: new Map(),
    batteryMap: new Map(),
    terminalMap: new Map(),
    conveyorMap: new Map(),
    portalMap: new Map(),
    copperSocketMap: new Map(),
    shuttleTrackSet: new Set(),
    beltTimer: 0,
    walls: new Set(),
    pits: new Set(),
    vacuums: new Set(),
    waters: new Set(),
    toxicWaters: new Set(),
    woodDoors: new Set(),
    botZones: new Set(),
    darks: new Set(),
    darkList: [],
    push: { blockId: null, dx: 0, dy: 0, progress: 0 },
    nextBlockId: 1,
    discovered: new Set([1]),
    clearedLevels: new Set(),
    seenLevels: new Set(),
    seenDiscoverInstructions: new Set(),
    seenIntroCutscene: false,
    collectedItems: new Set(),
    spawnedItem: null,
    unlockedMaxLevel: 1,
    characterId: 'niels',
    doorOpen: false,
    levelWon: false,
    player: {
      gx: 1,
      gy: 3,
      x: 1.5,
      y: 3.5,
      fx: 1,
      fy: 0,
      carrying: null,
      walkPhase: 0,
      moving: false,
      onConveyor: false,
      turnPause: 0,
      stepFromX: 1,
      stepFromY: 3,
      stepT: 1,
      ignorePortalId: null
    },
    particles: [],
    rings: [],
    floaters: [],
    purifyWaves: [],
    screenShake: 0
  };

  function saveProgress() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          unlockedMaxLevel: state.unlockedMaxLevel,
          clearedLevels: [...state.clearedLevels],
          discovered: [...state.discovered],
          seenLevels: [...state.seenLevels],
          seenDiscoverInstructions: [...state.seenDiscoverInstructions],
          seenIntroCutscene: state.seenIntroCutscene,
          collectedItems: [...state.collectedItems],
          seenBotInstruction: state.seenBotInstruction,
          characterId: state.characterId,
          soundEnabled: sfx.enabled
        })
      );
    } catch (_) {
      // Ignore storage errors (private mode / quota)
    }
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const data = JSON.parse(raw);
      if (typeof data.unlockedMaxLevel === 'number' && Number.isFinite(data.unlockedMaxLevel)) {
        state.unlockedMaxLevel = Math.max(1, Math.min(LEVELS.length, Math.floor(data.unlockedMaxLevel)));
      }
      if (Array.isArray(data.clearedLevels)) {
        state.clearedLevels = new Set(data.clearedLevels.filter((id) => id >= 1 && id <= LEVELS.length));
        if (state.clearedLevels.size > 0) {
          const maxCleared = Math.max(...state.clearedLevels);
          state.unlockedMaxLevel = Math.max(state.unlockedMaxLevel, Math.min(LEVELS.length, maxCleared + 1));
        }
      }
      if (Array.isArray(data.discovered)) {
        state.discovered = new Set([1, ...data.discovered.filter((z) => z >= 1 && z <= MAX_ELEMENT_Z)]);
      }
      if (Array.isArray(data.seenLevels)) {
        state.seenLevels = new Set(data.seenLevels.filter((id) => id >= 1 && id <= LEVELS.length));
      }
      if (Array.isArray(data.seenDiscoverInstructions)) {
        state.seenDiscoverInstructions = new Set(data.seenDiscoverInstructions.filter((id) => id >= 1 && id <= LEVELS.length));
      }
      if (Array.isArray(data.collectedItems)) {
        state.collectedItems = new Set(data.collectedItems.filter((z) => z >= 1 && z <= MAX_ELEMENT_Z));
      }
      if (typeof data.seenBotInstruction === 'boolean') {
        state.seenBotInstruction = data.seenBotInstruction;
      }
      if (typeof data.seenIntroCutscene === 'boolean') {
        state.seenIntroCutscene = data.seenIntroCutscene;
      }
      if (typeof data.characterId === 'string') {
        const ch = EF.CHARACTERS.find((c) => c.id === data.characterId);
        if (ch && (!ch.unlockLevel || state.clearedLevels.has(ch.unlockLevel))) {
          state.characterId = ch.id;
        }
      }
      if (typeof data.soundEnabled === 'boolean') {
        sfx.setEnabled(data.soundEnabled);
      }
    } catch (_) {
      // Ignore corrupted or blocked storage
    }
  }

  // ---------- UI & Renderer ----------
  const ui = EF.createUI({
    onReset: () => {
      const lvl = currentLevel();
      trackEvent('level_reset', { level_id: lvl.id, level_title: lvl.title });
      loadLevel(state.levelIndex);
    },
    onOpenLevels: () => ui.openLevelsModal('choose', state),
    onOpenNotes: () => ui.openNotesModal(state),
    onOpenItems: () => ui.openItemsModal(state),
    onResetAll: () => resetAllProgress(),
    onReplayIntro: () => {
      if (!cutscene) return;
      sfx.stopMusic();
      cutscene.play(() => {
        if (!state.levelWon && !ui.isStartScreenOpen()) {
          sfx.playMusic(currentLevel().id);
        }
        ui.dom.canvas.focus({ preventScroll: true });
      });
    },
    onSelectLevel: (idx) => loadLevel(idx),
    onSelectCharacter: (id) => {
      state.characterId = id;
      saveProgress();
    },
    onStartGame: () => {
      sfx.ensure();
      if (state.unlockedMaxLevel === 1 && !state.seenIntroCutscene && cutscene) {
        sfx.stopMusic();
        cutscene.play(() => {
          state.seenIntroCutscene = true;
          saveProgress();
          loadLevel(0, { skipIntro: true, showInstruction: true });
        });
        return;
      }
      const idx = Math.max(0, Math.min(LEVELS.length - 1, state.unlockedMaxLevel - 1));
      loadLevel(idx);
    },
    onToggleSound: () => {
      const audible = typeof sfx.isAudible === 'function' ? sfx.isAudible() : sfx.enabled;
      if (sfx.enabled && !audible) {
        sfx.unlocked = false;
        if (typeof sfx.unlock === 'function') sfx.unlock();
        syncHUD();
        sfx.pickup(1);
        return;
      }
      sfx.setEnabled(!sfx.enabled);
      saveProgress();
      if (sfx.enabled) {
        sfx.unlocked = false;
        if (typeof sfx.unlock === 'function') sfx.unlock();
        sfx.pickup(1);
      }
      syncHUD();
    },
    onModalOpen: (opts) => {
      keys.clear();
      clearTouchDir();
      if (opts && opts.keepMusic) {
        if (!state.levelWon && !ui.isStartScreenOpen()) {
          sfx.playMusic(currentLevel().id);
        }
      } else {
        sfx.stopMusic();
      }
    },
    onModalClose: () => {
      keys.clear();
      ui.dom.canvas.focus({ preventScroll: true });
      if (!state.levelWon && !ui.isStartScreenOpen()) {
        sfx.playMusic(currentLevel().id);
      }
    }
  });

  const ctx = ui.dom.canvas.getContext('2d');

  // ---------- Level / Grid Helpers ----------
  function currentLevel() {
    return LEVELS[state.levelIndex];
  }

  function levelCols(lvl = currentLevel()) {
    return lvl.cols || GRID_COLS;
  }

  function levelRows(lvl = currentLevel()) {
    return lvl.rows || GRID_ROWS;
  }

  function levelWallRight(lvl = currentLevel()) {
    if (lvl.noRightWall) return -1;
    return levelCols(lvl) - 3;
  }

  function levelFlagCol(lvl = currentLevel()) {
    return levelCols(lvl) - 2;
  }

  function currentFlag() {
    return currentLevel().flag || { x: levelFlagCol(), y: 3 };
  }

  function speedMultiplier(carriedZ) {
    if (!carriedZ) return 1;
    // Carbon (#6) gives a speed boost!
    if (carriedZ === Z.C) return 1.35;
    // Sodium (#11) glides smoothly at 80% speed while floating on water
    if (carriedZ === Z.Na && (isWater(state.player.gx, state.player.gy) || isWater(state.player.stepFromX, state.player.stepFromY))) {
      return 0.8;
    }
    return Math.max(0.5, 1 / (1 + carriedZ * 0.055));
  }

  function pushDuration(z) {
    // Snappy 100ms base push for Hydrogen, scaling slower for heavier elements
    return 0.1 * (1 + (z - 1) * 0.14);
  }

  function activeActor() {
    if (state.activeBotId) {
      const bot = state.bots.find((b) => b.id === state.activeBotId);
      if (bot) return bot;
    }
    return state.player;
  }

  function targetCamX() {
    const maxScroll = Math.max(0, levelCols() * tileSize - viewW);
    return Math.max(0, Math.min(maxScroll, activeActor().x * tileSize - viewW / 2));
  }

  function targetCamY() {
    const maxScroll = Math.max(0, levelRows() * tileSize - viewH);
    return Math.max(0, Math.min(maxScroll, activeActor().y * tileSize - viewH / 2));
  }

  function tileKey(gx, gy) {
    return gy * 1024 + gx;
  }

  function getBlockAt(gx, gy) {
    return state.blocks.find((b) => b.x === gx && b.y === gy) || null;
  }

  function getIronBlockAt(gx, gy) {
    return state.ironBlocks.find((ib) => ib.x === gx && ib.y === gy) || null;
  }

  function getCanisterAt(gx, gy) {
    return state.canisterMap.get(tileKey(gx, gy)) || null;
  }

  function getBatteryAt(gx, gy) {
    return state.batteryMap.get(tileKey(gx, gy)) || null;
  }

  function getTerminalAt(gx, gy) {
    return state.terminalMap.get(tileKey(gx, gy)) || null;
  }

  function getBotAt(gx, gy, ignoreId = null) {
    return state.bots.find((b) => b.id !== ignoreId && b.gx === gx && b.gy === gy) || null;
  }

  function getConveyorAt(gx, gy) {
    return state.conveyorMap.get(tileKey(gx, gy)) || null;
  }

  function getPortalAt(gx, gy) {
    return state.portalMap.get(tileKey(gx, gy)) || null;
  }

  function getPortalPair(portal) {
    return state.portals.find((pt) => pt.id === portal.pairId) || null;
  }

  function getCopperSocketAt(gx, gy) {
    return state.copperSocketMap.get(tileKey(gx, gy)) || null;
  }

  function isCircuitPowered(circuitId) {
    if (!circuitId) return true;
    return state.copperSockets.some((cs) => {
      if (cs.id !== circuitId) return false;
      const blk = getBlockAt(cs.x, cs.y);
      return Boolean(blk && blk.z === Z.Cu);
    });
  }

  function getShuttleAt(gx, gy) {
    return state.shuttles.find((sh) => sh.x === gx && sh.y === gy) || null;
  }

  function isShuttleTrack(gx, gy) {
    return state.shuttleTrackSet.has(`${gx},${gy}`);
  }

  function isConveyorPowered(cv) {
    if (!cv) return false;
    if (!cv.powerId) return true;
    const bat = state.batteries.find((b) => b.powerId === cv.powerId);
    return !!(bat && bat.powered);
  }

  function isPit(gx, gy) {
    return state.pits.has(`${gx},${gy}`);
  }

  function isVacuum(gx, gy) {
    return state.vacuums.has(`${gx},${gy}`);
  }

  function isWater(gx, gy) {
    return state.waters.has(`${gx},${gy}`);
  }

  function isToxicWater(gx, gy) {
    return state.toxicWaters.has(`${gx},${gy}`);
  }

  function isWoodDoor(gx, gy) {
    return state.woodDoors.has(`${gx},${gy}`);
  }

  function isDark(gx, gy) {
    return state.darks.has(`${gx},${gy}`);
  }

  function isBotZone(gx, gy) {
    return state.botZones.has(`${gx},${gy}`);
  }

  function isWall(gx, gy) {
    const cols = levelCols();
    const rows = levelRows();
    if (gx <= 0 || gy <= 0 || gx >= cols - 1 || gy >= rows - 1) return true;
    if (gx === levelFlagCol()) return false;
    const canister = getCanisterAt(gx, gy);
    if (canister) return canister.loaded < canister.count;
    if (getBatteryAt(gx, gy)) return true;
    if (getTerminalAt(gx, gy)) return true;
    const cv = getConveyorAt(gx, gy);
    if (cv && !isConveyorPowered(cv)) return true;
    if (gx === levelWallRight()) return true;
    return state.walls.has(`${gx},${gy}`);
  }

  function targetTile() {
    const a = activeActor();
    return { x: a.gx + a.fx, y: a.gy + a.fy };
  }

  function isPickupAllowed() {
    const lvl = currentLevel();
    return Boolean(lvl.allowPickup || (lvl.allowPickupOnDiscover && state.discovered.has(lvl.tableZ)));
  }

  function syncHUD() {
    const carrying = state.player.carrying;
    const soundOn = typeof sfx.isAudible === 'function' ? sfx.isAudible() : sfx.enabled;
    ui.renderHUD({
      level: currentLevel(),
      allowPickup: isPickupAllowed(),
      carrying,
      speedPct: Math.round(speedMultiplier(carrying) * 100),
      soundEnabled: soundOn,
      controllingBot: state.activeBotId !== null
    });
  }

  sfx.onStateChange = () => syncHUD();

  // ---------- FX Helpers ----------
  function spawnBurst(gx, gy, color, big = false) {
    const cx = (gx + 0.5) * tileSize;
    const cy = (gy + 0.5) * tileSize;
    const count = big ? 28 : 16;
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const spd = (big ? 85 : 55) + Math.random() * 110;
      state.particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        size: 2.5 + Math.random() * (big ? 4 : 2.6),
        life: 1,
        color
      });
    }
    state.rings.push({ x: cx, y: cy, r: tileSize * 0.2, maxR: tileSize * (big ? 1.5 : 1.05), life: 1, color });
  }

  function spawnFloater(gx, gy, text, color) {
    const cx = (gx + 0.5) * tileSize;
    const topY = Math.max(26, gy * tileSize - 8);
    const safeX = Math.min(Math.max(cx, 66), levelCols() * tileSize - 66);
    state.floaters.push({ x: safeX, y: topY, text, color, life: 1 });
  }

  // ---------- Rules & Interactions ----------
  function evaluateFusion(zA, zB) {
    const sum = zA + zB;
    const lvl = currentLevel();
    if (sum > MAX_ELEMENT_Z || sum > lvl.capZ) {
      return { ok: false, sum, short: "Can't fuse yet", reason: "You can't fuse those yet." };
    }
    return { ok: true, sum, el: ELEMENTS[sum], isNew: !state.discovered.has(sum) };
  }

  function checkGoals() {
    const allOpen = state.canisters.every((c) => c.loaded >= c.count);
    const newlyAllOpen = allOpen && !state.doorOpen;
    state.doorOpen = allOpen;
    if (newlyAllOpen) {
      sfx.doorOpen();
      const el = ELEMENTS[currentLevel().tableZ];
      if (el && el.item) {
        const src = state.canisters[0] || currentFlag();
        const flag = currentFlag();
        state.spawnedItem = {
          z: el.z,
          item: el.item,
          fromX: src.x,
          fromY: src.y,
          x: flag.x,
          y: flag.y,
          t: 0
        };
        spawnBurst(flag.x, flag.y, '#ffd166', true);
      } else {
        ui.showToast('Gate open! Walk to the exit →', 'discover');
      }
      syncHUD();
    }
  }

  function fuseBlocks(sourceZ, targetBlock) {
    const check = evaluateFusion(sourceZ, targetBlock.z);
    if (!check.ok) {
      targetBlock.shake = 0.32;
      state.screenShake = 0.14;
      sfx.blocked();
      ui.showToast(check.reason, 'warn');
      return false;
    }

    targetBlock.z = check.el.z;
    targetBlock.pop = 1;
    state.screenShake = check.el.z >= 4 ? 0.22 : 0.12;

    const lvl = currentLevel();
    const shouldShowDiscoverModal =
      check.el.z === lvl.tableZ &&
      Boolean(lvl.discoverInstruction) &&
      !state.seenDiscoverInstructions.has(lvl.id);

    if (check.isNew) {
      state.discovered.add(check.el.z);
    }
    if (shouldShowDiscoverModal) {
      state.seenDiscoverInstructions.add(lvl.id);
    }
    if (check.isNew || shouldShowDiscoverModal) {
      saveProgress();
    }

    if (check.isNew && check.el.z === lvl.tableZ) {
      const discoverInst = shouldShowDiscoverModal ? lvl.discoverInstruction : null;
      ui.showDiscoverySplash(check.el, discoverInst ? () => {
        if (!state.levelWon && !ui.isAnyModalOpen() && currentLevel().id === lvl.id) {
          ui.openInstructionModal(discoverInst);
        }
      } : null);
    } else if (shouldShowDiscoverModal) {
      if (!state.levelWon && !ui.isAnyModalOpen()) {
        ui.openInstructionModal(lvl.discoverInstruction);
      }
    }

    spawnBurst(targetBlock.x, targetBlock.y, check.el.bg1, check.isNew || check.el.z >= 4);
    spawnFloater(targetBlock.x, targetBlock.y, `${check.el.sym} (${check.el.z})`, check.isNew ? '#ffd166' : check.el.bg1);
    sfx.fuse(check.el.z, check.isNew);
    syncHUD();
    ui.renderDiscovery(state.discovered);
    checkGoals();
    return true;
  }

  function loadIntoCanister(z, canister) {
    if (canister.loaded >= canister.count) {
      sfx.blocked();
      ui.showToast('That loader is already full.', 'warn');
      return false;
    }
    if (z !== canister.z) {
      sfx.blocked();
      ui.showToast(`That loader needs ${ELEMENTS[canister.z].sym} (${canister.z}).`, 'warn');
      return false;
    }
    canister.loaded += 1;
    canister.pulse = 1;
    state.screenShake = 0.14;
    const el = ELEMENTS[canister.z];
    spawnBurst(canister.x, canister.y, el.bg1, true);
    spawnFloater(
      canister.x,
      canister.y,
      canister.count > 1 ? `${el.sym} ${canister.loaded}/${canister.count}` : `${el.sym} Loaded!`,
      '#4ade80'
    );
    sfx.fuse(canister.z, true);
    syncHUD();
    checkGoals();
    return true;
  }

  function loadIntoBattery(z, battery) {
    if (battery.powered) {
      sfx.blocked();
      ui.showToast('That battery is already powered.', 'warn');
      return false;
    }
    if (z !== battery.z) {
      sfx.blocked();
      ui.showToast(`Battery needs ${ELEMENTS[battery.z].sym} (${battery.z}).`, 'warn');
      return false;
    }
    battery.powered = true;
    battery.pulse = 1;
    state.screenShake = 0.16;
    spawnBurst(battery.x, battery.y, '#ffd166', true);
    spawnFloater(battery.x, battery.y, 'Belt ON! ⚡', '#ffd166');
    sfx.doorOpen();
    ui.showToast('Conveyor belt powered on!', 'discover');
    return true;
  }

  function loadIntoTerminal(z, terminal) {
    if (terminal.powered) {
      sfx.blocked();
      ui.showToast('Terminal is already online — press Space to connect.', 'warn');
      return false;
    }
    if (z !== terminal.z) {
      sfx.blocked();
      ui.showToast(`Terminal needs ${ELEMENTS[terminal.z].sym} (${terminal.z}).`, 'warn');
      return false;
    }
    terminal.powered = true;
    terminal.pulse = 1;
    state.screenShake = 0.16;
    spawnBurst(terminal.x, terminal.y, '#38bdf8', true);
    spawnFloater(terminal.x, terminal.y, 'Terminal ON! 💻', '#7dd3fc');
    sfx.doorOpen();
    ui.showToast('Terminal online! Press Space at the terminal to control the robot.', 'discover');
    return true;
  }

  function purifyTile(x, y) {
    const key = `${x},${y}`;
    if (!state.toxicWaters.has(key)) return false;
    state.toxicWaters.delete(key);
    state.waters.add(key);
    spawnBurst(x, y, '#67e8f9', false);
    return true;
  }

  function purifyToxicPool(startX, startY) {
    const startKey = `${startX},${startY}`;
    if (!state.toxicWaters.has(startKey)) return 0;

    // BFS outward ring-by-ring so the cleaning wave ripples visibly across the pool
    const queue = [[startX, startY, 0]];
    const visited = new Set([startKey]);
    const waveRings = [];
    let total = 0;

    while (queue.length > 0) {
      const [cx, cy, dist] = queue.shift();
      if (!waveRings[dist]) waveRings[dist] = [];
      waveRings[dist].push([cx, cy]);
      total++;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = cx + dx;
        const ny = cy + dy;
        const nk = `${nx},${ny}`;
        if (!visited.has(nk) && state.toxicWaters.has(nk)) {
          visited.add(nk);
          queue.push([nx, ny, dist + 1]);
        }
      }
    }

    // Purify the impact tile immediately, then animate outward rings every ~48ms
    if (waveRings[0]) {
      for (const [x, y] of waveRings[0]) purifyTile(x, y);
    }
    if (waveRings.length > 1) {
      state.purifyWaves.push({
        rings: waveRings.slice(1),
        idx: 0,
        timer: 0,
        interval: 0.085
      });
    }
    return total;
  }

  // Single source of truth for delivering an element (z) onto a tile (tx, ty):
  // returns 'consumed' (loaded/fused), 'blocked' (wrong element/full/cap), or 'empty' (no interactive target).
  function interactElementWithTile(z, tx, ty) {
    if (getIronBlockAt(tx, ty)) {
      sfx.blocked();
      ui.showToast('Heavy Iron Block! Hold Fe (26) and press Space to pull it.', 'warn');
      return 'blocked';
    }
    if (isWoodDoor(tx, ty)) {
      if (z === Z.S) {
        state.woodDoors.delete(`${tx},${ty}`);
        state.screenShake = 0.28;
        spawnBurst(tx, ty, '#f59e0b', true);
        spawnBurst(tx, ty, '#b45309', true);
        spawnFloater(tx, ty, 'BOOM! 💥', '#fef08a');
        sfx.fuse(Z.S, true);
        sfx.doorOpen();
        ui.showToast('Kaboom! Wooden door blasted open!', 'discover');
        return 'consumed';
      }
      sfx.blocked();
      ui.showToast('Rickety wooden door! Use S (16) to blast it open.', 'warn');
      return 'blocked';
    }
    if (isToxicWater(tx, ty)) {
      if (z === Z.Cl) {
        purifyToxicPool(tx, ty);
        state.screenShake = 0.2;
        spawnFloater(tx, ty, 'Purified! ✨', '#a7f3d0');
        sfx.doorOpen();
        ui.showToast('Pool purified! Float across with Na (11).', 'discover');
        return 'consumed';
      }
      sfx.blocked();
      ui.showToast('Toxic water! Drop Cl (17) to purify it first.', 'warn');
      return 'blocked';
    }
    const battery = getBatteryAt(tx, ty);
    if (battery) return loadIntoBattery(z, battery) ? 'consumed' : 'blocked';

    const terminal = getTerminalAt(tx, ty);
    if (terminal) return loadIntoTerminal(z, terminal) ? 'consumed' : 'blocked';

    const canister = getCanisterAt(tx, ty);
    if (canister) return loadIntoCanister(z, canister) ? 'consumed' : 'blocked';

    const targetBlock = getBlockAt(tx, ty);
    if (targetBlock) return fuseBlocks(z, targetBlock) ? 'consumed' : 'blocked';

    return 'empty';
  }

  // Teleports a block entering `portal` while moving in (dirX, dirY) out past its paired portal.
  // Returns true if the block teleported or was consumed at the exit, false if the exit was blocked.
  function teleportBlockThroughPortal(block, portal, dirX, dirY) {
    const dest = getPortalPair(portal);
    if (!dest) return false;
    const dirs = [
      [dirX, dirY],
      [1, 0], [-1, 0], [0, 1], [0, -1]
    ];
    const outX = dest.x + dirX;
    const outY = dest.y + dirY;

    const portalResult = interactElementWithTile(block.z, outX, outY);
    if (portalResult !== 'empty') {
      if (portalResult === 'consumed') {
        state.blocks = state.blocks.filter((b) => b.id !== block.id);
        spawnBurst(portal.x, portal.y, portal.color, false);
        spawnBurst(dest.x, dest.y, dest.color, false);
        sfx.portal();
        return true;
      }
      return false;
    }

    for (const [ox, oy] of dirs) {
      const tx = dest.x + ox;
      const ty = dest.y + oy;
      if (!isWall(tx, ty) && !isWoodDoor(tx, ty) && !getIronBlockAt(tx, ty) && !isPit(tx, ty) && !(isShuttleTrack(tx, ty) && !getShuttleAt(tx, ty)) && !isVacuum(tx, ty) && !isWater(tx, ty) && !isToxicWater(tx, ty) && !getBlockAt(tx, ty) && !getPortalAt(tx, ty)) {
        block.x = tx;
        block.y = ty;
        block.onBelt = false;
        block.drawX = dest.x;
        block.drawY = dest.y;
        spawnBurst(portal.x, portal.y, portal.color, false);
        spawnBurst(dest.x, dest.y, dest.color, false);
        sfx.portal();
        return true;
      }
    }
    return false;
  }

  function attemptPush(block, dirX, dirY) {
    const nx = block.x + dirX;
    const ny = block.y + dirY;

    const directResult = interactElementWithTile(block.z, nx, ny);
    if (directResult !== 'empty') {
      if (directResult === 'consumed') state.blocks = state.blocks.filter((b) => b.id !== block.id);
      else block.shake = 0.28;
      return;
    }

    if (isPit(nx, ny)) {
      block.shake = 0.25;
      sfx.blocked();
      ui.showToast('Gap ahead! Lift He (2) to float across.', 'warn');
      return;
    }

    if (isShuttleTrack(nx, ny) && !getShuttleAt(nx, ny)) {
      block.shake = 0.25;
      sfx.blocked();
      ui.showToast('Shuttle rail ahead! Wait for the platform.', 'warn');
      return;
    }

    if (isVacuum(nx, ny)) {
      block.shake = 0.25;
      sfx.blocked();
      ui.showToast('Vacuum ahead! Carry O (8) to cross space.', 'warn');
      return;
    }

    if (isWater(nx, ny)) {
      block.shake = 0.25;
      sfx.blocked();
      ui.showToast('Water ahead! Lift Na (11) to float across.', 'warn');
      return;
    }

    if (isWall(nx, ny)) {
      block.shake = 0.22;
      sfx.blocked();
      return;
    }

    const pushSocket = getCopperSocketAt(nx, ny);
    if (pushSocket && block.z !== Z.Cu) {
      block.shake = 0.25;
      sfx.blocked();
      ui.showToast('Copper Socket needs Cu (29).', 'warn');
      return;
    }

    const nextPortal = getPortalAt(nx, ny);
    if (nextPortal) {
      if (!teleportBlockThroughPortal(block, nextPortal, dirX, dirY)) {
        block.shake = 0.28;
        sfx.blocked();
        ui.showToast('Exit portal is blocked!', 'warn');
      }
      return;
    }

    block.x = nx;
    block.y = ny;
    sfx.drop(block.z);
  }

  function performAction() {
    if (state.levelWon || ui.isAnyModalOpen()) return;
    if (!isPickupAllowed()) {
      ui.showToast('Hold an arrow key to push blocks together!');
      return;
    }
    sfx.ensure();

    // If currently piloting a remote bulldozer bot, Space/Action disconnects back to the scientist
    if (state.activeBotId !== null) {
      state.activeBotId = null;
      state.push = { blockId: null, dx: 0, dy: 0, progress: 0 };
      sfx.drop(4);
      syncHUD();
      ui.showToast('Returned to scientist');
      return;
    }

    // If magnetically pulling an Iron Block, Space/Action releases the magnet
    if (state.pulledIronId !== null) {
      state.pulledIronId = null;
      sfx.drop(Z.Fe);
      syncHUD();
      ui.showToast('Magnet released');
      return;
    }

    const t = targetTile();
    const frontTerminal = getTerminalAt(t.x, t.y);
    const frontIron = getIronBlockAt(t.x, t.y);
    const block = getBlockAt(t.x, t.y);
    const carrying = state.player.carrying;

    if (carrying === Z.Fe && frontIron) {
      state.pulledIronId = frontIron.id;
      sfx.pickup(Z.Fe);
      spawnBurst(frontIron.x, frontIron.y, '#f87171', false);
      syncHUD();
      ui.showToast(EF.isTouchUI() ? 'Magnet locked! Walk to pull, tap ✋ to release.' : 'Magnet locked! Walk to pull, press Space to release.', 'discover');
      return;
    }

    if (carrying === null) {
      if (frontTerminal) {
        if (!frontTerminal.powered) {
          sfx.blocked();
          ui.showToast(`Load ${ELEMENTS[frontTerminal.z].sym} (${frontTerminal.z}) to power the terminal.`, 'warn');
          return;
        }
        state.activeBotId = frontTerminal.botId;
        state.push = { blockId: null, dx: 0, dy: 0, progress: 0 };
        sfx.portal();
        syncHUD();
        if (!state.seenBotInstruction) {
          state.seenBotInstruction = true;
          saveProgress();
          ui.openInstructionModal({
            kind: 'robot-control',
            text: 'Push blocks with the bulldozer bot!<br>Press Space anytime to return to your scientist.'
          });
        }
        return;
      }
      if (!block) return;
      const pickedSocket = getCopperSocketAt(block.x, block.y);
      state.blocks = state.blocks.filter((b) => b.id !== block.id);
      state.player.carrying = block.z;
      sfx.pickup(block.z);
      if (pickedSocket && block.z === Z.Cu) {
        spawnBurst(block.x, block.y, '#fb923c', false);
        spawnFloater(block.x, block.y, 'Circuit OFF', '#fdba74');
      }
      syncHUD();
      return;
    }

    const dropResult = interactElementWithTile(carrying, t.x, t.y);
    if (dropResult !== 'empty') {
      if (dropResult === 'consumed') {
        state.player.carrying = null;
        syncHUD();
      }
      return;
    }

    if (isPit(state.player.gx, state.player.gy) || isPit(t.x, t.y)) {
      sfx.blocked();
      ui.showToast('Can’t drop while floating over a gap!', 'warn');
      return;
    }
    if (isShuttleTrack(t.x, t.y) && !getShuttleAt(t.x, t.y)) {
      sfx.blocked();
      ui.showToast('Can’t drop onto an empty shuttle rail!', 'warn');
      return;
    }
    if (isVacuum(t.x, t.y) || (carrying === Z.O && isVacuum(state.player.gx, state.player.gy))) {
      sfx.blocked();
      ui.showToast('Can’t drop elements into vacuum!', 'warn');
      return;
    }
    if (isWater(state.player.gx, state.player.gy) || isWater(t.x, t.y)) {
      sfx.blocked();
      ui.showToast('Can’t drop elements in water!', 'warn');
      return;
    }
    if (isWall(t.x, t.y)) {
      sfx.blocked();
      ui.showToast('Can’t drop a block there.', 'warn');
      return;
    }

    const dropPortal = getPortalAt(t.x, t.y);
    if (dropPortal) {
      const tempBlock = {
        id: state.nextBlockId++,
        x: t.x,
        y: t.y,
        z: carrying,
        drawX: t.x,
        drawY: t.y,
        pop: 0.7,
        shake: 0
      };
      state.blocks.push(tempBlock);
      if (teleportBlockThroughPortal(tempBlock, dropPortal, state.player.fx, state.player.fy)) {
        state.player.carrying = null;
        syncHUD();
      } else {
        state.blocks = state.blocks.filter((b) => b.id !== tempBlock.id);
        sfx.blocked();
        ui.showToast('Exit portal is blocked!', 'warn');
      }
      return;
    }

    const dropSocket = getCopperSocketAt(t.x, t.y);
    if (dropSocket && carrying !== Z.Cu) {
      sfx.blocked();
      ui.showToast('Copper Socket needs Cu (29).', 'warn');
      return;
    }
    state.blocks.push({
      id: state.nextBlockId++,
      x: t.x,
      y: t.y,
      z: carrying,
      drawX: t.x,
      drawY: t.y,
      pop: 0.7,
      shake: 0
    });
    state.player.carrying = null;
    if (dropSocket && carrying === Z.Cu) {
      sfx.doorOpen();
      spawnBurst(t.x, t.y, '#fb923c', true);
      spawnFloater(t.x, t.y, 'Circuit ON! ⚡', '#fed7aa');
    } else {
      sfx.drop(carrying);
    }
    syncHUD();
  }

  function getContextBadge(tgt) {
    if (state.activeBotId !== null) return null;
    const tgtBlock = getBlockAt(tgt.x, tgt.y);
    const tgtCanister = getCanisterAt(tgt.x, tgt.y);
    const tgtBattery = getBatteryAt(tgt.x, tgt.y);
    const tgtTerminal = getTerminalAt(tgt.x, tgt.y);
    const tgtConveyor = getConveyorAt(tgt.x, tgt.y);
    const tgtSocket = getCopperSocketAt(tgt.x, tgt.y);
    if (isWall(tgt.x, tgt.y) && !tgtBlock && !tgtCanister && !tgtBattery && !tgtTerminal && !tgtConveyor) return null;

    if (state.player.carrying === null && tgtBlock && tgtSocket && tgtBlock.z === Z.Cu) {
      return { text: EF.isTouchUI() ? '✋ Unplug Cu' : '[Space] Unplug Cu', color: '#fed7aa', border: '#fb923c' };
    }
    if (tgtSocket && !tgtBlock) {
      if (state.player.carrying === Z.Cu) {
        return { text: '⚡ Power Circuit', color: '#fed7aa', border: '#fb923c' };
      }
      return { text: 'Needs Cu (29)', color: state.player.carrying === null ? '#fed7aa' : '#ffc2cb', border: state.player.carrying === null ? '#fb923c' : '#ff6b81' };
    }

    if (state.player.carrying !== null && tgtBlock) {
      const check = evaluateFusion(state.player.carrying, tgtBlock.z);
      return check.ok
        ? {
            text: `${ELEMENTS[state.player.carrying].sym} + ${ELEMENTS[tgtBlock.z].sym} → ${check.el.sym} (${check.el.z})`,
            color: check.isNew ? '#ffd166' : '#bbf7d0',
            border: check.isNew ? '#ffd166' : '#4ade80'
          }
        : { text: check.short, color: '#ffc2cb', border: '#ff6b81' };
    }
    if (state.player.carrying !== null && tgtBattery && !tgtBattery.powered && state.player.carrying !== tgtBattery.z) {
      return { text: `Battery needs ${ELEMENTS[tgtBattery.z].sym} (${tgtBattery.z})`, color: '#ffc2cb', border: '#ff6b81' };
    }
    if (state.player.carrying !== null && tgtTerminal && !tgtTerminal.powered && state.player.carrying !== tgtTerminal.z) {
      return { text: `Terminal needs ${ELEMENTS[tgtTerminal.z].sym} (${tgtTerminal.z})`, color: '#ffc2cb', border: '#ff6b81' };
    }
    if (state.player.carrying === null && tgtTerminal && tgtTerminal.powered) {
      return { text: EF.isTouchUI() ? '✋ Control Bot' : '[Space] Control Bot', color: '#bae6fd', border: '#38bdf8' };
    }
    if (state.player.carrying !== null && tgtCanister && tgtCanister.loaded < tgtCanister.count && state.player.carrying !== tgtCanister.z) {
      return { text: `Needs ${ELEMENTS[tgtCanister.z].sym} (${tgtCanister.z})`, color: '#ffc2cb', border: '#ff6b81' };
    }
    if (tgtConveyor && !isConveyorPowered(tgtConveyor)) {
      return { text: 'Power belt with Li (3) ⚡', color: '#fde68a', border: '#f59e0b' };
    }
    if (state.player.carrying !== Z.He && isPit(tgt.x, tgt.y)) {
      return { text: 'Need He (2) to float', color: '#fde68a', border: '#f59e0b' };
    }
    if (state.player.carrying !== Z.O && isVacuum(tgt.x, tgt.y) && !isVacuum(state.player.gx, state.player.gy)) {
      return { text: 'Need O (8) to breathe', color: '#99f6e4', border: '#06b6d4' };
    }
    if (state.player.carrying !== Z.Na && isWater(tgt.x, tgt.y)) {
      return { text: 'Need Na (11) to float', color: '#bae6fd', border: '#38bdf8' };
    }
    if (isWoodDoor(tgt.x, tgt.y)) {
      return state.player.carrying === Z.S
        ? { text: 'Blast door! 💥', color: '#fef08a', border: '#eab308' }
        : { text: 'Blast with S (16)', color: '#fed7aa', border: '#f97316' };
    }
    if (isToxicWater(tgt.x, tgt.y)) {
      return state.player.carrying === Z.Cl
        ? { text: 'Purify pool! ✨', color: '#d9f99d', border: '#84cc16' }
        : { text: 'Purify with Cl (17)', color: '#bbf7d0', border: '#22c55e' };
    }
    const tgtIron = getIronBlockAt(tgt.x, tgt.y);
    if (tgtIron) {
      if (state.pulledIronId === tgtIron.id) {
        return { text: EF.isTouchUI() ? '🧲 Tap ✋ to Release' : '🧲 [Space] Release', color: '#fecaca', border: '#f87171' };
      }
      return state.player.carrying === Z.Fe
        ? { text: EF.isTouchUI() ? '🧲 Tap ✋ to Pull' : '🧲 [Space] Pull', color: '#fecaca', border: '#f87171' }
        : { text: 'Pull with Fe (26) 🧲', color: '#fed7aa', border: '#f87171' };
    }
    return null;
  }

  function updateActionHint() {
    if (state.activeBotId !== null) {
      ui.setActionHint('Exit Bot · Return to scientist');
      return;
    }
    if (state.pulledIronId !== null) {
      ui.setActionHint('Release · Let go of Iron Block');
      return;
    }
    const t = targetTile();
    const block = getBlockAt(t.x, t.y);
    const frontCanister = getCanisterAt(t.x, t.y);
    const frontTerminal = getTerminalAt(t.x, t.y);
    const frontIron = getIronBlockAt(t.x, t.y);
    const carrying = state.player.carrying;
    if (carrying === Z.Fe && frontIron) {
      ui.setActionHint('Pull · Magnetically latch Iron Block');
      return;
    }
    if (carrying === null) {
      if (frontTerminal && frontTerminal.powered) {
        ui.setActionHint('Use Bot · Control robot');
      } else {
        ui.setActionHint(block ? `Pick up ${ELEMENTS[block.z].sym}` : 'Pick up · Drop · Fuse');
      }
    } else if (block) {
      const check = evaluateFusion(carrying, block.z);
      ui.setActionHint(check.ok ? `Fuse ${ELEMENTS[carrying].sym} + ${ELEMENTS[block.z].sym} → ${check.el.sym} (${check.el.z})` : check.short);
    } else if (frontTerminal && !frontTerminal.powered) {
      ui.setActionHint(
        carrying === frontTerminal.z
          ? `Load ${ELEMENTS[frontTerminal.z].sym} · Power terminal`
          : `Terminal needs ${ELEMENTS[frontTerminal.z].sym}`
      );
    } else if (frontCanister && frontCanister.loaded < frontCanister.count) {
      ui.setActionHint(
        carrying === frontCanister.z
          ? `Load ${ELEMENTS[frontCanister.z].sym} (${frontCanister.loaded}/${frontCanister.count})`
          : `Loader needs ${ELEMENTS[frontCanister.z].sym}`
      );
    } else {
      ui.setActionHint(isWall(t.x, t.y) ? 'Move to open tile' : `Drop ${ELEMENTS[carrying].sym}`);
    }
  }

  // ---------- Movement & Loop ----------
  function canEnter(gx, gy, actor = state.player) {
    if (isWall(gx, gy) || isWoodDoor(gx, gy) || isToxicWater(gx, gy) || getIronBlockAt(gx, gy) || getCopperSocketAt(gx, gy)) return false;
    if (isShuttleTrack(gx, gy) && !getShuttleAt(gx, gy)) return false;
    const isBot = actor !== state.player;
    if (isBot) {
      if (isPit(gx, gy) || isVacuum(gx, gy) || isWater(gx, gy) || getConveyorAt(gx, gy)) return false;
      if (gx === state.player.gx && gy === state.player.gy) return false;
      if (getBotAt(gx, gy, actor.id)) return false;
    } else {
      if (state.pulledIronId !== null && (getPortalAt(gx, gy) || getConveyorAt(gx, gy) || getShuttleAt(gx, gy))) return false;
      if (isPit(gx, gy) && state.player.carrying !== Z.He) return false;
      if (isVacuum(gx, gy) && !isVacuum(state.player.gx, state.player.gy) && state.player.carrying !== Z.O) return false;
      if (isWater(gx, gy) && state.player.carrying !== Z.Na) return false;
      if (getBotAt(gx, gy)) return false;
    }
    if (getBlockAt(gx, gy)) return false;
    return true;
  }

  function proceedAfterClear() {
    if (state.levelIndex < LEVELS.length - 1) {
      state.levelWon = false;
      sfx.stopMusic();
      sfx.doorOpen();
      loadLevel(state.levelIndex + 1);
      ui.showToast(`Entered Level ${currentLevel().id}: ${currentLevel().title}`);
    } else {
      state.levelWon = true;
      ui.clearDiscoverySplash();
      sfx.stopMusic();
      sfx.win();
      trackEvent('game_complete', { total_levels: LEVELS.length });
      ui.openWinModal();
    }
  }

  function finishAdvanceLevel(clearedId, wasAlreadyCleared) {
    const newlyUnlockedChar = !wasAlreadyCleared
      ? EF.CHARACTERS.find((c) => c.unlockLevel === clearedId)
      : null;
    if (newlyUnlockedChar) {
      state.levelWon = true;
      sfx.fuse(clearedId, true);
      ui.openScientistUnlockModal(newlyUnlockedChar, {
        onContinue: () => proceedAfterClear()
      });
      return;
    }
    proceedAfterClear();
  }

  function advanceLevel() {
    if (state.levelWon) return;
    const lvl = currentLevel();
    const clearedId = lvl.id;
    const wasAlreadyCleared = state.clearedLevels.has(clearedId);
    const el = ELEMENTS[lvl.tableZ];
    const isFirstCollect = Boolean(el && el.item && !state.collectedItems.has(el.z));

    if (el && el.item) {
      state.collectedItems.add(el.z);
    }
    state.spawnedItem = null;
    state.clearedLevels.add(clearedId);
    state.unlockedMaxLevel = Math.max(state.unlockedMaxLevel, Math.min(LEVELS.length, clearedId + 1));
    saveProgress();
    syncHUD();
    trackEvent('level_complete', { level_id: clearedId, level_title: lvl.title });

    if (isFirstCollect) {
      state.levelWon = true;
      ui.clearDiscoverySplash();
      sfx.fuse(el.z, true);
      ui.openItemDetailModal(el.z, {
        newlyCollected: true,
        onContinue: () => finishAdvanceLevel(clearedId, wasAlreadyCleared)
      });
      return;
    }

    finishAdvanceLevel(clearedId, wasAlreadyCleared);
  }

  const BELT_STEP = 0.14;
  const SHUTTLE_STEP = 0.62;
  const SHUTTLE_PAUSE = 0.65;

  function stepShuttles(dt, modalOpen) {
    if (state.shuttles.length === 0) return;

    for (const sh of state.shuttles) {
      if (!modalOpen && !state.levelWon && isCircuitPowered(sh.circuitId) && sh.path.length > 1) {
        if (sh.pauseTimer > 0) {
          sh.pauseTimer = Math.max(0, sh.pauseTimer - dt);
        } else {
          sh.moveTimer += dt;
          if (sh.moveTimer >= SHUTTLE_STEP) {
            sh.moveTimer -= SHUTTLE_STEP;
            let nextIdx = sh.idx + sh.dir;
            if (nextIdx < 0 || nextIdx >= sh.path.length) {
              sh.dir = -sh.dir;
              nextIdx = sh.idx + sh.dir;
            }
            const [nx, ny] = sh.path[nextIdx];
            const blockedByOther =
              (state.player.gx === nx && state.player.gy === ny) ||
              Boolean(getBotAt(nx, ny)) ||
              Boolean(getBlockAt(nx, ny));
            if (!blockedByOther) {
              const oldX = sh.x;
              const oldY = sh.y;
              sh.idx = nextIdx;
              sh.x = nx;
              sh.y = ny;
              if (sh.idx === 0 || sh.idx === sh.path.length - 1) {
                sh.pauseTimer = SHUTTLE_PAUSE;
              }
              if (state.player.gx === oldX && state.player.gy === oldY) {
                state.player.gx = nx;
                state.player.gy = ny;
                if (state.player.stepT >= 1) {
                  state.player.stepFromX = nx;
                  state.player.stepFromY = ny;
                }
              }
              for (const bot of state.bots) {
                if (bot.gx === oldX && bot.gy === oldY) {
                  bot.gx = nx;
                  bot.gy = ny;
                  if (bot.stepT >= 1) {
                    bot.stepFromX = nx;
                    bot.stepFromY = ny;
                  }
                }
              }
              for (const b of state.blocks) {
                if (b.x === oldX && b.y === oldY) {
                  b.x = nx;
                  b.y = ny;
                }
              }
            }
          }
        }
      }
      sh.drawX += (sh.x - sh.drawX) * Math.min(1, dt * 11);
      sh.drawY += (sh.y - sh.drawY) * Math.min(1, dt * 11);
    }

    if (state.player.stepT >= 1) {
      const riding = getShuttleAt(state.player.gx, state.player.gy);
      if (riding) {
        state.player.x = riding.drawX + 0.5;
        state.player.y = riding.drawY + 0.5;
      }
    }
    for (const bot of state.bots) {
      if (bot.stepT >= 1) {
        const riding = getShuttleAt(bot.gx, bot.gy);
        if (riding) {
          bot.x = riding.drawX + 0.5;
          bot.y = riding.drawY + 0.5;
        }
      }
    }
  }

  function stepConveyors(dt, modalOpen) {
    if (state.conveyors.length === 0) return;

    state.beltTimer += dt;
    if (state.beltTimer >= BELT_STEP) {
      state.beltTimer %= BELT_STEP;
      for (const b of [...state.blocks]) {
        const cv = getConveyorAt(b.x, b.y);
        if (!cv || !isConveyorPowered(cv)) {
          b.onBelt = false;
          continue;
        }
        const nx = b.x + cv.dx;
        const ny = b.y + cv.dy;
        const nextBlock = getBlockAt(nx, ny);
        if (nextBlock && !evaluateFusion(b.z, nextBlock.z).ok) {
          b.onBelt = false;
          continue;
        }
        const res = interactElementWithTile(b.z, nx, ny);
        if (res !== 'empty') {
          if (res === 'consumed') state.blocks = state.blocks.filter((bl) => bl.id !== b.id);
          else b.onBelt = false;
          continue;
        }
        const nextPortal = getPortalAt(nx, ny);
        if (nextPortal) {
          if (!teleportBlockThroughPortal(b, nextPortal, cv.dx, cv.dy)) {
            b.onBelt = false;
          }
          continue;
        }
        const occupiedByActor =
          (state.player.gx === nx && state.player.gy === ny) ||
          Boolean(getBotAt(nx, ny));
        if (!isWall(nx, ny) && !isWoodDoor(nx, ny) && !getIronBlockAt(nx, ny) && !isPit(nx, ny) && !(isShuttleTrack(nx, ny) && !getShuttleAt(nx, ny)) && !isVacuum(nx, ny) && !isWater(nx, ny) && !isToxicWater(nx, ny) && !occupiedByActor) {
          b.beltFromX = b.x;
          b.beltFromY = b.y;
          b.x = nx;
          b.y = ny;
          b.onBelt = true;
        } else {
          b.onBelt = false;
        }
      }
    }

    const p = state.player;
    if (p.stepT >= 1 && !modalOpen && !state.levelWon) {
      const underCv = getConveyorAt(p.gx, p.gy);
      if (underCv && isConveyorPowered(underCv)) {
        const nx = p.gx + underCv.dx;
        const ny = p.gy + underCv.dy;
        if (canEnter(nx, ny)) {
          p.stepFromX = p.gx;
          p.stepFromY = p.gy;
          p.gx = nx;
          p.gy = ny;
          p.stepT = 0;
          p.fx = underCv.dx;
          p.fy = underCv.dy;
          p.onConveyor = true;
        }
      }
    }
  }

  function update(dt) {
    if (roomTransition > 0) roomTransition = Math.max(0, roomTransition - dt);
    if (state.screenShake > 0) state.screenShake = Math.max(0, state.screenShake - dt);

    const actor = activeActor();
    const isBot = actor !== state.player;
    const modalOpen = ui.isAnyModalOpen();

    if (actor.stepT < 1) {
      const stepDuration = actor.onConveyor
        ? 0.095
        : isBot
          ? 0.135
          : 0.145 / speedMultiplier(state.player.carrying);
      const nextT = actor.stepT + dt / stepDuration;
      actor.stepT = Math.min(1, nextT);
      const ease = actor.onConveyor ? actor.stepT : 1 - Math.pow(1 - actor.stepT, 2);
      actor.x = actor.stepFromX + 0.5 + (actor.gx - actor.stepFromX) * ease;
      actor.y = actor.stepFromY + 0.5 + (actor.gy - actor.stepFromY) * ease;
      if (actor.onConveyor) {
        actor.moving = false;
      } else {
        if (!isBot) actor.walkPhase += dt * 16;
        actor.moving = true;
      }

      if (actor.stepT >= 1) {
        const overflow = nextT - 1;
        actor.x = actor.gx + 0.5;
        actor.y = actor.gy + 0.5;
        if (!isBot) {
          const flag = currentFlag();
          if (actor.gx === flag.x && actor.gy === flag.y) {
            actor.onConveyor = false;
            advanceLevel();
            return;
          }
          if (state.player.carrying === Z.Na && isWater(actor.stepFromX, actor.stepFromY) !== isWater(actor.gx, actor.gy)) {
            syncHUD();
          }
        }

        // Quantum portal teleportation (works for both scientist and bulldozer bots)
        const portal = getPortalAt(actor.gx, actor.gy);
        if (portal) {
          if (actor.ignorePortalId !== portal.id) {
            const dest = getPortalPair(portal);
            const destOccupied =
              !dest ||
              Boolean(getBlockAt(dest.x, dest.y)) ||
              (actor !== state.player && state.player.gx === dest.x && state.player.gy === dest.y) ||
              Boolean(getBotAt(dest.x, dest.y, actor !== state.player ? actor.id : null));
            if (!destOccupied) {
              const botLeavingZone = isBot && !isBotZone(dest.x, dest.y);
              const playerEnteringBotZone = !isBot && isBotZone(dest.x, dest.y);
              const hasPlayerExit = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) =>
                canEnter(dest.x + dx, dest.y + dy, actor)
              );
              if (botLeavingZone) {
                sfx.blocked();
                ui.showToast('Robots stay in bot rooms! Push an element into the portal instead.', 'warn');
                actor.ignorePortalId = portal.id;
              } else if (playerEnteringBotZone) {
                sfx.blocked();
                ui.showToast('Bot room only! Scientists can’t enter bot rooms via portal.', 'warn');
                actor.ignorePortalId = portal.id;
              } else if (!hasPlayerExit) {
                sfx.blocked();
                ui.showToast('Tight exit! Drop or push an element into the portal instead.', 'warn');
                actor.ignorePortalId = portal.id;
              } else {
                spawnBurst(portal.x, portal.y, portal.color, true);
                actor.gx = dest.x;
                actor.gy = dest.y;
                actor.x = dest.x + 0.5;
                actor.y = dest.y + 0.5;
                actor.stepFromX = dest.x;
                actor.stepFromY = dest.y;
                actor.ignorePortalId = dest.id;
                actor.onConveyor = false;
                spawnBurst(dest.x, dest.y, dest.color, true);
                sfx.portal();
              }
            }
          }
        } else {
          actor.ignorePortalId = null;
        }

        // Seamlessly chain to the next conveyor tile on the same frame (no pause or bounce),
        // while allowing the scientist to steer perpendicular onto an off-ramp if holding a side key!
        const nextCv = getConveyorAt(actor.gx, actor.gy);
        if (nextCv && isConveyorPowered(nextCv) && !modalOpen && !state.levelWon) {
          let steerDx = 0;
          let steerDy = 0;
          if (!isBot) {
            if (keys.has('arrowleft') || keys.has('a')) steerDx = -1;
            else if (keys.has('arrowright') || keys.has('d')) steerDx = 1;
            else if (keys.has('arrowup') || keys.has('w')) steerDy = -1;
            else if (keys.has('arrowdown') || keys.has('s')) steerDy = 1;
          }
          const isPerp =
            (steerDx !== 0 || steerDy !== 0) &&
            steerDx * nextCv.dx + steerDy * nextCv.dy === 0 &&
            canEnter(actor.gx + steerDx, actor.gy + steerDy, actor);

          const stepDx = isPerp ? steerDx : nextCv.dx;
          const stepDy = isPerp ? steerDy : nextCv.dy;
          const nx = actor.gx + stepDx;
          const ny = actor.gy + stepDy;
          if (canEnter(nx, ny, actor)) {
            actor.stepFromX = actor.gx;
            actor.stepFromY = actor.gy;
            actor.gx = nx;
            actor.gy = ny;
            actor.fx = stepDx;
            actor.fy = stepDy;
            actor.onConveyor = !isPerp;
            actor.stepT = Math.min(0.99, Math.max(0, overflow));
            actor.x = actor.stepFromX + 0.5 + (actor.gx - actor.stepFromX) * actor.stepT;
            actor.y = actor.stepFromY + 0.5 + (actor.gy - actor.stepFromY) * actor.stepT;
          } else {
            actor.onConveyor = false;
          }
        } else {
          actor.onConveyor = false;
        }
      }
    } else {
      let dx = 0;
      let dy = 0;
      if (!modalOpen && !state.levelWon) {
        if (keys.has('arrowleft') || keys.has('a')) dx -= 1;
        else if (keys.has('arrowright') || keys.has('d')) dx += 1;
        else if (keys.has('arrowup') || keys.has('w')) dy -= 1;
        else if (keys.has('arrowdown') || keys.has('s')) dy += 1;
      }

      if (dx !== 0 || dy !== 0) {
        // When carrying an element, changing direction turns in place first (~125ms)
        // so a quick tap aims drops cleanly while holding smoothly walks around corners.
        if (!isBot && state.player.carrying !== null && (actor.fx !== dx || actor.fy !== dy)) {
          actor.fx = dx;
          actor.fy = dy;
          actor.turnPause = 0.125;
          actor.moving = false;
          state.push = { blockId: null, dx: 0, dy: 0, progress: 0 };
        } else if (!isBot && actor.turnPause > 0) {
          actor.turnPause = Math.max(0, actor.turnPause - dt);
          actor.moving = false;
        } else {
          actor.fx = dx;
          actor.fy = dy;
          const nx = actor.gx + dx;
          const ny = actor.gy + dy;

          if (canEnter(nx, ny, actor)) {
            state.push = { blockId: null, dx: 0, dy: 0, progress: 0 };
            const prevX = actor.gx;
            const prevY = actor.gy;
            actor.stepFromX = prevX;
            actor.stepFromY = prevY;
            actor.gx = nx;
            actor.gy = ny;
            actor.stepT = 0;
            actor.onConveyor = false;
            actor.moving = true;
            // Magnetically pulled Iron Block trails right into the tile the scientist just vacated
            if (!isBot && state.pulledIronId !== null) {
              const pulled = state.ironBlocks.find((ib) => ib.id === state.pulledIronId);
              if (pulled) {
                pulled.x = prevX;
                pulled.y = prevY;
              }
            }
          } else {
            actor.moving = false;
            if (!isBot && state.pulledIronId !== null && (getPortalAt(nx, ny) || getConveyorAt(nx, ny))) {
              ui.showToast('Release the Iron Block first!', 'warn');
            }
            const pushBlock = getBlockAt(nx, ny);
            if (pushBlock && (isBot || state.player.carrying === null)) {
              if (state.push.blockId === pushBlock.id && state.push.dx === dx && state.push.dy === dy) {
                state.push.progress += dt / pushDuration(pushBlock.z);
                if (state.push.progress >= 1) {
                  state.push = { blockId: null, dx: 0, dy: 0, progress: 0 };
                  attemptPush(pushBlock, dx, dy);
                }
              } else {
                state.push = { blockId: pushBlock.id, dx, dy, progress: 0 };
              }
            } else {
              state.push = { blockId: null, dx: 0, dy: 0, progress: 0 };
            }
          }
        }
      } else {
        actor.moving = false;
        if (!isBot) actor.turnPause = 0;
        state.push = { blockId: null, dx: 0, dy: 0, progress: 0 };
      }
    }

    stepConveyors(dt, modalOpen);
    stepShuttles(dt, modalOpen);

    // Step animated Chlorine purification ripple waves outward ring-by-ring
    for (let i = state.purifyWaves.length - 1; i >= 0; i--) {
      const wave = state.purifyWaves[i];
      wave.timer += dt;
      while (wave.timer >= wave.interval && wave.idx < wave.rings.length) {
        wave.timer -= wave.interval;
        const ringTiles = wave.rings[wave.idx++];
        for (const [tx, ty] of ringTiles) {
          purifyTile(tx, ty);
        }
      }
      if (wave.idx >= wave.rings.length) {
        state.purifyWaves.splice(i, 1);
      }
    }

    const beltFrac = Math.min(1, state.beltTimer / BELT_STEP);
    for (const b of state.blocks) {
      const ridingSh = getShuttleAt(b.x, b.y);
      if (ridingSh) {
        b.drawX = ridingSh.drawX;
        b.drawY = ridingSh.drawY;
      } else if (b.onBelt) {
        b.drawX = b.beltFromX + (b.x - b.beltFromX) * beltFrac;
        b.drawY = b.beltFromY + (b.y - b.beltFromY) * beltFrac;
      } else {
        b.drawX += (b.x - b.drawX) * Math.min(1, dt * 18);
        b.drawY += (b.y - b.drawY) * Math.min(1, dt * 18);
      }
      if (b.pop > 0) b.pop = Math.max(0, b.pop - dt * 3.8);
      if (b.shake > 0) b.shake = Math.max(0, b.shake - dt);
    }
    for (const ib of state.ironBlocks) {
      ib.drawX += (ib.x - ib.drawX) * Math.min(1, dt * 16);
      ib.drawY += (ib.y - ib.drawY) * Math.min(1, dt * 16);
    }
    for (const c of state.canisters) {
      if (c.pulse > 0) c.pulse = Math.max(0, c.pulse - dt * 2.8);
    }
    for (const bat of state.batteries) {
      if (bat.pulse > 0) bat.pulse = Math.max(0, bat.pulse - dt * 2.5);
    }

    for (let i = state.rings.length - 1; i >= 0; i--) {
      const ring = state.rings[i];
      ring.life -= dt * 2.1;
      if (ring.life <= 0) state.rings.splice(i, 1);
      else ring.r = tileSize * 0.2 + (1 - ring.life) * (ring.maxR - tileSize * 0.2);
    }
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const pt = state.particles[i];
      pt.life -= dt * 1.5;
      if (pt.life <= 0) state.particles.splice(i, 1);
      else {
        pt.vx *= 0.94;
        pt.vy *= 0.94;
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
      }
    }
    for (let i = state.floaters.length - 1; i >= 0; i--) {
      const f = state.floaters[i];
      f.life -= dt * 1.0;
      if (f.life <= 0) state.floaters.splice(i, 1);
      else f.y -= dt * 38;
    }

    if (state.spawnedItem && state.spawnedItem.t < 1) {
      state.spawnedItem.t = Math.min(1, state.spawnedItem.t + dt * 2.4);
    }

    camX += (targetCamX() - camX) * Math.min(1, dt * 10);
    camY += (targetCamY() - camY) * Math.min(1, dt * 10);
    updateActionHint();
  }

  function resizeCanvas() {
    const rect = ui.dom.viewport.getBoundingClientRect();
    const isMobile = rect.height < 380 || EF.isTouchUI();
    const pad = isMobile ? 4 : 24;
    const maxW = Math.max(240, rect.width - pad);
    const maxH = Math.max(140, rect.height - pad);
    const cols = levelCols();
    const rows = levelRows();
    const fitTile = Math.floor(Math.min(maxW / GRID_COLS, maxH / GRID_ROWS, 84));
    tileSize = Math.max(isMobile ? 54 : 36, fitTile);

    viewW = Math.min(maxW, tileSize * cols);
    viewH = Math.min(maxH, tileSize * rows);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    ui.dom.canvas.style.width = `${viewW}px`;
    ui.dom.canvas.style.height = `${viewH}px`;
    ui.dom.canvas.width = Math.floor(viewW * dpr);
    ui.dom.canvas.height = Math.floor(viewH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    camX = targetCamX();
    camY = targetCamY();
  }

  function loadLevel(idx, opts = {}) {
    state.levelIndex = Math.max(0, Math.min(LEVELS.length - 1, idx));
    const lvl = currentLevel();
    state.blocks = lvl.blocks.map((b) => ({
      id: state.nextBlockId++,
      x: b.x,
      y: b.y,
      z: b.z,
      drawX: b.x,
      drawY: b.y,
      pop: 1,
      shake: 0
    }));
    state.ironBlocks = (lvl.ironBlocks || []).map((ib, idx) => ({
      id: idx + 1,
      x: ib.x,
      y: ib.y,
      drawX: ib.x,
      drawY: ib.y
    }));
    state.pulledIronId = null;
    state.canisters = lvl.canisters.map((c) => ({
      x: c.x,
      y: c.y,
      z: c.z,
      count: c.count || 1,
      arrowDir: c.arrowDir !== undefined ? c.arrowDir : 1,
      loaded: 0,
      pulse: 0
    }));
    state.batteries = (lvl.batteries || []).map((b) => ({ x: b.x, y: b.y, z: b.z, powerId: b.powerId, powered: false, pulse: 0 }));
    state.terminals = (lvl.terminals || []).map((t) => ({ x: t.x, y: t.y, z: t.z || Z.Si, botId: t.botId, powered: false, pulse: 0 }));
    state.bots = (lvl.bots || []).map((b) => ({
      id: b.id,
      gx: b.x,
      gy: b.y,
      x: b.x + 0.5,
      y: b.y + 0.5,
      stepFromX: b.x,
      stepFromY: b.y,
      stepT: 1,
      fx: b.fx !== undefined ? b.fx : 1,
      fy: b.fy !== undefined ? b.fy : 0,
      moving: false,
      onConveyor: false,
      ignorePortalId: null
    }));
    state.activeBotId = null;
    state.conveyors = (lvl.conveyors || []).map((cv) => ({ ...cv }));
    state.portals = (lvl.portals || []).map((pt) => ({ ...pt }));
    state.copperSockets = (lvl.copperSockets || []).map((cs) => ({
      id: cs.id,
      x: cs.x,
      y: cs.y,
      wireIn: cs.wireIn || [],
      wire: cs.wire || []
    }));
    state.shuttles = (lvl.shuttles || []).map((sh) => {
      const startIdx = sh.startIdx || 0;
      const pt = sh.path[startIdx] || [0, 0];
      return {
        id: sh.id,
        circuitId: sh.circuitId,
        path: sh.path,
        idx: startIdx,
        dir: sh.dir || 1,
        x: pt[0],
        y: pt[1],
        drawX: pt[0],
        drawY: pt[1],
        moveTimer: 0,
        pauseTimer: 0
      };
    });
    state.canisterMap = new Map(state.canisters.map((c) => [tileKey(c.x, c.y), c]));
    state.batteryMap = new Map(state.batteries.map((b) => [tileKey(b.x, b.y), b]));
    state.terminalMap = new Map(state.terminals.map((t) => [tileKey(t.x, t.y), t]));
    state.conveyorMap = new Map(state.conveyors.map((cv) => [tileKey(cv.x, cv.y), cv]));
    state.portalMap = new Map(state.portals.map((pt) => [tileKey(pt.x, pt.y), pt]));
    state.copperSocketMap = new Map(state.copperSockets.map((cs) => [tileKey(cs.x, cs.y), cs]));
    state.beltTimer = 0;
    state.walls = new Set((lvl.walls || []).map((w) => `${w.x},${w.y}`));
    state.pits = new Set((lvl.pits || []).map((pt) => `${pt.x},${pt.y}`));
    state.shuttleTrackSet = new Set();
    for (const sh of state.shuttles) {
      for (const [tx, ty] of sh.path) {
        state.shuttleTrackSet.add(`${tx},${ty}`);
      }
    }
    state.vacuums = new Set((lvl.vacuums || []).map((v) => `${v.x},${v.y}`));
    state.waters = new Set((lvl.waters || []).map((w) => `${w.x},${w.y}`));
    state.toxicWaters = new Set((lvl.toxicWaters || []).map((w) => `${w.x},${w.y}`));
    state.woodDoors = new Set((lvl.woodDoors || []).map((d) => `${d.x},${d.y}`));
    state.botZones = new Set((lvl.botZones || []).map((z) => `${z.x},${z.y}`));
    state.darkList = (lvl.darks || []).map((d) => ({ x: d.x, y: d.y }));
    state.darks = new Set(state.darkList.map((d) => `${d.x},${d.y}`));
    state.push = { blockId: null, dx: 0, dy: 0, progress: 0 };
    state.doorOpen = false;
    state.levelWon = false;
    state.spawnedItem = null;
    ui.disarmRoomReset();
    state.particles = [];
    state.rings = [];
    state.floaters = [];
    state.purifyWaves = [];
    state.player.gx = lvl.spawn.x;
    state.player.gy = lvl.spawn.y;
    state.player.x = lvl.spawn.x + 0.5;
    state.player.y = lvl.spawn.y + 0.5;
    state.player.stepFromX = lvl.spawn.x;
    state.player.stepFromY = lvl.spawn.y;
    state.player.stepT = 1;
    state.player.fx = 1;
    state.player.fy = 0;
    state.player.carrying = null;
    state.player.walkPhase = 0;
    state.player.moving = false;
    state.player.onConveyor = false;
    state.player.turnPause = 0;
    state.player.ignorePortalId = null;
    if (EF.getItemImage) {
      const targetEl = ELEMENTS[lvl.tableZ];
      if (targetEl && targetEl.item) EF.getItemImage(targetEl.item.id);
    }
    resizeCanvas();
    camX = targetCamX();
    camY = targetCamY();
    roomTransition = 0.25;
    ui.clearDiscoverySplash();
    ui.hideWinModal();
    syncHUD();
    ui.renderDiscovery(state.discovered);

    if (!ui.isStartScreenOpen()) {
      trackEvent('level_start', { level_id: lvl.id, level_title: lvl.title });
    }
    if (!opts.skipIntro && !state.seenLevels.has(lvl.id)) {
      state.seenLevels.add(lvl.id);
      saveProgress();
      sfx.stopMusic();
      ui.openLevelsModal('intro', state);
    } else if (opts.showInstruction && lvl.instruction) {
      state.seenLevels.add(lvl.id);
      saveProgress();
      ui.openInstructionModal(lvl.instruction);
    } else {
      if (!ui.isStartScreenOpen()) {
        sfx.playMusic(lvl.id);
      }
      ui.dom.canvas.focus({ preventScroll: true });
    }
  }

  const cutscene = EF.createCutscene
    ? EF.createCutscene({
        canvas: document.getElementById('cutscene-canvas'),
        layer: document.getElementById('cutscene-layer'),
        speakerEl: document.getElementById('cutscene-speaker'),
        textEl: document.getElementById('cutscene-text'),
        portraitEl: document.getElementById('cutscene-portrait'),
        nextEl: document.getElementById('cutscene-next'),
        skipBtn: document.getElementById('cutscene-skip'),
        sfx
      })
    : null;

  const renderer = EF.createRenderer(ctx, {
    levelCols,
    levelRows,
    levelWallRight,
    currentFlag,
    activeActor,
    getCanisterAt,
    getBatteryAt,
    getTerminalAt,
    getConveyorAt,
    getPortalAt,
    getCopperSocketAt,
    isCircuitPowered,
    getShuttleAt,
    isShuttleTrack,
    isConveyorPowered,
    isPit,
    isVacuum,
    isWater,
    isToxicWater,
    isWoodDoor,
    isBotZone,
    isDark,
    targetTile,
    getContextBadge
  });

  const portraitPhoneQuery = window.matchMedia
    ? window.matchMedia('(hover: none) and (pointer: coarse) and (orientation: portrait) and (max-width: 640px)')
    : null;

  function loop(now) {
    const dt = Math.min((now - lastFrame) / 1000, 0.05);
    lastFrame = now;
    const isPortraitBlocked = Boolean(portraitPhoneQuery && portraitPhoneQuery.matches);
    const paused = document.hidden || isPortraitBlocked || ui.isStartScreenOpen() || (cutscene && cutscene.isActive());
    if (!paused) {
      update(dt);
      renderer.drawWorld(state, { tileSize, viewW, viewH, camX, camY, roomTransition }, now);
    }
    requestAnimationFrame(loop);
  }

  function resetAllProgress() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (_) {
      // Ignore storage errors
    }
    state.unlockedMaxLevel = 1;
    state.clearedLevels = new Set();
    state.discovered = new Set([1]);
    state.seenLevels = new Set();
    state.seenDiscoverInstructions = new Set();
    state.seenIntroCutscene = false;
    state.collectedItems = new Set();
    state.spawnedItem = null;
    state.seenBotInstruction = false;
    state.characterId = 'niels';
    sfx.stopMusic();
    loadLevel(0, { skipIntro: true });
    ui.openStartScreen(1);
    ui.showToast('Full game progress reset');
  }

  function unlockAllLevels() {
    state.unlockedMaxLevel = LEVELS.length;
    state.seenBotInstruction = true;
    for (const lvl of LEVELS) {
      state.clearedLevels.add(lvl.id);
      state.seenLevels.add(lvl.id);
      state.seenDiscoverInstructions.add(lvl.id);
      if (ELEMENTS[lvl.tableZ] && ELEMENTS[lvl.tableZ].item) {
        state.collectedItems.add(lvl.tableZ);
      }
    }
    for (let z = 1; z <= EF.MAX_ELEMENT_Z; z++) {
      state.discovered.add(z);
    }
    saveProgress();
    syncHUD();
    ui.showToast(`All ${LEVELS.length} levels, items & notebook tips unlocked!`, 'discover');
  }

  // ---------- Input ----------
  window.addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase();
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) e.preventDefault();
    if (e.shiftKey && k === 'r') {
      if (cutscene && cutscene.isActive()) cutscene.skip();
      resetAllProgress();
      return;
    }
    if (cutscene && cutscene.isActive()) {
      if (k === 'escape') cutscene.skip();
      else if (k === ' ' || k === 'enter') cutscene.advance();
      return;
    }
    if (ui.handleModalKey(k)) return;
    // Secret testing shortcuts
    if (e.shiftKey && k === 'u') {
      unlockAllLevels();
      return;
    }
    if (e.shiftKey && k === 'arrowright') {
      const nextIdx = Math.min(LEVELS.length - 1, state.levelIndex + 1);
      state.unlockedMaxLevel = Math.max(state.unlockedMaxLevel, nextIdx + 1);
      saveProgress();
      loadLevel(nextIdx);
      return;
    }
    if (e.shiftKey && k === 'arrowleft') {
      loadLevel(Math.max(0, state.levelIndex - 1));
      return;
    }
    if (k === 'r') {
      ui.triggerRoomReset();
      return;
    }
    if ((k === ' ' || k === 'e') && !e.repeat) {
      performAction();
      return;
    }
    keys.add(k);
  });

  window.addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase()));
  window.addEventListener('blur', () => {
    keys.clear();
    clearTouchDir();
  });
  window.addEventListener('resize', resizeCanvas);
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', resizeCanvas);
  }
  window.addEventListener('orientationchange', () => {
    setTimeout(resizeCanvas, 180);
  });

  // ---------- Touch Controls (D-Pad + Action Button) ----------
  const TOUCH_DIRS = ['arrowup', 'arrowdown', 'arrowleft', 'arrowright'];
  let activeTouchDir = null;
  let dpadPointerId = null;

  function setTouchDir(dir) {
    if (activeTouchDir === dir) return;
    for (const d of TOUCH_DIRS) keys.delete(d);
    activeTouchDir = dir;
    if (dir) keys.add(dir);
    if (ui.dom.touchDpad) {
      ui.dom.touchDpad.querySelectorAll('.dpad-btn').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.dir === dir);
      });
    }
  }

  function clearTouchDir() {
    dpadPointerId = null;
    setTouchDir(null);
  }

  function dirFromDpadPoint(clientX, clientY) {
    const rect = ui.dom.touchDpad.getBoundingClientRect();
    const dx = clientX - (rect.left + rect.width / 2);
    const dy = clientY - (rect.top + rect.height / 2);
    if (Math.hypot(dx, dy) < 10) return null;
    if (Math.abs(dx) >= Math.abs(dy)) return dx > 0 ? 'arrowright' : 'arrowleft';
    return dy > 0 ? 'arrowdown' : 'arrowup';
  }

  window.addEventListener(
    'touchstart',
    () => {
      document.body.classList.add('touch-active');
    },
    { once: true, passive: true }
  );

  if (ui.dom.touchDpad) {
    ui.dom.touchDpad.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      document.body.classList.add('touch-active');
      dpadPointerId = e.pointerId;
      try {
        ui.dom.touchDpad.setPointerCapture(e.pointerId);
      } catch (_) {
        // Ignore capture errors
      }
      setTouchDir(dirFromDpadPoint(e.clientX, e.clientY));
    });

    ui.dom.touchDpad.addEventListener('pointermove', (e) => {
      if (e.pointerId !== dpadPointerId) return;
      e.preventDefault();
      setTouchDir(dirFromDpadPoint(e.clientX, e.clientY));
    });

    const releaseDpad = (e) => {
      if (e.pointerId !== dpadPointerId) return;
      clearTouchDir();
    };
    ui.dom.touchDpad.addEventListener('pointerup', releaseDpad);
    ui.dom.touchDpad.addEventListener('pointercancel', releaseDpad);
    ui.dom.touchDpad.addEventListener('lostpointercapture', clearTouchDir);
  }

  if (ui.dom.touchActionBtn) {
    ui.dom.touchActionBtn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      document.body.classList.add('touch-active');
      if (ui.isAnyModalOpen()) return;
      if (navigator.vibrate) navigator.vibrate(12);
      performAction();
    });
  }

  // ---------- Boot ----------
  loadProgress();
  resizeCanvas();
  // Show the start screen first; clicking Start Game launches the level & periodic table intro modal
  loadLevel(Math.max(0, Math.min(LEVELS.length - 1, state.unlockedMaxLevel - 1)), { skipIntro: true });
  ui.openStartScreen(state.unlockedMaxLevel);
  requestAnimationFrame(loop);
})();
