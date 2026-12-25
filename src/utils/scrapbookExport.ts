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
  drawRoundedRect(ctx, x, y, w, h, 14);
  ctx.clip();

  ctx.fillStyle = paper === 'cream-diary' ? '#FFF8EF' : '#FFFBF6';
  ctx.fillRect(x, y, w, h);

  // Subtle warm paper grain dots
  ctx.fillStyle = 'rgba(83, 54, 61, 0.028)';
  for (let py = y + 18; py < y + h - 10; py += 26) {
    for (let px = x + (((py - y) / 26) % 2) * 13 + 12; px < x + w - 10; px += 26) {
      ctx.fillRect(px, py, 1.5, 1.5);
    }
  }

  if (paper === 'blush-lined' || paper === 'cream-diary') {
    ctx.strokeStyle = paper === 'cream-diary' ? '#EEDEC8' : '#F0D5DC';
    ctx.lineWidth = 1.2;
    for (let ly = y + 96; ly < y + h - 38; ly += 38) {
      ctx.beginPath();
      ctx.moveTo(x + 28, ly);
      ctx.lineTo(x + w - 28, ly);
      ctx.stroke();
    }
    // Delicate cherry-rose margin rule
    ctx.strokeStyle = paper === 'cream-diary' ? 'rgba(200, 75, 99, 0.25)' : '#EAB5C1';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(x + 52, y + 24);
    ctx.lineTo(x + 52, y + h - 24);
    ctx.stroke();
  } else if (paper === 'pink-grid') {
    ctx.strokeStyle = '#F5DCE2';
    ctx.lineWidth = 1.1;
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
    ctx.fillStyle = '#E8C5CC';
    ctx.globalAlpha = 0.7;
    const step = 28;
    for (let dy = y + 26; dy < y + h - 18; dy += step) {
      for (let dx = x + 26; dx < x + w - 18; dx += step) {
        ctx.beginPath();
        ctx.arc(dx, dy, 1.9, 0, Math.PI * 2);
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

  ctx.globalAlpha = 0.9;
  ctx.fillStyle =
    style === 'pink-gingham'
      ? '#F5DCE2'
      : style === 'sakura-hearts'
        ? '#FFF1F3'
        : style === 'blush-stripes'
          ? '#F3D4DC'
          : style === 'pearl-lace'
            ? '#FFF8EF'
            : '#F5E5B9';

  ctx.fillRect(-w / 2, -h / 2, w, h);

  ctx.save();
  ctx.beginPath();
  ctx.rect(-w / 2, -h / 2, w, h);
  ctx.clip();

  if (style === 'pink-gingham') {
    ctx.fillStyle = 'rgba(200, 75, 99, 0.24)';
    for (let px = -w / 2; px < w / 2; px += 16) ctx.fillRect(px, -h / 2, 8, h);
    ctx.fillRect(-w / 2, -h / 4, w, h / 2);
  } else if (style === 'blush-stripes') {
    ctx.strokeStyle = 'rgba(200, 75, 99, 0.28)';
    ctx.lineWidth = 6;
    for (let px = -w; px < w; px += 16) {
      ctx.beginPath();
      ctx.moveTo(px, -h);
      ctx.lineTo(px + h * 1.5, h);
      ctx.stroke();
    }
  } else if (style === 'strawberry-dots' || style === 'pearl-lace') {
    ctx.fillStyle = style === 'pearl-lace' ? '#E8C5CC' : '#C84B63';
    ctx.globalAlpha = 0.65;
    let dotIdx = 0;
    for (let px = -w / 2 + 12; px < w / 2; px += 18) {
      ctx.beginPath();
      ctx.arc(px, dotIdx % 2 === 0 ? -4 : 4, 3.2, 0, Math.PI * 2);
      ctx.fill();
      dotIdx += 1;
    }
  } else if (style === 'sakura-hearts') {
    ctx.fillStyle = '#C84B63';
    ctx.font = 'bold 14px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let px = -w / 2 + 16; px < w / 2; px += 24) {
      ctx.fillText('♥', px, 1);
    }
  }
  ctx.restore();

  ctx.strokeStyle = 'rgba(83, 54, 61, 0.14)';
  ctx.lineWidth = 1;
  ctx.strokeRect(-w / 2, -h / 2, w, h);
  ctx.restore();
}

function drawBrassCorner(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  flipX: number,
  flipY: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flipX, flipY);
  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, '#E9C59F');
  grad.addColorStop(0.5, '#C7966F');
  grad.addColorStop(1, '#8F5E3F');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(size, 0);
  ctx.lineTo(size, 10);
  ctx.quadraticCurveTo(14, 10, 10, size);
  ctx.lineTo(0, size);
  ctx.closePath();
  ctx.fill();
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
  try {
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      await Promise.race([
        document.fonts.ready,
        new Promise((r) => window.setTimeout(r, 900)),
      ]);
    }
  } catch {
    // Proceed even if fonts API times out
  }

  const w = 1440;
  const h = 940;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return strip.dataUrl;

  // Warm vanilla cream outer desk mat
  ctx.fillStyle = '#FFF8EF';
  ctx.fillRect(0, 0, w, h);

  const glow1 = ctx.createRadialGradient(w * 0.14, h * 0.16, 40, w * 0.14, h * 0.16, 560);
  glow1.addColorStop(0, 'rgba(245, 220, 226, 0.72)');
  glow1.addColorStop(1, 'rgba(245, 220, 226, 0)');
  ctx.fillStyle = glow1;
  ctx.fillRect(0, 0, w, h);

  const glow2 = ctx.createRadialGradient(w * 0.88, h * 0.86, 40, w * 0.88, h * 0.86, 540);
  glow2.addColorStop(0, 'rgba(245, 229, 185, 0.5)');
  glow2.addColorStop(1, 'rgba(245, 229, 185, 0)');
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 0, w, h);

  // Unified brown leatherette hardcover shell
  const bookX = 56;
  const bookY = 48;
  const bookW = w - 112;
  const bookH = h - 96;

  ctx.save();
  ctx.shadowColor = 'rgba(58, 30, 22, 0.28)';
  ctx.shadowBlur = 42;
  ctx.shadowOffsetY = 18;
  const coverGrad = ctx.createLinearGradient(bookX, bookY, bookX + bookW, bookY + bookH);
  coverGrad.addColorStop(0, '#7C5038');
  coverGrad.addColorStop(0.5, '#633C29');
  coverGrad.addColorStop(1, '#482A1B');
  ctx.fillStyle = coverGrad;
  drawRoundedRect(ctx, bookX, bookY, bookW, bookH, 26);
  ctx.fill();
  ctx.restore();

  // Dashed cream leather stitching around cover edge
  ctx.save();
  ctx.strokeStyle = 'rgba(245, 229, 185, 0.34)';
  ctx.lineWidth = 2;
  ctx.setLineDash([7, 7]);
  drawRoundedRect(ctx, bookX + 10, bookY + 10, bookW - 20, bookH - 20, 20);
  ctx.stroke();
  ctx.restore();

  // Subtle rose-gold corner guards
  drawBrassCorner(ctx, bookX + 2, bookY + 2, 28, 1, 1);
  drawBrassCorner(ctx, bookX + bookW - 2, bookY + 2, 28, -1, 1);
  drawBrassCorner(ctx, bookX + 2, bookY + bookH - 2, 28, 1, -1);
  drawBrassCorner(ctx, bookX + bookW - 2, bookY + bookH - 2, 28, -1, -1);

  const pageGap = 18;
  const pageW = (bookW - 52 - pageGap) / 2;
  const pageH = bookH - 46;
  const leftPageX = bookX + 26;
  const rightPageX = leftPageX + pageW + pageGap;
  const pageY = bookY + 23;
  const paperStyle: JournalPaperStyle = strip.paperStyle ?? 'blush-lined';

  // Stacked cream paper edges beneath left & right pages
  ctx.fillStyle = '#EFE1D6';
  drawRoundedRect(ctx, leftPageX - 5, pageY + 4, pageW, pageH, 14);
  ctx.fill();
  ctx.fillStyle = '#E8D5C8';
  drawRoundedRect(ctx, leftPageX - 2, pageY + 2, pageW, pageH, 14);
  ctx.fill();
  ctx.fillStyle = '#EFE1D6';
  drawRoundedRect(ctx, rightPageX + 5, pageY + 4, pageW, pageH, 14);
  ctx.fill();
  ctx.fillStyle = '#E8D5C8';
  drawRoundedRect(ctx, rightPageX + 2, pageY + 2, pageW, pageH, 14);
  ctx.fill();

  // Cherry satin ribbon bookmark peeking below center spine
  const spineCenterX = rightPageX - pageGap / 2;
  ctx.save();
  ctx.fillStyle = '#C84B63';
  ctx.beginPath();
  ctx.moveTo(spineCenterX - 11, pageY + pageH - 8);
  ctx.lineTo(spineCenterX + 11, pageY + pageH - 8);
  ctx.lineTo(spineCenterX + 11, bookY + bookH + 22);
  ctx.lineTo(spineCenterX, bookY + bookH + 10);
  ctx.lineTo(spineCenterX - 11, bookY + bookH + 22);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  drawPaperTexture(ctx, paperStyle, leftPageX, pageY, pageW, pageH);
  drawPaperTexture(ctx, paperStyle, rightPageX, pageY, pageW, pageH);

  // Subtle center spine crease shadow
  const spineGrad = ctx.createLinearGradient(rightPageX - 30, 0, rightPageX + 22, 0);
  spineGrad.addColorStop(0, 'rgba(72, 42, 27, 0)');
  spineGrad.addColorStop(0.48, 'rgba(72, 42, 27, 0.2)');
  spineGrad.addColorStop(0.62, 'rgba(72, 42, 27, 0.12)');
  spineGrad.addColorStop(1, 'rgba(72, 42, 27, 0)');
  ctx.fillStyle = spineGrad;
  ctx.fillRect(rightPageX - 30, pageY, 52, pageH);

  // 6 Rose-gold metallic binding rings along center spine
  const ringCount = 6;
  const ringSpan = pageH - 130;
  for (let i = 0; i < ringCount; i++) {
    const ry = pageY + 65 + (ringSpan / (ringCount - 1)) * i;
    // Punch holes on both pages
    ctx.fillStyle = '#482A1B';
    ctx.beginPath();
    ctx.arc(leftPageX + pageW - 14, ry, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(rightPageX + 14, ry, 6.5, 0, Math.PI * 2);
    ctx.fill();

    // Metallic ring arc
    const ringGrad = ctx.createLinearGradient(spineCenterX - 20, ry - 6, spineCenterX + 20, ry + 6);
    ringGrad.addColorStop(0, '#8F5E3F');
    ringGrad.addColorStop(0.45, '#ECC8A6');
    ringGrad.addColorStop(0.65, '#C7966F');
    ringGrad.addColorStop(1, '#6E4229');
    ctx.strokeStyle = ringGrad;
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(leftPageX + pageW - 12, ry);
    ctx.quadraticCurveTo(spineCenterX, ry - 9, rightPageX + 12, ry);
    ctx.stroke();
  }

  // Left page: Taped photo strip
  try {
    const stripImg = await loadImage(strip.dataUrl);
    const maxW = pageW - 146;
    const maxH = pageH - 150;
    const ratio = Math.min(maxW / stripImg.naturalWidth, maxH / stripImg.naturalHeight);
    const dw = stripImg.naturalWidth * ratio;
    const dh = stripImg.naturalHeight * ratio;
    const cx = leftPageX + pageW / 2 - 4;
    const cy = pageY + pageH / 2 + 8;
    const tiltRad = ((strip.pageTilt ?? -1.5) * Math.PI) / 180;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(tiltRad);
    ctx.shadowColor = 'rgba(83, 54, 61, 0.22)';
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
  const textX = rightPageX + 72;
  const textMaxW = pageW - 118;
  const paddedEntry = String(pageNumber).padStart(2, '0');

  ctx.fillStyle = '#C84B63';
  ctx.font = '600 17px "JetBrains Mono", monospace';
  const dateStr = new Date(strip.createdAt).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
  ctx.fillText(
    `ENTRY ${paddedEntry} · ${dateStr.toUpperCase()}`,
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
  ctx.font = '500 26px "Caveat", cursive';
  const lines = wrapTextLines(ctx, noteBody, textMaxW);
  let ly = pageY + 224;
  for (const line of lines.slice(0, 14)) {
    ctx.fillText(line, textX, ly);
    ly += 38;
  }

  // Footer signature
  ctx.fillStyle = '#C84B63';
  ctx.globalAlpha = 0.85;
  ctx.font = '600 15px "Playfair Display", Georgia, serif';
  ctx.fillText(
    'KISS & CAPTURE · Created by summikaz',
    textX,
    pageY + pageH - 36
  );

  return canvas.toDataURL('image/png');
}

