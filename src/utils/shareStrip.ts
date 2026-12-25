import { copyPngDataUrlToClipboard, triggerPngDownload } from './canvasExport';

export type SharePlatform = 'instagram' | 'snapchat' | 'whatsapp' | 'native';
export type ShareFormat = 'story' | 'strip';

export interface ShareOutcome {
  platform: SharePlatform;
  status: 'shared' | 'copied' | 'downloaded';
  message: string;
  externalUrl?: string;
  externalLabel?: string;
}

function loadImg(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

/**
 * Generates an editorial, Pinterest-inspired 9:16 (1080x1920) KISS & CAPTURE Story Card
 * with proper Instagram/Snapchat UI safe zones so photos are never cropped or buried.
 */
export async function composeInstagramStoryCard(
  stripDataUrl: string,
  options?: { caption?: string; templateName?: string; dateLabel?: string }
): Promise<string> {
  try {
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      await Promise.race([
        document.fonts.ready,
        new Promise((r) => window.setTimeout(r, 900)),
      ]);
    }
  } catch {
    // Continue even if fonts API times out
  }

  const stripImg = await loadImg(stripDataUrl);

  const w = 1080;
  const h = 1920;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return stripDataUrl;

  // 1. Warm Vanilla Cream Base
  ctx.fillStyle = '#FFF8EF';
  ctx.fillRect(0, 0, w, h);

  // Soft Ambient Blush & Buttercream Watercolor Glows (calm, never busy)
  const g1 = ctx.createRadialGradient(w * 0.16, h * 0.16, 40, w * 0.16, h * 0.16, 620);
  g1.addColorStop(0, 'rgba(245, 220, 226, 0.72)');
  g1.addColorStop(1, 'rgba(245, 220, 226, 0)');
  ctx.fillStyle = g1;
  ctx.fillRect(0, 0, w, h);

  const g2 = ctx.createRadialGradient(w * 0.88, h * 0.82, 30, w * 0.88, h * 0.82, 580);
  g2.addColorStop(0, 'rgba(245, 229, 185, 0.52)');
  g2.addColorStop(1, 'rgba(245, 229, 185, 0)');
  ctx.fillStyle = g2;
  ctx.fillRect(0, 0, w, h);

  const g3 = ctx.createRadialGradient(w * 0.82, h * 0.24, 20, w * 0.82, h * 0.24, 420);
  g3.addColorStop(0, 'rgba(234, 181, 193, 0.3)');
  g3.addColorStop(1, 'rgba(234, 181, 193, 0)');
  ctx.fillStyle = g3;
  ctx.fillRect(0, 0, w, h);

  // Subtle fine paper grain dots
  ctx.save();
  ctx.fillStyle = 'rgba(83, 54, 61, 0.035)';
  for (let y = 32; y < h; y += 38) {
    for (let x = ((y / 38) % 2) * 19 + 16; x < w; x += 38) {
      ctx.fillRect(x, y, 2, 2);
    }
  }
  ctx.restore();

  // Delicate editorial double hairline border inset safely
  ctx.save();
  ctx.strokeStyle = 'rgba(200, 75, 99, 0.16)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(54, 128, w - 108, h - 256, 36);
  ctx.stroke();
  ctx.restore();

  // Minimal 4-point sparkle accents in corners
  const drawSparkle = (cx: number, cy: number, r: number, color: string) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.quadraticCurveTo(0, 0, r, 0);
    ctx.quadraticCurveTo(0, 0, 0, r);
    ctx.quadraticCurveTo(0, 0, -r, 0);
    ctx.quadraticCurveTo(0, 0, 0, -r);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };
  drawSparkle(116, 224, 18, 'rgba(200, 75, 99, 0.38)');
  drawSparkle(w - 118, 250, 14, 'rgba(200, 75, 99, 0.28)');
  drawSparkle(128, h - 246, 14, 'rgba(200, 75, 99, 0.28)');
  drawSparkle(w - 118, h - 224, 20, 'rgba(200, 75, 99, 0.35)');

  // 2. Top Brand Header — strictly inside Instagram Story safe zone (below top UI chrome)
  ctx.save();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#53363D';
  ctx.font = '700 44px "Playfair Display", Georgia, serif';
  ctx.fillText('KISS & CAPTURE', w / 2, 228);

  ctx.fillStyle = '#C84B63';
  ctx.font = '600 42px "Caveat", cursive';
  ctx.fillText('Love at first flash.', w / 2, 282);
  ctx.restore();

  // 3. Hero Photo Strip Card (large, centered, crisp white/cream mat, realistic paper shadow)
  const maxW = 790;
  const maxH = 1170;
  const ratio = Math.min(maxW / stripImg.naturalWidth, maxH / stripImg.naturalHeight);
  const drawW = stripImg.naturalWidth * ratio;
  const drawH = stripImg.naturalHeight * ratio;
  const centerX = w / 2;
  const centerY = h / 2 + 12;

  ctx.save();
  ctx.translate(centerX, centerY);
  ctx.rotate((-1.4 * Math.PI) / 180);

  // Soft realistic gallery shadow beneath photo strip
  ctx.save();
  ctx.shadowColor = 'rgba(83, 54, 61, 0.22)';
  ctx.shadowBlur = 54;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 24;
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.roundRect(-drawW / 2 - 14, -drawH / 2 - 14, drawW + 28, drawH + 28, 22);
  ctx.fill();
  ctx.restore();

  // Crisp subtle paper rim around mat
  ctx.strokeStyle = 'rgba(232, 197, 204, 0.75)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(-drawW / 2 - 14, -drawH / 2 - 14, drawW + 28, drawH + 28, 22);
  ctx.stroke();

  // Draw the photo strip cleanly clipped inside soft rounded corners
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(-drawW / 2, -drawH / 2, drawW, drawH, 14);
  ctx.clip();
  ctx.drawImage(stripImg, -drawW / 2, -drawH / 2, drawW, drawH);
  ctx.restore();

  // Pink Gingham Washi Tape Piece holding the top center of the strip
  const tapeW = 210;
  const tapeH = 44;
  const tapeY = -drawH / 2 - 34;
  ctx.save();
  ctx.translate(0, tapeY + tapeH / 2);
  ctx.rotate((1.8 * Math.PI) / 180);
  ctx.globalAlpha = 0.92;
  ctx.shadowColor = 'rgba(83, 54, 61, 0.14)';
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 4;
  ctx.fillStyle = '#F5DCE2';
  ctx.fillRect(-tapeW / 2, -tapeH / 2, tapeW, tapeH);
  ctx.shadowColor = 'transparent';
  ctx.fillStyle = 'rgba(234, 181, 193, 0.85)';
  for (let tx = -tapeW / 2; tx < tapeW / 2; tx += 22) {
    ctx.fillRect(tx, -tapeH / 2, 11, tapeH);
  }
  ctx.fillStyle = 'rgba(200, 75, 99, 0.18)';
  ctx.fillRect(-tapeW / 2, -tapeH / 2, tapeW, 3);
  ctx.fillRect(-tapeW / 2, tapeH / 2 - 3, tapeW, 3);
  ctx.restore();

  ctx.restore();

  // 4. Footer Caption & Date — strictly inside Instagram Story safe zone (above reply bar)
  const dateText =
    options?.dateLabel ||
    new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  const footerCaption = (options?.caption || options?.templateName || '').trim();

  ctx.save();
  ctx.textAlign = 'center';
  if (footerCaption) {
    ctx.fillStyle = '#53363D';
    ctx.font = 'italic 600 36px "Playfair Display", Georgia, serif';
    ctx.fillText(footerCaption, w / 2, h - 246, w - 180);
  }
  ctx.fillStyle = '#916C75';
  ctx.font = '500 24px "DM Sans", system-ui, sans-serif';
  ctx.fillText(`${dateText}  ·  Created by summikaz`, w / 2, h - 196);
  ctx.restore();

  return canvas.toDataURL('image/png');
}

