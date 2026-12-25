import {
  BoothTemplate,
  CaptionFontStyle,
  DateStampFormat,
  DoodleStroke,
  FrameCornerStyle,
  FrameTheme,
  PhotoBackground,
  PhotoFilter,
  PhotoMaskShape,
  PlacedSticker,
  PolaroidFinish,
  SlotShapeOverride,
  TextOverlay,
} from '../types/photobooth';
import { buildStickerSvgMarkup, STICKER_LIBRARY } from '../components/StickerSvg';
import {
  drawPatternOnCanvas,
  drawPhotoBackgroundOnCanvas,
  drawPhotoSlotWithBackdrop,
} from './backgroundCanvas';

interface RenderStripOptions {
  template: BoothTemplate;
  theme: FrameTheme;
  cornerStyle: FrameCornerStyle;
  slotShapeOverride?: SlotShapeOverride;
  polaroidFinish?: PolaroidFinish;
  filter: PhotoFilter;
  photoBg?: PhotoBackground | null;
  bgShape?: PhotoMaskShape;
  photos: Array<string | null>;
  caption: string;
  captionFont: CaptionFontStyle;
  showDate: boolean;
  stickers: PlacedSticker[];
  doodles: DoodleStroke[];
  textOverlays: TextOverlay[];
  softGlow?: number;
  vignette?: number;
  filmGrain?: boolean;
  lightLeak?: boolean;
  sparkleDust?: boolean;
  showFrameNumbers?: boolean;
  dateFormat?: DateStampFormat;
  scale?: number;
}

export function formatBoothDateStamp(format: DateStampFormat = 'full'): string {
  const now = new Date();
  if (format === 'dots') {
    const yy = String(now.getFullYear()).slice(-2);
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    return `${yy} · ${mm} · ${dd} ♥`;
  }
  if (format === 'brand') {
    return 'KISS & CAPTURE ♥';
  }
  const dateLabel = now.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
  return `${dateLabel} · KISS & CAPTURE`;
}

function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function traceSlotHeartPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number
) {
  const px = (v: number) => x + (v / 100) * w;
  const py = (v: number) => y + (v / 100) * h;
  ctx.beginPath();
  ctx.moveTo(px(50), py(91));
  ctx.bezierCurveTo(px(10), py(64), px(4), py(38), px(13), py(19));
  ctx.bezierCurveTo(px(22), py(5), px(41), py(7), px(50), py(23));
  ctx.bezierCurveTo(px(59), py(7), px(78), py(5), px(87), py(19));
  ctx.bezierCurveTo(px(96), py(38), px(90), py(64), px(50), py(91));
  ctx.closePath();
}

function traceSlotArchPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  scale: number
) {
  const topRx = w / 2;
  const topRy = Math.min(h * 0.5, w / 2);
  const botR = Math.min(12 * scale, w / 4, h / 4);
  ctx.beginPath();
  ctx.moveTo(x, y + topRy);
  ctx.ellipse(x + topRx, y + topRy, topRx, topRy, 0, Math.PI, 0, false);
  ctx.lineTo(x + w, y + h - botR);
  ctx.arcTo(x + w, y + h, x + w - botR, y + h, botR);
  ctx.lineTo(x + botR, y + h);
  ctx.arcTo(x, y + h, x, y + h - botR, botR);
  ctx.closePath();
}

function traceSlotCirclePath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number
) {
  ctx.beginPath();
  ctx.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, Math.PI * 2);
  ctx.closePath();
}

