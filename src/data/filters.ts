import { FilterCategory, PhotoFilter } from '../types/photobooth';

interface FilterSeed {
  name: string;
  b: number; // brightness
  c: number; // contrast
  s: number; // saturate
  sep?: number;
  hue?: number;
  gray?: number;
  tint?: string;
  op?: number;
  blend?: GlobalCompositeOperation;
  grad: [string, string];
}

function buildCategoryFilters(
  category: FilterCategory,
  prefix: string,
  seeds: FilterSeed[]
): PhotoFilter[] {
  return seeds.map((seed, idx) => {
    const parts: string[] = [];
    if (seed.b !== 1) parts.push(`brightness(${seed.b})`);
    if (seed.c !== 1) parts.push(`contrast(${seed.c})`);
    if (seed.s !== 1) parts.push(`saturate(${seed.s})`);
    if (seed.sep) parts.push(`sepia(${seed.sep})`);
    if (seed.hue) parts.push(`hue-rotate(${seed.hue}deg)`);
    if (seed.gray) parts.push(`grayscale(${seed.gray})`);

    return {
      id: `${prefix}-${idx + 1}`,
      name: seed.name,
      category,
      cssFilter: parts.length > 0 ? parts.join(' ') : 'none',
      tintColor: seed.tint,
      tintBlend: seed.blend || 'soft-light',
      tintOpacity: seed.op,
      previewBg: `linear-gradient(135deg, ${seed.grad[0]}, ${seed.grad[1]})`,
    };
  });
}

