import { Section } from "@/components/shared/Section";
import { Container } from "@/components/shared/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { getReviews } from "@/content/data/reviews";
import type { ReviewService } from "@/lib/reviewServices";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/content/dictionaries";
import { TextGrid, VideoGrid } from "./ReviewGrids";
import { AllReviewsLink } from "./AllReviewsLink";

const LIMIT = 3;

/** Up to three reviews about one service: text first, videos fill the rest. */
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
  const videos = all.video.filter((item) => item.service === service);
  const texts = all.text
    .filter((item) => item.service === service)
    .slice(0, videos.length > 0 ? LIMIT - 1 : LIMIT);
  const shownVideos = videos.slice(0, LIMIT - texts.length);
  if (texts.length + shownVideos.length === 0) return null;

  return (
    <Section className="border-t border-line">
      <Container>
        <SectionTitle eyebrow={t.eyebrow} title={t.serviceTitle} />
        <div className="mt-10 space-y-5">
          {texts.length > 0 && <TextGrid items={texts} t={t} />}
          {shownVideos.length > 0 && <VideoGrid items={shownVideos} t={t} />}
        </div>
        <AllReviewsLink locale={locale} label={t.allReviews} />
      </Container>
    </Section>
  );
}
