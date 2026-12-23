"use client";

import { useCallback, useState } from "react";
import { FileText, Maximize2 } from "lucide-react";
import type { LetterReview, TextReview, VideoReview } from "@/content/data/reviews";
import type { Dictionary } from "@/content/dictionaries";
import { cn } from "@/lib/utils";
import { Lightbox } from "./Lightbox";
import { PlaceholderBadge } from "./PlaceholderBadge";
import { TextReviewCard } from "./TextReviewCard";
import { VideoReviewCard } from "./VideoReviewCard";

type T = Dictionary["reviews"];

/** Horizontal videos take two columns, vertical ones take one. */
export function VideoGrid({ items, t, className }: { items: VideoReview[]; t: T; className?: string }) {
  // One player at a time: starting a video puts the previous one back to its poster.
  const [playing, setPlaying] = useState<string | null>(null);

  return (
    <ul className={cn("grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-4", className)}>
      {items.map((item) => (
        <li
          key={item.id}
          className={item.vertical ? "mx-auto w-full max-w-80 sm:max-w-none" : "sm:col-span-2"}
        >
          <VideoReviewCard
            item={item}
            t={t}
            playing={playing === item.id}
            onPlay={() => setPlaying(item.id)}
          />
        </li>
      ))}
    </ul>
  );
}

export function TextGrid({ items, t, className }: { items: TextReview[]; t: T; className?: string }) {
  return (
    <ul className={cn("grid gap-5 md:grid-cols-2 lg:grid-cols-3", className)}>
      {items.map((item) => (
        <li key={item.id}>
          <TextReviewCard item={item} t={t} />
        </li>
      ))}
    </ul>
  );
}

export function LetterGrid({
  items,
  t,
  closeLabel,
  className,
}: {
  items: LetterReview[];
  t: T;
  closeLabel: string;
  className?: string;
}) {
  const [open, setOpen] = useState<LetterReview | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const alt = (item: LetterReview) => `${item.company} — ${t.altLetter}`;

  return (
    <>
      <ul className={cn("grid gap-5 sm:grid-cols-2 lg:grid-cols-4", className)}>
        {items.map((item) => {
          const thumb = (
            <>
              {item.preview ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.preview}
                  alt={alt(item)}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <span className="flex h-full flex-col items-center justify-center gap-2 text-accent">
                  <FileText size={40} />
                  <span className="text-sm font-semibold">PDF</span>
                </span>
              )}
              <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white transition-transform group-hover:scale-110">
                <Maximize2 size={16} />
              </span>
            </>
          );
          const thumbClass =
            "group relative block aspect-[210/297] w-full overflow-hidden rounded-2xl bg-surface-2 outline-none focus-visible:ring-2 focus-visible:ring-accent";
          const label = `${t.openLetter}: ${item.company}`;

          return (
            <li key={item.id} className="mx-auto w-full max-w-80 sm:max-w-none">
              <article className="card-surface h-full rounded-3xl p-3">
                {item.placeholder && <PlaceholderBadge label={t.placeholder} />}
                {item.isPdf ? (
                  <a
                    href={item.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className={thumbClass}
                  >
                    {thumb}
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setOpen(item)}
                    aria-label={label}
                    className={cn(thumbClass, "cursor-zoom-in")}
                  >
                    {thumb}
                  </button>
                )}
                <div className="px-2 pb-2 pt-4">
                  <h3 className="text-base font-semibold text-text">{item.company}</h3>
                  {item.signer && (
                    <p className="mt-1 text-sm text-text-muted">{item.signer}</p>
                  )}
                  <p className="text-sm text-text-muted">{item.role}</p>
                  {item.services.length > 0 && (
                    <p className="mt-1 text-xs text-accent">{item.services.map((s) => t.services[s]).join(" · ")}</p>
                  )}
                  {item.date && <p className="mt-1 text-xs text-text-muted">{item.date}</p>}
                </div>
              </article>
            </li>
          );
        })}
      </ul>
      {open && (
        <Lightbox src={open.file} alt={alt(open)} closeLabel={closeLabel} onClose={close} />
      )}
    </>
  );
}