// 24 Pastel & Milk filters
const PASTEL_SEEDS: FilterSeed[] = [
  { name: 'Natural', b: 1, c: 1, s: 1, grad: ['#F8F4F1', '#EAE0D8'] },
  { name: 'Peach Milk', b: 1.06, c: 0.95, s: 1.12, sep: 0.12, tint: '#FFD6C9', op: 0.34, grad: ['#FFE4DC', '#FFC4B2'] },
  { name: 'Sakura Milk', b: 1.07, c: 0.94, s: 1.08, tint: '#FBCFE8', op: 0.32, grad: ['#FCE7F3', '#F9A8D4'] },
  { name: 'Oat Cream', b: 1.05, c: 0.96, s: 0.92, sep: 0.14, tint: '#FEF3C7', op: 0.24, grad: ['#FEF9C3', '#E7D8C9'] },
  { name: 'Lavender Milk', b: 1.06, c: 0.93, s: 0.98, tint: '#DDD6FE', op: 0.34, grad: ['#EDE9FE', '#C4B5FD'] },
  { name: 'Mint Gelato', b: 1.05, c: 0.95, s: 0.96, tint: '#BBF7D0', op: 0.28, grad: ['#DCFCE7', '#86EFAC'] },
  { name: 'Baby Blue', b: 1.06, c: 0.95, s: 0.95, tint: '#BAE6FD', op: 0.32, grad: ['#E0F2FE', '#7DD3FC'] },
  { name: 'Butter Cream', b: 1.07, c: 0.94, s: 1.08, sep: 0.1, tint: '#FDE68A', op: 0.26, grad: ['#FEF3C7', '#FCD34D'] },
  { name: 'Rose Latte', b: 1.03, c: 0.97, s: 1.05, sep: 0.18, tint: '#FDA4AF', op: 0.28, grad: ['#FFE4E6', '#FDA4AF'] },
  { name: 'Taro Boba', b: 1.04, c: 0.95, s: 0.94, tint: '#E9D5FF', op: 0.36, grad: ['#F3E8FF', '#D8B4FE'] },
  { name: 'Vanilla Bean', b: 1.08, c: 0.92, s: 0.9, sep: 0.12, tint: '#FFFBEB', op: 0.2, grad: ['#FFFBEB', '#F5E6D3'] },
  { name: 'Cotton Cloud', b: 1.1, c: 0.9, s: 0.95, tint: '#FCE7F3', op: 0.24, blend: 'screen', grad: ['#FFF1F2', '#E0F2FE'] },
  { name: 'Apricot Foam', b: 1.05, c: 0.97, s: 1.14, tint: '#FED7AA', op: 0.3, grad: ['#FFEDD5', '#FDBA74'] },
  { name: 'Pistachio Silk', b: 1.04, c: 0.94, s: 0.9, tint: '#D9F99D', op: 0.25, grad: ['#ECFCCB', '#BEF264'] },
  { name: 'Soy Milk', b: 1.08, c: 0.91, s: 0.86, sep: 0.08, tint: '#FAF5FF', op: 0.2, grad: ['#FAF7F5', '#E5DDD5'] },
  { name: 'Blush Mochi', b: 1.06, c: 0.93, s: 1.04, tint: '#FECDD3', op: 0.35, grad: ['#FFF1F2', '#FECDD3'] },
  { name: 'Sky Yogurt', b: 1.07, c: 0.93, s: 0.96, tint: '#CFFAFE', op: 0.3, grad: ['#ECFEFF', '#A5F3FC'] },
  { name: 'Almond Milk', b: 1.05, c: 0.95, s: 0.92, sep: 0.16, tint: '#FDE68A', op: 0.18, grad: ['#FDF8F0', '#E8D5C4'] },
  { name: 'Sherbet Aura', b: 1.1, c: 0.94, s: 1.12, tint: '#FFD1E6', op: 0.28, blend: 'screen', grad: ['#FFE4F2', '#FFF3B0'] },
  { name: 'Milky Macaron', b: 1.09, c: 0.92, s: 1.08, tint: '#D8F3DC', op: 0.26, grad: ['#E9FCEF', '#FBCFE8'] },
  { name: 'Cotton Sorbet', b: 1.11, c: 0.91, s: 1.06, tint: '#C7E8FF', op: 0.25, blend: 'screen', grad: ['#E0F4FF', '#FCE7F3'] },
  { name: 'Pastel Rainbow', b: 1.09, c: 0.95, s: 1.18, tint: '#F5D0FE', op: 0.24, grad: ['#FDE68A', '#BAE6FD'] },
  { name: 'Cream Soda', b: 1.08, c: 0.96, s: 1.08, tint: '#A7F3D0', op: 0.24, grad: ['#D1FAE5', '#FEF9C3'] },
  { name: 'Bunny Blush', b: 1.1, c: 0.92, s: 1.06, tint: '#FFB5C8', op: 0.32, grad: ['#FFF0F5', '#FFB5C8'] },
];

