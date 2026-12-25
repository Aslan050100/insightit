"use client";

import { useState, useSyncExternalStore, type ReactNode } from "react";
import type { Dictionary } from "@/content/dictionaries";
import { Segmented } from "@/components/shared/Segmented";

/** Links to /crm#bitrix24-box open the page with the self-hosted edition chosen. */
export const BOX_ANCHOR = "bitrix24-box";

function onHashChange(callback: () => void) {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
}

/** «Облако / Коробка». Both blocks stay in the HTML, so search engines see both. */
export function Bitrix24Editions({
  t,
  cloud,
  box,
}: {
  t: Dictionary["licensePricing"];
  cloud: ReactNode;
  box: ReactNode;
}) {
  const boxLink = useSyncExternalStore(
    onHashChange,
    () => window.location.hash === `#${BOX_ANCHOR}`,
    () => false,
  );
  const [chosen, setChosen] = useState<"cloud" | "box" | null>(null);
  const edition = chosen ?? (boxLink ? "box" : "cloud");

  return (
    <div id={BOX_ANCHOR} className="scroll-mt-24">
      <Segmented
        label={t.version}
        value={edition}
        onChange={setChosen}
        options={[
          { value: "cloud", label: t.cloud },
          { value: "box", label: t.box },
        ]}
        className="mb-6"
      />
      <div hidden={edition !== "cloud"}>{cloud}</div>
      <div hidden={edition !== "box"}>{box}</div>
    </div>
  );
}
