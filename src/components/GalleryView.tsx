import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Book,
  BookOpen,
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  Heart,
  ImagePlus,
  LayoutGrid,
  RotateCw,
  Search,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import {
  JournalPaperStyle,
  SavedStrip,
  WashiTapeStyle,
} from '../types/photobooth';
import {
  copyPngDataUrlToClipboard,
  triggerPngDownload,
} from '../utils/canvasExport';
import { renderScrapbookSpreadToDataUrl } from '../utils/scrapbookExport';
import {
  ScrapbookCoverFace,
  ScrapbookInsideCoverFace,
} from './ScrapbookCover';
import { ShareStripBar } from './ShareStripBar';

interface GalleryViewProps {
  strips: SavedStrip[];
  onUpdateStrip: (id: string, patch: Partial<SavedStrip>) => void;
  onAddScrapbookPhoto: (dataUrl: string, title: string) => void;
  onDeleteStrip: (id: string) => void;
  onClearAllStrips: () => void;
  onStartNewBooth: () => void;
}

type BookPhase = 'closed' | 'opening' | 'open' | 'closing';

interface PageFlipState {
  dir: 'next' | 'prev';
  paper: JournalPaperStyle;
  token: number;
}

const WASHI_OPTIONS: Array<{ id: WashiTapeStyle; label: string; bg: string }> = [
  { id: 'pink-gingham', label: 'Pink Gingham', bg: 'repeating-linear-gradient(90deg, #FFD1E6 0 8px, #FF9EC4 8px 16px)' },
  { id: 'sakura-hearts', label: 'Sakura Hearts', bg: 'linear-gradient(90deg, #FFE0EE, #F5DCE2)' },
  { id: 'blush-stripes', label: 'Blush Stripes', bg: 'repeating-linear-gradient(-45deg, #F5DCE2 0 6px, #F472B6 6px 10px)' },
  { id: 'pearl-lace', label: 'Pearl Lace', bg: 'linear-gradient(90deg, #FFF8EF, #FFD6E8)' },
  { id: 'strawberry-dots', label: 'Berry Dots', bg: 'radial-gradient(circle, #C84B63 2px, #FFC2DC 2px)' },
];

const PAPER_OPTIONS: Array<{ id: JournalPaperStyle; label: string }> = [
  { id: 'blush-lined', label: 'Lined Pink' },
  { id: 'pink-grid', label: 'Pink Grid' },
  { id: 'sakura-dots', label: 'Dot Grid' },
  { id: 'cream-diary', label: 'Ivory Diary' },
];

const MOOD_OPTIONS = [
  'Dreamy',
  'Besties',
  'Core Memory',
  'Sweet Day',
  'Cozy',
  'Main Character',
];

const DIARY_PROMPTS = [
  'Today’s highlight: ',
  'Song on repeat: ',
  'Who I was with: ',
  'Favorite little moment: ',
];

function getPaperStyleCss(paper: JournalPaperStyle): React.CSSProperties {
  if (paper === 'pink-grid') {
    return {
      backgroundColor: '#FFF8EF',
      backgroundImage:
        'linear-gradient(to right, #FCE1EE 1px, transparent 1px), linear-gradient(to bottom, #FCE1EE 1px, transparent 1px)',
      backgroundSize: '24px 24px',
    };
  }
  if (paper === 'sakura-dots') {
    return {
      backgroundColor: '#FFF8EF',
      backgroundImage: 'radial-gradient(#EAB5C1 1.35px, transparent 1.35px)',
      backgroundSize: '20px 20px',
    };
  }
  if (paper === 'cream-diary') {
    return {
      backgroundColor: '#FFFDF8',
      backgroundImage:
        'repeating-linear-gradient(to bottom, transparent 0 27px, #F4E0E8 27px 28px)',
    };
  }
  return {
    backgroundColor: '#FFF8EF',
    backgroundImage:
      'repeating-linear-gradient(to bottom, transparent 0 27px, #F5DCE2 27px 28px)',
  };
}

const WashiTapeStrip: React.FC<{ styleId: WashiTapeStyle; className?: string }> = ({
  styleId,
  className = '',
}) => {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative h-6 w-28 sm:w-32 shadow-xs border border-[#C84B63]/20 flex items-center justify-center overflow-hidden ${className}`}
      style={{
        background:
          WASHI_OPTIONS.find((w) => w.id === styleId)?.bg ?? WASHI_OPTIONS[0].bg,
        opacity: 0.9,
      }}
    >
      {styleId === 'sakura-hearts' && (
        <span className="text-[11px] tracking-[0.45em] text-[#A93B50] font-bold pl-1">
          ♥♥♥♥
        </span>
      )}
      {styleId === 'pearl-lace' && (
        <span className="text-[10px] tracking-[0.35em] text-[#C84B63]/75 font-bold pl-1">
          ✿✿✿✿
        </span>
      )}
      {styleId === 'strawberry-dots' && (
        <span className="text-[10px] tracking-[0.45em] text-[#C84B63]/80 font-bold pl-1">
          ••••
        </span>
      )}
    </div>
  );
};

/**
 * Shared rose-gold binding rings + hanging cherry satin ribbon bookmark down the exact center seam.
 */
