"use client";

import type { Book } from "@/lib/library";
import { BookCoverCard } from "./BookCoverCard";

type CoversGridViewProps = {
  books: Book[];
  onEdit: (book: Book) => void;
  onDelete: (book: Book) => void;
};

export function CoversGridView({ books, onEdit, onDelete }: CoversGridViewProps) {
  return (
    <div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4 lg:gap-8">
      {books.map((book, index) => (
        <BookCoverCard
          key={book.id}
          book={book}
          index={index}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