// 24 Fruit & Candy filters
const FRUIT_SEEDS: FilterSeed[] = [
  { name: 'Strawberry Jam', b: 1.04, c: 1.05, s: 1.18, tint: '#F9A8D4', op: 0.34, grad: ['#FFE4E6', '#FB7185'] },
  { name: 'Cherry Soda', b: 1.02, c: 1.12, s: 1.24, tint: '#FDA4AF', op: 0.32, grad: ['#FECDD3', '#E11D48'] },
  { name: 'Honeydew', b: 1.06, c: 0.98, s: 1.1, tint: '#A7F3D0', op: 0.28, grad: ['#D1FAE5', '#34D399'] },
  { name: 'Yuzu Fizz', b: 1.08, c: 1.02, s: 1.2, tint: '#FEF08A', op: 0.3, grad: ['#FEF9C3', '#FACC15'] },
  { name: 'Mango Lassi', b: 1.05, c: 1.04, s: 1.25, sep: 0.12, tint: '#FDBA74', op: 0.32, grad: ['#FFEDD5', '#FB923C'] },
  { name: 'Blueberry Pop', b: 1.02, c: 1.06, s: 1.12, tint: '#93C5FD', op: 0.32, grad: ['#DBEAFE', '#60A5FA'] },
  { name: 'Watermelon', b: 1.05, c: 1.04, s: 1.22, tint: '#FB7185', op: 0.26, grad: ['#FFE4E6', '#F43F5E'] },
  { name: 'Lychee Dew', b: 1.09, c: 0.95, s: 1.06, tint: '#FCE7F3', op: 0.3, grad: ['#FDF2F8', '#FBCFE8'] },
  { name: 'Grape Candy', b: 1.02, c: 1.05, s: 1.15, hue: -8, tint: '#C4B5FD', op: 0.32, grad: ['#EDE9FE', '#A78BFA'] },
  { name: 'Raspberry Tart', b: 1.01, c: 1.08, s: 1.2, tint: '#F472B6', op: 0.28, grad: ['#FCE7F3', '#EC4899'] },
  { name: 'Tangerine', b: 1.06, c: 1.05, s: 1.26, tint: '#FDBA74', op: 0.34, grad: ['#FFEDD5', '#F97316'] },
  { name: 'Kiwi Spark', b: 1.05, c: 1.02, s: 1.15, hue: 8, tint: '#BEF264', op: 0.26, grad: ['#ECFCCB', '#84CC16'] },
  { name: 'Plum Glaze', b: 0.98, c: 1.1, s: 1.1, tint: '#D8B4FE', op: 0.32, grad: ['#F3E8FF', '#9333EA'] },
  { name: 'Lemon Drop', b: 1.09, c: 1.0, s: 1.16, tint: '#FDE047', op: 0.26, grad: ['#FEF9C3', '#EAB308'] },
  { name: 'Peach Bellini', b: 1.06, c: 1.01, s: 1.18, tint: '#FECACA', op: 0.3, grad: ['#FEE2E2', '#FCA5A5'] },
  { name: 'Berry Punch', b: 1.03, c: 1.1, s: 1.28, tint: '#F9A8D4', op: 0.3, grad: ['#FCE7F3', '#DB2777'] },
  { name: 'Caramel Apple', b: 1.01, c: 1.08, s: 1.14, sep: 0.2, tint: '#FDE68A', op: 0.25, grad: ['#FEF3C7', '#D97706'] },
  { name: 'Soda Float', b: 1.07, c: 1.02, s: 1.12, tint: '#67E8F9', op: 0.26, grad: ['#CFFAFE', '#22D3EE'] },
  { name: 'Peach Sorbet', b: 1.09, c: 0.97, s: 1.18, tint: '#FFC4B2', op: 0.3, grad: ['#FFE8DF', '#FDA4AF'] },
  { name: 'Melon Cream', b: 1.08, c: 0.96, s: 1.14, tint: '#99F6E4', op: 0.26, grad: ['#DCFCE7', '#5EEAD4'] },
  { name: 'Strawberry Mochi', b: 1.09, c: 0.94, s: 1.12, tint: '#FBCFE8', op: 0.32, grad: ['#FFF0F6', '#F472B6'] },
  { name: 'Blueberry Macaron', b: 1.06, c: 0.98, s: 1.1, tint: '#BFDBFE', op: 0.3, grad: ['#EFF6FF', '#93C5FD'] },
  { name: 'Pink Lemonade', b: 1.1, c: 0.99, s: 1.2, tint: '#FDA4AF', op: 0.24, grad: ['#FEF9C3', '#FDA4AF'] },
  { name: 'Guava Glow', b: 1.07, c: 1.0, s: 1.22, tint: '#FF9EBB', op: 0.28, grad: ['#FFE4EE', '#FB7185'] },
];

