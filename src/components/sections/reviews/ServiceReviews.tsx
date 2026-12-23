import { Section } from "@/components/shared/Section";
import { Container } from "@/components/shared/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { getReviews } from "@/content/data/reviews";
import type { ReviewService } from "@/lib/reviewServices";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/content/dictionaries";
import { LetterGrid, TextGrid, VideoGrid } from "./ReviewGrids";
import { AllReviewsLink } from "./AllReviewsLink";

const LIMIT = 3;

/** Up to three reviews about one service. Samples show only while nothing real exists. */
export function ServiceReviews({
  locale,
  dict,
  service,
}: {
  locale: Locale;
  dict: Dictionary;
  service: ReviewService;
}) {
  const t = dict.reviews;
  const all = getReviews(locale);
  // One of each type first, so that letters do not push out videos.
  const byType = [all.video, all.text, all.letter].map((items) =>
    items.filter((item) => item.services.includes(service)),
  );
  const tagged = Array.from({ length: LIMIT }, (_, i) => byType.flatMap((items) => items[i] ?? [])).flat();
  const real = tagged.filter((item) => !item.placeholder);
  const shown = new Set((real.length > 0 ? real : tagged).slice(0, LIMIT).map((item) => item.id));
  if (shown.size === 0) return null;

  const letters = all.letter.filter((item) => shown.has(item.id));
  const texts = all.text.filter((item) => shown.has(item.id));
  const videos = all.video.filter((item) => shown.has(item.id));

  return (
    <Section className="border-t border-line">
      <Container>
        <SectionTitle eyebrow={t.eyebrow} title={t.serviceTitle} />
        {/* `contents` puts cards of all three types into this one grid. */}
        <div className="mt-10 grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {videos.length > 0 && <VideoGrid className="contents" items={videos} t={t} />}
          {texts.length > 0 && <TextGrid className="contents" items={texts} t={t} />}
          {letters.length > 0 && (
            <LetterGrid className="contents" items={letters} t={t} closeLabel={dict.common.close} />
          )}
        </div>
        <AllReviewsLink locale={locale} label={t.allReviews} />
      </Container>
    </Section>
  );
}
