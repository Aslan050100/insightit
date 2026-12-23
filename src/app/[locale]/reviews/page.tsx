import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { getDictionary } from "@/content/dictionaries";
import { getReviews } from "@/content/data/reviews";
import { pageMeta } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { PageHero } from "@/components/shared/PageHero";
import { Section } from "@/components/shared/Section";
import { Container } from "@/components/shared/Container";
import { AuditButton } from "@/components/shared/AuditButton";
import { JsonLd } from "@/components/shared/JsonLd";
import { ReviewsTabs } from "@/components/sections/reviews/ReviewsTabs";

export const generateMetadata = pageMeta(
  "reviews",
  {
    ru: "Отзывы клиентов о внедрении Битрикс24 и amoCRM — InsightIT",
    kz: "Битрикс24 және amoCRM енгізу туралы пікірлер — InsightIT",
  },
  {
    ru: "Видеоотзывы, отзывы и рекомендательные письма клиентов InsightIT: внедрение Битрикс24 и amoCRM, интеграция с 1С, сайты и поддержка в Казахстане.",
    kz: "InsightIT клиенттерінің бейне пікірлері, пікірлері мен ұсыныс хаттары: Битрикс24 және amoCRM енгізу, 1С интеграциясы, сайттар мен қолдау.",
  },
);

export default async function ReviewsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const t = dict.reviews;

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(locale, [{ name: dict.nav.reviews, path: "reviews" }])} />
      <PageHero eyebrow={t.eyebrow} title={t.pageTitle} subtitle={t.pageSubtitle}>
        <AuditButton locale={locale} place="hero" />
      </PageHero>
      <Section>
        <Container>
          <ReviewsTabs reviews={getReviews(locale)} t={t} closeLabel={dict.common.close} />
        </Container>
      </Section>
    </>
  );
}
