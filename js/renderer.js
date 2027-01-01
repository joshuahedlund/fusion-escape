(() => {
  'use strict';

  const EF = (window.EF = window.EF || {});

  function roundRectOnCtx(ctx, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  function drawWoodDoorTile(ctx, x, y, s) {
    // Rickety, tacked-together wooden barricade door (blast with S (16))
    ctx.fillStyle = '#090d18';
    ctx.fillRect(x, y, s, s);
    ctx.save();
    const planks = [
      { py: 0.08, ph: 0.22, px: 0.06, pw: 0.88, rot: -0.025, col: '#92400e' },
      { py: 0.34, ph: 0.23, px: 0.04, pw: 0.91, rot: 0.02, col: '#78350f' },
      { py: 0.62, ph: 0.24, px: 0.08, pw: 0.86, rot: -0.018, col: '#9a3412' }
    ];
    for (const pl of planks) {
      ctx.save();
      ctx.translate(x + (pl.px + pl.pw / 2) * s, y + (pl.py + pl.ph / 2) * s);
      ctx.rotate(pl.rot);
      ctx.fillStyle = pl.col;
      ctx.strokeStyle = '#3b1706';
      ctx.lineWidth = 1.6;
      ctx.fillRect((-pl.pw / 2) * s, (-pl.ph / 2) * s, pl.pw * s, pl.ph * s);
      ctx.strokeRect((-pl.pw / 2) * s, (-pl.ph / 2) * s, pl.pw * s, pl.ph * s);
      ctx.strokeStyle = 'rgba(254, 215, 170, 0.16)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo((-pl.pw * 0.38) * s, 0);
      ctx.lineTo((pl.pw * 0.34) * s, 0);
      ctx.stroke();
      ctx.restore();
    }
    ctx.save();
    ctx.translate(x + s * 0.5, y + s * 0.5);
    ctx.rotate(-0.68);
    ctx.fillStyle = '#b45309';
    ctx.strokeStyle = '#3b1706';
    ctx.lineWidth = 1.6;
    ctx.fillRect(-s * 0.48, -s * 0.095, s * 0.96, s * 0.19);
    ctx.strokeRect(-s * 0.48, -s * 0.095, s * 0.96, s * 0.19);
    ctx.fillStyle = '#cbd5e1';
    for (const nx of [-0.36, 0, 0.36]) {
      ctx.beginPath();
      ctx.arc(nx * s, 0, 2.1, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    ctx.restore();
  }

  function drawToxicWaterTile(ctx, x, y, s, gx, gy, now, sharedGrad) {
    let grad = sharedGrad;
    if (!grad) {
      grad = ctx.createLinearGradient(0, y, 0, y + s);
      grad.addColorStop(0, '#14532d');
      grad.addColorStop(1, '#052e16');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(x, y, s, s);
    ctx.strokeStyle = 'rgba(132, 204, 22, 0.24)';
    ctx.lineWidth = 1;
    ctx.strokeRect(x + 0.5, y + 0.5, s - 1, s - 1);
    const waveShift = Math.sin(now * 0.0035 + gx * 1.1 + gy * 1.4) * 3.5;
    ctx.strokeStyle = 'rgba(163, 230, 53, 0.42)';
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x + s * 0.18 + waveShift, y + s * 0.34);
    ctx.quadraticCurveTo(x + s * 0.5 + waveShift, y + s * 0.26, x + s * 0.82 + waveShift, y + s * 0.34);
    ctx.moveTo(x + s * 0.22 - waveShift, y + s * 0.7);
    ctx.quadraticCurveTo(x + s * 0.5 - waveShift, y + s * 0.62, x + s * 0.78 - waveShift, y + s * 0.7);
    ctx.stroke();
    const bp = ((now * 0.0012 + gx * 0.37 + gy * 0.61) % 1);
    ctx.fillStyle = `rgba(190, 242, 100, ${0.65 * (1 - bp)})`;
    ctx.beginPath();
    ctx.arc(x + s * (((gx * 29 + gy * 17) % 52 + 24) / 100), y + s * (0.76 - bp * 0.48), 2.3 + bp * 1.4, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawWaterTile(ctx, x, y, s, gx, gy, now, sharedGrad) {
    let grad = sharedGrad;
    if (!grad) {
      grad = ctx.createLinearGradient(0, y, 0, y + s);
      grad.addColorStop(0, '#0c4a6e');
      grad.addColorStop(1, '#082f49');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(x, y, s, s);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.22)';
    ctx.lineWidth = 1;
    ctx.strokeRect(x + 0.5, y + 0.5, s - 1, s - 1);
    const waveShift = Math.sin(now * 0.003 + gx * 0.9 + gy * 1.3) * 3.5;
    ctx.strokeStyle = 'rgba(125, 211, 252, 0.34)';
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x + s * 0.18 + waveShift, y + s * 0.34);
    ctx.quadraticCurveTo(x + s * 0.5 + waveShift, y + s * 0.26, x + s * 0.82 + waveShift, y + s * 0.34);
    ctx.moveTo(x + s * 0.22 - waveShift, y + s * 0.68);
    ctx.quadraticCurveTo(x + s * 0.5 - waveShift, y + s * 0.6, x + s * 0.78 - waveShift, y + s * 0.68);
    ctx.stroke();
  }

  function drawPortalTileOnCtx(ctx, x, y, s, color, now) {
    const cx = x + s / 2;
    const cy = y + s / 2;
    const spin = now * 0.003;
    const pulse = 0.72 + Math.sin(now * 0.006) * 0.25;

    ctx.save();
    ctx.fillStyle = '#0e0b22';
    ctx.fillRect(x, y, s, s);

    ctx.shadowColor = color;
    ctx.shadowBlur = 10 + pulse * 10;
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.5;
    roundRectOnCtx(ctx, x + 4, y + 4, s - 8, s - 8, s * 0.22);
    ctx.stroke();
    ctx.shadowBlur = 0;

    ctx.translate(cx, cy);
    ctx.rotate(spin);
    ctx.strokeStyle = color;
    ctx.globalAlpha = 0.85;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, s * 0.3, 0, Math.PI * 1.4);
    ctx.stroke();

    ctx.rotate(-spin * 2.2);
    ctx.strokeStyle = '#e9d5ff';
    ctx.globalAlpha = 0.7;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, s * 0.2, 0, Math.PI * 1.25);
    ctx.stroke();

    ctx.fillStyle = color;
    ctx.globalAlpha = 0.35 + pulse * 0.25;
    ctx.beginPath();
    ctx.arc(0, 0, s * 0.12, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawIronBlockTile(ctx, x, y, s, active = false, now = 0, magnetAngle = -Math.PI / 2) {
    const pad = s * 0.06;
    const bx = x + pad;
    const by = y + pad;
    const bs = s - pad * 2;
    const pulse = active ? 0.65 + Math.sin(now * 0.01) * 0.35 : 0;

    ctx.save();
    // Ground shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
    roundRectOnCtx(ctx, bx + 2, by + 4, bs, bs, s * 0.14);
    ctx.fill();

    // Heavy gunmetal-iron body
    const grad = ctx.createLinearGradient(bx, by, bx + bs, by + bs);
    grad.addColorStop(0, active ? '#64748b' : '#475569');
    grad.addColorStop(0.55, '#334155');
    grad.addColorStop(1, '#1e293b');
    ctx.fillStyle = grad;
    roundRectOnCtx(ctx, bx, by, bs, bs, s * 0.14);
    ctx.fill();

    // Active magnetic rim glow or dark iron border
    if (active) {
      ctx.shadowColor = '#f87171';
      ctx.shadowBlur = 10 + pulse * 8;
      ctx.strokeStyle = '#fca5a5';
      ctx.lineWidth = 2.6;
    } else {
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2;
    }
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Inner recessed iron plate
    const inset = bs * 0.15;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.42)';
    roundRectOnCtx(ctx, bx + inset, by + inset, bs - inset * 2, bs - inset * 2, s * 0.08);
    ctx.fill();
    ctx.strokeStyle = 'rgba(203, 213, 225, 0.22)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // 4 heavy corner rivets
    ctx.fillStyle = active ? '#fecaca' : '#94a3b8';
    const rOff = bs * 0.12;
    for (const [rx, ry] of [
      [bx + rOff, by + rOff],
      [bx + bs - rOff, by + rOff],
      [bx + rOff, by + bs - rOff],
      [bx + bs - rOff, by + bs - rOff]
    ]) {
      ctx.beginPath();
      ctx.arc(rx, ry, Math.max(1.8, s * 0.04), 0, Math.PI * 2);
      ctx.fill();
    }

    // Subtle diagonal metallic sheen when idle; rotating red magnet emblem facing the scientist when activated!
    if (active) {
      const cx = x + s * 0.5;
      const cy = y + s * 0.5;
      const mr = bs * 0.17;
      ctx.save();
      ctx.translate(cx, cy);
      // U-magnet is drawn with poles pointing UP (-PI/2), so rotate by (magnetAngle + PI/2) to face the scientist
      ctx.rotate(magnetAngle + Math.PI / 2);
      ctx.strokeStyle = '#f87171';
      ctx.lineWidth = Math.max(2.4, s * 0.068);
      ctx.lineCap = 'butt';
      ctx.beginPath();
      ctx.moveTo(-mr, -mr * 0.75);
      ctx.lineTo(-mr, mr * 0.15);
      ctx.arc(0, mr * 0.15, mr, Math.PI, 0, true);
      ctx.lineTo(mr, -mr * 0.75);
      ctx.stroke();
      ctx.fillStyle = '#e0f2fe';
      const tipH = Math.max(2.5, s * 0.065);
      const tipW = Math.max(2.6, s * 0.072);
      ctx.fillRect(-mr - tipW / 2, -mr * 0.92, tipW, tipH);
      ctx.fillRect(mr - tipW / 2, -mr * 0.92, tipW, tipH);
      ctx.restore();
    } else {
      ctx.strokeStyle = 'rgba(226, 232, 240, 0.16)';
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(bx + bs * 0.28, by + bs * 0.68);
      ctx.lineTo(bx + bs * 0.68, by + bs * 0.28);
      ctx.stroke();
    }

    ctx.restore();
  }

  function drawCopperWirePath(ctx, pts, s, powered, now) {
    if (!pts || pts.length < 2) return;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    // Recessed dark conduit channel
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.72)';
    ctx.lineWidth = Math.max(6, s * 0.14);
    ctx.beginPath();
    pts.forEach(([wx, wy], i) => {
      const px = (wx + 0.5) * s;
      const py = (wy + 0.5) * s;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.stroke();

    // Copper wire core
    if (powered) {
      ctx.shadowColor = '#fb923c';
      ctx.shadowBlur = 10;
      ctx.strokeStyle = '#fdba74';
      ctx.lineWidth = Math.max(3, s * 0.068);
    } else {
      ctx.strokeStyle = '#7c2d12';
      ctx.lineWidth = Math.max(2.6, s * 0.058);
    }
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Animated electric current dashes racing along the wire when powered
    if (powered) {
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = Math.max(2, s * 0.042);
      ctx.setLineDash([s * 0.16, s * 0.28]);
      ctx.lineDashOffset = -(now * 0.055);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.restore();
  }

  function drawCopperSocketTile(ctx, x, y, s, powered = false, now = 0, vertical = false, hasLiveInput = false) {
    const cx = x + s * 0.5;
    const cy = y + s * 0.5;
    const pulse = 0.6 + Math.sin(now * 0.009) * 0.4;

    ctx.save();
    // Open broken-circuit prongs (NO closed box border!) so the gap visibly needs a Cu block to bridge it
    const prongLen = s * 0.26;
    const prongThick = Math.max(5, s * 0.13);
    const tipSize = Math.max(7, s * 0.19);
    const inLive = powered || hasLiveInput;

    // Subtle open corner brackets only (marks the drop spot without looking closed)
    const br = s * 0.12;
    const bLen = s * 0.16;
    ctx.strokeStyle = powered ? 'rgba(253, 186, 116, 0.7)' : 'rgba(194, 65, 12, 0.38)';
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    // Top-left
    ctx.moveTo(x + br, y + br + bLen); ctx.lineTo(x + br, y + br); ctx.lineTo(x + br + bLen, y + br);
    // Top-right
    ctx.moveTo(x + s - br - bLen, y + br); ctx.lineTo(x + s - br, y + br); ctx.lineTo(x + s - br, y + br + bLen);
    // Bottom-left
    ctx.moveTo(x + br, y + s - br - bLen); ctx.lineTo(x + br, y + s - br); ctx.lineTo(x + br + bLen, y + s - br);
    // Bottom-right
    ctx.moveTo(x + s - br - bLen, y + s - br); ctx.lineTo(x + s - br, y + s - br); ctx.lineTo(x + s - br, y + s - br - bLen);
    ctx.stroke();

    // First prong (live input side: top if vertical, left if horizontal)
    ctx.save();
    if (inLive) {
      ctx.shadowColor = '#fb923c';
      ctx.shadowBlur = 8 + pulse * 5;
      ctx.fillStyle = '#fdba74';
    } else {
      ctx.fillStyle = '#9a3412';
    }
    if (vertical) {
      ctx.fillRect(cx - prongThick / 2, y, prongThick, prongLen);
      roundRectOnCtx(ctx, cx - tipSize / 2, y + prongLen - prongThick * 0.35, tipSize, prongThick * 0.7, 2);
      ctx.fill();
    } else {
      ctx.fillRect(x, cy - prongThick / 2, prongLen, prongThick);
      roundRectOnCtx(ctx, x + prongLen - prongThick * 0.35, cy - tipSize / 2, prongThick * 0.7, tipSize, 2);
      ctx.fill();
    }
    ctx.restore();

    // Second prong (output side: bottom if vertical, right if horizontal — lights up once Cu bridges the gap!)
    ctx.save();
    if (powered) {
      ctx.shadowColor = '#fb923c';
      ctx.shadowBlur = 8 + pulse * 5;
      ctx.fillStyle = '#fdba74';
    } else {
      ctx.fillStyle = '#7c2d12';
    }
    if (vertical) {
      ctx.fillRect(cx - prongThick / 2, y + s - prongLen, prongThick, prongLen);
      roundRectOnCtx(ctx, cx - tipSize / 2, y + s - prongLen - prongThick * 0.35, tipSize, prongThick * 0.7, 2);
      ctx.fill();
    } else {
      ctx.fillRect(x + s - prongLen, cy - prongThick / 2, prongLen, prongThick);
      roundRectOnCtx(ctx, x + s - prongLen - prongThick * 0.35, cy - tipSize / 2, prongThick * 0.7, tipSize, 2);
      ctx.fill();
    }
    ctx.restore();

    // Faint Cu label in the open gap when unpowered
    if (!powered) {
      ctx.fillStyle = 'rgba(253, 186, 116, 0.75)';
      ctx.font = `800 ${Math.round(s * 0.22)}px -apple-system, BlinkMacSystemFont, Inter, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('Cu', cx, cy);
    }
    ctx.restore();
  }

  // Single source of truth: renders the exact in-game tile art to a cached data URL for modals & Lab Tips
  const tileIconCache = new Map();
  EF.getTileIconURL = function getTileIconURL(kind, size = 56) {
    const key = `${kind}:${size}`;
    if (tileIconCache.has(key)) return tileIconCache.get(key);
    const dpr = 2;
    const c = document.createElement('canvas');
    c.width = size * dpr;
    c.height = size * dpr;
    const g = c.getContext('2d');
    if (!g) return '';
    g.scale(dpr, dpr);
    if (kind === 'wood-door') drawWoodDoorTile(g, 0, 0, size);
    else if (kind === 'toxic-water') drawToxicWaterTile(g, 0, 0, size, 1, 2, 240, null);
    else if (kind === 'water') drawWaterTile(g, 0, 0, size, 1, 2, 240, null);
    else if (kind === 'portal') drawPortalTileOnCtx(g, 0, 0, size, '#a855f7', 420);
    else if (kind === 'iron-block') drawIronBlockTile(g, 0, 0, size, false, 0);
    else if (kind === 'copper-socket') drawCopperSocketTile(g, 0, 0, size, false, 0, false, true);
    const url = c.toDataURL('image/png');
    tileIconCache.set(key, url);
    return url;
  };

  EF.createRenderer = function createRenderer(ctx, api) {
    function roundRect(x, y, w, h, r) {
      roundRectOnCtx(ctx, x, y, w, h, r);
    }

    function drawElementBlock(cx, cy, size, z, alpha = 1) {
      const el = EF.ELEMENTS[z];
      const half = size / 2;
      const x = cx - half;
      const y = cy - half;

      ctx.save();
      ctx.globalAlpha = alpha;

      // Ground shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.34)';
      roundRect(x + 2, y + 6, size, size, size * 0.2);
      ctx.fill();

      // Tile gradient
      const grad = ctx.createLinearGradient(x, y, x + size, y + size);
      grad.addColorStop(0, el.bg1);
      grad.addColorStop(1, el.bg2);
      ctx.fillStyle = grad;
      roundRect(x, y, size, size, size * 0.2);
      ctx.fill();

      // Crisp rim
      ctx.lineWidth = 2;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.62)';
      ctx.stroke();

      // Top sheen
      ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
      roundRect(x + 3, y + 3, size - 6, size * 0.34, size * 0.14);
      ctx.fill();

      const showName = size >= 54;

      // Atomic number
      ctx.fillStyle = el.fg;
      ctx.globalAlpha = alpha * 0.85;
      ctx.font = `800 ${Math.max(8, Math.round(size * 0.17))}px -apple-system, BlinkMacSystemFont, Inter, sans-serif`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(String(el.z), x + size * 0.1, y + size * 0.07);

      // Symbol (slightly more compact for 2-letter symbols so corner number never overlaps)
      ctx.globalAlpha = alpha;
      const symScale = el.sym.length > 1 ? 0.36 : 0.43;
      ctx.font = `850 ${Math.max(12, Math.round(size * symScale))}px -apple-system, BlinkMacSystemFont, Inter, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(el.sym, cx, cy + size * (showName ? 0.05 : 0.1));

      // Name
      if (showName) {
        ctx.globalAlpha = alpha * 0.82;
        ctx.font = `700 ${Math.max(8, Math.round(size * 0.135))}px -apple-system, BlinkMacSystemFont, Inter, sans-serif`;
        ctx.textBaseline = 'bottom';
        ctx.fillText(el.name, cx, y + size - size * 0.07);
      }

      ctx.restore();
    }

    function drawScientist(state, s, now) {
      const Z = EF.Z;
      const p = state.player;
      const isFloating = p.carrying === Z.He;
      const px = p.x * s;
      const py = p.y * s;
      const floatLift = isFloating ? s * 0.14 + Math.sin(now * 0.006) * (s * 0.04) : 0;
      const bob = p.moving ? Math.sin(p.walkPhase) * (s * 0.04) : Math.sin(now * 0.004) * (s * 0.015);
      const leanDist = s * 0.14 * state.push.progress;
      const leanX = state.push.blockId ? state.push.dx * leanDist : 0;
      const leanY = state.push.blockId ? state.push.dy * leanDist : 0;
      const bodyY = py + (isFloating ? -floatLift : bob) + leanY;
      const drawX = px + leanX;

      ctx.save();

      // Ground shadow
      ctx.fillStyle = isFloating ? 'rgba(255, 232, 158, 0.28)' : 'rgba(0, 0, 0, 0.36)';
      ctx.beginPath();
      ctx.ellipse(px, py + s * 0.26, s * (isFloating ? 0.2 : 0.25), s * (isFloating ? 0.09 : 0.12), 0, 0, Math.PI * 2);
      ctx.fill();

      // Helium float aura ring / Oxygen breathing bubble / Carbon boost ring / Sodium water-fizz ring
      if (isFloating) {
        ctx.strokeStyle = 'rgba(255, 232, 158, 0.5)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(px, py + s * 0.25, s * (0.28 + Math.sin(now * 0.007) * 0.04), s * 0.12, 0, 0, Math.PI * 2);
        ctx.stroke();
      } else if (p.carrying === Z.Na) {
        const onWater = api.isWater(p.gx, p.gy);
        ctx.strokeStyle = onWater ? 'rgba(125, 211, 252, 0.85)' : 'rgba(254, 205, 211, 0.55)';
        ctx.lineWidth = onWater ? 2.5 : 2;
        ctx.beginPath();
        ctx.ellipse(px, py + s * 0.25, s * (0.3 + Math.sin(now * 0.01) * 0.04), s * 0.13, 0, 0, Math.PI * 2);
        ctx.stroke();
        if (onWater) {
          // Little sodium fizz bubbles on the water surface
          ctx.fillStyle = 'rgba(224, 242, 254, 0.78)';
          for (let i = 0; i < 3; i++) {
            const ang = now * 0.004 + i * 2.1;
            const bx = px + Math.cos(ang) * s * 0.28;
            const by = py + s * 0.22 + Math.sin(ang * 1.4) * s * 0.07;
            ctx.beginPath();
            ctx.arc(bx, by, 2.2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      } else if (p.carrying === Z.C) {
        ctx.strokeStyle = 'rgba(203, 213, 225, 0.65)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.ellipse(px, py + s * 0.24, s * (0.3 + Math.sin(now * 0.012) * 0.04), s * 0.13, 0, 0, Math.PI * 2);
        ctx.stroke();
      } else if (p.carrying === Z.O) {
        ctx.fillStyle = 'rgba(34, 211, 238, 0.14)';
        ctx.strokeStyle = 'rgba(153, 246, 228, 0.68)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(px, py - s * 0.08, s * 0.44, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // Feet step animation
      const footOffset = p.moving && !isFloating ? Math.sin(p.walkPhase) * s * 0.08 : 0;
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.arc(drawX - s * 0.1, bodyY + s * 0.2 + footOffset * 0.5, s * 0.08, 0, Math.PI * 2);
      ctx.arc(drawX + s * 0.1, bodyY + s * 0.2 - footOffset * 0.5, s * 0.08, 0, Math.PI * 2);
      ctx.fill();

      // Lab coat torso / Robot chassis with shading
      const ch = EF.CHARACTERS.find((c) => c.id === state.characterId) || EF.CHARACTERS[0];
      const isRobot = ch.id === 'robot';
      const coatGrad = ctx.createLinearGradient(drawX, bodyY - s * 0.08, drawX, bodyY + s * 0.22);
      if (isRobot) {
        coatGrad.addColorStop(0, '#e2e8f0');
        coatGrad.addColorStop(1, '#94a3b8');
      } else {
        coatGrad.addColorStop(0, '#ffffff');
        coatGrad.addColorStop(1, '#dbe4f0');
      }
      ctx.fillStyle = coatGrad;
      ctx.strokeStyle = isRobot ? '#475569' : '#64748b';
      ctx.lineWidth = 1.8;
      roundRect(drawX - s * 0.22, bodyY - s * 0.08, s * 0.44, s * 0.3, s * (isRobot ? 0.08 : 0.12));
      ctx.fill();
      ctx.stroke();

      // Torso detail: front (V-neck + tie / chest core) vs. back (coat seam / robot back panel)
      if (p.fy < 0) {
        if (isRobot) {
          ctx.fillStyle = '#94a3b8';
          ctx.strokeStyle = '#475569';
          ctx.lineWidth = 1.2;
          roundRect(drawX - s * 0.12, bodyY - s * 0.01, s * 0.24, s * 0.15, s * 0.03);
          ctx.fill();
          ctx.stroke();
          ctx.strokeStyle = '#475569';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(drawX - s * 0.07, bodyY + s * 0.045);
          ctx.lineTo(drawX + s * 0.07, bodyY + s * 0.045);
          ctx.moveTo(drawX - s * 0.07, bodyY + s * 0.09);
          ctx.lineTo(drawX + s * 0.07, bodyY + s * 0.09);
          ctx.stroke();
        } else {
          // Back of lab coat: subtle center seam + back belt strap
          ctx.strokeStyle = 'rgba(100, 116, 139, 0.35)';
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.moveTo(drawX, bodyY - s * 0.05);
          ctx.lineTo(drawX, bodyY + s * 0.2);
          ctx.stroke();
          ctx.fillStyle = '#cbd5e1';
          ctx.fillRect(drawX - s * 0.14, bodyY + s * 0.07, s * 0.28, s * 0.045);
        }
      } else if (isRobot) {
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(drawX, bodyY + s * 0.07, s * 0.07, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#22d3ee';
        ctx.beginPath();
        ctx.arc(drawX, bodyY + s * 0.07, s * 0.042, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Subtle coat lapel V-neck
        ctx.fillStyle = '#e2e8f0';
        ctx.beginPath();
        ctx.moveTo(drawX - s * 0.09, bodyY - s * 0.07);
        ctx.lineTo(drawX + s * 0.09, bodyY - s * 0.07);
        ctx.lineTo(drawX, bodyY + s * 0.12);
        ctx.closePath();
        ctx.fill();

        if (ch.id === 'niels') {
          ctx.fillStyle = ch.tie;
          ctx.beginPath();
          ctx.moveTo(drawX - s * 0.09, bodyY - s * 0.04);
          ctx.lineTo(drawX, bodyY + s * 0.005);
          ctx.lineTo(drawX - s * 0.09, bodyY + s * 0.05);
          ctx.closePath();
          ctx.moveTo(drawX + s * 0.09, bodyY - s * 0.04);
          ctx.lineTo(drawX, bodyY + s * 0.005);
          ctx.lineTo(drawX + s * 0.09, bodyY + s * 0.05);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = '#334155';
          ctx.fillRect(drawX - s * 0.02, bodyY - s * 0.015, s * 0.04, s * 0.04);
        } else if (ch.id === 'female-bob') {
          // Marie: high teal Victorian collar
          ctx.fillStyle = '#0f766e';
          roundRect(drawX - s * 0.075, bodyY - s * 0.085, s * 0.15, s * 0.065, s * 0.02);
          ctx.fill();
          ctx.fillStyle = ch.tie;
          ctx.fillRect(drawX - s * 0.04, bodyY - s * 0.02, s * 0.08, s * 0.14);
        } else {
          ctx.fillStyle = ch.tie;
          ctx.beginPath();
          ctx.moveTo(drawX - s * 0.036, bodyY - s * 0.06);
          ctx.lineTo(drawX + s * 0.036, bodyY - s * 0.06);
          ctx.lineTo(drawX + s * 0.048, bodyY + s * 0.09);
          ctx.lineTo(drawX, bodyY + s * 0.14);
          ctx.lineTo(drawX - s * 0.048, bodyY + s * 0.09);
          ctx.closePath();
          ctx.fill();
        }
      }

      // Arms (only shown raised overhead when carrying an element)
      if (p.carrying !== null) {
        ctx.strokeStyle = isRobot ? '#94a3b8' : '#e2e8f0';
        ctx.lineWidth = s * 0.095;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(drawX - s * 0.22, bodyY);
        ctx.lineTo(drawX - s * 0.24, bodyY - s * 0.34);
        ctx.moveTo(drawX + s * 0.22, bodyY);
        ctx.lineTo(drawX + s * 0.24, bodyY - s * 0.34);
        ctx.stroke();
      }

      if (isRobot) {
        // Robot antenna with glowing tip
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(drawX, bodyY - s * 0.34);
        ctx.lineTo(drawX, bodyY - s * 0.44);
        ctx.stroke();
        ctx.fillStyle = 'rgba(34, 211, 238, 0.32)';
        ctx.beginPath();
        ctx.arc(drawX, bodyY - s * 0.46, s * 0.08, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#67e8f9';
        ctx.beginPath();
        ctx.arc(drawX, bodyY - s * 0.46, s * 0.042, 0, Math.PI * 2);
        ctx.fill();

        // Ear bolts
        ctx.fillStyle = '#64748b';
        roundRect(drawX - s * 0.24, bodyY - s * 0.24, s * 0.05, s * 0.09, s * 0.02);
        ctx.fill();
        roundRect(drawX + s * 0.19, bodyY - s * 0.24, s * 0.05, s * 0.09, s * 0.02);
        ctx.fill();

        // Robot head box with metallic gradient
        const headGrad = ctx.createLinearGradient(drawX - s * 0.2, bodyY - s * 0.34, drawX + s * 0.2, bodyY - s * 0.06);
        headGrad.addColorStop(0, '#f1f5f9');
        headGrad.addColorStop(0.55, '#cbd5e1');
        headGrad.addColorStop(1, '#64748b');
        ctx.fillStyle = headGrad;
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 1.8;
        roundRect(drawX - s * 0.2, bodyY - s * 0.34, s * 0.4, s * 0.28, s * 0.08);
        ctx.fill();
        ctx.stroke();

        // Glowing visor eyes
        if (p.fy >= 0) {
          ctx.fillStyle = '#0b1220';
          roundRect(drawX - s * 0.155, bodyY - s * 0.27, s * 0.31, s * 0.125, s * 0.05);
          ctx.fill();
          const gx = p.fx * s * 0.03;
          ctx.fillStyle = '#22d3ee';
          ctx.beginPath();
          ctx.arc(drawX - s * 0.065 + gx, bodyY - s * 0.208, s * 0.034, 0, Math.PI * 2);
          ctx.arc(drawX + s * 0.065 + gx, bodyY - s * 0.208, s * 0.034, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(drawX - s * 0.075 + gx, bodyY - s * 0.218, s * 0.012, 0, Math.PI * 2);
          ctx.arc(drawX + s * 0.055 + gx, bodyY - s * 0.218, s * 0.012, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        const headY = bodyY - s * 0.18;
        const headR = s * 0.185;

        // Back hair layer per character
        if (ch.id === 'male-classic') {
          // Dmitri: long flowing shoulder-length hair
          ctx.fillStyle = '#4a3c34';
          roundRect(drawX - s * 0.23, headY - s * 0.16, s * 0.46, s * 0.34, s * 0.13);
          ctx.fill();
        } else if (ch.id === 'male-einstein') {
          // Albert: soft grey-white outer halo
          ctx.fillStyle = '#dbe3ec';
          ctx.beginPath();
          ctx.arc(drawX - s * 0.21, headY - s * 0.02, s * 0.115, 0, Math.PI * 2);
          ctx.arc(drawX + s * 0.21, headY - s * 0.02, s * 0.115, 0, Math.PI * 2);
          ctx.arc(drawX - s * 0.14, headY - s * 0.14, s * 0.115, 0, Math.PI * 2);
          ctx.arc(drawX + s * 0.14, headY - s * 0.14, s * 0.115, 0, Math.PI * 2);
          ctx.arc(drawX, headY - s * 0.18, s * 0.125, 0, Math.PI * 2);
          ctx.fill();
        } else if (ch.id === 'female-bob') {
          // Marie: pinned high bun + soft full updo back
          ctx.fillStyle = '#3a2017';
          ctx.beginPath();
          ctx.ellipse(drawX, headY - s * 0.2, s * 0.115, s * 0.085, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = ch.hair;
          ctx.beginPath();
          ctx.ellipse(drawX, headY - s * 0.205, s * 0.095, s * 0.068, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#3a2017';
          ctx.beginPath();
          ctx.ellipse(drawX, headY - s * 0.01, s * 0.215, s * 0.18, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (ch.id === 'female-pony') {
          // Cecilia: soft wavy side sweep + volume
          ctx.fillStyle = '#7c5228';
          ctx.beginPath();
          ctx.ellipse(drawX + s * 0.19, headY + s * 0.03, s * 0.09, s * 0.135, -0.25, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.ellipse(drawX - s * 0.16, headY + s * 0.03, s * 0.075, s * 0.115, 0.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = ch.hair;
          ctx.beginPath();
          ctx.ellipse(drawX + s * 0.18, headY + s * 0.02, s * 0.07, s * 0.11, -0.25, 0, Math.PI * 2);
          ctx.fill();
        } else if (ch.id === 'maxwell') {
          ctx.fillStyle = '#2d1e17';
          ctx.beginPath();
          ctx.ellipse(drawX, headY - s * 0.02, s * 0.21, s * 0.175, 0, 0, Math.PI * 2);
          ctx.fill();
        }

        // Ears
        ctx.fillStyle = ch.skin;
        ctx.strokeStyle = ch.skinStroke;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(drawX - headR * 0.96, headY + s * 0.01, s * 0.032, s * 0.045, 0, 0, Math.PI * 2);
        ctx.ellipse(drawX + headR * 0.96, headY + s * 0.01, s * 0.032, s * 0.045, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Head with soft radial shading
        const skinGrad = ctx.createRadialGradient(
          drawX - s * 0.04, headY - s * 0.06, s * 0.03,
          drawX, headY, headR * 1.15
        );
        skinGrad.addColorStop(0, ch.skin);
        skinGrad.addColorStop(1, '#dcab88');
        ctx.fillStyle = skinGrad;
        ctx.strokeStyle = ch.skinStroke;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.arc(drawX, headY, headR, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Front hair layer per character (or full back-of-head hair when facing up)
        ctx.fillStyle = ch.hair;
        if (p.fy < 0) {
          if (ch.id === 'male-einstein') {
            ctx.fillStyle = '#f8fafc';
            ctx.beginPath();
            ctx.arc(drawX, headY - s * 0.02, headR * 1.05, 0, Math.PI * 2);
            ctx.arc(drawX - s * 0.19, headY - s * 0.03, s * 0.09, 0, Math.PI * 2);
            ctx.arc(drawX + s * 0.19, headY - s * 0.03, s * 0.09, 0, Math.PI * 2);
            ctx.arc(drawX - s * 0.11, headY - s * 0.13, s * 0.09, 0, Math.PI * 2);
            ctx.arc(drawX, headY - s * 0.16, s * 0.1, 0, Math.PI * 2);
            ctx.arc(drawX + s * 0.11, headY - s * 0.13, s * 0.09, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.arc(drawX, headY - s * 0.015, headR * 1.03, 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (ch.id === 'male-einstein') {
          ctx.fillStyle = '#f8fafc';
          ctx.beginPath();
          ctx.arc(drawX - s * 0.19, headY - s * 0.03, s * 0.085, 0, Math.PI * 2);
          ctx.arc(drawX + s * 0.19, headY - s * 0.03, s * 0.085, 0, Math.PI * 2);
          ctx.arc(drawX - s * 0.11, headY - s * 0.13, s * 0.085, 0, Math.PI * 2);
          ctx.arc(drawX, headY - s * 0.16, s * 0.095, 0, Math.PI * 2);
          ctx.arc(drawX + s * 0.11, headY - s * 0.13, s * 0.085, 0, Math.PI * 2);
          ctx.fill();
        } else if (ch.id === 'niels') {
          ctx.beginPath();
          ctx.arc(drawX, headY - s * 0.04, headR * 1.02, Math.PI * 0.98, Math.PI * 2.02);
          ctx.quadraticCurveTo(drawX + s * 0.04, headY - s * 0.12, drawX - headR * 1.01, headY - s * 0.03);
          ctx.fill();
          // Silvery temple streaks
          ctx.strokeStyle = '#a8a29e';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(drawX - headR * 0.9, headY - s * 0.04);
          ctx.lineTo(drawX - headR * 0.72, headY - s * 0.09);
          ctx.moveTo(drawX + headR * 0.9, headY - s * 0.04);
          ctx.lineTo(drawX + headR * 0.72, headY - s * 0.09);
          ctx.stroke();
        } else if (ch.id === 'female-bob' || ch.id === 'female-pony') {
          ctx.beginPath();
          ctx.arc(drawX, headY - s * 0.035, headR * 1.04, Math.PI * 0.88, Math.PI * 2.12);
          ctx.quadraticCurveTo(drawX, headY - s * 0.13, drawX - headR * 0.98, headY + s * 0.02);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(drawX, headY - s * 0.04, headR * 1.03, Math.PI * 0.94, Math.PI * 2.06);
          ctx.quadraticCurveTo(drawX, headY - s * 0.12, drawX - headR, headY - s * 0.02);
          ctx.fill();
        }

        // Expressive face (eyes, brows, cheeks, facial hair) when not facing straight up
        if (p.fy >= 0) {
          const gx = p.fx * s * 0.045;
          const gy = headY + s * 0.015 + (p.fy > 0 ? s * 0.018 : 0);

          // Clean retro dot eyes (no sclera, no mouth)
          ctx.fillStyle = '#1e293b';
          ctx.beginPath();
          ctx.arc(drawX - s * 0.058 + gx, gy + s * 0.004, s * 0.025, 0, Math.PI * 2);
          ctx.arc(drawX + s * 0.058 + gx, gy + s * 0.004, s * 0.025, 0, Math.PI * 2);
          ctx.fill();

          // Maxwell contoured Victorian beard & mustache
          if (ch.id === 'maxwell') {
            ctx.fillStyle = ch.hair;
            ctx.beginPath();
            ctx.ellipse(drawX + gx * 0.5, gy + s * 0.115, s * 0.145, s * 0.088, 0, 0, Math.PI);
            ctx.fill();
            ctx.fillStyle = '#52392d';
            ctx.beginPath();
            ctx.ellipse(drawX + gx, gy + s * 0.075, s * 0.085, s * 0.026, 0, 0, Math.PI * 2);
            ctx.fill();
          } else if (ch.id === 'male-classic') {
            // Dmitri majestic full beard with silver-grey streak
            ctx.fillStyle = '#635147';
            ctx.beginPath();
            ctx.ellipse(drawX + gx * 0.5, gy + s * 0.135, s * 0.155, s * 0.125, 0, 0, Math.PI);
            ctx.fill();
            ctx.strokeStyle = 'rgba(214, 211, 209, 0.5)';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.arc(drawX + gx * 0.5, gy + s * 0.15, s * 0.07, 0.25 * Math.PI, 0.75 * Math.PI);
            ctx.stroke();
            ctx.fillStyle = '#85746a';
            ctx.beginPath();
            ctx.ellipse(drawX + gx, gy + s * 0.08, s * 0.095, s * 0.03, 0, 0, Math.PI * 2);
            ctx.fill();
          } else if (ch.id === 'male-einstein') {
            // Albert thick drooping white mustache
            ctx.fillStyle = '#f1f5f9';
            ctx.strokeStyle = '#cbd5e1';
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.ellipse(drawX + gx, gy + s * 0.082, s * 0.098, s * 0.032, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          }
        }
      }

      // Held element square overhead
      if (p.carrying !== null) {
        drawElementBlock(drawX, bodyY - s * 0.56, s * 0.62, p.carrying, 1);
      }

      ctx.restore();
    }

    function drawFlagTile(x, y, s, open, now) {
      // Fabrication pedestal (replaces the old checkered flag)
      ctx.fillStyle = open ? '#112924' : '#0c1428';
      ctx.fillRect(x, y, s, s);
      ctx.strokeStyle = open ? 'rgba(255, 209, 102, 0.7)' : 'rgba(148, 179, 255, 0.16)';
      ctx.lineWidth = 2;
      ctx.strokeRect(x + 2, y + 2, s - 4, s - 4);

      const cx = x + s * 0.5;
      const cy = y + s * 0.5;
      const pulse = 0.5 + 0.5 * Math.sin(now * 0.006);

      if (open) {
        const glow = ctx.createRadialGradient(cx, cy, s * 0.05, cx, cy, s * 0.44);
        glow.addColorStop(0, `rgba(255, 209, 102, ${0.28 + pulse * 0.16})`);
        glow.addColorStop(1, 'rgba(74, 222, 128, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(cx, cy, s * 0.44, 0, Math.PI * 2);
        ctx.fill();
      }

      // Pedestal ring
      ctx.save();
      ctx.strokeStyle = open ? 'rgba(255, 209, 102, 0.85)' : 'rgba(148, 179, 255, 0.28)';
      ctx.lineWidth = open ? 2.2 : 1.5;
      if (!open) ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.arc(cx, cy, s * 0.3, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      if (!open) {
        // Subtle inner emitter core when waiting for fabrication
        ctx.fillStyle = 'rgba(148, 179, 255, 0.22)';
        ctx.beginPath();
        ctx.arc(cx, cy, s * 0.08, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function drawConveyorTile(x, y, s, cv, powered, now) {
      ctx.fillStyle = powered ? '#1f2937' : '#111827';
      ctx.fillRect(x, y, s, s);
      ctx.strokeStyle = powered ? '#fbbf24' : 'rgba(148, 163, 184, 0.25)';
      ctx.lineWidth = 2;
      ctx.strokeRect(x + 2, y + 2, s - 4, s - 4);

      ctx.save();
      ctx.beginPath();
      ctx.rect(x + 3, y + 3, s - 6, s - 6);
      ctx.clip();
      const angle = Math.atan2(cv.dy, cv.dx);
      ctx.translate(x + s / 2, y + s / 2);
      ctx.rotate(angle);
      const scroll = powered ? (now * 0.095) % (s / 2) : 0;
      ctx.strokeStyle = powered ? '#ffd166' : 'rgba(148, 163, 184, 0.35)';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      for (let offset = -s; offset <= s; offset += s / 2) {
        const cx = offset + scroll;
        ctx.beginPath();
        ctx.moveTo(cx - 8, -12);
        ctx.lineTo(cx + 6, 0);
        ctx.lineTo(cx - 8, 12);
        ctx.stroke();
      }
      ctx.restore();
    }

    function drawPortalTile(x, y, s, portal, now) {
      drawPortalTileOnCtx(ctx, x, y, s, portal.color, now);
    }

    function drawBatteries(batteries, s, now) {
      for (const bat of batteries) {
        const el = EF.ELEMENTS[bat.z];
        const pad = s * 0.08;
        const x = bat.x * s + pad;
        const y = bat.y * s + pad;
        const size = s - pad * 2;
        const cx = (bat.x + 0.5) * s;
        const cy = (bat.y + 0.5) * s;
        const pulse = 0.65 + Math.sin(now * 0.006) * 0.35;

        ctx.save();
        ctx.fillStyle = bat.powered ? `rgba(255, 209, 102, ${0.18 + pulse * 0.14})` : '#14111f';
        roundRect(x, y, size, size, size * 0.18);
        ctx.fill();

        if (bat.powered) {
          ctx.shadowColor = '#ffd166';
          ctx.shadowBlur = 8 + pulse * 12;
          ctx.lineWidth = 3.5;
          ctx.strokeStyle = `rgba(255, 209, 102, ${0.7 + pulse * 0.3})`;
        } else {
          ctx.lineWidth = 2.5;
          ctx.strokeStyle = el.bg2;
        }
        ctx.stroke();
        ctx.shadowBlur = 0;

        ctx.fillStyle = bat.powered ? '#fde68a' : el.bg1;
        ctx.font = `800 ${Math.max(10, Math.round(s * 0.18))}px -apple-system, BlinkMacSystemFont, Inter, sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(String(el.z), x + size * 0.12, y + size * 0.09);

        ctx.fillStyle = bat.powered ? '#fef08a' : el.bg1;
        ctx.font = `850 ${Math.round(s * 0.28)}px -apple-system, BlinkMacSystemFont, Inter, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(el.sym, cx, cy - s * 0.05);

        ctx.fillStyle = bat.powered ? '#ffd166' : '#94a3b8';
        ctx.font = `800 ${Math.round(s * 0.2)}px -apple-system, BlinkMacSystemFont, Inter, sans-serif`;
        ctx.fillText(bat.powered ? '⚡ ON' : '⚡ OFF', cx, cy + s * 0.22);
        ctx.restore();
      }
    }

    function drawTerminals(terminals, activeBotId, s, now) {
      for (const term of terminals) {
        const el = EF.ELEMENTS[term.z];
        const pad = s * 0.08;
        const x = term.x * s + pad;
        const y = term.y * s + pad;
        const size = s - pad * 2;
        const cx = (term.x + 0.5) * s;
        const cy = (term.y + 0.5) * s;
        const pulse = 0.65 + Math.sin(now * 0.006) * 0.35;
        const isActive = term.powered && activeBotId === term.botId;

        ctx.save();
        ctx.fillStyle = term.powered
          ? `rgba(56, 189, 248, ${isActive ? 0.28 + pulse * 0.14 : 0.16 + pulse * 0.1})`
          : '#0d1526';
        roundRect(x, y, size, size, size * 0.18);
        ctx.fill();

        if (term.powered) {
          ctx.shadowColor = '#38bdf8';
          ctx.shadowBlur = isActive ? 14 + pulse * 12 : 7 + pulse * 8;
          ctx.lineWidth = isActive ? 3.5 : 2.8;
          ctx.strokeStyle = `rgba(125, 211, 252, ${0.72 + pulse * 0.28})`;
        } else {
          ctx.lineWidth = 2.5;
          ctx.strokeStyle = el.bg2;
        }
        ctx.stroke();
        ctx.shadowBlur = 0;

        // Atomic number (14)
        ctx.fillStyle = term.powered ? '#bae6fd' : el.bg1;
        ctx.font = `800 ${Math.max(9, Math.round(s * 0.16))}px -apple-system, BlinkMacSystemFont, Inter, sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(String(el.z), x + size * 0.1, y + size * 0.07);

        // Mini computer monitor icon in center
        const mw = size * 0.48;
        const mh = size * 0.34;
        const mx = cx - mw / 2;
        const my = cy - mh * 0.65;
        ctx.fillStyle = term.powered ? '#0c4a6e' : '#1e293b';
        ctx.strokeStyle = term.powered ? '#7dd3fc' : '#64748b';
        ctx.lineWidth = 1.6;
        roundRect(mx, my, mw, mh, 3);
        ctx.fill();
        ctx.stroke();
        // Monitor stand
        ctx.fillStyle = term.powered ? '#7dd3fc' : '#64748b';
        ctx.fillRect(cx - mw * 0.12, my + mh, mw * 0.24, size * 0.06);
        ctx.fillRect(cx - mw * 0.3, my + mh + size * 0.055, mw * 0.6, size * 0.045);

        // Symbol inside screen (Si)
        ctx.fillStyle = term.powered ? '#e0f2fe' : el.bg1;
        ctx.font = `850 ${Math.max(9, Math.round(s * 0.19))}px -apple-system, BlinkMacSystemFont, Inter, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(el.sym, cx, my + mh * 0.52);

        // Status label
        ctx.fillStyle = term.powered ? '#7dd3fc' : '#94a3b8';
        ctx.font = `800 ${Math.max(8, Math.round(s * 0.155))}px -apple-system, BlinkMacSystemFont, Inter, sans-serif`;
        ctx.fillText(isActive ? 'ACTIVE' : term.powered ? 'ON' : 'OFF', cx, cy + s * 0.27);
        ctx.restore();
      }
    }

    function drawBots(bots, state, s, now) {
      for (const bot of bots) {
        const isControlled = state.activeBotId === bot.id;
        const term = state.terminals.find((t) => t.botId === bot.id);
        const isPowered = !term || term.powered;
        const leanDist = isControlled && state.push.blockId ? s * 0.14 * state.push.progress : 0;
        const px = bot.x * s + (isControlled && state.push.blockId ? state.push.dx * leanDist : 0);
        const py = bot.y * s + (isControlled && state.push.blockId ? state.push.dy * leanDist : 0);
        const angle = Math.atan2(bot.fy, bot.fx);

        ctx.save();
        // Ground shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
        ctx.beginPath();
        ctx.ellipse(px, py + s * 0.22, s * 0.32, s * 0.14, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.translate(px, py);
        ctx.rotate(angle);

        // Left & right caterpillar treads/wheels
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 1.4;
        roundRect(-s * 0.28, -s * 0.3, s * 0.48, s * 0.13, s * 0.04);
        ctx.fill();
        ctx.stroke();
        roundRect(-s * 0.28, s * 0.17, s * 0.48, s * 0.13, s * 0.04);
        ctx.fill();
        ctx.stroke();

        // Wheel tread notches
        const treadShift = bot.moving ? ((now * 0.03) % (s * 0.1)) : 0;
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 1.3;
        for (let tx = -s * 0.22 + treadShift; tx < s * 0.16; tx += s * 0.1) {
          ctx.beginPath();
          ctx.moveTo(tx, -s * 0.29);
          ctx.lineTo(tx, -s * 0.18);
          ctx.moveTo(tx, s * 0.18);
          ctx.lineTo(tx, s * 0.29);
          ctx.stroke();
        }

        // Bulldozer metallic chassis
        const bodyGrad = ctx.createLinearGradient(-s * 0.24, -s * 0.18, s * 0.16, s * 0.18);
        bodyGrad.addColorStop(0, isPowered ? '#e2e8f0' : '#94a3b8');
        bodyGrad.addColorStop(1, isPowered ? '#64748b' : '#475569');
        ctx.fillStyle = bodyGrad;
        ctx.strokeStyle = isControlled ? '#38bdf8' : '#334155';
        ctx.lineWidth = isControlled ? 2 : 1.5;
        roundRect(-s * 0.24, -s * 0.19, s * 0.4, s * 0.38, s * 0.08);
        ctx.fill();
        ctx.stroke();

        // Front bulldozer push blade (yellow & dark hazard bar)
        ctx.fillStyle = isPowered ? '#f59e0b' : '#64748b';
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 1.4;
        roundRect(s * 0.18, -s * 0.29, s * 0.12, s * 0.58, s * 0.04);
        ctx.fill();
        ctx.stroke();
        // Blade push arms
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(s * 0.14, -s * 0.14);
        ctx.lineTo(s * 0.19, -s * 0.14);
        ctx.moveTo(s * 0.14, s * 0.14);
        ctx.lineTo(s * 0.19, s * 0.14);
        ctx.stroke();

        // Glowing cyan status beacon / camera eye on top
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.arc(-s * 0.03, 0, s * 0.1, 0, Math.PI * 2);
        ctx.fill();
        if (isPowered) {
          ctx.shadowColor = '#22d3ee';
          ctx.shadowBlur = isControlled ? 10 : 5;
          ctx.fillStyle = isControlled ? '#67e8f9' : '#22d3ee';
        } else {
          ctx.fillStyle = '#334155';
        }
        ctx.beginPath();
        ctx.arc(-s * 0.03, 0, s * 0.06, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        ctx.restore();
      }
    }

    function drawLoaders(canisters, s, now) {
      for (const c of canisters) {
        const el = EF.ELEMENTS[c.z];
        const isFull = c.loaded >= c.count;
        const cx = (c.x + 0.5) * s;
        const cy = (c.y + 0.5) * s;

        if (isFull) {
          const pulse = 0.65 + Math.sin(now * 0.0055) * 0.35;
          ctx.save();
          ctx.fillStyle = `rgba(34, 197, 94, ${0.2 + pulse * 0.22})`;
          ctx.fillRect(c.x * s, c.y * s, s, s);
          ctx.shadowColor = '#4ade80';
          ctx.shadowBlur = 8 + pulse * 14;
          ctx.strokeStyle = `rgba(74, 222, 128, ${0.7 + pulse * 0.3})`;
          ctx.lineWidth = 3.5;
          ctx.strokeRect(c.x * s + 2, c.y * s + 2, s - 4, s - 4);
          ctx.restore();

          ctx.fillStyle = '#dcfce7';
          ctx.font = `850 ${Math.round(s * 0.2)}px -apple-system, BlinkMacSystemFont, Inter, sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('OPEN', cx, cy - s * 0.09);
          ctx.font = `800 ${Math.round(s * 0.26)}px -apple-system, BlinkMacSystemFont, Inter, sans-serif`;
          ctx.fillText('→', cx, cy + s * 0.16);
          continue;
        }

        const pad = s * 0.08;
        const x = c.x * s + pad;
        const y = c.y * s + pad;
        const size = s - pad * 2;
        const popScale = c.pulse > 0 ? 1 + Math.sin(c.pulse * Math.PI) * 0.1 : 1;
        const fillFrac = c.count > 1 ? Math.max(0, Math.min(1, c.loaded / c.count)) : 0;

        ctx.save();
        ctx.fillStyle = '#0a1224';
        roundRect(x, y, size, size, size * 0.18);
        ctx.fill();

        // Partial progress fill (bottom-up charge + subtle diagonal stripes)
        if (fillFrac > 0) {
          ctx.save();
          roundRect(x, y, size, size, size * 0.18);
          ctx.clip();

          const fillH = size * fillFrac;
          const fillY = y + size - fillH;

          const fillGrad = ctx.createLinearGradient(x, fillY, x, y + size);
          fillGrad.addColorStop(0, el.bg1);
          fillGrad.addColorStop(1, el.bg2);
          ctx.globalAlpha = 0.34;
          ctx.fillStyle = fillGrad;
          ctx.fillRect(x, fillY, size, fillH);

          // Subtle diagonal stripes inside the filled portion
          ctx.globalAlpha = 0.16;
          ctx.strokeStyle = el.bg1;
          ctx.lineWidth = Math.max(2, s * 0.055);
          const step = Math.max(8, s * 0.18);
          for (let sx = -size; sx < size * 2; sx += step) {
            ctx.beginPath();
            ctx.moveTo(x + sx, y + size);
            ctx.lineTo(x + sx + fillH, fillY);
            ctx.stroke();
          }

          // Glowing meniscus / progress line at the top edge of the fill
          ctx.globalAlpha = 0.85;
          ctx.strokeStyle = el.bg1;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(x, fillY);
          ctx.lineTo(x + size, fillY);
          ctx.stroke();

          ctx.restore();
        }

        if (fillFrac > 0) {
          ctx.shadowColor = el.bg2;
          ctx.shadowBlur = 10;
        }
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = fillFrac > 0 ? el.bg1 : el.bg2;
        roundRect(x, y, size, size, size * 0.18);
        ctx.stroke();
        ctx.shadowBlur = 0;

        ctx.fillStyle = el.bg1;
        ctx.globalAlpha = 0.9;
        ctx.font = `800 ${Math.max(9, Math.round(s * 0.16))}px -apple-system, BlinkMacSystemFont, Inter, sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(String(el.z), x + size * 0.1, y + size * 0.06);
        ctx.globalAlpha = 1;

        ctx.translate(cx, cy);
        ctx.scale(popScale, popScale);
        ctx.translate(-cx, -cy);

        ctx.fillStyle = el.bg1;
        const loaderSymScale = el.sym.length > 1 ? 0.27 : 0.3;
        ctx.font = `850 ${Math.round(s * loaderSymScale)}px -apple-system, BlinkMacSystemFont, Inter, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(el.sym, cx, cy - s * 0.02);

        ctx.fillStyle = '#e2e8f0';
        ctx.font = `800 ${Math.round(s * 0.19)}px -apple-system, BlinkMacSystemFont, Inter, sans-serif`;
        ctx.fillText(`${c.loaded}/${c.count}`, cx, cy + s * 0.21);
        ctx.restore();

        // Big blinking right-facing arrow in the block left of the loader (omitted when fed directly by a conveyor)
        if (c.arrowDir === 0) continue;
        const ax = (c.x - 0.5) * s + Math.sin(now * 0.006) * (s * 0.04);
        const pulse = 0.35 + Math.sin(now * 0.006) * 0.35 + 0.25;
        ctx.save();
        ctx.globalAlpha = Math.max(0.2, Math.min(1, pulse));
        ctx.fillStyle = el.bg1;
        ctx.beginPath();
        const headTip = ax + s * 0.26;
        const headBase = ax + s * 0.02;
        const tailX = ax - s * 0.24;
        const shaftHalf = s * 0.095;
        const headHalf = s * 0.23;
        ctx.moveTo(tailX, cy - shaftHalf);
        ctx.lineTo(headBase, cy - shaftHalf);
        ctx.lineTo(headBase, cy - headHalf);
        ctx.lineTo(headTip, cy);
        ctx.lineTo(headBase, cy + headHalf);
        ctx.lineTo(headBase, cy + shaftHalf);
        ctx.lineTo(tailX, cy + shaftHalf);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    }

    function drawWorld(state, view, now) {
      const s = view.tileSize;
      const cols = api.levelCols();
      const rows = api.levelRows();
      const wallRight = api.levelWallRight();
      const flag = api.currentFlag();
      ctx.clearRect(0, 0, view.viewW, view.viewH);
      ctx.save();

      if (state.screenShake > 0) {
        const mag = state.screenShake * 18;
        ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
      }

      ctx.translate(-Math.round(view.camX), -Math.round(view.camY));

      // Viewport culling: only render tiles visible inside the camera window
      const startCol = Math.max(0, Math.floor(view.camX / s) - 1);
      const endCol = Math.min(cols - 1, Math.ceil((view.camX + view.viewW) / s) + 1);
      const startRow = Math.max(0, Math.floor(view.camY / s) - 1);
      const endRow = Math.min(rows - 1, Math.ceil((view.camY + view.viewH) / s) + 1);

      for (let gy = startRow; gy <= endRow; gy++) {
        let rowWaterGrad = null;
        let rowToxicGrad = null;
        for (let gx = startCol; gx <= endCol; gx++) {
          const x = gx * s;
          const y = gy * s;
          const canister = api.getCanisterAt(gx, gy);
          const battery = api.getBatteryAt(gx, gy);
          const terminal = api.getTerminalAt(gx, gy);
          const conveyor = api.getConveyorAt(gx, gy);
          const portal = api.getPortalAt(gx, gy);
          const isFlag = gx === flag.x && gy === flag.y;
          const wall =
            !isFlag &&
            !canister &&
            !battery &&
            !terminal &&
            !conveyor &&
            !portal &&
            (gx === 0 || gy === 0 || gx === cols - 1 || gy === rows - 1 || gx === wallRight || state.walls.has(`${gx},${gy}`));

          if (isFlag) {
            drawFlagTile(x, y, s, state.doorOpen, now);
            continue;
          }
          if (canister || battery || terminal) {
            ctx.fillStyle = '#0f182e';
            ctx.fillRect(x, y, s, s);
            continue;
          }
          if (conveyor) {
            drawConveyorTile(x, y, s, conveyor, api.isConveyorPowered(conveyor), now);
            continue;
          }
          if (portal) {
            drawPortalTile(x, y, s, portal, now);
            continue;
          }

          if (wall) {
            // High-contrast raised 3D steel-slate wall block (clear in both lit and dark rooms)
            ctx.fillStyle = '#0c1324';
            ctx.fillRect(x, y, s, s);
            ctx.fillStyle = '#334873';
            ctx.fillRect(x + 2, y + 2, s - 4, s - 7);
            // Crisp top highlight bevel
            ctx.fillStyle = 'rgba(219, 234, 254, 0.32)';
            ctx.fillRect(x + 2, y + 2, s - 4, Math.max(2, Math.round(s * 0.08)));
            // Subtle inner bottom shade
            ctx.fillStyle = '#1e2c4a';
            ctx.fillRect(x + 2, y + s - 5, s - 4, 3);
            ctx.strokeStyle = 'rgba(165, 196, 255, 0.34)';
            ctx.lineWidth = 1;
            ctx.strokeRect(x + 0.5, y + 0.5, s - 1, s - 1);
          } else if (api.isShuttleTrack(gx, gy)) {
            // Clean dark recessed industrial rail trench (no Helium pit stripes)
            ctx.fillStyle = '#060a14';
            ctx.fillRect(x, y, s, s);
            ctx.strokeStyle = 'rgba(71, 85, 105, 0.32)';
            ctx.lineWidth = 1;
            ctx.strokeRect(x + 0.5, y + 0.5, s - 1, s - 1);
          } else if (api.isPit(gx, gy)) {
            ctx.fillStyle = '#050811';
            ctx.fillRect(x, y, s, s);
            ctx.strokeStyle = 'rgba(245, 158, 11, 0.25)';
            ctx.lineWidth = 2;
            ctx.strokeRect(x + 3, y + 3, s - 6, s - 6);
            ctx.save();
            ctx.beginPath();
            ctx.rect(x + 4, y + 4, s - 8, s - 8);
            ctx.clip();
            ctx.strokeStyle = 'rgba(245, 158, 11, 0.14)';
            ctx.lineWidth = 6;
            for (let d = -s; d < s * 2; d += 18) {
              ctx.beginPath();
              ctx.moveTo(x + d, y);
              ctx.lineTo(x + d - s, y + s);
              ctx.stroke();
            }
            ctx.restore();
          } else if (api.isVacuum(gx, gy)) {
            // Deep space-indigo starry vacuum floor (no text watermark)
            ctx.fillStyle = '#07061a';
            ctx.fillRect(x, y, s, s);
            ctx.strokeStyle = 'rgba(99, 102, 241, 0.26)';
            ctx.lineWidth = 1.5;
            ctx.setLineDash([4, 4]);
            ctx.strokeRect(x + 2, y + 2, s - 4, s - 4);
            ctx.setLineDash([]);
            // Subtle deterministic star specks
            const twinkle = 0.35 + 0.35 * Math.sin(now * 0.003 + gx * 1.7 + gy * 2.3);
            ctx.fillStyle = `rgba(199, 210, 254, ${twinkle})`;
            ctx.beginPath();
            ctx.arc(x + s * ((gx * 37 + gy * 17) % 60 + 20) / 100, y + s * ((gx * 23 + gy * 41) % 60 + 20) / 100, 1.6, 0, Math.PI * 2);
            ctx.arc(x + s * ((gx * 13 + gy * 53) % 65 + 18) / 100, y + s * ((gx * 47 + gy * 11) % 65 + 18) / 100, 1.1, 0, Math.PI * 2);
            ctx.fill();
          } else if (api.isWoodDoor(gx, gy)) {
            drawWoodDoorTile(ctx, x, y, s);
          } else if (api.isToxicWater(gx, gy)) {
            if (!rowToxicGrad) {
              rowToxicGrad = ctx.createLinearGradient(0, y, 0, y + s);
              rowToxicGrad.addColorStop(0, '#14532d');
              rowToxicGrad.addColorStop(1, '#052e16');
            }
            drawToxicWaterTile(ctx, x, y, s, gx, gy, now, rowToxicGrad);
          } else if (api.isWater(gx, gy)) {
            if (!rowWaterGrad) {
              rowWaterGrad = ctx.createLinearGradient(0, y, 0, y + s);
              rowWaterGrad.addColorStop(0, '#0c4a6e');
              rowWaterGrad.addColorStop(1, '#082f49');
            }
            drawWaterTile(ctx, x, y, s, gx, gy, now, rowWaterGrad);
          } else if (api.isBotZone(gx, gy)) {
            // Distinct industrial slate-amber floor for push-only Bulldozer Bot zones
            ctx.fillStyle = (gx + gy) % 2 === 0 ? '#1b1d2b' : '#222436';
            ctx.fillRect(x, y, s, s);
            ctx.strokeStyle = 'rgba(245, 158, 11, 0.14)';
            ctx.lineWidth = 1;
            ctx.strokeRect(x + 0.5, y + 0.5, s - 1, s - 1);
            // Subtle corner rivet dots for industrial workshop feel
            ctx.fillStyle = 'rgba(245, 158, 11, 0.18)';
            ctx.fillRect(x + 4, y + 4, 2, 2);
            ctx.fillRect(x + s - 6, y + s - 6, 2, 2);
          } else {
            ctx.fillStyle = (gx + gy) % 2 === 0 ? '#0b1224' : '#0e172d';
            ctx.fillRect(x, y, s, s);
            ctx.strokeStyle = 'rgba(148, 179, 255, 0.07)';
            ctx.lineWidth = 1;
            ctx.strokeRect(x + 0.5, y + 0.5, s - 1, s - 1);
          }
        }
      }

      drawBatteries(state.batteries, s, now);
      drawTerminals(state.terminals, state.activeBotId, s, now);
      drawLoaders(state.canisters, s, now);

      // Highlight the square the active actor (scientist or remote bulldozer bot) is standing on + facing notch
      const activeActor = api.activeActor();
      const curX = activeActor.gx;
      const curY = activeActor.gy;
      if (!api.getCanisterAt(curX, curY) && !(curX === flag.x && curY === flag.y)) {
        const isBotActive = activeActor !== state.player;
        const isFloat = !isBotActive && state.player.carrying === EF.Z.He;
        const hiColor = isFloat ? '#ffd166' : isBotActive ? '#22d3ee' : '#5cd3ff';
        const hiFill = isFloat ? 'rgba(255, 209, 102, 0.14)' : isBotActive ? 'rgba(34, 211, 238, 0.16)' : 'rgba(92, 211, 255, 0.12)';
        ctx.save();
        ctx.fillStyle = hiFill;
        roundRect(curX * s + 3, curY * s + 3, s - 6, s - 6, 10);
        ctx.fill();
        ctx.strokeStyle = hiColor;
        ctx.lineWidth = 2.5;
        ctx.stroke();

        const fcx = (curX + 0.5) * s + activeActor.fx * (s * 0.42);
        const fcy = (curY + 0.5) * s + activeActor.fy * (s * 0.42);
        const nx = -activeActor.fy;
        const ny = activeActor.fx;
        ctx.fillStyle = hiColor;
        ctx.beginPath();
        ctx.moveTo(fcx + activeActor.fx * 6, fcy + activeActor.fy * 6);
        ctx.lineTo(fcx + nx * 6, fcy + ny * 6);
        ctx.lineTo(fcx - nx * 6, fcy - ny * 6);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // Draw heavy magnetic Iron Blocks (with rotating magnet & pull waves when latched)
      // Copper floor wires & open Copper Circuit Gaps (drawn on top of floor tiles, below blocks/player)
      for (const cs of state.copperSockets || []) {
        const powered = api.isCircuitPowered(cs.id);
        const hasLiveInput = Boolean(cs.wireIn && cs.wireIn.length >= 2);
        // Determine whether wires enter/leave the gap vertically (top/bottom) or horizontally (left/right)
        let vertical = false;
        if (hasLiveInput) {
          const prev = cs.wireIn[cs.wireIn.length - 2];
          if (prev && prev[0] === cs.x && prev[1] !== cs.y) vertical = true;
        } else if (cs.wire && cs.wire.length >= 2) {
          const nxt = cs.wire[1];
          if (nxt && nxt[0] === cs.x && nxt[1] !== cs.y) vertical = true;
        }

        // Live input wire (stops cleanly at the socket's entry edge so the gap stays visibly open!)
        if (hasLiveInput) {
          const inPts = cs.wireIn.slice(0, -1);
          const last = cs.wireIn[cs.wireIn.length - 1];
          const prev = cs.wireIn[cs.wireIn.length - 2];
          const edgeX = last[0] - Math.sign(last[0] - prev[0]) * 0.45;
          const edgeY = last[1] - Math.sign(last[1] - prev[1]) * 0.45;
          drawCopperWirePath(ctx, [...inPts, [edgeX, edgeY]], s, true, now);

          // Glowing power source terminal node at the start of wireIn
          const [sx0, sy0] = cs.wireIn[0];
          const nx0 = (sx0 + 0.5) * s;
          const ny0 = (sy0 + 0.5) * s;
          ctx.save();
          ctx.shadowColor = '#fb923c';
          ctx.shadowBlur = 10;
          ctx.fillStyle = '#fed7aa';
          ctx.strokeStyle = '#9a3412';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(nx0, ny0, s * 0.16, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }

        // Output wire (starts cleanly at the socket's exit edge so the gap stays visibly open!)
        if (cs.wire && cs.wire.length >= 2) {
          const first = cs.wire[0];
          const second = cs.wire[1];
          const edgeX = first[0] + Math.sign(second[0] - first[0]) * 0.45;
          const edgeY = first[1] + Math.sign(second[1] - first[1]) * 0.45;
          drawCopperWirePath(ctx, [[edgeX, edgeY], ...cs.wire.slice(1)], s, powered, now);
        }

        drawCopperSocketTile(ctx, cs.x * s, cs.y * s, s, powered, now, vertical, hasLiveInput);
      }

      // Shuttle rail guide tracks & moving motorized shuttle platforms
      for (const sh of state.shuttles || []) {
        const powered = api.isCircuitPowered(sh.circuitId);
        if (sh.path && sh.path.length >= 2) {
          ctx.save();
          ctx.lineCap = 'round';
          // Twin steel guide rails along the chasm
          const horizontal = sh.path[0][1] === sh.path[1][1];
          const [x0, y0] = sh.path[0];
          const [x1, y1] = sh.path[sh.path.length - 1];
          const p0x = (x0 + 0.5) * s;
          const p0y = (y0 + 0.5) * s;
          const p1x = (x1 + 0.5) * s;
          const p1y = (y1 + 0.5) * s;
          const off = s * 0.22;

          // Cross-ties
          ctx.strokeStyle = 'rgba(148, 163, 184, 0.24)';
          ctx.lineWidth = 2.5;
          for (const [tx, ty] of sh.path) {
            const tcx = (tx + 0.5) * s;
            const tcy = (ty + 0.5) * s;
            ctx.beginPath();
            if (horizontal) {
              ctx.moveTo(tcx, tcy - off - 3);
              ctx.lineTo(tcx, tcy + off + 3);
            } else {
              ctx.moveTo(tcx - off - 3, tcy);
              ctx.lineTo(tcx + off + 3, tcy);
            }
            ctx.stroke();
          }

          // Twin rails
          ctx.strokeStyle = '#64748b';
          ctx.lineWidth = 3;
          ctx.beginPath();
          if (horizontal) {
            ctx.moveTo(p0x - s * 0.35, p0y - off);
            ctx.lineTo(p1x + s * 0.35, p1y - off);
            ctx.moveTo(p0x - s * 0.35, p0y + off);
            ctx.lineTo(p1x + s * 0.35, p1y + off);
          } else {
            ctx.moveTo(p0x - off, p0y - s * 0.35);
            ctx.lineTo(p1x - off, p1y + s * 0.35);
            ctx.moveTo(p0x + off, p0y - s * 0.35);
            ctx.lineTo(p1x + off, p1y + s * 0.35);
          }
          ctx.stroke();

          // Center copper power rail
          if (powered) {
            ctx.shadowColor = '#fb923c';
            ctx.shadowBlur = 8;
            ctx.strokeStyle = '#fdba74';
            ctx.lineWidth = 2.6;
          } else {
            ctx.strokeStyle = 'rgba(154, 52, 18, 0.55)';
            ctx.lineWidth = 2;
          }
          ctx.beginPath();
          ctx.moveTo(p0x, p0y);
          ctx.lineTo(p1x, p1y);
          ctx.stroke();
          ctx.shadowBlur = 0;
          ctx.restore();
        }

        // Gliding metallic shuttle platform
        const sx = sh.drawX * s + s * 0.06;
        const sy = sh.drawY * s + s * 0.06;
        const sw = s * 0.88;
        ctx.save();
        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        roundRect(sx + 2, sy + 4, sw, sw, s * 0.14);
        ctx.fill();

        const pGrad = ctx.createLinearGradient(sx, sy, sx + sw, sy + sw);
        pGrad.addColorStop(0, powered ? '#64748b' : '#475569');
        pGrad.addColorStop(1, '#1e293b');
        ctx.fillStyle = pGrad;
        roundRect(sx, sy, sw, sw, s * 0.14);
        ctx.fill();

        if (powered) {
          ctx.shadowColor = '#fb923c';
          ctx.shadowBlur = 9;
          ctx.strokeStyle = '#fdba74';
          ctx.lineWidth = 2.4;
        } else {
          ctx.strokeStyle = '#64748b';
          ctx.lineWidth = 1.8;
        }
        ctx.stroke();
        ctx.shadowBlur = 0;

        // Inner deck tread plate
        ctx.fillStyle = 'rgba(15, 23, 42, 0.48)';
        roundRect(sx + sw * 0.14, sy + sw * 0.14, sw * 0.72, sw * 0.72, s * 0.08);
        ctx.fill();

        // Subtle bidirectional chevrons on the platform deck
        const dcx = sx + sw * 0.5;
        const dcy = sy + sw * 0.5;
        const horizontal = sh.path && sh.path.length >= 2 && sh.path[0][1] === sh.path[1][1];
        ctx.strokeStyle = powered ? 'rgba(254, 215, 170, 0.85)' : 'rgba(148, 163, 184, 0.35)';
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        const ch = s * 0.1;
        ctx.beginPath();
        if (horizontal) {
          ctx.moveTo(dcx - ch * 1.4, dcy - ch * 0.75);
          ctx.lineTo(dcx - ch * 2.1, dcy);
          ctx.lineTo(dcx - ch * 1.4, dcy + ch * 0.75);
          ctx.moveTo(dcx + ch * 1.4, dcy - ch * 0.75);
          ctx.lineTo(dcx + ch * 2.1, dcy);
          ctx.lineTo(dcx + ch * 1.4, dcy + ch * 0.75);
        } else {
          ctx.moveTo(dcx - ch * 0.75, dcy - ch * 1.4);
          ctx.lineTo(dcx, dcy - ch * 2.1);
          ctx.lineTo(dcx + ch * 0.75, dcy - ch * 1.4);
          ctx.moveTo(dcx - ch * 0.75, dcy + ch * 1.4);
          ctx.lineTo(dcx, dcy + ch * 2.1);
          ctx.lineTo(dcx + ch * 0.75, dcy + ch * 1.4);
        }
        ctx.stroke();
        ctx.restore();
      }

      for (const ib of state.ironBlocks || []) {
        const active = state.pulledIronId === ib.id;
        let magAng = -Math.PI / 2;
        if (active) {
          magAng = Math.atan2(state.player.y - (ib.drawY + 0.5), state.player.x - (ib.drawX + 0.5));
        }
        drawIronBlockTile(ctx, ib.drawX * s, ib.drawY * s, s, active, now, magAng);
      }
      if (state.pulledIronId !== null) {
        const pulled = (state.ironBlocks || []).find((ib) => ib.id === state.pulledIronId);
        if (pulled) {
          const x1 = (pulled.drawX + 0.5) * s;
          const y1 = (pulled.drawY + 0.5) * s;
          const x2 = state.player.x * s;
          const y2 = state.player.y * s;
          const dist = Math.hypot(x2 - x1, y2 - y1);
          if (dist > 2) {
            const ang = Math.atan2(y2 - y1, x2 - x1);
            ctx.save();
            ctx.translate(x1, y1);
            ctx.rotate(ang);
            ctx.lineCap = 'round';
            ctx.shadowColor = '#f87171';
            ctx.shadowBlur = 8;
            for (let k = 0; k < 3; k++) {
              const p = (now * 0.0017 + k / 3) % 1;
              const fade = Math.sin(p * Math.PI);
              const pos = dist * (0.2 + p * 0.62);
              const r = s * (0.16 + p * 0.06);
              ctx.strokeStyle = `rgba(252, 165, 165, ${(0.85 * fade).toFixed(3)})`;
              ctx.lineWidth = 2.6;
              ctx.beginPath();
              ctx.arc(pos - r * 0.45, 0, r, -0.78, 0.78);
              ctx.stroke();
            }
            ctx.restore();
          }
        }
      }

      // Draw element blocks aligned to grid (with directional partial-push preview)
      for (const b of state.blocks) {
        const isPushing = state.push.blockId === b.id && state.push.progress > 0;
        const scale = b.pop > 0 ? 1 + Math.sin(b.pop * Math.PI) * 0.2 : 1;
        const easePush = isPushing ? Math.min(1, state.push.progress) : 0;
        const nudgeX = isPushing ? state.push.dx * s * 0.2 * easePush : 0;
        const nudgeY = isPushing ? state.push.dy * s * 0.2 * easePush : 0;
        const wobbleX = isPushing ? Math.sin(now * 0.055) * 1.5 : 0;
        const shakeX = b.shake > 0 ? Math.sin(b.shake * 55) * 5 : 0;
        drawElementBlock(
          (b.drawX + 0.5) * s + shakeX + wobbleX + nudgeX,
          (b.drawY + 0.5) * s + nudgeY,
          s * 0.84 * scale,
          b.z,
          1
        );
      }

      if (state.spawnedItem) {
        const si = state.spawnedItem;
        const t = Math.min(1, si.t);
        const ease = 1 - Math.pow(1 - t, 3);
        const ix = (si.fromX + (si.x - si.fromX) * ease + 0.5) * s;
        const arc = Math.sin(t * Math.PI) * s * 0.55;
        const bob = t >= 1 ? Math.sin(now * 0.006) * 4 : 0;
        const iy = (si.fromY + (si.y - si.fromY) * ease + 0.5) * s - arc + bob;
        const el = EF.ELEMENTS[si.z];

        ctx.save();
        // Warm golden collectible halo
        const pulse = 0.24 + Math.sin(now * 0.007) * 0.08;
        ctx.fillStyle = `rgba(255, 209, 102, ${pulse})`;
        ctx.beginPath();
        ctx.arc(ix, iy, s * 0.44, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = 'rgba(10, 17, 34, 0.9)';
        ctx.strokeStyle = el ? el.bg1 : '#ffd166';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(ix, iy, s * 0.34, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        const itemImg = EF.getItemImage ? EF.getItemImage(si.item.id) : null;
        if (itemImg) {
          const iconSize = s * 0.56;
          ctx.drawImage(itemImg, ix - iconSize / 2, iy - iconSize / 2, iconSize, iconSize);
        } else {
          ctx.font = `${Math.round(s * 0.42)}px system-ui, -apple-system, sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(si.item.icon, ix, iy + 1);
        }
        ctx.restore();
      }

      drawBots(state.bots, state, s, now);
      drawScientist(state, s, now);

      // Dark room fog overlay (Neon #10 acts as a glowing lantern spotlight, and loading the gate lights the room!)
      if (state.darkList.length > 0 && !state.doorOpen) {
        const hasNeon = state.player.carrying === EF.Z.Ne;
        const px = state.player.x * s;
        const py = state.player.y * s;
        const lightRadius = s * 3.05;

        for (const d of state.darkList) {
          const gx = d.x;
          const gy = d.y;
          if (gx < startCol || gx > endCol || gy < startRow || gy > endRow) continue;
          const tx = gx * s;
          const ty = gy * s;
          const cx = tx + s / 2;
          const cy = ty + s / 2;

          let alpha = 1;
          if (hasNeon) {
            const dist = Math.hypot(cx - px, cy - py);
            if (dist <= lightRadius * 0.6) alpha = 0;
            else if (dist < lightRadius) alpha = (dist - lightRadius * 0.6) / (lightRadius * 0.4);
          }
          if (alpha > 0.01) {
            ctx.fillStyle = alpha >= 0.995 ? '#05070f' : `rgba(5, 7, 15, ${alpha})`;
            ctx.fillRect(tx, ty, s, s);
            // Faint square-counting grid over pure dark tiles (hides walls/items while letting players count steps)
            if (alpha > 0.35) {
              ctx.strokeStyle = `rgba(148, 163, 184, ${(0.11 * alpha).toFixed(3)})`;
              ctx.lineWidth = 1;
              ctx.strokeRect(tx + 0.5, ty + 0.5, s - 1, s - 1);
            }
          }
        }

        if (hasNeon) {
          const glow = ctx.createRadialGradient(px, py, s * 0.3, px, py, lightRadius);
          glow.addColorStop(0, 'rgba(236, 72, 153, 0.16)');
          glow.addColorStop(1, 'rgba(236, 72, 153, 0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(px, py, lightRadius, 0, Math.PI * 2);
          ctx.fill();
        } else if (state.darks.has(`${state.player.gx},${state.player.gy}`)) {
          // Soft scientist silhouette outline in pure darkness so you can count squares without losing yourself
          ctx.save();
          ctx.strokeStyle = 'rgba(125, 211, 252, 0.62)';
          ctx.fillStyle = 'rgba(125, 211, 252, 0.12)';
          ctx.lineWidth = 2;
          // Head outline
          ctx.beginPath();
          ctx.arc(px, py - s * 0.14, s * 0.17, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          // Torso outline
          roundRect(px - s * 0.21, py + s * 0.04, s * 0.42, s * 0.27, s * 0.11);
          ctx.fill();
          ctx.stroke();
          // Facing direction dot
          ctx.fillStyle = 'rgba(186, 230, 253, 0.85)';
          ctx.beginPath();
          ctx.arc(px + state.player.fx * s * 0.32, py + state.player.fy * s * 0.32, s * 0.055, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      // Rings & particles
      for (const ring of state.rings) {
        ctx.beginPath();
        ctx.arc(ring.x, ring.y, ring.r, 0, Math.PI * 2);
        ctx.strokeStyle = ring.color;
        ctx.globalAlpha = ring.life * 0.72;
        ctx.lineWidth = 3 * ring.life;
        ctx.stroke();
      }
      for (const p of state.particles) {
        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Contextual badge above target tile
      const tgt = api.targetTile();
      const badge = api.getContextBadge(tgt);
      if (badge && !state.levelWon) {
        ctx.font = '750 12px -apple-system, BlinkMacSystemFont, Inter, sans-serif';
        const tw = ctx.measureText(badge.text).width + 20;
        const bx = Math.min(Math.max((tgt.x + 0.5) * s, view.camX + tw / 2 + 6), view.camX + view.viewW - tw / 2 - 6);
        const by = Math.min(Math.max(tgt.y * s - 14, view.camY + 18), view.camY + view.viewH - 18);
        ctx.fillStyle = 'rgba(8, 13, 26, 0.92)';
        roundRect(bx - tw / 2, by - 12, tw, 24, 999);
        ctx.fill();
        ctx.strokeStyle = badge.border;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.fillStyle = badge.color;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(badge.text, bx, by);
      }

      // Score/discovery floaters
      for (const f of state.floaters) {
        ctx.globalAlpha = Math.min(1, f.life * 1.3);
        ctx.font = '850 15px -apple-system, BlinkMacSystemFont, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.fillStyle = '#080d1a';
        ctx.fillText(f.text, f.x, f.y + 2);
        ctx.fillStyle = f.color;
        ctx.fillText(f.text, f.x, f.y);
      }
      ctx.globalAlpha = 1;

      if (view.roomTransition > 0) {
        ctx.fillStyle = `rgba(8, 13, 26, ${view.roomTransition * 2.5})`;
        ctx.fillRect(0, 0, cols * s, rows * s);
      }

      ctx.restore();
    }

    return { drawWorld };
  };
})();
