"use client";

import { useCallback, useState } from "react";
import { BadgeCheck, Maximize2 } from "lucide-react";
import { Section } from "@/components/shared/Section";
import { Container } from "@/components/shared/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { Lightbox } from "@/components/sections/reviews/Lightbox";
import type { Certificate } from "@/content/data/certificates";
import type { Dictionary } from "@/content/dictionaries";
import { pick, type Locale } from "@/lib/i18n";

/** One partner certificate next to what the status means for the client. */
export function PartnerProof({
  locale,
  certificate,
  title,
  text,
  t,
  closeLabel,
}: {
  locale: Locale;
  certificate: Certificate;
  title: string;
  text: string;
  t: Dictionary["certificates"];
  closeLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const name = pick(certificate.title, locale);

  return (
    <Section>
      <Container>
        <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
          <div>
            <SectionTitle title={title} subtitle={text} />
            <p className="mt-6 flex items-center gap-2 text-sm font-medium text-text">
              <BadgeCheck size={18} className="shrink-0 text-accent" />
              {pick(certificate.note, locale)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={`${t.open}: ${name}`}
            className="group relative block aspect-[4/3] w-full cursor-zoom-in rounded-3xl border border-line bg-surface-2/60 p-5 outline-none transition-colors hover:border-accent/40 focus-visible:ring-2 focus-visible:ring-accent"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={certificate.image}
              alt={`${name} — ${t.alt}`}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-contain"
            />
            <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white transition-transform group-hover:scale-110">
              <Maximize2 size={16} />
            </span>
          </button>
        </div>
      </Container>
      {open && (
        <Lightbox src={certificate.image} alt={`${name} — ${t.alt}`} closeLabel={closeLabel} onClose={close} />
      )}
    </Section>
  );
}
