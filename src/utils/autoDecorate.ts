import { STICKER_LIBRARY } from '../data/stickers';
import { BoothTemplate, PlacedSticker } from '../types/photobooth';

export function buildAutoDecorations(template: BoothTemplate): PlacedSticker[] {
  const lilies = STICKER_LIBRARY.filter(
    (s) => s.category === 'sky' && s.label.toLowerCase().includes('lily')
  );
  const bows = STICKER_LIBRARY.filter(
    (s) => s.category === 'hearts' && s.label.toLowerCase().includes('bow')
  );
  const stamps = STICKER_LIBRARY.filter((s) => s.category === 'stamps');
  const critters = STICKER_LIBRARY.filter((s) => s.category === 'animals');

  const pick = <T,>(arr: T[], idx: number): T | undefined =>
    arr.length ? arr[Math.floor(Math.random() * arr.length) % arr.length] ?? arr[idx % arr.length] : undefined;

  const lilyA = pick(lilies, 0);
  const lilyB = pick(lilies, 3);
  const bowA = pick(bows, 1);
  const bowB = pick(bows, 5);
  const stampA = pick(stamps, 2);
  const critterA = pick(critters, 0);

  const candidates: Array<{
    def: (typeof STICKER_LIBRARY)[number] | undefined;
    x: number;
    y: number;
    scale: number;
    rotation: number;
  }> = [
    { def: bowA, x: 0.14, y: 0.08, scale: 0.18, rotation: -14 },
    { def: lilyA, x: 0.87, y: 0.11, scale: 0.19, rotation: 16 },
    { def: lilyB, x: 0.12, y: 0.52, scale: 0.17, rotation: -12 },
    { def: bowB, x: 0.88, y: 0.48, scale: 0.18, rotation: 14 },
    { def: critterA, x: 0.15, y: 0.84, scale: 0.17, rotation: -8 },
    { def: stampA, x: 0.78, y: 0.88, scale: 0.24, rotation: -6 },
  ];

  // Adjust placement slightly for landscape/wide templates
  const isWide = template.canvasWidth >= template.canvasHeight;
  const now = Date.now();

  return candidates
    .filter((c): c is typeof c & { def: NonNullable<typeof c.def> } => Boolean(c.def))
    .map((c, i) => ({
      uid: `auto-${now}-${i}-${Math.random().toString(36).slice(2, 6)}`,
      stickerId: c.def.id,
      x: isWide ? Math.min(0.93, Math.max(0.07, c.x)) : c.x,
      y: isWide && i === 5 ? 0.91 : c.y,
      scale: isWide ? c.scale * 0.78 : c.scale,
      rotation: c.rotation,
    }));
}
