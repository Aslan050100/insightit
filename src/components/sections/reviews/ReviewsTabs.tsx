"use client";

import { useState } from "react";
import type { ReviewType, Reviews } from "@/content/data/reviews";
import { REVIEW_SERVICES, type ReviewService } from "@/lib/reviewServices";
import type { Dictionary } from "@/content/dictionaries";
import { Segmented } from "@/components/shared/Segmented";
import { LetterGrid, TextGrid, VideoGrid } from "./ReviewGrids";

const TYPES: ReviewType[] = ["video", "text", "letter"];

/**
 * Tabs by review type. The home page passes `limit`; the /reviews page passes
 * nothing and also gets the «Все» tab and the filter by service.
 */
export function ReviewsTabs({
  reviews,
  t,
  closeLabel,
  limit,
}: {
  reviews: Reviews;
  t: Dictionary["reviews"];
  closeLabel: string;
  limit?: number;
}) {
  const full = limit === undefined;
  const types = TYPES.filter((type) => reviews[type].length > 0);
  // Do not greet visitors with a tab that only holds a sample entry.
  const firstReal = types.find((type) => reviews[type].some((item) => !item.placeholder));
  const [tab, setTab] = useState<ReviewType | "all">(full ? "all" : (firstReal ?? types[0]));
  const [service, setService] = useState<ReviewService | "all">("all");

  const services = REVIEW_SERVICES.filter((s) =>
    types.some((type) => reviews[type].some((item) => item.services.includes(s))),
  );
  const filter = <I extends { services: ReviewService[] }>(items: I[]) =>
    items.filter((item) => service === "all" || item.services.includes(service)).slice(0, limit);

  const shown: Reviews = {
    video: filter(reviews.video),
    // Text cards sit three in a row, the other types four.
    text: full ? filter(reviews.text) : filter(reviews.text).slice(0, 3),
    letter: filter(reviews.letter),
  };
  const visible = types.filter((type) => (tab === "all" || tab === type) && shown[type].length > 0);

  return (
    <div>
      <Segmented
        label={t.typeFilter}
        value={tab}
        onChange={setTab}
        options={[
          ...(full ? [{ value: "all" as const, label: t.all }] : []),
          ...types.map((type) => ({ value: type, label: t.types[type] })),
        ]}
      />
      {full && services.length > 0 && (
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="text-sm text-text-muted">{t.serviceFilter}</span>
          <Segmented
            label={t.serviceFilter}
            value={service}
            onChange={setService}
            options={[
              { value: "all" as const, label: t.allServices },
              ...services.map((s) => ({ value: s, label: t.services[s] })),
            ]}
          />
        </div>
      )}

      <div className="mt-8 space-y-14" aria-live="polite">
        {visible.map((type) => (
          <div key={type}>
            {full && (
              <h2 className="mb-6 text-2xl font-bold text-text sm:text-3xl">{t.types[type]}</h2>
            )}
            {type === "video" && <VideoGrid items={shown.video} t={t} />}
            {type === "text" && <TextGrid items={shown.text} t={t} />}
            {type === "letter" && (
              <LetterGrid items={shown.letter} t={t} closeLabel={closeLabel} />
            )}
          </div>
        ))}
        {visible.length === 0 && <p className="text-base text-text-muted">{t.empty}</p>}
      </div>
    </div>
  );
}
