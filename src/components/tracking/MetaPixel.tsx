"use client";

// Meta Pixel for our Meta ads partner (Knauer AI, set up Nov 28, 2026). Renders nothing.
// - Most of the site: loads only after the visitor allows marketing cookies in the Cookiebot banner.
// - Meta ads landing page (/instant-pricing): California opt-out model. Loads right away unless the visitor
//   opted out (the small notice bar or the footer "Do Not Sell or Share" link).
// - A browser Global Privacy Control signal always counts as an opt-out: the Pixel never loads.
// - If a visitor opts out after the Pixel loaded, Meta consent is revoked and no more events are sent.
// - PageView on every page, Lead when the estimator shows prices, Schedule when a call or visit is booked.
// - The estimate number is the event ID, so Meta never counts the same lead or booking twice.
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const PIXEL_ID = "983701097769356";

type FbqFn = {
  (...args: unknown[]): void;
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push: FbqFn;
  loaded: boolean;
  version: string;
};
type PixelWindow = Window & {
  fbq?: FbqFn;
  _fbq?: FbqFn;
  Cookiebot?: { hasResponse?: boolean; consent?: { marketing?: boolean } };
};
type EstimatorMessage = { type?: string; value?: number; currency?: string; estimate?: string };

function gpcOn() {
  return (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
}

// Pages that use the opt-out model (ad traffic only).
const OPT_OUT_PAGES = ["/instant-pricing"];
function onOptOutPage() {
  return OPT_OUT_PAGES.some((p) => window.location.pathname.startsWith(p));
}

// The visitor's saved Cookiebot choice, read straight from its cookie so it's known before Cookiebot loads:
// true/false for marketing, or null if they haven't answered yet.
export function savedMarketingChoice(): boolean | null {
  const m = document.cookie.match(/(?:^|; )CookieConsent=([^;]*)/);
  if (!m) return null;
  const v = decodeURIComponent(m[1]);
  if (v === "-1" || v === "0") return false;
  if (/marketing:\s*true/.test(v)) return true;
  if (/marketing:\s*false/.test(v)) return false;
  return null;
}

// Never with a GPC signal. Otherwise: the visitor allowed marketing cookies, or this is an opt-out page and
// they haven't answered the cookie notice yet (answering "Do Not Sell or Share" turns marketing off).
function allowed(w: PixelWindow) {
  if (gpcOn()) return false;
  if (w.Cookiebot?.consent?.marketing === true) return true;
  if (!onOptOutPage() || w.Cookiebot?.hasResponse) return false;
  return savedMarketingChoice() !== false;
}

// Meta's standard base code, written out so it only runs when allowed.
function loadPixel(w: PixelWindow) {
  if (w.fbq) return;
  const fbq = function (...args: unknown[]) {
    if (fbq.callMethod) fbq.callMethod.apply(fbq, args);
    else fbq.queue.push(args);
  } as FbqFn;
  fbq.queue = [];
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  w.fbq = fbq;
  if (!w._fbq) w._fbq = fbq;
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(script);
  fbq("init", PIXEL_ID);
}

function track(w: PixelWindow, event: string, params: Record<string, unknown>, eventID?: string) {
  if (!w.fbq || !allowed(w)) return;
  if (eventID) w.fbq("track", event, params, { eventID });
  else w.fbq("track", event, params);
}

export function MetaPixel() {
  const pathname = usePathname();
  const ready = useRef(false);
  const firstPath = useRef(true);
  const lastEstimate = useRef("");

  useEffect(() => {
    const w = window as PixelWindow;
    // Runs on load and whenever the visitor's cookie choice changes.
    const sync = () => {
      if (!allowed(w)) {
        if (ready.current) w.fbq?.("consent", "revoke");
        return;
      }
      if (ready.current) {
        w.fbq?.("consent", "grant");
        return;
      }
      ready.current = true;
      loadPixel(w);
      w.fbq?.("track", "PageView");
    };
    // The estimator (an iframe on our own site) posts these when prices show and when a call or visit is booked.
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== window.location.origin) return;
      const d = (e.data || {}) as EstimatorMessage;
      if (d.type === "gc-estimator-lead") {
        lastEstimate.current = d.estimate || "";
        if (ready.current) track(w, "Lead", { value: d.value || 0, currency: d.currency || "USD" }, d.estimate);
      }
      if (d.type === "gc-estimator-booked" && ready.current) {
        track(w, "Schedule", {}, lastEstimate.current || undefined);
      }
    };
    sync();
    const consentEvents = ["CookiebotOnLoad", "CookiebotOnConsentReady", "CookiebotOnAccept", "CookiebotOnDecline"];
    consentEvents.forEach((name) => window.addEventListener(name, sync));
    window.addEventListener("message", onMessage);
    return () => {
      consentEvents.forEach((name) => window.removeEventListener(name, sync));
      window.removeEventListener("message", onMessage);
    };
  }, []);

  // PageView when moving between pages without a full reload (the first page is counted above).
  useEffect(() => {
    if (firstPath.current) {
      firstPath.current = false;
      return;
    }
    if (ready.current) track(window as PixelWindow, "PageView", {});
  }, [pathname]);

  return null;
}