// 24 Film & Analog filters
const FILM_SEEDS: FilterSeed[] = [
  { name: 'Honey Vintage', b: 1.02, c: 1.05, s: 1.18, sep: 0.28, tint: '#FDE68A', op: 0.25, grad: ['#FEF3C7', '#F59E0B'] },
  { name: 'Portra Warm', b: 1.04, c: 1.02, s: 1.08, sep: 0.15, tint: '#FED7AA', op: 0.2, grad: ['#FFEDD5', '#D97706'] },
  { name: 'Kodak Gold', b: 1.03, c: 1.08, s: 1.2, sep: 0.22, tint: '#FDE047', op: 0.22, grad: ['#FEF08A', '#CA8A04'] },
  { name: 'Fuji Pro', b: 1.04, c: 1.02, s: 1.06, tint: '#BBF7D0', op: 0.2, grad: ['#DCFCE7', '#4ADE80'] },
  { name: 'Disposable 98', b: 1.0, c: 1.15, s: 1.16, sep: 0.14, tint: '#BAE6FD', op: 0.18, grad: ['#E0F2FE', '#64748B'] },
  { name: 'Super 8', b: 0.99, c: 1.12, s: 1.1, sep: 0.34, tint: '#FDBA74', op: 0.26, grad: ['#FDE68A', '#B45309'] },
  { name: 'Polaroid Fade', b: 1.07, c: 0.88, s: 0.92, sep: 0.18, tint: '#E0E7FF', op: 0.22, grad: ['#EEF2FF', '#C7D2FE'] },
  { name: 'Cinestill', b: 1.0, c: 1.14, s: 1.08, tint: '#93C5FD', op: 0.24, grad: ['#DBEAFE', '#3B82F6'] },
  { name: 'Ektachrome', b: 1.01, c: 1.16, s: 1.2, tint: '#60A5FA', op: 0.18, grad: ['#BFDBFE', '#2563EB'] },
  { name: 'Sepia Letter', b: 1.02, c: 1.04, s: 0.8, sep: 0.55, tint: '#FDE68A', op: 0.18, grad: ['#FEF3C7', '#92400E'] },
  { name: 'Antique Album', b: 0.98, c: 0.98, s: 0.72, sep: 0.68, grad: ['#F5EFEA', '#78350F'] },
  { name: 'Sunset Strip', b: 1.03, c: 1.08, s: 1.24, sep: 0.2, tint: '#FCA5A5', op: 0.28, grad: ['#FECACA', '#EA580C'] },
  { name: 'Paris Rain', b: 1.01, c: 0.96, s: 0.84, tint: '#CBD5E1', op: 0.26, grad: ['#F1F5F9', '#94A3B8'] },
  { name: 'Kyoto Morning', b: 1.05, c: 0.95, s: 0.94, tint: '#D1FAE5', op: 0.24, grad: ['#ECFDF5', '#6EE7B7'] },
  { name: 'Seoul Cafe', b: 1.05, c: 0.94, s: 0.9, sep: 0.16, tint: '#FDE68A', op: 0.2, grad: ['#FFFBEB', '#D6C7B2'] },
  { name: 'Brooklyn 35mm', b: 0.99, c: 1.14, s: 1.04, sep: 0.12, grad: ['#E5E7EB', '#4B5563'] },
  { name: 'Matte Print', b: 1.06, c: 0.86, s: 0.92, sep: 0.1, tint: '#F5EFEA', op: 0.2, blend: 'screen', grad: ['#FAF7F5', '#D6CBC3'] },
  { name: 'Warm Negative', b: 1.02, c: 1.06, s: 1.1, sep: 0.3, tint: '#FECDD3', op: 0.22, grad: ['#FFE4E6', '#D97706'] },
  { name: 'Pastel Polaroid', b: 1.09, c: 0.9, s: 1.04, sep: 0.12, tint: '#FBCFE8', op: 0.22, grad: ['#FDF2F8', '#C7D2FE'] },
  { name: 'Cherry 400', b: 1.04, c: 1.06, s: 1.14, sep: 0.14, tint: '#FDA4AF', op: 0.2, grad: ['#FFE4E6', '#FB7185'] },
  { name: 'Cream Kodachrome', b: 1.06, c: 1.02, s: 1.12, sep: 0.18, tint: '#FEF3C7', op: 0.22, grad: ['#FFFBEB', '#F59E0B'] },
  { name: 'Sunlit Fuji', b: 1.07, c: 0.98, s: 1.1, tint: '#A7F3D0', op: 0.18, grad: ['#ECFDF5', '#6EE7B7'] },
  { name: 'Spring Disposable', b: 1.06, c: 1.08, s: 1.14, tint: '#BAE6FD', op: 0.2, grad: ['#E0F2FE', '#FBCFE8'] },
  { name: 'Honey Instax', b: 1.08, c: 0.92, s: 1.06, sep: 0.16, tint: '#FDE68A', op: 0.22, grad: ['#FEF3C7', '#FED7AA'] },
];

