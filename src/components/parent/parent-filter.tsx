import type { ReactNode } from "react";

export function ParentFilterField({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="block min-w-0 text-sm font-semibold">
      {label}
      <div className="relative mt-1">{children}</div>
    </label>
  );
}

export const parentControlClass =
  "min-h-12 w-full min-w-0 max-w-full rounded-2xl bg-white px-4 text-base font-semibold text-navy";

export const parentSelectClass = `${parentControlClass} appearance-none pe-10`;

export function ParentSelectChevron() {
  return (
    <span
      className="pointer-events-none absolute inset-y-0 end-3 flex items-center text-navy/50"
      aria-hidden
    >
      <svg viewBox="0 0 16 16" className="h-4 w-4">
        <path
          d="M4 6 L8 11 L12 6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export function ParentChipGroup<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: readonly { value: T; label: string; picture?: ReactNode }[];
  onChange: (value: T) => void;
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="text-sm font-semibold">{label}</legend>
      <div className="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-label={label}>
        {options.map((option) => {
          const selected = option.value === value;
          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(option.value)}
              className={`inline-flex min-h-11 max-w-full touch-pan-y items-center gap-1.5 rounded-full px-3.5 text-sm font-extrabold ${
                selected ? "bg-sun text-navy" : "bg-white text-navy"
              }`}
            >
              {option.picture}
              <span className="truncate">{option.label}</span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
