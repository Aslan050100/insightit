import { MessageCircle } from "lucide-react";
import { TrackedLink } from "./TrackedLink";
import { buttonVariants } from "./Button";
import { contacts, waMessages } from "@/content/data/contacts";
import { waLink } from "@/lib/links";
import { pick, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const LABEL: Record<Locale, string> = {
  ru: "Бесплатный аудит в WhatsApp",
  kz: "WhatsApp-та тегін аудит",
};

/** The site's single primary CTA — every other action is a secondary link. */
export function AuditButton({
  locale,
  place,
  className,
}: {
  locale: Locale;
  place: string;
  className?: string;
}) {
  return (
    <TrackedLink
      goal="wa_click"
      trackParams={{ place }}
      href={waLink(contacts.whatsapp, pick(waMessages.audit, locale))}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        buttonVariants({ variant: "primary", size: "lg" }),
        "h-auto min-h-14 whitespace-normal px-5 py-3 text-center sm:px-7",
        className,
      )}
    >
      <MessageCircle size={18} />
      {LABEL[locale]}
    </TrackedLink>
  );
}
