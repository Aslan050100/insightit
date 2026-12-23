import { Section } from "@/components/shared/Section";
import { Container } from "@/components/shared/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { getReviews } from "@/content/data/reviews";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/content/dictionaries";
import { LetterGrid } from "./ReviewGrids";

export function LettersSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const letters = getReviews(locale).letter;
  if (letters.length === 0) return null;

  return (
    <Section className="border-t border-line">
      <Container>
        <SectionTitle eyebrow={dict.reviews.eyebrow} title={dict.reviews.types.letter} />
        <div className="mt-10">
          <LetterGrid items={letters} t={dict.reviews} closeLabel={dict.common.close} />
        </div>
      </Container>
    </Section>
  );
}
