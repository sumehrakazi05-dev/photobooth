import React from 'react';
import { StickerDefinition } from '../types/photobooth';

export { STICKER_LIBRARY } from '../data/stickers';

export function buildStickerSvgMarkup(sticker: StickerDefinition): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${sticker.viewBox}">${sticker.svgInner}</svg>`;
}

export const StickerSvg: React.FC<{
  sticker: StickerDefinition;
  className?: string;
}> = ({ sticker, className = 'w-full h-full' }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={sticker.viewBox}
      className={className}
      aria-label={sticker.label}
      dangerouslySetInnerHTML={{ __html: sticker.svgInner }}
    />
  );
};
