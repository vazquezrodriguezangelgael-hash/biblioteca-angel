import type { Book } from "../types";

export const SPINE_HEIGHT_PX = 212;
const SPINE_WIDTH_MIN = 16;
const SPINE_WIDTH_MAX = 44;
const PAGES_MIN = 80;
const PAGES_MAX = 1200;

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
  const clamped = Math.min(Math.max(pages, PAGES_MIN), PAGES_MAX);
  const ratio = (clamped - PAGES_MIN) / (PAGES_MAX - PAGES_MIN);
  return Math.round(SPINE_WIDTH_MIN + ratio * (SPINE_WIDTH_MAX - SPINE_WIDTH_MIN));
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
