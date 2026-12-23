import { Section } from "@/components/shared/Section";
import { Container } from "@/components/shared/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { ReviewsTabs } from "@/components/sections/reviews/ReviewsTabs";
import { AllReviewsLink } from "@/components/sections/reviews/AllReviewsLink";
import { getReviews } from "@/content/data/reviews";
import { type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/content/dictionaries";

export function TestimonialsSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.testimonialsSection;
  const reviews = getReviews(locale);
  if (Object.values(reviews).every((list) => list.length === 0)) return null;

  return (
    <Section id="reviews" className="scroll-mt-16">
      <Container>
        <SectionTitle eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} />
        <div className="mt-10">
          <ReviewsTabs reviews={reviews} t={dict.reviews} closeLabel={dict.common.close} limit={4} />
        </div>
        <AllReviewsLink locale={locale} label={dict.reviews.allReviews} />
      </Container>
    </Section>
  );
}
