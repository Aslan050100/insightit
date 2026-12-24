"use client";

import { useState } from "react";
import { Section } from "@/components/shared/Section";
import { Container } from "@/components/shared/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { MotionStagger, MotionStaggerItem } from "@/components/motion/MotionStagger";
import { ClientLogo } from "@/components/shared/ClientLogo";
import { Button } from "@/components/shared/Button";
import { clients } from "@/content/data/clients";
import type { Dictionary } from "@/content/dictionaries";

/** Logos shown before "show all"; the rest stay in the HTML, just hidden. */
const INITIAL_COUNT = 28;

export function ClientLogosWall({ labels }: { labels: Dictionary["casesPage"] }) {
  const [expanded, setExpanded] = useState(false);
  const collapsed = !expanded && clients.length > INITIAL_COUNT;

  return (
    <Section className="border-t border-line bg-surface-1/30">
      <Container>
        <SectionTitle
          eyebrow={labels.eyebrow}
          title={labels.logosTitle}
          subtitle={labels.logosSubtitle}
          align="center"
        />
        <MotionStagger className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {clients.map((c, i) => (
            <MotionStaggerItem
              key={c.file}
              className={collapsed && i >= INITIAL_COUNT ? "hidden" : undefined}
            >
              <ClientLogo client={c} className="h-16 w-full" />
            </MotionStaggerItem>
          ))}
        </MotionStagger>
        {collapsed && (
          <div className="mt-8 flex justify-center">
            <Button variant="secondary" onClick={() => setExpanded(true)}>
              {labels.logosShowAll}
            </Button>
          </div>
        )}
      </Container>
    </Section>
  );
}
