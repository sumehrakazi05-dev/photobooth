import React from 'react';
import { BookOpen, Sparkles } from 'lucide-react';

interface ScrapbookCoverFaceProps {
  memoryCount: number;
  onOpen: () => void;
  disabled?: boolean;
}

/**
 * Exact-dimension front cover face of the unified 3D hardcover journal.
 * Fills 100% of the right-half hinged cover leaf (same W x H as each inner page board).
 */
export const ScrapbookCoverFace: React.FC<ScrapbookCoverFaceProps> = ({
  memoryCount,
  onOpen,
  disabled = false,
}) => {
  return (
    <button
      type="button"
      onClick={onOpen}
      disabled={disabled}
      aria-label="Open keepsake scrapbook journal"
      className="group relative w-full h-full text-left rounded-r-[22px] rounded-l-[6px] border border-[#3B2114] leather-cover-surface shadow-[0_26px_54px_-18px_rgba(67,38,25,0.52)] overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#EAB5C1]/80 disabled:cursor-default"
    >
      {/* Subtle Top-Right Warm Highlight Sheen */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-transparent via-white/[0.04] to-[#FFD8C2]/[0.14]"
      />

      {/* Left Stitched Hinge / Book Spine Band */}
      <div
        aria-hidden="true"
        className="absolute left-0 top-0 bottom-0 w-9 sm:w-11 bg-gradient-to-r from-[#381E12] via-[#4C2C1C] to-[#5B3624] border-r border-[#2B160C]/85 shadow-[inset_-5px_0_12px_rgba(0,0,0,0.3)]"
      >
        <div className="h-full flex flex-col justify-between py-10 items-center">
          <span className="w-5 h-0.5 bg-[#F2CFB2]/45 rounded-full" />
          <span className="w-5 h-0.5 bg-[#F2CFB2]/45 rounded-full" />
          <span className="w-5 h-0.5 bg-[#F2CFB2]/45 rounded-full" />
          <span className="w-5 h-0.5 bg-[#F2CFB2]/45 rounded-full" />
        </div>
      </div>

      {/* Subtle vertical debossed spine groove */}
      <div
        aria-hidden="true"
        className="absolute left-9 sm:left-11 top-0 bottom-0 w-2 bg-gradient-to-r from-black/25 via-transparent to-white/10 pointer-events-none"
      />

      {/* Cream Contrast Dashed Stitching Inset Border */}
      <div
        aria-hidden="true"
        className="absolute top-3.5 bottom-3.5 right-3.5 left-12 sm:left-14 rounded-r-[16px] rounded-l-[8px] border-[1.75px] border-dashed border-[#F7DEC9]/42 pointer-events-none"
      />

      {/* Leather Buckle Clasp Strap on Right Edge */}
      <div
        aria-hidden="true"
        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-0.5 z-20 flex items-center"
      >
        <div className="h-14 w-11 sm:w-13 rounded-l-full bg-gradient-to-r from-[#573423] to-[#6E4430] border border-r-0 border-[#3A2013] shadow-[0_6px_14px_rgba(30,15,8,0.45)] flex items-center pl-2.5">
          <span className="w-4 h-4 rounded-full bg-gradient-to-br from-[#F7E0CC] via-[#E6B89A] to-[#B07A57] border border-[#6E4430] shadow-inner" />
        </div>
      </div>

      {/* Rose-Gold Corner Protectors on Right Corners */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 w-8 h-8 rounded-tr-[21px] border-t-4 border-r-4 border-[#E6C19D]/65 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-0 w-8 h-8 rounded-br-[21px] border-b-4 border-r-4 border-[#E6C19D]/65 pointer-events-none"
      />

      {/* === GIRLIE DIE-CUT STICKERS ON BROWN COVER === */}

      {/* 1. Satin Pink Coquette Bow Sticker (Top Right) */}
      <div
        aria-hidden="true"
        className="absolute top-6 right-7 sm:right-9 z-10 rotate-12 transition-transform duration-200 group-hover:rotate-6 group-hover:scale-105 animate-scrapbook-sticker"
        style={{ animationDelay: '0.2s' }}
      >
        <svg width="78" height="58" viewBox="0 0 84 62" fill="none">
          <g>
            <path
              d="M42 25C34 11 12 7 9 20C6 31 24 37 36 31L21 53L33 49L40 34L44 34L51 49L63 53L48 31C60 37 78 31 75 20C72 7 50 11 42 25Z"
              fill="#FFFDF9"
              stroke="#FFFDF9"
              strokeWidth="7"
              strokeLinejoin="round"
            />
            <path d="M38 30L22 52L33 48L41 33Z" fill="#EAB5C1" />
            <path d="M46 30L62 52L51 48L43 33Z" fill="#D66882" />
            <path
              d="M41 28C32 13 12 10 10 21C8 30 25 35 41 28Z"
              fill="#F5DCE2"
              stroke="#C84B63"
              strokeWidth="1.6"
            />
            <path
              d="M43 28C52 13 72 10 74 21C76 30 59 35 43 28Z"
              fill="#EAB5C1"
              stroke="#C84B63"
              strokeWidth="1.6"
            />
            <circle
              cx="42"
              cy="28"
              r="6"
              fill="#FFF1F3"
              stroke="#C84B63"
              strokeWidth="1.6"
            />
          </g>
        </svg>
      </div>

      {/* 2. Sweet Cherries with Pink Bow Sticker (Top Left) */}
      <div
        aria-hidden="true"
        className="absolute top-6 left-14 sm:left-16 z-10 -rotate-12 transition-transform duration-200 group-hover:-rotate-6 group-hover:scale-105 animate-scrapbook-sticker"
        style={{ animationDelay: '0.9s' }}
      >
        <svg width="68" height="68" viewBox="0 0 72 72" fill="none">
          <circle cx="24" cy="48" r="14" fill="#FFFDF9" />
          <circle cx="47" cy="49" r="14" fill="#FFFDF9" />
          <path
            d="M24 44C27 28 34 18 39 14C42 20 45 30 47 45"
            stroke="#FFFDF9"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <path
            d="M24 44C27 29 33 19 38 14C42 21 46 31 47 45"
            stroke="#4D7C0F"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M38 14C44 9 54 11 54 17C48 20 42 18 38 14Z"
            fill="#86EFAC"
            stroke="#15803D"
            strokeWidth="1.5"
          />
          <circle cx="24" cy="48" r="10.5" fill="#D94B63" stroke="#8C263B" strokeWidth="1.6" />
          <circle cx="47" cy="49" r="10.5" fill="#C84B63" stroke="#8C263B" strokeWidth="1.6" />
          <ellipse cx="20.5" cy="44" rx="2.6" ry="1.6" fill="#FFE4E6" transform="rotate(-25 20.5 44)" />
          <ellipse cx="43.5" cy="45" rx="2.6" ry="1.6" fill="#FFE4E6" transform="rotate(-25 43.5 45)" />
          <path
            d="M38 16C34 12 29 14 31 18C33 20 36 18 38 16ZM38 16C42 12 47 14 45 18C43 20 40 18 38 16Z"
            fill="#EAB5C1"
            stroke="#C84B63"
            strokeWidth="1.2"
          />
        </svg>
      </div>

      {/* 3. Pink Butterfly Die-Cut Sticker */}
      <div
        aria-hidden="true"
        className="absolute top-28 left-16 sm:left-20 z-10 -rotate-6 transition-transform duration-200 group-hover:scale-110"
      >
        <svg width="50" height="44" viewBox="0 0 56 48" fill="none">
          <path
            d="M28 22C21 8 6 7 7 19C8 27 17 29 24 27C16 30 13 38 20 41C25 43 27 35 28 30C29 35 31 43 36 41C43 38 40 30 32 27C39 29 48 27 49 19C50 7 35 8 28 22Z"
            fill="#FFFDF9"
            stroke="#FFFDF9"
            strokeWidth="6"
            strokeLinejoin="round"
          />
          <path d="M27 22C21 10 8 9 9 19C10 26 18 28 26 25Z" fill="#FFF1F3" stroke="#C84B63" strokeWidth="1.4" />
          <path d="M29 22C35 10 48 9 47 19C46 26 38 28 30 25Z" fill="#F5DCE2" stroke="#C84B63" strokeWidth="1.4" />
          <path d="M26 26C19 29 16 37 21 39C25 41 27 33 27 26Z" fill="#EAB5C1" stroke="#C84B63" strokeWidth="1.4" />
          <path d="M30 26C37 29 40 37 35 39C31 41 29 33 29 26Z" fill="#D66882" stroke="#C84B63" strokeWidth="1.4" />
          <rect x="26.8" y="17" width="2.4" height="17" rx="1.2" fill="#53363D" />
        </svg>
      </div>

      {/* 4. Strawberry Shortcake Slice Sticker (Bottom Left) */}
      <div
        aria-hidden="true"
        className="absolute bottom-7 left-14 sm:left-16 z-10 -rotate-8 transition-transform duration-200 group-hover:-rotate-3 group-hover:scale-105 animate-scrapbook-sticker"
        style={{ animationDelay: '1.4s' }}
      >
        <svg width="70" height="64" viewBox="0 0 76 70" fill="none">
          <path
            d="M14 34L58 24L64 52L18 58Z"
            fill="#FFFDF9"
            stroke="#FFFDF9"
            strokeWidth="9"
            strokeLinejoin="round"
          />
          <circle cx="38" cy="21" r="10" fill="#FFFDF9" />
          <path d="M16 35L57 26L61 50L19 56Z" fill="#F5E5B9" stroke="#9A5B25" strokeWidth="1.6" />
          <path d="M17.5 44L59 37L60 42L18 49Z" fill="#EAB5C1" />
          <path
            d="M14 35C22 39 28 31 36 34C43 37 49 27 59 27L57 23L15 32Z"
            fill="#FFF8EF"
            stroke="#C84B63"
            strokeWidth="1.4"
          />
          <path
            d="M38 12C43 12 46 18 43 24C40 28 36 28 33 24C30 18 33 12 38 12Z"
            fill="#C84B63"
            stroke="#8C263B"
            strokeWidth="1.4"
          />
          <path d="M34 13L38 16L42 13" stroke="#4D7C0F" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>

      {/* 5. Iced Strawberry Milk Cup Sticker (Bottom Right) */}
      <div
        aria-hidden="true"
        className="absolute bottom-7 right-6 sm:right-9 z-10 rotate-8 transition-transform duration-200 group-hover:rotate-3 group-hover:scale-105 animate-scrapbook-sticker"
        style={{ animationDelay: '0.5s' }}
      >
        <svg width="62" height="74" viewBox="0 0 68 82" fill="none">
          <path
            d="M22 25H46L43 68H25L22 25Z"
            fill="#FFFDF9"
            stroke="#FFFDF9"
            strokeWidth="9"
            strokeLinejoin="round"
          />
          <path d="M35 8L32 25" stroke="#FFFDF9" strokeWidth="9" strokeLinecap="round" />
          <circle cx="34" cy="24" r="14" fill="#FFFDF9" />
          <path d="M36 10L32 28" stroke="#C84B63" strokeWidth="4" strokeLinecap="round" />
          <path d="M21 26C21 17 47 17 47 26H21Z" fill="#FFF1F3" stroke="#C84B63" strokeWidth="1.5" />
          <path d="M22 26H46L43 66H25L22 26Z" fill="#F5DCE2" stroke="#C84B63" strokeWidth="1.6" />
          <circle cx="29" cy="59" r="2.6" fill="#53363D" />
          <circle cx="35" cy="60" r="2.6" fill="#53363D" />
          <circle cx="40" cy="58" r="2.6" fill="#53363D" />
          <circle cx="30.5" cy="42" r="1.4" fill="#53363D" />
          <circle cx="37.5" cy="42" r="1.4" fill="#53363D" />
          <path d="M32 45C33.5 46.5 34.5 46.5 36 45" stroke="#53363D" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      </div>

      {/* 6. Daisy & Star Sparkle Stickers */}
      <div aria-hidden="true" className="absolute top-28 right-12 z-10 rotate-12">
        <svg width="36" height="36" viewBox="0 0 40 40" fill="none">
          <circle cx="20" cy="20" r="16" fill="#FFFDF9" />
          <circle cx="20" cy="11" r="4.5" fill="#F5DCE2" />
          <circle cx="29" cy="20" r="4.5" fill="#F5DCE2" />
          <circle cx="20" cy="29" r="4.5" fill="#F5DCE2" />
          <circle cx="11" cy="20" r="4.5" fill="#F5DCE2" />
          <circle cx="20" cy="20" r="5" fill="#F5E5B9" stroke="#B45309" strokeWidth="1.2" />
        </svg>
      </div>

      <div aria-hidden="true" className="absolute bottom-28 left-16 z-10 -rotate-12">
        <svg width="32" height="32" viewBox="0 0 36 36" fill="none">
          <path
            d="M18 4L21.5 14.5L32 18L21.5 21.5L18 32L14.5 21.5L4 18L14.5 14.5L18 4Z"
            fill="#FFFDF9"
            stroke="#FFFDF9"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <path
            d="M18 6L21 15L30 18L21 21L18 30L15 21L6 18L15 15L18 6Z"
            fill="#F5E5B9"
            stroke="#A16207"
            strokeWidth="1.2"
          />
        </svg>
      </div>

      {/* 7. Kiss Mark / Heart Stamp Sticker (Mid Right) */}
      <div aria-hidden="true" className="absolute top-44 right-7 z-10 rotate-6 hidden sm:block">
        <svg width="44" height="42" viewBox="0 0 48 46" fill="none">
          <path
            d="M24 39C24 39 8 29 8 17C8 11 13 7 18 7C21 7 23 9 24 11C25 9 27 7 30 7C35 7 40 11 40 17C40 29 24 39 24 39Z"
            fill="#FFFDF9"
            stroke="#FFFDF9"
            strokeWidth="6"
            strokeLinejoin="round"
          />
          <path
            d="M24 37C24 37 10 28 10 17C10 12 14 9 18 9C21 9 23 11 24 13C25 11 27 9 30 9C34 9 38 12 38 17C38 28 24 37 24 37Z"
            fill="#C84B63"
            stroke="#8C263B"
            strokeWidth="1.4"
          />
        </svg>
      </div>

      {/* === CENTER CREAM BOOKPLATE LABEL === */}
      <div className="relative z-10 w-full h-full pl-12 sm:pl-14 pr-7 sm:pr-9 py-8 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[320px] bg-[#F5E9DC] rounded-2xl border-2 border-[#E7C9B4] shadow-[0_18px_36px_-14px_rgba(32,16,8,0.58)] px-5 pt-5 pb-5 text-center transition-transform duration-300 group-hover:scale-[1.02]">
          {/* Top Pink Gingham Washi Piece Holding Bookplate */}
          <div
            aria-hidden="true"
            className="absolute -top-3 left-1/2 -translate-x-1/2 -rotate-2 h-5 w-24 border border-[#C84B63]/25 shadow-xs z-10"
            style={{
              background:
                'repeating-linear-gradient(90deg, #FFD1E6 0 7px, #EAB5C1 7px 14px)',
              opacity: 0.94,
            }}
          />

          <div className="relative mx-auto w-52 sm:w-56 aspect-square overflow-hidden rounded-xl border border-[#E5CEBB]/80 bg-[#FFFDF9]">
            <img
              src="/assets/aistudio/Hand-Drawn_Kiss___Capture_Logo_bbce9763.png"
              alt="Kiss & Capture — created by Summi Kaz"
              className="w-full h-full object-cover mix-blend-multiply scale-[1.03]"
              draggable={false}
            />
          </div>

          <p className="mt-2.5 text-[11px] font-medium text-[#7D5542] tabular-nums">
            Keepsake Memory Journal · {memoryCount}{' '}
            {memoryCount === 1 ? 'memory' : 'memories'}
          </p>

          <div className="mt-3 pt-3 border-t border-dashed border-[#DEC3AE] flex justify-center">
            <span className="btn-cherry-capture inline-flex items-center gap-2 px-4 py-2 rounded-xl text-[#FFF8EF] text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0">
              <BookOpen className="w-4 h-4" />
              Open Journal
              <Sparkles className="w-3.5 h-3.5 opacity-90" />
            </span>
          </div>
        </div>
      </div>
    </button>
  );
};

/**
 * Inside front cover endpaper shown on the backface (rotateY(180deg))
 * as the brown hardcover swings open across the spine.
 */
export const ScrapbookInsideCoverFace: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="relative w-full h-full rounded-l-[22px] rounded-r-[6px] border border-[#3B2114] leather-cover-surface p-3.5 overflow-hidden shadow-[0_24px_48px_-18px_rgba(67,38,25,0.45)]"
    >
      {/* Cream & Blush Dotted Endpaper */}
      <div
        className="relative w-full h-full rounded-l-[14px] rounded-r-[4px] border border-[#E8C5CC] overflow-hidden flex flex-col items-center justify-center p-8"
        style={{
          backgroundColor: '#FFF1F3',
          backgroundImage: 'radial-gradient(#EAB5C1 1.4px, transparent 1.4px)',
          backgroundSize: '20px 20px',
        }}
      >
        {/* Subtle spine crease shadow along right edge (hinge edge) */}
        <div className="absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#4B2C1D]/20 via-[#916C75]/6 to-transparent pointer-events-none" />

        {/* Taped Ex-Libris Bookplate */}
        <div className="relative bg-[#FFF8EF] border border-[#E8C5CC] rounded-2xl shadow-[0_12px_28px_-14px_rgba(83,54,61,0.28)] px-8 py-7 max-w-[290px] w-full text-center -rotate-1">
          <div
            className="absolute -top-2.5 left-1/2 -translate-x-1/2 rotate-1 h-4.5 w-20 border border-[#C84B63]/20"
            style={{
              background:
                'repeating-linear-gradient(90deg, #F5DCE2 0 6px, #EAB5C1 6px 12px)',
              opacity: 0.9,
            }}
          />
          <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#916C75]">
            Ex Libris
          </p>
          <p className="font-script text-2xl text-[#C84B63] mt-1">
            This journal belongs to
          </p>
          <div className="mt-4 h-px border-b border-dashed border-[#EAB5C1]" />
          <p className="mt-3 font-display text-sm font-semibold text-[#53363D]">
            KISS &amp; CAPTURE
          </p>
          <p className="text-[11px] text-[#916C75] mt-0.5">
            Love at first flash · Created by summikaz
          </p>
        </div>

        {/* Decorative bottom pocket band */}
        <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-[#F5DCE2] via-[#F5DCE2]/90 to-transparent border-t border-dashed border-[#E8C5CC] flex items-end justify-center pb-3">
          <span className="font-script text-base text-[#916C75]">
            tucked with little memories ♥
          </span>
        </div>
      </div>
    </div>
  );
};