const BookSpineHardware: React.FC = () => (
  <>
    {/* Punched Center Crease & Spine Shadow Line */}
    <div
      aria-hidden="true"
      className="hidden lg:block absolute inset-y-0 left-1/2 -translate-x-1/2 w-5 pointer-events-none z-20"
      style={{
        background:
          'linear-gradient(90deg, transparent 0%, rgba(59,33,20,0.18) 38%, rgba(40,20,12,0.34) 50%, rgba(59,33,20,0.18) 62%, transparent 100%)',
      }}
    />

    {/* 6 Rose-Gold / Champagne-Brass Binding Rings */}
    <div
      aria-hidden="true"
      className="hidden lg:flex flex-col justify-evenly items-center pointer-events-none absolute left-1/2 top-7 bottom-7 -translate-x-1/2 z-30 w-10"
    >
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="relative flex items-center justify-center w-full">
          {/* Left & Right punched paper holes */}
          <span className="absolute left-0.5 w-2.5 h-2.5 rounded-full bg-[#4B2C1D]/70 shadow-inner" />
          <span className="absolute right-0.5 w-2.5 h-2.5 rounded-full bg-[#4B2C1D]/70 shadow-inner" />
          {/* Curved metallic clasp ring */}
          <span
            className="relative z-10 w-8 h-3 rounded-full border border-[#7A5138] shadow-[0_2px_4px_rgba(40,20,12,0.45)]"
            style={{
              background:
                'linear-gradient(180deg, #F5E2CC 0%, #D9A986 45%, #8F5E3F 100%)',
            }}
          />
        </div>
      ))}
    </div>

    {/* Hanging Cherry Satin Ribbon Bookmark */}
    <div
      aria-hidden="true"
      className="hidden lg:flex flex-col items-center pointer-events-none absolute left-1/2 -translate-x-1/2 -bottom-9 z-10 animate-ribbon-sway"
    >
      <div className="w-4 h-12 bg-gradient-to-b from-[#A93B50] via-[#C84B63] to-[#D45A72] shadow-md relative">
        <div
          className="absolute bottom-0 inset-x-0 h-3 bg-[#FFF8EF]"
          style={{ clipPath: 'polygon(0 100%, 50% 0, 100% 100%)' }}
        />
      </div>
    </div>
  </>
);

/**
 * Stacked cream/blush paper block thickness along the left, right & bottom outer edges.
 */
const StackedPageEdges: React.FC = () => (
  <>
    <div
      aria-hidden="true"
      className="hidden lg:block absolute top-5 bottom-4 left-2 w-2.5 rounded-l-[10px] border-l border-y border-[#DFC7BE] pointer-events-none"
      style={{
        background:
          'repeating-linear-gradient(90deg, #FFF8EF 0 2px, #EDD8D0 2px 3px)',
      }}
    />
    <div
      aria-hidden="true"
      className="hidden lg:block absolute top-5 bottom-4 right-2 w-2.5 rounded-r-[10px] border-r border-y border-[#DFC7BE] pointer-events-none"
      style={{
        background:
          'repeating-linear-gradient(90deg, #EDD8D0 0 1px, #FFF8EF 1px 3px)',
      }}
    />
    <div
      aria-hidden="true"
      className="hidden lg:block absolute bottom-2 left-4 right-4 h-2 rounded-b-[10px] border-b border-[#DFC7BE] pointer-events-none"
      style={{
        background:
          'repeating-linear-gradient(180deg, #FFF8EF 0 2px, #EBD5CD 2px 3px)',
      }}
    />
  </>
);