// 24 Dreamy & Soft filters
const DREAMY_SEEDS: FilterSeed[] = [
  { name: 'Dreamy Soft', b: 1.11, c: 0.9, s: 0.94, tint: '#FFF5F8', op: 0.18, blend: 'screen', grad: ['#FFF5F8', '#E9E2F8'] },
  { name: 'Angel Glow', b: 1.14, c: 0.88, s: 0.96, tint: '#FFE4E6', op: 0.2, blend: 'screen', grad: ['#FFF1F2', '#FECDD3'] },
  { name: 'Fairy Dust', b: 1.08, c: 0.92, s: 1.05, tint: '#E9D5FF', op: 0.24, blend: 'screen', grad: ['#FAF5FF', '#D8B4FE'] },
  { name: 'Pillow Mist', b: 1.1, c: 0.86, s: 0.88, tint: '#F1F5F9', op: 0.22, blend: 'screen', grad: ['#F8FAFC', '#CBD5E1'] },
  { name: 'Golden Hour', b: 1.07, c: 0.98, s: 1.18, sep: 0.16, tint: '#FDE68A', op: 0.28, grad: ['#FEF3C7', '#F59E0B'] },
  { name: 'Morning Window', b: 1.12, c: 0.92, s: 0.94, tint: '#E0F2FE', op: 0.2, blend: 'screen', grad: ['#F0F9FF', '#BAE6FD'] },
  { name: 'Velvet Peach', b: 1.06, c: 0.91, s: 1.1, tint: '#FED7AA', op: 0.28, grad: ['#FFF7ED', '#FDBA74'] },
  { name: 'Silk Petal', b: 1.09, c: 0.9, s: 1.02, tint: '#FBCFE8', op: 0.28, grad: ['#FDF2F8', '#F9A8D4'] },
  { name: 'Moonlight', b: 1.02, c: 0.94, s: 0.82, tint: '#C7D2FE', op: 0.34, grad: ['#E0E7FF', '#818CF8'] },
  { name: 'Daydream', b: 1.1, c: 0.92, s: 1.06, tint: '#A5F3FC', op: 0.22, grad: ['#ECFEFF', '#67E8F9'] },
  { name: 'Sugar Veil', b: 1.12, c: 0.88, s: 0.98, tint: '#FCE7F3', op: 0.25, blend: 'screen', grad: ['#FDF2F8', '#FDE68A'] },
  { name: 'Halo Bloom', b: 1.14, c: 0.92, s: 1.04, tint: '#FEF9C3', op: 0.22, blend: 'screen', grad: ['#FEFCE8', '#FEF08A'] },
  { name: 'Soft Focus', b: 1.08, c: 0.88, s: 0.95, tint: '#FFFFFF', op: 0.14, blend: 'screen', grad: ['#FFFFFF', '#E5E7EB'] },
  { name: 'Rosewater', b: 1.07, c: 0.93, s: 1.04, tint: '#FDA4AF', op: 0.26, grad: ['#FFF1F2', '#FB7185'] },
  { name: 'Lilac Haze', b: 1.06, c: 0.91, s: 0.96, tint: '#DDD6FE', op: 0.3, grad: ['#F5F3FF', '#A78BFA'] },
  { name: 'Swan Lake', b: 1.09, c: 0.92, s: 0.85, tint: '#E2E8F0', op: 0.24, grad: ['#F8FAFC', '#94A3B8'] },
  { name: 'Butterscotch', b: 1.05, c: 0.95, s: 1.12, sep: 0.22, tint: '#FDE68A', op: 0.24, grad: ['#FEF3C7', '#F59E0B'] },
  { name: 'Cloud Nine', b: 1.11, c: 0.9, s: 0.92, tint: '#DBEAFE', op: 0.26, grad: ['#EFF6FF', '#93C5FD'] },
  { name: 'Pastel Prism', b: 1.12, c: 0.9, s: 1.1, tint: '#F5D0FE', op: 0.24, blend: 'screen', grad: ['#FCE7F3', '#BAE6FD'] },
  { name: 'Crystal Dew', b: 1.13, c: 0.92, s: 1.02, tint: '#CFFAFE', op: 0.22, blend: 'screen', grad: ['#ECFEFF', '#DDD6FE'] },
  { name: 'Angel Sherbet', b: 1.12, c: 0.89, s: 1.06, tint: '#FED7AA', op: 0.22, blend: 'screen', grad: ['#FFF7ED', '#FBCFE8'] },
  { name: 'Opal Mist', b: 1.1, c: 0.91, s: 0.98, tint: '#E0E7FF', op: 0.24, blend: 'screen', grad: ['#EEF2FF', '#FDE68A'] },
  { name: 'Starlight Aura', b: 1.09, c: 0.94, s: 1.08, tint: '#DDD6FE', op: 0.26, grad: ['#F5F3FF', '#FDE68A'] },
  { name: 'Pearl Bloom', b: 1.14, c: 0.89, s: 0.98, tint: '#FFE4F0', op: 0.22, blend: 'screen', grad: ['#FFF5F8', '#FFFBEB'] },
];