function drawFramePattern(
  ctx: CanvasRenderingContext2D,
  theme: FrameTheme,
  width: number,
  height: number,
  scale: number
) {
  if (theme.gradientColors) {
    const rad = ((theme.gradientAngle ?? 145) * Math.PI) / 180;
    const dx = Math.cos(rad) * width * 0.5;
    const dy = Math.sin(rad) * height * 0.5;
    const grad = ctx.createLinearGradient(
      width * 0.5 - dx,
      height * 0.5 - dy,
      width * 0.5 + dx,
      height * 0.5 + dy
    );
    grad.addColorStop(0, theme.gradientColors[0]);
    grad.addColorStop(1, theme.gradientColors[1]);
    ctx.fillStyle = grad;
  } else {
    ctx.fillStyle = theme.bgColor;
  }
  ctx.fillRect(0, 0, width, height);
  drawPatternOnCanvas(
    ctx,
    theme.patternType,
    theme.patternColor,
    theme.accentColor || theme.photoBorderColor,
    0,
    0,
    width,
    height,
    scale
  );
}

function getFontFamily(style: CaptionFontStyle): string {
  if (style === 'serif') return 'italic 600 "Playfair Display", Georgia, serif';
  if (style === 'mono') return '"JetBrains Mono", monospace';
  return '"Caveat", cursive';
}

