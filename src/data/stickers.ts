import { StickerCategory, StickerDefinition } from '../types/photobooth';

interface Palette {
  main: string;
  accent: string;
  soft: string;
  ink: string;
}

const P: Record<string, Palette> = {
  blush: { main: '#F9A8D4', accent: '#E11D48', soft: '#FFF1F2', ink: '#831843' },
  rose: { main: '#FDA4AF', accent: '#F43F5E', soft: '#FFE4E6', ink: '#881337' },
  ivory: { main: '#FFFDF9', accent: '#FB7185', soft: '#FAF7F5', ink: '#23191B' },
  butter: { main: '#FDE047', accent: '#D97706', soft: '#FEF9C3', ink: '#78350F' },
  lilac: { main: '#DDD6FE', accent: '#7C3AED', soft: '#F5F3FF', ink: '#4C1D95' },
  sky: { main: '#BAE6FD', accent: '#2563EB', soft: '#EFF6FF', ink: '#1E3A8A' },
  sage: { main: '#BBF7D0', accent: '#059669', soft: '#ECFDF5', ink: '#14532D' },
  peach: { main: '#FED7AA', accent: '#EA580C', soft: '#FFF7ED', ink: '#7C2D12' },
  cocoa: { main: '#D6A87C', accent: '#92400E', soft: '#FDF8F3', ink: '#451A03' },
  noir: { main: '#2B2124', accent: '#FB7185', soft: '#F5EFEA', ink: '#23191B' },
};

const PALETTE_KEYS = Object.keys(P);

function make(
  id: string,
  label: string,
  category: StickerCategory,
  viewBox: string,
  svgInner: string,
  defaultScale = 0.17
): StickerDefinition {
  return { id, label, category, viewBox, svgInner, defaultScale };
}

