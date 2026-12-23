import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/shared/Button";
import { localizedHref, type Locale } from "@/lib/i18n";

export function AllReviewsLink({ locale, label }: { locale: Locale; label: string }) {
  return (
    <div className="mt-10 flex justify-center">
      <Link href={localizedHref(locale, "/reviews")} className={buttonVariants({ variant: "secondary" })}>
        {label}
        <ArrowRight size={16} />
      </Link>
    </div>
  );
}