async function dataUrlToPngFile(dataUrl: string, filename: string): Promise<File> {
  const res = await fetch(dataUrl);
  const blob = await res.blob();
  return new File([blob], filename, { type: 'image/png' });
}

function getPlatformMeta(platform: SharePlatform, caption: string, format: ShareFormat) {
  const shareText = encodeURIComponent(
    caption
      ? `${caption} — Made with KISS & CAPTURE`
      : 'Love at first flash! Check out my strip from KISS & CAPTURE 💋'
  );
  const kind = format === 'story' ? '9:16 Story card' : 'photo strip';

  if (platform === 'instagram') {
    return {
      label: 'Instagram',
      externalUrl: 'https://www.instagram.com/',
      externalLabel: 'Open Instagram',
      copiedMsg: `Your ${kind} is copied! Open Instagram Stories and paste or upload from Photos.`,
      downloadedMsg: `Your ${kind} PNG is saved! Upload it directly to Instagram Stories.`,
    };
  }
  if (platform === 'snapchat') {
    return {
      label: 'Snapchat',
      externalUrl: 'https://web.snapchat.com/',
      externalLabel: 'Open Snapchat',
      copiedMsg: `Your ${kind} is copied! Paste into Snapchat or share from Camera Roll.`,
      downloadedMsg: `Your ${kind} PNG is saved! Share it straight onto your Snapchat Story.`,
    };
  }
  if (platform === 'whatsapp') {
    return {
      label: 'WhatsApp',
      externalUrl: `https://web.whatsapp.com/send?text=${shareText}`,
      externalLabel: 'Open WhatsApp',
      copiedMsg: `Your ${kind} is copied! Paste directly into any WhatsApp chat or Status.`,
      downloadedMsg: `Your ${kind} PNG is saved! Attach it directly in WhatsApp.`,
    };
  }
  return {
    label: 'Share',
    externalUrl: undefined,
    externalLabel: undefined,
    copiedMsg: `Your ${kind} PNG is copied — ready to paste anywhere.`,
    downloadedMsg: `Your ${kind} PNG is saved to your device.`,
  };
}