export async function renderStripToDataUrl({
  template,
  theme,
  cornerStyle,
  slotShapeOverride = 'auto',
  polaroidFinish = 'none',
  filter,
  photoBg = null,
  bgShape = 'none',
  photos,
  caption,
  captionFont,
  showDate,
  stickers,
  doodles,
  textOverlays,
  softGlow = 0,
  vignette = 0,
  filmGrain = false,
  lightLeak = false,
  sparkleDust = false,
  showFrameNumbers = false,
  dateFormat = 'full',
  scale = 2.4,
}: RenderStripOptions): Promise<string> {
  const width = Math.round(template.canvasWidth * scale);
  const height = Math.round(template.canvasHeight * scale);

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable');

  const outerRadius =
    cornerStyle === 'classic' || cornerStyle === 'film' ? 4 * scale : 18 * scale;
  ctx.save();
  drawRoundedRectPath(ctx, 0, 0, width, height, outerRadius);
  ctx.clip();

  // 1. Background & Pattern
  drawFramePattern(ctx, theme, width, height, scale);

  // Scallop / stitched decorative inner border
  if (cornerStyle === 'scallop') {
    ctx.save();
    ctx.strokeStyle = theme.textColor;
    ctx.globalAlpha = 0.22;
    ctx.lineWidth = 2 * scale;
    ctx.setLineDash([6 * scale, 6 * scale]);
    drawRoundedRectPath(
      ctx,
      10 * scale,
      10 * scale,
      width - 20 * scale,
      height - 20 * scale,
      12 * scale
    );
    ctx.stroke();
    ctx.restore();
  }

  // Film sprocket holes along left & right edges
  if (cornerStyle === 'film') {
    ctx.save();
    ctx.fillStyle = theme.textColor;
    ctx.globalAlpha = 0.2;
    const holeW = 8 * scale;
    const holeH = 12 * scale;
    const step = 28 * scale;
    for (let y = 14 * scale; y < height - 14 * scale; y += step) {
      drawRoundedRectPath(ctx, 7 * scale, y, holeW, holeH, 2 * scale);
      ctx.fill();
      drawRoundedRectPath(ctx, width - 15 * scale, y, holeW, holeH, 2 * scale);
      ctx.fill();
    }
    ctx.restore();
  }

  // 2. Photo Slots
  const slotRadius =
    cornerStyle === 'classic' || cornerStyle === 'film'
      ? 2 * scale
      : cornerStyle === 'scallop'
        ? 16 * scale
        : 12 * scale;

  const resolvedSlotShape =
    slotShapeOverride && slotShapeOverride !== 'auto'
      ? slotShapeOverride
      : template.slotShape ?? 'rect';
  const isHeartSlot = resolvedSlotShape === 'heart';

  const traceSlotShape = (sx: number, sy: number, sw: number, sh: number) => {
    if (resolvedSlotShape === 'heart') {
      traceSlotHeartPath(ctx, sx, sy, sw, sh);
    } else if (resolvedSlotShape === 'circle') {
      traceSlotCirclePath(ctx, sx, sy, sw, sh);
    } else if (resolvedSlotShape === 'arch') {
      traceSlotArchPath(ctx, sx, sy, sw, sh, scale);
    } else {
      drawRoundedRectPath(ctx, sx, sy, sw, sh, slotRadius);
    }
  };

  for (let i = 0; i < template.slots.length; i++) {
    const slot = template.slots[i];
    const sx = slot.x * scale;
    const sy = slot.y * scale;
    const sw = slot.width * scale;
    const sh = slot.height * scale;

    ctx.save();
    traceSlotShape(sx, sy, sw, sh);
    ctx.clip();

    const photoSrc = photos[i];
    if (photoSrc) {
      try {
        const img = await loadImageElement(photoSrc);
        drawPhotoSlotWithBackdrop(
          ctx,
          img,
          sx,
          sy,
          sw,
          sh,
          filter,
          softGlow,
          photoBg,
          bgShape,
          scale,
          vignette,
          filmGrain,
          lightLeak,
          sparkleDust
        );
      } catch {
        ctx.fillStyle = '#EFE6E1';
        ctx.fillRect(sx, sy, sw, sh);
      }
    } else {
      ctx.fillStyle = '#EFE6E1';
      ctx.fillRect(sx, sy, sw, sh);
    }

    if (polaroidFinish !== 'none') {
      if (polaroidFinish === 'glossy') {
        const glossGrad = ctx.createLinearGradient(sx, sy, sx + sw, sy + sh);
        glossGrad.addColorStop(0, 'rgba(255,255,255,0.28)');
        glossGrad.addColorStop(0.28, 'rgba(255,255,255,0.06)');
        glossGrad.addColorStop(0.48, 'rgba(255,255,255,0)');
        glossGrad.addColorStop(1, 'rgba(255,255,255,0.12)');
        ctx.fillStyle = glossGrad;
        ctx.fillRect(sx, sy, sw, sh);
      } else if (polaroidFinish === 'vintage') {
        ctx.save();
        ctx.globalCompositeOperation = 'multiply';
        const vintGrad = ctx.createRadialGradient(
          sx + sw / 2,
          sy + sh / 2,
          Math.min(sw, sh) * 0.25,
          sx + sw / 2,
          sy + sh / 2,
          Math.max(sw, sh) * 0.72
        );
        vintGrad.addColorStop(0, 'rgba(251,233,204,0.92)');
        vintGrad.addColorStop(1, 'rgba(180,136,98,0.84)');
        ctx.fillStyle = vintGrad;
        ctx.fillRect(sx, sy, sw, sh);
        ctx.restore();
      }

      // Recessed instant pocket shadow inside top/left edges
      const topBevel = ctx.createLinearGradient(sx, sy, sx, sy + 12 * scale);
      topBevel.addColorStop(0, 'rgba(35,25,27,0.22)');
      topBevel.addColorStop(1, 'rgba(35,25,27,0)');
      ctx.fillStyle = topBevel;
      ctx.fillRect(sx, sy, sw, 12 * scale);
    }

    ctx.restore();

    ctx.save();
    traceSlotShape(sx, sy, sw, sh);
    ctx.strokeStyle = theme.photoBorderColor;
    ctx.lineWidth = (isHeartSlot ? 2.4 : 2) * scale;
    ctx.stroke();
    ctx.restore();

    if (showFrameNumbers && photoSrc && !isHeartSlot && resolvedSlotShape !== 'circle') {
      ctx.save();
      const badgeText = `0${i + 1} ♥`;
      const badgeFontSize = Math.round(9.5 * scale);
      ctx.font = `600 ${badgeFontSize}px "JetBrains Mono", monospace`;
      const tw = ctx.measureText(badgeText).width;
      const bw = tw + 10 * scale;
      const bh = 16 * scale;
      const bx = sx + 8 * scale;
      const by = sy + sh - bh - 8 * scale;
      drawRoundedRectPath(ctx, bx, by, bw, bh, 5 * scale);
      ctx.fillStyle = 'rgba(35, 25, 27, 0.56)';
      ctx.fill();
      ctx.fillStyle = '#FFFDF9';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(badgeText, bx + bw / 2, by + bh / 2 + 0.5 * scale);
      ctx.restore();
    }
  }

  // 3. Footer Caption & Date
  const footerCenterX = width / 2;
  const footerY = template.footerY * scale;

  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const trimmedCaption = caption.trim();
  if (trimmedCaption) {
    ctx.fillStyle = theme.textColor;
    const fontSize = Math.round(22 * scale);
    ctx.font = `600 ${fontSize}px ${getFontFamily(captionFont)}`;
    ctx.fillText(
      trimmedCaption,
      footerCenterX,
      footerY - (showDate ? 8 * scale : 0),
      width - 48 * scale
    );
  }

  if (showDate) {
    ctx.fillStyle = theme.subtleTextColor;
    const dateFontSize = Math.round(11.5 * scale);
    ctx.font = `500 ${dateFontSize}px "JetBrains Mono", monospace`;
    ctx.fillText(
      formatBoothDateStamp(dateFormat),
      footerCenterX,
      footerY + (trimmedCaption ? 16 * scale : 0)
    );
  }
  ctx.restore();

  // 4. Freehand Doodles
  for (const stroke of doodles) {
    if (stroke.points.length === 0) continue;
    ctx.save();
    ctx.strokeStyle = stroke.color;
    ctx.fillStyle = stroke.color;
    ctx.lineWidth = stroke.widthRatio * width;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (stroke.points.length === 1) {
      ctx.beginPath();
      ctx.arc(
        stroke.points[0].x * width,
        stroke.points[0].y * height,
        (stroke.widthRatio * width) / 2,
        0,
        Math.PI * 2
      );
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.moveTo(stroke.points[0].x * width, stroke.points[0].y * height);
      for (let i = 1; i < stroke.points.length - 1; i++) {
        const midX = ((stroke.points[i].x + stroke.points[i + 1].x) / 2) * width;
        const midY = ((stroke.points[i].y + stroke.points[i + 1].y) / 2) * height;
        ctx.quadraticCurveTo(
          stroke.points[i].x * width,
          stroke.points[i].y * height,
          midX,
          midY
        );
      }
      const last = stroke.points[stroke.points.length - 1];
      ctx.lineTo(last.x * width, last.y * height);
      ctx.stroke();
    }
    ctx.restore();
  }

  // 5. Placed Stickers
  for (const item of stickers) {
    const def = STICKER_LIBRARY.find((s) => s.id === item.stickerId);
    if (!def) continue;
    const svgMarkup = buildStickerSvgMarkup(def);
    const dataUri = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgMarkup)}`;
    try {
      const stickerImg = await loadImageElement(dataUri);
      const [, , vbW, vbH] = def.viewBox.split(' ').map(Number);
      const aspect = vbW && vbH ? vbH / vbW : 1;
      const drawW = item.scale * width;
      const drawH = drawW * aspect;

      ctx.save();
      ctx.translate(item.x * width, item.y * height);
      ctx.rotate((item.rotation * Math.PI) / 180);
      if (item.flipX) {
        ctx.scale(-1, 1);
      }
      ctx.drawImage(stickerImg, -drawW / 2, -drawH / 2, drawW, drawH);
      ctx.restore();
    } catch {
      // Skip sticker if SVG failed to decode
    }
  }

  // 6. Custom Text Overlays
  for (const overlay of textOverlays) {
    if (!overlay.text.trim()) continue;
    ctx.save();
    ctx.translate(overlay.x * width, overlay.y * height);
    ctx.rotate((overlay.rotation * Math.PI) / 180);
    const fontSize = Math.round(overlay.sizeRatio * width);
    ctx.font = `600 ${fontSize}px ${getFontFamily(overlay.fontStyle)}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const badgeStyle = overlay.badgeStyle ?? 'outline';

    if (badgeStyle === 'pill' || badgeStyle === 'cream') {
      const metrics = ctx.measureText(overlay.text);
      const padX = fontSize * (badgeStyle === 'pill' ? 0.65 : 0.55);
      const padY = fontSize * 0.34;
      const bw = metrics.width + padX * 2;
      const bh = fontSize + padY * 2;
      const r = badgeStyle === 'pill' ? bh / 2 : fontSize * 0.42;
      drawRoundedRectPath(ctx, -bw / 2, -bh / 2, bw, bh, r);
      ctx.fillStyle =
        badgeStyle === 'pill' ? overlay.color : 'rgba(255, 253, 249, 0.96)';
      ctx.fill();
      ctx.lineWidth = Math.max(1.5, scale * 1.4);
      ctx.strokeStyle =
        badgeStyle === 'pill' ? 'rgba(255,253,249,0.75)' : '#E8DFD8';
      ctx.stroke();
      ctx.fillStyle = badgeStyle === 'pill' ? '#FFFDF9' : overlay.color;
      ctx.fillText(overlay.text, 0, 1);
    } else {
      ctx.lineJoin = 'round';
      ctx.lineWidth = Math.max(3, fontSize * 0.16);
      ctx.strokeStyle = 'rgba(255, 253, 249, 0.92)';
      ctx.strokeText(overlay.text, 0, 0);
      ctx.fillStyle = overlay.color;
      ctx.fillText(overlay.text, 0, 0);
    }
    ctx.restore();
  }

  ctx.restore();
  return canvas.toDataURL('image/png');
}

