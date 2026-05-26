"use client";

import type { Book, LibraryViewMode } from "@/lib/library";
import { DEFAULT_VIEW_MODE } from "@/lib/library";
import { useBookLibraryActions } from "@/hooks/useBookLibraryActions";
import { Bookshelf } from "../Bookshelf";
import { DeleteBookModal } from "../DeleteBookModal";
import { EditBookModal } from "../EditBookModal";
import { CoversGridView } from "./CoversGridView";
import { EmptyLibraryMessage } from "./EmptyLibraryMessage";
import { LibraryViewSwitcher } from "./LibraryViewSwitcher";
import { PhysicalLibraryView } from "./PhysicalLibraryView";

type LibraryViewRendererProps = {
  books: Book[];
  activeView?: LibraryViewMode;
  onViewChange: (view: LibraryViewMode) => void;
};

export function LibraryViewRenderer({
  books,
  activeView = DEFAULT_VIEW_MODE,
  onViewChange,
}: LibraryViewRendererProps) {
  const {
    editingBook,
    deletingBook,
    onEdit,
    onDelete,
    closeEdit,
    closeDelete,
  } = useBookLibraryActions();

  const view = activeView ?? DEFAULT_VIEW_MODE;

  return (
    <>
      <LibraryViewSwitcher activeView={view} onViewChange={onViewChange} />

      {books.length === 0 ? (
        <EmptyLibraryMessage />
      ) : (
        <>
          {view === "covers" && (
            <CoversGridView books={books} onEdit={onEdit} onDelete={onDelete} />
          )}
          {view === "spine" && (
            <PhysicalLibraryView
              books={books}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          )}
          {view === "shelf" && <Bookshelf books={books} />}
          {view === "grid3d" && (
            <p className="mt-14 text-center text-sm text-[var(--text-muted)]">
              La vista 3D estará disponible pronto.
            </p>
          )}
        </>
      )}

      {view !== "shelf" && (
        <>
          <EditBookModal book={editingBook} onClose={closeEdit} />
          <DeleteBookModal book={deletingBook} onClose={closeDelete} />
        </>
      )}
    </>
  );
}
