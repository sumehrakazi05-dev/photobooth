export type StudioMode = 'capture' | 'design' | 'gallery';

export type DesignTab =
  | 'templates'
  | 'filters'
  | 'backgrounds'
  | 'stickers'
  | 'doodle'
  | 'text';

export type FrameCornerStyle = 'rounded' | 'classic' | 'scallop' | 'film';

export type CaptionFontStyle = 'serif' | 'display' | 'mono';

export type DateStampFormat = 'full' | 'dots' | 'brand';

export type FilterCategory =
  | 'pastel'
  | 'fruit'
  | 'film'
  | 'dreamy'
  | 'pop'
  | 'mono';

export type TemplateCategory =
  | '4-strip'
  | 'grid-2x2'
  | 'trio'
  | 'duo'
  | 'single'
  | 'collage'
  | 'heart'
  | 'polaroid';

export type PolaroidFinish = 'none' | 'classic' | 'glossy' | 'vintage';

export type StickerCategory =
  | 'animals'
  | 'sweets'
  | 'hearts'
  | 'sky'
  | 'fashion'
  | 'stamps';

export type PatternType =
  | 'none'
  | 'gingham'
  | 'polka'
  | 'check'
  | 'stripe'
  | 'diagonal'
  | 'hearts'
  | 'stars'
  | 'grid'
  | 'confetti'
  | 'lilies'
  | 'bows'
  | 'pearls'
  | 'curtain'
  | 'bokeh'
  | 'clouds'
  | 'lace';

export type BackgroundCategory =
  | 'coquette'
  | 'floral'
  | 'studio'
  | 'dreamy'
  | 'retro'
  | 'editorial';

export type PhotoMaskShape =
  | 'none'
  | 'halo'
  | 'arch'
  | 'oval'
  | 'heart'
  | 'curtain'
  | 'polaroid-mat';

export type BackgroundApplyTarget = 'both' | 'photos' | 'strip';

export interface PhotoBackground {
  id: string;
  name: string;
  category: BackgroundCategory;
  baseColor: string;
  gradientColors?: [string, string];
  gradientAngle?: number;
  patternType: PatternType;
  patternColor: string;
  accentColor: string;
}

export type CameraLensId =
  | 'clean'
  | 'coquette-bow'
  | 'lily-crown'
  | 'butterfly-glow'
  | 'bunny-ears'
  | 'heart-blush'
  | 'bear-ears'
  | 'sparkle-halo'
  | 'berry-frame'
  | 'retro-cam'
  | 'kitty-whiskers'
  | 'angel-halo'
  | 'cherry-blush'
  | 'rainbow-cloud';

export type PoseMode = 'solo' | 'duo';

export interface PoseGuideItem {
  id: string;
  mode: PoseMode;
  title: string;
  tip: string;
  svgInner: string;
}

export interface CameraLens {
  id: CameraLensId;
  name: string;
  accentColor: string;
}

export interface PhotoSlotRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface BoothTemplate {
  id: string;
  name: string;
  subtitle: string;
  category: TemplateCategory;
  slotCount: number;
  canvasWidth: number;
  canvasHeight: number;
  slots: PhotoSlotRect[];
  footerY: number;
  defaultThemeId: string;
  defaultCornerStyle: FrameCornerStyle;
  slotShape?: 'rect' | 'heart';
  defaultCaptionFont?: CaptionFontStyle;
  defaultCaption?: string;
}

export interface FrameTheme {
  id: string;
  name: string;
  bgColor: string;
  gradientColors?: [string, string];
  gradientAngle?: number;
  accentColor?: string;
  patternType: PatternType;
  patternColor: string;
  textColor: string;
  subtleTextColor: string;
  photoBorderColor: string;
}

export interface PhotoFilter {
  id: string;
  name: string;
  category: FilterCategory;
  cssFilter: string;
  tintColor?: string;
  tintBlend?: GlobalCompositeOperation;
  tintOpacity?: number;
  previewBg: string;
}

export interface StickerDefinition {
  id: string;
  label: string;
  category: StickerCategory;
  defaultScale: number;
  svgInner: string;
  viewBox: string;
}

export type RingLightColor = 'blush' | 'peach' | 'white' | 'lilac';

export interface PlacedSticker {
  uid: string;
  stickerId: string;
  x: number;
  y: number;
  scale: number;
  rotation: number;
  flipX?: boolean;
}

export interface DoodleStroke {
  uid: string;
  color: string;
  widthRatio: number;
  points: Array<{ x: number; y: number }>;
}

export type SlotShapeOverride = 'auto' | 'rect' | 'heart' | 'circle' | 'arch';

export type TextBadgeStyle = 'outline' | 'pill' | 'cream';

export interface TextOverlay {
  uid: string;
  text: string;
  x: number;
  y: number;
  color: string;
  fontStyle: CaptionFontStyle;
  sizeRatio: number;
  rotation: number;
  badgeStyle?: TextBadgeStyle;
}

export type WashiTapeStyle =
  | 'pink-gingham'
  | 'sakura-hearts'
  | 'blush-stripes'
  | 'pearl-lace'
  | 'strawberry-dots';

export type JournalPaperStyle =
  | 'blush-lined'
  | 'pink-grid'
  | 'sakura-dots'
  | 'cream-diary';

export interface SavedStrip {
  id: string;
  dataUrl: string;
  createdAt: string;
  templateName: string;
  caption: string;
  journalNote?: string;
  moodTag?: string;
  washiStyle?: WashiTapeStyle;
  paperStyle?: JournalPaperStyle;
  pageTilt?: number;
  favorite?: boolean;
}

export interface DemoShotAsset {
  src: string;
  label: string;
  crop: {
    sx: number;
    sy: number;
    sw: number;
    sh: number;
  };
}
