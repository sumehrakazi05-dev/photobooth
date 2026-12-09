import React, { useId } from 'react';
import { PatternType, PhotoBackground } from '../types/photobooth';

interface PatternLayerProps {
  width: number;
  height: number;
  patternType: PatternType;
  patternColor: string;
  accentColor?: string;
  className?: string;
}

export const PatternSvgLayer: React.FC<PatternLayerProps> = ({
  width,
  height,
  patternType,
  patternColor,
  accentColor = '#F472B6',
  className = 'pointer-events-none absolute inset-0 w-full h-full',
}) => {
  const uid = useId().replace(/:/g, '');
  if (patternType === 'none') return null;
  const patId = `pat-${uid}-${patternType}`;

  return (
    <svg
      className={className}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
    >
      <defs>
        {patternType === 'gingham' && (
          <pattern id={patId} width="56" height="56" patternUnits="userSpaceOnUse">
            <rect width="28" height="56" fill={patternColor} fillOpacity="0.55" />
            <rect width="56" height="28" fill={patternColor} fillOpacity="0.55" />
          </pattern>
        )}
        {patternType === 'check' && (
          <pattern id={patId} width="48" height="48" patternUnits="userSpaceOnUse">
            <rect x="0" y="0" width="24" height="24" fill={patternColor} fillOpacity="0.7" />
            <rect x="24" y="24" width="24" height="24" fill={patternColor} fillOpacity="0.7" />
          </pattern>
        )}
        {patternType === 'polka' && (
          <pattern id={patId} width="56" height="56" patternUnits="userSpaceOnUse">
            <circle cx="14" cy="14" r="5.5" fill={patternColor} fillOpacity="0.75" />
            <circle cx="42" cy="42" r="5.5" fill={patternColor} fillOpacity="0.75" />
          </pattern>
        )}
        {patternType === 'stripe' && (
          <pattern id={patId} width="44" height="44" patternUnits="userSpaceOnUse">
            <rect width="22" height="44" fill={patternColor} fillOpacity="0.6" />
          </pattern>
        )}
        {patternType === 'diagonal' && (
          <pattern
            id={patId}
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <rect width="10" height="28" fill={patternColor} fillOpacity="0.6" />
          </pattern>
        )}
        {patternType === 'grid' && (
          <pattern id={patId} width="22" height="22" patternUnits="userSpaceOnUse">
            <path
              d="M 22 0 L 0 0 0 22"
              fill="none"
              stroke={patternColor}
              strokeWidth="1.2"
              strokeOpacity="0.75"
            />
          </pattern>
        )}
        {patternType === 'hearts' && (
          <pattern id={patId} width="64" height="64" patternUnits="userSpaceOnUse">
            <path
              d="M18 22 C18 19 14 17 12 19 C10 17 6 19 6 22 C6 26 12 30 12 30 C12 30 18 26 18 22 Z"
              fill={patternColor}
              fillOpacity="0.78"
            />
            <path
              d="M50 54 C50 51 46 49 44 51 C42 49 38 51 38 54 C38 58 44 62 44 62 C44 62 50 58 50 54 Z"
              fill={patternColor}
              fillOpacity="0.78"
            />
          </pattern>
        )}
        {patternType === 'stars' && (
          <pattern id={patId} width="72" height="72" patternUnits="userSpaceOnUse">
            <path
              d="M18 10 Q18 18 26 18 Q18 18 18 26 Q18 18 10 18 Q18 18 18 10 Z"
              fill={patternColor}
              fillOpacity="0.82"
            />
            <path
              d="M54 46 Q54 54 62 54 Q54 54 54 62 Q54 54 46 54 Q54 54 54 46 Z"
              fill={patternColor}
              fillOpacity="0.82"
            />
          </pattern>
        )}
        {patternType === 'confetti' && (
          <pattern id={patId} width="84" height="84" patternUnits="userSpaceOnUse">
            <rect x="12" y="14" width="8" height="4" rx="1" transform="rotate(24 12 14)" fill={patternColor} fillOpacity="0.82" />
            <rect x="52" y="22" width="8" height="4" rx="1" transform="rotate(-32 52 22)" fill="#FDE047" fillOpacity="0.82" />
            <rect x="26" y="54" width="8" height="4" rx="1" transform="rotate(-18 26 54)" fill="#93C5FD" fillOpacity="0.82" />
            <rect x="64" y="62" width="8" height="4" rx="1" transform="rotate(42 64 62)" fill="#86EFAC" fillOpacity="0.82" />
          </pattern>
        )}
        {patternType === 'lilies' && (
          <pattern id={patId} width="84" height="84" patternUnits="userSpaceOnUse">
            <g transform="translate(22, 22)" opacity="0.9">
              <path d="M0 -13 C5 -5 4 4 0 8 C-4 4 -5 -5 0 -13Z" fill={patternColor} stroke={accentColor} strokeWidth="1" />
              <path d="M12 -4 C6 4 1 5 -2 0 C2 -6 7 -7 12 -4Z" fill={patternColor} stroke={accentColor} strokeWidth="1" />
              <path d="M-12 -4 C-6 4 -1 5 2 0 C-2 -6 -7 -7 -12 -4Z" fill={patternColor} stroke={accentColor} strokeWidth="1" />
              <path d="M7 11 C1 8 -2 3 0 -1 C5 1 9 6 7 11Z" fill={patternColor} stroke={accentColor} strokeWidth="1" />
              <path d="M-7 11 C-1 8 2 3 0 -1 C-5 1 -9 6 -7 11Z" fill={patternColor} stroke={accentColor} strokeWidth="1" />
              <circle cx="0" cy="0" r="2.6" fill="#FACC15" />
            </g>
            <g transform="translate(64, 62) scale(0.85) rotate(18)" opacity="0.85">
              <path d="M0 -13 C5 -5 4 4 0 8 C-4 4 -5 -5 0 -13Z" fill={patternColor} stroke={accentColor} strokeWidth="1" />
              <path d="M12 -4 C6 4 1 5 -2 0 C2 -6 7 -7 12 -4Z" fill={patternColor} stroke={accentColor} strokeWidth="1" />
              <path d="M-12 -4 C-6 4 -1 5 2 0 C-2 -6 -7 -7 -12 -4Z" fill={patternColor} stroke={accentColor} strokeWidth="1" />
              <path d="M7 11 C1 8 -2 3 0 -1 C5 1 9 6 7 11Z" fill={patternColor} stroke={accentColor} strokeWidth="1" />
              <path d="M-7 11 C-1 8 2 3 0 -1 C-5 1 -9 6 -7 11Z" fill={patternColor} stroke={accentColor} strokeWidth="1" />
              <circle cx="0" cy="0" r="2.6" fill="#FACC15" />
            </g>
          </pattern>
        )}
        {patternType === 'bows' && (
          <pattern id={patId} width="76" height="76" patternUnits="userSpaceOnUse">
            <g transform="translate(20, 20) rotate(-10)" opacity="0.72">
              <path d="M0 0 C-10 -8 -16 1 -11 7 C-7 11 -2 5 0 2 C2 5 7 11 11 7 C16 1 10 -8 0 0Z" fill={patternColor} />
              <path d="M-2 2 L-7 13 M2 2 L7 13" stroke={patternColor} strokeWidth="2.4" strokeLinecap="round" />
              <circle cx="0" cy="1" r="2.6" fill={accentColor} />
            </g>
            <g transform="translate(58, 56) rotate(12) scale(0.9)" opacity="0.72">
              <path d="M0 0 C-10 -8 -16 1 -11 7 C-7 11 -2 5 0 2 C2 5 7 11 11 7 C16 1 10 -8 0 0Z" fill={patternColor} />
              <path d="M-2 2 L-7 13 M2 2 L7 13" stroke={patternColor} strokeWidth="2.4" strokeLinecap="round" />
              <circle cx="0" cy="1" r="2.6" fill={accentColor} />
            </g>
          </pattern>
        )}
        {patternType === 'pearls' && (
          <pattern id={patId} width="64" height="64" patternUnits="userSpaceOnUse">
            <path d="M0 16 Q32 32 64 16" fill="none" stroke={accentColor} strokeWidth="1" strokeOpacity="0.5" />
            <circle cx="8" cy="19" r="3.5" fill={patternColor} stroke={accentColor} strokeWidth="0.8" />
            <circle cx="20" cy="23" r="3.5" fill={patternColor} stroke={accentColor} strokeWidth="0.8" />
            <circle cx="32" cy="24" r="4.2" fill={patternColor} stroke={accentColor} strokeWidth="0.8" />
            <circle cx="44" cy="23" r="3.5" fill={patternColor} stroke={accentColor} strokeWidth="0.8" />
            <circle cx="56" cy="19" r="3.5" fill={patternColor} stroke={accentColor} strokeWidth="0.8" />
            <circle cx="16" cy="50" r="2.6" fill={patternColor} stroke={accentColor} strokeWidth="0.8" />
            <circle cx="48" cy="48" r="2.6" fill={patternColor} stroke={accentColor} strokeWidth="0.8" />
          </pattern>
        )}
        {patternType === 'curtain' && (
          <pattern id={patId} width="40" height="120" patternUnits="userSpaceOnUse">
            <rect x="0" y="0" width="16" height="120" fill={patternColor} fillOpacity="0.22" />
            <rect x="26" y="0" width="8" height="120" fill="#000000" fillOpacity="0.1" />
          </pattern>
        )}
        {patternType === 'bokeh' && (
          <pattern id={patId} width="96" height="96" patternUnits="userSpaceOnUse">
            <circle cx="22" cy="24" r="14" fill={patternColor} fillOpacity="0.32" />
            <circle cx="68" cy="30" r="9" fill={accentColor} fillOpacity="0.24" />
            <circle cx="40" cy="68" r="16" fill={patternColor} fillOpacity="0.26" />
            <circle cx="78" cy="76" r="11" fill="#FFFFFF" fillOpacity="0.34" />
          </pattern>
        )}
        {patternType === 'clouds' && (
          <pattern id={patId} width="96" height="80" patternUnits="userSpaceOnUse">
            <path d="M16 32 Q18 20 30 22 Q36 14 46 22 Q56 22 56 32 Z" fill={patternColor} fillOpacity="0.72" />
            <path d="M52 68 Q54 58 64 60 Q70 52 78 60 Q86 60 86 68 Z" fill={patternColor} fillOpacity="0.65" />
          </pattern>
        )}
        {patternType === 'lace' && (
          <pattern id={patId} width="48" height="48" patternUnits="userSpaceOnUse">
            <circle cx="24" cy="24" r="16" fill="none" stroke={patternColor} strokeWidth="1.5" strokeDasharray="3 3" strokeOpacity="0.75" />
            <circle cx="24" cy="24" r="7" fill="none" stroke={accentColor} strokeWidth="1.2" strokeOpacity="0.6" />
            <circle cx="0" cy="0" r="12" fill="none" stroke={patternColor} strokeWidth="1.3" strokeOpacity="0.55" />
            <circle cx="48" cy="0" r="12" fill="none" stroke={patternColor} strokeWidth="1.3" strokeOpacity="0.55" />
            <circle cx="0" cy="48" r="12" fill="none" stroke={patternColor} strokeWidth="1.3" strokeOpacity="0.55" />
            <circle cx="48" cy="48" r="12" fill="none" stroke={patternColor} strokeWidth="1.3" strokeOpacity="0.55" />
          </pattern>
        )}
      </defs>
      <rect width={width} height={height} fill={`url(#${patId})`} />
    </svg>
  );
};

