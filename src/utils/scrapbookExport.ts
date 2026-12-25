import { JournalPaperStyle, SavedStrip, WashiTapeStyle } from '../types/photobooth';

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function drawPaperTexture(
  ctx: CanvasRenderingContext2D,
  paper: JournalPaperStyle,
  x: number,
  y: number,
  w: number,
  h: number
) {
  ctx.save();
  drawRoundedRect(ctx, x, y, w, h, 20);
  ctx.clip();

  ctx.fillStyle = paper === 'cream-diary' ? '#FFFDF8' : '#FFF8FB';
  ctx.fillRect(x, y, w, h);

  if (paper === 'blush-lined' || paper === 'cream-diary') {
    ctx.strokeStyle = paper === 'cream-diary' ? '#F3DFE7' : '#FAD6E6';
    ctx.lineWidth = 1.4;
    for (let ly = y + 92; ly < y + h - 36; ly += 38) {
      ctx.beginPath();
      ctx.moveTo(x + 28, ly);
      ctx.lineTo(x + w - 28, ly);
      ctx.stroke();
    }
    // Left pink margin rule
    ctx.strokeStyle = '#F9A8D4';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x + 48, y + 24);
    ctx.lineTo(x + 48, y + h - 24);
    ctx.stroke();
  } else if (paper === 'pink-grid') {
    ctx.strokeStyle = '#FCE1EE';
    ctx.lineWidth = 1.2;
    const step = 30;
    for (let gx = x + step; gx < x + w; gx += step) {
      ctx.beginPath();
      ctx.moveTo(gx, y);
      ctx.lineTo(gx, y + h);
      ctx.stroke();
    }
    for (let gy = y + step; gy < y + h; gy += step) {
      ctx.beginPath();
      ctx.moveTo(x, gy);
      ctx.lineTo(x + w, gy);
      ctx.stroke();
    }
  } else if (paper === 'sakura-dots') {
    ctx.fillStyle = '#F9A8D4';
    ctx.globalAlpha = 0.48;
    const step = 28;
    for (let dy = y + 24; dy < y + h - 16; dy += step) {
      for (let dx = x + 24; dx < x + w - 16; dx += step) {
        ctx.beginPath();
        ctx.arc(dx, dy, 2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  ctx.restore();
}

function drawWashiTape(
  ctx: CanvasRenderingContext2D,
  style: WashiTapeStyle,
  cx: number,
  cy: number,
  w: number,
  h: number,
  angleDeg: number
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate((angleDeg * Math.PI) / 180);

  ctx.globalAlpha = 0.88;
  ctx.fillStyle =
    style === 'pink-gingham'
      ? '#FFD1E6'
      : style === 'sakura-hearts'
        ? '#FFE0EE'
        : style === 'blush-stripes'
          ? '#FBCFE8'
          : style === 'pearl-lace'
            ? '#FFF0F6'
            : '#FFC2DC';

  ctx.fillRect(-w / 2, -h / 2, w, h);

  ctx.save();
  ctx.beginPath();
  ctx.rect(-w / 2, -h / 2, w, h);
  ctx.clip();

  if (style === 'pink-gingham') {
    ctx.fillStyle = 'rgba(236, 72, 153, 0.28)';
    for (let px = -w / 2; px < w / 2; px += 16) ctx.fillRect(px, -h / 2, 8, h);
    ctx.fillRect(-w / 2, -h / 4, w, h / 2);
  } else if (style === 'blush-stripes') {
    ctx.strokeStyle = 'rgba(219, 39, 119, 0.32)';
    ctx.lineWidth = 6;
    for (let px = -w; px < w; px += 16) {
      ctx.beginPath();
      ctx.moveTo(px, -h);
      ctx.lineTo(px + h * 1.5, h);
      ctx.stroke();
    }
  } else if (style === 'strawberry-dots' || style === 'pearl-lace') {
    ctx.fillStyle = style === 'pearl-lace' ? '#FFFFFF' : '#E11D48';
    ctx.globalAlpha = 0.65;
    for (let px = -w / 2 + 12; px < w / 2; px += 18) {
      ctx.beginPath();
      ctx.arc(px, (px % 36 === 0 ? -4 : 4), 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (style === 'sakura-hearts') {
    ctx.fillStyle = '#EC4899';
    ctx.font = 'bold 14px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let px = -w / 2 + 16; px < w / 2; px += 24) {
      ctx.fillText('♥', px, 1);
    }
  }
  ctx.restore();

  ctx.strokeStyle = 'rgba(219, 39, 119, 0.2)';
  ctx.lineWidth = 1;
  ctx.strokeRect(-w / 2, -h / 2, w, h);
  ctx.restore();
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const paragraphs = text.split('\n');
  const lines: string[] = [];

  for (const para of paragraphs) {
    const words = para.split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      lines.push('');
      continue;
    }
    let current = words[0];
    for (let i = 1; i < words.length; i++) {
      const test = `${current} ${words[i]}`;
      if (ctx.measureText(test).width <= maxWidth) {
        current = test;
      } else {
        lines.push(current);
        current = words[i];
      }
    }
    lines.push(current);
  }
  return lines;
}

export async function renderScrapbookSpreadToDataUrl(
  strip: SavedStrip,
  pageNumber: number
): Promise<string> {
  const w = 1440;
  const h = 940;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return strip.dataUrl;

  // Soft pink aesthetic outer mat
  const outerGrad = ctx.createLinearGradient(0, 0, w, h);
  outerGrad.addColorStop(0, '#FFE4F0');
  outerGrad.addColorStop(1, '#FFD2E7');
  ctx.fillStyle = outerGrad;
  ctx.fillRect(0, 0, w, h);

  // Hardcover pink notebook shell
  const bookX = 56;
  const bookY = 48;
  const bookW = w - 112;
  const bookH = h - 96;

  ctx.save();
  ctx.shadowColor = 'rgba(131, 24, 67, 0.22)';
  ctx.shadowBlur = 36;
  ctx.shadowOffsetY = 16;
  ctx.fillStyle = '#FBCFE8';
  drawRoundedRect(ctx, bookX, bookY, bookW, bookH, 28);
  ctx.fill();
  ctx.restore();

  const pageGap = 16;
  const pageW = (bookW - 44 - pageGap) / 2;
  const pageH = bookH - 40;
  const leftPageX = bookX + 22;
  const rightPageX = leftPageX + pageW + pageGap;
  const pageY = bookY + 20;
  const paperStyle: JournalPaperStyle = strip.paperStyle ?? 'blush-lined';

  drawPaperTexture(ctx, paperStyle, leftPageX, pageY, pageW, pageH);
  drawPaperTexture(ctx, paperStyle, rightPageX, pageY, pageW, pageH);

  // Spine crease shadow
  const spineGrad = ctx.createLinearGradient(rightPageX - 24, 0, rightPageX + 18, 0);
  spineGrad.addColorStop(0, 'rgba(157, 23, 77, 0)');
  spineGrad.addColorStop(0.55, 'rgba(157, 23, 77, 0.14)');
  spineGrad.addColorStop(1, 'rgba(157, 23, 77, 0)');
  ctx.fillStyle = spineGrad;
  ctx.fillRect(rightPageX - 24, pageY, 42, pageH);

  // Spiral binding rings along spine
  for (let ry = pageY + 58; ry < pageY + pageH - 40; ry += 64) {
    ctx.save();
    ctx.strokeStyle = '#DB2777';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(rightPageX - pageGap / 2, ry, 14, -Math.PI * 0.85, Math.PI * 0.85);
    ctx.stroke();
    ctx.restore();
  }

  // Left page: Taped photo strip
  try {
    const stripImg = await loadImage(strip.dataUrl);
    const maxW = pageW - 140;
    const maxH = pageH - 150;
    const ratio = Math.min(maxW / stripImg.naturalWidth, maxH / stripImg.naturalHeight);
    const dw = stripImg.naturalWidth * ratio;
    const dh = stripImg.naturalHeight * ratio;
    const cx = leftPageX + pageW / 2;
    const cy = pageY + pageH / 2 + 8;
    const tiltRad = ((strip.pageTilt ?? -1.5) * Math.PI) / 180;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(tiltRad);
    ctx.shadowColor = 'rgba(59, 24, 38, 0.24)';
    ctx.shadowBlur = 24;
    ctx.shadowOffsetY = 10;
    ctx.drawImage(stripImg, -dw / 2, -dh / 2, dw, dh);
    ctx.restore();

    const washiStyle: WashiTapeStyle = strip.washiStyle ?? 'pink-gingham';
    drawWashiTape(ctx, washiStyle, cx, cy - dh / 2 - 4, Math.min(180, dw * 0.56), 34, -4);
  } catch {
    // Skip if strip image failed
  }

  // Right page: Memory entry
  const textX = rightPageX + 68;
  const textMaxW = pageW - 116;

  ctx.fillStyle = '#C84B63';
  ctx.font = '600 18px "JetBrains Mono", monospace';
  const dateStr = new Date(strip.createdAt).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
  ctx.fillText(
    `ENTRY 0${pageNumber} · ${dateStr.toUpperCase()}`,
    textX,
    pageY + 72
  );

  ctx.fillStyle = '#53363D';
  ctx.font = '700 36px "Playfair Display", Georgia, serif';
  ctx.fillText(
    strip.caption || strip.templateName || 'Sweet Memory',
    textX,
    pageY + 124,
    textMaxW
  );

  ctx.fillStyle = '#916C75';
  ctx.font = '500 17px "DM Sans", sans-serif';
  const metaParts = [strip.templateName, strip.moodTag ? `Mood: ${strip.moodTag}` : null].filter(Boolean);
  ctx.fillText(metaParts.join(' · '), textX, pageY + 158, textMaxW);

  const noteBody =
    strip.journalNote?.trim() ||
    'Saved in my KISS & CAPTURE keepsake scrapbook — Love at first flash. ♥';
  ctx.fillStyle = '#53363D';
  ctx.font = '500 24px "Caveat", cursive';
  const lines = wrapTextLines(ctx, noteBody, textMaxW);
  let ly = pageY + 224;
  for (const line of lines.slice(0, 14)) {
    ctx.fillText(line, textX, ly);
    ly += 38;
  }

  // Footer signature
  ctx.fillStyle = '#C84B63';
  ctx.globalAlpha = 0.8;
  ctx.font = '600 15px "Playfair Display", Georgia, serif';
  ctx.fillText(
    'KISS & CAPTURE · Created by summikaz',
    textX,
    pageY + pageH - 38
  );

  return canvas.toDataURL('image/png');
}
