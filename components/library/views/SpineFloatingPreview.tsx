"use client";

import { memo } from "react";
import { createPortal } from "react-dom";
import type { Book } from "@/lib/library";
import { spineStyleForBook } from "@/lib/library";
import type { FloatingPosition } from "@/hooks/useFloatingAnchorPosition";
import { SpineCoverReveal } from "./SpineCoverReveal";

type SpineFloatingPreviewProps = {
  book: Book;
  position: FloatingPosition | null;
  visible: boolean;
  pinned: boolean;
  onEdit: () => void;
  onDelete: () => void;
};

function SpineFloatingPreviewComponent({
  book,
  position,
  visible,
  pinned,
  onEdit,
  onDelete,
}: SpineFloatingPreviewProps) {
  if (typeof document === "undefined" || !position) return null;

  const spine = spineStyleForBook(book);
  const isBelow = position.placement === "below";

  return createPortal(
    <div
      className={[
        "spine-floating-preview",
        visible ? "is-visible" : "",
        pinned ? "is-pinned" : "",
        isBelow ? "is-below" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      style={{
        left: position.left,
        top: position.top,
      }}
      role="tooltip"
      aria-hidden={!visible}
    >
      <SpineCoverReveal
        book={book}
        accent={spine.accent}
        visible={visible}
        pinned={pinned}
        onEdit={onEdit}
        onDelete={onDelete}
      />
    </div>,
    document.body,
  );
}

export const SpineFloatingPreview = memo(SpineFloatingPreviewComponent);
