import { notFound } from "next/navigation";
import { ChartColumn, ChartLine, CircleOff, Copy, Database, Factory, GraduationCap, KeyRound, LifeBuoy, PackageX, ScanBarcode, Settings2, ShoppingCart, Truck, Warehouse, Workflow } from "lucide-react";
import { VendorPage, vendorMeta } from "@/components/sections/service/VendorPage";
import { MoyskladCalculator } from "@/components/sections/pricing/MoyskladCalculator";
import { licensePricing } from "@/content/data/licenses";
import { isPromoActive } from "@/lib/promo";
import { getDictionary } from "@/content/dictionaries";
import { moysklad } from "@/content/vendors/moysklad";
import { isLocale } from "@/lib/i18n";

export const generateMetadata = vendorMeta("moysklad", moysklad);

export default async function MoyskladPage({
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
      slug="moysklad"
      data={moysklad}
      painIcons={[PackageX, CircleOff, Copy, ChartLine]}
      featureIcons={[Warehouse, ShoppingCart, ScanBarcode, Truck, Factory, ChartColumn]}
      workIcons={[KeyRound, Settings2, Database, Workflow, GraduationCap, LifeBuoy]}
      reviewService="moysklad"
    >
      <MoyskladCalculator
        locale={locale}
        t={dict.licensePricing}
        promoAtBuild={isPromoActive(licensePricing.moysklad.promo.endsAt)}
      />
    </VendorPage>
  );
}
