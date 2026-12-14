"use client";

// Small cookie notice for the Meta ads landing page (/instant-pricing) only.
// On this page we use the California opt-out model: ad cookies (the Meta Pixel) are on when the page loads,
// and the visitor can opt out. This bar replaces Cookiebot's big pop-up here, so visitors can tap OK and keep going.
// - OK records full consent in Cookiebot (same as Cookiebot's own OK button).
// - "Do Not Sell or Share" records an opt-out in Cookiebot: marketing and statistics off.
// - "Cookie settings" opens Cookiebot's full settings box.
// - A browser Global Privacy Control signal counts as an opt-out: no bar, no Pixel.
// The rest of the site keeps the normal Cookiebot banner.
import { useEffect, useState } from "react";

type CB = {
  hasResponse?: boolean;
  consent?: { marketing?: boolean };
  submitCustomConsent?: (preferences: boolean, statistics: boolean, marketing: boolean) => void;
  renew?: () => void;
};
type CBWindow = Window & { Cookiebot?: CB };

// Hides Cookiebot's own pop-up on this page unless the visitor asked for the full settings.
const HIDE_CSS = `
html:not(.gc-cb-open) #CybotCookiebotDialog,
html:not(.gc-cb-open) #CybotCookiebotDialogBodyUnderlay { display: none !important; }
`;

export function QuickConsentBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const w = window as CBWindow;
    const gpc = (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
    const update = () => setShow(!gpc && !w.Cookiebot?.hasResponse);
    update();
    const events = ["CookiebotOnLoad", "CookiebotOnConsentReady", "CookiebotOnAccept", "CookiebotOnDecline"];
    events.forEach((e) => window.addEventListener(e, update));
    return () => {
      events.forEach((e) => window.removeEventListener(e, update));
      document.documentElement.classList.remove("gc-cb-open");
    };
  }, []);

  const ok = () => {
    (window as CBWindow).Cookiebot?.submitCustomConsent?.(true, true, true);
    setShow(false);
  };
  // Cookiebot counts any click as consent while the visitor hasn't answered yet (implied consent), and that
  // can land right after our opt-out. So we record the opt-out again a moment later to make sure it sticks.
  const optOut = () => {
    const submit = () => (window as CBWindow).Cookiebot?.submitCustomConsent?.(true, false, false);
    submit();
    window.setTimeout(submit, 400);
    window.setTimeout(() => {
      if ((window as CBWindow).Cookiebot?.consent?.marketing) submit();
    }, 1500);
    setShow(false);
  };
  const settings = () => {
    document.documentElement.classList.add("gc-cb-open");
    (window as CBWindow).Cookiebot?.renew?.();
    setShow(false);
  };

  return (
    <>
      <style>{HIDE_CSS}</style>
      {show && (
        <div
          role="region"
          aria-label="Cookie notice"
          className="fixed inset-x-0 bottom-0 z-50 border-t border-black/10 bg-white/95 shadow-[0_-4px_20px_rgba(0,0,0,0.12)] backdrop-blur"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-3 text-sm text-foreground sm:flex-row sm:items-center sm:gap-4">
            <p className="flex-1 leading-snug">
              We use cookies to improve this page and measure our ads.{" "}
              <a href="/privacy-policy#notice-at-collection" target="_blank" rel="noopener" className="underline">
                Notice at Collection
              </a>
            </p>
            <div className="flex items-center gap-3">
              <button type="button" onClick={optOut} className="text-xs text-muted underline sm:text-sm">
                Do Not Sell or Share My Personal Information
              </button>
              <button type="button" onClick={settings} className="hidden text-sm text-muted underline sm:inline">
                Cookie settings
              </button>
              <button
                type="button"
                onClick={ok}
                className="ml-auto rounded-full bg-brand-600 px-6 py-2 text-sm font-bold text-white hover:bg-brand-700"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
