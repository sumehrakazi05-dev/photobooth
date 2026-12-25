import React, { useEffect, useMemo, useRef, useState } from 'react';
import { RotateCw, Trash2, X, Camera } from 'lucide-react';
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
import { STICKER_LIBRARY, StickerSvg } from './StickerSvg';
import { PatternSvgLayer, PhotoBackdropFrame } from './BackgroundPatternSvg';
import { formatBoothDateStamp } from '../utils/canvasExport';

interface StripPreviewProps {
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
  selectedItem: { type: 'sticker' | 'text'; uid: string } | null;
  onSelectItem: (item: { type: 'sticker' | 'text'; uid: string } | null) => void;
  onUpdateSticker: (uid: string, patch: Partial<PlacedSticker>) => void;
  onRemoveSticker: (uid: string) => void;
  onUpdateText: (uid: string, patch: Partial<TextOverlay>) => void;
  onRemoveText: (uid: string) => void;
  isDrawingMode: boolean;
  brushColor: string;
  brushWidthRatio: number;
  onAddDoodleStroke: (stroke: DoodleStroke) => void;
  onRequestPhotoForSlot: (slotIndex: number) => void;
}

function getCaptionFontClass(font: CaptionFontStyle): string {
  if (font === 'serif') return 'font-display italic';
  if (font === 'mono') return 'font-mono';
  return 'font-script text-xl sm:text-2xl';
}

function buildSmoothSvgPath(points: Array<{ x: number; y: number }>, w: number, h: number): string {
  if (points.length === 0) return '';
  if (points.length === 1) {
    const px = points[0].x * w;
    const py = points[0].y * h;
    return `M ${px} ${py} L ${px + 0.01} ${py + 0.01}`;
  }
  let d = `M ${(points[0].x * w).toFixed(2)} ${(points[0].y * h).toFixed(2)}`;
  for (let i = 1; i < points.length - 1; i++) {
    const midX = ((points[i].x + points[i + 1].x) / 2) * w;
    const midY = ((points[i].y + points[i + 1].y) / 2) * h;
    d += ` Q ${(points[i].x * w).toFixed(2)} ${(points[i].y * h).toFixed(2)} ${midX.toFixed(2)} ${midY.toFixed(2)}`;
  }
  const last = points[points.length - 1];
  d += ` L ${(last.x * w).toFixed(2)} ${(last.y * h).toFixed(2)}`;
  return d;
}

const SLOT_HEART_PATH =
  'M50 91 C10 64 4 38 13 19 C22 5 41 7 50 23 C59 7 78 5 87 19 C96 38 90 64 50 91 Z';

const SLOT_HEART_MASK_SVG = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="${SLOT_HEART_PATH}" fill="black"/></svg>`
)}`;