// ============================================================================
// 1. COQUETTE BOWS, LILIES & LACE ATELIER (180 unique compositions)
// ============================================================================
function buildCoquetteBowsAndProps(): StickerDefinition[] {
  const out: StickerDefinition[] = [];

  // 12 distinct bow geometries × 12 distinct charm/trim combinations = 144 unique coquette bows
  const bowStyles = [
    {
      key: 'satin-long',
      name: 'Satin Long-Tail Bow',
      draw: (c: Palette) => `
        <path d="M56 44 Q42 74 30 98 L44 92 L58 50Z" fill="${c.accent}" stroke="#FFFDF9" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M64 44 Q78 74 90 98 L76 92 L62 50Z" fill="${c.accent}" stroke="#FFFDF9" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M56 42 C34 14 10 18 12 42 C14 62 40 56 56 46Z" fill="${c.main}" stroke="#FFFDF9" stroke-width="4.5" stroke-linejoin="round"/>
        <path d="M64 42 C86 14 110 18 108 42 C106 62 80 56 64 46Z" fill="${c.main}" stroke="#FFFDF9" stroke-width="4.5" stroke-linejoin="round"/>
        <circle cx="60" cy="44" r="9" fill="${c.accent}" stroke="#FFFDF9" stroke-width="3.5"/>`,
    },
    {
      key: 'lace-edge',
      name: 'Lace Trim Bow',
      draw: (c: Palette) => `
        <path d="M55 44 L36 86 L48 82 L58 50Z" fill="${c.main}" stroke="#FFFDF9" stroke-width="3.5"/>
        <path d="M65 44 L84 86 L72 82 L62 50Z" fill="${c.main}" stroke="#FFFDF9" stroke-width="3.5"/>
        <path d="M56 42 C34 14 10 18 12 42 C14 62 40 56 56 46Z" fill="${c.soft}" stroke="${c.main}" stroke-width="5" stroke-dasharray="6 4"/>
        <path d="M64 42 C86 14 110 18 108 42 C106 62 80 56 64 46Z" fill="${c.soft}" stroke="${c.main}" stroke-width="5" stroke-dasharray="6 4"/>
        <circle cx="60" cy="44" r="9" fill="${c.main}" stroke="#FFFDF9" stroke-width="3"/>`,
    },
    {
      key: 'double-loop',
      name: 'Ballet Double Bow',
      draw: (c: Palette) => `
        <path d="M55 46 L38 88 L50 84 L58 52Z" fill="${c.accent}" stroke="#FFFDF9" stroke-width="3"/>
        <path d="M65 46 L82 88 L70 84 L62 52Z" fill="${c.accent}" stroke="#FFFDF9" stroke-width="3"/>
        <path d="M56 44 C30 8 8 24 16 44 C22 58 44 52 56 46Z" fill="${c.main}" stroke="#FFFDF9" stroke-width="4"/>
        <path d="M64 44 C90 8 112 24 104 44 C98 58 76 52 64 46Z" fill="${c.main}" stroke="#FFFDF9" stroke-width="4"/>
        <path d="M56 44 C36 28 20 34 24 48 C28 60 44 54 56 46Z" fill="${c.soft}" stroke="#FFFDF9" stroke-width="3"/>
        <path d="M64 44 C84 28 100 34 96 48 C92 60 76 54 64 46Z" fill="${c.soft}" stroke="#FFFDF9" stroke-width="3"/>
        <circle cx="60" cy="45" r="8" fill="${c.accent}" stroke="#FFFDF9" stroke-width="3"/>`,
    },
    {
      key: 'thin-coquette',
      name: 'Coquette String Bow',
      draw: (c: Palette) => `
        <path d="M57 38 Q46 70 38 94 M63 38 Q74 70 82 94" fill="none" stroke="${c.accent}" stroke-width="6.5" stroke-linecap="round"/>
        <path d="M56 36 C30 14 14 26 22 42 C28 52 46 44 56 38Z" fill="none" stroke="${c.main}" stroke-width="7.5" stroke-linejoin="round"/>
        <path d="M64 36 C90 14 106 26 98 42 C92 52 74 44 64 38Z" fill="none" stroke="${c.main}" stroke-width="7.5" stroke-linejoin="round"/>
        <circle cx="60" cy="37" r="6.5" fill="${c.accent}" stroke="#FFFDF9" stroke-width="3"/>`,
    },
    {
      key: 'gingham-bow',
      name: 'Picnic Bow',
      draw: (c: Palette) => `
        <path d="M56 44 L36 82 L49 78 L58 50Z" fill="${c.main}" stroke="#FFFDF9" stroke-width="3.5"/>
        <path d="M64 44 L84 82 L71 78 L62 50Z" fill="${c.main}" stroke="#FFFDF9" stroke-width="3.5"/>
        <path d="M56 42 C34 16 12 20 14 42 C16 60 40 56 56 46Z" fill="${c.main}" stroke="#FFFDF9" stroke-width="4"/>
        <path d="M64 42 C86 16 108 20 106 42 C104 60 80 56 64 46Z" fill="${c.main}" stroke="#FFFDF9" stroke-width="4"/>
        <path d="M24 30 V50 M36 26 V52 M84 26 V52 M96 30 V50" stroke="#FFFDF9" stroke-width="3" opacity="0.7"/>
        <circle cx="60" cy="44" r="9" fill="${c.accent}" stroke="#FFFDF9" stroke-width="3.5"/>`,
    },
    {
      key: 'pearl-chain',
      name: 'Pearl Drop Bow',
      draw: (c: Palette) => `
        <path d="M56 42 C34 16 12 20 14 42 C16 60 40 56 56 46Z" fill="${c.main}" stroke="#FFFDF9" stroke-width="4.5"/>
        <path d="M64 42 C86 16 108 20 106 42 C104 60 80 56 64 46Z" fill="${c.main}" stroke="#FFFDF9" stroke-width="4.5"/>
        <circle cx="48" cy="58" r="5" fill="#FFFDF9" stroke="#E8DFD8" stroke-width="2"/><circle cx="42" cy="70" r="5" fill="#FFFDF9" stroke="#E8DFD8" stroke-width="2"/><circle cx="38" cy="82" r="5.5" fill="#FFFDF9" stroke="#E8DFD8" stroke-width="2"/>
        <circle cx="72" cy="58" r="5" fill="#FFFDF9" stroke="#E8DFD8" stroke-width="2"/><circle cx="78" cy="70" r="5" fill="#FFFDF9" stroke="#E8DFD8" stroke-width="2"/><circle cx="82" cy="82" r="5.5" fill="#FFFDF9" stroke="#E8DFD8" stroke-width="2"/>
        <circle cx="60" cy="44" r="8" fill="#FFFDF9" stroke="#E8DFD8" stroke-width="2.5"/>`,
    },
    {
      key: 'polka-bow',
      name: 'Polka Ribbon Bow',
      draw: (c: Palette) => `
        <path d="M55 44 L36 82 L48 78 L58 50Z" fill="${c.accent}" stroke="#FFFDF9" stroke-width="3.5"/>
        <path d="M65 44 L84 82 L72 78 L62 50Z" fill="${c.accent}" stroke="#FFFDF9" stroke-width="3.5"/>
        <path d="M56 42 C34 16 12 20 14 42 C16 60 40 56 56 46Z" fill="${c.main}" stroke="#FFFDF9" stroke-width="4.5"/>
        <path d="M64 42 C86 16 108 20 106 42 C104 60 80 56 64 46Z" fill="${c.main}" stroke="#FFFDF9" stroke-width="4.5"/>
        <circle cx="28" cy="36" r="3.5" fill="#FFFDF9"/><circle cx="40" cy="44" r="3" fill="#FFFDF9"/>
        <circle cx="92" cy="36" r="3.5" fill="#FFFDF9"/><circle cx="80" cy="44" r="3" fill="#FFFDF9"/>
        <circle cx="60" cy="44" r="9" fill="${c.accent}" stroke="#FFFDF9" stroke-width="3.5"/>`,
    },
    {
      key: 'puffy-velvet',
      name: 'Velvet Puff Bow',
      draw: (c: Palette) => `
        <rect x="20" y="22" width="80" height="40" rx="18" fill="${c.main}" stroke="#FFFDF9" stroke-width="5"/>
        <path d="M50 58 L36 90 L48 86 L58 60Z" fill="${c.accent}" stroke="#FFFDF9" stroke-width="3"/>
        <path d="M70 58 L84 90 L72 86 L62 60Z" fill="${c.accent}" stroke="#FFFDF9" stroke-width="3"/>
        <rect x="51" y="20" width="18" height="44" rx="8" fill="${c.accent}" stroke="#FFFDF9" stroke-width="3.5"/>`,
    },
    {
      key: 'heart-knot',
      name: 'Heart-Knot Bow',
      draw: (c: Palette) => `
        <path d="M55 44 L36 82 L48 78 L58 50Z" fill="${c.main}" stroke="#FFFDF9" stroke-width="3.5"/>
        <path d="M65 44 L84 82 L72 78 L62 50Z" fill="${c.main}" stroke="#FFFDF9" stroke-width="3.5"/>
        <path d="M56 42 C34 14 10 18 12 42 C14 62 40 56 56 46Z" fill="${c.soft}" stroke="${c.accent}" stroke-width="4.5"/>
        <path d="M64 42 C86 14 110 18 108 42 C106 62 80 56 64 46Z" fill="${c.soft}" stroke="${c.accent}" stroke-width="4.5"/>
        <path d="M60 56 C60 56 48 48 48 41 C48 37 51 34 55 34 C57 34 59 35 60 37 C61 35 63 34 65 34 C69 34 72 37 72 41 C72 48 60 56 60 56Z" fill="${c.accent}" stroke="#FFFDF9" stroke-width="2.5"/>`,
    },
    {
      key: 'ruffle-bow',
      name: 'Ruffle Frill Bow',
      draw: (c: Palette) => `
        <path d="M55 44 L34 86 L49 82 L58 50Z" fill="${c.main}" stroke="#FFFDF9" stroke-width="3.5"/>
        <path d="M65 44 L86 86 L71 82 L62 50Z" fill="${c.main}" stroke="#FFFDF9" stroke-width="3.5"/>
        <circle cx="24" cy="34" r="14" fill="${c.soft}" stroke="${c.main}" stroke-width="4"/>
        <circle cx="26" cy="48" r="14" fill="${c.soft}" stroke="${c.main}" stroke-width="4"/>
        <circle cx="96" cy="34" r="14" fill="${c.soft}" stroke="${c.main}" stroke-width="4"/>
        <circle cx="94" cy="48" r="14" fill="${c.soft}" stroke="${c.main}" stroke-width="4"/>
        <ellipse cx="38" cy="42" rx="18" ry="15" fill="${c.main}" stroke="#FFFDF9" stroke-width="3.5"/>
        <ellipse cx="82" cy="42" rx="18" ry="15" fill="${c.main}" stroke="#FFFDF9" stroke-width="3.5"/>
        <circle cx="60" cy="43" r="9" fill="${c.accent}" stroke="#FFFDF9" stroke-width="3"/>`,
    },
    {
      key: 'butterfly-bow',
      name: 'Flutter Bow',
      draw: (c: Palette) => `
        <path d="M56 44 C26 10 8 24 16 44 C22 58 42 54 56 46Z" fill="${c.main}" stroke="#FFFDF9" stroke-width="4"/>
        <path d="M64 44 C94 10 112 24 104 44 C98 58 78 54 64 46Z" fill="${c.main}" stroke="#FFFDF9" stroke-width="4"/>
        <path d="M56 48 C34 56 26 76 38 84 C48 90 54 66 58 50Z" fill="${c.soft}" stroke="${c.main}" stroke-width="3.5"/>
        <path d="M64 48 C86 56 94 76 82 84 C72 90 66 66 62 50Z" fill="${c.soft}" stroke="${c.main}" stroke-width="3.5"/>
        <circle cx="60" cy="45" r="8" fill="${c.accent}" stroke="#FFFDF9" stroke-width="3"/>`,
    },
    {
      key: 'mini-pair',
      name: 'Twin Hair Bows',
      draw: (c: Palette) => `
        <g transform="translate(8, 6) scale(0.55)">
          <path d="M56 42 C34 16 12 20 14 42 C16 60 40 56 56 46Z" fill="${c.main}" stroke="#FFFDF9" stroke-width="5"/>
          <path d="M64 42 C86 16 108 20 106 42 C104 60 80 56 64 46Z" fill="${c.main}" stroke="#FFFDF9" stroke-width="5"/>
          <circle cx="60" cy="44" r="9" fill="${c.accent}" stroke="#FFFDF9" stroke-width="4"/>
        </g>
        <g transform="translate(46, 38) scale(0.55)">
          <path d="M56 42 C34 16 12 20 14 42 C16 60 40 56 56 46Z" fill="${c.accent}" stroke="#FFFDF9" stroke-width="5"/>
          <path d="M64 42 C86 16 108 20 106 42 C104 60 80 56 64 46Z" fill="${c.accent}" stroke="#FFFDF9" stroke-width="5"/>
          <circle cx="60" cy="44" r="9" fill="${c.main}" stroke="#FFFDF9" stroke-width="4"/>
        </g>`,
    },
  ];

  const charms = [
    { key: 'pure', tag: '', svg: () => '' },
    {
      key: 'pearl',
      tag: ' & Pearl',
      svg: () => `<circle cx="60" cy="64" r="6" fill="#FFFDF9" stroke="#E8DFD8" stroke-width="2.5"/>`,
    },
    {
      key: 'heart',
      tag: ' & Heart',
      svg: (c: Palette) =>
        `<path d="M60 80 C60 80 48 72 48 64 C48 60 51 57 55 57 C57 57 59 58 60 60 C61 58 63 57 65 57 C69 57 72 60 72 64 C72 72 60 80 60 80Z" fill="${c.accent}" stroke="#FFFDF9" stroke-width="2.5"/>`,
    },
    {
      key: 'cherry',
      tag: ' & Cherries',
      svg: () =>
        `<path d="M56 56 L50 74 M64 56 L70 74" stroke="#34D399" stroke-width="3" stroke-linecap="round"/><circle cx="49" cy="77" r="7" fill="#E11D48" stroke="#FFFDF9" stroke-width="2.5"/><circle cx="71" cy="77" r="7" fill="#FB7185" stroke="#FFFDF9" stroke-width="2.5"/>`,
    },
    {
      key: 'star',
      tag: ' & Star',
      svg: () =>
        `<path d="M60 56 L63 64 L71 64 L65 69 L67 77 L60 72 L53 77 L55 69 L49 64 L57 64 Z" fill="#FDE047" stroke="#FFFDF9" stroke-width="2.5" stroke-linejoin="round"/>`,
    },
    {
      key: 'lily',
      tag: ' & Lily',
      svg: () =>
        `<g transform="translate(42, 54) scale(0.36)"><path d="M50 10 C62 32 62 56 50 78 C38 56 38 32 50 10Z" fill="#FFFDF9" stroke="#F9A8D4" stroke-width="5"/><path d="M22 30 C44 36 56 50 50 74 C32 62 20 48 22 30Z" fill="#FFF1F2" stroke="#F9A8D4" stroke-width="5"/><path d="M78 30 C56 36 44 50 50 74 C68 62 80 48 78 30Z" fill="#FFF1F2" stroke="#F9A8D4" stroke-width="5"/></g>`,
    },
    {
      key: 'bell',
      tag: ' & Bell',
      svg: () =>
        `<path d="M52 60 C52 54 68 54 68 60 L72 74 H48 Z" fill="#FBBF24" stroke="#FFFDF9" stroke-width="2.5"/><circle cx="60" cy="76" r="3" fill="#D97706"/>`,
    },
    {
      key: 'sparkle',
      tag: ' & Twinkle',
      svg: () =>
        `<path d="M22 14 L24 20 L30 22 L24 24 L22 30 L20 24 L14 22 L20 20 Z M98 14 L100 20 L106 22 L100 24 L98 30 L96 24 L90 22 L96 20 Z" fill="#FDE047" stroke="#FFFDF9" stroke-width="2"/>`,
    },
    {
      key: 'crown',
      tag: ' & Crown',
      svg: () =>
        `<polygon points="48,22 50,10 56,16 60,7 64,16 70,10 72,22" fill="#FBBF24" stroke="#FFFDF9" stroke-width="2.5" stroke-linejoin="round"/>`,
    },
    {
      key: 'rose',
      tag: ' & Rosebud',
      svg: () =>
        `<circle cx="60" cy="70" r="9" fill="#FB7185" stroke="#FFFDF9" stroke-width="2.5"/><path d="M56 70 Q60 65 64 70 Q60 75 56 70Z" fill="#E11D48"/>`,
    },
    {
      key: 'clover',
      tag: ' & Clover',
      svg: () =>
        `<g fill="#4ADE80" stroke="#FFFDF9" stroke-width="2"><circle cx="56" cy="68" r="5"/><circle cx="64" cy="68" r="5"/><circle cx="60" cy="63" r="5"/><circle cx="60" cy="73" r="5"/></g>`,
    },
    {
      key: 'diamond',
      tag: ' & Gem',
      svg: () =>
        `<polygon points="52,60 68,60 73,68 60,82 47,68" fill="#93C5FD" stroke="#FFFDF9" stroke-width="2.5" stroke-linejoin="round"/>`,
    },
  ];

  let idx = 0;
  for (const b of bowStyles) {
    for (const ch of charms) {
      const palKey = PALETTE_KEYS[(idx * 3 + 1) % PALETTE_KEYS.length];
      const pal = P[palKey];
      out.push(
        make(
          `coq-${b.key}-${ch.key}`,
          `${b.name}${ch.tag}`,
          'hearts',
          '0 0 120 105',
          `${b.draw(pal)}${ch.svg(pal)}`,
          0.2
        )
      );
      idx++;
    }
  }

  // Plus 36 distinct Coquette & Romantic Keepsakes (Ballet shoes, Swans, Cameos, Teacups, Lockets, Lace Hearts)
  const romanticIcons: Array<[string, string, string]> = [
    ['coq-ballet-pink', 'Ballet Pointe Shoes', `<path d="M24 22 C18 46 18 76 30 84 C40 88 44 68 42 40 Z" fill="#FBCFE8" stroke="#FFFDF9" stroke-width="4"/><path d="M76 22 C82 46 82 76 70 84 C60 88 56 68 58 40 Z" fill="#FBCFE8" stroke="#FFFDF9" stroke-width="4"/><path d="M28 42 L40 24 M72 42 L60 24 M30 28 L70 28" stroke="#F43F5E" stroke-width="3.5" stroke-linecap="round"/>`],
    ['coq-ballet-ivory', 'Satin Ballet Shoes', `<path d="M24 22 C18 46 18 76 30 84 C40 88 44 68 42 40 Z" fill="#FFF1F2" stroke="#F9A8D4" stroke-width="4"/><path d="M76 22 C82 46 82 76 70 84 C60 88 56 68 58 40 Z" fill="#FFF1F2" stroke="#F9A8D4" stroke-width="4"/><path d="M32 30 Q50 18 68 30" fill="none" stroke="#FB7185" stroke-width="3.5"/>`],
    ['coq-swan-white', 'Princess Swan', `<path d="M24 64 C24 84 82 84 82 62 C82 50 68 48 54 52 C42 54 44 30 48 22 C52 14 38 14 34 24 C30 34 36 52 24 64Z" fill="#FFFDF9" stroke="#FBCFE8" stroke-width="4" stroke-linejoin="round"/><polygon points="36,16 38,8 42,12 46,7 48,16" fill="#FBBF24"/>`],
    ['coq-swan-pink', 'Blush Swan', `<path d="M24 64 C24 84 82 84 82 62 C82 50 68 48 54 52 C42 54 44 30 48 22 C52 14 38 14 34 24 C30 34 36 52 24 64Z" fill="#FFE4E6" stroke="#FB7185" stroke-width="4" stroke-linejoin="round"/><circle cx="38" cy="24" r="2.2" fill="#23191B"/>`],
    ['coq-cameo-rose', 'Rose Cameo Brooch', `<ellipse cx="50" cy="50" rx="30" ry="38" fill="#FDE68A" stroke="#FFFDF9" stroke-width="5"/><ellipse cx="50" cy="50" rx="22" ry="30" fill="#FB7185"/><path d="M50 66 C50 66 36 56 36 45 C36 39 41 35 45 35 C48 35 49 37 50 39 C51 37 52 35 55 35 C59 35 64 39 64 45 C64 56 50 66 50 66Z" fill="#FFFDF9"/>`],
    ['coq-cameo-swan', 'Lilac Cameo Frame', `<ellipse cx="50" cy="50" rx="30" ry="38" fill="#FFFDF9" stroke="#DDD6FE" stroke-width="5"/><ellipse cx="50" cy="50" rx="22" ry="30" fill="#C4B5FD"/><circle cx="50" cy="48" r="9" fill="#FFFDF9"/>`],
    ['coq-teacup-pink', 'Rose Porcelain Cup', `<path d="M20 42 H70 C70 72 20 72 20 42Z" fill="#FFF1F2" stroke="#F9A8D4" stroke-width="4"/><path d="M70 46 C84 46 84 62 68 62" fill="none" stroke="#F9A8D4" stroke-width="4"/><ellipse cx="45" cy="76" rx="34" ry="7" fill="#FBCFE8" stroke="#FFFDF9" stroke-width="3"/>`],
    ['coq-teacup-blue', 'Toile Teacup', `<path d="M20 42 H70 C70 72 20 72 20 42Z" fill="#EFF6FF" stroke="#93C5FD" stroke-width="4"/><path d="M70 46 C84 46 84 62 68 62" fill="none" stroke="#93C5FD" stroke-width="4"/><ellipse cx="45" cy="76" rx="34" ry="7" fill="#BAE6FD" stroke="#FFFDF9" stroke-width="3"/>`],
    ['coq-mirror-gold', 'Vintage Hand Mirror', `<rect x="44" y="64" width="12" height="30" rx="6" fill="#FBBF24" stroke="#FFFDF9" stroke-width="3"/><ellipse cx="50" cy="40" rx="24" ry="28" fill="#FDE68A" stroke="#FFFDF9" stroke-width="4"/><ellipse cx="50" cy="40" rx="17" ry="21" fill="#E0F2FE"/>`],
    ['coq-pearl-strand', 'Pearl Heart Garland', `<path d="M16 30 Q50 74 84 30" fill="none" stroke="#FFFDF9" stroke-width="8" stroke-dasharray="1 11" stroke-linecap="round"/><path d="M50 66 C50 66 38 58 38 50 C38 45 42 42 46 42 C48 42 49 44 50 46 C51 44 52 42 54 42 C58 42 62 45 62 50 C62 58 50 66 50 66Z" fill="#FB7185" stroke="#FFFDF9" stroke-width="3"/>`],
    ['coq-lace-heart', 'Lace Doily Heart', `<path d="M50 86 C50 86 12 62 12 34 C12 20 23 11 35 11 C43 11 48 16 50 21 C52 16 57 11 65 11 C77 11 88 20 88 34 C88 62 50 86 50 86Z" fill="#FFFDF9" stroke="#F9A8D4" stroke-width="6" stroke-dasharray="6 5"/><path d="M50 72 C50 72 26 55 26 37 C26 28 33 23 40 23 C45 23 48 26 50 30 C52 26 55 23 60 23 C67 23 74 28 74 37 C74 55 50 72 50 72Z" fill="#FFE4E6"/>`],
    ['coq-ribbon-heart', 'Ribbon-Tied Heart', `<path d="M50 84 C50 84 14 60 14 34 C14 21 24 13 36 13 C43 13 48 17 50 22 C52 17 57 13 64 13 C76 13 86 21 86 34 C86 60 50 84 50 84Z" fill="#FB7185" stroke="#FFFDF9" stroke-width="5"/><path d="M36 14 L44 26 L56 14" fill="none" stroke="#FFFDF9" stroke-width="4"/><circle cx="50" cy="24" r="5" fill="#FFE4E6"/>`],
    ['coq-candle', 'Coquette Candle', `<rect x="38" y="38" width="24" height="48" rx="4" fill="#FFE4E6" stroke="#FFFDF9" stroke-width="4"/><path d="M50 14 Q58 26 50 34 Q42 26 50 14Z" fill="#FDE047" stroke="#FB923C" stroke-width="2"/><path d="M30 86 H70" stroke="#FBBF24" stroke-width="6" stroke-linecap="round"/>`],
    ['coq-wax-seal', 'Rose Wax Seal', `<circle cx="50" cy="50" r="32" fill="#E11D48" stroke="#FFFDF9" stroke-width="5"/><circle cx="50" cy="50" r="22" fill="#FB7185"/><path d="M50 62 C50 62 39 54 39 46 C39 41 43 38 46 38 C48 38 49 40 50 42 C51 40 52 38 54 38 C57 38 61 41 61 46 C61 54 50 62 50 62Z" fill="#FFF1F2"/>`],
    ['coq-locket', 'Gold Heart Locket', `<circle cx="50" cy="14" r="6" fill="none" stroke="#FBBF24" stroke-width="4"/><path d="M50 86 C50 86 16 64 16 38 C16 26 25 18 36 18 C43 18 48 22 50 27 C52 22 57 18 64 18 C75 18 84 26 84 38 C84 64 50 86 50 86Z" fill="#FDE047" stroke="#FFFDF9" stroke-width="5"/><circle cx="50" cy="46" r="10" fill="#FB7185"/>`],
    ['coq-corset-shoe', 'Mary Jane Shoes', `<path d="M22 44 C18 66 22 76 46 76 H78 C84 76 84 62 72 60 L54 54 L46 44 Z" fill="#23191B" stroke="#FFFDF9" stroke-width="4"/><path d="M48 54 L60 44" stroke="#FFFDF9" stroke-width="4"/><circle cx="62" cy="44" r="4" fill="#F9A8D4"/>`],
    ['coq-parasol', 'Lace Parasol', `<path d="M14 48 A38 34 0 0 1 86 48 Z" fill="#FFF1F2" stroke="#F9A8D4" stroke-width="4"/><line x1="50" y1="12" x2="50" y2="86" stroke="#D97706" stroke-width="4" stroke-linecap="round"/><path d="M50 86 A6 6 0 0 0 62 86" fill="none" stroke="#D97706" stroke-width="4" stroke-linecap="round"/>`],
    ['coq-musicbox', 'Heart Music Box', `<rect x="20" y="42" width="60" height="40" rx="8" fill="#FBCFE8" stroke="#FFFDF9" stroke-width="4"/><polygon points="20,42 36,18 80,18 64,42" fill="#FFF1F2" stroke="#F9A8D4" stroke-width="3"/><circle cx="50" cy="62" r="7" fill="#F43F5E"/>`],
    ['coq-claw-clip', 'Pearl Hair Claw', `<rect x="22" y="34" width="56" height="24" rx="12" fill="#FDE6D8" stroke="#FFFDF9" stroke-width="4"/><circle cx="34" cy="46" r="5" fill="#FFFDF9"/><circle cx="50" cy="46" r="5" fill="#FFFDF9"/><circle cx="66" cy="46" r="5" fill="#FFFDF9"/>`],
    ['coq-ruffle-sock', 'Ruffle Bow Socks', `<path d="M32 18 H54 V62 L74 74 C80 78 76 88 66 88 H36 C28 88 28 76 32 64 Z" fill="#FFFDF9" stroke="#F9A8D4" stroke-width="4"/><path d="M30 22 Q43 28 56 22" fill="none" stroke="#FB7185" stroke-width="5"/>`],
    ['coq-lipstick-kiss', 'Velvet Kiss Mark', `<path d="M18 40 C30 22 44 26 55 34 C66 26 80 22 92 40 C74 44 64 42 55 40 C46 42 36 44 18 40Z" fill="#E11D48" stroke="#FFFDF9" stroke-width="3"/><path d="M22 44 C36 62 74 62 88 44 C72 48 38 48 22 44Z" fill="#F43F5E" stroke="#FFFDF9" stroke-width="3"/>`],
    ['coq-love-letter', 'Wax-Sealed Letter', `<rect x="12" y="18" width="86" height="54" rx="8" fill="#FFFDF9" stroke="#FBCFE8" stroke-width="4"/><path d="M14 22 L55 50 L96 22" fill="none" stroke="#F9A8D4" stroke-width="3.5"/><circle cx="55" cy="48" r="9" fill="#E11D48"/>`],
    ['coq-winged-heart', 'Cherub Wings Heart', `<path d="M38 46 C14 26 8 42 22 54 C12 58 18 68 38 60 Z" fill="#FFFDF9" stroke="#F9A8D4" stroke-width="4"/><path d="M92 46 C116 26 122 42 108 54 C118 58 112 68 92 60 Z" fill="#FFFDF9" stroke="#F9A8D4" stroke-width="4"/><path d="M65 76 C65 76 38 58 38 38 C38 26 47 20 55 20 C60 20 63 23 65 27 C67 23 70 20 75 20 C83 20 92 26 92 38 C92 58 65 76 65 76Z" fill="#FB7185" stroke="#FFFDF9" stroke-width="4.5"/>`],
    ['coq-cupid-arrow', 'Cupid Bow Arrow', `<line x1="16" y1="56" x2="100" y2="24" stroke="#E11D48" stroke-width="5.5" stroke-linecap="round"/><polygon points="106,22 86,20 96,38" fill="#E11D48"/><path d="M58 58 C58 58 40 46 40 34 C40 27 45 22 51 22 C54 22 57 24 58 27 C59 24 62 22 65 22 C71 22 76 27 76 34 C76 46 58 58 58 58Z" fill="#FB7185" stroke="#FFFDF9" stroke-width="4"/>`],
    ['coq-heart-lock', 'Secret Diary Lock', `<path d="M34 44 V30 A16 16 0 0 1 66 30 V44" fill="none" stroke="#FBBF24" stroke-width="7" stroke-linecap="round"/><path d="M50 94 C50 94 18 72 18 48 C18 36 27 28 38 28 C44 28 48 32 50 36 C52 32 56 28 62 28 C73 28 82 36 82 48 C82 72 50 94 50 94Z" fill="#F43F5E" stroke="#FFFDF9" stroke-width="5"/><circle cx="50" cy="58" r="5" fill="#FEF3C7"/>`],
    ['coq-pearl-frame', 'Oval Pearl Frame', `<ellipse cx="50" cy="50" rx="34" ry="42" fill="#FFF1F2" stroke="#FFFDF9" stroke-width="8" stroke-dasharray="1 10" stroke-linecap="round"/><ellipse cx="50" cy="50" rx="22" ry="30" fill="#FFE4E6" stroke="#F9A8D4" stroke-width="3"/>`],
    ['coq-lace-collar', 'Peter Pan Collar', `<path d="M22 30 Q36 20 50 34 Q64 20 78 30 L86 54 Q66 64 50 48 Q34 64 14 54 Z" fill="#FFFDF9" stroke="#F9A8D4" stroke-width="4" stroke-linejoin="round"/>`],
    ['coq-corset-bow', 'Laced Ribbon Heart', `<path d="M50 86 C50 86 12 62 12 34 C12 20 23 11 35 11 C43 11 48 16 50 21 C52 16 57 11 65 11 C77 11 88 20 88 34 C88 62 50 86 50 86Z" fill="#FFE4E6" stroke="#FFFDF9" stroke-width="5"/><path d="M36 32 L64 44 M64 32 L36 44 M38 50 L62 62 M62 50 L38 62" stroke="#E11D48" stroke-width="3.5" stroke-linecap="round"/>`],
    ['coq-hair-ribbon', 'Coquette Clip', `<rect x="20" y="42" width="60" height="14" rx="7" fill="#F9A8D4" stroke="#FFFDF9" stroke-width="4"/><circle cx="50" cy="49" r="9" fill="#FFFDF9" stroke="#F43F5E" stroke-width="3"/>`],
    ['coq-check-heart', 'Gingham Heart', `<path d="M50 86 C50 86 12 62 12 34 C12 20 23 11 35 11 C43 11 48 16 50 21 C52 16 57 11 65 11 C77 11 88 20 88 34 C88 62 50 86 50 86Z" fill="#FBCFE8" stroke="#FFFDF9" stroke-width="5"/><path d="M32 24 V66 M50 20 V82 M68 24 V66 M20 38 H80 M26 54 H74" stroke="#FFFDF9" stroke-width="3" opacity="0.7"/>`],
    ['coq-ribbon-garland', 'Swag Ribbon', `<path d="M10 34 Q35 64 55 34 Q75 64 100 34" fill="none" stroke="#FB7185" stroke-width="6" stroke-linecap="round"/><circle cx="55" cy="34" r="6" fill="#FFF1F2" stroke="#E11D48" stroke-width="3"/>`],
    ['coq-double-pearl', 'Double Pearl Bow', `<path d="M56 42 C34 16 12 20 14 42 C16 60 40 56 56 46Z" fill="#FFFDF9" stroke="#E8DFD8" stroke-width="4"/><path d="M64 42 C86 16 108 20 106 42 C104 60 80 56 64 46Z" fill="#FFFDF9" stroke="#E8DFD8" stroke-width="4"/><circle cx="60" cy="44" r="8" fill="#FBCFE8" stroke="#FFFDF9" stroke-width="3"/>`],
    ['coq-heart-key', 'Skeleton Key', `<circle cx="30" cy="50" r="16" fill="none" stroke="#FBBF24" stroke-width="6"/><line x1="46" y1="50" x2="86" y2="50" stroke="#FBBF24" stroke-width="6" stroke-linecap="round"/><path d="M72 50 V64 M84 50 V64" stroke="#FBBF24" stroke-width="6" stroke-linecap="round"/>`],
    ['coq-ribbon-crown', 'Ribbon Tiara', `<polygon points="14,66 18,22 38,44 55,14 72,44 92,22 96,66" fill="#FBCFE8" stroke="#FFFDF9" stroke-width="5" stroke-linejoin="round"/><circle cx="55" cy="48" r="5" fill="#E11D48"/>`],
    ['coq-perfume-bow', 'Ribbon Perfume', `<rect x="38" y="14" width="24" height="14" rx="4" fill="#FBBF24" stroke="#FFFDF9" stroke-width="3"/><rect x="24" y="34" width="52" height="58" rx="14" fill="#FFE4E6" stroke="#FFFDF9" stroke-width="4"/><circle cx="50" cy="36" r="6" fill="#FB7185"/>`],
    ['coq-rose-wreath', 'Rosebud Wreath', `<circle cx="50" cy="50" r="32" fill="none" stroke="#86EFAC" stroke-width="7"/><circle cx="24" cy="32" r="8" fill="#FB7185" stroke="#FFFDF9" stroke-width="2.5"/><circle cx="76" cy="32" r="8" fill="#F9A8D4" stroke="#FFFDF9" stroke-width="2.5"/><circle cx="50" cy="82" r="8" fill="#FB7185" stroke="#FFFDF9" stroke-width="2.5"/>`],
  ];

  for (const [id, label, svg] of romanticIcons) {
    out.push(make(id, label, 'hearts', '0 0 100 100', svg, 0.18));
  }

  return out; // 144 + 36 = 180
}

