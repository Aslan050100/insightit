import { notFound } from "next/navigation";
import { BookOpen, Database, ListChecks, Network, ShoppingCart, Workflow } from "lucide-react";
import { isLocale } from "@/lib/i18n";
import { getDictionary } from "@/content/dictionaries";
import { pageMeta } from "@/lib/metadata";
import { CrmHero } from "@/components/sections/crm/CrmHero";
import { CrmSolution } from "@/components/sections/crm/CrmSolution";
import { CrmEditionsCompare } from "@/components/sections/crm/CrmEditionsCompare";
import { CrmFeatures } from "@/components/sections/crm/CrmFeatures";
import { CrmIntegrations } from "@/components/sections/crm/CrmIntegrations";
import { CrmTimeline } from "@/components/sections/crm/CrmTimeline";
import { PricingFrame } from "@/components/sections/pricing/PricingFrame";
import { Bitrix24BoxCalculator } from "@/components/sections/pricing/Bitrix24BoxCalculator";
import { Bitrix24Calculator } from "@/components/sections/pricing/Bitrix24Calculator";
import { Bitrix24Editions } from "@/components/sections/pricing/Bitrix24Editions";
import { ServiceFeatures } from "@/components/sections/service/ServiceFeatures";
import { ServiceReviews } from "@/components/sections/reviews/ServiceReviews";
import { ContactSplit } from "@/components/sections/contacts/ContactSplit";
import { CasesPreview } from "@/components/sections/home/CasesPreview";
import { FaqSection } from "@/components/shared/FaqSection";
import { JsonLd } from "@/components/shared/JsonLd";
import { serviceJsonLd, breadcrumbJsonLd } from "@/lib/jsonld";
import { licensePricing } from "@/content/data/licenses";
import { isPromoActive } from "@/lib/promo";

const TITLES = {
  ru: "Внедрение Bitrix24 под ключ в Казахстане — InsightIT",
  kz: "Bitrix24-ді Қазақстанда кілтпен енгізу — InsightIT",
};
const DESCRIPTIONS = {
  ru: "Внедрение Bitrix24 под ключ за 7–14 дней, облачная и коробочная версия: воронки, автоматизация, WhatsApp, Instagram и 1С. Обучение и поддержка в подарок.",
  kz: "Bitrix24-ді кілтпен 7–14 күнде енгізу, бұлттық және қораптық нұсқа: воронка, автоматтандыру, WhatsApp, Instagram және 1С. Оқыту мен қолдау сыйға.",
};

export const generateMetadata = pageMeta("crm", TITLES, DESCRIPTIONS);

export default async function CrmPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: TITLES[locale],
          description: DESCRIPTIONS[locale],
          url: `https://insightit.kz/${locale}/crm/`,
        })}
      />
      <JsonLd data={breadcrumbJsonLd(locale, [{ name: dict.nav.crm, path: "crm" }])} />
      <CrmHero locale={locale} dict={dict} />
      <CrmSolution locale={locale} dict={dict} />
      <CrmFeatures dict={dict} />
      <CrmIntegrations dict={dict} />
      <CrmTimeline locale={locale} dict={dict} />
      <PricingFrame
        id="crm-pricing"
        title={dict.licensePricing.bitrixTitle}
        subtitle={dict.licensePricing.bitrixSubtitle}
        dict={dict}
      >
        <Bitrix24Editions
          t={dict.licensePricing}
          cloud={
            <Bitrix24Calculator
              locale={locale}
              t={dict.licensePricing}
              promoAtBuild={isPromoActive(licensePricing.bitrix24.promo.endsAt)}
            />
          }
          box={
            <Bitrix24BoxCalculator
              locale={locale}
              t={dict.licensePricing}
              promoAtBuild={isPromoActive(licensePricing.bitrix24box.promo.endsAt)}
            />
          }
        />
      </PricingFrame>
      <CrmEditionsCompare dict={dict} />
      <ServiceFeatures
        content={dict.crmPage.boxFeatures}
        icons={[Workflow, ListChecks, BookOpen, ShoppingCart, Database, Network]}
      />
      <FaqSection eyebrow={dict.crmPage.faqEyebrow} title={dict.crmPage.faqTitle} items={dict.crmPage.faq} />
      <CasesPreview locale={locale} dict={dict} />
      <ServiceReviews locale={locale} dict={dict} service="bitrix24" />
      <div id="contacts" className="scroll-mt-16">
        <ContactSplit locale={locale} dict={dict} />
      </div>
    </>
  );
}