export const StripPreview: React.FC<StripPreviewProps> = ({
  template,
  theme,
  cornerStyle,
  slotShapeOverride = 'auto',
  polaroidFinish = 'none',
  filter,
  photoBg = null,
  bgShape = 'none',
  softGlow = 0,
  vignette = 0,
  filmGrain = false,
  lightLeak = false,
  sparkleDust = false,
  showFrameNumbers = false,
  dateFormat = 'full',
  photos,
  caption,
  captionFont,
  showDate,
  stickers,
  doodles,
  textOverlays,
  selectedItem,
  onSelectItem,
  onUpdateSticker,
  onRemoveSticker,
  onUpdateText,
  onRemoveText,
  isDrawingMode,
  brushColor,
  brushWidthRatio,
  onAddDoodleStroke,
  onRequestPhotoForSlot,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeStroke, setActiveStroke] = useState<DoodleStroke | null>(null);
  const [containerWidth, setContainerWidth] = useState<number>(340);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    setContainerWidth(el.clientWidth || 340);
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.contentRect.width > 0) {
          setContainerWidth(entry.contentRect.width);
        }
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [template.id]);

  const dateLabel = useMemo(() => {
    return formatBoothDateStamp(dateFormat);
  }, [dateFormat]);

  const aspect = template.canvasWidth / template.canvasHeight;
  const maxWidthClass =
    aspect >= 1.3
      ? 'max-w-[540px]'
      : aspect >= 0.85
        ? 'max-w-[490px]'
        : aspect >= 0.65
          ? 'max-w-[440px]'
          : 'max-w-[340px]';

  const outerRadiusClass =
    cornerStyle === 'classic' || cornerStyle === 'film'
      ? 'rounded-[4px]'
      : 'rounded-[18px]';
  const slotRadiusClass =
    cornerStyle === 'classic' || cornerStyle === 'film'
      ? 'rounded-[2px]'
      : cornerStyle === 'scallop'
        ? 'rounded-[16px]'
        : 'rounded-[12px]';

  const getNormalizedPoint = (clientX: number, clientY: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return { x: 0.5, y: 0.5 };
    return {
      x: Math.max(0, Math.min(1, (clientX - rect.left) / rect.width)),
      y: Math.max(0, Math.min(1, (clientY - rect.top) / rect.height)),
    };
  };

  const handleDrawPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!isDrawingMode) return;
    e.preventDefault();
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    const pt = getNormalizedPoint(e.clientX, e.clientY);
    setActiveStroke({
      uid: `stroke-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      color: brushColor,
      widthRatio: brushWidthRatio,
      points: [pt],
    });
  };

  const handleDrawPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!isDrawingMode || !activeStroke) return;
    const pt = getNormalizedPoint(e.clientX, e.clientY);
    setActiveStroke((prev) =>
      prev ? { ...prev, points: [...prev.points, pt] } : null
    );
  };

  const handleDrawPointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!isDrawingMode || !activeStroke) return;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if not captured
    }
    onAddDoodleStroke(activeStroke);
    setActiveStroke(null);
  };

  const startDragItem = (
    e: React.PointerEvent,
    type: 'sticker' | 'text',
    uid: string,
    initialX: number,
    initialY: number
  ) => {
    if (isDrawingMode) return;
    e.stopPropagation();
    e.preventDefault();
    onSelectItem({ type, uid });

    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const startClientX = e.clientX;
    const startClientY = e.clientY;

    const handleMove = (moveEvt: PointerEvent) => {
      const dx = (moveEvt.clientX - startClientX) / rect.width;
      const dy = (moveEvt.clientY - startClientY) / rect.height;
      const nextX = Math.max(0.04, Math.min(0.96, initialX + dx));
      const nextY = Math.max(0.03, Math.min(0.97, initialY + dy));
      if (type === 'sticker') {
        onUpdateSticker(uid, { x: nextX, y: nextY });
      } else {
        onUpdateText(uid, { x: nextX, y: nextY });
      }
    };

    const handleUp = () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('pointercancel', handleUp);
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('pointercancel', handleUp);
  };

  const startTransformItem = (
    e: React.PointerEvent,
    type: 'sticker' | 'text',
    uid: string,
    centerXNorm: number,
    centerYNorm: number
  ) => {
    e.stopPropagation();
    e.preventDefault();
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const centerPxX = rect.left + centerXNorm * rect.width;
    const centerPxY = rect.top + centerYNorm * rect.height;

    const startDist = Math.hypot(e.clientX - centerPxX, e.clientY - centerPxY) || 1;
    const startAngle = Math.atan2(e.clientY - centerPxY, e.clientX - centerPxX);

    const existingSticker =
      type === 'sticker' ? stickers.find((s) => s.uid === uid) : undefined;
    const existingText =
      type === 'text' ? textOverlays.find((t) => t.uid === uid) : undefined;
    const baseScale = existingSticker?.scale ?? existingText?.sizeRatio ?? 0.16;
    const baseRotation = existingSticker?.rotation ?? existingText?.rotation ?? 0;

    const handleMove = (moveEvt: PointerEvent) => {
      const curDist = Math.hypot(moveEvt.clientX - centerPxX, moveEvt.clientY - centerPxY);
      const curAngle = Math.atan2(moveEvt.clientY - centerPxY, moveEvt.clientX - centerPxX);
      const ratio = curDist / startDist;
      const deltaDeg = ((curAngle - startAngle) * 180) / Math.PI;

      if (type === 'sticker') {
        onUpdateSticker(uid, {
          scale: Math.max(0.07, Math.min(0.45, baseScale * ratio)),
          rotation: Math.round(baseRotation + deltaDeg),
        });
      } else {
        onUpdateText(uid, {
          sizeRatio: Math.max(0.035, Math.min(0.14, baseScale * ratio)),
          rotation: Math.round(baseRotation + deltaDeg),
        });
      }
    };

    const handleUp = () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('pointercancel', handleUp);
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('pointercancel', handleUp);
  };

  const allStrokes = activeStroke ? [...doodles, activeStroke] : doodles;

  const filmSprocketYs = useMemo(() => {
    const arr: number[] = [];
    for (let y = 14; y < template.canvasHeight - 14; y += 28) {
      arr.push(y);
    }
    return arr;
  }, [template.canvasHeight]);

  return (
    <div className="flex flex-col items-center w-full">
      <div
        ref={containerRef}
        onClick={() => {
          if (!isDrawingMode) onSelectItem(null);
        }}
        style={{
          aspectRatio: `${template.canvasWidth} / ${template.canvasHeight}`,
          background: theme.gradientColors
            ? `linear-gradient(${theme.gradientAngle ?? 145}deg, ${theme.gradientColors[0]}, ${theme.gradientColors[1]})`
            : theme.bgColor,
        }}
        className={`relative w-full ${maxWidthClass} ${outerRadiusClass} shadow-[0_18px_50px_-18px_rgba(35,25,27,0.22)] border border-[#E8C5CC] overflow-hidden select-none transition-all duration-200`}
      >
        {/* Background Pattern SVG Layer */}
        <PatternSvgLayer
          width={template.canvasWidth}
          height={template.canvasHeight}
          patternType={theme.patternType}
          patternColor={theme.patternColor}
          accentColor={theme.accentColor || theme.photoBorderColor}
        />

        {/* Scallop / Stitched decorative inner outline */}
        {cornerStyle === 'scallop' && (
          <div
            className="pointer-events-none absolute inset-[2.2%] rounded-[12px] border-2 border-dashed"
            style={{ borderColor: theme.textColor, opacity: 0.22 }}
          />
        )}

        {/* Film Sprocket Edge Holes */}
        {cornerStyle === 'film' && (
          <svg
            className="pointer-events-none absolute inset-0 w-full h-full"
            viewBox={`0 0 ${template.canvasWidth} ${template.canvasHeight}`}
            preserveAspectRatio="none"
          >
            {filmSprocketYs.map((y) => (
              <g key={y} fill={theme.textColor} fillOpacity="0.2">
                <rect x="7" y={y} width="8" height="12" rx="2" />
                <rect x={template.canvasWidth - 15} y={y} width="8" height="12" rx="2" />
              </g>
            ))}
          </svg>
        )}

        {/* Photo Slots */}
        {template.slots.map((slot, idx) => {
          const photo = photos[idx];
          const resolvedSlotShape =
            slotShapeOverride && slotShapeOverride !== 'auto'
              ? slotShapeOverride
              : template.slotShape ?? 'rect';
          const isHeartSlot = resolvedSlotShape === 'heart';
          const effectiveSlotRadiusClass =
            resolvedSlotShape === 'circle'
              ? 'rounded-full'
              : resolvedSlotShape === 'arch'
                ? 'rounded-t-full rounded-b-[12px]'
                : slotRadiusClass;
          const leftPct = (slot.x / template.canvasWidth) * 100;
          const topPct = (slot.y / template.canvasHeight) * 100;
          const widthPct = (slot.width / template.canvasWidth) * 100;
          const heightPct = (slot.height / template.canvasHeight) * 100;

          const slotInner = photo ? (
            <PhotoBackdropFrame photoBg={photoBg} shape={bgShape}>
              <img
                src={photo}
                alt={`Strip pose ${idx + 1}`}
                draggable={false}
                className="w-full h-full object-cover pointer-events-none"
                style={{
                  filter:
                    [
                      filter.cssFilter === 'none' ? '' : filter.cssFilter,
                      softGlow > 0
                        ? `brightness(${(1 + softGlow * 0.0014).toFixed(3)}) contrast(${(1 - softGlow * 0.0012).toFixed(3)}) saturate(${(1 + softGlow * 0.001).toFixed(3)})`
                        : '',
                    ]
                      .filter(Boolean)
                      .join(' ') || undefined,
                }}
              />
              {softGlow > 0 && (
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    backgroundColor: '#FFF1F3',
                    opacity: Math.min(0.32, softGlow * 0.0032),
                    mixBlendMode: 'soft-light',
                  }}
                />
              )}
              {filter.tintColor && (
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    backgroundColor: filter.tintColor,
                    opacity: filter.tintOpacity ?? 0.25,
                    mixBlendMode:
                      (filter.tintBlend as React.CSSProperties['mixBlendMode']) ||
                      'soft-light',
                  }}
                />
              )}
              {vignette > 0 && (
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background: `radial-gradient(circle at center, transparent 36%, rgba(35,25,27,${Math.min(
                      0.65,
                      vignette * 0.0062
                    ).toFixed(3)}) 100%)`,
                  }}
                />
              )}
              {filmGrain && (
                <div
                  className="pointer-events-none absolute inset-0 opacity-20 mix-blend-overlay"
                  style={{
                    backgroundImage:
                      'radial-gradient(rgba(255,255,255,0.6) 0.6px, transparent 0.6px), radial-gradient(rgba(35,25,27,0.7) 0.6px, transparent 0.6px)',
                    backgroundSize: '6px 6px, 5px 5px',
                    backgroundPosition: '0 0, 2px 3px',
                  }}
                />
              )}
              {lightLeak && (
                <div
                  className="pointer-events-none absolute inset-0 mix-blend-screen"
                  style={{
                    background:
                      'radial-gradient(circle at 12% 14%, rgba(255, 182, 213, 0.56) 0%, rgba(253, 224, 138, 0.24) 45%, transparent 72%), radial-gradient(circle at 92% 88%, rgba(196, 181, 253, 0.42) 0%, rgba(186, 230, 253, 0.18) 50%, transparent 75%)',
                  }}
                />
              )}
              {sparkleDust && (
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 w-full h-full"
                >
                  <path d="M14 13 Q14 18 19 18 Q14 18 14 23 Q14 18 9 18 Q14 18 14 13 Z" fill="#FFFFFF" fillOpacity="0.92" />
                  <path d="M86 11 Q86 16 91 16 Q86 16 86 21 Q86 16 81 16 Q86 16 86 11 Z" fill="#FDE047" fillOpacity="0.88" />
                  <path d="M24 77 Q24 82 29 82 Q24 82 24 87 Q24 82 19 82 Q24 82 24 77 Z" fill="#F5DCE2" fillOpacity="0.9" />
                  <path d="M82 73 Q82 78 87 78 Q82 78 82 83 Q82 78 77 78 Q82 78 82 73 Z" fill="#FFFFFF" fillOpacity="0.92" />
                  <path d="M52 7 Q52 11 56 11 Q52 11 52 15 Q52 11 48 11 Q52 11 52 7 Z" fill="#BAE6FD" fillOpacity="0.84" />
                  <path d="M11 48 Q11 52 15 52 Q11 52 11 56 Q11 52 7 52 Q11 52 11 48 Z" fill="#DDD6FE" fillOpacity="0.84" />
                  <circle cx="19" cy="29" r="1.4" fill="#FFF8EF" fillOpacity="0.8" />
                  <circle cx="78" cy="25" r="1.3" fill="#FDE68A" fillOpacity="0.8" />
                  <circle cx="72" cy="86" r="1.5" fill="#F5DCE2" fillOpacity="0.8" />
                  <circle cx="32" cy="72" r="1.2" fill="#E0F2FE" fillOpacity="0.8" />
                </svg>
              )}
              {showFrameNumbers && !isHeartSlot && resolvedSlotShape !== 'circle' && (
                <span className="pointer-events-none absolute bottom-1.5 left-1.5 px-1.5 py-0.5 rounded-[4px] bg-[#53363D]/58 text-[#FFF8EF] font-mono text-[9px] font-semibold tracking-tight tabular-nums">
                  0{idx + 1} ♥
                </span>
              )}
              {polaroidFinish !== 'none' && (
                <>
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      boxShadow:
                        'inset 0 3px 9px rgba(35,25,27,0.24), inset 0 -1px 4px rgba(255,255,255,0.35)',
                    }}
                  />
                  {polaroidFinish === 'glossy' && (
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(125deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.06) 28%, rgba(255,255,255,0) 48%, rgba(255,255,255,0.12) 100%)',
                      }}
                    />
                  )}
                  {polaroidFinish === 'vintage' && (
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'radial-gradient(circle at center, rgba(251,233,204,0.08) 45%, rgba(120,76,42,0.26) 100%)',
                        mixBlendMode: 'multiply',
                      }}
                    />
                  )}
                </>
              )}
            </PhotoBackdropFrame>
          ) : (
            <PhotoBackdropFrame photoBg={photoBg} shape={bgShape}>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onRequestPhotoForSlot(idx);
                }}
                className={`w-full h-full flex flex-col items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  photoBg && bgShape !== 'none'
                    ? 'bg-[#FFF8EF]/70 text-[#53363D] hover:bg-[#FFF8EF]/85'
                    : 'text-[#916C75] hover:text-[#53363D] hover:bg-[#E7DBD4]/60'
                }`}
              >
                <Camera className="w-5 h-5" />
                <span className="text-xs font-medium">Add Pose {idx + 1}</span>
              </button>
            </PhotoBackdropFrame>
          );

          if (isHeartSlot) {
            return (
              <div
                key={idx}
                style={{
                  left: `${leftPct}%`,
                  top: `${topPct}%`,
                  width: `${widthPct}%`,
                  height: `${heightPct}%`,
                }}
                className="absolute"
              >
                <div
                  className={`w-full h-full overflow-hidden ${
                    !photo && (!photoBg || bgShape === 'none') ? 'bg-[#F5DCE2]' : ''
                  }`}
                  style={{
                    maskImage: `url("${SLOT_HEART_MASK_SVG}")`,
                    WebkitMaskImage: `url("${SLOT_HEART_MASK_SVG}")`,
                    maskSize: '100% 100%',
                    WebkitMaskSize: '100% 100%',
                    maskRepeat: 'no-repeat',
                    WebkitMaskRepeat: 'no-repeat',
                  }}
                >
                  {slotInner}
                </div>
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 w-full h-full"
                >
                  <path
                    d={SLOT_HEART_PATH}
                    fill="none"
                    stroke={theme.photoBorderColor}
                    strokeWidth={2.2}
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              </div>
            );
          }

          return (
            <div
              key={idx}
              style={{
                left: `${leftPct}%`,
                top: `${topPct}%`,
                width: `${widthPct}%`,
                height: `${heightPct}%`,
                borderColor: theme.photoBorderColor,
              }}
              className={`absolute overflow-hidden border ${effectiveSlotRadiusClass} bg-[#F5DCE2]`}
            >
              {slotInner}
            </div>
          );
        })}

        {/* Footer Caption & Date Stamp */}
        <div
          style={{
            top: `${(template.footerY / template.canvasHeight) * 100}%`,
            transform: 'translateY(-50%)',
          }}
          className="pointer-events-none absolute inset-x-4 flex flex-col items-center justify-center text-center"
        >
          {caption.trim() && (
            <p
              style={{ color: theme.textColor }}
              className={`${getCaptionFontClass(captionFont)} text-base sm:text-lg font-semibold leading-tight tracking-tight truncate max-w-full`}
            >
              {caption}
            </p>
          )}
          {showDate && (
            <p
              style={{ color: theme.subtleTextColor }}
              className="font-mono text-[10px] sm:text-[11px] tracking-wide mt-0.5"
            >
              {dateLabel}
            </p>
          )}
        </div>

        {/* Freehand Doodle SVG Layer */}
        <svg
          viewBox={`0 0 ${template.canvasWidth} ${template.canvasHeight}`}
          onPointerDown={handleDrawPointerDown}
          onPointerMove={handleDrawPointerMove}
          onPointerUp={handleDrawPointerUp}
          onPointerCancel={handleDrawPointerUp}
          className={`absolute inset-0 w-full h-full ${
            isDrawingMode
              ? 'pointer-events-auto cursor-crosshair touch-none z-30'
              : 'pointer-events-none z-10'
          }`}
        >
          {allStrokes.map((stroke) => (
            <path
              key={stroke.uid}
              d={buildSmoothSvgPath(
                stroke.points,
                template.canvasWidth,
                template.canvasHeight
              )}
              fill="none"
              stroke={stroke.color}
              strokeWidth={stroke.widthRatio * template.canvasWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}
        </svg>

        {/* Stickers Layer */}
        {stickers.map((item) => {
          const def = STICKER_LIBRARY.find((s) => s.id === item.stickerId);
          if (!def) return null;
          const isSelected =
            !isDrawingMode &&
            selectedItem?.type === 'sticker' &&
            selectedItem.uid === item.uid;

          return (
            <div
              key={item.uid}
              onPointerDown={(e) => startDragItem(e, 'sticker', item.uid, item.x, item.y)}
              onClick={(e) => e.stopPropagation()}
              style={{
                left: `${item.x * 100}%`,
                top: `${item.y * 100}%`,
                width: `${item.scale * 100}%`,
                transform: `translate(-50%, -50%) rotate(${item.rotation}deg)`,
              }}
              className={`absolute z-20 ${
                isDrawingMode
                  ? 'pointer-events-none'
                  : 'cursor-grab active:cursor-grabbing touch-none'
              } ${
                isSelected
                  ? 'ring-2 ring-[#C84B63] ring-offset-2 ring-offset-transparent rounded-lg'
                  : ''
              }`}
            >
              <div
                style={{
                  transform: item.flipX ? 'scaleX(-1)' : undefined,
                }}
              >
                <StickerSvg sticker={def} className="w-full h-auto drop-shadow-xs" />
              </div>

              {isSelected && (
                <>
                  <button
                    type="button"
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemoveSticker(item.uid);
                    }}
                    aria-label="Remove sticker"
                    className="absolute -top-3 -right-3 sm:-top-2.5 sm:-right-2.5 w-7 h-7 sm:w-6 sm:h-6 rounded-full bg-[#53363D] text-white flex items-center justify-center shadow-sm hover:bg-[#C84B63] transition-colors cursor-pointer touch-none"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onPointerDown={(e) =>
                      startTransformItem(e, 'sticker', item.uid, item.x, item.y)
                    }
                    aria-label="Resize and rotate sticker"
                    title="Drag to resize and rotate"
                    className="absolute -bottom-3 -right-3 sm:-bottom-2.5 sm:-right-2.5 w-7 h-7 sm:w-6 sm:h-6 rounded-full bg-[#C84B63] text-white flex items-center justify-center shadow-sm cursor-nwse-resize touch-none"
                  >
                    <RotateCw className="w-3.5 h-3.5 sm:w-3 sm:h-3" />
                  </button>
                </>
              )}
            </div>
          );
        })}

        {/* Custom Text Overlays Layer */}
        {textOverlays.map((overlay) => {
          const isSelected =
            !isDrawingMode &&
            selectedItem?.type === 'text' &&
            selectedItem.uid === overlay.uid;
          const fontCls = getCaptionFontClass(overlay.fontStyle);
          const badgeStyle = overlay.badgeStyle ?? 'outline';

          return (
            <div
              key={overlay.uid}
              onPointerDown={(e) => startDragItem(e, 'text', overlay.uid, overlay.x, overlay.y)}
              onClick={(e) => e.stopPropagation()}
              style={{
                left: `${overlay.x * 100}%`,
                top: `${overlay.y * 100}%`,
                transform: `translate(-50%, -50%) rotate(${overlay.rotation}deg)`,
                fontSize: `${Math.round(overlay.sizeRatio * containerWidth)}px`,
                color: badgeStyle === 'pill' ? '#FFF8EF' : overlay.color,
                backgroundColor:
                  badgeStyle === 'pill'
                    ? overlay.color
                    : badgeStyle === 'cream'
                      ? 'rgba(255, 253, 249, 0.94)'
                      : undefined,
                border:
                  badgeStyle === 'cream'
                    ? '1.5px solid #E8C5CC'
                    : badgeStyle === 'pill'
                      ? '1.5px solid rgba(255,253,249,0.75)'
                      : undefined,
                textShadow:
                  badgeStyle === 'outline'
                    ? '0 1px 0 rgba(255,253,249,0.95), 0 -1px 0 rgba(255,253,249,0.95), 1px 0 0 rgba(255,253,249,0.95), -1px 0 0 rgba(255,253,249,0.95)'
                    : undefined,
              }}
              className={`absolute z-20 whitespace-nowrap font-semibold ${fontCls} ${
                badgeStyle === 'pill'
                  ? 'px-3 py-1 rounded-full shadow-sm'
                  : badgeStyle === 'cream'
                    ? 'px-2.5 py-0.5 rounded-lg shadow-sm'
                    : 'px-2 py-0.5'
              } ${
                isDrawingMode
                  ? 'pointer-events-none'
                  : 'cursor-grab active:cursor-grabbing touch-none'
              } ${
                isSelected
                  ? 'ring-2 ring-[#C84B63] rounded-md'
                  : ''
              }`}
            >
              {overlay.text}

              {isSelected && (
                <>
                  <button
                    type="button"
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemoveText(overlay.uid);
                    }}
                    aria-label="Remove text"
                    className="absolute -top-3.5 -right-3.5 sm:-top-3 sm:-right-3 w-7 h-7 sm:w-6 sm:h-6 rounded-full bg-[#53363D] text-white flex items-center justify-center shadow-sm hover:bg-[#C84B63] transition-colors cursor-pointer touch-none"
                  >
                    <Trash2 className="w-3.5 h-3.5 sm:w-3 sm:h-3" />
                  </button>
                  <button
                    type="button"
                    onPointerDown={(e) =>
                      startTransformItem(e, 'text', overlay.uid, overlay.x, overlay.y)
                    }
                    aria-label="Resize and rotate text"
                    className="absolute -bottom-3.5 -right-3.5 sm:-bottom-3 sm:-right-3 w-7 h-7 sm:w-6 sm:h-6 rounded-full bg-[#C84B63] text-white flex items-center justify-center shadow-sm cursor-nwse-resize touch-none"
                  >
                    <RotateCw className="w-3.5 h-3.5 sm:w-3 sm:h-3" />
                  </button>
                </>
              )}
            </div>
          );
        })}
      </div>

      {/* Contextual Hint */}
      <p className="mt-3 text-xs text-[#916C75] text-center">
        {isDrawingMode
          ? 'Drawing mode active — sketch directly over your strip'
          : selectedItem
            ? 'Drag to move · Drag cherry corner handle to resize or rotate'
            : 'Tap any sticker or text to move, resize, or rotate'}
      </p>
    </div>
  );
};
