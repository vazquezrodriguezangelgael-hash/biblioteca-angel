"use client";

import { useState } from "react";
import { AddWishlistBookModal } from "./AddWishlistBookModal";

export function AddWishlistBookButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center justify-center rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/5 px-5 py-2.5 text-sm font-medium text-[var(--accent)] transition-colors hover:border-[var(--accent)]/50 hover:bg-[var(--accent)]/10"
      >
        Agregar deseo
      </button>
      <AddWishlistBookModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
