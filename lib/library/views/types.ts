import type { LibraryViewMode } from "../types";

export type LibraryViewDefinition = {
  id: LibraryViewMode;
  label: string;
  description: string;
  /** Preparado para activar vistas en desarrollo (p. ej. 3D) */
  enabled: boolean;
};

export const LIBRARY_VIEWS: LibraryViewDefinition[] = [
  {
    id: "covers",
    label: "Portadas",
    description: "Tarjetas con portada y detalles",
    enabled: true,
  },
  {
    id: "spine",
    label: "Biblioteca física",
    description: "Lomos alineados como en una estantería real",
    enabled: true,
  },
  {
    id: "shelf",
    label: "Estantería clásica",
    description: "Vista horizontal original",
    enabled: true,
  },
  {
    id: "grid3d",
    label: "Sala 3D",
    description: "Exploración tridimensional (próximamente)",
    enabled: false,
  },
];

export const DEFAULT_VIEW_MODE: LibraryViewMode = "covers";

export function isLibraryViewMode(value: string): value is LibraryViewMode {
  return LIBRARY_VIEWS.some((view) => view.id === value);
}
