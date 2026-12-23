"use client";

import { MessageCircle } from "lucide-react";
import { TrackedLink } from "@/components/shared/TrackedLink";
import { buttonVariants } from "@/components/shared/Button";
import { contacts } from "@/content/data/contacts";
import { waLink } from "@/lib/links";
import { cn } from "@/lib/utils";

export function InvoiceButton({ label, message }: { label: string; message: string }) {
  return (
    <TrackedLink
      goal="wa_click"
      trackParams={{ place: "license" }}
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
