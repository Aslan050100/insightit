"use client";

import { useState, type ReactNode } from "react";
import { Modal } from "@/components/shared/Modal";
import { QuickLeadForm } from "@/components/forms/QuickLeadForm";
import { track } from "@/lib/track";
import { textLinkClass } from "@/components/shared/Button";
import type { Dictionary } from "@/content/dictionaries";
import { type Locale } from "@/lib/i18n";

/** Secondary link that opens a modal with the short name+phone lead form. */
export function HeroLeadButton({
  locale,
  common,
  icon,
  label,
  openGoal,
  formName,
  modalEyebrow,
  modalTitle,
  modalDesc,
  namePlaceholder,
  phonePlaceholder,
  submitLabel,
  sendingLabel,
  successMessage,
  waMessage,
  closeLabel,
}: {
  locale: Locale;
  common: Dictionary["common"];
  icon: ReactNode;
  label: string;
  /** Analytics goal fired when the button opens the modal, e.g. demo_click. */
  openGoal?: string;
  formName: string;
  modalEyebrow?: string;
  modalTitle: string;
  modalDesc: string;
  namePlaceholder: string;
  phonePlaceholder: string;
  submitLabel: string;
  sendingLabel: string;
  successMessage: string;
  waMessage: string;
  closeLabel: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          if (openGoal) track(openGoal);
          setOpen(true);
        }}
        className={textLinkClass}
      >
        {icon}
        {label}
      </button>
      <Modal open={open} onClose={() => setOpen(false)} closeLabel={closeLabel}>
        {modalEyebrow && (
          <span className="text-xs font-semibold uppercase tracking-wide text-accent">{modalEyebrow}</span>
        )}
        <h3 className="mt-2 font-heading text-xl font-bold text-text">{modalTitle}</h3>
        <p className="mt-2 text-sm text-text-muted">{modalDesc}</p>
        <div className="mt-5">
          <QuickLeadForm
            locale={locale}
            common={common}
            formName={formName}
            namePlaceholder={namePlaceholder}
            phonePlaceholder={phonePlaceholder}
            submitLabel={submitLabel}
            sendingLabel={sendingLabel}
            successMessage={successMessage}
            waMessage={waMessage}
          />
        </div>
      </Modal>
    </>
  );
}
