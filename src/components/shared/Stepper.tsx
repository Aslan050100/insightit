"use client";

import { Minus, Plus } from "lucide-react";
import { fill } from "@/lib/utils";

const stepClass =
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line-strong text-text-muted outline-none transition-colors enabled:hover:border-accent/40 enabled:hover:text-text focus-visible:ring-2 focus-visible:ring-accent/60 disabled:opacity-35";

/** «− 3 +» for small whole numbers. */
export function Stepper({
  label,
  value,
  min,
  max = 100,
  onChange,
  lessLabel,
  moreLabel,
}: {
  label: string;
  value: number;
  min: number;
  max?: number;
  onChange: (value: number) => void;
  /** Templates with {label}, read by screen readers. */
  lessLabel: string;
  moreLabel: string;
}) {
  return (
    <div role="group" aria-label={label} className="flex items-center justify-between gap-4">
      <span className="text-sm font-medium text-text">{label}</span>
      <span className="flex items-center gap-2">
        <button
          type="button"
          aria-label={fill(lessLabel, { label })}
          disabled={value <= min}
          onClick={() => onChange(value - 1)}
          className={stepClass}
        >
          <Minus size={18} />
        </button>
        <span aria-live="polite" className="w-9 text-center text-base font-semibold text-text">
          {value}
        </span>
        <button
          type="button"
          aria-label={fill(moreLabel, { label })}
          disabled={value >= max}
          onClick={() => onChange(value + 1)}
          className={stepClass}
        >
          <Plus size={18} />
        </button>
      </span>
    </div>
  );
}
