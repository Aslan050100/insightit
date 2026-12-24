import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import { notFound } from "next/navigation";
import Script from "next/script";
import "../globals.css";
import { Header } from "@/components/layout/Header";
import { PromoBanner } from "@/components/layout/PromoBanner";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/motion/PageTransition";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { GlassFilter } from "@/components/shared/GlassFilter";
import { UtmCapture } from "@/components/shared/UtmCapture";
import { StickyMobileBar } from "@/components/layout/StickyMobileBar";
import { JsonLd } from "@/components/shared/JsonLd";
import { GoogleTagManagerHead, GoogleTagManagerNoscript } from "@/components/shared/GoogleTagManager";
import { ConversionTracking } from "@/components/shared/ConversionTracking";
import { MetaPixelHead, MetaPixelNoscript } from "@/components/shared/MetaPixel";
import { organizationJsonLd } from "@/lib/jsonld";
import { clientsCountLabel } from "@/content/data/clients";
import { licensePricing } from "@/content/data/licenses";
import { getDictionary } from "@/content/dictionaries";
import { isPromoActive } from "@/lib/promo";
import { isLocale, locales, htmlLang, type Locale } from "@/lib/i18n";

const inter = Inter({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const SITE_URL = "https://insightit.kz";

const META: Record<Locale, { title: string; description: string }> = {
  ru: {
    title: "Внедрение Битрикс24 и CRM в Казахстане — InsightIT",
    description:
      `Внедрение Bitrix24 / CRM за 7–14 дней, разработка сайтов и автоматизация продаж по всему Казахстану. Нам доверяют ${clientsCountLabel} компаний.`,
  },
  kz: {
    title: "Битрикс24 және CRM-ді Қазақстанда енгізу — InsightIT",
    description:
      `Bitrix24 / CRM-ді 7–14 күнде енгізу, сайт әзірлеу және сатуды автоматтандыру. Бізге ${clientsCountLabel} компания сенеді.`,
  },
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc: Locale = isLocale(locale) ? locale : "ru";
  const meta = META[loc];

  return {
    metadataBase: new URL(SITE_URL),
    title: { default: meta.title, template: "%s | InsightIT" },
    description: meta.description,
    alternates: {
      canonical: `/${loc}/`,
      languages: { ru: "/ru/", kk: "/kz/", "x-default": "/ru/" },
    },
    openGraph: {
      type: "website",
      siteName: "InsightIT",
      title: meta.title,
      description: meta.description,
      locale: loc === "kz" ? "kk_KZ" : "ru_RU",
      url: `${SITE_URL}/${loc}`,
      images: [
        {
          url: `/og/default-${loc}.png`,
          width: 1200,
          height: 630,
          alt: meta.title,
        },
      ],
    },
    robots: { index: true, follow: true },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <html
      lang={htmlLang[locale]}
      className={`${inter.variable} ${manrope.variable}`}
      // Without it smooth scrolling stops halfway on links like /crm#crm-pricing.
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script
          id="theme-init"
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark')t='dark';document.documentElement.setAttribute('data-theme',t);}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();",
          }}
        />
        <GoogleTagManagerHead />
        <MetaPixelHead />
      </head>
      <body className="min-h-screen bg-night text-text antialiased pb-14 xl:pb-0">
        <GoogleTagManagerNoscript />
        <MetaPixelNoscript />
        <JsonLd data={organizationJsonLd()} />
        <GlassFilter />
        <UtmCapture />
        <ConversionTracking />
        <ScrollProgress />
        <PromoBanner
          locale={locale}
          t={dict.promoBanner}
          activeAtBuild={{
            bitrix24: isPromoActive(licensePricing.bitrix24.promo.endsAt),
            amocrm: isPromoActive(licensePricing.amocrm.promo.endsAt),
          }}
        />
        <Header locale={locale} dict={dict} />
        <PageTransition>{children}</PageTransition>
        <Footer locale={locale} dict={dict} />
        <StickyMobileBar locale={locale} dict={dict} />
        <Script id="bitrix24-crm-widget" strategy="afterInteractive">
          {`(function(w,d,u){var s=d.createElement('script');s.async=true;s.src=u+'?'+(Date.now()/60000|0);var h=d.getElementsByTagName('script')[0];h.parentNode.insertBefore(s,h);})(window,document,'https://cdn-ru.bitrix24.kz/b27351276/crm/site_button/loader_1_56dniu.js');`}
        </Script>
        {/* GA4 has its own queue: in the shared dataLayer its events would fire GTM triggers a second time. */}
        <Script
          id="gtag-js"
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-BX6Z6416PR&l=gaLayer"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`window.gaLayer = window.gaLayer || [];
          function gtag(){gaLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-BX6Z6416PR');`}
        </Script>
        <Script id="yandex-metrika" strategy="afterInteractive">
          {`(function(m,e,t,r,i,k,a){
              m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
              m[i].l=1*new Date();
              for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
              k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
          })(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=112712468', 'ym');
          ym(112712468, 'init', {ssr:true, webvisor:true, clickmap:true, ecommerce:"dataLayer", referrer: document.referrer, url: location.href, accurateTrackBounce:true, trackLinks:true});`}
        </Script>
        <noscript>
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://mc.yandex.ru/watch/112712468" style={{ position: "absolute", left: "-9999px" }} alt="" />
          </div>
        </noscript>
      </body>
    </html>
  );
}
