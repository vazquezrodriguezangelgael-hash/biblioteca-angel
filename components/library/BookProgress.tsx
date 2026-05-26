import { clampProgress, formatProgress } from "@/lib/library";

type BookProgressProps = {
  progress: number;
  variant?: "bar" | "badge";
  className?: string;
};

export function BookProgress({
  progress,
  variant = "bar",
  className = "",
}: BookProgressProps) {
  const value = clampProgress(progress);

  if (variant === "badge") {
    return (
      <span
        className={`inline-flex items-center rounded-full border border-[var(--accent)]/20 bg-black/50 px-2 py-0.5 text-[10px] font-medium tracking-wide text-[var(--accent)] backdrop-blur-sm ${className}`}
      >
        {formatProgress(value)}
      </span>
    );
  }

  return (
    <div
      className={`overflow-hidden rounded-full bg-black/40 ${className}`}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={`Progreso de lectura: ${formatProgress(value)}`}
    >
      <div
        className="h-full rounded-full bg-gradient-to-r from-[var(--accent)]/80 to-[var(--accent)] transition-all duration-500"
        style={{ width: `${value}%` }}
      />
    </div>
  );
}
