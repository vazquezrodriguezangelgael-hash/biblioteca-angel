"use client";

import { useState } from "react";
import type { Book } from "@/lib/library";
import { Book as BookCard } from "./Book";
import { DeleteBookModal } from "./DeleteBookModal";
import { EditBookModal } from "./EditBookModal";

type BookshelfProps = {
  books: Book[];
};

export function Bookshelf({ books }: BookshelfProps) {
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [deletingBook, setDeletingBook] = useState<Book | null>(null);

  if (books.length === 0) {
    return (
      <p className="mt-14 text-center text-sm text-[var(--text-muted)]">
        No hay libros que coincidan con tu búsqueda.
      </p>
    );
  }

  return (
    <>
      <div className="relative mt-10 sm:mt-14">
        <div className="shelf-scroll -mx-5 overflow-x-auto px-5 pb-6 sm:-mx-8 sm:px-8 md:overflow-visible">
          <div className="flex min-w-min items-end gap-4 sm:gap-5 md:min-w-0 md:flex-wrap md:justify-center md:gap-6 lg:gap-7">
            {books.map((book, index) => (
              <BookCard
                key={book.id}
                book={book}
                index={index}
                onEdit={setEditingBook}
                onDelete={setDeletingBook}
              />
            ))}
          </div>
        </div>

        <div
          className="shelf-plank pointer-events-none absolute bottom-0 left-0 right-0 h-3 rounded-sm sm:h-3.5"
          aria-hidden
        />
        <div
          className="shelf-shadow pointer-events-none absolute -bottom-1 left-4 right-4 h-8 sm:left-8 sm:right-8"
          aria-hidden
        />
      </div>

      <EditBookModal
        book={editingBook}
        onClose={() => setEditingBook(null)}
      />
      <DeleteBookModal
        book={deletingBook}
        onClose={() => setDeletingBook(null)}
      />
    </>
  );
}
