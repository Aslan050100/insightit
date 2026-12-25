import { notFound } from "next/navigation";
import { BadgeCheck, Bot, Copy, Eye, EyeOff, GraduationCap, Inbox, KeyRound, LifeBuoy, MessagesSquare, Send, Settings2, Smartphone, UserX, Workflow } from "lucide-react";
import { VendorPage, vendorMeta } from "@/components/sections/service/VendorPage";
import { WazzupCalculator } from "@/components/sections/pricing/WazzupCalculator";
import { getDictionary } from "@/content/dictionaries";
import { wazzup } from "@/content/vendors/wazzup";
import { isLocale } from "@/lib/i18n";

export const generateMetadata = vendorMeta("wazzup", wazzup);

export default async function WazzupPage({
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
      slug="wazzup"
      data={wazzup}
      reviewService="wazzup"
      painIcons={[Inbox, UserX, EyeOff, Copy]}
      featureIcons={[MessagesSquare, Workflow, Send, Eye, BadgeCheck, Smartphone]}
      workIcons={[KeyRound, MessagesSquare, Settings2, Bot, GraduationCap, LifeBuoy]}
    >
      <WazzupCalculator t={dict.licensePricing} />
    </VendorPage>
  );
}
