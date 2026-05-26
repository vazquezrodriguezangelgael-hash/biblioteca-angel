type BookActionsProps = {
  onEdit: () => void;
  onDelete: () => void;
};

export function BookActions({ onEdit, onDelete }: BookActionsProps) {
  return (
    <div className="absolute left-2 top-2 z-10 flex gap-1.5 opacity-100 transition-opacity duration-300 md:opacity-0 md:group-hover:opacity-100">
      <ActionButton label="Editar libro" onClick={onEdit}>
        <EditIcon />
      </ActionButton>
      <ActionButton label="Eliminar libro" onClick={onDelete} variant="danger">
        <TrashIcon />
      </ActionButton>
    </div>
  );
}

function ActionButton({
  children,
  label,
  onClick,
  variant = "default",
}: {
  children: React.ReactNode;
  label: string;
  onClick: () => void;
  variant?: "default" | "danger";
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      className={`flex h-7 w-7 items-center justify-center rounded-full border backdrop-blur-sm transition-all ${
        variant === "danger"
          ? "border-red-500/30 bg-black/60 text-red-300 hover:border-red-500/50 hover:bg-red-500/20"
          : "border-white/10 bg-black/60 text-[var(--text-primary)] hover:border-[var(--accent)]/40 hover:bg-black/80"
      }`}
    >
      {children}
    </button>
  );
}

function EditIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
      <path
        d="M8.5 1.5l2 2L4 10H2v-2L8.5 1.5z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
      <path
        d="M2 3.5h8M4.5 3.5V2.5h3v1M4 6v2.5M6 6v2.5M8 6v2.5M3.5 3.5l.5 6h4l.5-6"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
