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
import { drawPhotoSlotWithBackdrop } from './backgroundCanvas';
import { renderStripToDataUrl } from './canvasExport';

export interface SupportedVideoFormat {
  mimeType: string;
  ext: 'mp4' | 'webm';
}

export function detectSupportedVideoFormat(): SupportedVideoFormat | null {
  if (typeof window === 'undefined' || typeof MediaRecorder === 'undefined') {
    return null;
  }
  if (typeof HTMLCanvasElement === 'undefined') return null;
  const proto = HTMLCanvasElement.prototype as unknown as {
    captureStream?: (fps?: number) => MediaStream;
  };
  if (typeof proto.captureStream !== 'function') {
    return null;
  }

  const candidates: Array<SupportedVideoFormat> = [
    { mimeType: 'video/mp4;codecs=avc1.42E01E', ext: 'mp4' },
    { mimeType: 'video/mp4', ext: 'mp4' },
    { mimeType: 'video/webm;codecs=vp9', ext: 'webm' },
    { mimeType: 'video/webm;codecs=vp8', ext: 'webm' },
    { mimeType: 'video/webm', ext: 'webm' },
  ];

  for (const cand of candidates) {
    if (
      typeof MediaRecorder.isTypeSupported !== 'function' ||
      MediaRecorder.isTypeSupported(cand.mimeType)
    ) {
      return cand;
    }
  }
  return { mimeType: 'video/webm', ext: 'webm' };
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

export interface BoothMotionVideoOptions {
  template: BoothTemplate;
  theme: FrameTheme;
  cornerStyle: FrameCornerStyle;
  slotShapeOverride?: SlotShapeOverride;
  polaroidFinish?: PolaroidFinish;
  filter: PhotoFilter;
  photoBg?: PhotoBackground | null;
  bgShape?: PhotoMaskShape;
  softGlow?: number;
  vignette?: number;
  filmGrain?: boolean;
  lightLeak?: boolean;
  sparkleDust?: boolean;
  showFrameNumbers?: boolean;
  dateFormat?: DateStampFormat;
  photos: Array<string | null>;
  caption: string;
  captionFont: CaptionFontStyle;
  showDate: boolean;
  stickers: PlacedSticker[];
  doodles: DoodleStroke[];
  textOverlays: TextOverlay[];
}

export interface RenderedVideoResult {
  blobUrl: string;
  mimeType: string;
  ext: 'mp4' | 'webm';
}

export async function renderBoothMotionVideo(
  options: BoothMotionVideoOptions
): Promise<RenderedVideoResult | null> {
  const format = detectSupportedVideoFormat();
  if (!format) return null;

  const validPhotos = options.photos
    .slice(0, options.template.slotCount)
    .filter((p): p is string => Boolean(p));
  if (validPhotos.length === 0) return null;

  // Render finished strip + pre-render each filtered photo slot once for smooth 24fps playback
  const stripDataUrl = await renderStripToDataUrl({
    ...options,
    scale: 1.5,
  });
  const stripImg = await loadImg(stripDataUrl);

  const w = 720;
  const h = 960;

  const preparedSlides: HTMLCanvasElement[] = [];
  const slideW = w - 88;
  const slideH = Math.round(slideW * 0.78);

  for (const photoSrc of validPhotos) {
    const img = await loadImg(photoSrc);
    const off = document.createElement('canvas');
    off.width = slideW;
    off.height = slideH;
    const octx = off.getContext('2d');
    if (octx) {
      drawPhotoSlotWithBackdrop(
        octx,
        img,
        0,
        0,
        slideW,
        slideH,
        options.filter,
        options.softGlow ?? 0,
        options.photoBg ?? null,
        options.bgShape ?? 'none',
        1.4,
        options.vignette ?? 0,
        options.filmGrain ?? false,
        options.lightLeak ?? false,
        options.sparkleDust ?? false
      );
      preparedSlides.push(off);
    }
  }

  if (preparedSlides.length === 0) return null;

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const stream = canvas.captureStream(24);
  const chunks: BlobPart[] = [];
  let recorder: MediaRecorder;
  try {
    recorder = new MediaRecorder(stream, {
      mimeType: format.mimeType,
      videoBitsPerSecond: 2_400_000,
    });
  } catch {
    recorder = new MediaRecorder(stream);
  }

  recorder.ondataavailable = (ev) => {
    if (ev.data && ev.data.size > 0) chunks.push(ev.data);
  };

  const fps = 24;
  const framesPerSlide = 20; // ~0.83s per frame
  const stripRevealFrames = 42; // ~1.75s final strip reveal
  const totalFrames = preparedSlides.length * framesPerSlide + stripRevealFrames;

  const dateText = new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const drawFrame = (frameIdx: number) => {
    // Cozy pastel backdrop
    ctx.fillStyle = options.theme.bgColor || '#FCF9F7';
    ctx.fillRect(0, 0, w, h);

    // Subtle soft glow wash
    const bgGrad = ctx.createLinearGradient(0, 0, w, h);
    bgGrad.addColorStop(0, 'rgba(255, 241, 242, 0.45)');
    bgGrad.addColorStop(1, 'rgba(252, 249, 247, 0.2)');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    const slideZoneFrames = preparedSlides.length * framesPerSlide;

    if (frameIdx < slideZoneFrames) {
      const slideIdx = Math.floor(frameIdx / framesPerSlide);
      const localFrame = frameIdx % framesPerSlide;
      const progress = localFrame / framesPerSlide;
      const slide = preparedSlides[slideIdx];

      // Header BTS indicator
      ctx.fillStyle = options.theme.textColor || '#23191B';
      ctx.font = '600 22px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`BTS · TAKE 0${slideIdx + 1}/0${preparedSlides.length}`, 44, 68);

      ctx.textAlign = 'right';
      ctx.fillStyle = options.theme.subtleTextColor || '#6E5E61';
      ctx.fillText(dateText, w - 44, 68);

      // Polaroid / Booth card frame in center
      const cardX = 32;
      const cardY = 104;
      const cardW = w - 64;
      const cardH = slideH + 170;

      ctx.save();
      ctx.shadowColor = 'rgba(35, 25, 27, 0.16)';
      ctx.shadowBlur = 32;
      ctx.shadowOffsetY = 12;
      ctx.fillStyle = '#FFFDF9';
      ctx.beginPath();
      ctx.roundRect(cardX, cardY, cardW, cardH, 24);
      ctx.fill();
      ctx.restore();

      // Zooming photo window
      const px = 44;
      const py = 120;
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(px, py, slideW, slideH, 14);
      ctx.clip();

      const zoom = 1 + progress * 0.065;
      const dw = slideW * zoom;
      const dh = slideH * zoom;
      const dx = px - (dw - slideW) / 2;
      const dy = py - (dh - slideH) / 2;
      ctx.drawImage(slide, dx, dy, dw, dh);

      // Brief camera shutter flash fade at start of each take
      if (localFrame < 4) {
        ctx.fillStyle = `rgba(255, 255, 255, ${((4 - localFrame) / 4) * 0.68})`;
        ctx.fillRect(px, py, slideW, slideH);
      }
      ctx.restore();

      // Caption chin
      ctx.fillStyle = '#53363D';
      ctx.font = '600 30px "Playfair Display", Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(
        options.caption.trim() || 'Love at first flash ♥',
        w / 2,
        py + slideH + 74,
        cardW - 48
      );

      ctx.fillStyle = '#916C75';
      ctx.font = '500 18px "JetBrains Mono", monospace';
      ctx.fillText('KISS & CAPTURE', w / 2, py + slideH + 114);
    } else {
      // Final hero reveal of the full finished decorated photobooth strip
      const revealLocal = frameIdx - slideZoneFrames;
      const t = Math.min(1, revealLocal / 14);
      const easeOut = 1 - Math.pow(1 - t, 3);

      ctx.fillStyle = options.theme.textColor || '#53363D';
      ctx.font = '700 26px "Playfair Display", Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(options.caption.trim() || options.template.name, w / 2, 66, w - 80);

      const maxH = h - 140;
      const maxW = w - 96;
      const ratio = Math.min(maxW / stripImg.naturalWidth, maxH / stripImg.naturalHeight);
      const drawW = stripImg.naturalWidth * ratio * (0.94 + 0.06 * easeOut);
      const drawH = stripImg.naturalHeight * ratio * (0.94 + 0.06 * easeOut);
      const drawX = (w - drawW) / 2;
      const drawY = 92 + (maxH - drawH) / 2 + (1 - easeOut) * 28;

      ctx.save();
      ctx.globalAlpha = easeOut;
      ctx.shadowColor = 'rgba(35, 25, 27, 0.24)';
      ctx.shadowBlur = 34;
      ctx.shadowOffsetY = 14;
      ctx.drawImage(stripImg, drawX, drawY, drawW, drawH);
      ctx.restore();
    }
  };

  return new Promise<RenderedVideoResult | null>((resolve) => {
    recorder.onstop = () => {
      stream.getTracks().forEach((t) => t.stop());
      if (chunks.length === 0) {
        resolve(null);
        return;
      }
      const blob = new Blob(chunks, { type: recorder.mimeType || format.mimeType });
      const blobUrl = URL.createObjectURL(blob);
      const ext = (recorder.mimeType || format.mimeType).includes('mp4') ? 'mp4' : 'webm';
      resolve({
        blobUrl,
        mimeType: recorder.mimeType || format.mimeType,
        ext,
      });
    };

    recorder.onerror = () => {
      stream.getTracks().forEach((t) => t.stop());
      resolve(null);
    };

    drawFrame(0);
    recorder.start(120);

    let currentFrame = 1;
    const interval = window.setInterval(() => {
      if (currentFrame >= totalFrames) {
        window.clearInterval(interval);
        recorder.stop();
        return;
      }
      drawFrame(currentFrame);
      currentFrame += 1;
    }, Math.round(1000 / fps));
  });
}

export function triggerVideoDownload(blobUrl: string, filename: string) {
  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
