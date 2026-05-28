"use client";

import Image from "next/image";
import { shouldUnoptimizeCover } from "@/lib/library";

export type CoverFit = "contain" | "cover";

type CoverImageProps = {
  src: string;
  alt: string;
  /**
   * Estrategia de object-fit.
   * - "contain" (default): muestra la portada completa sin recorte. Espacio vacío
   *   relleno por el color de fondo del contenedor. Ideal para preservar proporciones.
   * - "cover": rellena el contenedor recortando si la proporción no coincide.
   *   Usar solo en previews pequeños donde la estética importa más que la integridad.
   */
  fit?: CoverFit;
  /**
   * Clase Tailwind de object-position. Default "object-center".
   * Usar "object-top" con fit="cover" para priorizar el título de la portada.
   */
  position?: string;
  /**
   * Calidad Next.js Image (1-100). Solo aplica a imágenes remotas optimizadas.
   * Default 90 para mayor nitidez.
   */
  quality?: number;
  /**
   * Clases extra (transiciones, escalado hover, etc.).
   * NO pasar clases object-fit/object-position aquí; usar fit y position.
   */
  className?: string;
  sizes?: string;
  priority?: boolean;
  onError?: () => void;
};

const FIT_CLASS: Record<CoverFit, string> = {
  contain: "object-contain",
  cover: "object-cover",
};

/**
 * Imagen de portada unificada.
 *
 * Diseñada para escalar a futuros tipos de imagen:
 *   - lomo (fit="cover", contenedor vertical estrecho)
 *   - contraportada (fit="contain")
 *   - scan manual (fit="contain", sin recorte)
 */
export function CoverImage({
  src,
  alt,
  fit = "contain",
  position = "object-center",
  quality = 90,
  className = "",
  sizes,
  priority,
  onError,
}: CoverImageProps) {
  const imageClassName = [FIT_CLASS[fit], position, className]
    .filter(Boolean)
    .join(" ");

  return (
    <Image
      src={src}
      alt={alt}
      fill
      quality={quality}
      unoptimized={shouldUnoptimizeCover(src)}
      sizes={sizes}
      className={imageClassName}
      priority={priority}
      onError={onError}
    />
  );
}
