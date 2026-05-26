import { coverFromIsbn } from "./book-utils";
import type { Book } from "./types";

/**
 * Fuente de datos actual: array en memoria.
 * Sustituir por llamada al repositorio/BD sin cambiar los componentes.
 */
export const BOOKS: Book[] = [
  {
    id: "1",
    title: "Cien años de soledad",
    author: "Gabriel García Márquez",
    cover: coverFromIsbn("9780307474728"),
    pages: 417,
    progress: 100,
    publisher: "Debolsillo",
    year: 1967,
  },
  {
    id: "2",
    title: "El principito",
    author: "Antoine de Saint-Exupéry",
    cover: coverFromIsbn("9780156012195"),
    pages: 96,
    progress: 100,
    publisher: "Salamandra",
    year: 1943,
  },
  {
    id: "3",
    title: "1984",
    author: "George Orwell",
    cover: coverFromIsbn("9780451524935"),
    pages: 328,
    progress: 62,
    publisher: "Debolsillo",
    year: 1949,
  },
  {
    id: "4",
    title: "Don Quijote de la Mancha",
    author: "Miguel de Cervantes",
    cover: coverFromIsbn("9780060934347"),
    pages: 1023,
    progress: 28,
    publisher: "Real Academia Española",
    year: 1605,
  },
  {
    id: "5",
    title: "Orgullo y prejuicio",
    author: "Jane Austen",
    cover: coverFromIsbn("9780141439518"),
    pages: 432,
    progress: 85,
    publisher: "Penguin Clásicos",
    year: 1813,
  },
  {
    id: "6",
    title: "Crimen y castigo",
    author: "Fiódor Dostoyevski",
    cover: coverFromIsbn("9780679734505"),
    pages: 671,
    progress: 45,
    publisher: "Alma",
    year: 1866,
  },
  {
    id: "7",
    title: "Rayuela",
    author: "Julio Cortázar",
    cover: coverFromIsbn("9780394751614"),
    pages: 736,
    progress: 12,
    publisher: "Alfaguara",
    year: 1963,
  },
  {
    id: "8",
    title: "La sombra del viento",
    author: "Carlos Ruiz Zafón",
    cover: coverFromIsbn("9780143034902"),
    pages: 487,
    progress: 73,
    publisher: "Planeta",
    year: 2001,
  },
];
