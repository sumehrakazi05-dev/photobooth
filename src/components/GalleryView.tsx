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
import { ScrapbookCover } from './ScrapbookCover';
import { ShareStripBar } from './ShareStripBar';

interface GalleryViewProps {
  strips: SavedStrip[];
  onUpdateStrip: (id: string, patch: Partial<SavedStrip>) => void;
  onAddScrapbookPhoto: (dataUrl: string, title: string) => void;
  onDeleteStrip: (id: string) => void;
  onClearAllStrips: () => void;
  onStartNewBooth: () => void;
}

const WASHI_OPTIONS: Array<{ id: WashiTapeStyle; label: string; bg: string }> = [
  { id: 'pink-gingham', label: 'Pink Gingham', bg: 'repeating-linear-gradient(90deg, #FFD1E6 0 8px, #FF9EC4 8px 16px)' },
  { id: 'sakura-hearts', label: 'Sakura Hearts', bg: 'linear-gradient(90deg, #FFE0EE, #FBCFE8)' },
  { id: 'blush-stripes', label: 'Blush Stripes', bg: 'repeating-linear-gradient(-45deg, #FBCFE8 0 6px, #F472B6 6px 10px)' },
  { id: 'pearl-lace', label: 'Pearl Lace', bg: 'linear-gradient(90deg, #FFF5FA, #FFD6E8)' },
  { id: 'strawberry-dots', label: 'Berry Dots', bg: 'radial-gradient(circle, #E11D48 2px, #FFC2DC 2px)' },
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
      backgroundColor: '#FFF9FB',
      backgroundImage:
        'linear-gradient(to right, #FCE1EE 1px, transparent 1px), linear-gradient(to bottom, #FCE1EE 1px, transparent 1px)',
      backgroundSize: '24px 24px',
    };
  }
  if (paper === 'sakura-dots') {
    return {
      backgroundColor: '#FFF9FB',
      backgroundImage: 'radial-gradient(#F4A4C6 1.35px, transparent 1.35px)',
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
    backgroundColor: '#FFF9FB',
    backgroundImage:
      'repeating-linear-gradient(to bottom, transparent 0 27px, #FAD6E6 27px 28px)',
  };
}

const WashiTapeStrip: React.FC<{ styleId: WashiTapeStyle; className?: string }> = ({
  styleId,
  className = '',
}) => {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative h-6 w-28 sm:w-32 shadow-xs border border-[#EC4899]/20 flex items-center justify-center overflow-hidden ${className}`}
      style={{
        background:
          WASHI_OPTIONS.find((w) => w.id === styleId)?.bg ?? WASHI_OPTIONS[0].bg,
        opacity: 0.9,
      }}
    >
      {styleId === 'sakura-hearts' && (
        <span className="text-[11px] tracking-[0.45em] text-[#DB2777] font-bold pl-1">
          ♥♥♥♥
        </span>
      )}
      {styleId === 'pearl-lace' && (
        <span className="text-[10px] tracking-[0.35em] text-[#EC4899]/75 font-bold pl-1">
          ✿✿✿✿
        </span>
      )}
      {styleId === 'strawberry-dots' && (
        <span className="text-[10px] tracking-[0.45em] text-[#E11D48]/80 font-bold pl-1">
          ••••
        </span>
      )}
    </div>
  );
};

