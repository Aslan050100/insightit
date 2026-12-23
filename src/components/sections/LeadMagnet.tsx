import { Sparkles } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { AuditButton } from "@/components/shared/AuditButton";
import { QuickLeadForm } from "@/components/forms/QuickLeadForm";
import { pick, type Locale } from "@/lib/i18n";
import { waMessages } from "@/content/data/contacts";
import type { Dictionary } from "@/content/dictionaries";

export function LeadMagnet({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const m = dict.leadMagnet;

  return (
    <section className="py-12 md:py-16">
      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-accent/25 bg-surface-1/60 p-7 sm:p-10">
          <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-accent/15 blur-3xl" />

          <div className="relative grid items-center gap-8 lg:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-surface-2/60 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-accent">
                <Sparkles size={13} />
                {m.eyebrow}
              </span>
              <h2 className="mt-4 font-heading text-2xl font-bold text-text sm:text-3xl">
                {m.title}
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-text-muted">{m.desc}</p>
              <AuditButton locale={locale} place="audit_section" className="mt-6 w-full sm:w-auto" />
              <div className="mt-6 flex max-w-md items-center gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/team/aslan.jpg"
                  alt={`${dict.director.name}, ${dict.director.role}`}
                  width={64}
                  height={80}
                  loading="lazy"
                  className="h-20 w-16 shrink-0 rounded-xl border border-line object-cover"
                />
                <p className="text-sm font-medium leading-relaxed text-text">
                  {dict.director.auditNote}
                </p>
              </div>
            </div>

            <div>
              <QuickLeadForm
                locale={locale}
                common={dict.common}
                formName="audit"
                namePlaceholder={m.namePlaceholder}
                phonePlaceholder={m.phonePlaceholder}
                submitLabel={m.submit}
                sendingLabel={m.sending}
                successMessage={m.success}
                waMessage={pick(waMessages.audit, locale)}
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
