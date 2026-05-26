"use client";

import Image from "next/image";
import { shouldUnoptimizeCover } from "@/lib/library";

type CoverImageProps = {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  onError?: () => void;
};

/**
 * Imagen de portada unificada. Punto de extensión para texturas 3D futuras.
 */
export function CoverImage({
  src,
  alt,
  className = "object-cover",
  sizes,
  priority,
  onError,
}: CoverImageProps) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      unoptimized={shouldUnoptimizeCover(src)}
      sizes={sizes}
      className={className}
      priority={priority}
      onError={onError}
    />
  );
}
