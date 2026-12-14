"use client";

// California "Do Not Sell or Share" link for the footer.
// Opens the Cookiebot banner so the visitor can turn off advertising cookies (the Meta Pixel and similar).
// If the browser sends a Global Privacy Control signal, we already treat that as an opt-out and say so.
import { useEffect, useState, type MouseEvent } from "react";

type PrivacyWindow = Window & {
  Cookiebot?: { renew?: () => void; show?: () => void };
};

export function PrivacyChoicesLink({ className }: { className?: string }) {
  const [gpc, setGpc] = useState(false);

  useEffect(() => {
    const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
    setGpc(nav.globalPrivacyControl === true);
  }, []);

  const open = (e: MouseEvent<HTMLAnchorElement>) => {
    const cb = (window as PrivacyWindow).Cookiebot;
    if (cb?.renew) {
      e.preventDefault();
      // The ads landing page hides Cookiebot's pop-up until the visitor asks for it.
      document.documentElement.classList.add("gc-cb-open");
      cb.renew();
    }
    // Without Cookiebot (blocked or still loading) the link falls back to the privacy policy section.
  };

  return (
    <span className="inline-flex flex-wrap items-center gap-x-2">
      <a href="/privacy-policy#your-privacy-choices" onClick={open} className={className}>
        Do Not Sell or Share My Personal Information
      </a>
      {gpc && <span className="text-white/50">(Opt-out request honored)</span>}
    </span>
  );
}