export async function renderDoubleSheetToDataUrl(
  options: RenderStripOptions
): Promise<string> {
  const singleDataUrl = await renderStripToDataUrl({
    ...options,
    scale: options.scale ?? 1.8,
  });
  const stripImg = await loadImageElement(singleDataUrl);
  const sw = stripImg.naturalWidth;
  const sh = stripImg.naturalHeight;
  const margin = Math.round(sw * 0.08);
  const gap = Math.round(sw * 0.09);

  const canvas = document.createElement('canvas');
  canvas.width = margin * 2 + sw * 2 + gap;
  canvas.height = margin * 2 + sh;
  const ctx = canvas.getContext('2d');
  if (!ctx) return singleDataUrl;

  ctx.fillStyle = '#FCF9F7';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle crop-ready shadow behind each strip
  ctx.save();
  ctx.shadowColor = 'rgba(35, 25, 27, 0.14)';
  ctx.shadowBlur = Math.round(sw * 0.035);
  ctx.shadowOffsetY = Math.round(sw * 0.012);
  ctx.drawImage(stripImg, margin, margin, sw, sh);
  ctx.drawImage(stripImg, margin + sw + gap, margin, sw, sh);
  ctx.restore();

  // Center dashed cut guide line between the two keepsake strips
  const cutX = margin + sw + gap / 2;
  ctx.save();
  ctx.strokeStyle = '#C9B8AF';
  ctx.lineWidth = Math.max(2, Math.round(sw * 0.004));
  ctx.setLineDash([Math.round(sw * 0.024), Math.round(sw * 0.02)]);
  ctx.beginPath();
  ctx.moveTo(cutX, Math.round(margin * 0.45));
  ctx.lineTo(cutX, canvas.height - Math.round(margin * 0.45));
  ctx.stroke();
  ctx.restore();

  return canvas.toDataURL('image/png');
}