// 24 Pop & Y2K filters
const POP_SEEDS: FilterSeed[] = [
  { name: 'Y2K Flash', b: 1.05, c: 1.22, s: 1.16, tint: '#E0F2FE', op: 0.18, grad: ['#E0F2FE', '#BAE6FD'] },
  { name: 'Purikura Bright', b: 1.14, c: 1.06, s: 1.14, tint: '#FCE7F3', op: 0.22, grad: ['#FDF2F8', '#F472B6'] },
  { name: 'Harajuku Pop', b: 1.06, c: 1.16, s: 1.32, tint: '#F9A8D4', op: 0.24, grad: ['#FCE7F3', '#EC4899'] },
  { name: 'Cyber Mint', b: 1.04, c: 1.18, s: 1.16, tint: '#6EE7B7', op: 0.26, grad: ['#D1FAE5', '#10B981'] },
  { name: 'Arcade Flash', b: 1.02, c: 1.26, s: 1.25, tint: '#93C5FD', op: 0.22, grad: ['#DBEAFE', '#3B82F6'] },
  { name: 'Bubblegum', b: 1.06, c: 1.1, s: 1.28, tint: '#F472B6', op: 0.3, grad: ['#FCE7F3', '#F43F5E'] },
  { name: 'Digicam 2004', b: 1.04, c: 1.2, s: 1.12, sep: 0.08, tint: '#BAE6FD', op: 0.16, grad: ['#E0F2FE', '#94A3B8'] },
  { name: 'Barbie Pink', b: 1.05, c: 1.12, s: 1.24, tint: '#EC4899', op: 0.24, grad: ['#FBCFE8', '#DB2777'] },
  { name: 'Electric Sky', b: 1.04, c: 1.18, s: 1.2, tint: '#38BDF8', op: 0.24, grad: ['#E0F2FE', '#0284C7'] },
  { name: 'Solar Flare', b: 1.06, c: 1.16, s: 1.3, tint: '#FB923C', op: 0.26, grad: ['#FFEDD5', '#EA580C'] },
  { name: 'Neon Berry', b: 1.02, c: 1.22, s: 1.28, tint: '#E11D48', op: 0.22, grad: ['#FFE4E6', '#BE123C'] },
  { name: 'Lime Soda', b: 1.07, c: 1.12, s: 1.22, tint: '#A3E635', op: 0.24, grad: ['#ECFCCB', '#65A30D'] },
  { name: 'Disco Ball', b: 1.08, c: 1.24, s: 1.08, tint: '#C4B5FD', op: 0.24, grad: ['#EDE9FE', '#7C3AED'] },
  { name: 'Sunny Crisp', b: 1.08, c: 1.14, s: 1.22, tint: '#FDE047', op: 0.18, grad: ['#FEF9C3', '#FACC15'] },
  { name: 'Candy Crush', b: 1.06, c: 1.12, s: 1.3, hue: 12, tint: '#FDA4AF', op: 0.2, grad: ['#FFE4E6', '#FB7185'] },
  { name: 'Flip Phone', b: 1.02, c: 1.25, s: 0.96, tint: '#A7F3D0', op: 0.2, grad: ['#D1FAE5', '#64748B'] },
  { name: 'Glitter Pop', b: 1.1, c: 1.14, s: 1.22, tint: '#FDE68A', op: 0.24, grad: ['#FEF3C7', '#F472B6'] },
  { name: 'Studio Ring', b: 1.1, c: 1.12, s: 1.1, grad: ['#FFFFFF', '#F3E8FF'] },
  { name: 'Kawaii Purikura', b: 1.15, c: 1.03, s: 1.16, tint: '#FFD6EB', op: 0.24, blend: 'screen', grad: ['#FFF0F8', '#F9A8D4'] },
  { name: 'Bubble Pop', b: 1.1, c: 1.08, s: 1.24, tint: '#99F6E4', op: 0.2, grad: ['#CCFBF1', '#F472B6'] },
  { name: 'Mint Fizz', b: 1.09, c: 1.1, s: 1.18, tint: '#6EE7B7', op: 0.22, grad: ['#ECFDF5', '#34D399'] },
  { name: 'Pastel Neon', b: 1.1, c: 1.12, s: 1.26, tint: '#D8B4FE', op: 0.24, grad: ['#F3E8FF', '#67E8F9'] },
  { name: 'Candy Floss', b: 1.12, c: 1.04, s: 1.2, tint: '#FBCFE8', op: 0.28, grad: ['#FCE7F3', '#BAE6FD'] },
  { name: 'Idol Glow', b: 1.14, c: 1.05, s: 1.14, tint: '#FEF08A', op: 0.2, blend: 'screen', grad: ['#FEFCE8', '#FBCFE8'] },
];

