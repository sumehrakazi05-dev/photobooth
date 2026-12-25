import {
  FrameTheme,
  PhotoBackground,
  PhotoFilter,
  PhotoMaskShape,
} from '../types/photobooth';
import { drawPhotoSlotWithBackdrop } from './backgroundCanvas';

interface GifExportOptions {
  photos: Array<string | null>;
  filter: PhotoFilter;
  theme: FrameTheme;
  photoBg?: PhotoBackground | null;
  bgShape?: PhotoMaskShape;
  softGlow?: number; // 0..100
  vignette?: number; // 0..100
  filmGrain?: boolean;
  frameDelayCs?: number; // centiseconds (e.g. 55 = 550ms)
  caption?: string;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

// Build a fixed 256-color palette: 6x6x6 RGB cube (216) + 40 neutral grayscale levels
function buildPalette(): Uint8Array {
  const pal = new Uint8Array(256 * 3);
  let idx = 0;
  for (let r = 0; r < 6; r++) {
    for (let g = 0; g < 6; g++) {
      for (let b = 0; b < 6; b++) {
        pal[idx++] = r * 51;
        pal[idx++] = g * 51;
        pal[idx++] = b * 51;
      }
    }
  }
  for (let i = 0; i < 40; i++) {
    const v = Math.round((i / 39) * 255);
    pal[idx++] = v;
    pal[idx++] = v;
    pal[idx++] = v;
  }
  return pal;
}

const BAYER_2X2 = [-10, 6, 10, -6];

function quantizeFrame(rgba: Uint8ClampedArray, width: number, height: number): Uint8Array {
  const out = new Uint8Array(width * height);
  for (let y = 0; y < height; y++) {
    const rowOff = y * width;
    const by = (y & 1) << 1;
    for (let x = 0; x < width; x++) {
      const p = (rowOff + x) * 4;
      const d = BAYER_2X2[by + (x & 1)];
      const r = Math.max(0, Math.min(255, rgba[p] + d));
      const g = Math.max(0, Math.min(255, rgba[p + 1] + d));
      const b = Math.max(0, Math.min(255, rgba[p + 2] + d));

      const maxC = Math.max(r, g, b);
      const minC = Math.min(r, g, b);
      if (maxC - minC < 10) {
        const grayIdx = Math.round(((r + g + b) / 3 / 255) * 39);
        out[rowOff + x] = 216 + grayIdx;
      } else {
        const ri = Math.round((r / 255) * 5);
        const gi = Math.round((g / 255) * 5);
        const bi = Math.round((b / 255) * 5);
        out[rowOff + x] = ri * 36 + gi * 6 + bi;
      }
    }
  }
  return out;
}

function lzwEncode(indices: Uint8Array, minCodeSize = 8): number[] {
  const clearCode = 1 << minCodeSize;
  const eoiCode = clearCode + 1;
  const bytes: number[] = [];

  let bitBuf = 0;
  let bitCount = 0;
  let block: number[] = [];

  const flushBlock = () => {
    if (block.length > 0) {
      bytes.push(block.length);
      for (let i = 0; i < block.length; i++) bytes.push(block[i]);
      block = [];
    }
  };

  const writeBits = (code: number, size: number) => {
    bitBuf |= code << bitCount;
    bitCount += size;
    while (bitCount >= 8) {
      block.push(bitBuf & 0xff);
      if (block.length === 255) flushBlock();
      bitBuf >>= 8;
      bitCount -= 8;
    }
  };

  let codeSize = minCodeSize + 1;
  let nextCode = eoiCode + 1;
  const dict = new Map<number, number>();

  writeBits(clearCode, codeSize);
  let prefix = indices[0];

  for (let i = 1; i < indices.length; i++) {
    const ch = indices[i];
    const key = (prefix << 8) | ch;
    const found = dict.get(key);
    if (found !== undefined) {
      prefix = found;
    } else {
      writeBits(prefix, codeSize);
      if (nextCode === 1 << codeSize && codeSize < 12) {
        codeSize++;
      }
      if (nextCode < 4096) {
        dict.set(key, nextCode++);
      } else {
        writeBits(clearCode, codeSize);
        dict.clear();
        nextCode = eoiCode + 1;
        codeSize = minCodeSize + 1;
      }
      prefix = ch;
    }
  }

  writeBits(prefix, codeSize);
  writeBits(eoiCode, codeSize);

  if (bitCount > 0) {
    block.push(bitBuf & 0xff);
  }
  flushBlock();
  bytes.push(0); // Block terminator
  return bytes;
}

export async function renderAnimatedGifDataUrl({
  photos,
  filter,
  theme,
  photoBg = null,
  bgShape = 'none',
  softGlow = 0,
  vignette = 0,
  filmGrain = false,
  frameDelayCs = 52,
  caption = 'KISS & CAPTURE',
}: GifExportOptions): Promise<string | null> {
  const validPhotos = photos.filter((p): p is string => Boolean(p));
  if (validPhotos.length === 0) return null;

  const w = 420;
  const h = 340;
  const pad = 16;
  const imgW = w - pad * 2;
  const imgH = Math.round(imgW * 0.72); // 4:3 frame

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;

  const palette = buildPalette();
  const chunks: number[] = [];

  const pushStr = (s: string) => {
    for (let i = 0; i < s.length; i++) chunks.push(s.charCodeAt(i));
  };
  const pushU16 = (v: number) => {
    chunks.push(v & 0xff, (v >> 8) & 0xff);
  };

  // Header & Logical Screen Descriptor
  pushStr('GIF89a');
  pushU16(w);
  pushU16(h);
  chunks.push(0xf7, 0x00, 0x00);

  // Global Color Table (256 * 3)
  for (let i = 0; i < palette.length; i++) chunks.push(palette[i]);

  // NETSCAPE2.0 infinite loop extension
  chunks.push(0x21, 0xff, 11);
  pushStr('NETSCAPE2.0');
  chunks.push(3, 1, 0, 0, 0);

  for (let i = 0; i < validPhotos.length; i++) {
    const img = await loadImage(validPhotos[i]);

    // Frame background
    ctx.fillStyle = theme.bgColor;
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    ctx.beginPath();
    ctx.rect(pad, pad, imgW, imgH);
    ctx.clip();
    drawPhotoSlotWithBackdrop(
      ctx,
      img,
      pad,
      pad,
      imgW,
      imgH,
      filter,
      softGlow,
      photoBg,
      bgShape,
      1.15,
      vignette,
      filmGrain
    );
    ctx.restore();

    ctx.strokeStyle = theme.photoBorderColor;
    ctx.lineWidth = 2;
    ctx.strokeRect(pad, pad, imgW, imgH);

    // Clean footer caption + pose index
    ctx.fillStyle = theme.textColor;
    ctx.font = '600 14px "Playfair Display", Georgia, serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(caption.trim() || 'KISS & CAPTURE', pad, h - 22, imgW - 70);

    ctx.fillStyle = theme.subtleTextColor;
    ctx.font = '500 12px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText(`0${i + 1}/0${validPhotos.length}`, w - pad, h - 22);

    const imageData = ctx.getImageData(0, 0, w, h);
    const indices = quantizeFrame(imageData.data, w, h);
    const lzwBytes = lzwEncode(indices, 8);

    // Graphic Control Extension
    chunks.push(0x21, 0xf9, 0x04, 0x04);
    pushU16(frameDelayCs);
    chunks.push(0x00, 0x00);

    // Image Descriptor
    chunks.push(0x2c);
    pushU16(0);
    pushU16(0);
    pushU16(w);
    pushU16(h);
    chunks.push(0x00);
    chunks.push(0x08); // LZW min code size
    for (let b = 0; b < lzwBytes.length; b++) chunks.push(lzwBytes[b]);
  }

  chunks.push(0x3b); // Trailer

  const blob = new Blob([new Uint8Array(chunks)], { type: 'image/gif' });
  return URL.createObjectURL(blob);
}
