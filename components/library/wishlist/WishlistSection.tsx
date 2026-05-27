"use client";

import { useState } from "react";
import { useLibraryBooks } from "@/hooks/useLibraryBooks";
import type { WishlistBook } from "@/lib/library";
import { AddWishlistBookButton } from "./AddWishlistBookButton";
import { DeleteWishlistBookModal } from "./DeleteWishlistBookModal";
import { EditWishlistBookModal } from "./EditWishlistBookModal";
import { WishlistCard } from "./WishlistCard";

export function WishlistSection() {
  const { wishlist, moveWishlistBookToCollection } = useLibraryBooks();
  const [editingBook, setEditingBook] = useState<WishlistBook | null>(null);
  const [deletingBook, setDeletingBook] = useState<WishlistBook | null>(null);

  return (
    <section
      id="wishlist"
      className="mx-auto max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24"
    >
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-[var(--accent)]">
            Próximas adquisiciones
          </p>
          <h2 className="mt-3 font-serif text-4xl font-light tracking-tight text-[var(--text-primary)] sm:text-5xl">
            Wishlist
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
            Libros que quieres comprar, con precio, prioridad y notas para
            decidir qué entra después a tu colección.
          </p>
        </div>
        <AddWishlistBookButton />
      </div>

      {wishlist.length === 0 ? (
        <p className="mt-10 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/30 px-5 py-8 text-center text-sm text-[var(--text-muted)]">
          Tu wishlist está vacía. Agrega el primer libro que quieres comprar.
        </p>
      ) : (
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {wishlist.map((book) => (
            <WishlistCard
              key={book.id}
              book={book}
              onEdit={setEditingBook}
              onDelete={setDeletingBook}
              onMoveToCollection={(item) => moveWishlistBookToCollection(item.id)}
            />
          ))}
        </div>
      )}

      <EditWishlistBookModal
        book={editingBook}
        onClose={() => setEditingBook(null)}
      />
      <DeleteWishlistBookModal
        book={deletingBook}
        onClose={() => setDeletingBook(null)}
      />
    </section>
  );
}
