import { DEMO_SHOT_ASSETS } from '../data/presets';

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load ${src}`));
    img.src = src;
  });
}

export async function loadCroppedDemoShots(count: number): Promise<string[]> {
  const targets = DEMO_SHOT_ASSETS.slice(0, count);
  const results = await Promise.all(
    targets.map(async (asset) => {
      const img = await loadImage(asset.src);
      const canvas = document.createElement('canvas');
      const outWidth = 960;
      const outHeight = 720;
      canvas.width = outWidth;
      canvas.height = outHeight;
      const ctx = canvas.getContext('2d');
      if (!ctx) return asset.src;

      const sx = asset.crop.sx * img.naturalWidth;
      const sy = asset.crop.sy * img.naturalHeight;
      const sw = asset.crop.sw * img.naturalWidth;
      const sh = asset.crop.sh * img.naturalHeight;

      // Cover crop the source region into 4:3 output
      const scale = Math.max(outWidth / sw, outHeight / sh);
      const drawW = sw * scale;
      const drawH = sh * scale;
      const dx = (outWidth - drawW) / 2;
      const dy = (outHeight - drawH) / 2;

      ctx.drawImage(img, sx, sy, sw, sh, dx, dy, drawW, drawH);
      return canvas.toDataURL('image/jpeg', 0.92);
    })
  );
  return results;
}