export const GalleryView: React.FC<GalleryViewProps> = ({
  strips,
  onUpdateStrip,
  onAddScrapbookPhoto,
  onDeleteStrip,
  onClearAllStrips,
  onStartNewBooth,
}) => {
  const importInputRef = useRef<HTMLInputElement | null>(null);
  const openTimerRef = useRef<number | null>(null);
  const [viewMode, setViewMode] = useState<'journal' | 'grid'>('journal');
  const [bookPhase, setBookPhase] = useState<'closed' | 'opening' | 'open'>('closed');
  const [pageTurnDir, setPageTurnDir] = useState<'next' | 'prev' | null>(null);
  const [pageIndex, setPageIndex] = useState<number>(0);
  const [onlyFavorites, setOnlyFavorites] = useState<boolean>(false);
  const [lightboxStrip, setLightboxStrip] = useState<SavedStrip | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [confirmClearAll, setConfirmClearAll] = useState(false);
  const [exportingSpread, setExportingSpread] = useState(false);

  useEffect(() => {
    return () => {
      if (openTimerRef.current !== null) {
        window.clearTimeout(openTimerRef.current);
      }
    };
  }, []);

  const handleOpenJournal = () => {
    if (bookPhase !== 'closed') return;
    setBookPhase('opening');
    openTimerRef.current = window.setTimeout(() => {
      setBookPhase('open');
    }, 760);
  };

  const handleCloseJournal = () => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    setPageTurnDir(null);
    setViewMode('journal');
    setBookPhase('closed');
  };

  const goToPage = (nextIdx: number, dir: 'next' | 'prev') => {
    setPageTurnDir(dir);
    setPageIndex(nextIdx);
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
        `mochisnap-journal-page-${pageIndex + 1}-${activeStrip.id}.png`
      );
    } finally {
      setExportingSpread(false);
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

  if (strips.length === 0) {
    return (
      <>
        {hiddenImportInput}
        {viewMode === 'journal' && bookPhase !== 'open' ? (
          <div className="relative">
            {bookPhase === 'opening' && (
              <div className="animate-scrapbook-spread-reveal">
                <div className="bg-white/92 backdrop-blur-md rounded-3xl border border-[#F9BFD6] shadow-[0_14px_36px_-16px_rgba(219,39,119,0.2)] p-10 sm:p-14 text-center max-w-2xl mx-auto">
                  <div className="w-14 h-14 rounded-2xl bg-[#FFE4F0] text-[#DB2777] flex items-center justify-center mx-auto mb-4">
                    <BookOpen className="w-7 h-7" />
                  </div>
                  <h2 className="font-display text-2xl font-bold tracking-tight text-[#3B1826] mb-2">
                    Start your pink keepsake scrapbook
                  </h2>
                  <p className="text-sm text-[#7A3E57] max-w-md mx-auto mb-6">
                    Every photo strip you save lands in your interactive journal with patterned washi tape, diary notes, and printable 2-page spreads.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={onStartNewBooth}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#EC4899] to-[#E11D48] text-white text-sm font-semibold hover:from-[#DB2777] hover:to-[#BE123C] transition-all whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Camera className="w-4 h-4" />
                      Open Photo Booth
                    </button>
                    <button
                      type="button"
                      onClick={() => importInputRef.current?.click()}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#F9BFD6] bg-[#FFF5FA] text-[#9D174D] text-sm font-medium hover:bg-[#FFE6F1] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <ImagePlus className="w-4 h-4" />
                      Paste Photo into Journal
                    </button>
                  </div>
                </div>
              </div>
            )}
            <div
              className={
                bookPhase === 'opening'
                  ? 'absolute inset-0 z-30 flex items-center justify-center pointer-events-none'
                  : ''
              }
            >
              <ScrapbookCover
                memoryCount={0}
                isOpening={bookPhase === 'opening'}
                onOpen={handleOpenJournal}
              />
            </div>
          </div>
        ) : (
          <div className="animate-scrapbook-spread-reveal space-y-5">
            <div className="flex justify-center">
              <button
                type="button"
                onClick={handleCloseJournal}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#F9BFD6] bg-white/92 text-[#7A3E57] hover:text-[#9D174D] hover:bg-[#FFF0F6] text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Book className="w-3.5 h-3.5" />
                Close Journal Cover
              </button>
            </div>
            <div className="bg-white/92 backdrop-blur-md rounded-3xl border border-[#F9BFD6] shadow-[0_14px_36px_-16px_rgba(219,39,119,0.2)] p-10 sm:p-14 text-center max-w-2xl mx-auto">
              <div className="w-14 h-14 rounded-2xl bg-[#FFE4F0] text-[#DB2777] flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-7 h-7" />
              </div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#3B1826] mb-2">
                Start your pink keepsake scrapbook
              </h2>
              <p className="text-sm text-[#7A3E57] max-w-md mx-auto mb-6">
                Every photo strip you save lands in your interactive journal with patterned washi tape, diary notes, and printable 2-page spreads.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={onStartNewBooth}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#EC4899] to-[#E11D48] text-white text-sm font-semibold hover:from-[#DB2777] hover:to-[#BE123C] transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Camera className="w-4 h-4" />
                  Open Photo Booth
                </button>
                <button
                  type="button"
                  onClick={() => importInputRef.current?.click()}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#F9BFD6] bg-[#FFF5FA] text-[#9D174D] text-sm font-medium hover:bg-[#FFE6F1] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ImagePlus className="w-4 h-4" />
                  Paste Photo into Journal
                </button>
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  const activeWashi: WashiTapeStyle = activeStrip?.washiStyle ?? 'pink-gingham';
  const activePaper: JournalPaperStyle = activeStrip?.paperStyle ?? 'blush-lined';
  const activeTilt = activeStrip?.pageTilt ?? -1.5;

  return (
    <>
      {hiddenImportInput}
      <div className="space-y-6">
        {/* Top Scrapbook Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#3B1826]">
              Keepsake Scrapbook
            </h1>
            <p className="text-sm text-[#7A3E57] tabular-nums">
              {strips.length} {strips.length === 1 ? 'memory' : 'memories'} saved in your browser journal
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Journal / Grid View Switcher */}
            <div className="flex items-center gap-1 p-1 bg-[#FFE6F1]/95 border border-[#F9BFD6] rounded-xl">
              <button
                type="button"
                onClick={() => setViewMode('journal')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'journal'
                    ? 'bg-white text-[#9D174D] shadow-xs'
                    : 'text-[#7A3E57] hover:text-[#3B1826]'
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
                    ? 'bg-white text-[#9D174D] shadow-xs'
                    : 'text-[#7A3E57] hover:text-[#3B1826]'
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
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#F9BFD6] bg-white/92 text-[#7A3E57] hover:text-[#9D174D] hover:bg-[#FFF0F6] text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Book className="w-3.5 h-3.5" />
                Close Book
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                setOnlyFavorites((f) => !f);
                if (bookPhase === 'closed') setBookPhase('open');
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                onlyFavorites
                  ? 'border-[#EC4899] bg-[#FFE4F0] text-[#9D174D]'
                  : 'border-[#F9BFD6] bg-white/90 text-[#7A3E57] hover:text-[#9D174D]'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${onlyFavorites ? 'fill-[#EC4899] text-[#EC4899]' : ''}`} />
              Favorites
            </button>

            <div className="relative w-44 sm:w-52">
              <Search className="w-3.5 h-3.5 text-[#9D6B80] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (bookPhase === 'closed' && e.target.value.trim()) {
                    setBookPhase('open');
                  }
                }}
                placeholder="Search memories…"
                className="w-full pl-8 pr-3 py-2 rounded-xl border border-[#F9BFD6] bg-white/92 text-xs text-[#3B1826] focus:outline-none focus:border-[#EC4899]"
              />
            </div>

            <button
              type="button"
              onClick={() => importInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#F9BFD6] bg-white/92 text-[#9D174D] hover:bg-[#FFF0F6] text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ImagePlus className="w-3.5 h-3.5" />
              Add Photo
            </button>

            {confirmClearAll ? (
              <div className="inline-flex items-center gap-1.5 bg-[#FFF0F6] border border-[#F9A8D4] rounded-xl px-2.5 py-1.5">
                <span className="text-xs font-medium text-[#9D174D]">Clear book?</span>
                <button
                  type="button"
                  onClick={() => {
                    onClearAllStrips();
                    setConfirmClearAll(false);
                  }}
                  className="px-2 py-1 rounded-lg bg-[#E11D48] text-white text-xs font-semibold hover:bg-[#BE123C] cursor-pointer"
                >
                  Yes
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClearAll(false)}
                  className="px-2 py-1 rounded-lg bg-white text-[#7A3E57] text-xs font-medium hover:text-[#3B1826] cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmClearAll(true)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#F9BFD6] bg-white/90 text-[#7A3E57] hover:text-[#BE123C] hover:bg-[#FFF0F6] text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear
              </button>
            )}

            <button
              type="button"
              onClick={onStartNewBooth}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#EC4899] to-[#E11D48] text-white text-xs sm:text-sm font-semibold hover:from-[#DB2777] hover:to-[#BE123C] transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Camera className="w-4 h-4" />
              New Shoot
            </button>
          </div>
        </div>

        {viewMode === 'journal' && bookPhase === 'closed' ? (
          <ScrapbookCover
            memoryCount={strips.length}
            isOpening={false}
            onOpen={handleOpenJournal}
          />
        ) : filteredStrips.length === 0 ? (
          <div className="relative">
            <div className="bg-white/92 backdrop-blur-md rounded-2xl border border-[#F9BFD6] p-8 text-center text-sm text-[#7A3E57]">
              {onlyFavorites
                ? 'No favorited memories yet — click the heart on any scrapbook page to bookmark it.'
                : `No scrapbook memories match “${searchQuery}”.`}
            </div>
            {viewMode === 'journal' && bookPhase === 'opening' && (
              <div className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none">
                <ScrapbookCover
                  memoryCount={strips.length}
                  isOpening
                  onOpen={handleOpenJournal}
                />
              </div>
            )}
          </div>
        ) : viewMode === 'journal' && activeStrip ? (
          /* SCRAPBOOK JOURNAL SPREAD VIEW (with 3D Cover Swing Overlay when Opening) */
          <div className="relative">
            <div
              key={`${activeStrip.id}-${pageTurnDir ?? 'idle'}`}
              className={`space-y-5 ${
                bookPhase === 'opening'
                  ? 'animate-scrapbook-spread-reveal'
                  : pageTurnDir === 'next'
                  ? 'animate-scrapbook-page-next'
                  : pageTurnDir === 'prev'
                  ? 'animate-scrapbook-page-prev'
                  : ''
              }`}
            >
              {/* Hardcover Pink Notebook Shell */}
              <div className="relative bg-[#FBCFE8] p-3 sm:p-5 rounded-3xl border border-[#F49AC2] shadow-[0_24px_54px_-20px_rgba(157,23,77,0.34)]">
                <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-3 lg:gap-4">
                {/* Center Spiral Binding Rings on Desktop */}
                <div
                  aria-hidden="true"
                  className="hidden lg:flex flex-col justify-evenly items-center pointer-events-none absolute left-1/2 top-4 bottom-4 -translate-x-1/2 z-20 w-7"
                >
                  {Array.from({ length: 7 }).map((_, i) => (
                    <span
                      key={i}
                      className="w-6 h-3 rounded-full border-2 border-[#DB2777] bg-[#FFF5FA] shadow-xs"
                    />
                  ))}
                </div>

                {/* LEFT PAGE: Taped Photo Strip Pinboard */}
                <div
                  style={getPaperStyleCss(activePaper)}
                  className="relative rounded-2xl border border-[#F9BFD6] p-6 sm:p-8 flex flex-col justify-between min-h-[470px] shadow-[inset_-12px_0_24px_-18px_rgba(157,23,77,0.18)]"
                >
                  <div className="flex items-center justify-between gap-3 text-xs font-mono text-[#9D174D]">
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
                          activeStrip.favorite
                            ? 'Remove favorite'
                            : 'Bookmark favorite'
                        }
                        className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                          activeStrip.favorite
                            ? 'bg-[#FFE4F0] border-[#F472B6] text-[#DB2777]'
                            : 'bg-white/80 border-[#F9BFD6] text-[#9D6B80] hover:text-[#DB2777]'
                        }`}
                      >
                        <Heart
                          className={`w-4 h-4 ${
                            activeStrip.favorite ? 'fill-[#EC4899] text-[#EC4899]' : ''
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
                        className="p-1.5 rounded-lg border border-[#F9BFD6] bg-white/80 text-[#7A3E57] hover:text-[#9D174D] transition-colors cursor-pointer"
                      >
                        <RotateCw className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Taped Strip Display */}
                  <div className="flex-1 flex items-center justify-center py-6">
                    <div
                      style={{ transform: `rotate(${activeTilt}deg)` }}
                      className="relative transition-transform duration-200 group"
                    >
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 -rotate-2 z-10">
                        <WashiTapeStrip styleId={activeWashi} />
                      </div>
                      <button
                        type="button"
                        onClick={() => setLightboxStrip(activeStrip)}
                        className="block rounded-xl overflow-hidden shadow-[0_18px_36px_-12px_rgba(59,24,38,0.32)] border border-white cursor-zoom-in"
                      >
                        <img
                          src={activeStrip.dataUrl}
                          alt={activeStrip.caption || activeStrip.templateName}
                          className="max-h-[370px] w-auto object-contain bg-white group-hover:scale-[1.015] transition-transform duration-150"
                        />
                      </button>
                    </div>
                  </div>

                  {/* Left Page Quick Actions */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#F9BFD6]/70">
                    <span className="text-xs text-[#7A3E57]">
                      Click photo to share or zoom
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          triggerPngDownload(
                            activeStrip.dataUrl,
                            `mochisnap-${activeStrip.id}.png`
                          )
                        }
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#F9BFD6] bg-white/90 text-xs font-medium text-[#3B1826] hover:bg-[#FFF0F6] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Strip PNG
                      </button>
                      <button
                        type="button"
                        onClick={() => setLightboxStrip(activeStrip)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#FFE4F0] border border-[#F9A8D4] text-xs font-semibold text-[#9D174D] hover:bg-[#FBCFE8]/60 whitespace-nowrap shrink-0 cursor-pointer"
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
                  className="relative rounded-2xl border border-[#F9BFD6] p-6 sm:p-8 flex flex-col justify-between min-h-[470px] shadow-[inset_12px_0_24px_-18px_rgba(157,23,77,0.18)]"
                >
                  <div className="space-y-4">
                    {/* Clean unboxed typographic metadata */}
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#9D174D]">
                      <div className="flex items-center gap-2 font-mono">
                        <span>
                          {new Date(activeStrip.createdAt).toLocaleDateString(
                            'en-US',
                            {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric',
                            }
                          )}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{activeStrip.templateName}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onDeleteStrip(activeStrip.id)}
                        title="Delete scrapbook page"
                        aria-label="Delete scrapbook page"
                        className="p-1.5 rounded-lg text-[#9D6B80] hover:text-[#BE123C] hover:bg-[#FFE4F0] transition-colors cursor-pointer"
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
                      className="w-full bg-transparent border-b border-dashed border-[#F49AC2] pb-1.5 font-[Fraunces] text-xl sm:text-2xl font-bold text-[#3B1826] focus:outline-none focus:border-[#EC4899]"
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
                                ? 'bg-[#FFE4F0] border-[#EC4899] text-[#9D174D]'
                                : 'bg-white/80 border-[#F9BFD6] text-[#7A3E57] hover:text-[#3B1826]'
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
                        rows={6}
                        maxLength={420}
                        value={activeStrip.journalNote ?? ''}
                        onChange={(e) =>
                          onUpdateStrip(activeStrip.id, {
                            journalNote: e.target.value,
                          })
                        }
                        placeholder="Write your journal note here — who you were with, what song was playing, or a sweet memory from today…"
                        className="w-full bg-white/55 rounded-xl border border-[#F9BFD6] p-3.5 font-[Fraunces] text-sm sm:text-base leading-7 text-[#3B1826] placeholder:text-[#B58298] focus:outline-none focus:border-[#EC4899] resize-none"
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
                            className="px-2 py-1 rounded-md border border-[#F9BFD6] bg-white/85 text-[11px] font-medium text-[#7A3E57] hover:text-[#9D174D] hover:bg-[#FFF0F6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            + {prompt.replace(': ', '')}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Washi Tape, Paper Texture & Export Spread Footer */}
                  <div className="pt-4 mt-4 border-t border-[#F9BFD6]/80 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-semibold text-[#7A3E57]">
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
                                  ? 'scale-115 ring-2 ring-[#EC4899] border-[#9D174D]/40'
                                  : 'border-[#EC4899]/25 hover:scale-105'
                              }`}
                            />
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center gap-1 p-0.5 bg-[#FFE6F1] rounded-lg">
                        {PAPER_OPTIONS.map((p) => (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() =>
                              onUpdateStrip(activeStrip.id, { paperStyle: p.id })
                            }
                            className={`px-2 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              activePaper === p.id
                                ? 'bg-white text-[#9D174D] shadow-xs'
                                : 'text-[#7A3E57] hover:text-[#3B1826]'
                            }`}
                          >
                            {p.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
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
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-[#F9BFD6] bg-white text-xs font-medium text-[#3B1826] hover:bg-[#FFF0F6] disabled:opacity-40 whitespace-nowrap shrink-0 cursor-pointer"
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
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-[#F9BFD6] bg-white text-xs font-medium text-[#3B1826] hover:bg-[#FFF0F6] disabled:opacity-40 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Next
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={handleExportScrapbookSpread}
                        disabled={exportingSpread}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#EC4899] to-[#E11D48] text-white text-xs font-semibold hover:from-[#DB2777] hover:to-[#BE123C] transition-all whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
                      >
                        <Download className="w-3.5 h-3.5" />
                        {exportingSpread ? 'Saving Page…' : 'Save Spread PNG'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Thumbnail Page Strip */}
            {filteredStrips.length > 1 && (
              <div className="flex items-center gap-2.5 overflow-x-auto pb-1 studio-scroll">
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
                          ? 'bg-white border-[#EC4899] ring-2 ring-[#EC4899]/20'
                          : 'bg-white/80 border-[#F9BFD6] hover:bg-white'
                      }`}
                    >
                      <img
                        src={item.dataUrl}
                        alt={item.caption || item.templateName}
                        className="w-9 h-11 object-cover rounded-md border border-[#F9BFD6]"
                      />
                      <div className="max-w-[130px] min-w-0">
                        <div className="text-xs font-semibold text-[#3B1826] truncate">
                          {item.caption || item.templateName}
                        </div>
                        <div className="text-[11px] text-[#7A3E57] tabular-nums">
                          Page 0{idx + 1}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
            </div>

            {/* 3D Swinging Brown Cover Overlay During Opening Animation */}
            {bookPhase === 'opening' && (
              <div className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none">
                <ScrapbookCover
                  memoryCount={strips.length}
                  isOpening
                  onOpen={handleOpenJournal}
                />
              </div>
            )}
          </div>
        ) : (
          /* ALBUM GRID VIEW */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStrips.map((strip, idx) => (
              <div
                key={strip.id}
                className="bg-white/92 backdrop-blur-md rounded-2xl border border-[#F9BFD6] overflow-hidden flex flex-col shadow-[0_12px_30px_-16px_rgba(219,39,119,0.16)]"
              >
                <div className="relative bg-[#FDF4F7] p-5 flex items-center justify-center h-80 overflow-hidden">
                  <div className="absolute top-2.5 left-1/2 -translate-x-1/2 z-10">
                    <WashiTapeStrip
                      styleId={strip.washiStyle ?? 'pink-gingham'}
                      className="scale-75"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setPageTurnDir(null);
                      setPageIndex(idx);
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

                <div className="p-4 space-y-2 border-t border-[#FCE7F3]">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[#3B1826] truncate">
                        {strip.caption || strip.templateName}
                      </div>
                      <div className="text-xs text-[#7A3E57] truncate">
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
                        className="p-1.5 rounded-lg border border-[#F9BFD6] text-[#9D6B80] hover:text-[#DB2777] transition-colors cursor-pointer"
                      >
                        <Heart
                          className={`w-3.5 h-3.5 ${
                            strip.favorite ? 'fill-[#EC4899] text-[#EC4899]' : ''
                          }`}
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          triggerPngDownload(strip.dataUrl, `mochisnap-${strip.id}.png`)
                        }
                        title="Download PNG"
                        aria-label="Download strip"
                        className="p-1.5 rounded-lg border border-[#F9BFD6] text-[#3B1826] hover:bg-[#FFF0F6] transition-colors cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteStrip(strip.id)}
                        title="Delete saved strip"
                        aria-label="Delete strip"
                        className="p-1.5 rounded-lg border border-[#F9BFD6] text-[#7A3E57] hover:text-[#BE123C] hover:bg-[#FFF0F6] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  {strip.journalNote?.trim() && (
                    <p className="text-xs text-[#7A3E57] line-clamp-2 font-[Fraunces]">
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
                <h3 className="text-base font-semibold text-[#3B1826]">
                  {lightboxStrip.caption || lightboxStrip.templateName}
                </h3>
                <p className="text-xs text-[#7A3E57]">
                  {lightboxStrip.templateName} ·{' '}
                  {new Date(lightboxStrip.createdAt).toLocaleString()}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxStrip(null)}
                aria-label="Close preview"
                className="p-2 rounded-lg text-[#7A3E57] hover:text-[#3B1826] hover:bg-[#FFF0F6] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 min-h-0 w-full bg-[#FDF4F7] rounded-xl p-4 flex items-center justify-center overflow-auto">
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

              <div className="flex justify-end gap-2 pt-2 border-t border-[#FCE7F3]">
                <button
                  type="button"
                  onClick={() => handleCopy(lightboxStrip)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#F9BFD6] bg-white text-[#3B1826] text-sm font-medium hover:bg-[#FFF0F6] transition-colors cursor-pointer"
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
                      `mochisnap-${lightboxStrip.id}.png`
                    )
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#EC4899] to-[#E11D48] text-white text-sm font-semibold hover:from-[#DB2777] hover:to-[#BE123C] transition-all cursor-pointer"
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
