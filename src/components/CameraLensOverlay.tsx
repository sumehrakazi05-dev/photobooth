import React from 'react';
import { CameraLensId } from '../types/photobooth';

const LENS_VIEWBOX = '0 0 800 600';

export function buildLensOverlayInnerSvg(lensId: CameraLensId): string {
  switch (lensId) {
    case 'coquette-bow':
      return `
        <g transform="translate(180, 122) rotate(-14)">
          <path d="M0 0 C-44 -34 -64 2 -48 28 C-34 48 -8 24 0 8 C8 24 34 48 48 28 C64 2 44 -34 0 0Z" fill="#FDA4AF" stroke="#FFFDF9" stroke-width="6"/>
          <path d="M-8 8 L-32 62 M8 8 L32 62" stroke="#FB7185" stroke-width="8" stroke-linecap="round"/>
          <circle cx="0" cy="4" r="10" fill="#E11D48" stroke="#FFFDF9" stroke-width="4"/>
          <circle cx="-18" cy="44" r="5" fill="#FFFDF9"/>
          <circle cx="18" cy="44" r="5" fill="#FFFDF9"/>
        </g>
        <g transform="translate(620, 122) rotate(14)">
          <path d="M0 0 C-44 -34 -64 2 -48 28 C-34 48 -8 24 0 8 C8 24 34 48 48 28 C64 2 44 -34 0 0Z" fill="#FDA4AF" stroke="#FFFDF9" stroke-width="6"/>
          <path d="M-8 8 L-32 62 M8 8 L32 62" stroke="#FB7185" stroke-width="8" stroke-linecap="round"/>
          <circle cx="0" cy="4" r="10" fill="#E11D48" stroke="#FFFDF9" stroke-width="4"/>
          <circle cx="-18" cy="44" r="5" fill="#FFFDF9"/>
          <circle cx="18" cy="44" r="5" fill="#FFFDF9"/>
        </g>
        <ellipse cx="255" cy="342" rx="44" ry="20" fill="#FDA4AF" fill-opacity="0.45"/>
        <ellipse cx="545" cy="342" rx="44" ry="20" fill="#FDA4AF" fill-opacity="0.45"/>
        <circle cx="242" cy="338" r="4" fill="#FFFDF9" opacity="0.9"/>
        <circle cx="558" cy="338" r="4" fill="#FFFDF9" opacity="0.9"/>
      `;
    case 'lily-crown':
      return `
        <g transform="translate(132, 118) rotate(-10)">
          <path d="M0 -42 C16 -14 14 10 0 22 C-14 10 -16 -14 0 -42Z" fill="#FFFDF9" stroke="#F9A8D4" stroke-width="4"/>
          <path d="M40 -14 C24 12 4 14 -6 0 C8 -16 24 -22 40 -14Z" fill="#FBCFE8" stroke="#FFFDF9" stroke-width="3.5"/>
          <path d="M-40 -14 C-24 12 -4 14 6 0 C-8 -16 -24 -22 -40 -14Z" fill="#FBCFE8" stroke="#FFFDF9" stroke-width="3.5"/>
          <path d="M26 36 C6 26 -6 10 0 -2 C16 4 28 18 26 36Z" fill="#FFFDF9" stroke="#F9A8D4" stroke-width="4"/>
          <path d="M-26 36 C-6 26 6 10 0 -2 C-16 4 -28 18 -26 36Z" fill="#FFFDF9" stroke="#F9A8D4" stroke-width="4"/>
          <circle cx="0" cy="0" r="8" fill="#FDE047"/>
        </g>
        <g transform="translate(668, 118) rotate(10)">
          <path d="M0 -42 C16 -14 14 10 0 22 C-14 10 -16 -14 0 -42Z" fill="#FFFDF9" stroke="#F9A8D4" stroke-width="4"/>
          <path d="M40 -14 C24 12 4 14 -6 0 C8 -16 24 -22 40 -14Z" fill="#FBCFE8" stroke="#FFFDF9" stroke-width="3.5"/>
          <path d="M-40 -14 C-24 12 -4 14 6 0 C-8 -16 -24 -22 -40 -14Z" fill="#FBCFE8" stroke="#FFFDF9" stroke-width="3.5"/>
          <path d="M26 36 C6 26 -6 10 0 -2 C16 4 28 18 26 36Z" fill="#FFFDF9" stroke="#F9A8D4" stroke-width="4"/>
          <path d="M-26 36 C-6 26 6 10 0 -2 C-16 4 -28 18 -26 36Z" fill="#FFFDF9" stroke="#F9A8D4" stroke-width="4"/>
          <circle cx="0" cy="0" r="8" fill="#FDE047"/>
        </g>
        <path d="M240 82 Q240 94 252 94 Q240 94 240 106 Q240 94 228 94 Q240 94 240 82Z" fill="#FDE047"/>
        <path d="M560 82 Q560 94 572 94 Q560 94 560 106 Q560 94 548 94 Q560 94 560 82Z" fill="#FDE047"/>
      `;
    case 'butterfly-glow':
      return `
        <g transform="translate(178, 146) rotate(-18)">
          <ellipse cx="-18" cy="-10" rx="22" ry="15" fill="#DDD6FE" stroke="#FFFDF9" stroke-width="4"/>
          <ellipse cx="18" cy="-10" rx="22" ry="15" fill="#DDD6FE" stroke="#FFFDF9" stroke-width="4"/>
          <ellipse cx="-14" cy="14" rx="15" ry="12" fill="#FBCFE8" stroke="#FFFDF9" stroke-width="4"/>
          <ellipse cx="14" cy="14" rx="15" ry="12" fill="#FBCFE8" stroke="#FFFDF9" stroke-width="4"/>
          <rect x="-3" y="-18" width="6" height="38" rx="3" fill="#4C1D95"/>
        </g>
        <g transform="translate(632, 168) rotate(22) scale(0.85)">
          <ellipse cx="-18" cy="-10" rx="22" ry="15" fill="#FBCFE8" stroke="#FFFDF9" stroke-width="4"/>
          <ellipse cx="18" cy="-10" rx="22" ry="15" fill="#FBCFE8" stroke="#FFFDF9" stroke-width="4"/>
          <ellipse cx="-14" cy="14" rx="15" ry="12" fill="#BAE6FD" stroke="#FFFDF9" stroke-width="4"/>
          <ellipse cx="14" cy="14" rx="15" ry="12" fill="#BAE6FD" stroke="#FFFDF9" stroke-width="4"/>
          <rect x="-3" y="-18" width="6" height="38" rx="3" fill="#4C1D95"/>
        </g>
        <circle cx="248" cy="340" r="36" fill="#F9A8D4" fill-opacity="0.32"/>
        <circle cx="552" cy="340" r="36" fill="#F9A8D4" fill-opacity="0.32"/>
      `;
    case 'bunny-ears':
      return `
        <g transform="translate(400, 118)">
          <ellipse cx="-82" cy="-22" rx="34" ry="82" transform="rotate(-14 -82 -22)" fill="#FFFDF9" stroke="#F9A8D4" stroke-width="8"/>
          <ellipse cx="-82" cy="-18" rx="16" ry="52" transform="rotate(-14 -82 -18)" fill="#FBCFE8"/>
          <ellipse cx="82" cy="-22" rx="34" ry="82" transform="rotate(14 82 -22)" fill="#FFFDF9" stroke="#F9A8D4" stroke-width="8"/>
          <ellipse cx="82" cy="-18" rx="16" ry="52" transform="rotate(14 82 -18)" fill="#FBCFE8"/>
        </g>
        <ellipse cx="265" cy="340" rx="44" ry="22" fill="#FDA4AF" fill-opacity="0.48"/>
        <ellipse cx="535" cy="340" rx="44" ry="22" fill="#FDA4AF" fill-opacity="0.48"/>
        <path d="M185 330 L235 338 M180 350 L232 350 M615 330 L565 338 M620 350 L568 350" stroke="#FFFDF9" stroke-width="5" stroke-linecap="round" opacity="0.85"/>
      `;
    case 'heart-blush':
      return `
        <ellipse cx="255" cy="336" rx="48" ry="24" fill="#FB7185" fill-opacity="0.42"/>
        <ellipse cx="545" cy="336" rx="48" ry="24" fill="#FB7185" fill-opacity="0.42"/>
        <path d="M235 128 C235 112 215 104 205 116 C195 104 175 112 175 128 C175 148 205 166 205 166 C205 166 235 148 235 128Z" fill="#FB7185" stroke="#FFFDF9" stroke-width="5"/>
        <path d="M625 128 C625 112 605 104 595 116 C585 104 565 112 565 128 C565 148 595 166 595 166 C595 166 625 148 625 128Z" fill="#FB7185" stroke="#FFFDF9" stroke-width="5"/>
        <path d="M418 76 C418 65 405 60 400 68 C395 60 382 65 382 76 C382 89 400 100 400 100 C400 100 418 89 418 76Z" fill="#FDA4AF" stroke="#FFFDF9" stroke-width="4"/>
        <path d="M130 220 C130 212 120 208 115 214 C110 208 100 212 100 220 C100 230 115 239 115 239 C115 239 130 230 130 220Z" fill="#F43F5E" stroke="#FFFDF9" stroke-width="4"/>
        <path d="M700 220 C700 212 690 208 685 214 C680 208 670 212 670 220 C670 230 685 239 685 239 C685 239 700 230 700 220Z" fill="#F43F5E" stroke="#FFFDF9" stroke-width="4"/>
      `;
    case 'bear-ears':
      return `
        <circle cx="278" cy="112" r="56" fill="#FDE6D8" stroke="#FFFDF9" stroke-width="8"/>
        <circle cx="278" cy="112" r="30" fill="#FDBA74" fill-opacity="0.7"/>
        <circle cx="522" cy="112" r="56" fill="#FDE6D8" stroke="#FFFDF9" stroke-width="8"/>
        <circle cx="522" cy="112" r="30" fill="#FDBA74" fill-opacity="0.7"/>
        <ellipse cx="260" cy="342" rx="42" ry="20" fill="#FDA4AF" fill-opacity="0.42"/>
        <ellipse cx="540" cy="342" rx="42" ry="20" fill="#FDA4AF" fill-opacity="0.42"/>
      `;
    case 'sparkle-halo':
      return `
        <path d="M210 130 C212 152 224 164 246 166 C224 168 212 180 210 202 C208 180 196 168 174 166 C196 164 208 152 210 130Z" fill="#FDE047" stroke="#FFFDF9" stroke-width="4"/>
        <path d="M590 130 C592 152 604 164 626 166 C604 168 592 180 590 202 C588 180 576 168 554 166 C576 164 588 152 590 130Z" fill="#FDE047" stroke="#FFFDF9" stroke-width="4"/>
        <path d="M400 54 L410 82 L440 82 L416 99 L425 127 L400 110 L375 127 L384 99 L360 82 L390 82Z" fill="#FCD34D" stroke="#FFFDF9" stroke-width="5" stroke-linejoin="round"/>
        <path d="M300 72 L306 88 L323 88 L309 98 L314 114 L300 104 L286 114 L291 98 L277 88 L294 88Z" fill="#F9A8D4" stroke="#FFFDF9" stroke-width="4" stroke-linejoin="round"/>
        <path d="M500 72 L506 88 L523 88 L509 98 L514 114 L500 104 L486 114 L491 98 L477 88 L494 88Z" fill="#F9A8D4" stroke="#FFFDF9" stroke-width="4" stroke-linejoin="round"/>
      `;
    case 'berry-frame':
      return `
        <rect x="18" y="18" width="764" height="564" rx="28" fill="none" stroke="#FFE4E6" stroke-width="10" stroke-dasharray="18 14"/>
        <g transform="translate(52, 54) rotate(-14)">
          <path d="M30 58 C12 58 6 34 10 20 C14 9 23 7 30 7 C37 7 46 9 50 20 C54 34 48 58 30 58Z" fill="#FB7185" stroke="#FFFDF9" stroke-width="4"/>
          <path d="M18 10 C21 2 27 1 30 6 C33 1 39 2 42 10 Z" fill="#4ADE80" stroke="#FFFDF9" stroke-width="3"/>
          <circle cx="22" cy="28" r="2" fill="#FFFBEB"/>
          <circle cx="34" cy="25" r="2" fill="#FFFBEB"/>
          <circle cx="29" cy="40" r="2" fill="#FFFBEB"/>
        </g>
        <g transform="translate(692, 52) rotate(14)">
          <path d="M30 58 C12 58 6 34 10 20 C14 9 23 7 30 7 C37 7 46 9 50 20 C54 34 48 58 30 58Z" fill="#FB7185" stroke="#FFFDF9" stroke-width="4"/>
          <path d="M18 10 C21 2 27 1 30 6 C33 1 39 2 42 10 Z" fill="#4ADE80" stroke="#FFFDF9" stroke-width="3"/>
          <circle cx="22" cy="28" r="2" fill="#FFFBEB"/>
          <circle cx="34" cy="25" r="2" fill="#FFFBEB"/>
          <circle cx="29" cy="40" r="2" fill="#FFFBEB"/>
        </g>
      `;
    case 'retro-cam': {
      const today = new Date().toLocaleDateString('en-US', {
        month: '2-digit',
        day: '2-digit',
        year: '2-digit',
      });
      return `
        <path d="M36 74 V36 H74 M726 36 H764 V74 M36 526 V564 H74 M726 564 H764 V526" fill="none" stroke="#FFFDF9" stroke-width="5" stroke-linecap="round" opacity="0.88"/>
        <circle cx="68" cy="70" r="8" fill="#F43F5E"/>
        <text x="86" y="76" font-family="JetBrains Mono, monospace" font-size="22" font-weight="600" fill="#FFFDF9" opacity="0.92">BOOTH</text>
        <text x="742" y="546" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="22" font-weight="600" fill="#FDE047" opacity="0.92">${today}</text>
      `;
    }
    case 'kitty-whiskers':
      return `
        <g transform="translate(400, 126)">
          <path d="M-138 28 L-108 -54 L-44 6 Z" fill="#FFFDF9" stroke="#F472B6" stroke-width="8" stroke-linejoin="round"/>
          <path d="M-120 14 L-102 -30 L-62 4 Z" fill="#FBCFE8"/>
          <path d="M138 28 L108 -54 L44 6 Z" fill="#FFFDF9" stroke="#F472B6" stroke-width="8" stroke-linejoin="round"/>
          <path d="M120 14 L102 -30 L62 4 Z" fill="#FBCFE8"/>
        </g>
        <ellipse cx="255" cy="340" rx="46" ry="22" fill="#FDA4AF" fill-opacity="0.46"/>
        <ellipse cx="545" cy="340" rx="46" ry="22" fill="#FDA4AF" fill-opacity="0.46"/>
        <path d="M170 326 L232 336 M166 348 L230 348 M174 368 L234 360" stroke="#FFFDF9" stroke-width="5" stroke-linecap="round" opacity="0.9"/>
        <path d="M630 326 L568 336 M634 348 L570 348 M626 368 L566 360" stroke="#FFFDF9" stroke-width="5" stroke-linecap="round" opacity="0.9"/>
      `;
    case 'angel-halo':
      return `
        <ellipse cx="400" cy="78" rx="112" ry="26" fill="none" stroke="#FDE047" stroke-width="10"/>
        <ellipse cx="400" cy="78" rx="112" ry="26" fill="none" stroke="#FFFDF9" stroke-width="4" opacity="0.9"/>
        <g opacity="0.92">
          <path d="M176 286 C112 240 88 268 122 308 C92 310 100 346 144 352 C126 368 148 390 192 370" fill="#FFFDF9" stroke="#BAE6FD" stroke-width="5" stroke-linejoin="round"/>
          <path d="M624 286 C688 240 712 268 678 308 C708 310 700 346 656 352 C674 368 652 390 608 370" fill="#FFFDF9" stroke="#BAE6FD" stroke-width="5" stroke-linejoin="round"/>
        </g>
        <ellipse cx="265" cy="342" rx="42" ry="18" fill="#FBCFE8" fill-opacity="0.45"/>
        <ellipse cx="535" cy="342" rx="42" ry="18" fill="#FBCFE8" fill-opacity="0.45"/>
      `;
    case 'cherry-blush':
      return `
        <g transform="translate(152, 128) rotate(-10)">
          <path d="M-8 14 C-4 -14 14 -32 28 -38 C24 -18 24 0 28 16" fill="none" stroke="#16A34A" stroke-width="5" stroke-linecap="round"/>
          <path d="M28 -38 C42 -40 50 -32 46 -22 C36 -20 29 -27 28 -38Z" fill="#86EFAC" stroke="#FFFDF9" stroke-width="3"/>
          <circle cx="-10" cy="22" r="18" fill="#FB7185" stroke="#FFFDF9" stroke-width="4"/>
          <circle cx="28" cy="26" r="18" fill="#E11D48" stroke="#FFFDF9" stroke-width="4"/>
          <circle cx="-15" cy="16" r="4" fill="#FFFDF9"/>
          <circle cx="23" cy="20" r="4" fill="#FFFDF9"/>
        </g>
        <g transform="translate(648, 128) rotate(10)">
          <path d="M-8 14 C-4 -14 14 -32 28 -38 C24 -18 24 0 28 16" fill="none" stroke="#16A34A" stroke-width="5" stroke-linecap="round"/>
          <path d="M28 -38 C42 -40 50 -32 46 -22 C36 -20 29 -27 28 -38Z" fill="#86EFAC" stroke="#FFFDF9" stroke-width="3"/>
          <circle cx="-10" cy="22" r="18" fill="#FB7185" stroke="#FFFDF9" stroke-width="4"/>
          <circle cx="28" cy="26" r="18" fill="#E11D48" stroke="#FFFDF9" stroke-width="4"/>
          <circle cx="-15" cy="16" r="4" fill="#FFFDF9"/>
          <circle cx="23" cy="20" r="4" fill="#FFFDF9"/>
        </g>
        <ellipse cx="255" cy="340" rx="46" ry="22" fill="#FB7185" fill-opacity="0.4"/>
        <ellipse cx="545" cy="340" rx="46" ry="22" fill="#FB7185" fill-opacity="0.4"/>
        <circle cx="242" cy="336" r="3" fill="#FFFDF9" opacity="0.9"/>
        <circle cx="266" cy="344" r="2.5" fill="#FFFDF9" opacity="0.9"/>
        <circle cx="536" cy="344" r="2.5" fill="#FFFDF9" opacity="0.9"/>
        <circle cx="558" cy="336" r="3" fill="#FFFDF9" opacity="0.9"/>
      `;
    case 'rainbow-cloud':
      return `
        <path d="M135 150 C220 40 580 40 665 150" fill="none" stroke="#FDA4AF" stroke-width="14" stroke-linecap="round" opacity="0.82"/>
        <path d="M150 156 C230 56 570 56 650 156" fill="none" stroke="#FDE68A" stroke-width="14" stroke-linecap="round" opacity="0.82"/>
        <path d="M165 162 C240 72 560 72 635 162" fill="none" stroke="#A7F3D0" stroke-width="14" stroke-linecap="round" opacity="0.82"/>
        <path d="M180 168 C250 88 550 88 620 168" fill="none" stroke="#BAE6FD" stroke-width="12" stroke-linecap="round" opacity="0.85"/>
        <path d="M84 176 H178 C190 176 198 168 198 158 C198 148 191 140 181 139 C178 126 166 118 152 118 C142 118 134 122 128 128 C122 124 115 122 108 122 C92 122 80 134 79 149 C69 150 62 158 62 167 C62 173 70 176 84 176Z" fill="#FFFDF9" stroke="#F472B6" stroke-width="4"/>
        <path d="M622 176 H716 C728 176 736 168 736 158 C736 148 729 140 719 139 C716 126 704 118 690 118 C680 118 672 122 666 128 C660 124 653 122 646 122 C630 122 618 134 617 149 C607 150 600 158 600 167 C600 173 608 176 622 176Z" fill="#FFFDF9" stroke="#F472B6" stroke-width="4"/>
      `;
    case 'clean':
    default:
      return '';
  }
}

