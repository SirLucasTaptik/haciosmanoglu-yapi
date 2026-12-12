"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

/**
 * One delegated listener that turns contact clicks into GA4 events:
 * phone_click, whatsapp_click, email_click, plus any element with data-track="event_name".
 */
export function ClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("a, button, [data-track]");
      if (!el) return;

      const label = (el.getAttribute("aria-label") || el.textContent || "").trim().slice(0, 80);
      const custom = el.dataset.track;
      if (custom) {
        trackEvent(custom, { link_text: label, detail: el.dataset.trackDetail });
        return;
      }

      const href = el.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) trackEvent("phone_click", { link_text: label });
      else if (/wa\.me|api\.whatsapp\.com/.test(href)) trackEvent("whatsapp_click", { link_text: label });
      else if (href.startsWith("mailto:")) trackEvent("email_click", { link_text: label });
      else if (/google\.[^/]+\/maps|maps\.app\.goo\.gl|share\.google|g\.page/.test(href))
        trackEvent("directions_click", { link_text: label });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