// ============================================================================
// 2. LILIES, BOTANICALS & GARDEN FLORALS (160 unique blooms & arrangements)
// ============================================================================
function buildLiliesAndFlora(): StickerDefinition[] {
  const out: StickerDefinition[] = [];

  // 10 distinct lily & flower species × 8 distinct presentation styles = 80 botanicals
  const species = [
    {
      key: 'stargazer-lily',
      name: 'Stargazer Lily',
      draw: (c: Palette) => `
        <g stroke="#FFFDF9" stroke-width="3.5" stroke-linejoin="round">
          <path d="M50 10 C64 30 64 56 50 82 C36 56 36 30 50 10Z" fill="${c.main}"/>
          <path d="M16 34 C40 34 54 48 50 76 C30 68 18 52 16 34Z" fill="${c.soft}"/>
          <path d="M84 34 C60 34 46 48 50 76 C70 68 82 52 84 34Z" fill="${c.soft}"/>
          <path d="M24 72 C32 54 44 50 50 72 C42 84 30 82 24 72Z" fill="${c.main}"/>
          <path d="M76 72 C68 54 56 50 50 72 C58 84 70 82 76 72Z" fill="${c.main}"/>
        </g>
        <circle cx="50" cy="52" r="5" fill="#FDE047"/>
        <circle cx="44" cy="40" r="2" fill="${c.accent}"/><circle cx="56" cy="40" r="2" fill="${c.accent}"/><circle cx="50" cy="32" r="2" fill="${c.accent}"/>`,
    },
    {
      key: 'calla-lily',
      name: 'Calla Lily',
      draw: (c: Palette) => `
        <path d="M50 66 V94" stroke="#4ADE80" stroke-width="6" stroke-linecap="round"/>
        <path d="M50 12 C68 18 76 42 54 68 C32 62 24 38 50 12Z" fill="${c.soft}" stroke="${c.main}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M48 26 V54" stroke="#FBBF24" stroke-width="5.5" stroke-linecap="round"/>`,
    },
    {
      key: 'lily-valley',
      name: 'Lily of the Valley',
      draw: (c: Palette) => `
        <path d="M26 88 Q36 36 74 20" fill="none" stroke="#34D399" stroke-width="5" stroke-linecap="round"/>
        <path d="M28 84 Q14 52 28 32 Q40 54 28 84Z" fill="#86EFAC"/>
        <path d="M42 36 C36 36 34 48 42 48 C50 48 48 36 42 36Z" fill="${c.soft}" stroke="${c.main}" stroke-width="2.5"/>
        <path d="M56 26 C50 26 48 38 56 38 C64 38 62 26 56 26Z" fill="${c.soft}" stroke="${c.main}" stroke-width="2.5"/>
        <path d="M72 22 C66 22 64 34 72 34 C80 34 78 22 72 22Z" fill="${c.soft}" stroke="${c.main}" stroke-width="2.5"/>`,
    },
    {
      key: 'tiger-lily',
      name: 'Spotted Lily',
      draw: (c: Palette) => `
        <g stroke="#FFFDF9" stroke-width="3">
          <path d="M50 8 L60 44 L50 62 L40 44 Z" fill="${c.main}"/>
          <path d="M16 32 L46 44 L50 62 L24 52 Z" fill="${c.main}"/>
          <path d="M84 32 L54 44 L50 62 L76 52 Z" fill="${c.main}"/>
          <path d="M26 78 L46 56 L50 62 L38 84 Z" fill="${c.accent}"/>
          <path d="M74 78 L54 56 L50 62 L62 84 Z" fill="${c.accent}"/>
        </g>
        <circle cx="50" cy="48" r="5" fill="#FEF08A"/>`,
    },
    {
      key: 'water-lily',
      name: 'Water Lily',
      draw: (c: Palette) => `
        <path d="M16 68 A36 16 0 1 0 84 68 L50 66 Z" fill="#4ADE80" stroke="#FFFDF9" stroke-width="3"/>
        <path d="M50 22 L62 58 H38 Z" fill="${c.main}" stroke="#FFFDF9" stroke-width="3"/>
        <path d="M26 36 L48 60 L34 62 Z" fill="${c.soft}" stroke="#FFFDF9" stroke-width="3"/>
        <path d="M74 36 L52 60 L66 62 Z" fill="${c.soft}" stroke="#FFFDF9" stroke-width="3"/>`,
    },
    {
      key: 'peony',
      name: 'Fluffy Peony',
      draw: (c: Palette) => `
        <circle cx="50" cy="50" r="32" fill="${c.main}" stroke="#FFFDF9" stroke-width="4.5"/>
        <circle cx="38" cy="44" r="16" fill="${c.soft}" fill-opacity="0.7"/>
        <circle cx="62" cy="44" r="16" fill="${c.soft}" fill-opacity="0.7"/>
        <circle cx="50" cy="56" r="14" fill="${c.accent}" fill-opacity="0.65"/>
        <circle cx="50" cy="48" r="7" fill="#FDE047"/>`,
    },
    {
      key: 'hydrangea',
      name: 'Hydrangea Cluster',
      draw: (c: Palette) => `
        <circle cx="50" cy="46" r="28" fill="#86EFAC" stroke="#FFFDF9" stroke-width="3"/>
        <circle cx="38" cy="36" r="12" fill="${c.main}" stroke="#FFFDF9" stroke-width="2.5"/>
        <circle cx="62" cy="36" r="12" fill="${c.soft}" stroke="#FFFDF9" stroke-width="2.5"/>
        <circle cx="34" cy="56" r="12" fill="${c.soft}" stroke="#FFFDF9" stroke-width="2.5"/>
        <circle cx="66" cy="56" r="12" fill="${c.main}" stroke="#FFFDF9" stroke-width="2.5"/>
        <circle cx="50" cy="46" r="12" fill="${c.main}" stroke="#FFFDF9" stroke-width="2.5"/>`,
    },
    {
      key: 'tulip',
      name: 'Garden Tulip',
      draw: (c: Palette) => `
        <line x1="50" y1="54" x2="50" y2="92" stroke="#34D399" stroke-width="6" stroke-linecap="round"/>
        <path d="M50 78 Q28 66 30 50 Q42 62 50 78Z" fill="#4ADE80"/>
        <path d="M26 30 C26 58 74 58 74 30 L62 12 L50 26 L38 12 Z" fill="${c.main}" stroke="#FFFDF9" stroke-width="4" stroke-linejoin="round"/>`,
    },
    {
      key: 'sakura',
      name: 'Sakura Blossom',
      draw: (c: Palette) => `
        <g fill="${c.main}" stroke="#FFFDF9" stroke-width="3.5">
          <circle cx="50" cy="24" r="16"/><circle cx="75" cy="42" r="16"/><circle cx="65" cy="72" r="16"/><circle cx="35" cy="72" r="16"/><circle cx="25" cy="42" r="16"/>
        </g>
        <circle cx="50" cy="50" r="10" fill="${c.accent}"/>`,
    },
    {
      key: 'daisy',
      name: 'Garden Daisy',
      draw: (c: Palette) => `
        <g fill="${c.soft}" stroke="${c.main}" stroke-width="3">
          <ellipse cx="50" cy="20" rx="11" ry="15"/><ellipse cx="50" cy="80" rx="11" ry="15"/>
          <ellipse cx="20" cy="50" rx="15" ry="11"/><ellipse cx="80" cy="50" rx="15" ry="11"/>
          <ellipse cx="29" cy="29" rx="12" ry="12"/><ellipse cx="71" cy="29" rx="12" ry="12"/>
          <ellipse cx="29" cy="71" rx="12" ry="12"/><ellipse cx="71" cy="71" rx="12" ry="12"/>
        </g>
        <circle cx="50" cy="50" r="14" fill="#FBBF24" stroke="#FFFDF9" stroke-width="3.5"/>`,
    },
  ];

  const presentations = [
    { key: 'bloom', tag: '', wrap: (inner: string) => inner },
    {
      key: 'ribbon',
      tag: ' with Ribbon',
      wrap: (inner: string, c: Palette) =>
        `${inner}<path d="M50 76 L38 92 L48 90 L50 78 L52 90 L62 92 Z" fill="${c.accent}" stroke="#FFFDF9" stroke-width="2"/><circle cx="50" cy="76" r="5" fill="${c.main}"/>`,
    },
    {
      key: 'bouquet',
      tag: ' Bouquet',
      wrap: (inner: string, c: Palette) =>
        `<polygon points="22,48 78,48 50,96" fill="#F5EFEA" stroke="#D6C7B2" stroke-width="3" stroke-linejoin="round"/><g transform="translate(12, -4) scale(0.76)">${inner}</g><circle cx="50" cy="72" r="5" fill="${c.accent}"/>`,
    },
    {
      key: 'vase',
      tag: ' in Vase',
      wrap: (inner: string, c: Palette) =>
        `<g transform="translate(14, -6) scale(0.72)">${inner}</g><path d="M36 56 H64 L70 90 H30 Z" fill="${c.soft}" stroke="${c.main}" stroke-width="4" stroke-linejoin="round"/>`,
    },
    {
      key: 'stamp',
      tag: ' Pressed Frame',
      wrap: (inner: string, c: Palette) =>
        `<rect x="10" y="10" width="80" height="80" rx="12" fill="#FFFDF9" stroke="${c.main}" stroke-width="4" stroke-dasharray="6 4"/><g transform="translate(14, 14) scale(0.72)">${inner}</g>`,
    },
    {
      key: 'dew',
      tag: ' & Twinkle',
      wrap: (inner: string) =>
        `${inner}<path d="M82 14 L84 22 L92 24 L84 26 L82 34 L80 26 L72 24 L80 22 Z" fill="#FDE047" stroke="#FFFDF9" stroke-width="2"/>`,
    },
    {
      key: 'duo',
      tag: ' Pair',
      wrap: (inner: string) =>
        `<g transform="translate(4, 14) scale(0.62)">${inner}</g><g transform="translate(36, 4) scale(0.62)">${inner}</g>`,
    },
    {
      key: 'smiley',
      tag: ' Smiley',
      wrap: (inner: string) =>
        `${inner}<circle cx="44" cy="48" r="2.6" fill="#23191B"/><circle cx="56" cy="48" r="2.6" fill="#23191B"/><path d="M46 54 Q50 58 54 54" fill="none" stroke="#23191B" stroke-width="2.2" stroke-linecap="round"/>`,
    },
  ];

  let idx = 0;
  for (const sp of species) {
    for (const pr of presentations) {
      const pal = P[PALETTE_KEYS[(idx * 3) % PALETTE_KEYS.length]];
      out.push(
        make(
          `flr-${sp.key}-${pr.key}`,
          `${sp.name}${pr.tag}`,
          'sky',
          '0 0 100 100',
          pr.wrap(sp.draw(pal), pal),
          0.18
        )
      );
      idx++;
    }
  }

  // Plus 80 unique Botanicals, Celestials, Clouds, Stars, Rainbows, Butterflies
  const skyItems: Array<[string, string, string]> = [
    ['sky-orchid', 'Purple Orchid', `<circle cx="50" cy="30" r="14" fill="#DDD6FE" stroke="#FFFDF9" stroke-width="3"/><circle cx="30" cy="48" r="14" fill="#C4B5FD" stroke="#FFFDF9" stroke-width="3"/><circle cx="70" cy="48" r="14" fill="#C4B5FD" stroke="#FFFDF9" stroke-width="3"/><circle cx="50" cy="64" r="14" fill="#A78BFA" stroke="#FFFDF9" stroke-width="3"/><circle cx="50" cy="48" r="8" fill="#FDE047"/>`],
    ['sky-hibiscus', 'Coral Hibiscus', `<g fill="#FB7185" stroke="#FFFDF9" stroke-width="3"><circle cx="50" cy="24" r="16"/><circle cx="74" cy="42" r="16"/><circle cx="64" cy="70" r="16"/><circle cx="36" cy="70" r="16"/><circle cx="26" cy="42" r="16"/></g><line x1="50" y1="50" x2="72" y2="28" stroke="#FDE047" stroke-width="5" stroke-linecap="round"/>`],
    ['sky-lavender', 'Lavender Bundle', `<path d="M38 86 L46 22 M50 86 L50 18 M62 86 L54 22" stroke="#4ADE80" stroke-width="3.5"/><g fill="#A78BFA"><circle cx="46" cy="26" r="5"/><circle cx="44" cy="38" r="5"/><circle cx="50" cy="22" r="5"/><circle cx="50" cy="34" r="5"/><circle cx="54" cy="26" r="5"/><circle cx="56" cy="38" r="5"/></g><path d="M40 68 L60 68" stroke="#F9A8D4" stroke-width="6" stroke-linecap="round"/>`],
    ['sky-babysbreath', "Baby's Breath", `<path d="M50 88 V46 M50 62 L32 34 M50 56 L68 32" stroke="#4ADE80" stroke-width="3.5" stroke-linecap="round"/><g fill="#FFFDF9" stroke="#E8DFD8" stroke-width="2"><circle cx="32" cy="32" r="7"/><circle cx="48" cy="24" r="7"/><circle cx="68" cy="30" r="7"/><circle cx="40" cy="44" r="6"/><circle cx="60" cy="44" r="6"/></g>`],
    ['sky-sunflower', 'Golden Sunflower', `<g fill="#FACC15" stroke="#FFFDF9" stroke-width="2.5"><ellipse cx="50" cy="18" rx="9" ry="15"/><ellipse cx="50" cy="82" rx="9" ry="15"/><ellipse cx="18" cy="50" rx="15" ry="9"/><ellipse cx="82" cy="50" rx="15" ry="9"/><ellipse cx="28" cy="28" rx="11" ry="11"/><ellipse cx="72" cy="28" rx="11" ry="11"/><ellipse cx="28" cy="72" rx="11" ry="11"/><ellipse cx="72" cy="72" rx="11" ry="11"/></g><circle cx="50" cy="50" r="18" fill="#78350F" stroke="#FFFDF9" stroke-width="3"/>`],
    ['sky-clover', 'Four-Leaf Clover', `<path d="M50 56 Q50 84 62 90" fill="none" stroke="#22C55E" stroke-width="6" stroke-linecap="round"/><g fill="#4ADE80" stroke="#FFFDF9" stroke-width="4"><circle cx="50" cy="28" r="16"/><circle cx="50" cy="64" r="16"/><circle cx="32" cy="46" r="16"/><circle cx="68" cy="46" r="16"/></g>`],
    ['sky-cloud-happy', 'Happy Cloud', `<path d="M24 68 H78 C88 68 94 60 94 50 C94 41 87 34 78 33 C76 20 64 12 52 12 C41 12 32 18 28 27 C24 25 20 24 16 24 C8 24 4 33 4 45 C4 58 14 68 24 68Z" fill="#FFFDF9" stroke="#CBD5E1" stroke-width="4"/><circle cx="40" cy="46" r="3" fill="#23191B"/><circle cx="60" cy="46" r="3" fill="#23191B"/><ellipse cx="32" cy="52" rx="4" ry="2.5" fill="#FDA4AF"/><ellipse cx="68" cy="52" rx="4" ry="2.5" fill="#FDA4AF"/>`],
    ['sky-cloud-rain', 'Pastel Rain Cloud', `<path d="M24 58 H78 C88 58 94 50 94 40 C94 31 87 24 78 23 C76 10 64 4 52 4 C41 4 32 10 28 19 C14 19 6 29 6 41 C6 50 14 58 24 58Z" fill="#E0F2FE" stroke="#93C5FD" stroke-width="4"/><path d="M32 70 V84 M50 72 V88 M68 70 V84" stroke="#60A5FA" stroke-width="5" stroke-linecap="round"/>`],
    ['sky-rainbow-arch', 'Pastel Rainbow', `<path d="M12 72 A38 38 0 0 1 88 72" fill="none" stroke="#FB7185" stroke-width="9" stroke-linecap="round"/><path d="M21 72 A29 29 0 0 1 79 72" fill="none" stroke="#FDE047" stroke-width="9" stroke-linecap="round"/><path d="M30 72 A20 20 0 0 1 70 72" fill="none" stroke="#93C5FD" stroke-width="9" stroke-linecap="round"/>`],
    ['sky-crescent', 'Dreamy Crescent', `<path d="M62 16 A34 34 0 1 0 84 72 A26 26 0 1 1 62 16Z" fill="#FDE047" stroke="#FFFDF9" stroke-width="5" stroke-linejoin="round"/>`],
    ['sky-moon-bow', 'Moon with Bow', `<path d="M62 16 A34 34 0 1 0 84 72 A26 26 0 1 1 62 16Z" fill="#FEF08A" stroke="#FFFDF9" stroke-width="4"/><circle cx="38" cy="36" r="7" fill="#FB7185" stroke="#FFFDF9" stroke-width="2.5"/>`],
    ['sky-twin-stars', 'Twin Gold Stars', `<path d="M40 12 L47 32 L68 32 L51 44 L57 64 L40 52 L23 64 L29 44 L12 32 L33 32Z" fill="#FCD34D" stroke="#FFFDF9" stroke-width="4"/><path d="M74 52 L78 63 L89 63 L80 70 L84 81 L74 74 L64 81 L68 70 L59 63 L70 63Z" fill="#F9A8D4" stroke="#FFFDF9" stroke-width="3"/>`],
    ['sky-sparkle-cluster', 'Twinkle Dust', `<path d="M44 10 C46 32 58 44 80 46 C58 48 46 60 44 82 C42 60 30 48 8 46 C30 44 42 32 44 10Z" fill="#FDE047" stroke="#FFFDF9" stroke-width="4"/><path d="M78 60 C79 70 84 75 94 76 C84 77 79 82 78 92 C77 82 72 77 62 76 C72 75 77 70 78 60Z" fill="#FB7185" stroke="#FFFDF9" stroke-width="3"/>`],
    ['sky-butterfly-pink', 'Monarch Blush', `<ellipse cx="32" cy="36" rx="20" ry="16" transform="rotate(-18 32 36)" fill="#F9A8D4" stroke="#FFFDF9" stroke-width="4"/><ellipse cx="68" cy="36" rx="20" ry="16" transform="rotate(18 68 36)" fill="#F9A8D4" stroke="#FFFDF9" stroke-width="4"/><ellipse cx="35" cy="60" rx="14" ry="12" fill="#FBCFE8" stroke="#FFFDF9" stroke-width="3"/><ellipse cx="65" cy="60" rx="14" ry="12" fill="#FBCFE8" stroke="#FFFDF9" stroke-width="3"/><rect x="46" y="24" width="8" height="44" rx="4" fill="#23191B"/>`],
    ['sky-butterfly-sky', 'Morpho Sky', `<ellipse cx="32" cy="36" rx="20" ry="16" transform="rotate(-18 32 36)" fill="#93C5FD" stroke="#FFFDF9" stroke-width="4"/><ellipse cx="68" cy="36" rx="20" ry="16" transform="rotate(18 68 36)" fill="#93C5FD" stroke="#FFFDF9" stroke-width="4"/><ellipse cx="35" cy="60" rx="14" ry="12" fill="#DBEAFE" stroke="#FFFDF9" stroke-width="3"/><ellipse cx="65" cy="60" rx="14" ry="12" fill="#DBEAFE" stroke="#FFFDF9" stroke-width="3"/><rect x="46" y="24" width="8" height="44" rx="4" fill="#1E3A8A"/>`],
    ['sky-planet-saturn', 'Pastel Saturn', `<circle cx="50" cy="50" r="22" fill="#C4B5FD" stroke="#FFFDF9" stroke-width="4"/><ellipse cx="50" cy="50" rx="42" ry="11" transform="rotate(-18 50 50)" fill="none" stroke="#FDE047" stroke-width="6"/>`],
    ['sky-shell-pearl', 'Pearl Shell', `<path d="M16 64 C16 28 84 28 84 64 L68 78 H32 Z" fill="#FFE4E6" stroke="#FFFDF9" stroke-width="4"/><circle cx="50" cy="62" r="10" fill="#FFFDF9" stroke="#E8DFD8" stroke-width="2.5"/>`],
    ['sky-jellyfish', 'Pastel Jellyfish', `<path d="M22 48 C22 20 78 20 78 48 Z" fill="#F9A8D4" stroke="#FFFDF9" stroke-width="4"/><path d="M32 48 Q28 70 36 86 M50 48 Q54 70 46 88 M68 48 Q72 70 64 86" fill="none" stroke="#FBCFE8" stroke-width="5" stroke-linecap="round"/>`],
    ['sky-starfish', 'Coral Starfish', `<path d="M50 12 L59 38 L86 38 L64 54 L72 82 L50 65 L28 82 L36 54 L14 38 L41 38 Z" fill="#FDA4AF" stroke="#FFFDF9" stroke-width="4" stroke-linejoin="round"/>`],
    ['sky-mushroom', 'Fairy Toadstool', `<rect x="38" y="54" width="24" height="34" rx="10" fill="#FFFBEB" stroke="#E8DFD8" stroke-width="4"/><path d="M14 56 C14 20 86 20 86 56 Z" fill="#FB7185" stroke="#FFFDF9" stroke-width="5"/><circle cx="36" cy="40" r="5" fill="#FFFDF9"/><circle cx="62" cy="36" r="6" fill="#FFFDF9"/>`],
  ];

  // Expand the 20 celestial/ocean items across 4 unique atmospheric treatments (plain, halo, pastel-tint, framed) = 80
  for (let i = 0; i < skyItems.length; i++) {
    const [baseId, label, svg] = skyItems[i];
    out.push(make(baseId, label, 'sky', '0 0 100 100', svg));
    out.push(
      make(
        `${baseId}-halo`,
        `${label} Halo`,
        'sky',
        '0 0 100 100',
        `${svg}<ellipse cx="50" cy="12" rx="22" ry="6" fill="none" stroke="#FDE047" stroke-width="4"/>`
      )
    );
    out.push(
      make(
        `${baseId}-frame`,
        `${label} Stamp`,
        'sky',
        '0 0 100 100',
        `<rect x="8" y="8" width="84" height="84" rx="16" fill="#FFFDF9" stroke="#F9A8D4" stroke-width="4"/><g transform="translate(12, 12) scale(0.76)">${svg}</g>`
      )
    );
    out.push(
      make(
        `${baseId}-spark`,
        `${label} Glow`,
        'sky',
        '0 0 100 100',
        `<circle cx="50" cy="50" r="40" fill="#FFF1F2" stroke="#FFFDF9" stroke-width="4"/><g transform="translate(10, 10) scale(0.8)">${svg}</g>`
      )
    );
  }

  return out; // 80 + 80 = 160
}

