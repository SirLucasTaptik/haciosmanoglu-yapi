"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Cookie } from "lucide-react";
import { readConsent, saveConsent, type ConsentChoice } from "@/lib/analytics";

/** KVKK cookie notice: analytics cookies stay off (Consent Mode "denied") until the visitor accepts. */
export function CookieConsent() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (readConsent() === null) setOpen(true);
  }, []);

  if (!open) return null;

  const choose = (choice: ConsentChoice) => {
    saveConsent(choice);
    setOpen(false);
  };

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Çerez bildirimi"
      className="fixed inset-x-3 bottom-[5.5rem] z-50 mx-auto max-w-xl rounded-2xl bg-obsidian/95 p-4 text-porcelain shadow-2xl ring-1 ring-white/10 backdrop-blur md:bottom-6 md:left-6 md:right-auto md:mx-0 md:p-5"
    >
      <div className="flex gap-3">
        <Cookie size={20} className="mt-0.5 shrink-0 text-gold" />
        <p className="text-sm leading-relaxed text-porcelain/85">
          Sitemizi geliştirmek için ziyaret istatistiklerini (Google Analytics) çerezlerle ölçmek istiyoruz. Ayrıntılar
          için{" "}
          <Link href="/gizlilik-politikasi" className="font-medium text-gold underline underline-offset-2">
            Gizlilik Politikası
          </Link>
          .
        </p>
      </div>
      <div className="mt-4 flex justify-end gap-2">
        <button
          type="button"
          onClick={() => choose("denied")}
          className="rounded-full px-4 py-2 text-sm font-semibold text-porcelain/80 ring-1 ring-white/20 hover:text-porcelain"
        >
          Reddet
        </button>
        <button
          type="button"
          onClick={() => choose("granted")}
          className="rounded-full bg-gold px-5 py-2 text-sm font-semibold text-obsidian hover:bg-gold-light"
        >
          Kabul Et
        </button>
      </div>
    </div>
  );
}
