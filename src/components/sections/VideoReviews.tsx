import { Section } from "@/components/shared/Section";
import { Container } from "@/components/shared/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { AuditButton } from "@/components/shared/AuditButton";
import { JsonLd } from "@/components/shared/JsonLd";
import { ReviewsCarousel, type ReviewCardData } from "./ReviewsCarousel";
import { publishedReviews, type ReviewText } from "@/content/data/videoReviews";
import { reviewsJsonLd } from "@/lib/jsonld";
import { parseVideo } from "@/lib/video";
import { pick, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/content/dictionaries";

const text = (value: ReviewText, locale: Locale) =>
  typeof value === "string" ? value : pick(value, locale);

/** «Отзывы клиентов». Renders nothing until there is a non-draft review. */
export function VideoReviews({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  if (publishedReviews.length === 0) return null;

  const v = dict.videoSection;
  const items: ReviewCardData[] = publishedReviews.map((review) => ({
    id: review.id,
    name: review.name,
    role: text(review.role, locale),
    company: review.company,
    niche: text(review.niche, locale),
    quote: text(review.quote, locale),
    result: text(review.result, locale),
    products: review.products,
    poster: review.poster,
    date: review.date,
    video: parseVideo(review.video, locale),
    subtitles: review.subtitles
      ? {
          src: text(review.subtitles, locale),
          lang: locale === "kz" && typeof review.subtitles !== "string" ? "kk" : "ru",
        }
      : undefined,
  }));

  return (
    <Section id="reviews" className="scroll-mt-16 border-y border-line bg-surface-1/30">
      <JsonLd data={reviewsJsonLd(items)} />
      <Container>
        <SectionTitle eyebrow={v.eyebrow} title={v.title} subtitle={v.subtitle} />
        <ReviewsCarousel
          items={items}
          labels={{
            watch: v.watch,
            prev: v.prev,
            next: v.next,
            result: v.result,
            close: dict.common.close,
          }}
        />
        <div className="mt-8 flex justify-center">
          <AuditButton locale={locale} place="reviews" className="w-full sm:w-auto" />
        </div>
      </Container>
    </Section>
  );
}