// ============================================================================
// 3. CRITTERS & COZY PALS (140 distinct animal poses & characters)
// ============================================================================
function buildCritters(): StickerDefinition[] {
  const out: StickerDefinition[] = [];

  const critters: Array<{ key: string; name: string; svg: (c: Palette) => string }> = [
    {
      key: 'capybara',
      name: 'Yuzu Capybara',
      svg: (c) => `
        <ellipse cx="50" cy="60" rx="36" ry="28" fill="${c.main}" stroke="#FFFDF9" stroke-width="5"/>
        <circle cx="30" cy="38" r="8" fill="${c.main}" stroke="#FFFDF9" stroke-width="3"/>
        <circle cx="70" cy="38" r="8" fill="${c.main}" stroke="#FFFDF9" stroke-width="3"/>
        <circle cx="50" cy="24" r="11" fill="#FB923C" stroke="#FFFDF9" stroke-width="3"/>
        <path d="M50 13 L56 8" stroke="#22C55E" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M35 54 H44 M56 54 H65" stroke="#23191B" stroke-width="3" stroke-linecap="round"/>
        <ellipse cx="50" cy="62" rx="7" ry="4.5" fill="${c.ink}"/>`,
    },
    {
      key: 'axolotl',
      name: 'Bubble Axolotl',
      svg: (c) => `
        <path d="M18 40 L6 32 M16 50 L4 50 M18 60 L6 68 M82 40 L94 32 M84 50 L96 50 M82 60 L94 68" stroke="${c.accent}" stroke-width="6" stroke-linecap="round"/>
        <ellipse cx="50" cy="54" rx="34" ry="26" fill="${c.main}" stroke="#FFFDF9" stroke-width="5"/>
        <circle cx="37" cy="50" r="3.5" fill="#23191B"/><circle cx="63" cy="50" r="3.5" fill="#23191B"/>
        <path d="M42 58 Q50 64 58 58" fill="none" stroke="#23191B" stroke-width="2.5" stroke-linecap="round"/>`,
    },
    {
      key: 'otter',
      name: 'Sea Otter',
      svg: (c) => `
        <circle cx="28" cy="30" r="10" fill="${c.main}" stroke="#FFFDF9" stroke-width="4"/><circle cx="72" cy="30" r="10" fill="${c.main}" stroke="#FFFDF9" stroke-width="4"/>
        <ellipse cx="50" cy="56" rx="34" ry="30" fill="${c.main}" stroke="#FFFDF9" stroke-width="5"/>
        <ellipse cx="50" cy="62" rx="22" ry="18" fill="${c.soft}"/>
        <circle cx="38" cy="50" r="3.2" fill="#23191B"/><circle cx="62" cy="50" r="3.2" fill="#23191B"/>
        <ellipse cx="50" cy="57" rx="4.5" ry="3" fill="#23191B"/>`,
    },
    {
      key: 'fawn',
      name: 'Flower Fawn',
      svg: (c) => `
        <ellipse cx="24" cy="36" rx="14" ry="7" transform="rotate(-24 24 36)" fill="${c.main}" stroke="#FFFDF9" stroke-width="3"/>
        <ellipse cx="76" cy="36" rx="14" ry="7" transform="rotate(24 76 36)" fill="${c.main}" stroke="#FFFDF9" stroke-width="3"/>
        <ellipse cx="50" cy="56" rx="30" ry="28" fill="${c.main}" stroke="#FFFDF9" stroke-width="5"/>
        <circle cx="40" cy="38" r="3" fill="#FFFDF9"/><circle cx="60" cy="38" r="3" fill="#FFFDF9"/>
        <circle cx="38" cy="54" r="3.2" fill="#23191B"/><circle cx="62" cy="54" r="3.2" fill="#23191B"/>
        <circle cx="50" cy="63" r="3.5" fill="#23191B"/>`,
    },
    {
      key: 'maltese',
      name: 'Fluffy Maltese',
      svg: (c) => `
        <ellipse cx="22" cy="50" rx="14" ry="22" fill="${c.soft}" stroke="#FFFDF9" stroke-width="4"/>
        <ellipse cx="78" cy="50" rx="14" ry="22" fill="${c.soft}" stroke="#FFFDF9" stroke-width="4"/>
        <circle cx="50" cy="52" r="30" fill="#FFFDF9" stroke="#E8DFD8" stroke-width="4"/>
        <circle cx="40" cy="48" r="3.5" fill="#23191B"/><circle cx="60" cy="48" r="3.5" fill="#23191B"/>
        <circle cx="50" cy="55" r="3.5" fill="#23191B"/>
        <path d="M50 24 L42 16 L42 28 Z M50 24 L58 16 L58 28 Z" fill="${c.accent}"/>`,
    },
    {
      key: 'bunny-lop',
      name: 'Lop-Ear Bunny',
      svg: (c) => `
        <ellipse cx="20" cy="58" rx="11" ry="26" transform="rotate(14 20 58)" fill="${c.main}" stroke="#FFFDF9" stroke-width="4"/>
        <ellipse cx="80" cy="58" rx="11" ry="26" transform="rotate(-14 80 58)" fill="${c.main}" stroke="#FFFDF9" stroke-width="4"/>
        <ellipse cx="50" cy="50" rx="30" ry="26" fill="${c.soft}" stroke="#FFFDF9" stroke-width="5"/>
        <circle cx="40" cy="48" r="3" fill="#23191B"/><circle cx="60" cy="48" r="3" fill="#23191B"/>
        <ellipse cx="50" cy="54" rx="3" ry="2" fill="#FB7185"/>`,
    },
    {
      key: 'lamb',
      name: 'Cloud Lamb',
      svg: (c) => `
        <circle cx="50" cy="52" r="32" fill="#FFFDF9" stroke="${c.main}" stroke-width="6" stroke-dasharray="14 4"/>
        <ellipse cx="50" cy="56" rx="22" ry="18" fill="${c.soft}"/>
        <circle cx="42" cy="54" r="3" fill="#23191B"/><circle cx="58" cy="54" r="3" fill="#23191B"/>
        <ellipse cx="35" cy="60" rx="4" ry="2.5" fill="#FDA4AF"/><ellipse cx="65" cy="60" rx="4" ry="2.5" fill="#FDA4AF"/>`,
    },
    {
      key: 'bear-tea',
      name: 'Teacup Bear',
      svg: (c) => `
        <circle cx="34" cy="24" r="10" fill="#FDE6D8" stroke="#FFFDF9" stroke-width="3"/>
        <circle cx="66" cy="24" r="10" fill="#FDE6D8" stroke="#FFFDF9" stroke-width="3"/>
        <circle cx="50" cy="38" r="22" fill="#FDE6D8" stroke="#FFFDF9" stroke-width="4"/>
        <circle cx="43" cy="36" r="2.6" fill="#23191B"/><circle cx="57" cy="36" r="2.6" fill="#23191B"/>
        <path d="M22 48 H78 C78 86 22 86 22 48Z" fill="${c.main}" stroke="#FFFDF9" stroke-width="4"/>`,
    },
    {
      key: 'kitty-peek',
      name: 'Peeking Kitty',
      svg: (c) => `
        <path d="M22 48 L18 16 L44 32 Z M78 48 L82 16 L56 32 Z" fill="${c.main}" stroke="#FFFDF9" stroke-width="4"/>
        <ellipse cx="50" cy="58" rx="34" ry="26" fill="${c.main}" stroke="#FFFDF9" stroke-width="4"/>
        <circle cx="38" cy="54" r="3.2" fill="#23191B"/><circle cx="62" cy="54" r="3.2" fill="#23191B"/>
        <circle cx="32" cy="76" r="8" fill="${c.soft}" stroke="#FFFDF9" stroke-width="3"/>
        <circle cx="68" cy="76" r="8" fill="${c.soft}" stroke="#FFFDF9" stroke-width="3"/>`,
    },
    {
      key: 'frog-lilypad',
      name: 'Lilypad Frog',
      svg: (c) => `
        <ellipse cx="50" cy="78" rx="38" ry="12" fill="#4ADE80" stroke="#FFFDF9" stroke-width="3"/>
        <circle cx="36" cy="40" r="11" fill="${c.main}" stroke="#FFFDF9" stroke-width="3"/>
        <circle cx="64" cy="40" r="11" fill="${c.main}" stroke="#FFFDF9" stroke-width="3"/>
        <ellipse cx="50" cy="58" rx="28" ry="20" fill="${c.main}" stroke="#FFFDF9" stroke-width="4"/>
        <circle cx="36" cy="40" r="4" fill="#23191B"/><circle cx="64" cy="40" r="4" fill="#23191B"/>`,
    },
    {
      key: 'hamster',
      name: 'Chubby Hamster',
      svg: (c) => `
        <circle cx="28" cy="28" r="11" fill="${c.main}" stroke="#FFFDF9" stroke-width="4"/><circle cx="72" cy="28" r="11" fill="${c.main}" stroke="#FFFDF9" stroke-width="4"/>
        <ellipse cx="50" cy="56" rx="36" ry="30" fill="${c.main}" stroke="#FFFDF9" stroke-width="5"/>
        <circle cx="38" cy="50" r="3.2" fill="#23191B"/><circle cx="62" cy="50" r="3.2" fill="#23191B"/>
        <circle cx="28" cy="60" r="8" fill="#FDA4AF" fill-opacity="0.65"/><circle cx="72" cy="60" r="8" fill="#FDA4AF" fill-opacity="0.65"/>`,
    },
    {
      key: 'panda-boba',
      name: 'Panda Pals',
      svg: (c) => `
        <circle cx="26" cy="26" r="12" fill="#23191B" stroke="#FFFDF9" stroke-width="3"/><circle cx="74" cy="26" r="12" fill="#23191B" stroke="#FFFDF9" stroke-width="3"/>
        <ellipse cx="50" cy="54" rx="34" ry="30" fill="#FFFDF9" stroke="${c.main}" stroke-width="4"/>
        <ellipse cx="36" cy="50" rx="8" ry="10" fill="#23191B"/><ellipse cx="64" cy="50" rx="8" ry="10" fill="#23191B"/>
        <circle cx="37" cy="49" r="2.5" fill="#FFFDF9"/><circle cx="63" cy="49" r="2.5" fill="#FFFDF9"/>`,
    },
    {
      key: 'penguin',
      name: 'Cozy Penguin',
      svg: (c) => `
        <ellipse cx="50" cy="54" rx="32" ry="34" fill="#64748B" stroke="#FFFDF9" stroke-width="5"/>
        <ellipse cx="50" cy="60" rx="22" ry="22" fill="#FFFDF9"/>
        <circle cx="40" cy="48" r="3" fill="#23191B"/><circle cx="60" cy="48" r="3" fill="#23191B"/>
        <polygon points="50,51 44,58 56,58" fill="#FBBF24"/>
        <rect x="28" y="68" width="44" height="10" rx="5" fill="${c.main}"/>`,
    },
    {
      key: 'duckling',
      name: 'Rainhat Duckling',
      svg: (c) => `
        <circle cx="50" cy="58" r="30" fill="#FEF08A" stroke="#FFFDF9" stroke-width="5"/>
        <path d="M22 36 C28 16 72 16 78 36 Z" fill="${c.main}" stroke="#FFFDF9" stroke-width="3"/>
        <circle cx="40" cy="52" r="3" fill="#23191B"/><circle cx="60" cy="52" r="3" fill="#23191B"/>
        <ellipse cx="50" cy="60" rx="10" ry="5" fill="#FB923C"/>`,
    },
  ];

  // 14 distinct animal characters × 5 poses/props × 2 signature palettes = 140 unique critters
  const moods = [
    { key: 'happy', tag: '', extra: '' },
    { key: 'bow', tag: ' (Bow)', extra: '<path d="M50 18 L40 12 L40 24 Z M50 18 L60 12 L60 24 Z" fill="#FB7185" stroke="#FFFDF9" stroke-width="2"/><circle cx="50" cy="18" r="3.5" fill="#E11D48"/>' },
    { key: 'lily', tag: ' & Lily', extra: '<circle cx="80" cy="76" r="12" fill="#FFFDF9" stroke="#F9A8D4" stroke-width="3"/><circle cx="80" cy="76" r="4" fill="#FDE047"/>' },
    { key: 'heart', tag: ' Love', extra: '<path d="M80 30 C80 30 70 23 70 16 C70 12 73 9 76 9 C78 9 79 11 80 13 C81 11 82 9 84 9 C87 9 90 12 90 16 C90 23 80 30 80 30Z" fill="#FB7185" stroke="#FFFDF9" stroke-width="2.5"/>' },
    { key: 'crown', tag: ' Royal', extra: '<polygon points="36,20 39,8 46,14 50,5 54,14 61,8 64,20" fill="#FBBF24" stroke="#FFFDF9" stroke-width="2.5" stroke-linejoin="round"/>' },
  ];

  critters.forEach((cr, idx) => {
    moods.forEach((md, mIdx) => {
      const pal1 = P[PALETTE_KEYS[(idx + mIdx) % PALETTE_KEYS.length]];
      const pal2 = P[PALETTE_KEYS[(idx + mIdx + 5) % PALETTE_KEYS.length]];
      out.push(
        make(
          `crt-${cr.key}-${md.key}-a`,
          `${cr.name}${md.tag}`,
          'animals',
          '0 0 100 100',
          `${cr.svg(pal1)}${md.extra}`
        ),
        make(
          `crt-${cr.key}-${md.key}-b`,
          `${cr.name}${md.tag} II`,
          'animals',
          '0 0 100 100',
          `<rect x="6" y="6" width="88" height="88" rx="44" fill="${pal2.soft}" stroke="#FFFDF9" stroke-width="4"/><g transform="translate(8, 8) scale(0.84)">${cr.svg(pal2)}${md.extra}</g>`
        )
      );
    });
  });

  return out; // 140
}

