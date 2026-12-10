import {
  BackgroundCategory,
  FrameTheme,
  PatternType,
  PhotoBackground,
} from '../types/photobooth';

interface BgSeed {
  id: string;
  name: string;
  category: BackgroundCategory;
  base: string;
  grad?: [string, string];
  angle?: number;
  pat: PatternType;
  patColor: string;
  accent: string;
}

const SEEDS: BgSeed[] = [
  // 1. COQUETTE & LACE (18)
  { id: 'coq-satin-blush', name: 'Satin Ribbon Blush', category: 'coquette', base: '#FFF0F4', grad: ['#FFF5F8', '#FFD9E5'], angle: 145, pat: 'bows', patColor: '#F472B6', accent: '#E11D48' },
  { id: 'coq-pearl-damask', name: 'Pearl Strand Ivory', category: 'coquette', base: '#FFFDF8', grad: ['#FFFDF9', '#F8EFE6'], angle: 160, pat: 'pearls', patColor: '#FFFDF9', accent: '#E7D8C9' },
  { id: 'coq-lace-cream', name: 'French Lace Cream', category: 'coquette', base: '#FFF8F3', grad: ['#FFFBF8', '#FBEBE2'], angle: 135, pat: 'lace', patColor: '#F4C7D2', accent: '#FFFDF9' },
  { id: 'coq-ballet-tulle', name: 'Ballet Tulle Pink', category: 'coquette', base: '#FCE7F3', grad: ['#FDF2F8', '#FBCFE8'], angle: 150, pat: 'bows', patColor: '#EC4899', accent: '#FFFDF9' },
  { id: 'coq-velvet-rose', name: 'Velvet Rose Curtain', category: 'coquette', base: '#9F1239', grad: ['#BE123C', '#881337'], angle: 180, pat: 'curtain', patColor: '#FB7185', accent: '#FDA4AF' },
  { id: 'coq-silk-ribbon', name: 'Silk Bow Stripes', category: 'coquette', base: '#FFF4F7', grad: ['#FFF6F8', '#FFE4EC'], angle: 90, pat: 'stripe', patColor: '#FBCFE8', accent: '#E11D48' },
  { id: 'coq-cameo-ivory', name: 'Cameo Brooch Mist', category: 'coquette', base: '#FAF5F2', grad: ['#FFFDFB', '#EFE3DD'], angle: 140, pat: 'hearts', patColor: '#F4A3B8', accent: '#FFFDF9' },
  { id: 'coq-rosewater', name: 'Rosewater Satin', category: 'coquette', base: '#FFEFF4', grad: ['#FFF7FA', '#FAD2E0'], angle: 120, pat: 'pearls', patColor: '#FFFDF9', accent: '#F9A8D4' },
  { id: 'coq-pink-toile', name: 'Pink Chiffon Lace', category: 'coquette', base: '#FFF2F6', grad: ['#FFF8FA', '#FDE2EB'], angle: 135, pat: 'lace', patColor: '#F472B6', accent: '#FCE7F3' },
  { id: 'coq-corset-champagne', name: 'Champagne Tulle', category: 'coquette', base: '#FEF7EC', grad: ['#FFFDF7', '#F9E8D2'], angle: 150, pat: 'bows', patColor: '#E5B299', accent: '#C08469' },
  { id: 'coq-swan-mist', name: 'Swan Lake Mist', category: 'coquette', base: '#F4F9FF', grad: ['#FAFCFF', '#E3EEFD'], angle: 145, pat: 'pearls', patColor: '#FFFFFF', accent: '#BFDBFE' },
  { id: 'coq-cherub-cloud', name: 'Cherub Pink Cloud', category: 'coquette', base: '#FFEAF2', grad: ['#FFF4F8', '#FFD6E7'], angle: 170, pat: 'clouds', patColor: '#FFFFFF', accent: '#FDA4AF' },
  { id: 'coq-sugar-plum', name: 'Sugar Plum Silk', category: 'coquette', base: '#F8F0FF', grad: ['#FCF8FF', '#EAD8FC'], angle: 140, pat: 'bows', patColor: '#C084FC', accent: '#9333EA' },
  { id: 'coq-mauve-velvet', name: 'Dusty Mauve Velvet', category: 'coquette', base: '#6D3B47', grad: ['#844A58', '#562D37'], angle: 180, pat: 'curtain', patColor: '#A96D7C', accent: '#FBCFE8' },
  { id: 'coq-strawberry-silk', name: 'Berry Milk Silk', category: 'coquette', base: '#FFF0F3', grad: ['#FFF8FA', '#FFDCE4'], angle: 130, pat: 'hearts', patColor: '#FB7185', accent: '#E11D48' },
  { id: 'coq-diamond-quilt', name: 'Quilted Pearl Blush', category: 'coquette', base: '#FFF3F6', grad: ['#FFF9FA', '#FDE1E9'], angle: 135, pat: 'diagonal', patColor: '#FBCFE8', accent: '#FFFDF9' },
  { id: 'coq-lavender-lace', name: 'Lilac Eyelet Lace', category: 'coquette', base: '#F7F3FF', grad: ['#FBF9FF', '#EAE0FD'], angle: 155, pat: 'lace', patColor: '#C4B5FD', accent: '#FFFDF9' },
  { id: 'coq-cherry-ribbon', name: 'Cherry Satin Bow', category: 'coquette', base: '#FFF1F2', grad: ['#FFF8F9', '#FFE0E5'], angle: 165, pat: 'bows', patColor: '#FB7185', accent: '#BE123C' },

  // 2. LILIES & BOTANICAL (18)
  { id: 'flr-stargazer', name: 'Stargazer Lily Pink', category: 'floral', base: '#FFF2F7', grad: ['#FFF8FB', '#FCE0EB'], angle: 145, pat: 'lilies', patColor: '#FFFDF9', accent: '#F472B6' },
  { id: 'flr-calla-cream', name: 'Calla Lily Cream', category: 'floral', base: '#FFFBF4', grad: ['#FFFDF9', '#F7EFE0'], angle: 160, pat: 'lilies', patColor: '#FFFDF9', accent: '#FACC15' },
  { id: 'flr-valley-mint', name: 'Lily of the Valley', category: 'floral', base: '#F2FCF5', grad: ['#F8FEF9', '#DCF5E4'], angle: 140, pat: 'lilies', patColor: '#FFFFFF', accent: '#34D399' },
  { id: 'flr-water-lily', name: 'Water Lily Pond', category: 'floral', base: '#EFFAF8', grad: ['#F5FCFB', '#D5F0EC'], angle: 155, pat: 'lilies', patColor: '#FBCFE8', accent: '#FDE047' },
  { id: 'flr-sakura-breeze', name: 'Sakura Petal Breeze', category: 'floral', base: '#FFF3F6', grad: ['#FFF9FB', '#FFE2EA'], angle: 135, pat: 'bokeh', patColor: '#FBCFE8', accent: '#FFFDF9' },
  { id: 'flr-peony-garden', name: 'Peony Garden Dawn', category: 'floral', base: '#FFF0F3', grad: ['#FFF7F9', '#FAD4DE'], angle: 150, pat: 'lilies', patColor: '#FDA4AF', accent: '#FFF1F2' },
  { id: 'flr-hydrangea-sky', name: 'Hydrangea Blue Mist', category: 'floral', base: '#F1F7FF', grad: ['#F8FBFF', '#DCEBFF'], angle: 145, pat: 'lilies', patColor: '#FFFFFF', accent: '#60A5FA' },
  { id: 'flr-lavender-field', name: 'Lavender Meadow', category: 'floral', base: '#F6F2FF', grad: ['#FBF9FF', '#E5DCFD'], angle: 160, pat: 'lilies', patColor: '#FFFDF9', accent: '#A78BFA' },
  { id: 'flr-sunlit-daisy', name: 'Sunlit Daisy Field', category: 'floral', base: '#FFFDF0', grad: ['#FFFEF8', '#FEF3C7'], angle: 145, pat: 'lilies', patColor: '#FFFFFF', accent: '#F59E0B' },
  { id: 'flr-sage-herbarium', name: 'Sage Botanical Press', category: 'floral', base: '#F3F8F3', grad: ['#F9FCF9', '#E1EDE1'], angle: 170, pat: 'lace', patColor: '#A7C4A7', accent: '#FFFDF9' },
  { id: 'flr-peach-blossom', name: 'Peach Blossom Tea', category: 'floral', base: '#FFF6F0', grad: ['#FFFAF7', '#FFE2D1'], angle: 140, pat: 'lilies', patColor: '#FFFDF9', accent: '#FB923C' },
  { id: 'flr-rosebud-trellis', name: 'Rosebud Trellis', category: 'floral', base: '#FFF5F7', grad: ['#FFFAFB', '#FCE1E8'], angle: 135, pat: 'grid', patColor: '#F9C5D9', accent: '#E11D48' },
  { id: 'flr-lotus-dawn', name: 'Lotus Rose Dawn', category: 'floral', base: '#FFF4F8', grad: ['#FFE4EE', '#FDF2F8'], angle: 120, pat: 'bokeh', patColor: '#F9A8D4', accent: '#FDE047' },
  { id: 'flr-fern-house', name: 'Fern Conservatory', category: 'floral', base: '#ECF7F0', grad: ['#F4FBF6', '#D4EEDB'], angle: 150, pat: 'lilies', patColor: '#FFFDF9', accent: '#10B981' },
  { id: 'flr-buttercup', name: 'Buttercup Spring', category: 'floral', base: '#FFFBEB', grad: ['#FFFDF5', '#FDE68A'], angle: 145, pat: 'lilies', patColor: '#FFFDF9', accent: '#FBBF24' },
  { id: 'flr-magnolia-mist', name: 'Magnolia Silk', category: 'floral', base: '#FDF8F6', grad: ['#FFFDFC', '#F4E6E1'], angle: 165, pat: 'lilies', patColor: '#FFFDF9', accent: '#F4A3B8' },
  { id: 'flr-orchid-twilight', name: 'Orchid Twilight', category: 'floral', base: '#F9F3FF', grad: ['#FDF9FF', '#EADCF8'], angle: 140, pat: 'lilies', patColor: '#F5D0FE', accent: '#C026D3' },
  { id: 'flr-wildflower-honey', name: 'Wildflower Honey', category: 'floral', base: '#FFF9ED', grad: ['#FFFDF7', '#FDEAC4'], angle: 155, pat: 'bokeh', patColor: '#FCD34D', accent: '#FFFDF9' },

  // 3. STUDIO & CURTAINS (18)
  { id: 'stu-velvet-crimson', name: 'Velvet Booth Red', category: 'studio', base: '#881337', grad: ['#9F1239', '#6C0F2B'], angle: 180, pat: 'curtain', patColor: '#FB7185', accent: '#FFE4E6' },
  { id: 'stu-royal-navy', name: 'Midnight Velvet Drape', category: 'studio', base: '#1E293B', grad: ['#334155', '#0F172A'], angle: 180, pat: 'curtain', patColor: '#64748B', accent: '#E2E8F0' },
  { id: 'stu-ivory-seamless', name: 'Ivory Seamless', category: 'studio', base: '#FAF6F0', grad: ['#FFFDF9', '#F0E7DC'], angle: 160, pat: 'none', patColor: '#E5D8CA', accent: '#FFFDF9' },
  { id: 'stu-apricot-paper', name: 'Warm Apricot Studio', category: 'studio', base: '#FFEDE0', grad: ['#FFF5EE', '#FED7BE'], angle: 145, pat: 'none', patColor: '#FDBA74', accent: '#FFFDF9' },
  { id: 'stu-sage-muslin', name: 'Sage Studio Muslin', category: 'studio', base: '#E7F2EA', grad: ['#F2F8F4', '#D4E6D9'], angle: 155, pat: 'curtain', patColor: '#A7C7B1', accent: '#FFFDF9' },
  { id: 'stu-sky-seamless', name: 'Powder Blue Studio', category: 'studio', base: '#E6F2FF', grad: ['#F2F8FF', '#CFE5FC'], angle: 160, pat: 'none', patColor: '#93C5FD', accent: '#FFFDF9' },
  { id: 'stu-mocha-canvas', name: 'Mocha Velvet Drape', category: 'studio', base: '#4A352F', grad: ['#5E453E', '#362622'], angle: 180, pat: 'curtain', patColor: '#8B6B61', accent: '#EFE6DE' },
  { id: 'stu-lavender-backdrop', name: 'Lilac Photo Drape', category: 'studio', base: '#EFE9FE', grad: ['#F7F4FF', '#DDD0FC'], angle: 150, pat: 'curtain', patColor: '#C4B5FD', accent: '#FFFFFF' },
  { id: 'stu-terracotta', name: 'Terracotta Plaster', category: 'studio', base: '#F5DFD4', grad: ['#FAF0EB', '#EAC3B0'], angle: 145, pat: 'none', patColor: '#D69F87', accent: '#FFFDF9' },
  { id: 'stu-buttercream', name: 'Buttercream Paper', category: 'studio', base: '#FFF8DE', grad: ['#FFFDF0', '#FCEEB8'], angle: 160, pat: 'none', patColor: '#FDE047', accent: '#FFFDF9' },
  { id: 'stu-dusty-rose', name: 'Dusty Rose Drape', category: 'studio', base: '#D89AA8', grad: ['#E8B4C0', '#C47F8F'], angle: 180, pat: 'curtain', patColor: '#F5CED7', accent: '#FFFDF9' },
  { id: 'stu-espresso-dark', name: 'Espresso Darkroom', category: 'studio', base: '#23191B', grad: ['#332629', '#171012'], angle: 180, pat: 'none', patColor: '#4A383C', accent: '#FDA4AF' },
  { id: 'stu-champagne-foil', name: 'Champagne Gold', category: 'studio', base: '#F7EEDB', grad: ['#FCF8EE', '#EAD9B5'], angle: 135, pat: 'bokeh', patColor: '#FDE68A', accent: '#FFFDF9' },
  { id: 'stu-emerald-drape', name: 'Emerald Curtain', category: 'studio', base: '#153E30', grad: ['#1F5744', '#0F2E23'], angle: 180, pat: 'curtain', patColor: '#34D399', accent: '#D1FAE5' },
  { id: 'stu-blush-muslin', name: 'Blush Pink Backdrop', category: 'studio', base: '#FFE6ED', grad: ['#FFF2F6', '#FFD1DF'], angle: 150, pat: 'curtain', patColor: '#F9A8D4', accent: '#FFFDF9' },
  { id: 'stu-pearl-white', name: 'Pearl Gallery White', category: 'studio', base: '#FFFFFF', grad: ['#FFFFFF', '#F3EFEA'], angle: 180, pat: 'none', patColor: '#E8DFD8', accent: '#FFFFFF' },
  { id: 'stu-charcoal-matte', name: 'Charcoal Studio', category: 'studio', base: '#2B2B30', grad: ['#3B3B42', '#1F1F24'], angle: 165, pat: 'none', patColor: '#52525B', accent: '#E4E4E7' },
  { id: 'stu-plum-theater', name: 'Plum Curtain Stage', category: 'studio', base: '#4C1D4B', grad: ['#632762', '#381337'], angle: 180, pat: 'curtain', patColor: '#C084FC', accent: '#F5D0FE' },

  // 4. DREAMY & SKY (18)
  { id: 'drm-cotton-dawn', name: 'Cotton Candy Dawn', category: 'dreamy', base: '#FCE7F3', grad: ['#FBCFE8', '#DBEAFE'], angle: 135, pat: 'clouds', patColor: '#FFFFFF', accent: '#F9A8D4' },
  { id: 'drm-golden-hour', name: 'Golden Hour Haze', category: 'dreamy', base: '#FEF3C7', grad: ['#FDE68A', '#FECDD3'], angle: 145, pat: 'bokeh', patColor: '#FFFBEB', accent: '#FBBF24' },
  { id: 'drm-aurora-mint', name: 'Aurora Mint Sky', category: 'dreamy', base: '#D1FAE5', grad: ['#A7F3D0', '#BFDBFE'], angle: 140, pat: 'stars', patColor: '#FFFFFF', accent: '#FDE047' },
  { id: 'drm-twilight-lilac', name: 'Twilight Lavender', category: 'dreamy', base: '#EDE9FE', grad: ['#DDD6FE', '#FBCFE8'], angle: 150, pat: 'stars', patColor: '#FFFDF9', accent: '#C084FC' },
  { id: 'drm-starry-night', name: 'Starry Velvet Night', category: 'dreamy', base: '#1E1B4B', grad: ['#312E81', '#0F172A'], angle: 160, pat: 'stars', patColor: '#FDE68A', accent: '#FFFFFF' },
  { id: 'drm-pastel-prism', name: 'Pastel Prism Glow', category: 'dreamy', base: '#FFE4E6', grad: ['#FDE68A', '#E0E7FF'], angle: 125, pat: 'bokeh', patColor: '#FFFFFF', accent: '#F9A8D4' },
  { id: 'drm-cloud-nine', name: 'Cloud Nine Blue', category: 'dreamy', base: '#DBEAFE', grad: ['#BFDBFE', '#EFF6FF'], angle: 180, pat: 'clouds', patColor: '#FFFFFF', accent: '#93C5FD' },
  { id: 'drm-peach-sunset', name: 'Peach Rose Sunset', category: 'dreamy', base: '#FED7AA', grad: ['#FDBA74', '#FBCFE8'], angle: 135, pat: 'clouds', patColor: '#FFFDF9', accent: '#FB7185' },
  { id: 'drm-moonbeam', name: 'Moonbeam Silver', category: 'dreamy', base: '#E2E8F0', grad: ['#F1F5F9', '#CBD5E1'], angle: 155, pat: 'stars', patColor: '#FFFFFF', accent: '#FDE047' },
  { id: 'drm-unicorn-mist', name: 'Unicorn Sherbet', category: 'dreamy', base: '#F5D0FE', grad: ['#FBCFE8', '#BAE6FD'], angle: 130, pat: 'stars', patColor: '#FFFFFF', accent: '#FDE68A' },
  { id: 'drm-rose-quartz', name: 'Rose Quartz Aura', category: 'dreamy', base: '#FFE4EC', grad: ['#FFC2D4', '#FFF5F8'], angle: 145, pat: 'bokeh', patColor: '#FFFFFF', accent: '#FDA4AF' },
  { id: 'drm-dewdrop-aqua', name: 'Dewdrop Seafoam', category: 'dreamy', base: '#CCFBF1', grad: ['#99F6E4', '#E0F2FE'], angle: 140, pat: 'bokeh', patColor: '#FFFFFF', accent: '#5EEAD4' },
  { id: 'drm-honey-glow', name: 'Honey Sunlight', category: 'dreamy', base: '#FEF08A', grad: ['#FDE047', '#FFEDD5'], angle: 150, pat: 'bokeh', patColor: '#FFFFFF', accent: '#F59E0B' },
  { id: 'drm-lilac-clouds', name: 'Lilac Daydream', category: 'dreamy', base: '#EDE9FE', grad: ['#DDD6FE', '#F5F3FF'], angle: 170, pat: 'clouds', patColor: '#FFFFFF', accent: '#A78BFA' },
  { id: 'drm-fairy-dust', name: 'Fairy Sparkle Pink', category: 'dreamy', base: '#FCE7F3', grad: ['#F9A8D4', '#FCE7F3'], angle: 160, pat: 'stars', patColor: '#FFFDF9', accent: '#FDE047' },
  { id: 'drm-ocean-foam', name: 'Ocean Foam Breeze', category: 'dreamy', base: '#E0F2FE', grad: ['#BAE6FD', '#D1FAE5'], angle: 135, pat: 'clouds', patColor: '#FFFFFF', accent: '#38BDF8' },
  { id: 'drm-velvet-cosmos', name: 'Midnight Cosmos', category: 'dreamy', base: '#2E1065', grad: ['#4C1D95', '#1E1B4B'], angle: 145, pat: 'bokeh', patColor: '#F9A8D4', accent: '#FDE047' },
  { id: 'drm-strawberry-sky', name: 'Strawberry Sunset', category: 'dreamy', base: '#FECDD3', grad: ['#FDA4AF', '#FEF3C7'], angle: 145, pat: 'clouds', patColor: '#FFFDF9', accent: '#F43F5E' },

  // 5. Y2K & RETRO (18)
  { id: 'ret-berry-gingham', name: 'Berry Picnic Check', category: 'retro', base: '#FFF5F8', pat: 'gingham', patColor: '#F9A8D4', accent: '#E11D48' },
  { id: 'ret-matcha-check', name: 'Matcha Diner Check', category: 'retro', base: '#F2FCF5', pat: 'check', patColor: '#BBF7D0', accent: '#15803D' },
  { id: 'ret-cyber-pink', name: 'Cyber Grid Pink', category: 'retro', base: '#FFF0F7', grad: ['#FFF5FA', '#FFD6EA'], angle: 180, pat: 'grid', patColor: '#F472B6', accent: '#DB2777' },
  { id: 'ret-arcade-night', name: 'Arcade Neon Grid', category: 'retro', base: '#1E1633', grad: ['#291D47', '#130D24'], angle: 180, pat: 'grid', patColor: '#A855F7', accent: '#F472B6' },
  { id: 'ret-polka-pop', name: '90s Polka Pop', category: 'retro', base: '#FFFBEB', pat: 'polka', patColor: '#FB7185', accent: '#F59E0B' },
  { id: 'ret-disco-check', name: 'Disco Silver Check', category: 'retro', base: '#F8FAFC', pat: 'check', patColor: '#CBD5E1', accent: '#64748B' },
  { id: 'ret-candy-stripe', name: 'Candy Shop Stripe', category: 'retro', base: '#FFF5F7', pat: 'stripe', patColor: '#FDA4AF', accent: '#E11D48' },
  { id: 'ret-butter-plaid', name: 'Buttercup Plaid', category: 'retro', base: '#FFFDF2', pat: 'gingham', patColor: '#FDE047', accent: '#D97706' },
  { id: 'ret-bubblegum-diag', name: 'Bubblegum Diagonal', category: 'retro', base: '#FFF2F9', pat: 'diagonal', patColor: '#F9A8D4', accent: '#EC4899' },
  { id: 'ret-mint-candy', name: 'Mint Candy Stripe', category: 'retro', base: '#F0FDF9', pat: 'stripe', patColor: '#99F6E4', accent: '#0D9488' },
  { id: 'ret-confetti-party', name: 'Birthday Confetti', category: 'retro', base: '#FFFDF9', pat: 'confetti', patColor: '#F472B6', accent: '#60A5FA' },
  { id: 'ret-holo-chrome', name: 'Y2K Holo Chrome', category: 'retro', base: '#E0F2FE', grad: ['#DDD6FE', '#BAE6FD'], angle: 120, pat: 'stars', patColor: '#FFFFFF', accent: '#F472B6' },
  { id: 'ret-blue-gingham', name: 'Sky Picnic Gingham', category: 'retro', base: '#F2F8FF', pat: 'gingham', patColor: '#BFDBFE', accent: '#2563EB' },
  { id: 'ret-lavender-check', name: 'Taro Diner Check', category: 'retro', base: '#F7F4FF', pat: 'check', patColor: '#DDD6FE', accent: '#7C3AED' },
  { id: 'ret-peach-polka', name: 'Peach Sorbet Polka', category: 'retro', base: '#FFF7F2', pat: 'polka', patColor: '#FDBA74', accent: '#EA580C' },
  { id: 'ret-cherry-hearts', name: 'Retro Heart Print', category: 'retro', base: '#FFF1F3', pat: 'hearts', patColor: '#FB7185', accent: '#BE123C' },
  { id: 'ret-lemon-diag', name: 'Lemonade Ribbon', category: 'retro', base: '#FFFDF0', pat: 'diagonal', patColor: '#FEF08A', accent: '#CA8A04' },
  { id: 'ret-midnight-confetti', name: 'Midnight Party Pop', category: 'retro', base: '#1B1626', pat: 'confetti', patColor: '#F472B6', accent: '#FDE047' },

  // 6. EDITORIAL & PAPER (18)
  { id: 'edt-archival-cream', name: 'Archival Cotton', category: 'editorial', base: '#FAF7F2', grad: ['#FFFDF9', '#F2EBE1'], angle: 150, pat: 'none', patColor: '#E5DDD2', accent: '#23191B' },
  { id: 'edt-kraft-paper', name: 'Warm Kraft Card', category: 'editorial', base: '#E7D5C1', grad: ['#EFE1D1', '#DFC6AD'], angle: 145, pat: 'none', patColor: '#C9AE93', accent: '#5C4028' },
  { id: 'edt-linen-cloth', name: 'Oat Bookcloth', category: 'editorial', base: '#F4EFE8', grad: ['#F9F6F1', '#EAE2D7'], angle: 180, pat: 'grid', patColor: '#E2D8CB', accent: '#5E5046' },
  { id: 'edt-graph-diary', name: 'Graph Memo Sheet', category: 'editorial', base: '#FFFDF9', pat: 'grid', patColor: '#E5D8D0', accent: '#8B797C' },
  { id: 'edt-airmail-stripe', name: 'Airmail Border', category: 'editorial', base: '#FFFDF9', pat: 'diagonal', patColor: '#BFDBFE', accent: '#E11D48' },
  { id: 'edt-sepia-parchment', name: 'Sepia Parchment', category: 'editorial', base: '#F3E8D8', grad: ['#F9F2E7', '#E8D5BC'], angle: 140, pat: 'none', patColor: '#D4BEA0', accent: '#574129' },
  { id: 'edt-terrazzo', name: 'Pastel Terrazzo', category: 'editorial', base: '#FAF6F2', pat: 'confetti', patColor: '#E5B299', accent: '#88A096' },
  { id: 'edt-travertine', name: 'Travertine Stone', category: 'editorial', base: '#EFEAE3', grad: ['#F6F2EC', '#E3DCD3'], angle: 160, pat: 'none', patColor: '#D2C8BC', accent: '#4A4139' },
  { id: 'edt-washi-petal', name: 'Japanese Washi Silk', category: 'editorial', base: '#FCF9F6', grad: ['#FFFDFB', '#F5EFE9'], angle: 135, pat: 'pearls', patColor: '#FFFFFF', accent: '#EADFD5' },
  { id: 'edt-slate-arch', name: 'Slate Architectural', category: 'editorial', base: '#E8EDF2', grad: ['#F3F6F9', '#DCE3EB'], angle: 155, pat: 'grid', patColor: '#CBD5E1', accent: '#334155' },
  { id: 'edt-charcoal-grid', name: 'Darkroom Grid', category: 'editorial', base: '#211C1E', pat: 'grid', patColor: '#3A3134', accent: '#E8DFD8' },
  { id: 'edt-gold-speckle', name: 'Gold Leaf Vellum', category: 'editorial', base: '#FFFDF8', grad: ['#FFFDF9', '#F8F1E3'], angle: 145, pat: 'bokeh', patColor: '#FDE68A', accent: '#D97706' },
  { id: 'edt-blue-ledger', name: 'Studio Ledger Blue', category: 'editorial', base: '#F5F8FC', pat: 'grid', patColor: '#D6E4F5', accent: '#1E3A5F' },
  { id: 'edt-rose-ledger', name: 'Rose Memo Ledger', category: 'editorial', base: '#FFF7F9', pat: 'grid', patColor: '#FADCE5', accent: '#881337' },
  { id: 'edt-olive-linen', name: 'Olive Gallery Linen', category: 'editorial', base: '#EDF0E8', grad: ['#F5F7F1', '#DFE4D7'], angle: 150, pat: 'none', patColor: '#C5CCB9', accent: '#36402B' },
  { id: 'edt-sandstone', name: 'Warm Sandstone', category: 'editorial', base: '#F2E8DF', grad: ['#F8F2EC', '#E7D7C8'], angle: 145, pat: 'polka', patColor: '#DFC9B5', accent: '#6E5542' },
  { id: 'edt-monogram-herring', name: 'Herringbone Cream', category: 'editorial', base: '#FAF7F4', pat: 'diagonal', patColor: '#ECE3DA', accent: '#6E5E61' },
  { id: 'edt-ink-vellum', name: 'Midnight Ink Grid', category: 'editorial', base: '#161822', pat: 'grid', patColor: '#2B3042', accent: '#CBD5E1' },

  // 7. EXTRA BRIGHT PASTEL AESTHETIC BACKDROPS (12)
  { id: 'coq-cotton-ribbon', name: 'Cotton Candy Ribbon', category: 'coquette', base: '#FFE6F2', grad: ['#FFF0F7', '#FFD0E8'], angle: 135, pat: 'bows', patColor: '#F472B6', accent: '#E11D48' },
  { id: 'coq-macaron-lace', name: 'Macaron Lace Mint', category: 'coquette', base: '#E9FFF5', grad: ['#F2FFFA', '#D1FAE5'], angle: 145, pat: 'lace', patColor: '#6EE7B7', accent: '#10B981' },
  { id: 'coq-lemon-chiffon', name: 'Lemon Chiffon Lace', category: 'coquette', base: '#FFFBEB', grad: ['#FFFDF0', '#FEF08A'], angle: 150, pat: 'pearls', patColor: '#FFFFFF', accent: '#F59E0B' },
  { id: 'flr-sherbet-daisy', name: 'Sherbet Daisy Dew', category: 'floral', base: '#FFF0F6', grad: ['#FFF6FA', '#FDE68A'], angle: 140, pat: 'lilies', patColor: '#FFFFFF', accent: '#FB7185' },
  { id: 'flr-pastel-meadow', name: 'Pastel Rainbow Blooms', category: 'floral', base: '#F0F9FF', grad: ['#FCE7F3', '#DCFCE7'], angle: 130, pat: 'lilies', patColor: '#FFFFFF', accent: '#A855F7' },
  { id: 'flr-berry-lily', name: 'Berry Milk Lilies', category: 'floral', base: '#FFEAF2', grad: ['#FFF5F9', '#FBCFE8'], angle: 155, pat: 'lilies', patColor: '#FFFFFF', accent: '#E11D48' },
  { id: 'drm-pastel-rainbow', name: 'Pastel Rainbow Sky', category: 'dreamy', base: '#FFE6F3', grad: ['#FDE68A', '#BAE6FD'], angle: 130, pat: 'clouds', patColor: '#FFFFFF', accent: '#F472B6' },
  { id: 'drm-peach-sorbet', name: 'Peach Milk Clouds', category: 'dreamy', base: '#FFEDE3', grad: ['#FFD6E5', '#FFF3B0'], angle: 140, pat: 'clouds', patColor: '#FFFFFF', accent: '#FB7185' },
  { id: 'drm-idol-glitter', name: 'Idol Glitter Aura', category: 'dreamy', base: '#F5EAFF', grad: ['#FBCFE8', '#CCFBF1'], angle: 125, pat: 'stars', patColor: '#FFFFFF', accent: '#EC4899' },
  { id: 'ret-bunny-gingham', name: 'Bunny Pink Gingham', category: 'retro', base: '#FFF2F7', pat: 'gingham', patColor: '#FDA4AF', accent: '#E11D48' },
  { id: 'ret-sherbet-confetti', name: 'Pastel Party Confetti', category: 'retro', base: '#FFFDF5', pat: 'confetti', patColor: '#F472B6', accent: '#38BDF8' },
  { id: 'ret-mint-sorbet-hearts', name: 'Mint Sorbet Hearts', category: 'retro', base: '#ECFFF7', pat: 'hearts', patColor: '#6EE7B7', accent: '#F472B6' },
];

export const PHOTO_BACKGROUNDS: PhotoBackground[] = SEEDS.map((s) => ({
  id: s.id,
  name: s.name,
  category: s.category,
  baseColor: s.base,
  gradientColors: s.grad,
  gradientAngle: s.angle,
  patternType: s.pat,
  patternColor: s.patColor,
  accentColor: s.accent,
}));

function getHexLuminance(hex: string): number {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return 0.9;
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function photoBgToFrameTheme(bg: PhotoBackground): FrameTheme {
  const lum = getHexLuminance(bg.baseColor);
  const isDark = lum < 0.42;
  const isNearWhite = lum > 0.94;
  return {
    id: `bg-strip-${bg.id}`,
    name: bg.name,
    bgColor: bg.baseColor,
    gradientColors: bg.gradientColors,
    gradientAngle: bg.gradientAngle,
    accentColor: bg.accentColor,
    patternType: bg.patternType,
    patternColor: bg.patternColor,
    textColor: isDark ? '#FFFDF9' : '#23191B',
    subtleTextColor: isDark ? '#E8DFD8' : '#6E5E61',
    photoBorderColor: isDark ? '#FFFDF9' : isNearWhite ? '#E5D8D0' : '#FFFFFF',
  };
}
