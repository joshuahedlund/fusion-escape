(() => {
  'use strict';

  const EF = (window.EF = window.EF || {});

  EF.createCutscene = function createCutscene({ canvas, layer, speakerEl, textEl, portraitEl, nextEl, skipBtn, sfx }) {
    const ctx = canvas.getContext('2d');
    const COLS = 11;
    const ROWS = 6;

    const BEATS = [
      {
        speaker: 'The Collector',
        text: 'Niels Bohr! The physicist who cracked the secret of the hydrogen atom! Here to test your new fusion machine?',
        collectorTarget: { x: 4.5, y: 3.6, fx: -1 },
        nielsTarget: { x: 2.5, y: 3.6, fx: 1 },
        shock: false
      },
      {
        speaker: 'The Collector',
        text: 'Behold my Periodic Table Collection! Years of hunting down an artifact for every single element...',
        collectorTarget: { x: 6.5, y: 2.7, fx: 0 },
        nielsTarget: { x: 2.5, y: 3.6, fx: 1 },
        shock: false
      },
      {
        speaker: 'The Collector',
        text: "I'm sure that humming machine of yours over there won't harm my collection... right?",
        collectorTarget: { x: 6.5, y: 2.9, fx: -1 },
        nielsTarget: { x: 2.0, y: 3.0, fx: -1 },
        shock: false
      },
      {
        speaker: 'The Collector',
        text: "MY COLLECTION!! You've blasted every single item back into raw atoms!",
        collectorTarget: { x: 6.5, y: 3.0, fx: -1 },
        nielsTarget: { x: 2.2, y: 3.1, fx: 1 },
        triggerMishap: true,
        shock: true
      },
      {
        speaker: 'The Collector',
        text: "You're not leaving my lab until you replace every item in my collection!",
        collectorTarget: { x: 5.0, y: 3.5, fx: -1 },
        nielsTarget: { x: 2.5, y: 3.5, fx: 1 },
        shock: false
      }
    ];

    let active = false;
    let beatIdx = 0;
    let charCount = 0;
    let typeTimer = 0;
    let rafId = null;
    let lastTime = 0;
    let onFinishCb = null;

    // Animated scene state
    const scene = {
      collector: { x: 4.5, y: 3.6, fx: -1, hop: 0 },
      niels: { x: 2.5, y: 3.6, fx: 1, fall: 0 },
      cabinetFull: true,
      mishapPhase: 'idle', // 'idle' | 'charging' | 'exploded'
      mishapTimer: 0,
      endingPhase: 'idle', // 'idle' | 'trapdoor'
      endingTimer: 0,
      trapdoorOpen: 0,
      fadeOut: 0,
      flash: 0,
      shake: 0,
      rings: [],
      particles: []
    };

    const CHARGE_DURATION = 1.35;
    const TRAPDOOR_DURATION = 1.3;

    const COLLECTOR_PORTRAIT_SVG = `
      <svg width="56" height="56" viewBox="0 0 64 64" aria-hidden="true">
        <rect width="64" height="64" rx="10" fill="#1e1b38"/>
        <!-- Purple velvet collar -->
        <path d="M12 62 C14 48 22 44 32 44 C42 44 50 48 52 62 Z" fill="#6d28d9" stroke="#3b0764" stroke-width="2"/>
        <path d="M26 45 L32 56 L38 45 Z" fill="#f8fafc"/>
        <circle cx="32" cy="51" r="2.5" fill="#fbbf24"/>
        <!-- Head -->
        <circle cx="32" cy="31" r="13.5" fill="#f6d5b8" stroke="#9c6b49" stroke-width="1.6"/>
        <!-- Handlebar mustache -->
        <path d="M22 36 C25 33 29 33.5 32 36 C35 33.5 39 33 42 36 C39 39 35 38.5 32 36.8 C29 38.5 25 39 22 36 Z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.9"/>
        <!-- Eyes & golden monocle -->
        <circle cx="27" cy="29" r="1.8" fill="#1e293b"/>
        <circle cx="37" cy="29" r="1.8" fill="#1e293b"/>
        <circle cx="37" cy="29" r="4.8" fill="rgba(186,230,253,0.28)" stroke="#fbbf24" stroke-width="1.8"/>
        <line x1="41.5" y1="31.5" x2="44" y2="41" stroke="#fbbf24" stroke-width="1.2"/>
        <!-- Fancy tall top hat -->
        <rect x="14" y="16" width="36" height="4.5" rx="2.2" fill="#1e1b4b" stroke="#0f172a" stroke-width="1.5"/>
        <rect x="20" y="3" width="24" height="14" rx="2.5" fill="#1e1b4b" stroke="#0f172a" stroke-width="1.5"/>
        <rect x="20" y="12.5" width="24" height="3.5" fill="#fbbf24"/>
      </svg>
    `;

    function roundRect(x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }

    function playChargeSound() {
      if (!sfx || !sfx.enabled) return;
      const actx = sfx.ensure ? sfx.ensure() : null;
      if (!actx || actx.state !== 'running') return;
      const t = actx.currentTime;
      const osc = actx.createOscillator();
      const gain = actx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(110, t);
      osc.frequency.exponentialRampToValueAtTime(620, t + CHARGE_DURATION);
      const filter = actx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(420, t);
      filter.frequency.exponentialRampToValueAtTime(2200, t + CHARGE_DURATION);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.exponentialRampToValueAtTime(0.06, t + CHARGE_DURATION * 0.85);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + CHARGE_DURATION + 0.05);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(actx.destination);
      osc.start(t);
      osc.stop(t + CHARGE_DURATION + 0.08);
    }

    function playBoomSound() {
      if (!sfx || !sfx.enabled) return;
      sfx.stopMusic();
      sfx.fuse(16, true);
      sfx.blocked();
      const actx = sfx.ensure ? sfx.ensure() : null;
      if (!actx || actx.state !== 'running') return;
      const t = actx.currentTime;
      // Deep sub-bass explosion thump
      const osc = actx.createOscillator();
      const gain = actx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(135, t);
      osc.frequency.exponentialRampToValueAtTime(32, t + 0.48);
      gain.gain.setValueAtTime(0.24, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.52);
      osc.connect(gain);
      gain.connect(actx.destination);
      osc.start(t);
      osc.stop(t + 0.55);
    }

    function spawnMishapBurst() {
      scene.mishapPhase = 'exploded';
      scene.cabinetFull = false;
      scene.flash = 1.3;
      scene.shake = 1.0;
      scene.collector.hop = 1.15;
      scene.rings.push(
        { x: 1.5, y: 2.5, r: 0.25, maxR: 5.5, color: '#fef08a', life: 1 },
        { x: 1.5, y: 2.5, r: 0.1, maxR: 7.2, color: '#38bdf8', life: 1 },
        { x: 7.0, y: 1.5, r: 0.2, maxR: 4.2, color: '#f472b6', life: 1 }
      );
      const colors = ['#ffffff', '#fef08a', '#38bdf8', '#f59e0b', '#f43f5e', '#10b981', '#ec4899', '#a855f7'];
      for (let i = 0; i < 92; i++) {
        const fromMachine = i < 52;
        const ang = (Math.PI * 2 * i) / (fromMachine ? 52 : 40) + (Math.random() - 0.5) * 0.35;
        const spd = (fromMachine ? 3.2 : 2.6) + Math.random() * 7.4;
        scene.particles.push({
          x: fromMachine ? 1.5 : 5.3 + Math.random() * 3.4,
          y: fromMachine ? 2.5 : 1.5,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          color: colors[i % colors.length],
          size: 4.5 + Math.random() * 7,
          life: 1 + Math.random() * 0.35
        });
      }
      playBoomSound();
    }

    function applyBeat(idx) {
      beatIdx = idx;
      const beat = BEATS[beatIdx];
      charCount = 0;
      typeTimer = 0;
      speakerEl.textContent = beat.speaker;
      textEl.textContent = '';
      nextEl.hidden = true;
      if (beat.triggerMishap && scene.mishapPhase === 'idle') {
        scene.mishapPhase = 'charging';
        scene.mishapTimer = 0;
        textEl.textContent = '...';
        playChargeSound();
      }
    }

    function resize() {
      if (!active) return;
      const rect = canvas.getBoundingClientRect();
      const availW = Math.max(240, Math.floor(rect.width));
      const availH = Math.max(120, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(availW * dpr);
      canvas.height = Math.floor(availH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function playTrapdoorSound() {
      if (!sfx || !sfx.enabled) return;
      const actx = sfx.ensure ? sfx.ensure() : null;
      if (!actx || actx.state !== 'running') return;
      const t = actx.currentTime;
      // Mechanical clank when trapdoor swings open
      const clank = actx.createOscillator();
      const cGain = actx.createGain();
      clank.type = 'square';
      clank.frequency.setValueAtTime(160, t);
      clank.frequency.exponentialRampToValueAtTime(70, t + 0.09);
      cGain.gain.setValueAtTime(0.08, t);
      cGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
      clank.connect(cGain);
      cGain.connect(actx.destination);
      clank.start(t);
      clank.stop(t + 0.12);

      // Classic cartoon falling whistle glide
      const fall = actx.createOscillator();
      const fGain = actx.createGain();
      fall.type = 'sine';
      fall.frequency.setValueAtTime(640, t + 0.18);
      fall.frequency.exponentialRampToValueAtTime(120, t + 0.92);
      fGain.gain.setValueAtTime(0.0001, t + 0.16);
      fGain.gain.exponentialRampToValueAtTime(0.09, t + 0.24);
      fGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.96);
      fall.connect(fGain);
      fGain.connect(actx.destination);
      fall.start(t + 0.16);
      fall.stop(t + 0.98);
    }

    function startTrapdoorEnding() {
      scene.endingPhase = 'trapdoor';
      scene.endingTimer = 0;
      scene.trapdoorOpen = 0;
      scene.fadeOut = 0;
      scene.niels.fall = 0;
      nextEl.hidden = true;
      const dialog = layer.querySelector('.cutscene-dialog');
      if (dialog) dialog.style.visibility = 'hidden';
      playTrapdoorSound();
    }

    function drawNiels(px, py, s, now) {
      const fall = scene.niels.fall;
      if (fall >= 1) return;
      const scale = Math.max(0.05, 1 - fall * 0.88);
      const dropY = fall * s * 0.45;
      const spin = fall * Math.PI * 1.6;
      const bob = fall > 0 ? 0 : Math.sin(now * 0.005) * 1.2;

      ctx.save();
      ctx.translate(px, py + dropY);
      ctx.rotate(spin);
      ctx.scale(scale, scale);
      ctx.globalAlpha = Math.max(0, 1 - Math.max(0, fall - 0.55) / 0.45);

      const bodyY = bob;
      // Shadow (hidden once trapdoor opens underneath)
      if (scene.trapdoorOpen < 0.2) {
        ctx.fillStyle = 'rgba(0,0,0,0.34)';
        ctx.beginPath();
        ctx.ellipse(0, s * 0.28, s * 0.24, s * 0.1, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      // Feet
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.arc(-s * 0.09, bodyY + s * 0.22, s * 0.075, 0, Math.PI * 2);
      ctx.arc(s * 0.09, bodyY + s * 0.22, s * 0.075, 0, Math.PI * 2);
      ctx.fill();
      // Lab coat
      ctx.fillStyle = '#f8fafc';
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 1.8;
      roundRect(-s * 0.21, bodyY - s * 0.06, s * 0.42, s * 0.28, s * 0.1);
      ctx.fill();
      ctx.stroke();
      // Tie
      ctx.fillStyle = '#475569';
      ctx.fillRect(-s * 0.035, bodyY - s * 0.03, s * 0.07, s * 0.14);
      // Head
      const headY = bodyY - s * 0.19;
      ctx.fillStyle = '#f7d5ba';
      ctx.strokeStyle = '#a16c49';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, headY, s * 0.18, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Hair
      ctx.fillStyle = '#524944';
      ctx.beginPath();
      ctx.arc(0, headY - s * 0.03, s * 0.18, Math.PI * 1.05, Math.PI * 1.95);
      ctx.closePath();
      ctx.fill();
      // Eyes
      const ex = scene.niels.fx * s * 0.035;
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.arc(-s * 0.055 + ex, headY + s * 0.01, s * 0.024, 0, Math.PI * 2);
      ctx.arc(s * 0.055 + ex, headY + s * 0.01, s * 0.024, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function drawCollector(px, py, s, now, shocked) {
      const jump = scene.collector.hop > 0 ? Math.sin(scene.collector.hop * Math.PI) * s * 0.34 : 0;
      const bob = Math.sin(now * 0.006 + 1) * 1.3;
      const bodyY = py + bob - jump;
      // Shadow
      ctx.fillStyle = 'rgba(0,0,0,0.34)';
      ctx.beginPath();
      ctx.ellipse(px, py + s * 0.28, s * 0.25, s * 0.1, 0, 0, Math.PI * 2);
      ctx.fill();
      // Feet
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.arc(px - s * 0.09, bodyY + s * 0.22, s * 0.075, 0, Math.PI * 2);
      ctx.arc(px + s * 0.09, bodyY + s * 0.22, s * 0.075, 0, Math.PI * 2);
      ctx.fill();
      // Purple velvet coat
      ctx.fillStyle = '#6d28d9';
      ctx.strokeStyle = '#3b0764';
      ctx.lineWidth = 1.8;
      roundRect(px - s * 0.22, bodyY - s * 0.07, s * 0.44, s * 0.3, s * 0.1);
      ctx.fill();
      ctx.stroke();
      // Gold vest button
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(px, bodyY + s * 0.07, s * 0.035, 0, Math.PI * 2);
      ctx.fill();
      // Head
      const headY = bodyY - s * 0.19;
      ctx.fillStyle = '#f6d5b8';
      ctx.strokeStyle = '#9c6b49';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(px, headY, s * 0.18, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Mustache
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.ellipse(px - s * 0.045, headY + s * 0.075, s * 0.065, s * 0.028, -0.15, 0, Math.PI * 2);
      ctx.ellipse(px + s * 0.045, headY + s * 0.075, s * 0.065, s * 0.028, 0.15, 0, Math.PI * 2);
      ctx.fill();
      // Eyes & monocle
      const ex = scene.collector.fx * s * 0.03;
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.arc(px - s * 0.055 + ex, headY + s * 0.005, s * 0.024, 0, Math.PI * 2);
      ctx.arc(px + s * 0.055 + ex, headY + s * 0.005, s * 0.024, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(px + s * 0.055 + ex, headY + s * 0.005, s * 0.055, 0, Math.PI * 2);
      ctx.stroke();
      // Tall top hat
      ctx.fillStyle = '#1e1b4b';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 1.6;
      roundRect(px - s * 0.23, headY - s * 0.18, s * 0.46, s * 0.065, 3);
      ctx.fill();
      ctx.stroke();
      roundRect(px - s * 0.15, headY - s * 0.36, s * 0.3, s * 0.2, 3);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(px - s * 0.15, headY - s * 0.21, s * 0.3, s * 0.04);

      if (shocked) {
        // Classic retro "!" shock badge above head
        const sy = headY - s * 0.56 + Math.sin(now * 0.02) * 2.5;
        ctx.fillStyle = '#ef4444';
        ctx.strokeStyle = '#fef2f2';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(px, sy, s * 0.15, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.font = `900 ${Math.round(s * 0.22)}px system-ui, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('!', px, sy + 1);
      }
    }

    function drawScene(now) {
      const w = canvas.clientWidth || 320;
      const h = canvas.clientHeight || 180;
      ctx.clearRect(0, 0, w, h);

      const s = Math.max(18, Math.floor(Math.min((w - 16) / COLS, (h - 12) / ROWS, 84)));
      const ox = Math.floor((w - s * COLS) / 2);
      const oy = Math.floor((h - s * ROWS) / 2);
      const sx = scene.shake > 0 ? (Math.random() - 0.5) * 22 * scene.shake : 0;
      const sy = scene.shake > 0 ? (Math.random() - 0.5) * 22 * scene.shake : 0;

      ctx.save();
      ctx.translate(ox + sx, oy + sy);

      // Room floor & walls
      for (let gy = 0; gy < ROWS; gy++) {
        for (let gx = 0; gx < COLS; gx++) {
          const x = gx * s;
          const y = gy * s;
          const wall = gx === 0 || gy === 0 || gx === COLS - 1 || gy === ROWS - 1;
          if (wall) {
            ctx.fillStyle = '#1b2844';
            ctx.fillRect(x, y, s, s);
            ctx.fillStyle = '#2d416a';
            ctx.fillRect(x + 2, y + 2, s - 4, Math.max(2, s * 0.08));
            ctx.strokeStyle = 'rgba(165, 196, 255, 0.28)';
            ctx.lineWidth = 1;
            ctx.strokeRect(x + 0.5, y + 0.5, s - 1, s - 1);
          } else {
            ctx.fillStyle = (gx + gy) % 2 === 0 ? '#0c1428' : '#101b34';
            ctx.fillRect(x, y, s, s);
            ctx.strokeStyle = 'rgba(148, 179, 255, 0.07)';
            ctx.lineWidth = 1;
            ctx.strokeRect(x + 0.5, y + 0.5, s - 1, s - 1);
          }
        }
      }

      // Humming Fusion Machine (left side, x=1, y=2)
      const isCharging = scene.mishapPhase === 'charging';
      const chargeP = isCharging ? Math.min(1, scene.mishapTimer / CHARGE_DURATION) : 0;
      const jitterX = isCharging ? (Math.random() - 0.5) * 8 * chargeP : 0;
      const jitterY = isCharging ? (Math.random() - 0.5) * 8 * chargeP : 0;
      const mx = 1 * s + jitterX;
      const my = 2 * s + jitterY;
      const humFreq = isCharging ? 0.014 + chargeP * 0.045 : 0.012;
      const hum = 0.5 + 0.5 * Math.sin(now * humFreq);

      if (isCharging) {
        // Growing unstable radial glow around the fusion machine
        const glowR = s * (0.7 + chargeP * 1.45 + hum * 0.25);
        const rad = ctx.createRadialGradient(mx + s * 0.5, my + s * 0.5, s * 0.1, mx + s * 0.5, my + s * 0.5, glowR);
        rad.addColorStop(0, `rgba(254, 240, 138, ${0.45 + chargeP * 0.45})`);
        rad.addColorStop(0.5, `rgba(56, 189, 248, ${0.25 + chargeP * 0.35})`);
        rad.addColorStop(1, 'rgba(239, 68, 68, 0)');
        ctx.fillStyle = rad;
        ctx.beginPath();
        ctx.arc(mx + s * 0.5, my + s * 0.5, glowR, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = '#1e293b';
      ctx.strokeStyle = isCharging
        ? (hum > 0.5 ? '#fef08a' : '#f97316')
        : (scene.cabinetFull ? '#38bdf8' : '#ef4444');
      ctx.lineWidth = isCharging ? 2.8 + chargeP * 1.5 : 2.4;
      roundRect(mx + 4, my + 4, s - 8, s - 8, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = isCharging
        ? `rgba(254, 240, 138, ${0.55 + hum * 0.45})`
        : scene.cabinetFull
          ? `rgba(56, 189, 248, ${0.35 + hum * 0.35})`
          : `rgba(239, 68, 68, ${0.4 + hum * 0.4})`;
      ctx.beginPath();
      ctx.arc(mx + s * 0.5, my + s * 0.5, s * (isCharging ? 0.24 + chargeP * 0.14 : 0.24), 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = isCharging ? '#1e293b' : '#e0f2fe';
      ctx.font = `900 ${Math.round(s * 0.26)}px system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(scene.cabinetFull ? 'H' : '⚡', mx + s * 0.5, my + s * 0.51);

      // Periodic Table Display Cabinet (top-right, x=5..8, y=1)
      const cx = 5 * s + Math.max(2, s * 0.06);
      const cy = 1 * s + Math.max(2, s * 0.06);
      const cw = 4 * s - Math.max(4, s * 0.12);
      const ch = Math.max(12, s - Math.max(4, s * 0.12));
      ctx.fillStyle = '#273656';
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2.2;
      roundRect(cx, cy, cw, ch, Math.min(8, ch * 0.25));
      ctx.fill();
      ctx.stroke();

      const cols = 6;
      const rows = 2;
      const pad = Math.max(2, Math.min(5, ch * 0.1));
      const cellW = Math.max(2, (cw - pad * (cols + 1)) / cols);
      const cellH = Math.max(2, (ch - pad * (rows + 1)) / rows);
      const gemColors = ['#38bdf8', '#f59e0b', '#f43f5e', '#10b981', '#14b8a6', '#e2e8f0', '#60a5fa', '#22d3ee', '#84cc16', '#ec4899', '#fb7185', '#4ade80'];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const rx = cx + pad + c * (cellW + pad);
          const ry = cy + pad + r * (cellH + pad);
          ctx.fillStyle = '#0e172c';
          roundRect(rx, ry, cellW, cellH, Math.min(3, cellH * 0.25));
          ctx.fill();
          if (scene.cabinetFull) {
            const gemR = Math.max(1.5, Math.min(cellW, cellH) * 0.32);
            ctx.fillStyle = gemColors[(r * cols + c) % gemColors.length];
            ctx.beginPath();
            ctx.arc(rx + cellW / 2, ry + cellH / 2, gemR, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Trapdoor opening beneath Niels (x=2, y=3)
      if (scene.trapdoorOpen > 0.01) {
        const tx = 2 * s;
        const ty = 3 * s;
        const openP = Math.min(1, scene.trapdoorOpen);
        // Dark chute pit underneath
        ctx.fillStyle = '#02050c';
        ctx.fillRect(tx + 2, ty + 2, s - 4, s - 4);
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.55)';
        ctx.lineWidth = 2;
        ctx.strokeRect(tx + 2, ty + 2, s - 4, s - 4);
        // Two hinged trapdoor flaps swinging outward as they open
        const flapW = Math.max(0, (s - 6) * 0.5 * (1 - openP));
        if (flapW > 1) {
          ctx.fillStyle = '#334155';
          ctx.strokeStyle = '#64748b';
          ctx.lineWidth = 1.4;
          ctx.fillRect(tx + 3, ty + 3, flapW, s - 6);
          ctx.strokeRect(tx + 3, ty + 3, flapW, s - 6);
          ctx.fillRect(tx + s - 3 - flapW, ty + 3, flapW, s - 6);
          ctx.strokeRect(tx + s - 3 - flapW, ty + 3, flapW, s - 6);
        }
      }

      // Characters
      drawNiels(scene.niels.x * s, scene.niels.y * s, s, now);
      const beat = BEATS[beatIdx];
      drawCollector(scene.collector.x * s, scene.collector.y * s, s, now, Boolean(beat && beat.shock && scene.mishapPhase === 'exploded'));

      // Expanding shockwave rings
      for (const ring of scene.rings) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, ring.life * 0.85);
        ctx.strokeStyle = ring.color;
        ctx.lineWidth = 3 + ring.life * 4;
        ctx.beginPath();
        ctx.arc(ring.x * s, ring.y * s, ring.r * s, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Explosion particles
      for (const pt of scene.particles) {
        ctx.globalAlpha = Math.max(0, Math.min(1, pt.life));
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x * s, pt.y * s, pt.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // White flash overlay on mishap
      if (scene.flash > 0.01) {
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(0.92, scene.flash * 0.78)})`;
        ctx.fillRect(0, 0, COLS * s, ROWS * s);
      }

      // Smooth fade-to-black curtain as Niels drops into Room 1
      if (scene.fadeOut > 0.01) {
        ctx.fillStyle = `rgba(5, 8, 18, ${Math.min(1, scene.fadeOut)})`;
        ctx.fillRect(0, 0, COLS * s, ROWS * s);
      }

      ctx.restore();
    }

    function step(now) {
      if (!active) return;
      const dt = Math.min(0.05, (now - lastTime) / 1000 || 0.016);
      lastTime = now;

      const beat = BEATS[beatIdx];
      // Smoothly move characters toward their beat targets
      const lerp = Math.min(1, dt * 5.5);
      scene.collector.x += (beat.collectorTarget.x - scene.collector.x) * lerp;
      scene.collector.y += (beat.collectorTarget.y - scene.collector.y) * lerp;
      scene.collector.fx = beat.collectorTarget.fx;
      scene.niels.x += (beat.nielsTarget.x - scene.niels.x) * lerp;
      scene.niels.y += (beat.nielsTarget.y - scene.niels.y) * lerp;
      scene.niels.fx = beat.nielsTarget.fx;

      if (scene.mishapPhase === 'charging') {
        scene.mishapTimer += dt;
        // Emit small unstable charge sparks around the machine
        if (Math.random() < 0.45) {
          const ang = Math.random() * Math.PI * 2;
          const spd = 1.2 + Math.random() * 2.2;
          scene.particles.push({
            x: 1.5,
            y: 2.5,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd,
            color: Math.random() < 0.5 ? '#fef08a' : '#38bdf8',
            size: 2.5 + Math.random() * 2.5,
            life: 0.45
          });
        }
        if (scene.mishapTimer >= CHARGE_DURATION) {
          spawnMishapBurst();
          textEl.textContent = '';
          charCount = 0;
          typeTimer = 0;
        }
      }

      if (scene.collector.hop > 0) scene.collector.hop = Math.max(0, scene.collector.hop - dt * 1.9);
      if (scene.flash > 0) scene.flash = Math.max(0, scene.flash - dt * 1.8);
      if (scene.shake > 0) scene.shake = Math.max(0, scene.shake - dt * 1.15);

      for (let i = scene.rings.length - 1; i >= 0; i--) {
        const ring = scene.rings[i];
        ring.r += (ring.maxR - ring.r) * Math.min(1, dt * 6.5);
        ring.life -= dt * 1.45;
        if (ring.life <= 0) scene.rings.splice(i, 1);
      }

      for (let i = scene.particles.length - 1; i >= 0; i--) {
        const pt = scene.particles[i];
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.vx *= 0.94;
        pt.vy *= 0.94;
        pt.life -= dt * 0.78;
        if (pt.life <= 0) scene.particles.splice(i, 1);
      }

      if (scene.endingPhase === 'trapdoor') {
        scene.endingTimer += dt;
        scene.trapdoorOpen = Math.min(1, scene.endingTimer / 0.22);
        if (scene.endingTimer > 0.2) {
          scene.niels.fall = Math.min(1, (scene.endingTimer - 0.2) / 0.72);
        }
        if (scene.endingTimer > 0.85) {
          scene.fadeOut = Math.min(1, (scene.endingTimer - 0.85) / 0.42);
        }
        if (scene.endingTimer >= TRAPDOOR_DURATION) {
          finish();
          return;
        }
      }

      // Typewriter text reveal with retro dialogue blips (paused during charge-up & trapdoor)
      if (scene.mishapPhase !== 'charging' && scene.endingPhase === 'idle' && charCount < beat.text.length) {
        typeTimer += dt * 44;
        const nextCount = Math.min(beat.text.length, Math.floor(typeTimer));
        if (nextCount > charCount) {
          const prevCount = charCount;
          charCount = nextCount;
          textEl.textContent = beat.text.slice(0, charCount);
          const ch = beat.text[charCount - 1];
          if (sfx && sfx.talkBlip && ch && !/\s/.test(ch) && Math.floor(charCount / 2) !== Math.floor(prevCount / 2)) {
            sfx.talkBlip(Boolean(beat.shock));
          }
          if (charCount >= beat.text.length) {
            nextEl.hidden = false;
          }
        }
      }

      drawScene(now);
      rafId = requestAnimationFrame(step);
    }

    function finish() {
      if (!active) return;
      active = false;
      cancelAnimationFrame(rafId);
      if (sfx) sfx.stopMusic();
      document.body.classList.remove('cutscene-active');
      layer.hidden = true;
      window.removeEventListener('resize', resize);
      const cb = onFinishCb;
      onFinishCb = null;
      if (cb) cb();
    }

    function advance() {
      if (!active) return;
      if (scene.endingPhase === 'trapdoor') {
        finish();
        return;
      }
      if (scene.mishapPhase === 'charging') {
        spawnMishapBurst();
        textEl.textContent = '';
        charCount = 0;
        typeTimer = 0;
        return;
      }
      const beat = BEATS[beatIdx];
      if (charCount < beat.text.length) {
        charCount = beat.text.length;
        textEl.textContent = beat.text;
        nextEl.hidden = false;
        return;
      }
      if (beatIdx < BEATS.length - 1) {
        applyBeat(beatIdx + 1);
      } else {
        startTrapdoorEnding();
      }
    }

    function play(onFinish) {
      onFinishCb = onFinish || null;
      active = true;
      scene.collector = { x: 4.5, y: 3.6, fx: -1, hop: 0 };
      scene.niels = { x: 2.5, y: 3.6, fx: 1, fall: 0 };
      scene.cabinetFull = true;
      scene.mishapPhase = 'idle';
      scene.mishapTimer = 0;
      scene.endingPhase = 'idle';
      scene.endingTimer = 0;
      scene.trapdoorOpen = 0;
      scene.fadeOut = 0;
      scene.flash = 0;
      scene.shake = 0;
      scene.rings = [];
      scene.particles = [];
      portraitEl.innerHTML = COLLECTOR_PORTRAIT_SVG;
      const dialog = layer.querySelector('.cutscene-dialog');
      if (dialog) dialog.style.visibility = '';
      document.body.classList.add('cutscene-active');
      layer.hidden = false;
      if (sfx) sfx.playMusic('cutscene');
      resize();
      applyBeat(0);
      lastTime = performance.now();
      window.addEventListener('resize', resize);
      rafId = requestAnimationFrame(step);
    }

    layer.addEventListener('click', (e) => {
      if (e.target === skipBtn || skipBtn.contains(e.target)) return;
      advance();
    });
    skipBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      finish();
    });

    return {
      isActive: () => active,
      play,
      advance,
      skip: finish
    };
  };
})();