// ============================================================================
// 4. BAKERY, BOBA & TEA SWEETS (140 distinct treats)
// ============================================================================
function buildBakeryAndTea(): StickerDefinition[] {
  const out: StickerDefinition[] = [];

  const treats: Array<{ key: string; name: string; svg: (c: Palette) => string }> = [
    {
      key: 'shortcake',
      name: 'Ribbon Cake',
      svg: (c) => `
        <rect x="20" y="40" width="60" height="44" rx="8" fill="${c.soft}" stroke="#FFFDF9" stroke-width="4"/>
        <path d="M20 52 Q35 60 50 52 Q65 60 80 52" fill="none" stroke="${c.main}" stroke-width="7" stroke-linecap="round"/>
        <circle cx="50" cy="30" r="9" fill="${c.accent}" stroke="#FFFDF9" stroke-width="3"/>`,
    },
    {
      key: 'bento-cake',
      name: 'Heart Bento Cake',
      svg: (c) => `
        <ellipse cx="50" cy="58" rx="34" ry="24" fill="${c.main}" stroke="#FFFDF9" stroke-width="5"/>
        <ellipse cx="50" cy="48" rx="34" ry="20" fill="${c.soft}" stroke="#FFFDF9" stroke-width="4"/>
        <path d="M50 58 C50 58 38 50 38 43 C38 39 41 36 45 36 C47 36 49 37 50 39 C51 37 53 36 55 36 C59 36 62 39 62 43 C62 50 50 58 50 58Z" fill="${c.accent}"/>`,
    },
    {
      key: 'strawberry',
      name: 'Glazed Strawberry',
      svg: (c) => `
        <path d="M50 90 C28 90 18 58 22 40 C26 24 38 22 50 22 C62 22 74 24 78 40 C82 58 72 90 50 90Z" fill="${c.main}" stroke="#FFFDF9" stroke-width="5"/>
        <path d="M32 26 C36 14 45 12 50 20 C55 12 64 14 68 26 C60 30 40 30 32 26Z" fill="#4ADE80" stroke="#FFFDF9" stroke-width="3"/>
        <circle cx="40" cy="48" r="2.5" fill="#FFFBEB"/><circle cx="54" cy="44" r="2.5" fill="#FFFBEB"/><circle cx="48" cy="64" r="2.5" fill="#FFFBEB"/>`,
    },
    {
      key: 'cherries',
      name: 'Ribbon Cherries',
      svg: (c) => `
        <path d="M34 58 C38 34 50 20 62 14 C62 28 65 44 68 58" fill="none" stroke="#34D399" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="32" cy="68" r="16" fill="${c.accent}" stroke="#FFFDF9" stroke-width="4"/>
        <circle cx="68" cy="70" r="16" fill="${c.main}" stroke="#FFFDF9" stroke-width="4"/>`,
    },
    {
      key: 'boba',
      name: 'Pearl Milk Tea',
      svg: (c) => `
        <path d="M56 10 L62 32" stroke="${c.accent}" stroke-width="7" stroke-linecap="round"/>
        <path d="M26 36 H74 L67 92 H33 Z" fill="${c.main}" stroke="#FFFDF9" stroke-width="4" stroke-linejoin="round"/>
        <circle cx="42" cy="82" r="4.5" fill="#4A352F"/><circle cx="52" cy="84" r="4.5" fill="#4A352F"/><circle cx="61" cy="80" r="4.5" fill="#4A352F"/>`,
    },
    {
      key: 'macaron',
      name: 'Cream Macaron',
      svg: (c) => `
        <path d="M18 44 C18 24 82 24 82 44 Z" fill="${c.main}" stroke="#FFFDF9" stroke-width="4"/>
        <rect x="16" y="44" width="68" height="12" rx="6" fill="${c.soft}" stroke="#FFFDF9" stroke-width="3"/>
        <path d="M18 56 C18 74 82 74 82 56 Z" fill="${c.main}" stroke="#FFFDF9" stroke-width="4"/>`,
    },
    {
      key: 'cupcake',
      name: 'Swirl Cupcake',
      svg: (c) => `
        <path d="M24 58 H76 L69 92 H31 Z" fill="#FDE68A" stroke="#FFFDF9" stroke-width="4"/>
        <path d="M18 56 C18 30 82 30 82 56 Z" fill="${c.main}" stroke="#FFFDF9" stroke-width="4"/>
        <circle cx="50" cy="24" r="7" fill="${c.accent}" stroke="#FFFDF9" stroke-width="3"/>`,
    },
    {
      key: 'donut',
      name: 'Sprinkle Donut',
      svg: (c) => `
        <circle cx="50" cy="50" r="34" fill="#FDBA74" stroke="#FFFDF9" stroke-width="5"/>
        <path d="M18 48 C20 24 80 24 82 48 C72 56 62 48 52 54 C42 58 32 50 18 48Z" fill="${c.main}"/>
        <circle cx="50" cy="50" r="11" fill="#FCF9F7" stroke="#FFFDF9" stroke-width="4"/>`,
    },
    {
      key: 'croissant',
      name: 'Butter Croissant',
      svg: (c) => `
        <ellipse cx="50" cy="52" rx="38" ry="19" fill="${c.main}" stroke="#FFFDF9" stroke-width="5"/>
        <path d="M34 36 Q38 52 34 68 M50 33 V71 M66 36 Q62 52 66 68" fill="none" stroke="${c.accent}" stroke-width="3.5" stroke-linecap="round"/>`,
    },
    {
      key: 'parfait',
      name: 'Berry Parfait',
      svg: (c) => `
        <polygon points="28,44 72,44 58,84 42,84" fill="${c.soft}" stroke="#FFFDF9" stroke-width="4" stroke-linejoin="round"/>
        <rect x="44" y="84" width="12" height="10" fill="#E8DFD8"/>
        <circle cx="50" cy="36" r="16" fill="${c.main}" stroke="#FFFDF9" stroke-width="4"/>
        <circle cx="50" cy="18" r="6" fill="${c.accent}"/>`,
    },
    {
      key: 'dango',
      name: 'Hanami Dango',
      svg: () => `
        <line x1="20" y1="80" x2="80" y2="20" stroke="#D6A87C" stroke-width="6" stroke-linecap="round"/>
        <circle cx="34" cy="66" r="13" fill="#86EFAC" stroke="#FFFDF9" stroke-width="3.5"/>
        <circle cx="50" cy="50" r="13" fill="#FFFDF9" stroke="#E8DFD8" stroke-width="3.5"/>
        <circle cx="66" cy="34" r="13" fill="#F9A8D4" stroke="#FFFDF9" stroke-width="3.5"/>`,
    },
    {
      key: 'tanghulu',
      name: 'Berry Tanghulu',
      svg: (c) => `
        <line x1="22" y1="84" x2="78" y2="18" stroke="#E8DFD8" stroke-width="5" stroke-linecap="round"/>
        <circle cx="38" cy="64" r="12" fill="${c.accent}" stroke="#FFFDF9" stroke-width="3"/>
        <circle cx="52" cy="48" r="12" fill="${c.main}" stroke="#FFFDF9" stroke-width="3"/>
        <circle cx="66" cy="32" r="12" fill="${c.accent}" stroke="#FFFDF9" stroke-width="3"/>`,
    },
    {
      key: 'waffle',
      name: 'Berry Waffle',
      svg: (c) => `
        <circle cx="50" cy="50" r="34" fill="#FDE68A" stroke="#FFFDF9" stroke-width="5"/>
        <path d="M26 40 H74 M24 54 H76 M40 26 V74 M56 26 V74" stroke="#D97706" stroke-width="3"/>
        <circle cx="50" cy="48" r="11" fill="${c.main}" stroke="#FFFDF9" stroke-width="3"/>`,
    },
    {
      key: 'teapot',
      name: 'Porcelain Teapot',
      svg: (c) => `
        <circle cx="50" cy="56" r="24" fill="${c.soft}" stroke="${c.main}" stroke-width="4"/>
        <path d="M72 48 C86 46 86 66 72 64 M28 52 L14 40" fill="none" stroke="${c.main}" stroke-width="5" stroke-linecap="round"/>
        <circle cx="50" cy="28" r="6" fill="${c.accent}"/>`,
    },
  ];

  // 14 distinct treats × 5 toppings/badges × 2 palettes = 140 unique treats
  const garnishes = [
    { key: 'pure', tag: '', g: '' },
    { key: 'bow', tag: ' Ribbon', g: '<path d="M50 18 L40 12 L40 24 Z M50 18 L60 12 L60 24 Z" fill="#FB7185"/><circle cx="50" cy="18" r="3.5" fill="#E11D48"/>' },
    { key: 'kawaii', tag: ' Smiley', g: '<circle cx="43" cy="56" r="2.5" fill="#23191B"/><circle cx="57" cy="56" r="2.5" fill="#23191B"/><path d="M47 61 Q50 64 53 61" fill="none" stroke="#23191B" stroke-width="2" stroke-linecap="round"/>' },
    { key: 'sparkle', tag: ' Sparkle', g: '<path d="M82 18 L84 24 L90 26 L84 28 L82 34 L80 28 L74 26 L80 24 Z" fill="#FDE047" stroke="#FFFDF9" stroke-width="2"/>' },
    { key: 'plate', tag: ' Doily', g: '' },
  ];

  treats.forEach((tr, idx) => {
    garnishes.forEach((gn, gIdx) => {
      const p1 = P[PALETTE_KEYS[(idx + gIdx) % PALETTE_KEYS.length]];
      const p2 = P[PALETTE_KEYS[(idx + gIdx + 4) % PALETTE_KEYS.length]];
      out.push(
        make(
          `swt-${tr.key}-${gn.key}-1`,
          `${tr.name}${gn.tag}`,
          'sweets',
          '0 0 100 100',
          gn.key === 'plate'
            ? `<circle cx="50" cy="52" r="40" fill="#FFFDF9" stroke="${p1.main}" stroke-width="5" stroke-dasharray="6 4"/><g transform="translate(10, 10) scale(0.8)">${tr.svg(p1)}</g>`
            : `${tr.svg(p1)}${gn.g}`
        ),
        make(
          `swt-${tr.key}-${gn.key}-2`,
          `${tr.name}${gn.tag} Special`,
          'sweets',
          '0 0 100 100',
          `<rect x="8" y="8" width="84" height="84" rx="20" fill="${p2.soft}" stroke="#FFFDF9" stroke-width="4"/><g transform="translate(10, 10) scale(0.8)">${tr.svg(p2)}${gn.g}</g>`
        )
      );
    });
  });

  return out; // 140
}