export const CameraLensOverlay: React.FC<{ lensId: CameraLensId }> = ({ lensId }) => {
  const inner = buildLensOverlayInnerSvg(lensId);
  if (!inner) return null;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={LENS_VIEWBOX}
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 w-full h-full"
      dangerouslySetInnerHTML={{ __html: inner }}
    />
  );
};

export const LensThumbnailIcon: React.FC<{ lensId: CameraLensId }> = ({ lensId }) => {
  switch (lensId) {
    case 'clean':
      return (
        <svg viewBox="0 0 40 40" className="w-6 h-6">
          <circle cx="20" cy="20" r="11" fill="none" stroke="#6E5E61" strokeWidth="2.5" />
          <circle cx="20" cy="20" r="4" fill="#6E5E61" />
        </svg>
      );
    case 'coquette-bow':
      return (
        <svg viewBox="0 0 40 40" className="w-7 h-7">
          <path d="M20 18 C11 10 5 18 9 24 C12 29 18 24 20 20 C22 24 28 29 31 24 C35 18 29 10 20 18Z" fill="#FDA4AF" stroke="#E11D48" strokeWidth="1.8" />
          <path d="M18 20 L13 32 M22 20 L27 32" stroke="#E11D48" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="20" cy="19" r="3.2" fill="#E11D48" />
        </svg>
      );
    case 'lily-crown':
      return (
        <svg viewBox="0 0 40 40" className="w-7 h-7">
          <path d="M20 7 C24 14 23 20 20 23 C17 20 16 14 20 7Z" fill="#FFFDF9" stroke="#F472B6" strokeWidth="1.6" />
          <path d="M31 15 C27 22 21 22 19 19 C22 15 27 13 31 15Z" fill="#FBCFE8" stroke="#F472B6" strokeWidth="1.6" />
          <path d="M9 15 C13 22 19 22 21 19 C18 15 13 13 9 15Z" fill="#FBCFE8" stroke="#F472B6" strokeWidth="1.6" />
          <path d="M27 30 C21 27 18 23 20 19 C24 21 28 25 27 30Z" fill="#FFFDF9" stroke="#F472B6" strokeWidth="1.6" />
          <path d="M13 30 C19 27 22 23 20 19 C16 21 12 25 13 30Z" fill="#FFFDF9" stroke="#F472B6" strokeWidth="1.6" />
          <circle cx="20" cy="20" r="2.8" fill="#FACC15" />
        </svg>
      );
    case 'butterfly-glow':
      return (
        <svg viewBox="0 0 40 40" className="w-7 h-7">
          <ellipse cx="14" cy="16" rx="6.5" ry="5" fill="#DDD6FE" stroke="#8B5CF6" strokeWidth="1.5" />
          <ellipse cx="26" cy="16" rx="6.5" ry="5" fill="#DDD6FE" stroke="#8B5CF6" strokeWidth="1.5" />
          <ellipse cx="15" cy="24" rx="4.5" ry="4" fill="#FBCFE8" stroke="#EC4899" strokeWidth="1.5" />
          <ellipse cx="25" cy="24" rx="4.5" ry="4" fill="#FBCFE8" stroke="#EC4899" strokeWidth="1.5" />
          <rect x="18.8" y="12" width="2.4" height="16" rx="1.2" fill="#4C1D95" />
        </svg>
      );
    case 'bunny-ears':
      return (
        <svg viewBox="0 0 40 40" className="w-7 h-7">
          <ellipse cx="14" cy="18" rx="4.5" ry="12" transform="rotate(-12 14 18)" fill="#FFFDF9" stroke="#F43F5E" strokeWidth="2" />
          <ellipse cx="26" cy="18" rx="4.5" ry="12" transform="rotate(12 26 18)" fill="#FFFDF9" stroke="#F43F5E" strokeWidth="2" />
          <ellipse cx="14" cy="19" rx="2" ry="7" transform="rotate(-12 14 19)" fill="#F9A8D4" />
          <ellipse cx="26" cy="19" rx="2" ry="7" transform="rotate(12 26 19)" fill="#F9A8D4" />
        </svg>
      );
    case 'heart-blush':
      return (
        <svg viewBox="0 0 40 40" className="w-6 h-6">
          <path
            d="M20 33 C20 33 7 24 7 15 C7 10 11 7 15 7 C18 7 19.5 9 20 11 C20.5 9 22 7 25 7 C29 7 33 10 33 15 C33 24 20 33 20 33Z"
            fill="#FB7185"
            stroke="#FFFDF9"
            strokeWidth="2"
          />
        </svg>
      );
    case 'bear-ears':
      return (
        <svg viewBox="0 0 40 40" className="w-7 h-7">
          <circle cx="12" cy="14" r="6" fill="#FDE6D8" stroke="#D97706" strokeWidth="1.8" />
          <circle cx="28" cy="14" r="6" fill="#FDE6D8" stroke="#D97706" strokeWidth="1.8" />
          <circle cx="20" cy="23" r="10" fill="#FDE6D8" stroke="#D97706" strokeWidth="1.8" />
          <circle cx="17" cy="22" r="1.4" fill="#23191B" />
          <circle cx="23" cy="22" r="1.4" fill="#23191B" />
          <ellipse cx="20" cy="25" rx="2" ry="1.4" fill="#92400E" />
        </svg>
      );
    case 'sparkle-halo':
      return (
        <svg viewBox="0 0 40 40" className="w-6 h-6">
          <path
            d="M20 6 L23.5 15.5 L34 15.5 L25.5 21.5 L28.5 31.5 L20 25.5 L11.5 31.5 L14.5 21.5 L6 15.5 L16.5 15.5Z"
            fill="#FBBF24"
            stroke="#FFFDF9"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'berry-frame':
      return (
        <svg viewBox="0 0 40 40" className="w-6 h-6">
          <path d="M20 34 C12 34 9 23 11 16 C13 11 17 10 20 10 C23 10 27 11 29 16 C31 23 28 34 20 34Z" fill="#FB7185" />
          <path d="M14 12 C16 7 18 7 20 10 C22 7 24 7 26 12 Z" fill="#4ADE80" />
        </svg>
      );
    case 'retro-cam':
      return (
        <svg viewBox="0 0 40 40" className="w-6 h-6">
          <path d="M9 14 V9 H14 M26 9 H31 V14 M9 26 V31 H14 M26 31 H31 V26" fill="none" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="20" cy="20" r="3.5" fill="#E11D48" />
        </svg>
      );
    case 'kitty-whiskers':
      return (
        <svg viewBox="0 0 40 40" className="w-7 h-7">
          <path d="M9 17 L13 7 L19 13 Z" fill="#FFFDF9" stroke="#EC4899" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M31 17 L27 7 L21 13 Z" fill="#FFFDF9" stroke="#EC4899" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="20" cy="23" r="10" fill="#FFFDF9" stroke="#EC4899" strokeWidth="1.8" />
          <ellipse cx="14" cy="25" rx="2.4" ry="1.5" fill="#FDA4AF" />
          <ellipse cx="26" cy="25" rx="2.4" ry="1.5" fill="#FDA4AF" />
          <circle cx="20" cy="24" r="1.4" fill="#F43F5E" />
        </svg>
      );
    case 'angel-halo':
      return (
        <svg viewBox="0 0 40 40" className="w-7 h-7">
          <ellipse cx="20" cy="12" rx="11" ry="3.5" fill="none" stroke="#F59E0B" strokeWidth="2.4" />
          <path d="M12 22 C7 19 6 24 10 27 C7 29 9 32 14 31" fill="#FFFDF9" stroke="#7DD3FC" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M28 22 C33 19 34 24 30 27 C33 29 31 32 26 31" fill="#FFFDF9" stroke="#7DD3FC" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="20" cy="25" r="4" fill="#FBCFE8" />
        </svg>
      );
    case 'cherry-blush':
      return (
        <svg viewBox="0 0 40 40" className="w-6 h-6">
          <path d="M14 23 C15 16 19 10 24 8 C23 14 24 19 26 24" fill="none" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" />
          <circle cx="13" cy="27" r="5.5" fill="#FB7185" stroke="#E11D48" strokeWidth="1.4" />
          <circle cx="26" cy="28" r="5.5" fill="#E11D48" stroke="#9F1239" strokeWidth="1.4" />
        </svg>
      );
    case 'rainbow-cloud':
      return (
        <svg viewBox="0 0 40 40" className="w-7 h-7">
          <path d="M8 25 C8 16 13 11 20 11 C27 11 32 16 32 25" fill="none" stroke="#FB7185" strokeWidth="3" strokeLinecap="round" />
          <path d="M12 25 C12 19 15 15 20 15 C25 15 28 19 28 25" fill="none" stroke="#FDE047" strokeWidth="3" strokeLinecap="round" />
          <path d="M16 25 C16 21 18 19 20 19 C22 19 24 21 24 25" fill="none" stroke="#7DD3FC" strokeWidth="3" strokeLinecap="round" />
          <rect x="7" y="24" width="26" height="7" rx="3.5" fill="#FFFDF9" stroke="#F472B6" strokeWidth="1.4" />
        </svg>
      );
  }
};

const lensImageCache = new Map<CameraLensId, HTMLImageElement>();

function getOrLoadLensImage(lensId: CameraLensId): HTMLImageElement | null {
  if (lensId === 'clean') return null;
  const cached = lensImageCache.get(lensId);
  if (cached) return cached.complete && cached.naturalWidth > 0 ? cached : null;
  const inner = buildLensOverlayInnerSvg(lensId);
  if (!inner) return null;
  const markup = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${LENS_VIEWBOX}" preserveAspectRatio="xMidYMid slice">${inner}</svg>`;
  const uri = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(markup)}`;
  const img = new Image();
  img.src = uri;
  lensImageCache.set(lensId, img);
  return img.complete && img.naturalWidth > 0 ? img : null;
}

export function drawCameraLensSync(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  lensId: CameraLensId
): void {
  const img = getOrLoadLensImage(lensId);
  if (!img) return;
  const scale = Math.max(width / 800, height / 600);
  const dw = 800 * scale;
  const dh = 600 * scale;
  const dx = (width - dw) / 2;
  const dy = (height - dh) / 2;
  ctx.drawImage(img, dx, dy, dw, dh);
}

export async function drawCameraLensOnCanvas(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  lensId: CameraLensId
): Promise<void> {
  const inner = buildLensOverlayInnerSvg(lensId);
  if (!inner) return;
  const markup = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${LENS_VIEWBOX}" preserveAspectRatio="xMidYMid slice">${inner}</svg>`;
  const uri = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(markup)}`;

  await new Promise<void>((resolve) => {
    const img = new Image();
    img.onload = () => {
      lensImageCache.set(lensId, img);
      // Match xMidYMid slice over 800x600
      const scale = Math.max(width / 800, height / 600);
      const dw = 800 * scale;
      const dh = 600 * scale;
      const dx = (width - dw) / 2;
      const dy = (height - dh) / 2;
      ctx.drawImage(img, dx, dy, dw, dh);
      resolve();
    };
    img.onerror = () => resolve();
    img.src = uri;
  });
}
