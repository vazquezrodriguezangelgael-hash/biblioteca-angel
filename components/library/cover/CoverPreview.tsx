"use client";

import { CoverImage } from "./CoverImage";

type CoverPreviewProps = {
  src: string | null;
  alt?: string;
  size?: "sm" | "md";
};

const SIZES: Record<"sm" | "md", string> = {
  sm: "h-28 w-[4.5rem]",
  md: "h-36 w-24",
} as const;

/** Tamaños orientativos para el atributo sizes de Next.js Image */
const SIZE_HINTS: Record<"sm" | "md", string> = {
  sm: "72px",
  md: "96px",
};

export function CoverPreview({
  src,
  alt = "Vista previa de portada",
  size = "md",
}: CoverPreviewProps) {
  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-primary)] shadow-[var(--shadow-book)] ${SIZES[size]}`}
    >
      {src ? (
        <CoverImage
          src={src}
          alt={alt}
          fit="contain"
          sizes={SIZE_HINTS[size]}
        />
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-2 px-2 text-center">
          <BookOutlineIcon />
          <span className="text-[9px] leading-tight tracking-wide text-[var(--text-muted)]/60 uppercase">
            Sin portada
          </span>
        </div>
      )}
    </div>
  );
}

function BookOutlineIcon() {
  return (
    <svg
      width="22"
      height="28"
      viewBox="0 0 22 28"
      fill="none"
      className="text-[var(--accent)]/25"
      aria-hidden
    >
      <rect
        x="1"
        y="1"
        width="20"
        height="26"
        rx="1"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path d="M11 1v26" stroke="currentColor" strokeWidth="0.75" />
    </svg>
  );
}
