import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { getDictionary } from "@/content/dictionaries";
import { pageMeta } from "@/lib/metadata";
import { PageHero } from "@/components/shared/PageHero";
import { CasesGrid } from "@/components/sections/cases/CasesGrid";
import { ClientLogosWall } from "@/components/sections/cases/ClientLogosWall";
import { JsonLd } from "@/components/shared/JsonLd";
import { AuditButton } from "@/components/shared/AuditButton";
import { breadcrumbJsonLd } from "@/lib/jsonld";

export const generateMetadata = pageMeta(
  "cases",
  {
    ru: "Кейсы внедрения Битрикс24 и CRM — InsightIT",
    kz: "Битрикс24 және CRM енгізу кейстері — InsightIT",
  },
  {
    ru: "Реальные результаты внедрения CRM и автоматизации: +40% конверсии, 0 потерянных заявок, сотни обработанных заказов.",
    kz: "CRM енгізу мен автоматтандырудың нақты нәтижелері: +40% конверсия, 0 жоғалған өтінім, жүздеген өңделген тапсырыс.",
  },
);

export default async function CasesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(locale, [{ name: dict.nav.cases, path: "cases" }])} />
      <PageHero
        eyebrow={dict.casesPage.eyebrow}
        title={dict.casesPage.title}
        subtitle={dict.casesPage.subtitle}
      >
        <AuditButton locale={locale} place="hero" />
      </PageHero>
      <CasesGrid locale={locale} />
      <ClientLogosWall labels={dict.casesPage} />
    </>
  );
}
