import type { ReactNode } from "react";

export function LogoMarquee({
  items,
  durationSec,
}: {
  items: ReactNode[];
  /** One full loop. Scale it with the number of items to keep the speed constant. */
  durationSec?: number;
}) {
  return (
    <div className="marquee relative w-full overflow-hidden py-2">
      <div
        className="marquee-track flex w-max items-center gap-3 sm:gap-4"
        style={durationSec ? { animationDuration: `${durationSec}s` } : undefined}
      >
        {items.map((item, i) => (
          <div key={i} className="shrink-0">
            {item}
          </div>
        ))}
        {items.map((item, i) => (
          <div key={`dup-${i}`} className="shrink-0" aria-hidden>
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
