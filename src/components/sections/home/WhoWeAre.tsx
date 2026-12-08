import { ArrowUpRight, User } from "lucide-react";
import { Section } from "@/components/shared/Section";
import { Container } from "@/components/shared/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { textLinkClass } from "@/components/shared/Button";
import { contacts } from "@/content/data/contacts";
import { team } from "@/content/data/team";
import { pick, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/content/dictionaries";

export function WhoWeAre({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const w = dict.whoWeAre;
  const a = dict.aboutPage;

  return (
    <Section id="who-we-are" className="border-t border-line">
      <Container>
        <SectionTitle eyebrow={w.eyebrow} title={w.title} />

        <MotionReveal className="mt-10 grid gap-5 md:mt-12 lg:grid-cols-[1.2fr_1fr]">
          <div className="card-surface flex flex-col gap-6 rounded-3xl p-6 sm:flex-row sm:p-8">
            {/* Заглушка под фото: заменить на <img>, когда будет снимок. */}
            <div className="flex aspect-[4/5] w-full max-w-48 shrink-0 flex-col items-center justify-center gap-2 self-center rounded-2xl border border-dashed border-line-strong bg-surface-2 text-text-faint sm:self-start">
              <User size={36} />
              <span className="text-xs">{w.photoPlaceholder}</span>
            </div>
            <div>
              <h3 className="font-heading text-xl font-bold text-text">{a.founderName}</h3>
              <p className="mt-1 text-sm text-accent">{a.founderRole}</p>
              <p className="mt-4 text-sm leading-relaxed text-text-muted">{a.founderBio}</p>

              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-text-faint">
                {w.teamTitle}
              </p>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {team
                  .filter((m) => m.id !== "founder")
                  .map((m) => (
                    <li key={m.id} className="text-sm text-text-muted">
                      <span className="font-medium text-text">{m.name}</span>
                      <span className="block text-xs">{pick(m.role, locale)}</span>
                    </li>
                  ))}
              </ul>
            </div>
          </div>

          <div className="card-surface flex flex-col rounded-3xl p-6 sm:p-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/cert-bitrix24.png"
              alt={w.certTitle}
              loading="lazy"
              className="aspect-[4/3] w-full rounded-xl border border-line object-cover object-top"
            />
            <h3 className="mt-4 text-base font-semibold text-text">{w.certTitle}</h3>
            <a
              href={contacts.bitrix24PartnerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${textLinkClass} mt-3 self-start`}
            >
              {w.certLink}
              <ArrowUpRight size={15} />
            </a>
          </div>
        </MotionReveal>
      </Container>
    </Section>
  );
}
