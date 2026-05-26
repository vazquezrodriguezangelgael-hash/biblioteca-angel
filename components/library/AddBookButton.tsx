"use client";

import { useState } from "react";
import { AddBookModal } from "./AddBookModal";

export function AddBookButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="group inline-flex items-center justify-center gap-2 rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/5 px-5 py-2.5 text-sm font-medium text-[var(--accent)] transition-all duration-300 hover:border-[var(--accent)]/50 hover:bg-[var(--accent)]/10 hover:shadow-[0_4px_24px_rgba(201,169,98,0.12)] sm:px-6"
      >
        <PlusIcon />
        Agregar libro
      </button>

      <AddBookModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}

function PlusIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      className="transition-transform duration-300 group-hover:rotate-90"
      aria-hidden
    >
      <path
        d="M7 1v12M1 7h12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
