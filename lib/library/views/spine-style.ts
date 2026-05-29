import type { Book } from "../types";

export const SPINE_HEIGHT_PX = 212;

/*
 * Width breakpoint table: [minPages, widthPx]
 * Values are linearly interpolated between adjacent entries so the transition
 * is smooth while the VISUAL DIFFERENCE between tiers is much more noticeable
 * than the old linear 16→44 px range.
 *
 * Intentional design:
 *   ≤ 100 p  → 10 px  (slim pamphlet)
 *   ≤ 200 p  → 15 px  (short novel)
 *   ≤ 300 p  → 22 px  (standard novel)
 *   ≤ 400 p  → 30 px  (thick novel)
 *   ≤ 500 p  → 40 px  (hefty novel)
 *   ≤ 700 p  → 52 px  (compendium)
 *   ≤ 1000 p → 64 px  (tome)
 *   > 1000 p → 74 px  (encyclopedia)
 */
const PAGE_WIDTH_TABLE: readonly [number, number][] = [
  [0,    10],
  [100,  15],
  [200,  22],
  [300,  30],
  [400,  40],
  [500,  52],
  [700,  64],
  [1000, 74],
];

/** Paletas editoriales para lomos (modo oscuro premium) */
const SPINE_PALETTES = [
  {
    base: "#5c4a6e",
    mid: "#3d2f4d",
    dark: "#261e32",
    accent: "#c4b0d4",
    author: "#9a8aad",
  },
  {
    base: "#3d5268",
    mid: "#2a3a4d",
    dark: "#1a2635",
    accent: "#a8c4d8",
    author: "#7a9aad",
  },
  {
    base: "#6e4545",
    mid: "#4d2f2f",
    dark: "#321e1e",
    accent: "#d4b0b0",
    author: "#ad8a8a",
  },
  {
    base: "#3d5c4a",
    mid: "#2a4535",
    dark: "#1a2e24",
    accent: "#b0d4c0",
    author: "#8aad9a",
  },
  {
    base: "#6e5a3d",
    mid: "#4d3f2a",
    dark: "#322a1a",
    accent: "#d4c8b0",
    author: "#ad9f8a",
  },
  {
    base: "#4a4a62",
    mid: "#32324a",
    dark: "#222230",
    accent: "#b8b8d4",
    author: "#9494ad",
  },
  {
    base: "#5c3d5c",
    mid: "#3f2a3f",
    dark: "#2a1a2a",
    accent: "#d4b0d4",
    author: "#ad8aad",
  },
  {
    base: "#3d5c5c",
    mid: "#2a4545",
    dark: "#1a2e2e",
    accent: "#b0d4d4",
    author: "#8aadad",
  },
  {
    base: "#52463d",
    mid: "#3a322a",
    dark: "#262018",
    accent: "#d4c4b0",
    author: "#ada08a",
  },
  {
    base: "#3d4a5c",
    mid: "#2a3545",
    dark: "#1a2430",
    accent: "#b0c4d4",
    author: "#8a9dad",
  },
] as const;

export type SpineStyle = {
  widthPx: number;
  heightPx: number;
  background: string;
  accent: string;
  authorColor: string;
  edgeHighlight: string;
  shadow: string;
};

function hashString(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

export function spineWidthFromPages(pages: number): number {
  // Find the surrounding breakpoints and interpolate
  for (let i = PAGE_WIDTH_TABLE.length - 1; i >= 0; i--) {
    const [lo, loW] = PAGE_WIDTH_TABLE[i];
    if (pages >= lo) {
      if (i === PAGE_WIDTH_TABLE.length - 1) return loW; // above last entry
      const [hi, hiW] = PAGE_WIDTH_TABLE[i + 1];
      const ratio = (pages - lo) / (hi - lo);
      return Math.round(loW + ratio * (hiW - loW));
    }
  }
  return PAGE_WIDTH_TABLE[0][1]; // below first entry (< 0 pages, edge case)
}

export function spineStyleForBook(book: Book): SpineStyle {
  const palette = SPINE_PALETTES[hashString(book.id) % SPINE_PALETTES.length];
  const widthPx = spineWidthFromPages(book.pages);

  return {
    widthPx,
    heightPx: SPINE_HEIGHT_PX,
    background: `linear-gradient(
      90deg,
      ${palette.dark} 0%,
      ${palette.mid} 18%,
      ${palette.base} 42%,
      ${palette.mid} 72%,
      ${palette.dark} 100%
    )`,
    accent: palette.accent,
    authorColor: palette.author,
    edgeHighlight: `linear-gradient(180deg, ${palette.accent}88 0%, transparent 35%, transparent 65%, ${palette.dark}99 100%)`,
    shadow: `0 4px 14px rgba(0,0,0,0.45), 0 1px 0 ${palette.accent}22 inset`,
  };
}
