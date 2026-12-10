import React from 'react';
import { BookOpen, Sparkles } from 'lucide-react';

interface ScrapbookCoverProps {
  memoryCount: number;
  isOpening: boolean;
  onOpen: () => void;
}

export const ScrapbookCover: React.FC<ScrapbookCoverProps> = ({
  memoryCount,
  isOpening,
  onOpen,
}) => {
  return (
    <div className="book-stage-3d flex flex-col items-center justify-center py-4 sm:py-6">
      <div
        className={`relative w-full max-w-[460px] mx-auto select-none ${
          isOpening
            ? 'animate-scrapbook-cover-swing pointer-events-none'
            : 'animate-scrapbook-cover-enter'
        }`}
      >
        {/* Stacked Cream & Blush Paper Page Thickness Behind Cover */}
        <div
          aria-hidden="true"
          className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-r-3xl rounded-l-xl bg-gradient-to-b from-[#FFFDF9] via-[#FDE8F1] to-[#F7D7E6] border border-[#E7C8B5] shadow-md"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-r-3xl rounded-l-xl bg-[#FFF9F3] border border-[#EBD2C1]"
        />

        {/* Main Brown Leatherette & Kraft Aesthetic Hardcover */}
        <button
          type="button"
          onClick={onOpen}
          aria-label="Open keepsake scrapbook journal"
          className="group relative w-full min-h-[540px] sm:min-h-[580px] text-left rounded-r-3xl rounded-l-xl border border-[#3B2114] shadow-[0_28px_60px_-18px_rgba(67,38,25,0.52)] overflow-hidden cursor-pointer transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#F472B6]/60"
          style={{
            background:
              'linear-gradient(140deg, #7C5038 0%, #633D29 48%, #4B2C1D 100%)',
          }}
        >
          {/* Subtle Kraft / Leather Grain Overlay */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage:
                'radial-gradient(rgba(255,244,230,0.35) 1px, transparent 1px)',
              backgroundSize: '14px 14px',
            }}
          />

          {/* Warm Soft Highlight Sheen */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-transparent via-white/5 to-[#FFD8C2]/12"
          />

          {/* Left Stitched Book Spine */}
          <div
            aria-hidden="true"
            className="absolute left-0 top-0 bottom-0 w-10 sm:w-12 bg-gradient-to-r from-[#3A2013] via-[#4D2D1D] to-[#5B3624] border-r border-[#2E180D]/80 shadow-[inset_-4px_0_10px_rgba(0,0,0,0.28)]"
          >
            <div className="h-full flex flex-col justify-between py-8 items-center">
              <span className="w-6 h-0.5 bg-[#E7BFA0]/45 rounded-full" />
              <span className="w-6 h-0.5 bg-[#E7BFA0]/45 rounded-full" />
              <span className="w-6 h-0.5 bg-[#E7BFA0]/45 rounded-full" />
              <span className="w-6 h-0.5 bg-[#E7BFA0]/45 rounded-full" />
            </div>
          </div>

          {/* Contrast Cream Dashed Stitching Inset Border */}
          <div
            aria-hidden="true"
            className="absolute inset-3.5 left-12 sm:left-14 rounded-2xl border-2 border-dashed border-[#F7DEC9]/40 pointer-events-none"
          />

          {/* Leather Buckle Clasp Strap on Right Edge */}
          <div
            aria-hidden="true"
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-0.5 z-20 flex items-center"
          >
            <div className="h-14 w-12 sm:w-14 rounded-l-full bg-gradient-to-r from-[#573423] to-[#6E4430] border border-r-0 border-[#3A2013] shadow-lg flex items-center pl-3">
              <span className="w-4 h-4 rounded-full bg-gradient-to-br from-[#FCD6E6] via-[#F2A6C4] to-[#C8799B] border border-[#8E4968] shadow-inner" />
            </div>
          </div>

          {/* === GIRLIE DIE-CUT STICKERS ON BROWN COVER === */}

          {/* 1. Satin Pink Coquette Bow Sticker (Top Right) */}
          <div
            aria-hidden="true"
            className="absolute top-6 right-7 sm:right-9 z-10 rotate-12 transition-transform duration-200 group-hover:rotate-6 group-hover:scale-105 animate-scrapbook-sticker"
            style={{ animationDelay: '0.2s' }}
          >
            <svg width="78" height="58" viewBox="0 0 84 62" fill="none">
              <g filter="url(#stickerShadow)">
                {/* White Die-Cut Sticker Outline */}
                <path
                  d="M42 25C34 11 12 7 9 20C6 31 24 37 36 31L21 53L33 49L40 34L44 34L51 49L63 53L48 31C60 37 78 31 75 20C72 7 50 11 42 25Z"
                  fill="#FFFDF9"
                  stroke="#FFFDF9"
                  strokeWidth="7"
                  strokeLinejoin="round"
                />
                {/* Ribbon Tails */}
                <path d="M38 30L22 52L33 48L41 33Z" fill="#F472B6" />
                <path d="M46 30L62 52L51 48L43 33Z" fill="#EC4899" />
                {/* Bow Loops */}
                <path
                  d="M41 28C32 13 12 10 10 21C8 30 25 35 41 28Z"
                  fill="#F9A8D4"
                  stroke="#DB2777"
                  strokeWidth="1.6"
                />
                <path
                  d="M43 28C52 13 72 10 74 21C76 30 59 35 43 28Z"
                  fill="#F472B6"
                  stroke="#DB2777"
                  strokeWidth="1.6"
                />
                {/* Center Knot */}
                <circle
                  cx="42"
                  cy="28"
                  r="6"
                  fill="#FBCFE8"
                  stroke="#DB2777"
                  strokeWidth="1.6"
                />
              </g>
              <defs>
                <filter id="stickerShadow" x="0" y="0" width="90" height="70">
                  <feDropShadow dx="0" dy="3" stdDeviation="2" floodOpacity="0.28" />
                </filter>
              </defs>
            </svg>
          </div>

          {/* 2. Sweet Cherries with Pink Bow Sticker (Top Left) */}
          <div
            aria-hidden="true"
            className="absolute top-7 left-14 sm:left-16 z-10 -rotate-12 transition-transform duration-200 group-hover:-rotate-6 group-hover:scale-105 animate-scrapbook-sticker"
            style={{ animationDelay: '0.9s' }}
          >
            <svg width="68" height="68" viewBox="0 0 72 72" fill="none">
              {/* Die-cut white backing */}
              <circle cx="24" cy="48" r="14" fill="#FFFDF9" />
              <circle cx="47" cy="49" r="14" fill="#FFFDF9" />
              <path
                d="M24 44C27 28 34 18 39 14C42 20 45 30 47 45"
                stroke="#FFFDF9"
                strokeWidth="9"
                strokeLinecap="round"
              />
              {/* Stems */}
              <path
                d="M24 44C27 29 33 19 38 14C42 21 46 31 47 45"
                stroke="#4D7C0F"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
              {/* Leaf */}
              <path
                d="M38 14C44 9 54 11 54 17C48 20 42 18 38 14Z"
                fill="#86EFAC"
                stroke="#15803D"
                strokeWidth="1.5"
              />
              {/* Cherries */}
              <circle
                cx="24"
                cy="48"
                r="10.5"
                fill="#F43F5E"
                stroke="#9F1239"
                strokeWidth="1.6"
              />
              <circle
                cx="47"
                cy="49"
                r="10.5"
                fill="#E11D48"
                stroke="#9F1239"
                strokeWidth="1.6"
              />
              <ellipse cx="20.5" cy="44" rx="2.6" ry="1.6" fill="#FFE4E6" transform="rotate(-25 20.5 44)" />
              <ellipse cx="43.5" cy="45" rx="2.6" ry="1.6" fill="#FFE4E6" transform="rotate(-25 43.5 45)" />
              {/* Mini Pink Ribbon */}
              <path
                d="M38 16C34 12 29 14 31 18C33 20 36 18 38 16ZM38 16C42 12 47 14 45 18C43 20 40 18 38 16Z"
                fill="#F9A8D4"
                stroke="#DB2777"
                strokeWidth="1.2"
              />
            </svg>
          </div>

          {/* 3. Pink Butterfly Die-Cut Sticker (Upper Center-Left) */}
          <div
            aria-hidden="true"
            className="absolute top-24 left-16 sm:left-20 z-10 -rotate-6 transition-transform duration-200 group-hover:scale-110"
          >
            <svg width="52" height="46" viewBox="0 0 56 48" fill="none">
              <path
                d="M28 22C21 8 6 7 7 19C8 27 17 29 24 27C16 30 13 38 20 41C25 43 27 35 28 30C29 35 31 43 36 41C43 38 40 30 32 27C39 29 48 27 49 19C50 7 35 8 28 22Z"
                fill="#FFFDF9"
                stroke="#FFFDF9"
                strokeWidth="6"
                strokeLinejoin="round"
              />
              <path
                d="M27 22C21 10 8 9 9 19C10 26 18 28 26 25Z"
                fill="#FBCFE8"
                stroke="#DB2777"
                strokeWidth="1.4"
              />
              <path
                d="M29 22C35 10 48 9 47 19C46 26 38 28 30 25Z"
                fill="#F9A8D4"
                stroke="#DB2777"
                strokeWidth="1.4"
              />
              <path
                d="M26 26C19 29 16 37 21 39C25 41 27 33 27 26Z"
                fill="#F472B6"
                stroke="#DB2777"
                strokeWidth="1.4"
              />
              <path
                d="M30 26C37 29 40 37 35 39C31 41 29 33 29 26Z"
                fill="#EC4899"
                stroke="#DB2777"
                strokeWidth="1.4"
              />
              <rect x="26.8" y="17" width="2.4" height="17" rx="1.2" fill="#831843" />
            </svg>
          </div>

          {/* 4. Strawberry Shortcake Slice Sticker (Bottom Left) */}
          <div
            aria-hidden="true"
            className="absolute bottom-7 left-14 sm:left-16 z-10 -rotate-8 transition-transform duration-200 group-hover:-rotate-3 group-hover:scale-105 animate-scrapbook-sticker"
            style={{ animationDelay: '1.4s' }}
          >
            <svg width="72" height="66" viewBox="0 0 76 70" fill="none">
              {/* White sticker backing */}
              <path
                d="M14 34L58 24L64 52L18 58Z"
                fill="#FFFDF9"
                stroke="#FFFDF9"
                strokeWidth="9"
                strokeLinejoin="round"
              />
              <circle cx="38" cy="21" r="10" fill="#FFFDF9" />
              {/* Cake Sponge Layers */}
              <path d="M16 35L57 26L61 50L19 56Z" fill="#FDE6C4" stroke="#9A5B25" strokeWidth="1.6" />
              {/* Strawberry Cream Filling */}
              <path d="M17.5 44L59 37L60 42L18 49Z" fill="#F9A8D4" />
              {/* Top Frosting */}
              <path
                d="M14 35C22 39 28 31 36 34C43 37 49 27 59 27L57 23L15 32Z"
                fill="#FFF1F7"
                stroke="#EC4899"
                strokeWidth="1.4"
              />
              {/* Strawberry on Top */}
              <path
                d="M38 12C43 12 46 18 43 24C40 28 36 28 33 24C30 18 33 12 38 12Z"
                fill="#E11D48"
                stroke="#9F1239"
                strokeWidth="1.4"
              />
              <path d="M34 13L38 16L42 13" stroke="#4D7C0F" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>

          {/* 5. Iced Strawberry Boba / Milk Cup Sticker (Bottom Right) */}
          <div
            aria-hidden="true"
            className="absolute bottom-7 right-6 sm:right-8 z-10 rotate-8 transition-transform duration-200 group-hover:rotate-3 group-hover:scale-105 animate-scrapbook-sticker"
            style={{ animationDelay: '0.5s' }}
          >
            <svg width="64" height="78" viewBox="0 0 68 82" fill="none">
              {/* Die-cut border */}
              <path
                d="M22 25H46L43 68H25L22 25Z"
                fill="#FFFDF9"
                stroke="#FFFDF9"
                strokeWidth="9"
                strokeLinejoin="round"
              />
              <path d="M35 8L32 25" stroke="#FFFDF9" strokeWidth="9" strokeLinecap="round" />
              <circle cx="34" cy="24" r="14" fill="#FFFDF9" />
              {/* Straw */}
              <path d="M36 10L32 28" stroke="#EC4899" strokeWidth="4" strokeLinecap="round" />
              {/* Cream Lid */}
              <path d="M21 26C21 17 47 17 47 26H21Z" fill="#FFE4F0" stroke="#DB2777" strokeWidth="1.5" />
              {/* Cup Body */}
              <path d="M22 26H46L43 66H25L22 26Z" fill="#FBCFE8" stroke="#DB2777" strokeWidth="1.6" />
              {/* Boba Pearls */}
              <circle cx="29" cy="59" r="2.6" fill="#4B2C1D" />
              <circle cx="35" cy="60" r="2.6" fill="#4B2C1D" />
              <circle cx="40" cy="58" r="2.6" fill="#4B2C1D" />
              {/* Cute Face */}
              <circle cx="30.5" cy="42" r="1.4" fill="#831843" />
              <circle cx="37.5" cy="42" r="1.4" fill="#831843" />
              <path d="M32 45C33.5 46.5 34.5 46.5 36 45" stroke="#831843" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
          </div>

          {/* 6. Sparkle Stars & Daisy Sticker Accents */}
          <div
            aria-hidden="true"
            className="absolute top-28 right-12 z-10 rotate-12"
          >
            <svg width="38" height="38" viewBox="0 0 40 40" fill="none">
              <circle cx="20" cy="20" r="16" fill="#FFFDF9" />
              <circle cx="20" cy="11" r="4.5" fill="#FDE6F0" />
              <circle cx="29" cy="20" r="4.5" fill="#FDE6F0" />
              <circle cx="20" cy="29" r="4.5" fill="#FDE6F0" />
              <circle cx="11" cy="20" r="4.5" fill="#FDE6F0" />
              <circle cx="20" cy="20" r="5" fill="#FBBF24" stroke="#B45309" strokeWidth="1.2" />
            </svg>
          </div>

          <div
            aria-hidden="true"
            className="absolute bottom-28 left-16 z-10 -rotate-12"
          >
            <svg width="34" height="34" viewBox="0 0 36 36" fill="none">
              <path
                d="M18 4L21.5 14.5L32 18L21.5 21.5L18 32L14.5 21.5L4 18L14.5 14.5L18 4Z"
                fill="#FFFDF9"
                stroke="#FFFDF9"
                strokeWidth="5"
                strokeLinejoin="round"
              />
              <path
                d="M18 6L21 15L30 18L21 21L18 30L15 21L6 18L15 15L18 6Z"
                fill="#FDE047"
                stroke="#CA8A04"
                strokeWidth="1.2"
              />
            </svg>
          </div>

          {/* 7. Cute Heart Stamp Sticker (Mid Right) */}
          <div
            aria-hidden="true"
            className="absolute top-44 right-6 z-10 rotate-6 hidden sm:block"
          >
            <svg width="46" height="44" viewBox="0 0 48 46" fill="none">
              <path
                d="M24 39C24 39 8 29 8 17C8 11 13 7 18 7C21 7 23 9 24 11C25 9 27 7 30 7C35 7 40 11 40 17C40 29 24 39 24 39Z"
                fill="#FFFDF9"
                stroke="#FFFDF9"
                strokeWidth="6"
                strokeLinejoin="round"
              />
              <path
                d="M24 37C24 37 10 28 10 17C10 12 14 9 18 9C21 9 23 11 24 13C25 11 27 9 30 9C34 9 38 12 38 17C38 28 24 37 24 37Z"
                fill="#FB7185"
                stroke="#BE123C"
                strokeWidth="1.4"
              />
            </svg>
          </div>

          {/* === CENTER CREAM BOOKPLATE LABEL === */}
          <div className="relative z-10 h-full min-h-[540px] sm:min-h-[580px] pl-14 sm:pl-16 pr-8 sm:pr-10 py-14 flex flex-col items-center justify-center">
            <div className="relative w-full max-w-[300px] bg-[#FFF8F1] rounded-2xl border-2 border-[#E7C9B4] shadow-[0_14px_30px_-14px_rgba(32,16,8,0.5)] px-6 py-7 text-center">
              {/* Top Pink Gingham Washi Piece Holding Bookplate */}
              <div
                aria-hidden="true"
                className="absolute -top-3 left-1/2 -translate-x-1/2 -rotate-2 h-5 w-24 border border-[#EC4899]/25 shadow-xs"
                style={{
                  background:
                    'repeating-linear-gradient(90deg, #FFD1E6 0 7px, #FF9EC4 7px 14px)',
                  opacity: 0.92,
                }}
              />

              <p className="text-xs font-medium text-[#9D4A6B] tracking-wide mb-1.5">
                MochiSnap Memory Journal
              </p>

              <h2 className="font-[Fraunces] text-2xl sm:text-3xl font-bold tracking-tight text-[#432619] leading-tight">
                Keepsake Scrapbook
              </h2>

              <p className="mt-2.5 text-xs text-[#7D5542] tabular-nums">
                {memoryCount} {memoryCount === 1 ? 'memory' : 'memories'} · Created by summikaz
              </p>

              <div className="mt-5 pt-4 border-t border-dashed border-[#E6C9B5] flex justify-center">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#EC4899] to-[#E11D48] text-white text-xs sm:text-sm font-semibold shadow-sm group-hover:from-[#DB2777] group-hover:to-[#BE123C] transition-all whitespace-nowrap shrink-0">
                  <BookOpen className="w-4 h-4" />
                  Open Journal
                  <Sparkles className="w-3.5 h-3.5 opacity-90" />
                </span>
              </div>
            </div>
          </div>
        </button>
      </div>

      <p className="mt-4 text-xs text-[#7A3E57] text-center">
        Click the journal cover to flip open your keepsake pages
      </p>
    </div>
  );
};