// ============================================================================
// 5. FASHION, RETRO & Y2K PROPS (120 distinct stickers)
// ============================================================================
function buildFashionProps(): StickerDefinition[] {
  const out: StickerDefinition[] = [];
  const props: Array<{ key: string; name: string; svg: (c: Palette) => string }> = [
    { key: 'cam', name: 'Retro Camera', svg: (c) => `<rect x="12" y="24" width="76" height="50" rx="12" fill="${c.main}" stroke="#FFFDF9" stroke-width="4.5"/><rect x="22" y="14" width="22" height="12" rx="4" fill="#FFFDF9"/><circle cx="50" cy="49" r="15" fill="#23191B" stroke="#FFFDF9" stroke-width="3.5"/><circle cx="50" cy="49" r="6" fill="${c.accent}"/>` },
    { key: 'phones', name: 'Headphones', svg: (c) => `<path d="M22 56 V44 A28 28 0 0 1 78 44 V56" fill="none" stroke="${c.main}" stroke-width="9" stroke-linecap="round"/><rect x="12" y="50" width="16" height="30" rx="8" fill="${c.accent}" stroke="#FFFDF9" stroke-width="3.5"/><rect x="72" y="50" width="16" height="30" rx="8" fill="${c.accent}" stroke="#FFFDF9" stroke-width="3.5"/>` },
    { key: 'shades', name: 'Heart Sunglasses', svg: (c) => `<path d="M30 58 C30 58 14 48 14 36 C14 28 20 24 25 24 C28 24 29 26 30 28 C31 26 32 24 35 24 C40 24 46 28 46 36 C46 48 30 58 30 58Z" fill="${c.main}" stroke="#FFFDF9" stroke-width="3.5"/><path d="M70 58 C70 58 54 48 54 36 C54 28 60 24 65 24 C68 24 69 26 70 28 C71 26 72 24 75 24 C80 24 86 28 86 36 C86 48 70 58 70 58Z" fill="${c.main}" stroke="#FFFDF9" stroke-width="3.5"/><path d="M45 36 H55" stroke="#FFFDF9" stroke-width="4"/>` },
    { key: 'cassette', name: 'Mixtape', svg: (c) => `<rect x="10" y="24" width="80" height="50" rx="8" fill="${c.main}" stroke="#FFFDF9" stroke-width="4.5"/><rect x="20" y="34" width="60" height="18" rx="4" fill="#FFFDF9"/><circle cx="36" cy="43" r="5" fill="${c.ink}"/><circle cx="64" cy="43" r="5" fill="${c.ink}"/>` },
    { key: 'vinyl', name: 'Vinyl Record', svg: (c) => `<circle cx="50" cy="50" r="36" fill="#23191B" stroke="#FFFDF9" stroke-width="5"/><circle cx="50" cy="50" r="14" fill="${c.main}"/><circle cx="50" cy="50" r="4" fill="#FFFDF9"/>` },
    { key: 'flip-phone', name: 'Y2K Flip Phone', svg: (c) => `<rect x="28" y="12" width="44" height="76" rx="10" fill="${c.main}" stroke="#FFFDF9" stroke-width="4.5"/><rect x="34" y="22" width="32" height="26" rx="4" fill="#FFFDF9"/><circle cx="50" cy="66" r="8" fill="${c.accent}"/>` },
    { key: 'tote', name: 'Canvas Tote', svg: (c) => `<path d="M36 36 V22 A14 14 0 0 1 64 22 V36" fill="none" stroke="${c.accent}" stroke-width="5"/><rect x="22" y="36" width="56" height="50" rx="8" fill="${c.soft}" stroke="${c.main}" stroke-width="4"/><circle cx="50" cy="60" r="9" fill="${c.accent}"/>` },
    { key: 'beret', name: 'Paris Beret', svg: (c) => `<line x1="50" y1="20" x2="50" y2="30" stroke="${c.ink}" stroke-width="5" stroke-linecap="round"/><ellipse cx="50" cy="50" rx="38" ry="20" fill="${c.main}" stroke="#FFFDF9" stroke-width="4.5"/>` },
    { key: 'wand', name: 'Fairy Wand', svg: (c) => `<line x1="50" y1="50" x2="50" y2="92" stroke="#FDE047" stroke-width="6" stroke-linecap="round"/><path d="M50 12 L58 30 L78 30 L62 42 L68 60 L50 49 L32 60 L38 42 L22 30 L42 30 Z" fill="${c.main}" stroke="#FFFDF9" stroke-width="4" stroke-linejoin="round"/>` },
    { key: 'lipstick', name: 'Velvet Lipstick', svg: (c) => `<rect x="34" y="54" width="32" height="36" rx="4" fill="#23191B" stroke="#FFFDF9" stroke-width="4"/><rect x="37" y="38" width="26" height="18" fill="#FBBF24"/><path d="M40 38 V20 L60 12 V38 Z" fill="${c.accent}" stroke="#FFFDF9" stroke-width="3"/>` },
    { key: 'dice', name: 'Lucky Dice', svg: (c) => `<rect x="20" y="20" width="60" height="60" rx="14" fill="${c.main}" stroke="#FFFDF9" stroke-width="4.5"/><circle cx="36" cy="36" r="4.5" fill="${c.ink}"/><circle cx="64" cy="64" r="4.5" fill="${c.ink}"/><circle cx="50" cy="50" r="4.5" fill="${c.ink}"/>` },
    { key: 'disco', name: 'Disco Ball', svg: (c) => `<circle cx="50" cy="50" r="34" fill="${c.soft}" stroke="#FFFDF9" stroke-width="4.5"/><path d="M18 50 H82 M50 18 V82 M26 34 H74 M26 66 H74" stroke="${c.main}" stroke-width="2.8"/>` },
  ];

  for (let i = 0; i < props.length; i++) {
    const pr = props[i];
    for (let k = 0; k < 10; k++) {
      const pal = P[PALETTE_KEYS[(i + k) % PALETTE_KEYS.length]];
      const badgeMode = k % 2 === 1;
      out.push(
        make(
          `fsh-${pr.key}-${k}`,
          `${PALETTE_KEYS[(i + k) % PALETTE_KEYS.length]} ${pr.name}`,
          'fashion',
          '0 0 100 100',
          badgeMode
            ? `<circle cx="50" cy="50" r="42" fill="${pal.soft}" stroke="#FFFDF9" stroke-width="4"/><g transform="translate(12, 12) scale(0.76)">${pr.svg(pal)}</g>`
            : pr.svg(pal)
        )
      );
    }
  }

  return out; // 120
}