export async function renderStoryWallpaperToDataUrl(
  options: RenderStripOptions
): Promise<string> {
  const stripDataUrl = await renderStripToDataUrl({
    ...options,
    scale: options.scale ?? 2.2,
  });
  const stripImg = await loadImageElement(stripDataUrl);

  const w = 1080;
  const h = 1920;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return stripDataUrl;

  if (options.photoBg) {
    drawPhotoBackgroundOnCanvas(ctx, options.photoBg, 0, 0, w, h, 2.2);
  } else {
    drawFramePattern(ctx, options.theme, w, h, 2.2);
  }

  // Dreamy vanilla-cream, blush & buttercream wash so the centered strip stands out cleanly
  const veil = ctx.createLinearGradient(0, 0, w, h);
  veil.addColorStop(0, 'rgba(255, 248, 239, 0.42)');
  veil.addColorStop(0.5, 'rgba(245, 220, 226, 0.24)');
  veil.addColorStop(1, 'rgba(245, 229, 185, 0.34)');
  ctx.fillStyle = veil;
  ctx.fillRect(0, 0, w, h);

  const topGlow = ctx.createRadialGradient(w * 0.25, h * 0.18, 20, w * 0.25, h * 0.18, 520);
  topGlow.addColorStop(0, 'rgba(255, 248, 239, 0.5)');
  topGlow.addColorStop(1, 'rgba(255, 248, 239, 0)');
  ctx.fillStyle = topGlow;
  ctx.fillRect(0, 0, w, h);

  // Subtle top brand logo label
  ctx.save();
  ctx.textAlign = 'center';
  ctx.fillStyle = options.theme.textColor || '#53363D';
  ctx.globalAlpha = 0.85;
  ctx.font = '700 30px "Playfair Display", Georgia, serif';
  ctx.fillText('KISS & CAPTURE', w / 2, 114);
  ctx.globalAlpha = 0.72;
  ctx.font = '600 28px "Caveat", cursive';
  ctx.fillStyle = '#C84B63';
  ctx.fillText('Love at first flash.', w / 2, 152);
  ctx.restore();

  // Center the decorated strip cleanly within Story safe zones
  const maxStripW = w - 160;
  const maxStripH = h - 440;
  const ratio = Math.min(
    maxStripW / stripImg.naturalWidth,
    maxStripH / stripImg.naturalHeight
  );
  const drawW = stripImg.naturalWidth * ratio;
  const drawH = stripImg.naturalHeight * ratio;
  const drawX = (w - drawW) / 2;
  const drawY = (h - drawH) / 2 + 8;

  ctx.save();
  ctx.shadowColor = 'rgba(83, 54, 61, 0.22)';
  ctx.shadowBlur = 46;
  ctx.shadowOffsetY = 18;
  ctx.drawImage(stripImg, drawX, drawY, drawW, drawH);
  ctx.restore();

  // Subtle footer caption / credit
  ctx.save();
  ctx.textAlign = 'center';
  ctx.fillStyle = options.theme.textColor || '#53363D';
  ctx.globalAlpha = 0.82;
  ctx.font = '600 32px "Playfair Display", Georgia, serif';
  ctx.fillText(
    options.caption.trim() || options.template.name,
    w / 2,
    h - 126,
    w - 160
  );
  ctx.globalAlpha = 0.6;
  ctx.font = '500 21px "DM Sans", sans-serif';
  ctx.fillText('Created by summikaz', w / 2, h - 84);
  ctx.restore();

  return canvas.toDataURL('image/png');
}

export function triggerPngDownload(dataUrl: string, filename: string) {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export async function copyPngDataUrlToClipboard(dataUrl: string): Promise<boolean> {
  if (
    typeof navigator === 'undefined' ||
    !navigator.clipboard ||
    typeof ClipboardItem === 'undefined'
  ) {
    return false;
  }
  try {
    const res = await fetch(dataUrl);
    const blob = await res.blob();
    await navigator.clipboard.write([
      new ClipboardItem({ 'image/png': blob }),
    ]);
    return true;
  } catch {
    return false;
  }
}
