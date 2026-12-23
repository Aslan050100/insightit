import { Section } from "@/components/shared/Section";
import { Container } from "@/components/shared/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { CertificatesCarousel } from "@/components/sections/CertificatesCarousel";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/content/dictionaries";

export function AboutCertificate({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const a = dict.aboutPage;

  return (
    <Section>
      <Container>
        <SectionTitle eyebrow={a.certsEyebrow} title={a.certsTitle} subtitle={a.certsSubtitle} />
        <div className="mt-10">
          <CertificatesCarousel locale={locale} t={dict.certificates} closeLabel={dict.common.close} />
        </div>
      </Container>
    </Section>
  );
}
