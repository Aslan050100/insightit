import { notFound } from "next/navigation";
import { ChartColumn, EyeOff, GraduationCap, KeyRound, LifeBuoy, ListTree, Megaphone, Mic, MicOff, Phone, PhoneCall, PhoneMissed, PhoneOff, Split, Workflow } from "lucide-react";
import { VendorPage, vendorMeta } from "@/components/sections/service/VendorPage";
import { SipuniQuote } from "@/components/sections/pricing/SipuniQuote";
import { getDictionary } from "@/content/dictionaries";
import { sipuni } from "@/content/vendors/telephony";
import { isLocale } from "@/lib/i18n";

export const generateMetadata = vendorMeta("sipuni", sipuni);

export default async function SipuniPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <VendorPage
      locale={locale}
      dict={dict}
      slug="sipuni"
      data={sipuni}
      // Clients with another telephony would look odd on the Sipuni page.
      reviewsExclude={["binotel", "telephony"]}
      painIcons={[PhoneOff, PhoneMissed, MicOff, EyeOff]}
      featureIcons={[PhoneCall, Split, Mic, ListTree, ChartColumn, Megaphone]}
      workIcons={[KeyRound, Phone, ListTree, Workflow, GraduationCap, LifeBuoy]}
      publicPrices={false}
    >
      <SipuniQuote t={dict.licensePricing} />
    </VendorPage>
  );
}