// 24 Mono & Moody filters
const MONO_SEEDS: FilterSeed[] = [
  { name: 'Mono Noir', b: 1.02, c: 1.18, s: 1, gray: 1, grad: ['#E5E5E5', '#525252'] },
  { name: 'Soft B&W', b: 1.08, c: 0.96, s: 1, gray: 1, grad: ['#F5F5F5', '#A3A3A3'] },
  { name: 'Silver Gel', b: 1.04, c: 1.28, s: 1, gray: 1, grad: ['#D4D4D8', '#27272A'] },
  { name: 'Newspaper', b: 1.06, c: 1.35, s: 1, gray: 1, sep: 0.1, grad: ['#E7E5E4', '#44403C'] },
  { name: 'Warm Charcoal', b: 1.0, c: 1.15, s: 1, gray: 1, sep: 0.22, tint: '#FDE68A', op: 0.1, grad: ['#E7E5E4', '#57534E'] },
  { name: 'Milk & Ink', b: 1.12, c: 1.06, s: 1, gray: 1, grad: ['#FAFAFA', '#737373'] },
  { name: 'Darkroom', b: 0.94, c: 1.3, s: 1, gray: 1, grad: ['#A1A1AA', '#18181B'] },
  { name: 'Pearl Gray', b: 1.1, c: 0.92, s: 1, gray: 1, tint: '#E0F2FE', op: 0.14, grad: ['#F1F5F9', '#94A3B8'] },
  { name: 'Plum Mono', b: 1.02, c: 1.14, s: 1, gray: 1, tint: '#E9D5FF', op: 0.22, grad: ['#F3E8FF', '#6B21A8'] },
  { name: 'Rose Mono', b: 1.04, c: 1.12, s: 1, gray: 1, tint: '#FECDD3', op: 0.24, grad: ['#FFF1F2', '#9F1239'] },
  { name: 'Blue Cyanotype', b: 1.02, c: 1.16, s: 1, gray: 1, tint: '#60A5FA', op: 0.34, grad: ['#DBEAFE', '#1E3A8A'] },
  { name: 'Matcha Mono', b: 1.04, c: 1.1, s: 1, gray: 1, tint: '#86EFAC', op: 0.24, grad: ['#DCFCE7', '#166534'] },
  { name: 'Espresso Fade', b: 1.0, c: 1.05, s: 0.2, sep: 0.5, grad: ['#EFE6DE', '#4A352F'] },
  { name: 'Slate Mist', b: 1.05, c: 0.95, s: 0.35, tint: '#94A3B8', op: 0.25, grad: ['#E2E8F0', '#475569'] },
  { name: 'Dusk Violet', b: 0.98, c: 1.08, s: 0.55, tint: '#A78BFA', op: 0.28, grad: ['#EDE9FE', '#4C1D95'] },
  { name: 'Cocoa Film', b: 0.97, c: 1.12, s: 0.45, sep: 0.38, grad: ['#E7DDD6', '#3E2723'] },
  { name: 'Midnight Ink', b: 0.92, c: 1.24, s: 0.4, tint: '#38BDF8', op: 0.22, grad: ['#CBD5E1', '#0F172A'] },
  { name: 'Graphite', b: 1.03, c: 1.2, s: 1, gray: 1, grad: ['#D4D4D4', '#404040'] },
  { name: 'Cotton Gray', b: 1.12, c: 0.9, s: 1, gray: 1, tint: '#FCE7F3', op: 0.14, grad: ['#FFF5F8', '#CBD5E1'] },
  { name: 'Blush Tint Mono', b: 1.08, c: 0.98, s: 1, gray: 1, tint: '#FBCFE8', op: 0.24, grad: ['#FDF2F8', '#FDA4AF'] },
  { name: 'Lilac Silver', b: 1.07, c: 1.0, s: 1, gray: 1, tint: '#DDD6FE', op: 0.22, grad: ['#F5F3FF', '#A78BFA'] },
  { name: 'Ice Blue Mono', b: 1.09, c: 0.96, s: 1, gray: 1, tint: '#BAE6FD', op: 0.24, grad: ['#E0F2FE', '#7DD3FC'] },
  { name: 'Honey Sepia', b: 1.06, c: 0.98, s: 0.25, sep: 0.36, tint: '#FDE68A', op: 0.2, grad: ['#FEF3C7', '#D97706'] },
  { name: 'Porcelain B&W', b: 1.13, c: 0.92, s: 1, gray: 1, tint: '#FFFFFF', op: 0.12, blend: 'screen', grad: ['#FFFFFF', '#D4D4D8'] },
];

export const PHOTO_FILTERS: PhotoFilter[] = [
  ...buildCategoryFilters('pastel', 'pastel', PASTEL_SEEDS),
  ...buildCategoryFilters('fruit', 'fruit', FRUIT_SEEDS),
  ...buildCategoryFilters('film', 'film', FILM_SEEDS),
  ...buildCategoryFilters('dreamy', 'dreamy', DREAMY_SEEDS),
  ...buildCategoryFilters('pop', 'pop', POP_SEEDS),
  ...buildCategoryFilters('mono', 'mono', MONO_SEEDS),
];
