"use client";

import type { ReactNode } from "react";
import { HEARTH_FINANCING_URL } from "@/data/financing";

/** Link to the Hearth financing application. Opens in a new tab and counts the click in Google Tag Manager. */
export function FinancingLink({ source, className, children }: { source: string; className?: string; children: ReactNode }) {
  return (
    <a
      href={HEARTH_FINANCING_URL}
      target="_blank"
      rel="noopener"
      className={className}
      onClick={() => {
        const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
        w.dataLayer = w.dataLayer || [];
        w.dataLayer.push({ event: "financing_click", financing_source: source });
      }}
    >
      {children}
    </a>
  );
}
