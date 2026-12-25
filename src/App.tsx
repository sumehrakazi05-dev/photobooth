import React, { useEffect, useState } from 'react';
import {
  BookmarkPlus,
  Camera,
  Check,
  Copy,
  Download,
  Film,
  Redo2,
  RotateCcw,
  Scissors,
  Shuffle,
  Smartphone,
  Undo2,
  Video,
} from 'lucide-react';
import {
  BackgroundApplyTarget,
  BoothTemplate,
  CaptionFontStyle,
  DateStampFormat,
  DesignTab,
  DoodleStroke,
  FrameCornerStyle,
  FrameTheme,
  PhotoBackground,
  PhotoFilter,
  PhotoMaskShape,
  PlacedSticker,
  PolaroidFinish,
  SavedStrip,
  SlotShapeOverride,
  StickerDefinition,
  StudioMode,
  TextBadgeStyle,
  TextOverlay,
} from './types/photobooth';
import {
  BOOTH_TEMPLATES,
  FRAME_THEMES,
  PHOTO_BACKGROUNDS,
  PHOTO_FILTERS,
  photoBgToFrameTheme,
} from './data/presets';
import {
  PatternSvgLayer,
  getPhotoBackgroundCss,
} from './components/BackgroundPatternSvg';
import { CameraStage } from './components/CameraStage';
import { StripPreview } from './components/StripPreview';
import { ToolSidebar } from './components/ToolSidebar';
import { GalleryView } from './components/GalleryView';
import { BoothDispenserModal } from './components/BoothDispenserModal';
import { CuteStudioBackdrop } from './components/CuteStudioBackdrop';
import { IntroCurtain } from './components/IntroCurtain';
import { loadCroppedDemoShots } from './utils/demoLoader';
import {
  copyPngDataUrlToClipboard,
  renderDoubleSheetToDataUrl,
  renderStoryWallpaperToDataUrl,
  renderStripToDataUrl,
  triggerPngDownload,
} from './utils/canvasExport';
import { renderAnimatedGifDataUrl } from './utils/gifExport';
import {
  renderBoothMotionVideo,
  triggerVideoDownload,
} from './utils/videoExport';
import { buildAutoDecorations } from './utils/autoDecorate';
import { playDispenseSound } from './utils/sound';

const GALLERY_STORAGE_KEY = 'kiss_and_capture_saved_strips_v1';
const LEGACY_GALLERY_STORAGE_KEY = 'mochisnap_saved_strips_v1';

