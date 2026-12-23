import { notFound } from "next/navigation";
import { Inbox, UserX, FileSpreadsheet, BarChart3, Filter, MessagesSquare, Bot, Users, Gift } from "lucide-react";
import { isLocale } from "@/lib/i18n";
import { getDictionary } from "@/content/dictionaries";
import { pageMeta } from "@/lib/metadata";
import { ServiceHero } from "@/components/sections/service/ServiceHero";
import { ServicePains } from "@/components/sections/service/ServicePains";
import { ServiceFeatures } from "@/components/sections/service/ServiceFeatures";
import { PricingFrame } from "@/components/sections/pricing/PricingFrame";
import { AmoCalculator } from "@/components/sections/pricing/AmoCalculator";
import { ServiceReviews } from "@/components/sections/reviews/ServiceReviews";
import { ContactSplit } from "@/components/sections/contacts/ContactSplit";
import { ServiceProcess } from "@/components/sections/service/ServiceProcess";
import { CasesPreview } from "@/components/sections/home/CasesPreview";
import { FaqSection } from "@/components/shared/FaqSection";
import { licensePricing } from "@/content/data/licenses";
import { isPromoActive } from "@/lib/promo";
import { amocrmProcessSteps } from "@/content/data/process";
import { JsonLd } from "@/components/shared/JsonLd";
import { serviceJsonLd, breadcrumbJsonLd } from "@/lib/jsonld";

const TITLES = {
  ru: "Внедрение amoCRM в Казахстане за 7–14 дней",
  kz: "amoCRM-ді Қазақстанда 7–14 күнде енгізу",
};
const DESCRIPTIONS = {
  ru: "Внедряем amoCRM под ключ: все каналы продаж в одном окне, WhatsApp и Instagram, автоматизация заявок. Запуск за 7–14 дней, 14 дней бесплатно.",
  kz: "amoCRM-ді кілтпен енгіземіз: барлық сату арнасы бір терезеде, WhatsApp пен Instagram, өтінімдерді автоматтандыру. 7–14 күнде, 14 күн тегін.",
};

export const generateMetadata = pageMeta("amocrm", TITLES, DESCRIPTIONS);

export default async function AmoCrmPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const content = dict.amocrmPage;

  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: TITLES[locale],
          description: DESCRIPTIONS[locale],
          url: `https://insightit.kz/${locale}/amocrm/`,
        })}
      />
      <JsonLd data={breadcrumbJsonLd(locale, [{ name: dict.nav.amocrm, path: "amocrm" }])} />
      <ServiceHero locale={locale} content={content} />
      <ServicePains content={content} icons={[Inbox, UserX, FileSpreadsheet, BarChart3]} />
      <ServiceFeatures
        content={content}
        icons={[Filter, MessagesSquare, Bot, BarChart3, Users, Gift]}
      />
      <PricingFrame
        id="service-pricing"
        title={dict.licensePricing.amoTitle}
        subtitle={dict.licensePricing.amoSubtitle}
        dict={dict}
      >
        <AmoCalculator
          locale={locale}
          t={dict.licensePricing}
          promoAtBuild={isPromoActive(licensePricing.amocrm.promo.endsAt)}
        />
      </PricingFrame>
      <ServiceProcess locale={locale} content={content} steps={amocrmProcessSteps} />
      <FaqSection eyebrow={content.faqEyebrow} title={content.faqTitle} items={content.faq} />
      <CasesPreview locale={locale} dict={dict} />
      <ServiceReviews locale={locale} dict={dict} service="amocrm" />
      <div id="contacts" className="scroll-mt-16">
        <ContactSplit locale={locale} dict={dict} />
      </div>
    </>
  );
}
