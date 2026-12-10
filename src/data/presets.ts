import { CameraLens, DemoShotAsset } from '../types/photobooth';

export { PHOTO_FILTERS } from './filters';
export { BOOTH_TEMPLATES, FRAME_THEMES } from './templates';
export { STICKER_LIBRARY } from './stickers';
export { POSE_GUIDES } from './poses';
export { PHOTO_BACKGROUNDS, photoBgToFrameTheme } from './backgrounds';

export const CAMERA_LENSES: CameraLens[] = [
  { id: 'clean', name: 'Original', accentColor: '#E8DFD8' },
  { id: 'coquette-bow', name: 'Satin Bows', accentColor: '#F43F5E' },
  { id: 'lily-crown', name: 'Lily Halo', accentColor: '#F9A8D4' },
  { id: 'butterfly-glow', name: 'Butterflies', accentColor: '#C4B5FD' },
  { id: 'bunny-ears', name: 'Bunny', accentColor: '#F9A8D4' },
  { id: 'kitty-whiskers', name: 'Kitty', accentColor: '#FDA4AF' },
  { id: 'angel-halo', name: 'Angel', accentColor: '#FDE68A' },
  { id: 'heart-blush', name: 'Heart Blush', accentColor: '#FB7185' },
  { id: 'cherry-blush', name: 'Cherries', accentColor: '#E11D48' },
  { id: 'rainbow-cloud', name: 'Rainbow', accentColor: '#7DD3FC' },
  { id: 'bear-ears', name: 'Mochi Bear', accentColor: '#FDBA74' },
  { id: 'sparkle-halo', name: 'Star Halo', accentColor: '#FCD34D' },
  { id: 'berry-frame', name: 'Berry Pop', accentColor: '#F43F5E' },
  { id: 'retro-cam', name: '2000s Cam', accentColor: '#60A5FA' },
];

export const DOODLE_COLORS = [
  { id: 'berry', label: 'Berry Rose', hex: '#E11D48' },
  { id: 'blush', label: 'Cotton Pink', hex: '#FB7185' },
  { id: 'butter', label: 'Buttercup', hex: '#F59E0B' },
  { id: 'sky', label: 'Sky Ink', hex: '#3B82F6' },
  { id: 'mint', label: 'Matcha', hex: '#10B981' },
  { id: 'espresso', label: 'Espresso', hex: '#23191B' },
  { id: 'cream', label: 'Cream White', hex: '#FFFDF9' },
];

export const DEMO_SHOT_ASSETS: DemoShotAsset[] = [
  {
    src: '/src/assets/images/demo_booth_pose_1_1796830788913.jpg',
    label: 'Peace Pose',
    crop: { sx: 0.025, sy: 0.055, sw: 0.95, sh: 0.89 },
  },
  {
    src: '/src/assets/images/demo_booth_pose_2_1796830788293.jpg',
    label: 'Heart Cheek',
    crop: { sx: 0.045, sy: 0.055, sw: 0.91, sh: 0.89 },
  },
  {
    src: '/src/assets/images/demo_booth_pose_3_1796830789234.jpg',
    label: 'Pink Shades',
    crop: { sx: 0.03, sy: 0.03, sw: 0.455, sh: 0.455 },
  },
  {
    src: '/src/assets/images/demo_booth_pose_4_1796830789340.jpg',
    label: 'Plush Bunny',
    crop: { sx: 0.088, sy: 0.036, sw: 0.402, sh: 0.452 },
  },
  {
    src: '/src/assets/images/demo_booth_pose_3_1796830789234.jpg',
    label: 'Wink Smile',
    crop: { sx: 0.515, sy: 0.515, sw: 0.455, sh: 0.455 },
  },
  {
    src: '/src/assets/images/demo_booth_pose_4_1796830789340.jpg',
    label: 'Joyful Laugh',
    crop: { sx: 0.512, sy: 0.512, sw: 0.402, sh: 0.452 },
  },
];
