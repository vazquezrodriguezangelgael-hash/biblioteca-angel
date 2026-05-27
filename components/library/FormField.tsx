import { toControlledInputValue } from "@/lib/library/form-input";

type FormFieldProps = {
  id: string;
  label: string;
  type: string;
  placeholder: string;
  value: string;
  error?: string;
  hint?: string;
  min?: number;
  max?: number;
  step?: string;
  onChange: (value: string) => void;
};

export function FormField({
  id,
  label,
  type,
  placeholder,
  value,
  error,
  hint,
  min,
  max,
  step,
  onChange,
}: FormFieldProps) {
  const safeValue = toControlledInputValue(value);

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--text-muted)]"
      >
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={safeValue}
        placeholder={placeholder}
        min={min}
        max={max}
        step={step}
        onChange={(e) => onChange(toControlledInputValue(e.target.value))}
        className={`w-full rounded-md border bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/40 outline-none transition-colors focus:border-[var(--accent)]/50 focus:ring-1 focus:ring-[var(--accent)]/20 ${
          error
            ? "border-red-500/50"
            : "border-[var(--border-subtle)] hover:border-white/10"
        }`}
      />
      {hint && !error ? (
        <p className="mt-1 text-xs text-[var(--accent)]/70">{hint}</p>
      ) : null}
      {error ? (
        <p className="mt-1 text-xs text-red-400/90" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
