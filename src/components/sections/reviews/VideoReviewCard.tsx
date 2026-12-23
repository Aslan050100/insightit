"use client";

import { Play } from "lucide-react";
import type { VideoReview } from "@/content/data/reviews";
import type { Dictionary } from "@/content/dictionaries";
import { textLinkClass } from "@/components/shared/Button";
import { InstagramIcon } from "@/components/shared/InstagramIcon";
import { cn } from "@/lib/utils";
import { PlaceholderBadge } from "./PlaceholderBadge";

/** Only the poster is in the page; the video itself is requested after a click. */
export function VideoReviewCard({
  item,
  t,
  playing,
  onPlay,
}: {
  item: VideoReview;
  t: Dictionary["reviews"];
  playing: boolean;
  onPlay: () => void;
}) {
  const title = `${item.name}, ${item.company}`;

  // Instagram's own embed is too wide for a card and often asks to log in,
  // so a Reel opens in Instagram instead of playing here.
  const opensInstagram = item.video.kind === "instagram";
  const posterClass =
    "group absolute inset-0 rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent";
  const poster = (
    <>
      {item.poster ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.poster}
            alt={`${item.company} — ${t.altReview}`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </>
      ) : (
        <span className="flex h-full w-full flex-col items-center bg-[linear-gradient(160deg,#1c2a4d,#070b16)] px-5 pt-[24%]">
          {item.logo ? (
            <span
              className={cn(
                "flex h-24 w-full max-w-44 items-center justify-center",
                !item.logoOnDark && "rounded-2xl bg-white p-4",
              )}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.logo}
                alt={`${item.company} — ${t.altReview}`}
                loading="lazy"
                decoding="async"
                className="max-h-full max-w-full object-contain"
              />
            </span>
          ) : (
            <span className="flex h-24 items-center text-center text-2xl font-semibold text-white">
              {item.company}
            </span>
          )}
        </span>
      )}
      <span
        className={cn(
          "gradient-accent absolute left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-accent-fg shadow-[0_10px_30px_-8px_rgba(0,0,0,0.7)] transition-transform duration-300 group-hover:scale-110",
          // Lower on vertical posters, so the button does not cover the face.
          item.poster && item.vertical ? "top-[68%]" : "top-1/2",
        )}
      >
        {opensInstagram ? <InstagramIcon size={26} /> : <Play size={22} className="ml-0.5" fill="currentColor" />}
      </span>
      {item.duration && (
        <span className="absolute bottom-3 right-3 rounded-md bg-black/70 px-2 py-0.5 text-xs font-medium text-white">
          {item.duration}
        </span>
      )}
    </>
  );

  return (
    <article className="card-surface rounded-3xl p-3">
      <div
        className={cn(
          "relative overflow-hidden rounded-2xl bg-surface-2",
          item.vertical ? "aspect-[9/16]" : "aspect-video",
        )}
      >
        {!playing ? (
          <>
            {item.placeholder && <PlaceholderBadge label={t.placeholder} />}
            {opensInstagram ? (
              <a
                href={item.video.src}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t.openInstagram}: ${title}`}
                className={posterClass}
              >
                {poster}
              </a>
            ) : (
              <button
                type="button"
                onClick={onPlay}
                aria-label={`${t.watch}: ${title}`}
                className={posterClass}
              >
                {poster}
              </button>
            )}
          </>
        ) : item.video.kind === "file" ? (
          <video
            src={item.video.src}
            poster={item.poster}
            controls
            autoPlay
            playsInline
            className="h-full w-full bg-black object-contain"
          >
            {item.subtitles && <track default kind="subtitles" src={item.subtitles} />}
          </video>
        ) : (
          <iframe
            src={item.video.src}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="h-full w-full border-0"
          />
        )}
      </div>

      <div className="px-2 pb-2 pt-4">
        <h3 className="text-base font-semibold text-text">{item.name}</h3>
        <p className="mt-1 text-sm text-text-muted">
          {[item.role, item.company].filter(Boolean).join(", ")}
        </p>
        {item.instagram && (
          <a
            href={item.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(textLinkClass, "mt-2")}
          >
            <InstagramIcon size={14} />
            {t.openInstagram}
          </a>
        )}
        {item.services.length > 0 && (
          <p className="mt-1 text-xs text-accent">{item.services.map((s) => t.services[s]).join(" · ")}</p>
        )}
      </div>
    </article>
  );
}
