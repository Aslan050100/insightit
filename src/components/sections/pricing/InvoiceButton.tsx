"use client";

import { MessageCircle } from "lucide-react";
import { TrackedLink } from "@/components/shared/TrackedLink";
import { buttonVariants } from "@/components/shared/Button";
import { contacts } from "@/content/data/contacts";
import { waLink } from "@/lib/links";
import { saveCalcChoice } from "@/lib/calcChoice";
import { trackConversion } from "@/lib/track";
import { cn } from "@/lib/utils";

export function InvoiceButton({
  label,
  message,
  calc,
  calcTitle,
}: {
  label: string;
  message: string;
  /** What is chosen in the calculator; sends the calc_lead conversion. */
  calc?: { product: string; tariff: string; period: string };
  /** The same choice in Russian for the deal title, e.g. «Битрикс24 Стандартный на год». */
  calcTitle?: string;
}) {
  return (
    <TrackedLink
      goal="wa_click"
      trackParams={{ place: "license" }}
      onClick={() => {
        if (calc) trackConversion("calc_lead", calc);
        if (calcTitle) saveCalcChoice(calcTitle);
      }}
      href={waLink(contacts.whatsapp, message)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        buttonVariants({ variant: "primary", size: "lg" }),
        "h-auto min-h-14 w-full whitespace-normal px-5 py-3 text-center",
      )}
    >
      <MessageCircle size={18} className="shrink-0" />
      {label}
    </TrackedLink>
  );
}