export const GalleryView: React.FC<GalleryViewProps> = ({
  strips,
  onUpdateStrip,
  onAddScrapbookPhoto,
  onDeleteStrip,
  onClearAllStrips,
  onStartNewBooth,
}) => {
  const importInputRef = useRef<HTMLInputElement | null>(null);
  const phaseTimerRef = useRef<number | null>(null);
  const swapTimerRef = useRef<number | null>(null);
  const flipEndTimerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  const [viewMode, setViewMode] = useState<'journal' | 'grid'>('journal');
  const [bookPhase, setBookPhase] = useState<BookPhase>('closed');
  const [isCoverFoldedOpen, setIsCoverFoldedOpen] = useState(false);
  const [pageFlip, setPageFlip] = useState<PageFlipState | null>(null);
  const [settleToken, setSettleToken] = useState(0);
  const [pageIndex, setPageIndex] = useState<number>(0);
  const [onlyFavorites, setOnlyFavorites] = useState<boolean>(false);
  const [lightboxStrip, setLightboxStrip] = useState<SavedStrip | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [confirmClearAll, setConfirmClearAll] = useState(false);
  const [exportingSpread, setExportingSpread] = useState(false);

  const clearTimers = () => {
    if (phaseTimerRef.current !== null) {
      window.clearTimeout(phaseTimerRef.current);
      phaseTimerRef.current = null;
    }
    if (swapTimerRef.current !== null) {
      window.clearTimeout(swapTimerRef.current);
      swapTimerRef.current = null;
    }
    if (flipEndTimerRef.current !== null) {
      window.clearTimeout(flipEndTimerRef.current);
      flipEndTimerRef.current = null;
    }
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const handleOpenJournal = () => {
    if (bookPhase !== 'closed') return;
    clearTimers();
    setBookPhase('opening');
    // Double-rAF guarantees the browser commits rotateY(0deg) & translateX(-25%) before transitioning
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = window.requestAnimationFrame(() => {
        setIsCoverFoldedOpen(true);
      });
    });
    phaseTimerRef.current = window.setTimeout(() => {
      setBookPhase('open');
    }, 940);
  };

  const handleCloseJournal = () => {
    if (bookPhase !== 'open' && bookPhase !== 'opening') return;
    clearTimers();
    setPageFlip(null);
    setViewMode('journal');
    setIsCoverFoldedOpen(true);
    setBookPhase('closing');
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = window.requestAnimationFrame(() => {
        setIsCoverFoldedOpen(false);
      });
    });
    phaseTimerRef.current = window.setTimeout(() => {
      setBookPhase('closed');
    }, 940);
  };

  const filteredStrips = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return strips.filter((s) => {
      if (onlyFavorites && !s.favorite) return false;
      if (!q) return true;
      return (
        s.caption.toLowerCase().includes(q) ||
        s.templateName.toLowerCase().includes(q) ||
        (s.journalNote ?? '').toLowerCase().includes(q) ||
        (s.moodTag ?? '').toLowerCase().includes(q)
      );
    });
  }, [strips, searchQuery, onlyFavorites]);

  useEffect(() => {
    if (filteredStrips.length === 0) {
      setPageIndex(0);
    } else if (pageIndex >= filteredStrips.length) {
      setPageIndex(filteredStrips.length - 1);
    }
  }, [filteredStrips.length, pageIndex]);

  const activeStrip = filteredStrips[pageIndex] ?? null;
  const activeWashi: WashiTapeStyle = activeStrip?.washiStyle ?? 'pink-gingham';
  const activePaper: JournalPaperStyle = activeStrip?.paperStyle ?? 'blush-lined';
  const activeTilt = activeStrip?.pageTilt ?? -1.5;

  const goToPage = (nextIdx: number, dir: 'next' | 'prev') => {
    if (nextIdx === pageIndex || filteredStrips.length <= 1) return;
    if (swapTimerRef.current !== null) window.clearTimeout(swapTimerRef.current);
    if (flipEndTimerRef.current !== null) window.clearTimeout(flipEndTimerRef.current);

    setPageFlip({ dir, paper: activePaper, token: Date.now() });

    // Swap target page content right as the leaf crosses the center spine
    swapTimerRef.current = window.setTimeout(() => {
      setPageIndex(nextIdx);
      setSettleToken((t) => t + 1);
    }, 240);

    flipEndTimerRef.current = window.setTimeout(() => {
      setPageFlip(null);
    }, 580);
  };

  const handleCopy = async (strip: SavedStrip) => {
    const ok = await copyPngDataUrlToClipboard(strip.dataUrl);
    if (ok) {
      setCopiedId(strip.id);
      window.setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const handleImportPhoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result);
      const baseName = file.name.replace(/\.[^.]+$/, '').slice(0, 28) || 'Scrapbook Memory';
      onAddScrapbookPhoto(result, baseName);
      setViewMode('journal');
      setBookPhase('open');
      setIsCoverFoldedOpen(true);
      setPageIndex(0);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleExportScrapbookSpread = async () => {
    if (!activeStrip || exportingSpread) return;
    setExportingSpread(true);
    try {
      const spreadUrl = await renderScrapbookSpreadToDataUrl(
        activeStrip,
        pageIndex + 1
      );
      triggerPngDownload(
        spreadUrl,
        `kiss-and-capture-journal-page-${pageIndex + 1}-${activeStrip.id}.png`
      );
    } finally {
      setExportingSpread(false);
    }
  };

  const jumpOpenInstant = () => {
    if (bookPhase !== 'open') {
      clearTimers();
      setIsCoverFoldedOpen(true);
      setBookPhase('open');
    }
  };

  const hiddenImportInput = (
    <input
      ref={importInputRef}
      type="file"
      accept="image/*"
      onChange={handleImportPhoto}
      className="hidden"
    />
  );

  // Unified Left + Right Page Content Renderer (used inside the exact-dimension hardcover frame)
  const renderOpenSpreadPages = () => {
    if (strips.length === 0) {
      return (
        <div className="relative grid grid-cols-1 lg:grid-cols-2 w-full h-full">
          {/* LEFT PAGE: Empty Taped Frame */}
          <div
            style={getPaperStyleCss('sakura-dots')}
            className="relative rounded-t-[14px] lg:rounded-l-[14px] lg:rounded-tr-none border border-[#E8C5CC] p-6 sm:p-8 flex flex-col justify-between min-h-[340px] lg:min-h-0 lg:h-full shadow-[inset_-14px_0_24px_-18px_rgba(83,54,61,0.18)]"
          >
            <div className="flex items-center justify-between text-xs font-mono text-[#916C75]">
              <span>Page 01 of 01</span>
              <span>First Memory</span>
            </div>

            <div className="flex-1 flex items-center justify-center py-6">
              <div className="relative -rotate-2 bg-[#FFF8EF] p-4 pb-8 rounded-xl border border-[#E8C5CC] shadow-[0_18px_36px_-14px_rgba(83,54,61,0.24)] w-full max-w-[260px] text-center">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rotate-1">
                  <WashiTapeStrip styleId="pink-gingham" />
                </div>
                <div className="aspect-[3/4] rounded-lg border-2 border-dashed border-[#EAB5C1] bg-[#FFF1F3]/75 flex flex-col items-center justify-center p-5 gap-2">
                  <BookOpen className="w-8 h-8 text-[#C84B63]/75" />
                  <p className="font-script text-xl text-[#53363D] leading-tight">
                    Your first photo strip goes right here
                  </p>
                </div>
                <p className="mt-3 font-script text-lg text-[#C84B63]">
                  Love at first flash. 💋
                </p>
              </div>
            </div>

            <p className="text-xs text-[#916C75] text-center">
              Taped with pink gingham washi
            </p>
          </div>

          {/* RIGHT PAGE: Empty CTA */}
          <div
            style={getPaperStyleCss('blush-lined')}
            className="relative rounded-b-[14px] lg:rounded-r-[14px] lg:rounded-bl-none border border-t-0 lg:border-t lg:border-l-0 border-[#E8C5CC] p-6 sm:p-10 flex flex-col items-center justify-center text-center min-h-[360px] lg:min-h-0 lg:h-full shadow-[inset_14px_0_24px_-18px_rgba(83,54,61,0.18)]"
          >
            <div className="w-14 h-14 rounded-2xl bg-[#F5DCE2] text-[#A93B50] flex items-center justify-center mb-4">
              <BookOpen className="w-7 h-7" />
            </div>
            <h2 className="font-display text-2xl sm:text-[26px] font-bold tracking-tight text-[#53363D] mb-2">
              Start your pink keepsake scrapbook
            </h2>
            <p className="text-sm text-[#916C75] max-w-sm mb-6 leading-relaxed">
              Every photo strip you save lands in your interactive journal with patterned washi tape, handwritten notes, and printable 2-page spreads.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onStartNewBooth}
                className="btn-cherry-capture inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-[#FFF8EF] text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Camera className="w-4 h-4" />
                Open Photo Booth
              </button>
              <button
                type="button"
                onClick={() => importInputRef.current?.click()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#E8C5CC] bg-[#FFF8EF] text-[#53363D] text-sm font-medium hover:bg-[#F5DCE2] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ImagePlus className="w-4 h-4" />
                Paste Photo
              </button>
            </div>
          </div>
        </div>
      );
    }

    if (filteredStrips.length === 0 || !activeStrip) {
      return (
        <div className="relative grid grid-cols-1 lg:grid-cols-2 w-full h-full">
          <div
            style={getPaperStyleCss('sakura-dots')}
            className="rounded-t-[14px] lg:rounded-l-[14px] lg:rounded-tr-none border border-[#E8C5CC] p-8 flex items-center justify-center min-h-[280px] lg:h-full shadow-[inset_-14px_0_24px_-18px_rgba(83,54,61,0.18)]"
          >
            <p className="font-script text-2xl text-[#916C75] text-center">
              Nothing bookmarked on this page yet…
            </p>
          </div>
          <div
            style={getPaperStyleCss('blush-lined')}
            className="rounded-b-[14px] lg:rounded-r-[14px] lg:rounded-bl-none border border-t-0 lg:border-t lg:border-l-0 border-[#E8C5CC] p-8 flex flex-col items-center justify-center text-center min-h-[280px] lg:h-full gap-4 shadow-[inset_14px_0_24px_-18px_rgba(83,54,61,0.18)]"
          >
            <p className="text-sm text-[#916C75] max-w-xs">
              {onlyFavorites
                ? 'No favorited memories yet — click the heart on any scrapbook page to bookmark it.'
                : `No scrapbook memories match “${searchQuery}”.`}
            </p>
            <button
              type="button"
              onClick={() => {
                setOnlyFavorites(false);
                setSearchQuery('');
              }}
              className="px-4 py-2 rounded-xl border border-[#E8C5CC] bg-[#FFF8EF] text-xs font-semibold text-[#53363D] hover:bg-[#F5DCE2] transition-colors cursor-pointer"
            >
              Show All Memories
            </button>
          </div>
        </div>
      );
    }

    return (
      <div
        key={settleToken}
        className="relative grid grid-cols-1 lg:grid-cols-2 w-full h-full animate-book-page-settle"
      >
        {/* LEFT PAGE: Taped Photo Strip Pinboard */}
        <div
          style={getPaperStyleCss(activePaper)}
          className="relative rounded-t-[14px] lg:rounded-l-[14px] lg:rounded-tr-none border border-[#E8C5CC] p-5 sm:p-6 lg:pr-8 flex flex-col justify-between min-h-[480px] lg:min-h-0 lg:h-full shadow-[inset_-16px_0_26px_-18px_rgba(83,54,61,0.22)] overflow-hidden"
        >
          <div className="flex items-center justify-between gap-3 text-xs font-mono text-[#53363D]">
            <span className="tabular-nums">
              Page 0{pageIndex + 1} of 0{filteredStrips.length}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  onUpdateStrip(activeStrip.id, {
                    favorite: !activeStrip.favorite,
                  })
                }
                aria-label="Bookmark favorite memory"
                title={
                  activeStrip.favorite ? 'Remove favorite' : 'Bookmark favorite'
                }
                className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                  activeStrip.favorite
                    ? 'bg-[#F5DCE2] border-[#C84B63]/60 text-[#A93B50]'
                    : 'bg-white/80 border-[#E8C5CC] text-[#916C75] hover:text-[#A93B50]'
                }`}
              >
                <Heart
                  className={`w-4 h-4 ${
                    activeStrip.favorite ? 'fill-[#C84B63] text-[#C84B63]' : ''
                  }`}
                />
              </button>
              <button
                type="button"
                onClick={() => {
                  const tilts = [-2.5, -1, 0, 1.5, 2.5];
                  const idx = tilts.indexOf(activeTilt);
                  onUpdateStrip(activeStrip.id, {
                    pageTilt: tilts[(idx + 1) % tilts.length],
                  });
                }}
                title="Adjust strip tilt angle"
                aria-label="Adjust strip tilt"
                className="p-1.5 rounded-lg border border-[#E8C5CC] bg-white/80 text-[#916C75] hover:text-[#53363D] transition-colors cursor-pointer"
              >
                <RotateCw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Taped Strip Display */}
          <div className="flex-1 min-h-0 flex items-center justify-center py-4">
            <div
              style={{ transform: `rotate(${activeTilt}deg)` }}
              className="relative transition-transform duration-200 group max-h-full"
            >
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 -rotate-2 z-10">
                <WashiTapeStrip styleId={activeWashi} />
              </div>
              <button
                type="button"
                onClick={() => setLightboxStrip(activeStrip)}
                className="block rounded-xl overflow-hidden shadow-[0_18px_36px_-12px_rgba(59,24,38,0.34)] border border-white cursor-zoom-in"
              >
                <img
                  src={activeStrip.dataUrl}
                  alt={activeStrip.caption || activeStrip.templateName}
                  className="max-h-[380px] lg:max-h-[410px] w-auto object-contain bg-white group-hover:scale-[1.015] transition-transform duration-150"
                />
              </button>
            </div>
          </div>

          {/* Left Page Quick Actions */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#E8C5CC]/70">
            <span className="text-xs text-[#916C75]">
              Click photo to share or zoom
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  triggerPngDownload(
                    activeStrip.dataUrl,
                    `kiss-and-capture-${activeStrip.id}.png`
                  )
                }
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#E8C5CC] bg-white/90 text-xs font-medium text-[#53363D] hover:bg-[#FFF1F3] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Strip PNG
              </button>
              <button
                type="button"
                onClick={() => setLightboxStrip(activeStrip)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#F5DCE2] border border-[#EAB5C1] text-xs font-semibold text-[#53363D] hover:bg-[#EAB5C1]/50 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Share
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT PAGE: Handwritten Memory Diary & Customization */}
        <div
          style={getPaperStyleCss(activePaper)}
          className="relative rounded-b-[14px] lg:rounded-r-[14px] lg:rounded-bl-none border border-t-0 lg:border-t lg:border-l-0 border-[#E8C5CC] p-5 sm:p-6 lg:pl-8 flex flex-col justify-between min-h-[480px] lg:min-h-0 lg:h-full shadow-[inset_16px_0_26px_-18px_rgba(83,54,61,0.22)] overflow-hidden"
        >
          <div className="space-y-3 min-h-0">
            {/* Clean unboxed typographic metadata */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#53363D]">
              <div className="flex items-center gap-2 font-mono">
                <span>
                  {new Date(activeStrip.createdAt).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeStrip.templateName}</span>
              </div>

              <button
                type="button"
                onClick={() => onDeleteStrip(activeStrip.id)}
                title="Delete scrapbook page"
                aria-label="Delete scrapbook page"
                className="p-1.5 rounded-lg text-[#916C75] hover:text-[#A93B50] hover:bg-[#F5DCE2] transition-colors cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            {/* Editable Title */}
            <input
              type="text"
              maxLength={42}
              value={activeStrip.caption}
              onChange={(e) =>
                onUpdateStrip(activeStrip.id, { caption: e.target.value })
              }
              placeholder="Give this memory a title…"
              className="w-full bg-transparent border-b border-dashed border-[#EAB5C1] pb-1 font-display text-xl sm:text-[22px] font-bold text-[#53363D] focus:outline-none focus:border-[#C84B63]"
            />

            {/* Mood Selector */}
            <div className="flex flex-wrap items-center gap-1.5">
              {MOOD_OPTIONS.map((mood) => {
                const selected = activeStrip.moodTag === mood;
                return (
                  <button
                    key={mood}
                    type="button"
                    onClick={() =>
                      onUpdateStrip(activeStrip.id, {
                        moodTag: selected ? undefined : mood,
                      })
                    }
                    className={`px-2.5 py-1 rounded-lg border text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selected
                        ? 'bg-[#F5DCE2] border-[#C84B63] text-[#53363D]'
                        : 'bg-white/80 border-[#E8C5CC] text-[#916C75] hover:text-[#53363D]'
                    }`}
                  >
                    {mood}
                  </button>
                );
              })}
            </div>

            {/* Diary Textarea */}
            <div className="space-y-2">
              <textarea
                rows={5}
                maxLength={420}
                value={activeStrip.journalNote ?? ''}
                onChange={(e) =>
                  onUpdateStrip(activeStrip.id, {
                    journalNote: e.target.value,
                  })
                }
                placeholder="Write your journal note here — who you were with, what song was playing, or a sweet memory from today…"
                className="w-full bg-[#FFF8EF]/75 rounded-xl border border-[#E8C5CC] p-3 font-script text-xl leading-[1.35] text-[#53363D] placeholder:text-[#A8848D] focus:outline-none focus:border-[#C84B63] resize-none"
              />
              <div className="flex flex-wrap items-center gap-1.5">
                {DIARY_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => {
                      const current = activeStrip.journalNote ?? '';
                      const prefix = current && !current.endsWith('\n') ? '\n' : '';
                      onUpdateStrip(activeStrip.id, {
                        journalNote: `${current}${prefix}${prompt}`.slice(0, 420),
                      });
                    }}
                    className="px-2 py-1 rounded-md border border-[#E8C5CC] bg-white/85 text-[11px] font-medium text-[#916C75] hover:text-[#53363D] hover:bg-[#FFF1F3] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    + {prompt.replace(': ', '')}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Washi Tape, Paper Texture & Export Spread Footer */}
          <div className="pt-3 mt-3 border-t border-[#E8C5CC]/80 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-semibold text-[#916C75]">
                  Washi Tape:
                </span>
                <div className="flex items-center gap-1.5">
                  {WASHI_OPTIONS.map((w) => (
                    <button
                      key={w.id}
                      type="button"
                      title={w.label}
                      aria-label={`Select ${w.label} tape`}
                      onClick={() =>
                        onUpdateStrip(activeStrip.id, { washiStyle: w.id })
                      }
                      style={{ background: w.bg }}
                      className={`w-6 h-4 rounded-sm border transition-transform cursor-pointer ${
                        activeWashi === w.id
                          ? 'scale-115 ring-2 ring-[#C84B63] border-[#53363D]/40'
                          : 'border-[#C84B63]/25 hover:scale-105'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-1 p-0.5 bg-[#F5DCE2] rounded-lg">
                {PAPER_OPTIONS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() =>
                      onUpdateStrip(activeStrip.id, { paperStyle: p.id })
                    }
                    className={`px-2 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activePaper === p.id
                        ? 'bg-white text-[#53363D] shadow-xs'
                        : 'text-[#916C75] hover:text-[#53363D]'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    goToPage(
                      (pageIndex - 1 + filteredStrips.length) %
                        filteredStrips.length,
                      'prev'
                    )
                  }
                  disabled={filteredStrips.length <= 1}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-[#E8C5CC] bg-white text-xs font-medium text-[#53363D] hover:bg-[#FFF1F3] disabled:opacity-40 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() =>
                    goToPage(
                      (pageIndex + 1) % filteredStrips.length,
                      'next'
                    )
                  }
                  disabled={filteredStrips.length <= 1}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-[#E8C5CC] bg-white text-xs font-medium text-[#53363D] hover:bg-[#FFF1F3] disabled:opacity-40 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Next
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleExportScrapbookSpread}
                disabled={exportingSpread}
                className="btn-cherry-capture inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-[#FFF8EF] text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
              >
                <Download className="w-3.5 h-3.5" />
                {exportingSpread ? 'Saving Page…' : 'Save Spread PNG'}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  /**
   * Unified 3D Hardcover Book Stage — identical outer frame & page dimensions
   * when closed (brown stitched leather cover with stickers), opening, open, and closing.
   */
  const renderUnifiedBookStage = () => {
    const showCoverLeafOnDesktop = bookPhase !== 'open';
    const coverRotate = isCoverFoldedOpen ? -180 : 0;
    const bookTranslate = isCoverFoldedOpen ? 'lg:translate-x-0' : 'lg:-translate-x-1/4';
    const openSpreadVisible = bookPhase !== 'closed';

    return (
      <div className="space-y-6">
        {/* === DESKTOP (lg+): TRUE COHESIVE 3D HINGED HARDCOVER BOOK === */}
        <div className="hidden lg:block book-stage-3d py-3 pb-10">
          <div
            className={`relative max-w-[1060px] w-full h-[636px] mx-auto book-glide-3d ${bookTranslate}`}
          >
            {/* OPEN TWO-PAGE BROWN LEATHERETTE HARDCOVER SHELL (exact 2W × H frame) */}
            <div
              className={`relative w-full h-full rounded-[24px] leather-cover-surface border border-[#3B2114] p-3.5 shadow-[0_32px_68px_-22px_rgba(67,38,25,0.52)] transition-opacity duration-300 ${
                openSpreadVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            >
              {/* Subtle Cream Stitching Around Outer Hardcover Lip */}
              <div
                aria-hidden="true"
                className="absolute inset-[5px] rounded-[20px] border border-dashed border-[#F7DEC9]/32 pointer-events-none"
              />

              {/* Stacked Cream Paper Edges on Left, Right, and Bottom */}
              <StackedPageEdges />

              {/* Center Rose-Gold Binding Rings + Hanging Cherry Ribbon */}
              <BookSpineHardware />

              {/* Inner Open 2-Page Spread */}
              <div className="relative z-10 w-full h-full">
                {renderOpenSpreadPages()}

                {/* 3D Turning Paper Leaf Overlay on Prev / Next Page Flips */}
                {pageFlip && (
                  <div
                    key={pageFlip.token}
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-0 bottom-0 w-1/2 z-40 ${
                      pageFlip.dir === 'next'
                        ? 'left-1/2 animate-book-leaf-next'
                        : 'left-0 animate-book-leaf-prev'
                    }`}
                  >
                    {/* Front side of flipping sheet */}
                    <div
                      style={getPaperStyleCss(pageFlip.paper)}
                      className={`book-face-front absolute inset-0 border border-[#E8C5CC] shadow-2xl ${
                        pageFlip.dir === 'next'
                          ? 'rounded-r-[14px]'
                          : 'rounded-l-[14px]'
                      }`}
                    >
                      <div className="absolute inset-0 bg-gradient-to-l from-[#53363D]/18 via-transparent to-white/25 animate-book-leaf-shadow" />
                    </div>
                    {/* Back side of flipping sheet */}
                    <div
                      style={getPaperStyleCss(pageFlip.paper)}
                      className={`book-face-back absolute inset-0 border border-[#E8C5CC] shadow-2xl ${
                        pageFlip.dir === 'next'
                          ? 'rounded-l-[14px]'
                          : 'rounded-r-[14px]'
                      }`}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-[#53363D]/16 via-transparent to-white/20" />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* CLOSED BOOK RIGHT-EDGE STACKED PAGES (visible cleanly when closed) */}
            {bookPhase === 'closed' && (
              <>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2 bottom-2 left-1/2 right-[-10px] rounded-r-[20px] border border-[#E0C8BC] shadow-[0_24px_50px_-16px_rgba(67,38,25,0.38)]"
                  style={{
                    background:
                      'repeating-linear-gradient(90deg, #FFF8EF 0 2px, #EDD8D0 2px 3.5px)',
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1 bottom-1 left-1/2 right-[-5px] rounded-r-[20px] border border-[#E8D2C6] bg-[#FFF8EF]"
                />
              </>
            )}

            {/* HINGED BROWN LEATHERETTE FRONT COVER LEAF (exact right half: 1W × H, hinges around left-1/2 spine) */}
            {showCoverLeafOnDesktop && (
              <div
                className="book-cover-hinge absolute top-0 bottom-0 left-1/2 right-0 z-40"
                style={{
                  transform: `rotateY(${coverRotate}deg)`,
                  pointerEvents: bookPhase === 'closed' ? 'auto' : 'none',
                }}
              >
                {/* FRONT: Brown Stitched Hardcover + Girlie Die-Cut Stickers */}
                <div className="book-face-front absolute inset-0">
                  <ScrapbookCoverFace
                    memoryCount={strips.length}
                    onOpen={handleOpenJournal}
                    disabled={bookPhase !== 'closed'}
                  />
                </div>
                {/* BACK: Blush Dotted Inside Front Cover Endpaper + Ex Libris */}
                <div className="book-face-back absolute inset-0">
                  <ScrapbookInsideCoverFace />
                </div>
              </div>
            )}
          </div>

          {bookPhase === 'closed' && (
            <p className="mt-5 text-xs text-[#916C75] text-center">
              Click the journal cover to flip open your keepsake pages
            </p>
          )}
        </div>

        {/* === MOBILE (< lg): COHESIVE BROWN COVER + MATCHING FRAME === */}
        <div className="lg:hidden book-stage-3d py-2">
          {bookPhase === 'closed' || bookPhase === 'closing' ? (
            <div className="flex flex-col items-center">
              <div
                className={`relative w-full max-w-[440px] h-[560px] mx-auto ${
                  bookPhase === 'closing' ? 'animate-book-mobile-close' : ''
                }`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-2 left-2 -right-2 rounded-r-[22px] border border-[#E0C8BC] bg-[#FFF8EF] shadow-md"
                />
                <div className="relative w-full h-full">
                  <ScrapbookCoverFace
                    memoryCount={strips.length}
                    onOpen={handleOpenJournal}
                    disabled={bookPhase !== 'closed'}
                  />
                </div>
              </div>
              {bookPhase === 'closed' && (
                <p className="mt-4 text-xs text-[#916C75] text-center">
                  Tap the journal cover to flip open your keepsake pages
                </p>
              )}
            </div>
          ) : (
            <div className="relative max-w-[520px] mx-auto">
              <div className="relative rounded-[22px] leather-cover-surface border border-[#3B2114] p-2.5 shadow-[0_24px_50px_-18px_rgba(67,38,25,0.48)]">
                <div
                  aria-hidden="true"
                  className="absolute inset-1 rounded-[18px] border border-dashed border-[#F7DEC9]/32 pointer-events-none"
                />
                <div className="relative z-10">{renderOpenSpreadPages()}</div>
              </div>
              {bookPhase === 'opening' && (
                <div className="absolute inset-0 z-30 pointer-events-none max-w-[440px] h-[560px] mx-auto animate-book-mobile-open">
                  <ScrapbookCoverFace
                    memoryCount={strips.length}
                    onOpen={handleOpenJournal}
                    disabled
                  />
                </div>
              )}
            </div>
          )}
        </div>

        {/* Thumbnail Page Strip (shown when journal is open & has multiple pages) */}
        {bookPhase === 'open' && filteredStrips.length > 1 && (
          <div className="flex items-center gap-2.5 overflow-x-auto pb-1 studio-scroll max-w-[1060px] mx-auto">
            {filteredStrips.map((item, idx) => {
              const isCurrent = idx === pageIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    goToPage(idx, idx >= pageIndex ? 'next' : 'prev')
                  }
                  className={`flex items-center gap-2.5 p-2 rounded-xl border text-left transition-all shrink-0 cursor-pointer ${
                    isCurrent
                      ? 'bg-white border-[#C84B63] ring-2 ring-[#C84B63]/20'
                      : 'bg-white/80 border-[#E8C5CC] hover:bg-white'
                  }`}
                >
                  <img
                    src={item.dataUrl}
                    alt={item.caption || item.templateName}
                    className="w-9 h-11 object-cover rounded-md border border-[#E8C5CC]"
                  />
                  <div className="max-w-[130px] min-w-0">
                    <div className="text-xs font-semibold text-[#53363D] truncate">
                      {item.caption || item.templateName}
                    </div>
                    <div className="text-[11px] text-[#916C75] tabular-nums">
                      Page 0{idx + 1}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  // Empty Journal State uses the EXACT same unified cohesive 3D hardcover book
  if (strips.length === 0) {
    return (
      <>
        {hiddenImportInput}
        <div className="space-y-5">
          {bookPhase === 'open' && (
            <div className="flex justify-center">
              <button
                type="button"
                onClick={handleCloseJournal}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E8C5CC] bg-white/92 text-[#916C75] hover:text-[#53363D] hover:bg-[#FFF1F3] text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Book className="w-3.5 h-3.5" />
                Close Journal Cover
              </button>
            </div>
          )}
          {renderUnifiedBookStage()}
        </div>
      </>
    );
  }

  return (
    <>
      {hiddenImportInput}
      <div className="space-y-6">
        {/* Top Scrapbook Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#53363D]">
              Keepsake Scrapbook
            </h1>
            <p className="text-sm text-[#916C75] tabular-nums">
              {strips.length} {strips.length === 1 ? 'memory' : 'memories'} saved in your browser journal
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Journal / Grid View Switcher */}
            <div className="flex items-center gap-1 p-1 bg-[#F5DCE2]/95 border border-[#E8C5CC] rounded-xl">
              <button
                type="button"
                onClick={() => setViewMode('journal')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'journal'
                    ? 'bg-white text-[#53363D] shadow-xs'
                    : 'text-[#916C75] hover:text-[#53363D]'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                Journal
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-white text-[#53363D] shadow-xs'
                    : 'text-[#916C75] hover:text-[#53363D]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                Album Grid
              </button>
            </div>

            {viewMode === 'journal' && bookPhase === 'open' && (
              <button
                type="button"
                onClick={handleCloseJournal}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#E8C5CC] bg-white/92 text-[#916C75] hover:text-[#53363D] hover:bg-[#FFF1F3] text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Book className="w-3.5 h-3.5" />
                Close Book
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                setOnlyFavorites((f) => !f);
                jumpOpenInstant();
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                onlyFavorites
                  ? 'border-[#C84B63] bg-[#F5DCE2] text-[#53363D]'
                  : 'border-[#E8C5CC] bg-white/90 text-[#916C75] hover:text-[#53363D]'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${onlyFavorites ? 'fill-[#C84B63] text-[#C84B63]' : ''}`} />
              Favorites
            </button>

            <div className="relative w-44 sm:w-52">
              <Search className="w-3.5 h-3.5 text-[#916C75] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (e.target.value.trim()) jumpOpenInstant();
                }}
                placeholder="Search memories…"
                className="w-full pl-8 pr-3 py-2 rounded-xl border border-[#E8C5CC] bg-white/92 text-xs text-[#53363D] focus:outline-none focus:border-[#C84B63]"
              />
            </div>

            <button
              type="button"
              onClick={() => importInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#E8C5CC] bg-white/92 text-[#53363D] hover:bg-[#FFF1F3] text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ImagePlus className="w-3.5 h-3.5" />
              Add Photo
            </button>

            {confirmClearAll ? (
              <div className="inline-flex items-center gap-1.5 bg-[#FFF1F3] border border-[#EAB5C1] rounded-xl px-2.5 py-1.5">
                <span className="text-xs font-medium text-[#53363D]">Clear book?</span>
                <button
                  type="button"
                  onClick={() => {
                    onClearAllStrips();
                    setConfirmClearAll(false);
                  }}
                  className="px-2 py-1 rounded-lg bg-[#C84B63] text-white text-xs font-semibold hover:bg-[#A93B50] cursor-pointer"
                >
                  Yes
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClearAll(false)}
                  className="px-2 py-1 rounded-lg bg-white text-[#916C75] text-xs font-medium hover:text-[#53363D] cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmClearAll(true)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#E8C5CC] bg-white/90 text-[#916C75] hover:text-[#A93B50] hover:bg-[#FFF1F3] text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear
              </button>
            )}

            <button
              type="button"
              onClick={onStartNewBooth}
              className="btn-cherry-capture inline-flex items-center gap-2 px-4 py-2 rounded-xl text-[#FFF8EF] text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Camera className="w-4 h-4" />
              New Shoot
            </button>
          </div>
        </div>

        {viewMode === 'journal' ? (
          renderUnifiedBookStage()
        ) : filteredStrips.length === 0 ? (
          <div className="bg-white/92 backdrop-blur-md rounded-2xl border border-[#E8C5CC] p-8 text-center text-sm text-[#916C75]">
            {onlyFavorites
              ? 'No favorited memories yet — click the heart on any scrapbook page to bookmark it.'
              : `No scrapbook memories match “${searchQuery}”.`}
          </div>
        ) : (
          /* ALBUM GRID VIEW */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStrips.map((strip, idx) => (
              <div
                key={strip.id}
                className="bg-white/92 backdrop-blur-md rounded-2xl border border-[#E8C5CC] overflow-hidden flex flex-col shadow-[0_12px_30px_-16px_rgba(200,75,99,0.16)]"
              >
                <div className="relative bg-[#FFF1F3] p-5 flex items-center justify-center h-80 overflow-hidden">
                  <div className="absolute top-2.5 left-1/2 -translate-x-1/2 z-10">
                    <WashiTapeStrip
                      styleId={strip.washiStyle ?? 'pink-gingham'}
                      className="scale-75"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setPageFlip(null);
                      setPageIndex(idx);
                      setIsCoverFoldedOpen(true);
                      setBookPhase('open');
                      setViewMode('journal');
                    }}
                    className="h-full flex items-center justify-center cursor-pointer group"
                  >
                    <img
                      src={strip.dataUrl}
                      alt={strip.caption || strip.templateName}
                      className="max-h-full w-auto object-contain rounded-lg shadow-sm group-hover:scale-[1.02] transition-transform duration-150"
                    />
                  </button>
                </div>

                <div className="p-4 space-y-2 border-t border-[#F5DCE2]">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[#53363D] truncate">
                        {strip.caption || strip.templateName}
                      </div>
                      <div className="text-xs text-[#916C75] truncate">
                        {strip.templateName} ·{' '}
                        {new Date(strip.createdAt).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                        })}
                        {strip.moodTag ? ` · ${strip.moodTag}` : ''}
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateStrip(strip.id, { favorite: !strip.favorite })
                        }
                        aria-label="Toggle favorite"
                        className="p-1.5 rounded-lg border border-[#E8C5CC] text-[#916C75] hover:text-[#A93B50] transition-colors cursor-pointer"
                      >
                        <Heart
                          className={`w-3.5 h-3.5 ${
                            strip.favorite ? 'fill-[#C84B63] text-[#C84B63]' : ''
                          }`}
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          triggerPngDownload(strip.dataUrl, `kiss-and-capture-${strip.id}.png`)
                        }
                        title="Download PNG"
                        aria-label="Download strip"
                        className="p-1.5 rounded-lg border border-[#E8C5CC] text-[#53363D] hover:bg-[#FFF1F3] transition-colors cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteStrip(strip.id)}
                        title="Delete saved strip"
                        aria-label="Delete strip"
                        className="p-1.5 rounded-lg border border-[#E8C5CC] text-[#916C75] hover:text-[#A93B50] hover:bg-[#FFF1F3] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  {strip.journalNote?.trim() && (
                    <p className="text-xs text-[#916C75] line-clamp-2 font-display">
                      “{strip.journalNote.trim()}”
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {lightboxStrip && (
        <div
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxStrip(null)}
        >
          <div
            className="relative max-w-2xl w-full max-h-[90vh] bg-white rounded-2xl p-4 sm:p-6 flex flex-col items-center gap-4 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between">
              <div>
                <h3 className="text-base font-semibold text-[#53363D]">
                  {lightboxStrip.caption || lightboxStrip.templateName}
                </h3>
                <p className="text-xs text-[#916C75]">
                  {lightboxStrip.templateName} ·{' '}
                  {new Date(lightboxStrip.createdAt).toLocaleString()}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxStrip(null)}
                aria-label="Close preview"
                className="p-2 rounded-lg text-[#916C75] hover:text-[#53363D] hover:bg-[#FFF1F3] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 min-h-0 w-full bg-[#FFF1F3] rounded-xl p-4 flex items-center justify-center overflow-auto">
              <img
                src={lightboxStrip.dataUrl}
                alt={lightboxStrip.caption || lightboxStrip.templateName}
                className="max-h-[54vh] w-auto object-contain rounded-lg shadow-md"
              />
            </div>

            <div className="w-full space-y-3 pt-1">
              <ShareStripBar
                dataUrl={lightboxStrip.dataUrl}
                templateName={lightboxStrip.templateName}
                caption={lightboxStrip.caption}
                compact
              />

              <div className="flex justify-end gap-2 pt-2 border-t border-[#F5DCE2]">
                <button
                  type="button"
                  onClick={() => handleCopy(lightboxStrip)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#E8C5CC] bg-white text-[#53363D] text-sm font-medium hover:bg-[#FFF1F3] transition-colors cursor-pointer"
                >
                  {copiedId === lightboxStrip.id ? (
                    <Check className="w-4 h-4 text-[#15803D]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                  {copiedId === lightboxStrip.id ? 'Copied' : 'Copy PNG'}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    triggerPngDownload(
                      lightboxStrip.dataUrl,
                      `kiss-and-capture-${lightboxStrip.id}.png`
                    )
                  }
                  className="btn-cherry-capture inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-[#FFF8EF] text-sm font-semibold cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  Download PNG
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