export default function App() {
  const [showIntro, setShowIntro] = useState<boolean>(true);
  const [mode, setMode] = useState<StudioMode>('capture');
  const [designTab, setDesignTab] = useState<DesignTab>('templates');

  // Booth configuration
  const [template, setTemplate] = useState<BoothTemplate>(BOOTH_TEMPLATES[0]);
  const [theme, setTheme] = useState<FrameTheme>(FRAME_THEMES[0]);
  const [cornerStyle, setCornerStyle] = useState<FrameCornerStyle>('rounded');
  const [slotShapeOverride, setSlotShapeOverride] =
    useState<SlotShapeOverride>('auto');
  const [polaroidFinish, setPolaroidFinish] = useState<PolaroidFinish>('none');
  const [filter, setFilter] = useState<PhotoFilter>(PHOTO_FILTERS[1]);
  const [photoBg, setPhotoBg] = useState<PhotoBackground | null>(PHOTO_BACKGROUNDS[0]);
  const [bgShape, setBgShape] = useState<PhotoMaskShape>('none');
  const [bgApplyTarget, setBgApplyTarget] = useState<BackgroundApplyTarget>('both');
  const [softGlow, setSoftGlow] = useState<number>(0);
  const [vignette, setVignette] = useState<number>(0);
  const [filmGrain, setFilmGrain] = useState<boolean>(false);
  const [lightLeak, setLightLeak] = useState<boolean>(false);
  const [sparkleDust, setSparkleDust] = useState<boolean>(false);
  const [photos, setPhotos] = useState<Array<string | null>>([
    null,
    null,
    null,
    null,
    null,
    null,
  ]);

  // Footer & Decorations
  const [caption, setCaption] = useState<string>('Love at first flash ♥');
  const [captionFont, setCaptionFont] = useState<CaptionFontStyle>('serif');
  const [showDate, setShowDate] = useState<boolean>(true);
  const [dateFormat, setDateFormat] = useState<DateStampFormat>('full');
  const [showFrameNumbers, setShowFrameNumbers] = useState<boolean>(false);
  const [stickers, setStickers] = useState<PlacedSticker[]>([]);
  const [doodles, setDoodles] = useState<DoodleStroke[]>([]);
  const [textOverlays, setTextOverlays] = useState<TextOverlay[]>([]);
  const [pastSnapshots, setPastSnapshots] = useState<
    Array<{
      stickers: PlacedSticker[];
      doodles: DoodleStroke[];
      textOverlays: TextOverlay[];
    }>
  >([]);
  const [futureSnapshots, setFutureSnapshots] = useState<
    Array<{
      stickers: PlacedSticker[];
      doodles: DoodleStroke[];
      textOverlays: TextOverlay[];
    }>
  >([]);

  // Interactive Editor State
  const [selectedItem, setSelectedItem] = useState<{
    type: 'sticker' | 'text';
    uid: string;
  } | null>(null);
  const [isDrawingMode, setIsDrawingMode] = useState<boolean>(false);
  const [brushColor, setBrushColor] = useState<string>('#C84B63');
  const [brushWidthRatio, setBrushWidthRatio] = useState<number>(0.012);

  // Export & Gallery State
  const [exporting, setExporting] = useState<boolean>(false);
  const [gifExporting, setGifExporting] = useState<boolean>(false);
  const [videoExporting, setVideoExporting] = useState<boolean>(false);
  const [btsVideoUrl, setBtsVideoUrl] = useState<string | null>(null);
  const [btsVideoExt, setBtsVideoExt] = useState<'mp4' | 'webm'>('webm');
  const [btsIsLiveClip, setBtsIsLiveClip] = useState<boolean>(false);
  const [copiedNotice, setCopiedNotice] = useState<boolean>(false);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [dispenserStripUrl, setDispenserStripUrl] = useState<string | null>(null);
  const [dispenserOpen, setDispenserOpen] = useState<boolean>(false);
  const [savedStrips, setSavedStrips] = useState<SavedStrip[]>(() => {
    try {
      const raw =
        localStorage.getItem(GALLERY_STORAGE_KEY) ||
        localStorage.getItem(LEGACY_GALLERY_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedStrip[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    return () => {
      if (btsVideoUrl) URL.revokeObjectURL(btsVideoUrl);
    };
  }, [btsVideoUrl]);

  useEffect(() => {
    try {
      localStorage.setItem(GALLERY_STORAGE_KEY, JSON.stringify(savedStrips));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedStrips]);

  const showToast = (msg: string) => {
    setSavedNotice(msg);
    window.setTimeout(() => setSavedNotice(null), 2600);
  };

  // Capture & Photo handlers
  const handleCaptureSlot = (slotIndex: number, dataUrl: string) => {
    setPhotos((prev) => {
      const next = [...prev];
      while (next.length < 6) next.push(null);
      next[slotIndex] = dataUrl;
      return next;
    });
  };

  const handleBulkUpload = (urls: string[]) => {
    setPhotos((prev) => {
      const next = [...prev];
      while (next.length < 6) next.push(null);
      let cursor = 0;
      for (let i = 0; i < template.slotCount && cursor < urls.length; i++) {
        if (!next[i]) {
          next[i] = urls[cursor++];
        }
      }
      for (let i = 0; i < template.slotCount && cursor < urls.length; i++) {
        next[i] = urls[cursor++];
      }
      return next;
    });
  };

  const handleClearSlot = (slotIndex: number) => {
    setPhotos((prev) => {
      const next = [...prev];
      next[slotIndex] = null;
      return next;
    });
  };

  const handleSwapSlots = (indexA: number, indexB: number) => {
    setPhotos((prev) => {
      const next = [...prev];
      const temp = next[indexA] ?? null;
      next[indexA] = next[indexB] ?? null;
      next[indexB] = temp;
      return next;
    });
  };

  const handleFlipSlot = (slotIndex: number) => {
    const src = photos[slotIndex];
    if (!src) return;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth || 800;
      canvas.height = img.naturalHeight || 600;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(img, 0, 0);
      const flipped = canvas.toDataURL('image/jpeg', 0.94);
      setPhotos((prev) => {
        const next = [...prev];
        next[slotIndex] = flipped;
        return next;
      });
    };
    img.src = src;
  };

  const handleClearAllPhotos = () => {
    setPhotos([null, null, null, null, null, null]);
  };

  const handleShuffleSlots = () => {
    setPhotos((prev) => {
      const next = [...prev];
      const activeIndices: number[] = [];
      for (let i = 0; i < template.slotCount; i++) {
        if (next[i]) activeIndices.push(i);
      }
      if (activeIndices.length < 2) return prev;
      const values = activeIndices.map((idx) => next[idx]);
      for (let i = values.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = values[i];
        values[i] = values[j];
        values[j] = tmp;
      }
      activeIndices.forEach((slotIdx, i) => {
        next[slotIdx] = values[i];
      });
      return next;
    });
    showToast('Shuffled film roll order');
  };

  const handleReverseSlots = () => {
    setPhotos((prev) => {
      const next = [...prev];
      const slice = next.slice(0, template.slotCount).reverse();
      for (let i = 0; i < template.slotCount; i++) {
        next[i] = slice[i] ?? null;
      }
      return next;
    });
    showToast('Reversed film roll order');
  };

  const handleFlipAllSlots = () => {
    const activeSlots = photos
      .slice(0, template.slotCount)
      .map((src, idx) => ({ src, idx }))
      .filter((x): x is { src: string; idx: number } => Boolean(x.src));
    if (activeSlots.length === 0) return;
    activeSlots.forEach(({ idx }) => handleFlipSlot(idx));
    showToast('Mirrored all frames in roll');
  };

  const handleLoadDemo = async () => {
    const demoUrls = await loadCroppedDemoShots(6);
    setPhotos(demoUrls);
    showToast('Demo studio portraits loaded');
  };

  const handleSelectTemplate = (tpl: BoothTemplate) => {
    setTemplate(tpl);
    setSlotShapeOverride('auto');
    if (tpl.category === 'polaroid') {
      setPolaroidFinish((prev) => (prev === 'none' ? 'classic' : prev));
    } else {
      setPolaroidFinish('none');
    }
    const matchedTheme = FRAME_THEMES.find((t) => t.id === tpl.defaultThemeId);
    if (matchedTheme) setTheme(matchedTheme);
    setCornerStyle(tpl.defaultCornerStyle);
    if (tpl.defaultCaptionFont) setCaptionFont(tpl.defaultCaptionFont);
    if (tpl.defaultCaption) setCaption(tpl.defaultCaption);
  };

  const handleSelectPhotoBg = (bg: PhotoBackground | null) => {
    setPhotoBg(bg);
    if (bg && (bgApplyTarget === 'both' || bgApplyTarget === 'strip')) {
      setTheme(photoBgToFrameTheme(bg));
    }
  };

  const handleChangeBgApplyTarget = (target: BackgroundApplyTarget) => {
    setBgApplyTarget(target);
    if (photoBg && (target === 'both' || target === 'strip')) {
      setTheme(photoBgToFrameTheme(photoBg));
    }
    if (target === 'strip') {
      setBgShape('none');
    } else if (bgShape === 'none') {
      setBgShape('arch');
    }
  };

  const recordDecorationSnapshot = () => {
    setPastSnapshots((prev) => [
      ...prev.slice(-24),
      { stickers, doodles, textOverlays },
    ]);
    setFutureSnapshots([]);
  };

  const handleUndoDesign = () => {
    if (pastSnapshots.length === 0) return;
    const previous = pastSnapshots[pastSnapshots.length - 1];
    setPastSnapshots((prev) => prev.slice(0, -1));
    setFutureSnapshots((prev) => [
      { stickers, doodles, textOverlays },
      ...prev.slice(0, 24),
    ]);
    setStickers(previous.stickers);
    setDoodles(previous.doodles);
    setTextOverlays(previous.textOverlays);
    setSelectedItem(null);
  };

  const handleRedoDesign = () => {
    if (futureSnapshots.length === 0) return;
    const next = futureSnapshots[0];
    setFutureSnapshots((prev) => prev.slice(1));
    setPastSnapshots((prev) => [
      ...prev.slice(-24),
      { stickers, doodles, textOverlays },
    ]);
    setStickers(next.stickers);
    setDoodles(next.doodles);
    setTextOverlays(next.textOverlays);
    setSelectedItem(null);
  };

  // Sticker & Text & Doodle handlers
  const handleAddSticker = (def: StickerDefinition) => {
    recordDecorationSnapshot();
    const jitterX = (Math.random() - 0.5) * 0.24;
    const jitterY = (Math.random() - 0.5) * 0.28;
    const uid = `stk-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const newItem: PlacedSticker = {
      uid,
      stickerId: def.id,
      x: 0.5 + jitterX,
      y: 0.45 + jitterY,
      scale: def.defaultScale,
      rotation: Math.round((Math.random() - 0.5) * 16),
    };
    setStickers((prev) => [...prev, newItem]);
    setSelectedItem({ type: 'sticker', uid });
    setIsDrawingMode(false);
  };

  const handleUpdateSticker = (uid: string, patch: Partial<PlacedSticker>) => {
    setStickers((prev) =>
      prev.map((item) => (item.uid === uid ? { ...item, ...patch } : item))
    );
  };

  const handleRemoveSticker = (uid: string) => {
    recordDecorationSnapshot();
    setStickers((prev) => prev.filter((item) => item.uid !== uid));
    if (selectedItem?.uid === uid) setSelectedItem(null);
  };

  const handleAddTextOverlay = (
    text: string,
    color: string,
    fontStyle: CaptionFontStyle,
    badgeStyle: TextBadgeStyle = 'outline'
  ) => {
    recordDecorationSnapshot();
    const uid = `txt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const newOverlay: TextOverlay = {
      uid,
      text,
      x: 0.5,
      y: 0.5 + (Math.random() - 0.5) * 0.2,
      color,
      fontStyle,
      sizeRatio: 0.068,
      rotation: 0,
      badgeStyle,
    };
    setTextOverlays((prev) => [...prev, newOverlay]);
    setSelectedItem({ type: 'text', uid });
    setIsDrawingMode(false);
  };

  const handleUpdateText = (uid: string, patch: Partial<TextOverlay>) => {
    setTextOverlays((prev) =>
      prev.map((item) => (item.uid === uid ? { ...item, ...patch } : item))
    );
  };

  const handleRemoveText = (uid: string) => {
    recordDecorationSnapshot();
    setTextOverlays((prev) => prev.filter((item) => item.uid !== uid));
    if (selectedItem?.uid === uid) setSelectedItem(null);
  };

  const handleAutoDecorate = () => {
    const generated = buildAutoDecorations(template);
    if (generated.length > 0) {
      recordDecorationSnapshot();
      setStickers((prev) => [...prev, ...generated]);
      setIsDrawingMode(false);
      showToast('Added lilies & coquette border stickers');
    }
  };

  const handleDuplicateSticker = (item: PlacedSticker) => {
    recordDecorationSnapshot();
    const uid = `stk-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const copy: PlacedSticker = {
      ...item,
      uid,
      x: Math.min(0.94, item.x + 0.06),
      y: Math.min(0.94, item.y + 0.04),
    };
    setStickers((prev) => [...prev, copy]);
    setSelectedItem({ type: 'sticker', uid });
  };

  const handleDuplicateText = (overlay: TextOverlay) => {
    recordDecorationSnapshot();
    const uid = `txt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const copy: TextOverlay = {
      ...overlay,
      uid,
      x: Math.min(0.94, overlay.x + 0.05),
      y: Math.min(0.94, overlay.y + 0.05),
    };
    setTextOverlays((prev) => [...prev, copy]);
    setSelectedItem({ type: 'text', uid });
  };

  const handleLuckyMix = () => {
    recordDecorationSnapshot();
    const pickRandom = <T,>(arr: T[]): T =>
      arr[Math.floor(Math.random() * arr.length)];
    const matchingTemplates = BOOTH_TEMPLATES.filter(
      (t) => t.slotCount === template.slotCount
    );
    const nextTemplate =
      matchingTemplates.length > 0
        ? pickRandom(matchingTemplates)
        : pickRandom(BOOTH_TEMPLATES);
    const nextTheme = pickRandom(FRAME_THEMES);
    const nextFilter = pickRandom(PHOTO_FILTERS);
    const nextBg = pickRandom(PHOTO_BACKGROUNDS);
    const shapes: PhotoMaskShape[] = [
      'halo',
      'arch',
      'oval',
      'heart',
      'curtain',
      'polaroid-mat',
    ];
    const nextShape = pickRandom(shapes);
    setTemplate(nextTemplate);
    setSlotShapeOverride('auto');
    setTheme(nextTheme);
    setFilter(nextFilter);
    setPhotoBg(nextBg);
    setBgShape(nextShape);
    setCornerStyle(nextTemplate.defaultCornerStyle);
    setStickers(buildAutoDecorations(nextTemplate));
    setIsDrawingMode(false);
    showToast(`Lucky Mix: ${nextFilter.name} · ${nextBg.name}`);
  };

  const handleApplyMoodPack = (packId: string) => {
    recordDecorationSnapshot();
    const pickTpl = (pred: (t: BoothTemplate) => boolean, fallbackIdx: number) =>
      BOOTH_TEMPLATES.find(pred) ?? BOOTH_TEMPLATES[fallbackIdx] ?? template;
    const pickBg = (cat: PhotoBackground['category'], idx = 0) =>
      PHOTO_BACKGROUNDS.filter((b) => b.category === cat)[idx] ?? PHOTO_BACKGROUNDS[0];
    const pickFilter = (cat: PhotoFilter['category'], idx = 0) =>
      PHOTO_FILTERS.filter((f) => f.category === cat)[idx] ?? PHOTO_FILTERS[1];

    let nextTpl = template;
    let nextSlotShape: SlotShapeOverride = 'auto';
    let nextFilter = filter;
    let nextBg = photoBg;
    let nextBgShape: PhotoMaskShape = 'arch';
    let nextGlow = 25;
    let nextVignette = 0;
    let nextGrain = false;
    let nextLightLeak = false;
    let nextSparkleDust = false;
    let nextCaption = caption;
    let addDecor = true;

    let nextPolaroidFinish: PolaroidFinish = 'none';
    if (packId === 'coquette-lily') {
      nextTpl = pickTpl((t) => t.name.includes('Lily Hearts'), 110);
      nextSlotShape = 'heart';
      nextFilter = pickFilter('pastel', 1);
      nextBg = pickBg('floral', 0);
      nextBgShape = 'arch';
      nextGlow = 35;
      nextVignette = 10;
      nextCaption = 'Lily & Bow ♥';
    } else if (packId === 'polaroid-classic') {
      nextTpl = pickTpl((t) => t.category === 'polaroid', 124);
      nextSlotShape = 'rect';
      nextPolaroidFinish = 'classic';
      nextFilter = pickFilter('film', 0);
      nextBg = pickBg('editorial', 0);
      nextBgShape = 'none';
      nextGlow = 15;
      nextVignette = 20;
      nextCaption = 'Core Memory ♥';
    } else if (packId === 'sweetheart-locket') {
      nextTpl = pickTpl((t) => t.name.includes('Love Letter 2×2 Hearts'), 113);
      nextSlotShape = 'heart';
      nextFilter = pickFilter('dreamy', 1);
      nextBg = pickBg('coquette', 1);
      nextBgShape = 'halo';
      nextGlow = 40;
      nextVignette = 15;
      nextCaption = 'Sweetheart ♥';
    } else if (packId === 'pastel-rainbow') {
      nextTpl = pickTpl((t) => t.category === '4-strip', 0);
      nextSlotShape = 'arch';
      nextFilter = pickFilter('pastel', 21);
      nextBg = PHOTO_BACKGROUNDS.find((b) => b.id === 'drm-pastel-rainbow') ?? pickBg('dreamy', 0);
      nextBgShape = 'arch';
      nextGlow = 30;
      nextLightLeak = true;
      nextSparkleDust = true;
      nextCaption = 'Pastel Rainbow ★';
    } else if (packId === 'angel-core') {
      nextTpl = pickTpl((t) => t.category === 'heart', 108);
      nextSlotShape = 'heart';
      nextFilter = pickFilter('dreamy', 23);
      nextBg = PHOTO_BACKGROUNDS.find((b) => b.id === 'coq-lemon-chiffon') ?? pickBg('coquette', 0);
      nextBgShape = 'halo';
      nextGlow = 45;
      nextLightLeak = true;
      nextSparkleDust = true;
      nextCaption = 'Angel Core ♡';
    } else if (packId === 'strawberry-milk') {
      nextTpl = pickTpl((t) => t.category === '4-strip', 0);
      nextSlotShape = 'rect';
      nextFilter = pickFilter('fruit', 0);
      nextBg = pickBg('coquette', 0);
      nextBgShape = 'polaroid-mat';
      nextGlow = 30;
      nextCaption = 'Berry Milk ♥';
    } else if (packId === 'midnight-35mm') {
      nextTpl = pickTpl((t) => t.defaultThemeId === 'midnight-booth', 4);
      nextSlotShape = 'rect';
      nextFilter = pickFilter('film', 1);
      nextBg = pickBg('editorial', 0);
      nextBgShape = 'none';
      nextGlow = 0;
      nextVignette = 45;
      nextGrain = true;
      nextCaption = '35MM LATE NIGHT';
      addDecor = false;
    } else if (packId === 'y2k-pop') {
      nextTpl = pickTpl((t) => t.category === 'grid-2x2', 24);
      nextSlotShape = 'circle';
      nextFilter = pickFilter('pop', 1);
      nextBg = pickBg('retro', 0);
      nextBgShape = 'oval';
      nextGlow = 20;
      nextSparkleDust = true;
      nextCaption = 'Y2K POP ★';
    } else if (packId === 'matcha-garden') {
      nextTpl = pickTpl((t) => t.defaultThemeId === 'mint-gingham', 46);
      nextSlotShape = 'arch';
      nextFilter = pickFilter('pastel', 3);
      nextBg = pickBg('floral', 2);
      nextBgShape = 'arch';
      nextGlow = 25;
      nextVignette = 10;
      nextCaption = 'Matcha Garden ♥';
    }

    const matchedTheme = FRAME_THEMES.find((t) => t.id === nextTpl.defaultThemeId);
    setTemplate(nextTpl);
    if (matchedTheme) setTheme(matchedTheme);
    setCornerStyle(nextTpl.defaultCornerStyle);
    setSlotShapeOverride(nextSlotShape);
    setPolaroidFinish(nextPolaroidFinish);
    setFilter(nextFilter);
    setPhotoBg(nextBg);
    setBgShape(nextBgShape);
    setSoftGlow(nextGlow);
    setVignette(nextVignette);
    setFilmGrain(nextGrain);
    setLightLeak(nextLightLeak);
    setSparkleDust(nextSparkleDust);
    setCaption(nextCaption);
    setStickers(addDecor ? buildAutoDecorations(nextTpl) : []);
    setIsDrawingMode(false);
    showToast(`Applied ${nextCaption} mood pack`);
  };

  // Keyboard Undo/Redo, Delete & Arrow nudge in Design mode
  useEffect(() => {
    if (mode !== 'design') return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) {
          handleRedoDesign();
        } else {
          handleUndoDesign();
        }
        return;
      }

      if (!selectedItem) return;

      if (e.key === 'Delete' || e.key === 'Backspace') {
        e.preventDefault();
        if (selectedItem.type === 'sticker') {
          handleRemoveSticker(selectedItem.uid);
        } else {
          handleRemoveText(selectedItem.uid);
        }
        return;
      }

      const step = e.shiftKey ? 0.03 : 0.01;
      let dx = 0;
      let dy = 0;
      if (e.key === 'ArrowLeft') dx = -step;
      if (e.key === 'ArrowRight') dx = step;
      if (e.key === 'ArrowUp') dy = -step;
      if (e.key === 'ArrowDown') dy = step;
      if (dx === 0 && dy === 0) return;

      e.preventDefault();
      if (selectedItem.type === 'sticker') {
        const cur = stickers.find((s) => s.uid === selectedItem.uid);
        if (cur) {
          handleUpdateSticker(cur.uid, {
            x: Math.max(0.04, Math.min(0.96, cur.x + dx)),
            y: Math.max(0.03, Math.min(0.97, cur.y + dy)),
          });
        }
      } else {
        const cur = textOverlays.find((t) => t.uid === selectedItem.uid);
        if (cur) {
          handleUpdateText(cur.uid, {
            x: Math.max(0.04, Math.min(0.96, cur.x + dx)),
            y: Math.max(0.03, Math.min(0.97, cur.y + dy)),
          });
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mode, selectedItem, stickers, textOverlays, pastSnapshots, futureSnapshots]);

  const handleSaveAndDownload = async (downloadFile: boolean) => {
    setExporting(true);
    try {
      const dataUrl = await renderStripToDataUrl({
        template,
        theme,
        cornerStyle,
        slotShapeOverride,
        polaroidFinish,
        filter,
        photoBg,
        bgShape,
        softGlow,
        vignette,
        filmGrain,
        lightLeak,
        sparkleDust,
        photos,
        caption,
        captionFont,
        showDate,
        dateFormat,
        showFrameNumbers,
        stickers,
        doodles,
        textOverlays,
        scale: downloadFile ? 2.4 : 1.4,
      });

      if (downloadFile) {
        setDispenserStripUrl(dataUrl);
        setDispenserOpen(true);
        playDispenseSound();
        window.setTimeout(() => {
          triggerPngDownload(dataUrl, `kiss-and-capture-${template.id}-${Date.now()}.png`);
        }, 1450);
      } else {
        showToast('Saved to My Strips album');
      }

      // Also save a clean gallery preview (1.2x scale so localStorage stays lean)
      const galleryDataUrl =
        downloadFile
          ? await renderStripToDataUrl({
              template,
              theme,
              cornerStyle,
              slotShapeOverride,
              polaroidFinish,
              filter,
              photoBg,
              bgShape,
              softGlow,
              vignette,
              filmGrain,
              lightLeak,
              sparkleDust,
              photos,
              caption,
              captionFont,
              showDate,
              dateFormat,
              showFrameNumbers,
              stickers,
              doodles,
              textOverlays,
              scale: 1.2,
            })
          : dataUrl;

      const washiPool = [
        'pink-gingham',
        'sakura-hearts',
        'blush-stripes',
        'pearl-lace',
        'strawberry-dots',
      ] as const;
      const entry: SavedStrip = {
        id: `${Date.now()}`,
        dataUrl: galleryDataUrl,
        createdAt: new Date().toISOString(),
        templateName: template.name,
        caption: caption.trim(),
        washiStyle: washiPool[savedStrips.length % washiPool.length],
        paperStyle: 'blush-lined',
        pageTilt: savedStrips.length % 2 === 0 ? -1.5 : 1.5,
      };
      setSavedStrips((prev) => [entry, ...prev].slice(0, 16));
    } finally {
      setExporting(false);
    }
  };

  const handleDownloadDoubleSheet = async () => {
    setExporting(true);
    try {
      const sheetUrl = await renderDoubleSheetToDataUrl({
        template,
        theme,
        cornerStyle,
        slotShapeOverride,
        polaroidFinish,
        filter,
        photoBg,
        bgShape,
        softGlow,
        vignette,
        filmGrain,
        lightLeak,
        sparkleDust,
        photos,
        caption,
        captionFont,
        showDate,
        dateFormat,
        showFrameNumbers,
        stickers,
        doodles,
        textOverlays,
        scale: 1.8,
      });
      triggerPngDownload(
        sheetUrl,
        `kiss-and-capture-2x-sheet-${template.id}-${Date.now()}.png`
      );
      showToast('2× double-cut print sheet downloaded');
    } finally {
      setExporting(false);
    }
  };

  const handleDownloadStoryWallpaper = async () => {
    setExporting(true);
    try {
      const storyUrl = await renderStoryWallpaperToDataUrl({
        template,
        theme,
        cornerStyle,
        slotShapeOverride,
        polaroidFinish,
        filter,
        photoBg,
        bgShape,
        softGlow,
        vignette,
        filmGrain,
        lightLeak,
        sparkleDust,
        photos,
        caption,
        captionFont,
        showDate,
        dateFormat,
        showFrameNumbers,
        stickers,
        doodles,
        textOverlays,
        scale: 2.2,
      });
      triggerPngDownload(
        storyUrl,
        `kiss-and-capture-story-9x16-${template.id}-${Date.now()}.png`
      );
      showToast('9:16 Story & Wallpaper PNG downloaded');
    } finally {
      setExporting(false);
    }
  };

  const handleCopyStripPng = async (existingUrl?: string | null) => {
    setExporting(true);
    try {
      const targetUrl =
        existingUrl ||
        (await renderStripToDataUrl({
          template,
          theme,
          cornerStyle,
          slotShapeOverride,
          polaroidFinish,
          filter,
          photoBg,
          bgShape,
          softGlow,
          vignette,
          filmGrain,
          lightLeak,
          sparkleDust,
          photos,
          caption,
          captionFont,
          showDate,
          dateFormat,
          showFrameNumbers,
          stickers,
          doodles,
          textOverlays,
          scale: 2.0,
        }));
      const ok = await copyPngDataUrlToClipboard(targetUrl);
      if (ok) {
        setCopiedNotice(true);
        showToast('Copied strip image to clipboard');
        window.setTimeout(() => setCopiedNotice(false), 2000);
      } else {
        triggerPngDownload(targetUrl, `kiss-and-capture-${template.id}-${Date.now()}.png`);
        showToast('Downloaded PNG (clipboard unavailable)');
      }
    } finally {
      setExporting(false);
    }
  };

  const handleExportGif = async () => {
    const activePhotos = photos.slice(0, template.slotCount).filter(Boolean);
    if (activePhotos.length === 0 || gifExporting) return;
    setGifExporting(true);
    try {
      const gifUrl = await renderAnimatedGifDataUrl({
        photos: activePhotos,
        filter,
        theme,
        photoBg,
        bgShape,
        softGlow,
        vignette,
        filmGrain,
        caption,
      });
      if (gifUrl) {
        triggerPngDownload(gifUrl, `kiss-and-capture-reel-${Date.now()}.gif`);
        showToast('Animated GIF flipbook downloaded');
        window.setTimeout(() => URL.revokeObjectURL(gifUrl), 4000);
      }
    } finally {
      setGifExporting(false);
    }
  };

  const handleBtsVideoReady = (url: string | null, ext: 'mp4' | 'webm') => {
    setBtsVideoUrl(url);
    setBtsVideoExt(ext);
    setBtsIsLiveClip(Boolean(url));
    if (url) {
      showToast('Live BTS video clip recorded');
    }
  };

  const handleExportVideo = async () => {
    if (videoExporting) return;
    if (btsIsLiveClip && btsVideoUrl) {
      triggerVideoDownload(
        btsVideoUrl,
        `kiss-and-capture-bts-live-${Date.now()}.${btsVideoExt}`
      );
      showToast('Live BTS video downloaded');
      return;
    }

    const activePhotos = photos.slice(0, template.slotCount).filter(Boolean);
    if (activePhotos.length === 0) return;

    setVideoExporting(true);
    try {
      const result = await renderBoothMotionVideo({
        template,
        theme,
        cornerStyle,
        slotShapeOverride,
        polaroidFinish,
        filter,
        photoBg,
        bgShape,
        softGlow,
        vignette,
        filmGrain,
        lightLeak,
        sparkleDust,
        photos,
        caption,
        captionFont,
        showDate,
        dateFormat,
        showFrameNumbers,
        stickers,
        doodles,
        textOverlays,
      });
      if (result) {
        setBtsVideoUrl(result.blobUrl);
        setBtsVideoExt(result.ext);
        setBtsIsLiveClip(false);
        triggerVideoDownload(
          result.blobUrl,
          `kiss-and-capture-bts-reel-${Date.now()}.${result.ext}`
        );
        showToast('BTS motion video downloaded');
      } else {
        showToast('Video export is unsupported in this browser');
      }
    } finally {
      setVideoExporting(false);
    }
  };

  const filledCount = photos.slice(0, template.slotCount).filter(Boolean).length;
  const firstAvailablePhoto = photos.find(Boolean) ?? null;

  const selectedStickerObj =
    selectedItem?.type === 'sticker'
      ? stickers.find((s) => s.uid === selectedItem.uid) ?? null
      : null;

  const selectedTextObj =
    selectedItem?.type === 'text'
      ? textOverlays.find((t) => t.uid === selectedItem.uid) ?? null
      : null;

  const handlePrimaryHeaderAction = async () => {
    if (filledCount > 0) {
      await handleSaveAndDownload(true);
    } else {
      await handleLoadDemo();
      setMode('design');
      setDesignTab('templates');
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[#FFF8EF] text-[#53363D] overflow-x-clip">
      {showIntro && <IntroCurtain onComplete={() => setShowIntro(false)} />}
      <CuteStudioBackdrop />

      {/* Top Navigation Bar — 3-Zone Contract in Vanilla Cream, Blush & Cherry Red */}
      <header className="sticky top-0 z-40 bg-[#FFF8EF]/92 backdrop-blur-md border-b border-[#E8C5CC] shadow-[0_6px_24px_-14px_rgba(83,54,61,0.16)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line KISS & CAPTURE Serif Logo */}
          <a
            href="#booth"
            onClick={(e) => {
              e.preventDefault();
              setMode('capture');
              setIsDrawingMode(false);
            }}
            className="font-display text-lg sm:text-xl font-bold tracking-[0.06em] text-[#53363D] hover:text-[#C84B63] transition-colors whitespace-nowrap shrink-0"
          >
            KISS <span className="font-script text-2xl sm:text-[26px] font-semibold italic text-[#C84B63] tracking-normal mx-0.5">&amp;</span> CAPTURE
          </a>

          {/* Zone 2: Clean single-line text links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#916C75]">
            <button
              type="button"
              onClick={() => {
                setMode('capture');
                setIsDrawingMode(false);
              }}
              className={`hover:text-[#53363D] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === 'capture'
                  ? 'text-[#C84B63] font-semibold underline underline-offset-8 decoration-[#C84B63] decoration-2'
                  : ''
              }`}
            >
              Booth
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('design');
                setDesignTab('templates');
                setIsDrawingMode(false);
              }}
              className={`hover:text-[#53363D] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === 'design' && designTab === 'templates'
                  ? 'text-[#C84B63] font-semibold underline underline-offset-8 decoration-[#C84B63] decoration-2'
                  : ''
              }`}
            >
              Templates
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('design');
                setDesignTab('filters');
                setIsDrawingMode(false);
              }}
              className={`hover:text-[#53363D] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === 'design' && designTab === 'filters'
                  ? 'text-[#C84B63] font-semibold underline underline-offset-8 decoration-[#C84B63] decoration-2'
                  : ''
              }`}
            >
              Filters
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('design');
                setDesignTab('backgrounds');
                setIsDrawingMode(false);
              }}
              className={`hover:text-[#53363D] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === 'design' && designTab === 'backgrounds'
                  ? 'text-[#C84B63] font-semibold underline underline-offset-8 decoration-[#C84B63] decoration-2'
                  : ''
              }`}
            >
              Backgrounds
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('design');
                setDesignTab('stickers');
                setIsDrawingMode(false);
              }}
              className={`hover:text-[#53363D] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === 'design' &&
                (designTab === 'stickers' ||
                  designTab === 'doodle' ||
                  designTab === 'text')
                  ? 'text-[#C84B63] font-semibold underline underline-offset-8 decoration-[#C84B63] decoration-2'
                  : ''
              }`}
            >
              Decorate
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('gallery');
                setIsDrawingMode(false);
              }}
              className={`hover:text-[#53363D] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === 'gallery'
                  ? 'text-[#C84B63] font-semibold underline underline-offset-8 decoration-[#C84B63] decoration-2'
                  : ''
              }`}
            >
              My Strips
            </button>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handlePrimaryHeaderAction}
              disabled={exporting}
              className="btn-cherry-capture inline-flex items-center gap-2 px-4 py-2 rounded-xl text-[#FFF8EF] text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
            >
              <Download className="w-4 h-4" />
              {exporting
                ? 'Exporting…'
                : filledCount > 0
                  ? 'Download PNG'
                  : 'Try Demo Strip'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-6 sm:py-8 space-y-6">
        {/* Compact Studio Sub-header & Mobile Nav */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-script text-xl sm:text-2xl font-semibold text-[#C84B63] leading-none mb-1">
              Love at first flash. 💋
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#53363D]">
              {mode === 'capture'
                ? 'Step inside the photo booth'
                : mode === 'design'
                  ? 'Style & decorate your strip'
                  : 'Your keepsake journal'}
            </h1>
            <p className="text-sm font-medium text-[#916C75] mt-1">
              {template.name} · {filter.name} filter · {theme.name}
            </p>
          </div>

          {/* Mobile mode switcher */}
          <div className="flex md:hidden items-center gap-1 p-1 bg-[#F5DCE2]/85 backdrop-blur-xs border border-[#E8C5CC] rounded-xl overflow-x-auto max-w-full studio-scroll">
            <button
              type="button"
              onClick={() => {
                setMode('capture');
                setIsDrawingMode(false);
              }}
              className={`px-2.5 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 ${
                mode === 'capture'
                  ? 'bg-[#FFF8EF] text-[#C84B63] font-semibold shadow-xs'
                  : 'text-[#53363D]'
              }`}
            >
              Booth
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('design');
                setDesignTab('templates');
                setIsDrawingMode(false);
              }}
              className={`px-2.5 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 ${
                mode === 'design' && designTab === 'templates'
                  ? 'bg-[#FFF8EF] text-[#C84B63] font-semibold shadow-xs'
                  : 'text-[#53363D]'
              }`}
            >
              Templates
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('design');
                setDesignTab('filters');
                setIsDrawingMode(false);
              }}
              className={`px-2.5 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 ${
                mode === 'design' && designTab === 'filters'
                  ? 'bg-[#FFF8EF] text-[#C84B63] font-semibold shadow-xs'
                  : 'text-[#53363D]'
              }`}
            >
              Filters
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('design');
                setDesignTab('backgrounds');
                setIsDrawingMode(false);
              }}
              className={`px-2.5 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 ${
                mode === 'design' && designTab === 'backgrounds'
                  ? 'bg-[#FFF8EF] text-[#C84B63] font-semibold shadow-xs'
                  : 'text-[#53363D]'
              }`}
            >
              Backdrops
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('design');
                setDesignTab('stickers');
                setIsDrawingMode(false);
              }}
              className={`px-2.5 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 ${
                mode === 'design' &&
                (designTab === 'stickers' ||
                  designTab === 'doodle' ||
                  designTab === 'text')
                  ? 'bg-[#FFF8EF] text-[#C84B63] font-semibold shadow-xs'
                  : 'text-[#53363D]'
              }`}
            >
              Decorate
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('gallery');
                setIsDrawingMode(false);
              }}
              className={`px-2.5 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 ${
                mode === 'gallery'
                  ? 'bg-[#FFF8EF] text-[#C84B63] font-semibold shadow-xs'
                  : 'text-[#53363D]'
              }`}
            >
              Saved ({savedStrips.length})
            </button>
          </div>
        </div>

        {/* CAPTURE MODE */}
        {mode === 'capture' && (
          <div className="space-y-6">
            <CameraStage
              template={template}
              photos={photos}
              activeFilter={filter}
              photoBg={photoBg}
              bgShape={bgShape}
              onSelectPhotoBg={handleSelectPhotoBg}
              onSelectBgShape={setBgShape}
              softGlow={softGlow}
              onChangeSoftGlow={setSoftGlow}
              onSelectFilter={setFilter}
              onCaptureSlot={handleCaptureSlot}
              onBulkUpload={handleBulkUpload}
              onClearSlot={handleClearSlot}
              onSwapSlots={handleSwapSlots}
              onFlipSlot={handleFlipSlot}
              onShuffleSlots={handleShuffleSlots}
              onReverseSlots={handleReverseSlots}
              onFlipAllSlots={handleFlipAllSlots}
              onClearAll={handleClearAllPhotos}
              onLoadDemo={handleLoadDemo}
              onProceedToDesign={() => setMode('design')}
              btsVideoUrl={btsVideoUrl}
              btsVideoExt={btsVideoExt}
              onBtsVideoReady={handleBtsVideoReady}
            />

            {/* Clean Single-Row Quick Layout Rail */}
            <div className="bg-[#FFF1F3]/92 backdrop-blur-md rounded-2xl border border-[#E8C5CC] shadow-[0_12px_32px_-16px_rgba(83,54,61,0.14)] px-4 py-3.5 flex items-center gap-3">
              <span className="text-xs font-semibold text-[#53363D] whitespace-nowrap shrink-0">
                Layout:
              </span>
              <div className="flex items-center gap-2 overflow-x-auto flex-1 min-w-0 studio-scroll pb-0.5">
                {[
                  BOOTH_TEMPLATES[0],
                  BOOTH_TEMPLATES[24],
                  BOOTH_TEMPLATES[46],
                  BOOTH_TEMPLATES[64],
                  BOOTH_TEMPLATES.find((t) => t.category === 'polaroid'),
                  BOOTH_TEMPLATES.find((t) => t.id.includes('polaroid-collage-4')),
                  BOOTH_TEMPLATES[108],
                ]
                  .filter((x): x is BoothTemplate => Boolean(x))
                  .map((tpl) => (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => handleSelectTemplate(tpl)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                        template.id === tpl.id
                          ? 'bg-[#F5DCE2] text-[#C84B63] border-[#C84B63]/40 font-semibold'
                          : 'bg-[#FFF8EF] text-[#53363D] border-[#E8C5CC] hover:bg-[#F5E5B9]/40'
                      }`}
                    >
                      {tpl.name}
                    </button>
                  ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  setMode('design');
                  setDesignTab('templates');
                }}
                className="px-2.5 py-1.5 rounded-xl text-xs font-semibold text-[#C84B63] hover:bg-[#F5DCE2]/70 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                All →
              </button>
            </div>
          </div>
        )}

        {/* DESIGN & DECORATE MODE */}
        {mode === 'design' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            {/* Left: Interactive Photo Strip Mat */}
            <div className="lg:col-span-6 xl:col-span-5 flex flex-col gap-4 lg:sticky lg:top-20">
              <div
                className="relative overflow-hidden bg-[#FFF1F3]/92 backdrop-blur-md rounded-2xl border border-[#E8C5CC] shadow-[0_14px_34px_-18px_rgba(83,54,61,0.16)] p-5 sm:p-7 flex items-center justify-center transition-colors"
                style={
                  photoBg && (bgShape !== 'none' || bgApplyTarget !== 'photos')
                    ? { background: getPhotoBackgroundCss(photoBg) }
                    : undefined
                }
              >
                {photoBg && (bgShape !== 'none' || bgApplyTarget !== 'photos') && (
                  <PatternSvgLayer
                    width={600}
                    height={900}
                    patternType={photoBg.patternType}
                    patternColor={photoBg.patternColor}
                    accentColor={photoBg.accentColor}
                    className="pointer-events-none absolute inset-0 w-full h-full opacity-90"
                  />
                )}
                <div className="relative z-10 w-full">
                  <StripPreview
                    template={template}
                    theme={theme}
                    cornerStyle={cornerStyle}
                    slotShapeOverride={slotShapeOverride}
                    polaroidFinish={polaroidFinish}
                    filter={filter}
                    photoBg={photoBg}
                    bgShape={bgShape}
                    softGlow={softGlow}
                    vignette={vignette}
                    filmGrain={filmGrain}
                    lightLeak={lightLeak}
                    sparkleDust={sparkleDust}
                    photos={photos}
                    caption={caption}
                    captionFont={captionFont}
                    showDate={showDate}
                    dateFormat={dateFormat}
                    showFrameNumbers={showFrameNumbers}
                    stickers={stickers}
                    doodles={doodles}
                    textOverlays={textOverlays}
                    selectedItem={selectedItem}
                    onSelectItem={setSelectedItem}
                    onUpdateSticker={handleUpdateSticker}
                    onRemoveSticker={handleRemoveSticker}
                    onUpdateText={handleUpdateText}
                    onRemoveText={handleRemoveText}
                    isDrawingMode={isDrawingMode}
                    brushColor={brushColor}
                    brushWidthRatio={brushWidthRatio}
                    onAddDoodleStroke={(stroke) => {
                      recordDecorationSnapshot();
                      setDoodles((prev) => [...prev, stroke]);
                    }}
                    onRequestPhotoForSlot={() => {
                      setMode('capture');
                      setIsDrawingMode(false);
                    }}
                  />
                </div>
              </div>

              {/* Organized 2-Row Action Card below preview */}
              <div className="bg-[#FFF1F3]/95 backdrop-blur-md rounded-2xl border border-[#E8C5CC] shadow-[0_12px_32px_-16px_rgba(83,54,61,0.14)] p-3.5 sm:p-4 space-y-2.5">
                {/* Row 1: Editing & Canvas History */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#E8C5CC]/70">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setMode('capture');
                        setIsDrawingMode(false);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#E8C5CC] bg-[#FFF8EF] text-xs font-medium text-[#53363D] hover:bg-[#F5DCE2]/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Camera className="w-3.5 h-3.5" />
                      Retake
                    </button>

                    <button
                      type="button"
                      onClick={handleLuckyMix}
                      title="Randomize template, filter, backdrop, and border stickers"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#EAB5C1] bg-[#F5DCE2]/75 text-xs font-semibold text-[#C84B63] hover:bg-[#F5DCE2] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Shuffle className="w-3.5 h-3.5" />
                      Lucky Mix
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handleUndoDesign}
                      disabled={pastSnapshots.length === 0}
                      title="Undo decoration (Ctrl+Z)"
                      aria-label="Undo decoration"
                      className="p-1.5 rounded-xl border border-[#E8C5CC] bg-[#FFF8EF] text-[#916C75] hover:text-[#53363D] disabled:opacity-35 cursor-pointer"
                    >
                      <Undo2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleRedoDesign}
                      disabled={futureSnapshots.length === 0}
                      title="Redo decoration (Ctrl+Shift+Z)"
                      aria-label="Redo decoration"
                      className="p-1.5 rounded-xl border border-[#E8C5CC] bg-[#FFF8EF] text-[#916C75] hover:text-[#53363D] disabled:opacity-35 cursor-pointer"
                    >
                      <Redo2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        recordDecorationSnapshot();
                        setStickers([]);
                        setDoodles([]);
                        setTextOverlays([]);
                        setSelectedItem(null);
                      }}
                      disabled={
                        stickers.length === 0 &&
                        doodles.length === 0 &&
                        textOverlays.length === 0
                      }
                      title="Reset decorations"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-[#E8C5CC] bg-[#FFF8EF] text-xs font-medium text-[#916C75] hover:text-[#53363D] disabled:opacity-40 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Reset
                    </button>
                  </div>
                </div>

                {/* Row 2: Export & Share Launcher */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handleExportGif}
                      disabled={gifExporting || filledCount === 0}
                      title="Export animated GIF flipbook of your frames"
                      className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl border border-[#EAB5C1] bg-[#F5DCE2]/75 text-xs font-semibold text-[#C84B63] hover:bg-[#F5DCE2] disabled:opacity-40 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Film className="w-3.5 h-3.5" />
                      {gifExporting ? 'GIF…' : 'GIF'}
                    </button>

                    <button
                      type="button"
                      onClick={handleExportVideo}
                      disabled={videoExporting || (filledCount === 0 && !btsVideoUrl)}
                      title="Export or save Behind-The-Scenes video"
                      className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl border border-[#EAB5C1] bg-[#F5DCE2]/75 text-xs font-semibold text-[#C84B63] hover:bg-[#F5DCE2] disabled:opacity-40 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Video className="w-3.5 h-3.5" />
                      {videoExporting
                        ? 'Video…'
                        : btsIsLiveClip && btsVideoUrl
                          ? 'Live BTS'
                          : 'BTS Video'}
                    </button>

                    <button
                      type="button"
                      onClick={handleDownloadDoubleSheet}
                      disabled={exporting || filledCount === 0}
                      title="Download 2-up side-by-side cut sheet"
                      className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl border border-[#E8C5CC] bg-[#FFF8EF] text-xs font-medium text-[#53363D] hover:bg-[#F5E5B9]/40 disabled:opacity-40 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Scissors className="w-3.5 h-3.5" />
                      2× Sheet
                    </button>

                    <button
                      type="button"
                      onClick={handleDownloadStoryWallpaper}
                      disabled={exporting || filledCount === 0}
                      title="Download 9:16 Phone Wallpaper & Story graphic"
                      className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl border border-[#E8C5CC] bg-[#FFF8EF] text-xs font-medium text-[#53363D] hover:bg-[#F5E5B9]/40 disabled:opacity-40 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Smartphone className="w-3.5 h-3.5" />
                      Story 9:16
                    </button>

                    <button
                      type="button"
                      onClick={() => handleCopyStripPng(null)}
                      disabled={exporting || filledCount === 0}
                      title="Copy PNG to clipboard"
                      className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl border border-[#E8C5CC] bg-[#FFF8EF] text-xs font-medium text-[#53363D] hover:bg-[#F5E5B9]/40 disabled:opacity-40 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copiedNotice ? (
                        <Check className="w-3.5 h-3.5 text-[#15803D]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      {copiedNotice ? 'Copied' : 'Copy'}
                    </button>
                  </div>

                  <div className="flex items-center gap-2 ml-auto">
                    <button
                      type="button"
                      onClick={() => handleSaveAndDownload(false)}
                      disabled={exporting || filledCount === 0}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#E8C5CC] bg-[#FFF8EF] text-xs sm:text-sm font-medium text-[#53363D] hover:bg-[#F5DCE2]/60 disabled:opacity-40 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <BookmarkPlus className="w-4 h-4" />
                      Save
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSaveAndDownload(true)}
                      disabled={exporting || filledCount === 0}
                      className="btn-cherry-capture inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-[#FFF8EF] text-xs sm:text-sm font-semibold disabled:opacity-40 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Download className="w-4 h-4" />
                      {exporting ? 'Exporting…' : 'Download & Share'}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Studio Controls */}
            <div className="lg:col-span-6 xl:col-span-7">
              <ToolSidebar
                activeTab={designTab}
                onChangeTab={setDesignTab}
                template={template}
                onSelectTemplate={handleSelectTemplate}
                slotShapeOverride={slotShapeOverride}
                onChangeSlotShapeOverride={setSlotShapeOverride}
                polaroidFinish={polaroidFinish}
                onChangePolaroidFinish={setPolaroidFinish}
                onApplyMoodPack={handleApplyMoodPack}
                theme={theme}
                onSelectTheme={setTheme}
                cornerStyle={cornerStyle}
                onSelectCornerStyle={setCornerStyle}
                filter={filter}
                onSelectFilter={setFilter}
                photoBg={photoBg}
                onSelectPhotoBg={handleSelectPhotoBg}
                bgShape={bgShape}
                onSelectBgShape={setBgShape}
                bgApplyTarget={bgApplyTarget}
                onChangeBgApplyTarget={handleChangeBgApplyTarget}
                softGlow={softGlow}
                onChangeSoftGlow={setSoftGlow}
                vignette={vignette}
                onChangeVignette={setVignette}
                filmGrain={filmGrain}
                onToggleFilmGrain={() => setFilmGrain((g) => !g)}
                lightLeak={lightLeak}
                onToggleLightLeak={() => setLightLeak((l) => !l)}
                sparkleDust={sparkleDust}
                onToggleSparkleDust={() => setSparkleDust((s) => !s)}
                samplePhoto={firstAvailablePhoto}
                caption={caption}
                onChangeCaption={setCaption}
                captionFont={captionFont}
                onChangeCaptionFont={setCaptionFont}
                showDate={showDate}
                onToggleShowDate={() => setShowDate((d) => !d)}
                dateFormat={dateFormat}
                onChangeDateFormat={setDateFormat}
                showFrameNumbers={showFrameNumbers}
                onToggleShowFrameNumbers={() => setShowFrameNumbers((n) => !n)}
                onAddSticker={handleAddSticker}
                onAutoDecorate={handleAutoDecorate}
                selectedSticker={selectedStickerObj}
                onUpdateSticker={handleUpdateSticker}
                onDuplicateSticker={handleDuplicateSticker}
                onRemoveSticker={handleRemoveSticker}
                onClearStickers={() => {
                  recordDecorationSnapshot();
                  setStickers([]);
                  if (selectedItem?.type === 'sticker') setSelectedItem(null);
                }}
                isDrawingMode={isDrawingMode}
                onToggleDrawingMode={setIsDrawingMode}
                brushColor={brushColor}
                onChangeBrushColor={setBrushColor}
                brushWidthRatio={brushWidthRatio}
                onChangeBrushWidthRatio={setBrushWidthRatio}
                doodleCount={doodles.length}
                onUndoDoodle={() => {
                  recordDecorationSnapshot();
                  setDoodles((prev) => prev.slice(0, -1));
                }}
                onClearDoodles={() => {
                  recordDecorationSnapshot();
                  setDoodles([]);
                }}
                onAddTextOverlay={handleAddTextOverlay}
                selectedText={selectedTextObj}
                onUpdateText={handleUpdateText}
                onDuplicateText={handleDuplicateText}
                onRemoveText={handleRemoveText}
              />
            </div>
          </div>
        )}

        {/* GALLERY / SCRAPBOOK MODE */}
        {mode === 'gallery' && (
          <GalleryView
            strips={savedStrips}
            onUpdateStrip={(id, patch) =>
              setSavedStrips((prev) =>
                prev.map((s) => (s.id === id ? { ...s, ...patch } : s))
              )
            }
            onAddScrapbookPhoto={(dataUrl, title) => {
              const entry: SavedStrip = {
                id: `${Date.now()}`,
                dataUrl,
                createdAt: new Date().toISOString(),
                templateName: 'Scrapbook Snapshot',
                caption: title,
                washiStyle: 'sakura-hearts',
                paperStyle: 'blush-lined',
                pageTilt: -1,
              };
              setSavedStrips((prev) => [entry, ...prev].slice(0, 16));
              showToast('Added photo to your scrapbook journal');
            }}
            onDeleteStrip={(id) =>
              setSavedStrips((prev) => prev.filter((s) => s.id !== id))
            }
            onClearAllStrips={() => setSavedStrips([])}
            onStartNewBooth={() => setMode('capture')}
          />
        )}
      </main>

      {/* Photo Booth Dispenser Ejection Animation */}
      <BoothDispenserModal
        isOpen={dispenserOpen}
        stripDataUrl={dispenserStripUrl}
        templateName={template.name}
        caption={caption}
        onDownloadAgain={() => {
          if (dispenserStripUrl) {
            triggerPngDownload(
              dispenserStripUrl,
              `kiss-and-capture-${template.id}-${Date.now()}.png`
            );
          }
        }}
        onDownloadDoubleSheet={filledCount > 0 ? handleDownloadDoubleSheet : undefined}
        onDownloadStoryWallpaper={filledCount > 0 ? handleDownloadStoryWallpaper : undefined}
        onCopyPng={() => handleCopyStripPng(dispenserStripUrl)}
        copied={copiedNotice}
        onExportGif={filledCount > 0 ? handleExportGif : undefined}
        gifExporting={gifExporting}
        btsVideoUrl={btsVideoUrl}
        btsVideoExt={btsVideoExt}
        onExportVideo={filledCount > 0 || btsVideoUrl ? handleExportVideo : undefined}
        videoExporting={videoExporting}
        onClose={() => setDispenserOpen(false)}
      />

      {/* Subtle Toast Confirmation */}
      {savedNotice && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#53363D] text-[#FFF8EF] text-sm font-medium shadow-lg"
        >
          <Check className="w-4 h-4 text-[#EAB5C1]" />
          {savedNotice}
        </div>
      )}

      {/* Boutique Footer with Hand-Drawn Brand Emblem */}
      <footer className="relative z-10 border-t border-[#E8C5CC] bg-[#F5DCE2]/55 backdrop-blur-md mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-5 text-xs font-medium text-[#53363D]">
          <div className="flex items-center gap-4">
            <div className="relative shrink-0 -rotate-2 rounded-xl border border-[#E8C5CC] bg-[#FFFDF9] p-1 shadow-[0_8px_20px_-10px_rgba(83,54,61,0.28)]">
              <span
                aria-hidden="true"
                className="absolute -top-1.5 left-1/2 -translate-x-1/2 rotate-2 h-2.5 w-10 border border-[#C84B63]/20"
                style={{
                  background:
                    'repeating-linear-gradient(90deg, #FFD1E6 0 4px, #EAB5C1 4px 8px)',
                  opacity: 0.9,
                }}
              />
              <img
                src="/assets/aistudio/Hand-Drawn_Kiss___Capture_Logo_bbce9763.png"
                alt="Kiss & Capture hand-drawn logo — created by Summi Kaz"
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg object-cover mix-blend-multiply"
                draggable={false}
              />
            </div>
            <div className="text-left">
              <p className="font-display text-sm sm:text-base font-bold tracking-[0.04em] text-[#53363D]">
                KISS &amp; CAPTURE
              </p>
              <p className="font-script text-lg sm:text-xl font-medium text-[#C84B63] leading-tight">
                Love at first flash. 💋
              </p>
              <p className="text-[11px] text-[#916C75] mt-0.5">
                Hand-drawn emblem · Created by summikaz
              </p>
            </div>
          </div>

          <span className="text-[#916C75] text-center sm:text-right">
            Photos stay private in your browser
          </span>
        </div>
      </footer>
    </div>
  );
}
