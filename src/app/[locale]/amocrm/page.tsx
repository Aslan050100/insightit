import { notFound } from "next/navigation";
import { Inbox, UserX, FileSpreadsheet, BarChart3, Filter, MessagesSquare, Bot, Users, Gift } from "lucide-react";
import { isLocale } from "@/lib/i18n";
import { getDictionary } from "@/content/dictionaries";
import { pageMeta } from "@/lib/metadata";
import { ServiceHero } from "@/components/sections/service/ServiceHero";
import { ServicePains } from "@/components/sections/service/ServicePains";
import { ServiceFeatures } from "@/components/sections/service/ServiceFeatures";
import { LicensesAndPrice } from "@/components/sections/LicensesAndPrice";
import { ServiceProcess } from "@/components/sections/service/ServiceProcess";
import { CasesPreview } from "@/components/sections/home/CasesPreview";
import { FaqSection } from "@/components/shared/FaqSection";
import { IMPLEMENTATION_PRICE } from "@/content/data/pricing";
import { amocrmProcessSteps } from "@/content/data/process";
import { JsonLd } from "@/components/shared/JsonLd";
import { serviceJsonLd, breadcrumbJsonLd } from "@/lib/jsonld";

const TITLES = {
  ru: "Внедрение amoCRM в Казахстане за 7–14 дней",
  kz: "amoCRM-ді Қазақстанда 7–14 күнде енгізу",
};
const DESCRIPTIONS = {
  ru: "От 150 000 ₸. Внедряем amoCRM под ключ: все каналы продаж в одном окне, WhatsApp и Instagram, автоматизация заявок. Запуск за 7–14 дней, 14 дней бесплатно.",
  kz: "150 000 ₸-ден. amoCRM-ді кілтпен енгіземіз: барлық сату арнасы бір терезеде, WhatsApp пен Instagram, өтінімдерді автоматтандыру. 7–14 күнде, 14 күн тегін.",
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
          priceValue: IMPLEMENTATION_PRICE,
        })}
      />
      <JsonLd data={breadcrumbJsonLd(locale, [{ name: dict.nav.amocrm, path: "amocrm" }])} />
      <ServiceHero locale={locale} content={content} />
      <ServicePains content={content} icons={[Inbox, UserX, FileSpreadsheet, BarChart3]} />
      <ServiceFeatures
        content={content}
        icons={[Filter, MessagesSquare, Bot, BarChart3, Users, Gift]}
      />
      <LicensesAndPrice locale={locale} dict={dict} id="service-pricing" />
      <ServiceProcess locale={locale} content={content} steps={amocrmProcessSteps} />
      <FaqSection eyebrow={content.faqEyebrow} title={content.faqTitle} items={content.faq} />
      <CasesPreview locale={locale} dict={dict} />
    </>
  );
}
