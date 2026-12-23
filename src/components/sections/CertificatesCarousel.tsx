"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { certificates, type Certificate } from "@/content/data/certificates";
import type { Dictionary } from "@/content/dictionaries";
import { Lightbox } from "@/components/sections/reviews/Lightbox";
import { pick, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const arrowClass =
  "flex h-11 w-11 items-center justify-center rounded-full border border-line-strong text-text-muted outline-none transition-colors enabled:hover:border-accent/40 enabled:hover:text-text focus-visible:ring-2 focus-visible:ring-accent/60 disabled:opacity-35";

/** Swipe on phones, arrows everywhere. `single` shows one certificate at a time. */
export function CertificatesCarousel({
  locale,
  t,
  closeLabel,
  single = false,
}: {
  locale: Locale;
  t: Dictionary["certificates"];
  closeLabel: string;
  single?: boolean;
}) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ prev: false, next: true });
  const [open, setOpen] = useState<Certificate | null>(null);
  const close = useCallback(() => setOpen(null), []);

  const updateEdges = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setEdges({
      prev: el.scrollLeft > 4,
      next: el.scrollLeft + el.clientWidth < el.scrollWidth - 4,
    });
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    // Fires once on observe, which also sets the initial arrow state.
    const observer = new ResizeObserver(updateEdges);
    observer.observe(el);
    return () => observer.disconnect();
  }, [updateEdges]);

  const scrollByCard = (direction: 1 | -1) => {
    const el = trackRef.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({ left: direction * (card.offsetWidth + gap), behavior: "smooth" });
  };

  return (
    <div className="min-w-0">
      <ul
        ref={trackRef}
        onScroll={updateEdges}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {certificates.map((cert) => {
          const title = pick(cert.title, locale);
          return (
            <li
              key={cert.id}
              className={cn(
                "shrink-0 snap-start",
                single
                  ? "w-full"
                  : "w-[85%] sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]",
              )}
            >
              <button
                type="button"
                onClick={() => setOpen(cert)}
                aria-label={`${t.open}: ${title}`}
                className="group relative block aspect-[4/3] w-full cursor-zoom-in rounded-2xl border border-line bg-surface-2/60 p-4 outline-none transition-colors hover:border-accent/40 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cert.image}
                  alt={`${title} — ${t.alt}`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-contain"
                />
                <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white transition-transform group-hover:scale-110">
                  <Maximize2 size={16} />
                </span>
              </button>
              <h3 className="mt-4 text-base font-semibold text-text">{title}</h3>
              <p className="mt-1 text-sm text-text-muted">{pick(cert.note, locale)}</p>
            </li>
          );
        })}
      </ul>

      <div className="mt-4 flex gap-2">
        <button
          type="button"
          onClick={() => scrollByCard(-1)}
          disabled={!edges.prev}
          aria-label={t.prev}
          className={arrowClass}
        >
          <ChevronLeft size={20} />
        </button>
        <button
          type="button"
          onClick={() => scrollByCard(1)}
          disabled={!edges.next}
          aria-label={t.next}
          className={arrowClass}
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {open && (
        <Lightbox
          src={open.image}
          alt={`${pick(open.title, locale)} — ${t.alt}`}
          closeLabel={closeLabel}
          onClose={close}
        />
      )}
    </div>
  );
}