// ============================================================================
// 6. POSTAGE STAMPS, TICKETS & COQUETTE PHRASE NOTES (280 unique stickers)
// ============================================================================
function buildStampsAndPostage(): StickerDefinition[] {
  const out: StickerDefinition[] = [];

  // 140 unique phrases across varied stationery cards (no repeated word-soup!)
  const phrases = [
    '100% CUTE', 'xoxo ♥', 'BESTIES ★', 'CORE MEMORY', 'SWEET DAY',
    'PURR-FECT', 'MOCHI MOOD', 'MAIN CHAR', 'GOOD VIBES', 'LUCKY STAR',
    'COZY CLUB', 'SUGAR RUSH', 'PHOTO DUMP', 'BFF 4EVER', 'so dreamy',
    'STAY GOLDEN', 'CHERRY TOP', 'SUNSHINE', 'LOVE CLUB', 'ANGEL BABY',
    'MEMORIES', 'SMILE :)', 'DAISY DAY', 'CUTE ERA ♥', 'NO FILTER',
    'SO ICONIC', 'HAPPY HOUR', 'DATE NIGHT', 'TEA TIME', 'FEELING CUTE',
    'STAR CHILD', 'SOFT MOOD', 'Y2K BABY', 'ALWAYS ♥', 'MY FAVORITE',
    'HELLO!', 'SWEET PEA', 'DREAMER', 'CUTIE PIE', 'FOREVER',
    'petite fleur', 'ribbon era', 'balletcore', 'lily garden', 'pearl drop',
    'cherish', 'mon amour', 'parisienne', 'honey milk', 'sunday bloom',
    'pink satin', 'dear diary', 'kiss & tell', 'soft focus', 'golden hour',
    'darling', 'be mine', 'lucky charm', 'so coquette', 'springtime',
    'matcha date', 'berry sweet', 'peach fizz', 'cotton cloud', 'pink skies',
    'moonchild', 'starlight', 'buttercup', 'lavender', 'sakura',
    'sweetheart', 'bunny hop', 'kitty club', 'teddy hug', 'candy pop',
    'cupcake', 'strawberry', 'rosewater', 'velvet bow', 'lace trim',
    'angel wings', 'fairy dust', 'magic hour', 'sparkle on', 'glow up',
    'cute vibes', 'joyful', 'blissful', 'radiant', 'lovely',
    'tiny joys', 'little wins', 'warm hugs', 'cafe run', 'picnic day',
    'weekend', 'road trip', 'city lights', 'polaroid', 'snapshot',
    'film roll', '35mm club', 'analog', 'keepsake', 'treasure',
    'vintage', 'nostalgia', 'retro pop', 'arcade', 'roller rink',
    'milkshake', 'boba run', 'ice cream', 'macaron', 'croissant',
    'pancakes', 'honey jar', 'lemonade', 'watermelon', 'pineapple',
    'wildflower', 'tulip field', 'clover', 'sunbeam', 'rainbow',
    'starry night', 'crescent', 'daydream', 'cloud nine', 'serendipity',
    'made with ♥', 'just us', 'two of us', 'happy day', 'cheers!',
    'hooray!', 'yay!!', 'precious', 'adored', 'blessed',
  ];

  const miniDecors = [
    (c: Palette) => `<path d="M22 32 L16 27 V37 Z M22 32 L28 27 V37 Z" fill="${c.accent}"/><circle cx="22" cy="32" r="3" fill="${c.main}"/>`,
    (c: Palette) => `<path d="M22 40 C22 40 13 34 13 28 C13 25 16 23 18 23 C20 23 21 24 22 26 C23 24 24 23 26 23 C28 23 31 25 31 28 C31 34 22 40 22 40Z" fill="${c.accent}"/>`,
    () => `<path d="M22 22 L24 28 L30 28 L25 32 L27 38 L22 34 L17 38 L19 32 L14 28 L20 28 Z" fill="#FBBF24"/>`,
    (c: Palette) => `<circle cx="22" cy="32" r="7" fill="${c.main}" stroke="#FFFDF9" stroke-width="2"/><circle cx="22" cy="32" r="3" fill="#FDE047"/>`,
    () => `<circle cx="22" cy="32" r="6" fill="#FFFDF9" stroke="#E8DFD8" stroke-width="2"/>`,
  ];

  const escapeXml = (str: string) =>
    str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

  // 140 unique phrases × 2 distinct formats (Decorated Stationery Note + Vintage Postage/Ticket) = 280!
  phrases.forEach((phrase, i) => {
    const safePhrase = escapeXml(phrase);
    const pal = P[PALETTE_KEYS[i % PALETTE_KEYS.length]];
    const pal2 = P[PALETTE_KEYS[(i + 3) % PALETTE_KEYS.length]];
    const decor = miniDecors[i % miniDecors.length](pal);
    const font =
      i % 3 === 0
        ? 'Fraunces, serif'
        : i % 3 === 1
          ? 'Bricolage Grotesque, sans-serif'
          : 'JetBrains Mono, monospace';

    // 1. Decorated Coquette Note Tag
    out.push({
      id: `stp-note-${i}`,
      label: `${phrase} Note`,
      category: 'stamps',
      defaultScale: 0.25,
      viewBox: '0 0 186 64',
      svgInner: `
        <rect x="6" y="6" width="174" height="52" rx="16" fill="${pal.soft}" stroke="${pal.accent}" stroke-width="4.5"/>
        ${decor}
        <text x="104" y="39" text-anchor="middle" font-family="${font}" font-weight="700" font-size="17" fill="${pal.ink}">${safePhrase}</text>
      `,
    });

    // 2. Vintage Admit Ticket or Postage Stamp
    const isTicket = i % 2 === 0;
    out.push({
      id: `stp-post-${i}`,
      label: isTicket ? `Ticket: ${phrase}` : `Stamp: ${phrase}`,
      category: 'stamps',
      defaultScale: 0.25,
      viewBox: '0 0 186 64',
      svgInner: isTicket
        ? `<path d="M12 8 H174 V24 A8 8 0 0 0 174 40 V56 H12 V40 A8 8 0 0 0 12 24 Z" fill="${pal2.main}" stroke="#FFFDF9" stroke-width="4"/>
           <line x1="38" y1="14" x2="38" y2="50" stroke="#FFFDF9" stroke-width="2" stroke-dasharray="4 3"/>
           <text x="106" y="39" text-anchor="middle" font-family="${font}" font-weight="700" font-size="16" fill="${pal2.ink}">${safePhrase}</text>`
        : `<rect x="8" y="8" width="170" height="48" rx="6" fill="#FFFDF9" stroke="${pal2.accent}" stroke-width="4" stroke-dasharray="6 4"/>
           <text x="93" y="39" text-anchor="middle" font-family="${font}" font-weight="700" font-size="17" fill="${pal2.ink}">${safePhrase}</text>`,
    });
  });

  return out; // 280
}

// Assemble & interleave the curated categories so the "All" view immediately opens with
// lilies, coquette bows, ballet shoes, capybaras, swans, and postage stamps right at the top!
const COQUETTE_AND_BOWS = buildCoquetteBowsAndProps(); // 180
const LILIES_AND_FLORA = buildLiliesAndFlora(); // 160
const CRITTERS = buildCritters(); // 140
const BAKERY = buildBakeryAndTea(); // 140
const FASHION = buildFashionProps(); // 120
const STAMPS = buildStampsAndPostage(); // 280

function interleaveCurated(buckets: StickerDefinition[][]): StickerDefinition[] {
  const result: StickerDefinition[] = [];
  const maxLen = Math.max(...buckets.map((b) => b.length));
  for (let i = 0; i < maxLen; i++) {
    for (const bucket of buckets) {
      if (i < bucket.length) {
        result.push(bucket[i]);
      }
    }
  }
  return result;
}

export const STICKER_LIBRARY: StickerDefinition[] = interleaveCurated([
  LILIES_AND_FLORA,
  COQUETTE_AND_BOWS,
  CRITTERS,
  BAKERY,
  FASHION,
  STAMPS,
]);
