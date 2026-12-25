import React, { useMemo, useState } from 'react';
import {
  Frame,
  Sparkles,
  Sticker,
  Pencil,
  Type,
  Undo2,
  Trash2,
  Plus,
  Search,
  Wand2,
  Image as ImageIcon,
  Copy,
  FlipHorizontal2,
  Heart,
} from 'lucide-react';
import {
  BackgroundApplyTarget,
  BackgroundCategory,
  BoothTemplate,
  CaptionFontStyle,
  DateStampFormat,
  DesignTab,
  FilterCategory,
  FrameCornerStyle,
  FrameTheme,
  PhotoBackground,
  PhotoFilter,
  PhotoMaskShape,
  PlacedSticker,
  PolaroidFinish,
  SlotShapeOverride,
  StickerCategory,
  StickerDefinition,
  TemplateCategory,
  TextBadgeStyle,
  TextOverlay,
} from '../types/photobooth';
import {
  BOOTH_TEMPLATES,
  DOODLE_COLORS,
  FRAME_THEMES,
  PHOTO_BACKGROUNDS,
  PHOTO_FILTERS,
} from '../data/presets';
import { STICKER_LIBRARY, StickerSvg } from './StickerSvg';
import { PatternSvgLayer, getPhotoBackgroundCss } from './BackgroundPatternSvg';

interface ToolSidebarProps {
  activeTab: DesignTab;
  onChangeTab: (tab: DesignTab) => void;
  template: BoothTemplate;
  onSelectTemplate: (template: BoothTemplate) => void;
  slotShapeOverride: SlotShapeOverride;
  onChangeSlotShapeOverride: (shape: SlotShapeOverride) => void;
  polaroidFinish: PolaroidFinish;
  onChangePolaroidFinish: (finish: PolaroidFinish) => void;
  onApplyMoodPack: (packId: string) => void;
  theme: FrameTheme;
  onSelectTheme: (theme: FrameTheme) => void;
  cornerStyle: FrameCornerStyle;
  onSelectCornerStyle: (style: FrameCornerStyle) => void;
  filter: PhotoFilter;
  onSelectFilter: (filter: PhotoFilter) => void;
  photoBg: PhotoBackground | null;
  onSelectPhotoBg: (bg: PhotoBackground | null) => void;
  bgShape: PhotoMaskShape;
  onSelectBgShape: (shape: PhotoMaskShape) => void;
  bgApplyTarget: BackgroundApplyTarget;
  onChangeBgApplyTarget: (target: BackgroundApplyTarget) => void;
  softGlow: number;
  onChangeSoftGlow: (val: number) => void;
  vignette: number;
  onChangeVignette: (val: number) => void;
  filmGrain: boolean;
  onToggleFilmGrain: () => void;
  lightLeak: boolean;
  onToggleLightLeak: () => void;
  sparkleDust: boolean;
  onToggleSparkleDust: () => void;
  samplePhoto: string | null;
  caption: string;
  onChangeCaption: (val: string) => void;
  captionFont: CaptionFontStyle;
  onChangeCaptionFont: (font: CaptionFontStyle) => void;
  showDate: boolean;
  onToggleShowDate: () => void;
  dateFormat: DateStampFormat;
  onChangeDateFormat: (fmt: DateStampFormat) => void;
  showFrameNumbers: boolean;
  onToggleShowFrameNumbers: () => void;
  onAddSticker: (sticker: StickerDefinition) => void;
  onAutoDecorate: () => void;
  selectedSticker: PlacedSticker | null;
  onUpdateSticker: (uid: string, patch: Partial<PlacedSticker>) => void;
  onDuplicateSticker: (sticker: PlacedSticker) => void;
  onRemoveSticker: (uid: string) => void;
  onClearStickers: () => void;
  isDrawingMode: boolean;
  onToggleDrawingMode: (val: boolean) => void;
  brushColor: string;
  onChangeBrushColor: (color: string) => void;
  brushWidthRatio: number;
  onChangeBrushWidthRatio: (ratio: number) => void;
  doodleCount: number;
  onUndoDoodle: () => void;
  onClearDoodles: () => void;
  onAddTextOverlay: (
    text: string,
    color: string,
    font: CaptionFontStyle,
    badgeStyle: TextBadgeStyle
  ) => void;
  selectedText: TextOverlay | null;
  onUpdateText: (uid: string, patch: Partial<TextOverlay>) => void;
  onDuplicateText: (overlay: TextOverlay) => void;
  onRemoveText: (uid: string) => void;
}

const TABS: Array<{
  id: DesignTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'templates', label: 'Templates', icon: Frame },
  { id: 'filters', label: 'Filters', icon: Sparkles },
  { id: 'backgrounds', label: 'Backgrounds', icon: ImageIcon },
  { id: 'stickers', label: 'Stickers', icon: Sticker },
  { id: 'doodle', label: 'Doodle', icon: Pencil },
  { id: 'text', label: 'Text', icon: Type },
];

const TEMPLATE_CATEGORIES: Array<{ id: 'all' | TemplateCategory; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'polaroid', label: 'Polaroid' },
  { id: 'heart', label: 'Heart Frames' },
  { id: '4-strip', label: '4-Strip' },
  { id: 'grid-2x2', label: '2×2 Grid' },
  { id: 'trio', label: 'Trio' },
  { id: 'duo', label: 'Duo' },
  { id: 'single', label: 'Single' },
  { id: 'collage', label: 'Collage & 6-Up' },
];

const FILTER_CATEGORIES: Array<{ id: 'all' | FilterCategory; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'pastel', label: 'Pastel' },
  { id: 'fruit', label: 'Fruit' },
  { id: 'film', label: 'Film' },
  { id: 'dreamy', label: 'Dreamy' },
  { id: 'pop', label: 'Pop & Y2K' },
  { id: 'mono', label: 'Mono' },
];

const BG_CATEGORIES: Array<{ id: 'all' | BackgroundCategory; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'coquette', label: 'Coquette' },
  { id: 'floral', label: 'Lilies & Flora' },
  { id: 'studio', label: 'Studio' },
  { id: 'dreamy', label: 'Dreamy' },
  { id: 'retro', label: 'Y2K & Retro' },
  { id: 'editorial', label: 'Editorial' },
];

const BG_SHAPES: Array<{ id: PhotoMaskShape; label: string }> = [
  { id: 'none', label: 'Full Photo' },
  { id: 'halo', label: 'Soft Halo' },
  { id: 'arch', label: 'Arch Frame' },
  { id: 'oval', label: 'Cameo Oval' },
  { id: 'heart', label: 'Heart' },
  { id: 'curtain', label: 'Curtain' },
  { id: 'polaroid-mat', label: 'Inset Mat' },
];

const STICKER_CATEGORIES: Array<{ id: 'all' | StickerCategory; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'sky', label: 'Lilies & Flora' },
  { id: 'hearts', label: 'Coquette & Bows' },
  { id: 'animals', label: 'Critters' },
  { id: 'sweets', label: 'Bakery & Tea' },
  { id: 'fashion', label: 'Props & Y2K' },
  { id: 'stamps', label: 'Stamps & Notes' },
];

