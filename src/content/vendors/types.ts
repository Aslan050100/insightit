import type { ServiceHeroContent } from "@/components/sections/service/ServiceHero";
import type { ServicePainsContent } from "@/components/sections/service/ServicePains";
import type { ServiceFeaturesContent } from "@/components/sections/service/ServiceFeatures";
import type { ServiceProcessContent } from "@/components/sections/service/ServiceProcess";
import type { ProcessStep } from "@/content/data/process";
import type { Locale } from "@/lib/i18n";

/** Texts of one vendor page: /moysklad, /sipuni, /wazzup, /binotel. */
export interface VendorContent
  extends ServiceHeroContent,
    ServicePainsContent,
    ServiceFeaturesContent,
    ServiceProcessContent {
  metaTitle: string;
  metaDescription: string;
  worksEyebrow: string;
  worksTitle: string;
  worksSubtitle: string;
  works: { title: string; desc: string }[];
  integrationsEyebrow: string;
  integrationsTitle: string;
  integrationsSubtitle: string;
  /** `href` — internal path without the locale prefix. */
  integrations: { title: string; desc: string; href?: string }[];
  pricingTitle: string;
  pricingSubtitle: string;
  partnerTitle: string;
  partnerText: string;
  faqEyebrow: string;
  faqTitle: string;
  faq: { q: string; a: string }[];
}

export interface VendorData {
  content: Record<Locale, VendorContent>;
  steps: ProcessStep[];
}
