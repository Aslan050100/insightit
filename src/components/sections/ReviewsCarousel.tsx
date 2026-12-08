"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import type { VideoSource } from "@/lib/video";

export type ReviewCardData = {
  id: string;
  name: string;
  role: string;
  company: string;
  niche: string;
  quote: string;
  result: string;
  products: string[];
  poster: string;
  date?: string;
  video: VideoSource;
  subtitles?: { src: string; lang: string };
};

type Labels = { watch: string; prev: string; next: string; result: string; close: string };

const arrowClass =
  "flex h-11 w-11 items-center justify-center rounded-full border border-line-strong text-text-muted transition-colors enabled:hover:border-accent/40 enabled:hover:text-text disabled:opacity-35";

/** The player is mounted only after a click, so no video loads with the page. */
function Player({
  item,
  closeLabel,
  onClose,
}: {
  item: ReviewCardData;
  closeLabel: string;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      opener?.focus({ preventScroll: true });
    };
  }, [onClose]);

  const title = `${item.name}, ${item.company}`;

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="absolute inset-0 bg-night/90 backdrop-blur-sm" />
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label={closeLabel}
        className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-line-strong bg-surface-2 text-text"
      >
        <X size={18} />
      </button>
      <div
        className="relative z-10 aspect-[9/16] w-[min(100%,calc(84dvh*9/16))] overflow-hidden rounded-3xl border border-line bg-black"
        onClick={(e) => e.stopPropagation()}
      >
        {item.video.kind === "file" ? (
          <video
            src={item.video.src}
            poster={item.poster}
            controls
            autoPlay
            playsInline
            className="h-full w-full object-contain"
          >
            {item.subtitles && (
              <track
                default
                kind="subtitles"
                src={item.subtitles.src}
                srcLang={item.subtitles.lang}
                label={item.subtitles.lang === "kk" ? "Қазақша" : "Русский"}
              />
            )}
          </video>
        ) : (
          <iframe
            src={item.video.src}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="h-full w-full border-0"
          />
        )}
      </div>
    </motion.div>
  );
}

export function ReviewsCarousel({ items, labels }: { items: ReviewCardData[]; labels: Labels }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ prev: false, next: false });
  const [active, setActive] = useState<ReviewCardData | null>(null);
  const close = useCallback(() => setActive(null), []);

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
    <div className="mt-8 md:mt-10">
      {(edges.prev || edges.next) && (
        <div className="mb-3 hidden justify-end gap-2 md:flex">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            disabled={!edges.prev}
            aria-label={labels.prev}
            className={arrowClass}
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            disabled={!edges.next}
            aria-label={labels.next}
            className={arrowClass}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      )}

      <ul
        ref={trackRef}
        onScroll={updateEdges}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item) => (
          // Auto margins centre a short row without cutting off a scrollable one.
          <li
            key={item.id}
            className="w-[78%] shrink-0 snap-start first:ml-auto last:mr-auto sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)] xl:w-[calc((100%-3.75rem)/4)]"
          >
            <article className="card-surface flex h-full flex-col rounded-3xl p-3">
              <button
                type="button"
                onClick={() => setActive(item)}
                aria-label={`${labels.watch} — ${item.name}, ${item.company}`}
                className="group relative block aspect-[9/16] w-full overflow-hidden rounded-2xl bg-surface-2 outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.poster}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <span className="gradient-accent absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-accent-fg shadow-[0_10px_30px_-8px_rgba(0,0,0,0.7)] transition-transform duration-300 group-hover:scale-110">
                  <Play size={22} className="ml-0.5" fill="currentColor" />
                </span>
              </button>

              <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
                <h3 className="text-base font-semibold text-text">{item.name}</h3>
                <p className="mt-1 text-xs text-text-muted">
                  {item.role} · {item.company}
                </p>
                <p className="text-xs text-text-faint">{item.niche}</p>
                <blockquote className="mt-3 text-sm leading-relaxed text-text-muted">
                  «{item.quote}»
                </blockquote>
                <div className="mt-auto pt-4">
                  <ul className="flex flex-wrap gap-1.5">
                    {item.products.map((product) => (
                      <li
                        key={product}
                        className="rounded-full border border-line-strong px-2.5 py-0.5 text-xs text-text-muted"
                      >
                        {product}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 border-t border-line pt-3 text-sm text-text">
                    <span className="block text-xs text-accent">{labels.result}</span>
                    {item.result}
                  </p>
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {active && <Player item={active} closeLabel={labels.close} onClose={close} />}
      </AnimatePresence>
    </div>
  );
}
