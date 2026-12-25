import { notFound } from "next/navigation";
import { GraduationCap, KeyRound, LifeBuoy, ListTree, Megaphone, Mic, MicOff, Phone, PhoneCall, PhoneMissed, PhoneOff, Unplug, Users, Workflow } from "lucide-react";
import { VendorPage, vendorMeta } from "@/components/sections/service/VendorPage";
import { BinotelTiers } from "@/components/sections/pricing/BinotelTiers";
import { getDictionary } from "@/content/dictionaries";
import { binotel } from "@/content/vendors/telephony";
import { isLocale } from "@/lib/i18n";

export const generateMetadata = vendorMeta("binotel", binotel);

export default async function BinotelPage({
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
      slug="binotel"
      data={binotel}
      reviewService="binotel"
      painIcons={[PhoneOff, Unplug, MicOff, PhoneMissed]}
      featureIcons={[PhoneCall, Users, Mic, PhoneMissed, ListTree, Megaphone]}
      workIcons={[KeyRound, Phone, ListTree, Workflow, GraduationCap, LifeBuoy]}
    >
      <BinotelTiers t={dict.licensePricing} />
    </VendorPage>
  );
}
