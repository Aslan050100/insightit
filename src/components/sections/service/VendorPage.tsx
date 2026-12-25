import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { ServiceHero } from "./ServiceHero";
import { ServicePains } from "./ServicePains";
import { ServiceFeatures } from "./ServiceFeatures";
import { ServiceIntegrations } from "./ServiceIntegrations";
import { ServiceProcess } from "./ServiceProcess";
import { PartnerProof } from "./PartnerProof";
import { PricingFrame } from "@/components/sections/pricing/PricingFrame";
import { ClientsMarquee } from "@/components/sections/ClientsMarquee";
import { CasesPreview } from "@/components/sections/home/CasesPreview";
import { ServiceReviews } from "@/components/sections/reviews/ServiceReviews";
import { ContactSplit } from "@/components/sections/contacts/ContactSplit";
import { FaqSection } from "@/components/shared/FaqSection";
import { JsonLd } from "@/components/shared/JsonLd";
import { certificates } from "@/content/data/certificates";
import type { Dictionary } from "@/content/dictionaries";
import type { VendorData } from "@/content/vendors/types";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/jsonld";
import { pageMeta } from "@/lib/metadata";
import type { ReviewService } from "@/lib/reviewServices";
import type { Locale } from "@/lib/i18n";

export type VendorSlug = "moysklad" | "sipuni" | "wazzup" | "binotel";

export function vendorMeta(slug: VendorSlug, { content }: VendorData) {
  return pageMeta(
    slug,
    { ru: content.ru.metaTitle, kz: content.kz.metaTitle },
    { ru: content.ru.metaDescription, kz: content.kz.metaDescription },
  );
}

/** Shared layout of /moysklad, /sipuni, /wazzup and /binotel. */
export function VendorPage({
  locale,
  dict,
  slug,
  data,
  painIcons,
  featureIcons,
  workIcons,
  reviewService = "bitrix24",
  reviewsExclude,
  publicPrices = true,
  children,
}: {
  locale: Locale;
  dict: Dictionary;
  slug: VendorSlug;
  data: VendorData;
  painIcons: LucideIcon[];
  featureIcons: LucideIcon[];
  workIcons: LucideIcon[];
  reviewService?: ReviewService;
  reviewsExclude?: ReviewService[];
  /** The vendor publishes prices in tenge: say where they come from. */
  publicPrices?: boolean;
  /** Licence calculator or price cards. */
  children: ReactNode;
}) {
  const content = data.content[locale];
  const certificate = certificates.find((item) => item.id === slug);

  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: content.title,
          description: content.metaDescription,
          url: `https://insightit.kz/${locale}/${slug}/`,
        })}
      />
      <JsonLd data={breadcrumbJsonLd(locale, [{ name: dict.nav[slug], path: slug }])} />
      <ServiceHero locale={locale} content={content} />
      <ServicePains content={content} icons={painIcons} />
      <ServiceFeatures content={content} icons={featureIcons} />
      <ServiceIntegrations locale={locale} content={content} />
      <ServiceFeatures
        content={{
          featuresEyebrow: content.worksEyebrow,
          featuresTitle: content.worksTitle,
          featuresSubtitle: content.worksSubtitle,
          features: content.works,
        }}
        icons={workIcons}
      />
      <PricingFrame
        id="service-pricing"
        title={content.pricingTitle}
        subtitle={content.pricingSubtitle}
        bonus={dict.pricingSection.bonus}
        dict={dict}
      >
        {children}
        {publicPrices && (
          <p className="mt-4 text-sm text-text-muted">{dict.licensePricing.vendorPriceNote}</p>
        )}
      </PricingFrame>
      {certificate && (
        <PartnerProof
          locale={locale}
          certificate={certificate}
          title={content.partnerTitle}
          text={content.partnerText}
          t={dict.certificates}
          closeLabel={dict.common.close}
        />
      )}
      <ServiceProcess locale={locale} content={content} steps={data.steps} />
      <ClientsMarquee dict={dict} />
      <CasesPreview locale={locale} dict={dict} />
      <ServiceReviews locale={locale} dict={dict} service={reviewService} fallback="bitrix24" exclude={reviewsExclude} />
      <FaqSection eyebrow={content.faqEyebrow} title={content.faqTitle} items={content.faq} />
      <div id="contacts" className="scroll-mt-16">
        <ContactSplit locale={locale} dict={dict} />
      </div>
    </>
  );
}