export function getPhotoBackgroundCss(bg: PhotoBackground): string {
  if (bg.gradientColors) {
    const angle = bg.gradientAngle ?? 145;
    return `linear-gradient(${angle}deg, ${bg.gradientColors[0]}, ${bg.gradientColors[1]})`;
  }
  return bg.baseColor;
}

const HEART_MASK_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M50 89 C12 62 5 38 14 20 C23 6 42 8 50 24 C58 8 77 6 86 20 C95 38 88 62 50 89 Z" fill="black"/></svg>'
)}`;

interface PhotoBackdropFrameProps {
  photoBg: PhotoBackground | null;
  shape: import('../types/photobooth').PhotoMaskShape;
  children: React.ReactNode;
}

export const PhotoBackdropFrame: React.FC<PhotoBackdropFrameProps> = ({
  photoBg,
  shape,
  children,
}) => {
  if (!photoBg || shape === 'none') {
    return <>{children}</>;
  }

  return (
    <div
      className="relative w-full h-full overflow-hidden"
      style={{ background: getPhotoBackgroundCss(photoBg) }}
    >
      <PatternSvgLayer
        width={400}
        height={300}
        patternType={photoBg.patternType}
        patternColor={photoBg.patternColor}
        accentColor={photoBg.accentColor}
      />

      {shape === 'halo' && (
        <div
          className="relative w-full h-full"
          style={{
            maskImage:
              'radial-gradient(ellipse 68% 74% at 50% 50%, black 44%, rgba(0,0,0,0.85) 72%, transparent 98%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 68% 74% at 50% 50%, black 44%, rgba(0,0,0,0.85) 72%, transparent 98%)',
          }}
        >
          {children}
        </div>
      )}

      {shape === 'polaroid-mat' && (
        <div className="relative w-full h-full p-[9.5%]">
          <div className="relative w-full h-full overflow-hidden border-[2.5px] border-[#FFFDF9] shadow-xs">
            {children}
          </div>
        </div>
      )}

      {shape === 'arch' && (
        <div className="relative w-full h-full px-[10%] py-[8%]">
          <div className="relative w-full h-full overflow-hidden rounded-t-full border-[2.5px] border-[#FFFDF9] shadow-xs">
            {children}
          </div>
        </div>
      )}

      {shape === 'oval' && (
        <div className="relative w-full h-full flex items-center justify-center">
          <div className="relative w-[78%] h-[84%] overflow-hidden rounded-full border-[2.5px] border-[#FFFDF9] shadow-xs">
            {children}
          </div>
        </div>
      )}

      {shape === 'heart' && (
        <div className="relative w-full h-full flex items-center justify-center">
          <div
            className="relative w-[88%] h-[88%]"
            style={{
              maskImage: `url("${HEART_MASK_SVG}")`,
              WebkitMaskImage: `url("${HEART_MASK_SVG}")`,
              maskSize: '100% 100%',
              WebkitMaskSize: '100% 100%',
            }}
          >
            {children}
          </div>
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute w-[88%] h-[88%]"
          >
            <path
              d="M50 89 C12 62 5 38 14 20 C23 6 42 8 50 24 C58 8 77 6 86 20 C95 38 88 62 50 89 Z"
              fill="none"
              stroke="#FFFDF9"
              strokeWidth="2.8"
            />
          </svg>
        </div>
      )}

      {shape === 'curtain' && (
        <div className="relative w-full h-full">
          <div className="relative mx-auto mt-[9%] w-[84%] h-[84%] overflow-hidden border-2 border-[#FFFDF9] shadow-xs">
            {children}
          </div>
          <svg
            viewBox="0 0 100 20"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 top-0 w-full h-[14%]"
          >
            {[10, 30, 50, 70, 90].map((cx) => (
              <circle
                key={cx}
                cx={cx}
                cy="2"
                r="11"
                fill={photoBg.accentColor}
                fillOpacity="0.88"
              />
            ))}
          </svg>
        </div>
      )}
    </div>
  );
};
