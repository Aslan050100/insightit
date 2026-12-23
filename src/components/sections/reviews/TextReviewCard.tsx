"use client";

import { useState } from "react";
import { Quote } from "lucide-react";
import type { TextReview } from "@/content/data/reviews";
import type { Dictionary } from "@/content/dictionaries";
import { textLinkClass } from "@/components/shared/Button";
import { cn } from "@/lib/utils";
import { PlaceholderBadge } from "./PlaceholderBadge";

/** Longer texts are folded so that cards in a row stay about the same height. */
const FOLD_LENGTH = 260;

export function TextReviewCard({ item, t }: { item: TextReview; t: Dictionary["reviews"] }) {
  const long = item.text.length > FOLD_LENGTH;
  const [open, setOpen] = useState(false);

  return (
    <article className="card-surface flex h-full flex-col rounded-2xl p-6">
      {item.placeholder && <PlaceholderBadge label={t.placeholder} />}
      <Quote size={26} className={item.placeholder ? "mt-6 text-accent/40" : "text-accent/40"} />
      <div className="mt-4 flex-1">
        <p
          className={cn(
            "whitespace-pre-line text-sm leading-relaxed text-text-muted",
            long && !open && "line-clamp-6",
          )}
        >
          «{item.text}»
        </p>
        {long && (
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className={cn(textLinkClass, "mt-3")}
          >
            {open ? t.readLess : t.readMore}
          </button>
        )}
      </div>

      <div className="mt-6 flex items-center gap-3">
        {item.logo ? (
          <span className="logo-glass flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.logo}
              alt={`${item.company} — ${t.altReview}`}
              decoding="async"
              loading="lazy"
              className="h-6 w-6 object-contain"
            />
          </span>
        ) : (
          <span className="gradient-accent flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold text-accent-fg">
            {item.name.charAt(0)}
          </span>
        )}
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-text">{item.name}</h3>
          <p className="text-xs text-text-muted">
            {[item.role, item.company].filter(Boolean).join(", ")}
          </p>
        </div>
      </div>

      {(item.services.length > 0 || item.date) && (
        <p className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-3 text-xs text-text-muted">
          <span>{item.services.map((s) => t.services[s]).join(" · ")}</span>
          <span>{item.date}</span>
        </p>
      )}
    </article>
  );
}
