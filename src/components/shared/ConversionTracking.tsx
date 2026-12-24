"use client";

import { useEffect } from "react";
import { applyAdMark, captureAdSource } from "@/lib/adSource";
import { trackConversion, trackLeadForm } from "@/lib/track";

const WHATSAPP = /^(https?:\/\/(wa\.me|(api|web|www)\.whatsapp\.com|whatsapp\.com)\/|whatsapp:)/i;

function linkOf(event: Event): HTMLAnchorElement | null {
  // composedPath also sees links inside the Bitrix24 widget.
  for (const node of event.composedPath()) {
    if (node instanceof HTMLAnchorElement && node.href) return node;
  }
  return null;
}

/**
 * One listener for the whole page: counts clicks on any WhatsApp and tel: link,
 * including future ones, and puts the ad mark into WhatsApp messages.
 */
export function ConversionTracking() {
  useEffect(() => {
    captureAdSource();

    const mark = (event: Event) => {
      const link = linkOf(event);
      if (!link || !WHATSAPP.test(link.href)) return link;
      const marked = applyAdMark(link.href);
      if (marked !== link.href) link.href = marked;
      return link;
    };
    const onClick = (event: MouseEvent) => {
      // auxclick: only the middle button opens a link.
      if (event.type === "auxclick" && event.button !== 1) return;
      const link = mark(event);
      if (!link) return;
      if (WHATSAPP.test(link.href)) trackConversion("whatsapp_click");
      else if (link.protocol === "tel:") trackConversion("phone_click");
    };
    const onWidgetForm = () => trackLeadForm("bitrix24_widget");

    // Capture phase: runs before the browser follows the link.
    document.addEventListener("click", onClick, true);
    document.addEventListener("auxclick", onClick, true);
    document.addEventListener("contextmenu", mark, true);
    window.addEventListener("b24:form:send:success", onWidgetForm);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("auxclick", onClick, true);
      document.removeEventListener("contextmenu", mark, true);
      window.removeEventListener("b24:form:send:success", onWidgetForm);
    };
  }, []);

  return null;
}
