import { Server } from "lucide-react";
import { Section } from "@/components/shared/Section";
import { Container } from "@/components/shared/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";
import type { Dictionary } from "@/content/dictionaries";

const cell = "p-4 text-sm leading-relaxed text-text-muted sm:p-5";

/** «Облако или коробка». On phones each row becomes a heading with two columns. */
export function CrmEditionsCompare({ dict }: { dict: Dictionary }) {
  const c = dict.crmPage.compare;

  return (
    <Section>
      <Container>
        <SectionTitle eyebrow={c.eyebrow} title={c.title} subtitle={c.subtitle} />
        <div className="card-surface mt-10 overflow-hidden rounded-3xl">
          <table role="table" className="block w-full text-left md:table md:table-fixed">
            <thead role="rowgroup" className="block bg-surface-2/50 md:table-header-group">
              <tr role="row" className="grid grid-cols-2 md:table-row">
                <th role="columnheader" scope="col" className="sr-only md:not-sr-only md:w-1/4 md:p-5">
                  <span className="sr-only">{c.criterion}</span>
                </th>
                {[dict.licensePricing.cloud, dict.licensePricing.box].map((name) => (
                  <th
                    key={name}
                    role="columnheader"
                    scope="col"
                    className="p-4 font-heading text-lg font-semibold text-text sm:p-5"
                  >
                    {name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody role="rowgroup" className="block md:table-row-group">
              {c.rows.map((row) => (
                <tr
                  key={row.name}
                  role="row"
                  className="grid grid-cols-2 border-t border-line md:table-row md:[&>*]:border-t md:[&>*]:border-line"
                >
                  <th
                    role="rowheader"
                    scope="row"
                    className="col-span-2 px-4 pt-4 text-sm font-semibold text-text sm:px-5 md:p-5 md:align-top"
                  >
                    {row.name}
                  </th>
                  <td role="cell" className={`${cell} md:align-top`}>
                    {row.cloud}
                  </td>
                  <td role="cell" className={`${cell} md:align-top`}>
                    {row.box}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="card-surface card-accent mt-5 flex items-center gap-4 rounded-2xl p-6 text-base font-medium text-text">
          <Server size={24} className="shrink-0 text-accent" />
          {c.note}
        </p>
      </Container>
    </Section>
  );
}