export async function shareStripToPlatform(
  platform: SharePlatform,
  dataUrl: string,
  templateName: string,
  caption = '',
  format: ShareFormat = 'story'
): Promise<ShareOutcome> {
  // Always compose a crisp 9:16 Story card when sharing in Story mode (fixes ugly IG crops!)
  const exportUrl =
    format === 'story'
      ? await composeInstagramStoryCard(dataUrl, { caption, templateName })
      : dataUrl;

  const filename =
    format === 'story'
      ? `kiss-and-capture-story-${Date.now()}.png`
      : `kiss-and-capture-${Date.now()}.png`;
  const meta = getPlatformMeta(platform, caption, format);

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      const file = await dataUrlToPngFile(exportUrl, filename);
      const shareData: ShareData = {
        title: `KISS & CAPTURE · ${templateName}`,
        text: caption || 'Love at first flash! 💋',
        files: [file],
      };
      if (!navigator.canShare || navigator.canShare({ files: [file] })) {
        await navigator.share(shareData);
        return {
          platform,
          status: 'shared',
          message: `Shared ${format === 'story' ? 'Story card' : 'strip'} via ${meta.label}!`,
        };
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return {
          platform,
          status: 'shared',
          message: 'Share cancelled.',
        };
      }
    }
  }

  const copied = await copyPngDataUrlToClipboard(exportUrl);
  if (copied) {
    return {
      platform,
      status: 'copied',
      message: meta.copiedMsg,
      externalUrl: meta.externalUrl,
      externalLabel: meta.externalLabel,
    };
  }

  triggerPngDownload(exportUrl, filename);
  return {
    platform,
    status: 'downloaded',
    message: meta.downloadedMsg,
    externalUrl: meta.externalUrl,
    externalLabel: meta.externalLabel,
  };
}
