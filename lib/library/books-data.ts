import { coverFromIsbn } from "./book-utils";
import type { Book } from "./types";

/**
 * Fuente de datos actual: array en memoria.
 * Sustituir por llamada al repositorio/BD sin cambiar los componentes.
 */
export const BOOKS: Book[] = [];