export const ToolSidebar: React.FC<ToolSidebarProps> = ({
  activeTab,
  onChangeTab,
  template,
  onSelectTemplate,
  slotShapeOverride,
  onChangeSlotShapeOverride,
  polaroidFinish,
  onChangePolaroidFinish,
  onApplyMoodPack,
  theme,
  onSelectTheme,
  cornerStyle,
  onSelectCornerStyle,
  filter,
  onSelectFilter,
  photoBg,
  onSelectPhotoBg,
  bgShape,
  onSelectBgShape,
  bgApplyTarget,
  onChangeBgApplyTarget,
  softGlow,
  onChangeSoftGlow,
  vignette,
  onChangeVignette,
  filmGrain,
  onToggleFilmGrain,
  lightLeak,
  onToggleLightLeak,
  sparkleDust,
  onToggleSparkleDust,
  samplePhoto,
  caption,
  onChangeCaption,
  captionFont,
  onChangeCaptionFont,
  showDate,
  onToggleShowDate,
  dateFormat,
  onChangeDateFormat,
  showFrameNumbers,
  onToggleShowFrameNumbers,
  onAddSticker,
  onAutoDecorate,
  selectedSticker,
  onUpdateSticker,
  onDuplicateSticker,
  onRemoveSticker,
  onClearStickers,
  isDrawingMode,
  onToggleDrawingMode,
  brushColor,
  onChangeBrushColor,
  brushWidthRatio,
  onChangeBrushWidthRatio,
  doodleCount,
  onUndoDoodle,
  onClearDoodles,
  onAddTextOverlay,
  selectedText,
  onUpdateText,
  onDuplicateText,
  onRemoveText,
}) => {
  const [templatesSubTab, setTemplatesSubTab] = useState<'layouts' | 'frame' | 'mood'>('layouts');
  const [templateCat, setTemplateCat] = useState<'all' | TemplateCategory>('all');
  const [templateSearch, setTemplateSearch] = useState('');
  const [filterCat, setFilterCat] = useState<'all' | FilterCategory>('all');
  const [filterSearch, setFilterSearch] = useState('');
  const [bgSubMode, setBgSubMode] = useState<'photo' | 'paper'>('photo');
  const [bgCat, setBgCat] = useState<'all' | BackgroundCategory>('all');
  const [bgSearch, setBgSearch] = useState('');
  const [paperSearch, setPaperSearch] = useState('');
  const [stickerCat, setStickerCat] = useState<'all' | StickerCategory>('all');
  const [stickerSearch, setStickerSearch] = useState('');
  const [stickerLimit, setStickerLimit] = useState<number>(60);

  const [newTextInput, setNewTextInput] = useState('');
  const [newTextColor, setNewTextColor] = useState('#C84B63');
  const [newTextFont, setNewTextFont] = useState<CaptionFontStyle>('display');
  const [newTextBadge, setNewTextBadge] = useState<TextBadgeStyle>('outline');

  const filteredTemplates = useMemo(() => {
    const q = templateSearch.trim().toLowerCase();
    return BOOTH_TEMPLATES.filter((t) => {
      if (templateCat !== 'all' && t.category !== templateCat) return false;
      if (q && !t.name.toLowerCase().includes(q) && !t.subtitle.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [templateCat, templateSearch]);

  const filteredFilters = useMemo(() => {
    const q = filterSearch.trim().toLowerCase();
    return PHOTO_FILTERS.filter((f) => {
      if (filterCat !== 'all' && f.category !== filterCat) return false;
      if (q && !f.name.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [filterCat, filterSearch]);

  const filteredBackgrounds = useMemo(() => {
    const q = bgSearch.trim().toLowerCase();
    return PHOTO_BACKGROUNDS.filter((b) => {
      if (bgCat !== 'all' && b.category !== bgCat) return false;
      if (q && !b.name.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [bgCat, bgSearch]);

  const filteredPaperThemes = useMemo(() => {
    const q = paperSearch.trim().toLowerCase();
    if (!q) return FRAME_THEMES;
    return FRAME_THEMES.filter((t) => t.name.toLowerCase().includes(q));
  }, [paperSearch]);

  const filteredStickers = useMemo(() => {
    const q = stickerSearch.trim().toLowerCase();
    return STICKER_LIBRARY.filter((s) => {
      if (stickerCat !== 'all' && s.category !== stickerCat) return false;
      if (q && !s.label.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [stickerCat, stickerSearch]);

  const handleTabSelect = (tab: DesignTab) => {
    onChangeTab(tab);
    onToggleDrawingMode(tab === 'doodle');
  };

  const handleCreateText = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTextInput.trim()) return;
    onAddTextOverlay(newTextInput.trim(), newTextColor, newTextFont, newTextBadge);
    setNewTextInput('');
  };

  return (
    <div className="bg-[#FFF1F3]/95 backdrop-blur-md rounded-3xl border border-[#E8C5CC] shadow-[0_18px_40px_-20px_rgba(83,54,61,0.16)] overflow-hidden">
      {/* Studio Tabs */}
      <div className="flex items-center gap-1 p-2 bg-[#F5DCE2]/75 border-b border-[#E8C5CC] overflow-x-auto studio-scroll">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleTabSelect(tab.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-white text-[#53363D] shadow-xs'
                  : 'text-[#916C75] hover:text-[#53363D]'
              }`}
            >
              <Icon className={`w-4 h-4 ${active ? 'text-[#C84B63]' : ''}`} />
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="p-5 sm:p-6 space-y-6">
        {/* TEMPLATES TAB — Clean 3-Sub-View Cohesive Studio */}
        {activeTab === 'templates' && (
          <div className="space-y-5">
            {/* Calm 3-way sub-switcher so nothing feels cramped */}
            <div className="flex items-center gap-1 p-1 bg-[#F5DCE2]/85 rounded-xl">
              {(
                [
                  { id: 'layouts', label: 'Layouts' },
                  { id: 'frame', label: 'Frame & Style' },
                  { id: 'mood', label: 'Mood & Text' },
                ] as const
              ).map((sub) => (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => setTemplatesSubTab(sub.id)}
                  className={`flex-1 px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    templatesSubTab === sub.id
                      ? 'bg-white text-[#C84B63] shadow-xs'
                      : 'text-[#916C75] hover:text-[#53363D]'
                  }`}
                >
                  {sub.label}
                </button>
              ))}
            </div>

            {templatesSubTab === 'layouts' && (
              <div className="space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-semibold text-[#53363D]">
                      Photobooth Layouts
                    </h3>
                    <p className="text-[11px] text-[#916C75]">
                      {filteredTemplates.length} templates · active: {template.name}
                    </p>
                  </div>
                  <div className="relative w-full sm:w-44">
                    <Search className="w-3.5 h-3.5 text-[#916C75] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={templateSearch}
                      onChange={(e) => setTemplateSearch(e.target.value)}
                      placeholder="Search layouts…"
                      className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-[#E8C5CC] bg-[#FFF8EF] text-xs text-[#53363D] focus:outline-none focus:border-[#C84B63]"
                    />
                  </div>
                </div>

              <div className="flex items-center gap-1 p-1 bg-[#F5DCE2] rounded-lg overflow-x-auto studio-scroll">
                {TEMPLATE_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setTemplateCat(cat.id)}
                    className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      templateCat === cat.id
                        ? 'bg-white text-[#53363D] shadow-xs'
                        : 'text-[#916C75] hover:text-[#53363D]'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[430px] overflow-y-auto pr-1 studio-scroll">
                {filteredTemplates.map((tpl) => {
                  const active = template.id === tpl.id;
                  const tplTheme = FRAME_THEMES.find((t) => t.id === tpl.defaultThemeId);
                  return (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => onSelectTemplate(tpl)}
                      className={`flex items-center gap-3 p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                        active
                          ? 'border-[#C84B63] bg-[#FFF1F3]/70'
                          : 'border-[#E8C5CC] hover:border-[#D8B0B8] bg-white'
                      }`}
                    >
                      <div
                        style={{ backgroundColor: tplTheme?.bgColor || '#FAF7F5' }}
                        className="w-9 h-11 rounded-md border border-black/10 p-1 flex flex-col gap-0.5 shrink-0 justify-center"
                      >
                        {tpl.slotShape === 'heart' ? (
                          tpl.slotCount === 6 || (tpl.slotCount === 4 && tpl.canvasWidth > 500) ? (
                            <div className="grid grid-cols-2 gap-0.5 place-items-center">
                              {Array.from({ length: tpl.slotCount }).map((_, i) => (
                                <Heart
                                  key={i}
                                  className="w-2.5 h-2.5 fill-[#C84B63]/65 text-[#C84B63]"
                                />
                              ))}
                            </div>
                          ) : tpl.slotCount === 1 ? (
                            <div className="flex items-center justify-center h-full">
                              <Heart className="w-5 h-5 fill-[#C84B63]/65 text-[#C84B63]" />
                            </div>
                          ) : (
                            <div className="flex flex-col items-center gap-[1px] justify-center h-full">
                              {Array.from({ length: Math.min(4, tpl.slotCount) }).map((_, i) => (
                                <Heart
                                  key={i}
                                  className="w-2 h-2 fill-[#C84B63]/65 text-[#C84B63]"
                                />
                              ))}
                            </div>
                          )
                        ) : tpl.category === 'polaroid' ? (
                          <div className="flex flex-col gap-1 h-full pb-1.5">
                            {tpl.slotCount === 4 ? (
                              <div className="grid grid-cols-2 gap-0.5 flex-1">
                                {Array.from({ length: 4 }).map((_, i) => (
                                  <span key={i} className="bg-black/15 rounded-[1px]" />
                                ))}
                              </div>
                            ) : tpl.slotCount === 2 ? (
                              <div className="flex flex-col gap-0.5 flex-1">
                                <span className="w-full flex-1 bg-black/15 rounded-[1px]" />
                                <span className="w-full flex-1 bg-black/15 rounded-[1px]" />
                              </div>
                            ) : (
                              <span className="w-full flex-1 bg-black/15 rounded-[1px]" />
                            )}
                          </div>
                        ) : tpl.slotCount === 6 ? (
                          <div className="grid grid-cols-2 gap-0.5 h-8">
                            {Array.from({ length: 6 }).map((_, i) => (
                              <span key={i} className="bg-black/15 rounded-[1px]" />
                            ))}
                          </div>
                        ) : tpl.category === 'grid-2x2' ? (
                          <div className="grid grid-cols-2 gap-0.5 h-7">
                            <span className="bg-black/15 rounded-[1px]" />
                            <span className="bg-black/15 rounded-[1px]" />
                            <span className="bg-black/15 rounded-[1px]" />
                            <span className="bg-black/15 rounded-[1px]" />
                          </div>
                        ) : (
                          <div className="flex flex-col gap-0.5 h-full justify-center">
                            {Array.from({ length: Math.min(4, tpl.slotCount) }).map((_, i) => (
                              <span
                                key={i}
                                className="w-full flex-1 bg-black/15 rounded-[1px]"
                              />
                            ))}
                          </div>
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-semibold text-[#53363D] truncate">
                          {tpl.name}
                        </div>
                        <div className="text-[11px] text-[#916C75] truncate">
                          {tpl.subtitle}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
              </div>
            )}

            {templatesSubTab === 'frame' && (
              <div className="space-y-5">
                <div>
                  <h3 className="text-sm font-semibold text-[#53363D] mb-2.5">
                    Frame Paper &amp; Pattern
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-[240px] overflow-y-auto pr-1 studio-scroll">
                {FRAME_THEMES.map((item) => {
                  const active = theme.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectTheme(item)}
                      className={`flex flex-col items-start gap-1.5 p-2 rounded-xl border text-left transition-all cursor-pointer ${
                        active
                          ? 'border-[#C84B63] ring-2 ring-[#C84B63]/15'
                          : 'border-[#E8C5CC] hover:border-[#D8B0B8]'
                      }`}
                    >
                      <span
                        className="relative overflow-hidden w-full h-7 rounded-md border border-black/10 block"
                        style={{ backgroundColor: item.bgColor }}
                      >
                        <PatternSvgLayer
                          width={160}
                          height={64}
                          patternType={item.patternType}
                          patternColor={item.patternColor}
                          accentColor={item.textColor}
                        />
                      </span>
                      <span className="text-[11px] font-medium text-[#53363D] truncate w-full">
                        {item.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Polaroid Options Section */}
            <div className="p-3.5 rounded-xl bg-[#FFF8EF] border border-[#E8C5CC] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-[#53363D]">
                  Polaroid Options
                </h3>
                <button
                  type="button"
                  onClick={() => setTemplateCat('polaroid')}
                  className="text-[11px] font-semibold text-[#A93B50] hover:underline cursor-pointer"
                >
                  Browse Polaroids
                </button>
              </div>

              <div>
                <span className="block text-[11px] font-medium text-[#916C75] mb-1.5">
                  Instant Format
                </span>
                <div className="flex items-center gap-1 p-1 bg-[#F5DCE2] rounded-lg overflow-x-auto studio-scroll">
                  {(
                    [
                      { key: 'polaroid-600', label: '600 Square' },
                      { key: 'polaroid-mini', label: 'Instax Mini' },
                      { key: 'polaroid-wide', label: 'Instax Wide' },
                      { key: 'polaroid-duo', label: 'Twin Duo' },
                      { key: 'polaroid-collage-4', label: '4-Up Grid' },
                    ] as const
                  ).map((fmt) => {
                    const isCurrent = template.id.includes(`-${fmt.key}-`);
                    return (
                      <button
                        key={fmt.key}
                        type="button"
                        onClick={() => {
                          const match = BOOTH_TEMPLATES.find((t) =>
                            t.id.includes(`-${fmt.key}-`)
                          );
                          if (match) {
                            onSelectTemplate(match);
                            setTemplateCat('polaroid');
                            if (polaroidFinish === 'none') {
                              onChangePolaroidFinish('classic');
                            }
                          }
                        }}
                        className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isCurrent
                            ? 'bg-white text-[#A93B50] shadow-xs'
                            : 'text-[#916C75] hover:text-[#53363D]'
                        }`}
                      >
                        {fmt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <span className="block text-[11px] font-medium text-[#916C75] mb-1.5">
                    Instant Film Finish
                  </span>
                  <div className="flex items-center gap-1 p-1 bg-[#F5DCE2] rounded-lg">
                    {(
                      [
                        { id: 'none', label: 'Off' },
                        { id: 'classic', label: 'Classic' },
                        { id: 'glossy', label: 'Glossy' },
                        { id: 'vintage', label: 'Vintage' },
                      ] as const
                    ).map((fin) => (
                      <button
                        key={fin.id}
                        type="button"
                        onClick={() => onChangePolaroidFinish(fin.id)}
                        className={`flex-1 px-2 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          polaroidFinish === fin.id
                            ? 'bg-white text-[#A93B50] shadow-xs'
                            : 'text-[#916C75] hover:text-[#53363D]'
                        }`}
                      >
                        {fin.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-[11px] font-medium text-[#916C75] mb-1.5">
                    Instant Border Color
                  </span>
                  <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
                    {(
                      [
                        { themeId: 'cream-paper', hex: '#FAF7F5', label: 'Classic Ivory' },
                        { themeId: 'blush-gingham', hex: '#F5DCE2', label: 'Blush Pink' },
                        { themeId: 'matcha-solid', hex: '#DCFCE7', label: 'Matcha Mint' },
                        { themeId: 'sky-solid', hex: '#E0F2FE', label: 'Sky Film' },
                        { themeId: 'lilac-solid', hex: '#F3E8FF', label: 'Lavender' },
                        { themeId: 'cocoa-cream', hex: '#F3E5D8', label: 'Warm Cocoa' },
                        { themeId: 'midnight-booth', hex: '#53363D', label: 'Midnight Black' },
                      ] as const
                    ).map((sw) => {
                      const matched = FRAME_THEMES.find((ft) => ft.id === sw.themeId);
                      if (!matched) return null;
                      const active = theme.id === matched.id;
                      return (
                        <button
                          key={sw.themeId}
                          type="button"
                          title={sw.label}
                          aria-label={`Polaroid border ${sw.label}`}
                          onClick={() => {
                            onSelectTheme(matched);
                            if (polaroidFinish === 'none') {
                              onChangePolaroidFinish('classic');
                            }
                          }}
                          style={{ backgroundColor: sw.hex }}
                          className={`w-6 h-6 rounded-full border transition-transform cursor-pointer ${
                            active
                              ? 'scale-110 ring-2 ring-[#C84B63] border-black/25'
                              : 'border-black/15 hover:scale-105'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>
              </div>

                <div className="space-y-4 pt-3 border-t border-[#E8C5CC]">
                  <div>
                    <label className="block text-sm font-semibold text-[#53363D] mb-2">
                      Photo Slot Cutout Shape
                    </label>
                    <div className="flex items-center gap-1 p-1 bg-[#F5DCE2] rounded-xl overflow-x-auto studio-scroll">
                      {(
                        [
                          { id: 'auto', label: 'Auto' },
                          { id: 'rect', label: 'Rect' },
                          { id: 'heart', label: 'Heart ♥' },
                          { id: 'circle', label: 'Circle' },
                          { id: 'arch', label: 'Arch' },
                        ] as const
                      ).map((shapeOpt) => (
                        <button
                          key={shapeOpt.id}
                          type="button"
                          onClick={() => onChangeSlotShapeOverride(shapeOpt.id)}
                          className={`flex-1 px-2.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            slotShapeOverride === shapeOpt.id
                              ? 'bg-white text-[#C84B63] shadow-xs'
                              : 'text-[#916C75] hover:text-[#53363D]'
                          }`}
                        >
                          {shapeOpt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#53363D] mb-2">
                      Edge Style
                    </label>
                    <div className="flex items-center gap-1 p-1 bg-[#F5DCE2] rounded-xl">
                      {(
                        [
                          { id: 'rounded', label: 'Soft' },
                          { id: 'classic', label: 'Classic' },
                          { id: 'scallop', label: 'Stitched' },
                          { id: 'film', label: 'Film' },
                        ] as const
                      ).map((edge) => (
                        <button
                          key={edge.id}
                          type="button"
                          onClick={() => onSelectCornerStyle(edge.id)}
                          className={`flex-1 px-2 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            cornerStyle === edge.id
                              ? 'bg-white text-[#53363D] shadow-xs'
                              : 'text-[#916C75] hover:text-[#53363D]'
                          }`}
                        >
                          {edge.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {templatesSubTab === 'mood' && (
              <div className="space-y-5">
                <div>
                  <h3 className="text-sm font-semibold text-[#53363D] mb-2.5">
                    One-Click Studio Mood Packs
                  </h3>
                  <div className="grid grid-cols-2 gap-2.5">
                {(
                  [
                    { id: 'coquette-lily', label: 'Coquette Lily', swatch: '#F5DCE2', dot: '#C84B63' },
                    { id: 'polaroid-classic', label: 'Polaroid 600', swatch: '#FAF7F5', dot: '#53363D' },
                    { id: 'sweetheart-locket', label: 'Sweetheart', swatch: '#FFF1F3', dot: '#A93B50' },
                    { id: 'pastel-rainbow', label: 'Pastel Rainbow', swatch: '#FEF3C7', dot: '#38BDF8' },
                    { id: 'angel-core', label: 'Angel Core', swatch: '#F0F9FF', dot: '#F472B6' },
                    { id: 'strawberry-milk', label: 'Berry Milk', swatch: '#F5DCE2', dot: '#FB7185' },
                    { id: 'midnight-35mm', label: 'Midnight 35mm', swatch: '#53363D', dot: '#FDE047' },
                    { id: 'y2k-pop', label: 'Y2K Cyber', swatch: '#E0F2FE', dot: '#2563EB' },
                  ] as const
                ).map((pack) => (
                  <button
                    key={pack.id}
                    type="button"
                    onClick={() => onApplyMoodPack(pack.id)}
                    className="flex items-center gap-2 px-2.5 py-2 rounded-xl border border-[#E8C5CC] bg-[#FFF8EF] hover:border-[#EAB5C1] hover:bg-[#FFF1F3]/60 text-left transition-colors cursor-pointer"
                  >
                    <span
                      className="w-5 h-5 rounded-md border border-black/10 shrink-0 flex items-center justify-center"
                      style={{ backgroundColor: pack.swatch }}
                    >
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: pack.dot }}
                      />
                    </span>
                    <span className="text-xs font-medium text-[#53363D] truncate">
                      {pack.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

                  <div className="pt-4 border-t border-[#E8C5CC]">
                    <label className="block text-sm font-semibold text-[#53363D] mb-2">
                      Stamps &amp; Frame Numbers
                    </label>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={onToggleShowDate}
                        className={`flex-1 px-3 py-2 rounded-xl border text-xs font-medium transition-colors text-center whitespace-nowrap cursor-pointer ${
                          showDate
                            ? 'border-[#C84B63]/35 bg-[#FFF8EF] text-[#C84B63]'
                            : 'border-[#E8C5CC] bg-white text-[#916C75]'
                        }`}
                      >
                        {showDate ? 'Date On' : 'Date Off'}
                      </button>
                      <button
                        type="button"
                        onClick={onToggleShowFrameNumbers}
                        className={`flex-1 px-3 py-2 rounded-xl border text-xs font-medium transition-colors text-center whitespace-nowrap cursor-pointer ${
                          showFrameNumbers
                            ? 'border-[#C84B63]/35 bg-[#FFF8EF] text-[#C84B63]'
                            : 'border-[#E8C5CC] bg-white text-[#916C75]'
                        }`}
                      >
                        {showFrameNumbers ? '01 ♥ On' : '01 ♥ Off'}
                      </button>
                    </div>
                    {showDate && (
                      <div className="flex items-center gap-1 p-1 bg-[#F5DCE2] rounded-xl mt-2.5">
                        {(
                          [
                            { id: 'full', label: 'Full Date' },
                            { id: 'dots', label: '26·12·10' },
                            { id: 'brand', label: 'Studio Tag' },
                          ] as const
                        ).map((fmt) => (
                          <button
                            key={fmt.id}
                            type="button"
                            onClick={() => onChangeDateFormat(fmt.id)}
                            className={`flex-1 px-2 py-1.5 text-[11px] font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              dateFormat === fmt.id
                                ? 'bg-white text-[#C84B63] shadow-xs'
                                : 'text-[#916C75] hover:text-[#53363D]'
                            }`}
                          >
                            {fmt.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <label htmlFor="strip-caption-input" className="text-sm font-semibold text-[#53363D]">
                  Strip Footer Note
                </label>
                <div className="flex items-center gap-1">
                  {(['serif', 'display', 'mono'] as const).map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => onChangeCaptionFont(f)}
                      className={`px-2 py-1 text-[11px] rounded-md transition-colors cursor-pointer ${
                        captionFont === f
                          ? 'bg-[#53363D] text-white'
                          : 'bg-[#F5DCE2] text-[#916C75] hover:text-[#53363D]'
                      }`}
                    >
                      {f === 'serif' ? 'Serif' : f === 'display' ? 'Script' : 'Mono'}
                    </button>
                  ))}
                </div>
              </div>
              <input
                id="strip-caption-input"
                type="text"
                maxLength={36}
                value={caption}
                onChange={(e) => onChangeCaption(e.target.value)}
                placeholder="Write a cute caption (e.g., Sunday Coffee ♥)"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8C5CC] bg-[#FFF8EF] text-sm text-[#53363D] focus:outline-none focus:border-[#C84B63]"
              />
              <div className="flex flex-wrap items-center gap-1.5 mt-2">
                {[
                  'Sweetest Day ♥',
                  'Besties Forever ♡',
                  'Main Character ★',
                  'Core Memory ✿',
                  'Purikura Club',
                  'Soft Pastel Era',
                ].map((presetCap) => (
                  <button
                    key={presetCap}
                    type="button"
                    onClick={() => onChangeCaption(presetCap)}
                    className={`px-2 py-1 rounded-lg border text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      caption === presetCap
                        ? 'bg-[#FFF1F3] border-[#EAB5C1] text-[#A93B50]'
                        : 'bg-[#FFF8EF] border-[#E8C5CC] text-[#916C75] hover:text-[#53363D]'
                    }`}
                  >
                    {presetCap}
                  </button>
                ))}
              </div>
              </div>
              </div>
            )}
          </div>
        )}

        {/* FILTERS TAB (108 Filters) */}
        {activeTab === 'filters' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-semibold text-[#53363D]">
                  Film & Pastel Filters
                </h3>
                <p className="text-xs text-[#916C75]">
                  Live preview on your photos and printed strip
                </p>
              </div>
              <div className="relative w-full sm:w-44">
                <Search className="w-3.5 h-3.5 text-[#916C75] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={filterSearch}
                  onChange={(e) => setFilterSearch(e.target.value)}
                  placeholder="Search filters…"
                  className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-[#E8C5CC] bg-[#FFF8EF] text-xs text-[#53363D] focus:outline-none focus:border-[#C84B63]"
                />
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#FFF8EF] border border-[#E8C5CC] space-y-3">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <label htmlFor="design-soft-glow" className="text-xs font-semibold text-[#53363D] block">
                    Soft Skin Glow
                  </label>
                  <span className="text-[11px] text-[#916C75]">
                    Rose-lit studio bloom
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <input
                    id="design-soft-glow"
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={softGlow}
                    onChange={(e) => onChangeSoftGlow(parseInt(e.target.value, 10))}
                    className="w-28 accent-[#C84B63] cursor-pointer"
                  />
                  <span className="text-xs font-mono text-[#53363D] tabular-nums w-9 text-right">
                    {softGlow}%
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 pt-2.5 border-t border-[#E8C5CC]">
                <div>
                  <label htmlFor="design-vignette" className="text-xs font-semibold text-[#53363D] block">
                    Soft Vignette
                  </label>
                  <span className="text-[11px] text-[#916C75]">
                    Gentle lens corner shading
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <input
                    id="design-vignette"
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={vignette}
                    onChange={(e) => onChangeVignette(parseInt(e.target.value, 10))}
                    className="w-28 accent-[#C84B63] cursor-pointer"
                  />
                  <span className="text-xs font-mono text-[#53363D] tabular-nums w-9 text-right">
                    {vignette}%
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2.5 border-t border-[#E8C5CC]">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-semibold text-[#53363D] block">
                      35mm Grain
                    </span>
                    <span className="text-[11px] text-[#916C75]">
                      Analog texture
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={onToggleFilmGrain}
                    className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      filmGrain
                        ? 'bg-[#FFF1F3] border-[#EAB5C1] text-[#A93B50]'
                        : 'bg-white border-[#E8C5CC] text-[#916C75] hover:text-[#53363D]'
                    }`}
                  >
                    {filmGrain ? 'On' : 'Off'}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2 sm:border-l sm:border-[#E8C5CC] sm:pl-3">
                  <div>
                    <span className="text-xs font-semibold text-[#53363D] block">
                      Light Leak
                    </span>
                    <span className="text-[11px] text-[#916C75]">
                      Pastel flare
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={onToggleLightLeak}
                    className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      lightLeak
                        ? 'bg-[#FFF1F3] border-[#EAB5C1] text-[#A93B50]'
                        : 'bg-white border-[#E8C5CC] text-[#916C75] hover:text-[#53363D]'
                    }`}
                  >
                    {lightLeak ? 'On' : 'Off'}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2 sm:border-l sm:border-[#E8C5CC] sm:pl-3">
                  <div>
                    <span className="text-xs font-semibold text-[#53363D] block">
                      Sparkle Dust
                    </span>
                    <span className="text-[11px] text-[#916C75]">
                      Starry shimmer
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={onToggleSparkleDust}
                    className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      sparkleDust
                        ? 'bg-[#FFF1F3] border-[#EAB5C1] text-[#A93B50]'
                        : 'bg-white border-[#E8C5CC] text-[#916C75] hover:text-[#53363D]'
                    }`}
                  >
                    {sparkleDust ? 'On' : 'Off'}
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1 p-1 bg-[#F5DCE2] rounded-lg overflow-x-auto studio-scroll">
              {FILTER_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setFilterCat(cat.id)}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    filterCat === cat.id
                      ? 'bg-white text-[#53363D] shadow-xs'
                      : 'text-[#916C75] hover:text-[#53363D]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 max-h-[420px] overflow-y-auto pr-1 studio-scroll">
              {filteredFilters.map((item) => {
                const active = filter.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectFilter(item)}
                    className={`group rounded-xl border overflow-hidden text-left transition-all cursor-pointer ${
                      active
                        ? 'border-[#C84B63] ring-2 ring-[#C84B63]/15'
                        : 'border-[#E8C5CC] hover:border-[#D8B0B8]'
                    }`}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5DCE2]">
                      {samplePhoto ? (
                        <>
                          <img
                            src={samplePhoto}
                            alt={item.name}
                            decoding="async"
                            className="w-full h-full object-cover"
                            style={{
                              filter:
                                item.cssFilter === 'none' ? undefined : item.cssFilter,
                            }}
                          />
                          {item.tintColor && (
                            <div
                              className="pointer-events-none absolute inset-0"
                              style={{
                                backgroundColor: item.tintColor,
                                opacity: item.tintOpacity ?? 0.25,
                                mixBlendMode:
                                  (item.tintBlend as React.CSSProperties['mixBlendMode']) ||
                                  'soft-light',
                              }}
                            />
                          )}
                        </>
                      ) : (
                        <div
                          className="w-full h-full"
                          style={{ background: item.previewBg }}
                        />
                      )}
                    </div>
                    <div className="px-2.5 py-2 bg-white">
                      <span
                        className={`text-xs font-medium block truncate ${
                          active ? 'text-[#A93B50]' : 'text-[#53363D]'
                        }`}
                      >
                        {item.name}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* BACKGROUNDS TAB (108 Photo Backdrops + 108 Strip Paper Backgrounds) */}
        {activeTab === 'backgrounds' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1 p-1 bg-[#F5DCE2] rounded-lg">
                <button
                  type="button"
                  onClick={() => setBgSubMode('photo')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    bgSubMode === 'photo'
                      ? 'bg-white text-[#53363D] shadow-xs'
                      : 'text-[#916C75] hover:text-[#53363D]'
                  }`}
                >
                  Photo Backdrop
                </button>
                <button
                  type="button"
                  onClick={() => setBgSubMode('paper')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    bgSubMode === 'paper'
                      ? 'bg-white text-[#53363D] shadow-xs'
                      : 'text-[#916C75] hover:text-[#53363D]'
                  }`}
                >
                  Strip Paper
                </button>
              </div>

              <div className="relative w-full sm:w-44">
                <Search className="w-3.5 h-3.5 text-[#916C75] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={bgSubMode === 'photo' ? bgSearch : paperSearch}
                  onChange={(e) =>
                    bgSubMode === 'photo'
                      ? setBgSearch(e.target.value)
                      : setPaperSearch(e.target.value)
                  }
                  placeholder={
                    bgSubMode === 'photo' ? 'Search backdrops…' : 'Search strip paper…'
                  }
                  className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-[#E8C5CC] bg-[#FFF8EF] text-xs text-[#53363D] focus:outline-none focus:border-[#C84B63]"
                />
              </div>
            </div>

            {bgSubMode === 'photo' ? (
              <>
                <div className="p-3 rounded-xl bg-[#FFF8EF] border border-[#E8C5CC] space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#E8C5CC]">
                    <span className="text-xs font-semibold text-[#53363D]">
                      Apply Backdrop To
                    </span>
                    <div className="flex items-center gap-1 p-0.5 bg-[#F5DCE2] rounded-lg">
                      {(
                        [
                          { id: 'both', label: 'Strip & Photos' },
                          { id: 'photos', label: 'Photos Only' },
                          { id: 'strip', label: 'Strip Only' },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => onChangeBgApplyTarget(opt.id)}
                          className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            bgApplyTarget === opt.id
                              ? 'bg-white text-[#A93B50] shadow-xs'
                              : 'text-[#916C75] hover:text-[#53363D]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#53363D]">
                      Photograph Cutout Frame
                    </span>
                    {bgShape !== 'none' && (
                      <button
                        type="button"
                        onClick={() => onSelectBgShape('none')}
                        className="text-[11px] font-medium text-[#A93B50] hover:underline cursor-pointer"
                      >
                        Reset to Full Photo
                      </button>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {BG_SHAPES.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => onSelectBgShape(s.id)}
                        className={`px-2.5 py-1 text-[11px] font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          bgShape === s.id
                            ? 'bg-[#FFF1F3] border-[#EAB5C1] text-[#A93B50]'
                            : 'bg-white border-[#E8C5CC] text-[#916C75] hover:text-[#53363D]'
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-1 p-1 bg-[#F5DCE2] rounded-lg overflow-x-auto studio-scroll">
                  {BG_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setBgCat(cat.id)}
                      className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        bgCat === cat.id
                          ? 'bg-white text-[#53363D] shadow-xs'
                          : 'text-[#916C75] hover:text-[#53363D]'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 max-h-[380px] overflow-y-auto pr-1 studio-scroll">
                  {filteredBackgrounds.map((item) => {
                    const active =
                      photoBg?.id === item.id &&
                      (bgShape !== 'none' || bgApplyTarget !== 'photos');
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          onSelectPhotoBg(item);
                          if (bgApplyTarget !== 'strip' && bgShape === 'none') {
                            onSelectBgShape('arch');
                          }
                        }}
                        className={`group rounded-xl border overflow-hidden text-left transition-all cursor-pointer ${
                          active
                            ? 'border-[#C84B63] ring-2 ring-[#C84B63]/15'
                            : 'border-[#E8C5CC] hover:border-[#D8B0B8]'
                        }`}
                      >
                        <div
                          className="relative aspect-[4/3] w-full overflow-hidden"
                          style={{ background: getPhotoBackgroundCss(item) }}
                        >
                          <PatternSvgLayer
                            width={200}
                            height={150}
                            patternType={item.patternType}
                            patternColor={item.patternColor}
                            accentColor={item.accentColor}
                          />
                        </div>
                        <div className="px-2 py-1.5 bg-white">
                          <span
                            className={`text-[11px] font-medium block truncate ${
                              active ? 'text-[#A93B50]' : 'text-[#53363D]'
                            }`}
                          >
                            {item.name}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </>
            ) : (
              <div className="space-y-2.5">
                <p className="text-xs text-[#916C75]">
                  Textured strip papers (lilies, bows, lace, gingham, pearls)
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 max-h-[420px] overflow-y-auto pr-1 studio-scroll">
                  {filteredPaperThemes.map((item) => {
                    const active = theme.id === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onSelectTheme(item)}
                        className={`flex flex-col items-start gap-1.5 p-2 rounded-xl border text-left transition-all cursor-pointer ${
                          active
                            ? 'border-[#C84B63] ring-2 ring-[#C84B63]/15'
                            : 'border-[#E8C5CC] hover:border-[#D8B0B8]'
                        }`}
                      >
                        <span
                          className="relative overflow-hidden w-full h-9 rounded-md border border-black/10 block"
                          style={{ backgroundColor: item.bgColor }}
                        >
                          <PatternSvgLayer
                            width={180}
                            height={80}
                            patternType={item.patternType}
                            patternColor={item.patternColor}
                            accentColor={item.textColor}
                          />
                        </span>
                        <span className="text-[11px] font-medium text-[#53363D] truncate w-full">
                          {item.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* STICKERS TAB */}
        {activeTab === 'stickers' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-[#53363D]">
                Die-Cut Stickers
              </h3>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-44">
                  <Search className="w-3.5 h-3.5 text-[#916C75] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={stickerSearch}
                    onChange={(e) => {
                      setStickerSearch(e.target.value);
                      setStickerLimit(60);
                    }}
                    placeholder="Search stickers…"
                    className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-[#E8C5CC] bg-[#FFF8EF] text-xs text-[#53363D] focus:outline-none focus:border-[#C84B63]"
                  />
                </div>
                <button
                  type="button"
                  onClick={onAutoDecorate}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FFF1F3] border border-[#EAB5C1] text-xs font-semibold text-[#A93B50] hover:bg-[#F5DCE2] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Wand2 className="w-3.5 h-3.5" />
                  Auto-Decorate
                </button>
                <button
                  type="button"
                  onClick={onClearStickers}
                  className="text-xs font-medium text-[#916C75] hover:text-[#A93B50] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Clear All
                </button>
              </div>
            </div>

            <div className="flex items-center gap-1 p-1 bg-[#F5DCE2] rounded-lg overflow-x-auto studio-scroll">
              {STICKER_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setStickerCat(cat.id);
                    setStickerLimit(60);
                  }}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    stickerCat === cat.id
                      ? 'bg-white text-[#53363D] shadow-xs'
                      : 'text-[#916C75] hover:text-[#53363D]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-4 gap-2.5 max-h-[380px] overflow-y-auto pr-1 studio-scroll">
              {filteredStickers.slice(0, stickerLimit).map((stk) => (
                <button
                  key={stk.id}
                  type="button"
                  onClick={() => onAddSticker(stk)}
                  className="flex flex-col items-center justify-center gap-1.5 p-2 rounded-xl border border-[#E8C5CC] bg-[#FFF8EF] hover:bg-[#FFF1F3] hover:border-[#EAB5C1] transition-colors cursor-pointer"
                >
                  <div className="w-10 h-10 flex items-center justify-center">
                    <StickerSvg sticker={stk} className="max-w-full max-h-full" />
                  </div>
                  <span className="text-[11px] font-medium text-[#916C75] truncate w-full text-center">
                    {stk.label}
                  </span>
                </button>
              ))}
            </div>

            {filteredStickers.length > stickerLimit && (
              <button
                type="button"
                onClick={() => setStickerLimit((n) => n + 80)}
                className="w-full py-2.5 rounded-xl border border-[#E8C5CC] bg-[#FFF8EF] hover:bg-[#FFF1F3] hover:border-[#EAB5C1] text-xs font-semibold text-[#53363D] transition-colors cursor-pointer"
              >
                Load More Stickers
              </button>
            )}

            {selectedSticker && (
              <div className="p-4 rounded-xl bg-[#FFF8EF] border border-[#E8C5CC] space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#53363D]">
                    Selected Sticker
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateSticker(selectedSticker.uid, {
                          flipX: !selectedSticker.flipX,
                        })
                      }
                      className={`inline-flex items-center gap-1 px-2 py-1 rounded-md border text-[11px] font-medium cursor-pointer ${
                        selectedSticker.flipX
                          ? 'bg-[#FFF1F3] border-[#EAB5C1] text-[#A93B50]'
                          : 'bg-white border-[#E8C5CC] text-[#53363D]'
                      }`}
                    >
                      <FlipHorizontal2 className="w-3 h-3" />
                      Flip
                    </button>
                    <button
                      type="button"
                      onClick={() => onDuplicateSticker(selectedSticker)}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-[#E8C5CC] bg-white text-[11px] font-medium text-[#53363D] hover:bg-[#F5DCE2] cursor-pointer"
                    >
                      <Copy className="w-3 h-3" />
                      Duplicate
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveSticker(selectedSticker.uid)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#A93B50] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Delete
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] text-[#916C75] block mb-1">
                      Size
                    </label>
                    <input
                      type="range"
                      min={0.08}
                      max={0.42}
                      step={0.01}
                      value={selectedSticker.scale}
                      onChange={(e) =>
                        onUpdateSticker(selectedSticker.uid, {
                          scale: parseFloat(e.target.value),
                        })
                      }
                      className="w-full accent-[#C84B63]"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] text-[#916C75] block mb-1 tabular-nums">
                      Tilt ({selectedSticker.rotation}°)
                    </label>
                    <input
                      type="range"
                      min={-180}
                      max={180}
                      step={2}
                      value={selectedSticker.rotation}
                      onChange={(e) =>
                        onUpdateSticker(selectedSticker.uid, {
                          rotation: parseInt(e.target.value, 10),
                        })
                      }
                      className="w-full accent-[#C84B63]"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* DOODLE TAB */}
        {activeTab === 'doodle' && (
          <div className="space-y-5">
            <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#FFF1F3] border border-[#EAB5C1]">
              <div>
                <div className="text-sm font-semibold text-[#9F1239]">
                  {isDrawingMode ? 'Freehand Pen Active' : 'Pen Paused'}
                </div>
                <div className="text-xs text-[#A93B50]">
                  {isDrawingMode
                    ? 'Draw hearts, stars, or signatures directly on your strip'
                    : 'Turn pen on to sketch over your photos'}
                </div>
              </div>
              <button
                type="button"
                onClick={() => onToggleDrawingMode(!isDrawingMode)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isDrawingMode
                    ? 'bg-[#C84B63] text-white'
                    : 'bg-white text-[#53363D] border border-[#E8C5CC]'
                }`}
              >
                {isDrawingMode ? 'Drawing On' : 'Start Drawing'}
              </button>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-[#53363D] mb-2.5">
                Ink Color
              </h4>
              <div className="flex flex-wrap items-center gap-2.5">
                {DOODLE_COLORS.map((col) => {
                  const active = brushColor === col.hex;
                  return (
                    <button
                      key={col.id}
                      type="button"
                      onClick={() => onChangeBrushColor(col.hex)}
                      title={col.label}
                      aria-label={col.label}
                      style={{ backgroundColor: col.hex }}
                      className={`w-8 h-8 rounded-full border transition-transform cursor-pointer ${
                        active
                          ? 'scale-110 ring-2 ring-[#C84B63] ring-offset-2 border-black/20'
                          : 'border-black/15 hover:scale-105'
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-[#53363D] mb-2.5">
                Brush Thickness
              </h4>
              <div className="flex items-center gap-1 p-1 bg-[#F5DCE2] rounded-lg">
                {[
                  { label: 'Fine', ratio: 0.006 },
                  { label: 'Medium', ratio: 0.012 },
                  { label: 'Marker', ratio: 0.022 },
                ].map((sz) => (
                  <button
                    key={sz.label}
                    type="button"
                    onClick={() => onChangeBrushWidthRatio(sz.ratio)}
                    className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                      Math.abs(brushWidthRatio - sz.ratio) < 0.002
                        ? 'bg-white text-[#53363D] shadow-xs'
                        : 'text-[#916C75] hover:text-[#53363D]'
                    }`}
                  >
                    {sz.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2.5 pt-2 border-t border-[#E8C5CC]">
              <button
                type="button"
                onClick={onUndoDoodle}
                disabled={doodleCount === 0}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-[#E8C5CC] bg-white text-xs font-medium text-[#53363D] hover:bg-[#F5DCE2] disabled:opacity-40 cursor-pointer"
              >
                <Undo2 className="w-3.5 h-3.5" />
                Undo Stroke
              </button>
              <button
                type="button"
                onClick={onClearDoodles}
                disabled={doodleCount === 0}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-[#E8C5CC] bg-white text-xs font-medium text-[#A93B50] hover:bg-[#FFF1F3] disabled:opacity-40 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear Doodles
              </button>
            </div>
          </div>
        )}

        {/* TEXT TAB */}
        {activeTab === 'text' && (
          <div className="space-y-5">
            <form onSubmit={handleCreateText} className="space-y-3">
              <label
                htmlFor="floating-text-input"
                className="block text-sm font-semibold text-[#53363D]"
              >
                Add Floating Label
              </label>
              <div className="flex gap-2">
                <input
                  id="floating-text-input"
                  type="text"
                  maxLength={28}
                  value={newTextInput}
                  onChange={(e) => setNewTextInput(e.target.value)}
                  placeholder="e.g., Tokyo 2026 ♥"
                  className="flex-1 px-3.5 py-2.5 rounded-xl border border-[#E8C5CC] bg-[#FFF8EF] text-sm text-[#53363D] focus:outline-none focus:border-[#C84B63]"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#C84B63] text-white text-sm font-medium hover:bg-[#A93B50] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Add
                </button>
              </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <div className="flex items-center gap-1.5">
                    {DOODLE_COLORS.slice(0, 6).map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setNewTextColor(c.hex)}
                        style={{ backgroundColor: c.hex }}
                        aria-label={c.label}
                        className={`w-6 h-6 rounded-full border cursor-pointer ${
                          newTextColor === c.hex
                            ? 'ring-2 ring-[#C84B63] ring-offset-1 border-black/20'
                            : 'border-black/15'
                        }`}
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-1 p-1 bg-[#F5DCE2] rounded-lg">
                    {(['display', 'serif', 'mono'] as const).map((f) => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setNewTextFont(f)}
                        className={`px-2 py-1 text-xs font-medium rounded-md cursor-pointer ${
                          newTextFont === f
                            ? 'bg-white text-[#53363D] shadow-xs'
                            : 'text-[#916C75]'
                        }`}
                      >
                        {f === 'display' ? 'Script' : f === 'serif' ? 'Serif' : 'Mono'}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1 p-1 bg-[#F5DCE2] rounded-lg">
                    {(
                      [
                        { id: 'outline', label: 'Outline' },
                        { id: 'pill', label: 'Pill' },
                        { id: 'cream', label: 'Tag' },
                      ] as const
                    ).map((b) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => setNewTextBadge(b.id)}
                        className={`px-2 py-1 text-xs font-medium rounded-md cursor-pointer ${
                          newTextBadge === b.id
                            ? 'bg-white text-[#A93B50] shadow-xs'
                            : 'text-[#916C75]'
                        }`}
                      >
                        {b.label}
                      </button>
                    ))}
                  </div>
                </div>
              </form>

              <div>
                <h4 className="text-xs font-semibold text-[#53363D] mb-2">
                  Quick Stamps & Kaomoji
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    '♡ besties ♡',
                    'xoxo ♥',
                    'purikura ★',
                    'main character',
                    'sweetest day',
                    '(｡•̀ᴗ-)✧',
                    'angel energy',
                    '(*˘︶˘*).｡.:*♡',
                  ].map((stamp) => (
                    <button
                      key={stamp}
                      type="button"
                      onClick={() =>
                        onAddTextOverlay(stamp, newTextColor, newTextFont, newTextBadge)
                      }
                      className="px-2.5 py-1 rounded-lg border border-[#E8C5CC] bg-[#FFF8EF] hover:bg-[#FFF1F3] hover:border-[#EAB5C1] text-xs font-medium text-[#53363D] transition-colors cursor-pointer"
                    >
                      {stamp}
                    </button>
                  ))}
                </div>
              </div>

              {selectedText && (
                <div className="p-4 rounded-xl bg-[#FFF8EF] border border-[#E8C5CC] space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#53363D]">
                      Edit Selected Text
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onDuplicateText(selectedText)}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-[#E8C5CC] bg-white text-[11px] font-medium text-[#53363D] hover:bg-[#F5DCE2] cursor-pointer"
                      >
                        <Copy className="w-3 h-3" />
                        Duplicate
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveText(selectedText.uid)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#A93B50] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Delete
                      </button>
                    </div>
                  </div>
                  <input
                    type="text"
                    maxLength={28}
                    value={selectedText.text}
                    onChange={(e) =>
                      onUpdateText(selectedText.uid, { text: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#E8C5CC] bg-white text-sm text-[#53363D]"
                  />
                  <div className="flex items-center gap-1 p-1 bg-[#F5DCE2] rounded-lg">
                    {(
                      [
                        { id: 'outline', label: 'Outline' },
                        { id: 'pill', label: 'Sticker Pill' },
                        { id: 'cream', label: 'Cream Tag' },
                      ] as const
                    ).map((b) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() =>
                          onUpdateText(selectedText.uid, { badgeStyle: b.id })
                        }
                        className={`flex-1 py-1 text-xs font-medium rounded-md cursor-pointer ${
                          (selectedText.badgeStyle ?? 'outline') === b.id
                            ? 'bg-white text-[#A93B50] shadow-xs'
                            : 'text-[#916C75]'
                        }`}
                      >
                        {b.label}
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[11px] text-[#916C75] block mb-1">
                        Size
                      </label>
                      <input
                        type="range"
                        min={0.04}
                        max={0.12}
                        step={0.005}
                        value={selectedText.sizeRatio}
                        onChange={(e) =>
                          onUpdateText(selectedText.uid, {
                            sizeRatio: parseFloat(e.target.value),
                          })
                        }
                        className="w-full accent-[#C84B63]"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] text-[#916C75] block mb-1 tabular-nums">
                        Tilt ({selectedText.rotation}°)
                      </label>
                      <input
                        type="range"
                        min={-90}
                        max={90}
                        step={2}
                        value={selectedText.rotation}
                        onChange={(e) =>
                          onUpdateText(selectedText.uid, {
                            rotation: parseInt(e.target.value, 10),
                          })
                        }
                        className="w-full accent-[#C84B63]"
                      />
                    </div>
                  </div>
                </div>
              )}
          </div>
        )}
      </div>
    </div>
  );
};
