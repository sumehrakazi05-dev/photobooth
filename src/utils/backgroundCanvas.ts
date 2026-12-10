import {
  PatternType,
  PhotoBackground,
  PhotoFilter,
  PhotoMaskShape,
} from '../types/photobooth';

export function drawPatternOnCanvas(
  ctx: CanvasRenderingContext2D,
  patternType: PatternType,
  patternColor: string,
  accentColor: string,
  x: number,
  y: number,
  width: number,
  height: number,
  scale: number
) {
  if (patternType === 'none') return;

  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, width, height);
  ctx.clip();
  ctx.translate(x, y);

  ctx.fillStyle = patternColor;
  ctx.strokeStyle = patternColor;

  if (patternType === 'gingham') {
    const step = 28 * scale;
    ctx.globalAlpha = 0.55;
    for (let px = 0; px < width; px += step * 2) ctx.fillRect(px, 0, step, height);
    for (let py = 0; py < height; py += step * 2) ctx.fillRect(0, py, width, step);
  } else if (patternType === 'check') {
    const step = 24 * scale;
    ctx.globalAlpha = 0.7;
    for (let py = 0; py < height; py += step) {
      for (let px = 0; px < width; px += step) {
        if ((Math.floor(px / step) + Math.floor(py / step)) % 2 === 0) {
          ctx.fillRect(px, py, step, step);
        }
      }
    }
  } else if (patternType === 'polka') {
    const step = 28 * scale;
    const radius = 5.5 * scale;
    ctx.globalAlpha = 0.75;
    for (let row = 0; row * step < height + step; row++) {
      const offsetX = row % 2 === 0 ? 0 : step / 2;
      for (let col = -1; col * step < width + step; col++) {
        ctx.beginPath();
        ctx.arc(col * step + offsetX, row * step, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (patternType === 'stripe') {
    const step = 22 * scale;
    ctx.globalAlpha = 0.6;
    for (let px = 0; px < width; px += step * 2) ctx.fillRect(px, 0, step, height);
  } else if (patternType === 'diagonal') {
    const step = 28 * scale;
    ctx.globalAlpha = 0.6;
    ctx.lineWidth = 10 * scale;
    for (let offset = -height; offset < width + height; offset += step) {
      ctx.beginPath();
      ctx.moveTo(offset, 0);
      ctx.lineTo(offset + height, height);
      ctx.stroke();
    }
  } else if (patternType === 'grid') {
    const step = 22 * scale;
    ctx.globalAlpha = 0.75;
    ctx.lineWidth = 1.2 * scale;
    for (let px = 0; px < width; px += step) {
      ctx.beginPath();
      ctx.moveTo(px, 0);
      ctx.lineTo(px, height);
      ctx.stroke();
    }
    for (let py = 0; py < height; py += step) {
      ctx.beginPath();
      ctx.moveTo(0, py);
      ctx.lineTo(width, py);
      ctx.stroke();
    }
  } else if (patternType === 'hearts') {
    const step = 32 * scale;
    ctx.globalAlpha = 0.78;
    for (let row = 0; row * step < height + step; row++) {
      const offsetX = row % 2 === 0 ? 0 : step / 2;
      for (let col = -1; col * step < width + step; col++) {
        const cx = col * step + offsetX;
        const cy = row * step;
        const r = 4.2 * scale;
        ctx.beginPath();
        ctx.arc(cx - r * 0.65, cy - r * 0.2, r * 0.75, 0, Math.PI * 2);
        ctx.arc(cx + r * 0.65, cy - r * 0.2, r * 0.75, 0, Math.PI * 2);
        ctx.moveTo(cx - r * 1.32, cy + r * 0.1);
        ctx.lineTo(cx, cy + r * 1.45);
        ctx.lineTo(cx + r * 1.32, cy + r * 0.1);
        ctx.fill();
      }
    }
  } else if (patternType === 'stars') {
    const step = 36 * scale;
    ctx.globalAlpha = 0.82;
    for (let row = 0; row * step < height + step; row++) {
      const offsetX = row % 2 === 0 ? 0 : step / 2;
      for (let col = -1; col * step < width + step; col++) {
        const cx = col * step + offsetX;
        const cy = row * step;
        const r = 5.5 * scale;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r);
        ctx.quadraticCurveTo(cx, cy, cx + r, cy);
        ctx.quadraticCurveTo(cx, cy, cx, cy + r);
        ctx.quadraticCurveTo(cx, cy, cx - r, cy);
        ctx.quadraticCurveTo(cx, cy, cx, cy - r);
        ctx.fill();
      }
    }
  } else if (patternType === 'confetti') {
    const step = 42 * scale;
    const palette = [patternColor, '#FDE047', '#93C5FD', '#86EFAC'];
    ctx.globalAlpha = 0.8;
    let idx = 0;
    for (let row = 0; row * step < height + step; row++) {
      for (let col = 0; col * step < width + step; col++) {
        const cx = col * step + ((row * 17) % 20) * scale;
        const cy = row * step + ((col * 13) % 18) * scale;
        ctx.fillStyle = palette[idx % palette.length];
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(((idx * 37) % 180) * (Math.PI / 180));
        ctx.fillRect(-4 * scale, -2 * scale, 8 * scale, 4 * scale);
        ctx.restore();
        idx++;
      }
    }
  } else if (patternType === 'lilies') {
    const step = 42 * scale;
    ctx.globalAlpha = 0.88;
    for (let row = 0; row * step < height + step; row++) {
      const offsetX = row % 2 === 0 ? 0 : step / 2;
      for (let col = -1; col * step < width + step; col++) {
        const cx = col * step + offsetX;
        const cy = row * step;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(((row + col) % 3) * 0.25);
        for (let p = 0; p < 5; p++) {
          ctx.save();
          ctx.rotate((p * Math.PI * 2) / 5);
          ctx.beginPath();
          ctx.ellipse(0, -6.5 * scale, 3.2 * scale, 6.2 * scale, 0, 0, Math.PI * 2);
          ctx.fillStyle = patternColor;
          ctx.fill();
          ctx.lineWidth = 0.8 * scale;
          ctx.strokeStyle = accentColor;
          ctx.stroke();
          ctx.restore();
        }
        ctx.beginPath();
        ctx.arc(0, 0, 2.5 * scale, 0, Math.PI * 2);
        ctx.fillStyle = '#FACC15';
        ctx.fill();
        ctx.restore();
      }
    }
  } else if (patternType === 'bows') {
    const step = 38 * scale;
    ctx.globalAlpha = 0.75;
    for (let row = 0; row * step < height + step; row++) {
      const offsetX = row % 2 === 0 ? 0 : step / 2;
      for (let col = -1; col * step < width + step; col++) {
        const cx = col * step + offsetX;
        const cy = row * step;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(((row + col) % 2 === 0 ? -1 : 1) * 0.18);
        ctx.fillStyle = patternColor;
        ctx.beginPath();
        ctx.ellipse(-6 * scale, 0, 5.5 * scale, 3.8 * scale, -0.35, 0, Math.PI * 2);
        ctx.ellipse(6 * scale, 0, 5.5 * scale, 3.8 * scale, 0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = patternColor;
        ctx.lineWidth = 2.2 * scale;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-1.5 * scale, 1.5 * scale);
        ctx.lineTo(-5.5 * scale, 10 * scale);
        ctx.moveTo(1.5 * scale, 1.5 * scale);
        ctx.lineTo(5.5 * scale, 10 * scale);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, 2.3 * scale, 0, Math.PI * 2);
        ctx.fillStyle = accentColor;
        ctx.fill();
        ctx.restore();
      }
    }
  } else if (patternType === 'pearls') {
    const step = 34 * scale;
    ctx.globalAlpha = 0.85;
    for (let row = 0; row * step < height + step; row++) {
      const cy = row * step + 12 * scale;
      ctx.beginPath();
      ctx.strokeStyle = accentColor;
      ctx.lineWidth = 1 * scale;
      ctx.moveTo(0, cy);
      ctx.lineTo(width, cy);
      ctx.stroke();
      for (let col = 0; col * 14 * scale < width + 14 * scale; col++) {
        const cx = col * 14 * scale + (row % 2) * 7 * scale;
        ctx.beginPath();
        ctx.arc(cx, cy + Math.sin(col * 0.7) * 3 * scale, 3.2 * scale, 0, Math.PI * 2);
        ctx.fillStyle = patternColor;
        ctx.fill();
        ctx.strokeStyle = accentColor;
        ctx.lineWidth = 0.7 * scale;
        ctx.stroke();
      }
    }
  } else if (patternType === 'curtain') {
    const step = 28 * scale;
    for (let px = 0; px < width; px += step) {
      ctx.fillStyle = patternColor;
      ctx.globalAlpha = 0.2;
      ctx.fillRect(px, 0, step * 0.45, height);
      ctx.fillStyle = '#000000';
      ctx.globalAlpha = 0.1;
      ctx.fillRect(px + step * 0.6, 0, step * 0.25, height);
    }
  } else if (patternType === 'bokeh') {
    const step = 48 * scale;
    for (let row = 0; row * step < height + step; row++) {
      for (let col = 0; col * step < width + step; col++) {
        const cx = col * step + ((row * 19) % 24) * scale;
        const cy = row * step + ((col * 17) % 22) * scale;
        const r = (7 + ((row + col) % 4) * 2.8) * scale;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fillStyle = (row + col) % 2 === 0 ? patternColor : accentColor;
        ctx.globalAlpha = 0.28;
        ctx.fill();
      }
    }
  } else if (patternType === 'clouds') {
    const step = 56 * scale;
    ctx.globalAlpha = 0.72;
    ctx.fillStyle = patternColor;
    for (let row = 0; row * step < height + step; row++) {
      const offsetX = row % 2 === 0 ? 0 : step / 2;
      for (let col = -1; col * step < width + step; col++) {
        const cx = col * step + offsetX;
        const cy = row * step + 18 * scale;
        ctx.beginPath();
        ctx.arc(cx - 8 * scale, cy, 7 * scale, 0, Math.PI * 2);
        ctx.arc(cx, cy - 4 * scale, 9.5 * scale, 0, Math.PI * 2);
        ctx.arc(cx + 9 * scale, cy, 7 * scale, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (patternType === 'lace') {
    const step = 36 * scale;
    ctx.globalAlpha = 0.68;
    for (let row = 0; row * step < height + step; row++) {
      for (let col = 0; col * step < width + step; col++) {
        const cx = col * step + 18 * scale;
        const cy = row * step + 18 * scale;
        ctx.beginPath();
        ctx.setLineDash([2.5 * scale, 2.5 * scale]);
        ctx.strokeStyle = patternColor;
        ctx.lineWidth = 1.4 * scale;
        ctx.arc(cx, cy, 13 * scale, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.strokeStyle = accentColor;
        ctx.lineWidth = 1 * scale;
        ctx.arc(cx, cy, 6 * scale, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
  }

  ctx.restore();
}

export function drawPhotoBackgroundOnCanvas(
  ctx: CanvasRenderingContext2D,
  bg: PhotoBackground,
  x: number,
  y: number,
  w: number,
  h: number,
  scale: number
) {
  ctx.save();
  if (bg.gradientColors) {
    const rad = ((bg.gradientAngle ?? 145) * Math.PI) / 180;
    const dx = Math.cos(rad) * w * 0.5;
    const dy = Math.sin(rad) * h * 0.5;
    const grad = ctx.createLinearGradient(
      x + w * 0.5 - dx,
      y + h * 0.5 - dy,
      x + w * 0.5 + dx,
      y + h * 0.5 + dy
    );
    grad.addColorStop(0, bg.gradientColors[0]);
    grad.addColorStop(1, bg.gradientColors[1]);
    ctx.fillStyle = grad;
  } else {
    ctx.fillStyle = bg.baseColor;
  }
  ctx.fillRect(x, y, w, h);
  ctx.restore();

  drawPatternOnCanvas(
    ctx,
    bg.patternType,
    bg.patternColor,
    bg.accentColor,
    x,
    y,
    w,
    h,
    scale
  );
}

function traceArchPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number
) {
  const r = w / 2;
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.lineTo(x, y + r);
  ctx.arc(x + r, y + r, r, Math.PI, 0, false);
  ctx.lineTo(x + w, y + h);
  ctx.closePath();
}

function traceHeartPath(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number
) {
  const s = size * 0.5;
  ctx.beginPath();
  ctx.moveTo(cx, cy + s * 0.85);
  ctx.bezierCurveTo(cx - s * 1.25, cy + s * 0.2, cx - s * 1.1, cy - s * 0.9, cx, cy - s * 0.32);
  ctx.bezierCurveTo(cx + s * 1.1, cy - s * 0.9, cx + s * 1.25, cy + s * 0.2, cx, cy + s * 0.85);
  ctx.closePath();
}

let cachedGrainCanvas: HTMLCanvasElement | null = null;

function getGrainTileCanvas(): HTMLCanvasElement | null {
  if (typeof document === 'undefined') return null;
  if (cachedGrainCanvas) return cachedGrainCanvas;
  const c = document.createElement('canvas');
  c.width = 96;
  c.height = 96;
  const gctx = c.getContext('2d');
  if (!gctx) return null;
  const imgData = gctx.createImageData(96, 96);
  const d = imgData.data;
  let seed = 42197;
  for (let i = 0; i < d.length; i += 4) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const n = (seed >>> 24) & 0xff;
    d[i] = n;
    d[i + 1] = n;
    d[i + 2] = n;
    d[i + 3] = 28;
  }
  gctx.putImageData(imgData, 0, 0);
  cachedGrainCanvas = c;
  return c;
}

export function drawPhotoSlotWithBackdrop(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  sx: number,
  sy: number,
  sw: number,
  sh: number,
  filter: PhotoFilter,
  softGlow: number,
  photoBg: PhotoBackground | null,
  bgShape: PhotoMaskShape,
  scale: number,
  vignette = 0,
  filmGrain = false,
  lightLeak = false,
  sparkleDust = false
) {
  const paintFilteredPhoto = (
    targetCtx: CanvasRenderingContext2D,
    px: number,
    py: number,
    pw: number,
    ph: number
  ) => {
    const coverScale = Math.max(pw / img.naturalWidth, ph / img.naturalHeight);
    const dw = img.naturalWidth * coverScale;
    const dh = img.naturalHeight * coverScale;
    const dx = px + (pw - dw) / 2;
    const dy = py + (ph - dh) / 2;

    const baseFilter = filter.cssFilter === 'none' ? '' : filter.cssFilter;
    const glowFilter =
      softGlow > 0
        ? `brightness(${(1 + softGlow * 0.0014).toFixed(3)}) contrast(${(1 - softGlow * 0.0012).toFixed(3)}) saturate(${(1 + softGlow * 0.001).toFixed(3)})`
        : '';
    targetCtx.filter = [baseFilter, glowFilter].filter(Boolean).join(' ') || 'none';
    targetCtx.drawImage(img, dx, dy, dw, dh);
    targetCtx.filter = 'none';

    if (softGlow > 0) {
      targetCtx.save();
      targetCtx.globalCompositeOperation = 'soft-light';
      targetCtx.globalAlpha = Math.min(0.32, softGlow * 0.0032);
      targetCtx.fillStyle = '#FFF1F2';
      targetCtx.fillRect(px, py, pw, ph);
      targetCtx.restore();
    }

    if (filter.tintColor && filter.tintOpacity) {
      targetCtx.save();
      targetCtx.globalCompositeOperation = filter.tintBlend || 'soft-light';
      targetCtx.globalAlpha = filter.tintOpacity;
      targetCtx.fillStyle = filter.tintColor;
      targetCtx.fillRect(px, py, pw, ph);
      targetCtx.restore();
    }

    if (vignette > 0) {
      targetCtx.save();
      const vcx = px + pw / 2;
      const vcy = py + ph / 2;
      const outerR = Math.hypot(pw, ph) * 0.54;
      const vig = targetCtx.createRadialGradient(
        vcx,
        vcy,
        outerR * 0.36,
        vcx,
        vcy,
        outerR
      );
      vig.addColorStop(0, 'rgba(35,25,27,0)');
      vig.addColorStop(
        1,
        `rgba(35,25,27,${Math.min(0.65, vignette * 0.0062).toFixed(3)})`
      );
      targetCtx.fillStyle = vig;
      targetCtx.fillRect(px, py, pw, ph);
      targetCtx.restore();
    }

    if (filmGrain) {
      const grainTile = getGrainTileCanvas();
      if (grainTile) {
        targetCtx.save();
        targetCtx.globalCompositeOperation = 'overlay';
        targetCtx.globalAlpha = 0.55;
        const pat = targetCtx.createPattern(grainTile, 'repeat');
        if (pat) {
          targetCtx.fillStyle = pat;
          targetCtx.fillRect(px, py, pw, ph);
        }
        targetCtx.restore();
      }
    }
    if (lightLeak) {
      targetCtx.save();
      targetCtx.globalCompositeOperation = 'screen';
      const pinkFlare = targetCtx.createRadialGradient(
        px + pw * 0.12,
        py + ph * 0.14,
        0,
        px + pw * 0.12,
        py + ph * 0.14,
        Math.max(pw, ph) * 0.72
      );
      pinkFlare.addColorStop(0, 'rgba(255, 182, 213, 0.56)');
      pinkFlare.addColorStop(0.45, 'rgba(253, 224, 138, 0.24)');
      pinkFlare.addColorStop(1, 'rgba(255, 255, 255, 0)');
      targetCtx.fillStyle = pinkFlare;
      targetCtx.fillRect(px, py, pw, ph);

      const lavenderFlare = targetCtx.createRadialGradient(
        px + pw * 0.92,
        py + ph * 0.88,
        0,
        px + pw * 0.92,
        py + ph * 0.88,
        Math.max(pw, ph) * 0.58
      );
      lavenderFlare.addColorStop(0, 'rgba(196, 181, 253, 0.42)');
      lavenderFlare.addColorStop(0.5, 'rgba(186, 230, 253, 0.18)');
      lavenderFlare.addColorStop(1, 'rgba(255, 255, 255, 0)');
      targetCtx.fillStyle = lavenderFlare;
      targetCtx.fillRect(px, py, pw, ph);
      targetCtx.restore();
    }

    if (sparkleDust) {
      targetCtx.save();
      const stars: Array<[number, number, number, string, number]> = [
        [0.14, 0.18, 0.045, '#FFFFFF', 0.9],
        [0.86, 0.16, 0.052, '#FDE047', 0.85],
        [0.24, 0.82, 0.04, '#FBCFE8', 0.88],
        [0.82, 0.78, 0.046, '#FFFFFF', 0.9],
        [0.52, 0.11, 0.032, '#BAE6FD', 0.82],
        [0.11, 0.52, 0.03, '#DDD6FE', 0.82],
        [0.9, 0.48, 0.034, '#FDE68A', 0.84],
      ];
      const baseDim = Math.min(pw, ph);
      for (const [rx, ry, rr, color, alpha] of stars) {
        const cx = px + pw * rx;
        const cy = py + ph * ry;
        const r = Math.max(4, baseDim * rr);
        targetCtx.globalAlpha = alpha;
        targetCtx.fillStyle = color;
        targetCtx.shadowColor = 'rgba(255, 255, 255, 0.9)';
        targetCtx.shadowBlur = r * 0.7;
        targetCtx.beginPath();
        targetCtx.moveTo(cx, cy - r);
        targetCtx.quadraticCurveTo(cx, cy, cx + r, cy);
        targetCtx.quadraticCurveTo(cx, cy, cx, cy + r);
        targetCtx.quadraticCurveTo(cx, cy, cx - r, cy);
        targetCtx.quadraticCurveTo(cx, cy, cx, cy - r);
        targetCtx.fill();
      }
      const dots: Array<[number, number, number, string]> = [
        [0.19, 0.29, 2.4, '#FFFDF9'],
        [0.78, 0.25, 2.2, '#FDE68A'],
        [0.72, 0.86, 2.6, '#FBCFE8'],
        [0.32, 0.72, 2.0, '#E0F2FE'],
        [0.64, 0.16, 1.8, '#FFFFFF'],
        [0.38, 0.14, 2.1, '#DDD6FE'],
      ];
      targetCtx.shadowBlur = 0;
      for (const [dxRatio, dyRatio, rad, col] of dots) {
        targetCtx.globalAlpha = 0.78;
        targetCtx.fillStyle = col;
        targetCtx.beginPath();
        targetCtx.arc(px + pw * dxRatio, py + ph * dyRatio, rad * Math.max(0.8, scale * 0.7), 0, Math.PI * 2);
        targetCtx.fill();
      }
      targetCtx.restore();
    }
  };

  if (!photoBg || bgShape === 'none') {
    paintFilteredPhoto(ctx, sx, sy, sw, sh);
    return;
  }

  // 1. Paint the selected 108 Photo Background behind the slot
  drawPhotoBackgroundOnCanvas(ctx, photoBg, sx, sy, sw, sh, scale * 0.72);

  // 2. Render photograph inside chosen cutout / framing shape
  if (bgShape === 'halo') {
    const off = document.createElement('canvas');
    off.width = Math.max(1, Math.round(sw));
    off.height = Math.max(1, Math.round(sh));
    const octx = off.getContext('2d');
    if (octx) {
      paintFilteredPhoto(octx, 0, 0, off.width, off.height);
      octx.save();
      octx.globalCompositeOperation = 'destination-in';
      const cx = off.width / 2;
      const cy = off.height / 2;
      const maxR = Math.min(off.width, off.height) * 0.48;
      const grad = octx.createRadialGradient(cx, cy, maxR * 0.44, cx, cy, maxR);
      grad.addColorStop(0, 'rgba(0,0,0,1)');
      grad.addColorStop(0.75, 'rgba(0,0,0,0.88)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      octx.fillStyle = grad;
      octx.fillRect(0, 0, off.width, off.height);
      octx.restore();
      ctx.drawImage(off, sx, sy, sw, sh);
    }
    return;
  }

  if (bgShape === 'polaroid-mat') {
    const padX = sw * 0.095;
    const padY = sh * 0.095;
    const ix = sx + padX;
    const iy = sy + padY;
    const iw = sw - padX * 2;
    const ih = sh - padY * 2;
    ctx.save();
    ctx.beginPath();
    ctx.rect(ix, iy, iw, ih);
    ctx.clip();
    paintFilteredPhoto(ctx, ix, iy, iw, ih);
    ctx.restore();
    ctx.strokeStyle = '#FFFDF9';
    ctx.lineWidth = Math.max(2, 3 * scale);
    ctx.strokeRect(ix, iy, iw, ih);
    return;
  }

  if (bgShape === 'arch') {
    const padX = sw * 0.1;
    const padY = sh * 0.08;
    const ix = sx + padX;
    const iy = sy + padY;
    const iw = sw - padX * 2;
    const ih = sh - padY * 2;
    ctx.save();
    traceArchPath(ctx, ix, iy, iw, ih);
    ctx.clip();
    paintFilteredPhoto(ctx, ix, iy, iw, ih);
    ctx.restore();
    ctx.save();
    traceArchPath(ctx, ix, iy, iw, ih);
    ctx.strokeStyle = '#FFFDF9';
    ctx.lineWidth = Math.max(2, 3 * scale);
    ctx.stroke();
    ctx.restore();
    return;
  }

  if (bgShape === 'oval') {
    const cx = sx + sw / 2;
    const cy = sy + sh / 2;
    const rx = sw * 0.39;
    const ry = sh * 0.42;
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.clip();
    paintFilteredPhoto(ctx, sx, sy, sw, sh);
    ctx.restore();
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.strokeStyle = '#FFFDF9';
    ctx.lineWidth = Math.max(2, 3 * scale);
    ctx.stroke();
    ctx.restore();
    return;
  }

  if (bgShape === 'heart') {
    const cx = sx + sw / 2;
    const cy = sy + sh * 0.52;
    const size = Math.min(sw, sh) * 0.86;
    ctx.save();
    traceHeartPath(ctx, cx, cy, size);
    ctx.clip();
    paintFilteredPhoto(ctx, sx, sy, sw, sh);
    ctx.restore();
    ctx.save();
    traceHeartPath(ctx, cx, cy, size);
    ctx.strokeStyle = '#FFFDF9';
    ctx.lineWidth = Math.max(2, 3 * scale);
    ctx.stroke();
    ctx.restore();
    return;
  }

  if (bgShape === 'curtain') {
    const ix = sx + sw * 0.08;
    const iy = sy + sh * 0.09;
    const iw = sw * 0.84;
    const ih = sh * 0.84;
    ctx.save();
    ctx.beginPath();
    ctx.rect(ix, iy, iw, ih);
    ctx.clip();
    paintFilteredPhoto(ctx, ix, iy, iw, ih);
    ctx.restore();
    ctx.strokeStyle = '#FFFDF9';
    ctx.lineWidth = Math.max(1.5, 2.5 * scale);
    ctx.strokeRect(ix, iy, iw, ih);

    // Subtle scalloped valance & side curtain tie-backs framing the photo
    ctx.save();
    ctx.fillStyle = photoBg.accentColor;
    ctx.globalAlpha = 0.88;
    const scallopCount = 5;
    const swStep = sw / scallopCount;
    for (let i = 0; i < scallopCount; i++) {
      ctx.beginPath();
      ctx.arc(sx + swStep * (i + 0.5), sy + sh * 0.02, swStep * 0.55, 0, Math.PI);
      ctx.fill();
    }
    ctx.restore();
  }
}
