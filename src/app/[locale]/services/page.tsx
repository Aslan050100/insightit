import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { getDictionary } from "@/content/dictionaries";
import { pageMeta } from "@/lib/metadata";
import { PageHero } from "@/components/shared/PageHero";
import { ServicesDetail } from "@/components/sections/services/ServicesDetail";
import { PartnersMarquee } from "@/components/sections/PartnersMarquee";
import { AuditButton } from "@/components/shared/AuditButton";
import { JsonLd } from "@/components/shared/JsonLd";
import { breadcrumbJsonLd } from "@/lib/jsonld";

export const generateMetadata = pageMeta(
  "services",
  {
    ru: "Услуги — сайты, приложения, UI/UX, CRM, 1С",
    kz: "Қызметтер — сайт, қосымша, UI/UX, CRM, 1С",
  },
  {
    ru: "Разработка сайтов и мобильных приложений, UI/UX дизайн, внедрение Bitrix24 / CRM и интеграция 1С для бизнеса в Казахстане.",
    kz: "Сайт пен мобильді қосымша әзірлеу, UI/UX дизайн, Bitrix24 / CRM енгізу және 1С интеграциясы — Қазақстандағы бизнеске.",
  },
);

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(locale, [{ name: dict.nav.services, path: "services" }])} />
      <PageHero
        eyebrow={dict.servicesPage.eyebrow}
        title={dict.servicesPage.title}
        subtitle={dict.servicesPage.subtitle}
      >
        <AuditButton locale={locale} place="hero" />
      </PageHero>
      <ServicesDetail locale={locale} dict={dict} />
      <PartnersMarquee dict={dict} />
    </>
  );
}
