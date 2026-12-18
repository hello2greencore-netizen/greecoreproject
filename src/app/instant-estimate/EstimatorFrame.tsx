"use client";

// Embeds the Green Core instant estimator (public/estimator.html) and keeps the
// iframe as tall as its content, so the page scrolls normally with no inner scrollbar.
// It also passes ad tracking tags into the estimator (so Meta ad leads are credited) and
// turns the estimator's "lead" signal into a Google Tag Manager event ("estimator_lead").
import { useEffect, useRef, useState } from "react";
import { attributionQuery } from "@/lib/attribution";

type LeadMessage = { type?: string; height?: number; channel?: string; value?: number; currency?: string; systems?: string[]; estimate?: string; kind?: string; step?: string };

export default function EstimatorFrame() {
  const ref = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(900);
  // Load the estimator after mount, with the tracking tags (from this page's URL or saved earlier) in its URL.
  useEffect(() => {
    if (ref.current) ref.current.src = `/estimator.html${attributionQuery()}`;
  }, []);

  useEffect(() => {
    const frame = ref.current;

    // Height of the estimator's content (same origin, so we can read it directly).
    // Measuring the body, not the document, lets the frame shrink again when a
    // shorter step follows a long one (for example "Start over" after the prices).
    const measure = (reported?: number) => {
      const doc = frame?.contentDocument;
      const body = doc?.body;
      if (body && doc.defaultView) {
        const cs = doc.defaultView.getComputedStyle(body);
        const h = body.getBoundingClientRect().height + parseFloat(cs.marginTop) + parseFloat(cs.marginBottom);
        setHeight(Math.max(600, Math.ceil(h)));
      } else if (typeof reported === "number") {
        setHeight(Math.max(600, reported));
      }
    };

    const onMessage = (e: MessageEvent) => {
      if (e.origin !== window.location.origin) return;
      if (e.source !== frame?.contentWindow) return;
      const d = e.data as LeadMessage;
      if (d?.type === "gc-estimator-height") measure(d.height);
      if (d?.type === "gc-estimator-lead") {
        // The customer submitted their contact info and is seeing prices. GTM can fire the
        // Meta Pixel "Lead" event (and any other conversion tags) from this.
        const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
        w.dataLayer = w.dataLayer || [];
        w.dataLayer.push({
          event: "estimator_lead",
          lead_channel: d.channel || "website",
          value: d.value || 0,
          currency: d.currency || "USD",
          estimator_systems: (d.systems || []).join(", "),
          estimate_number: d.estimate || "",
        });
      }
      if (d?.type === "gc-estimator-step") {
        // Lets the page react to the estimator's step (the ad landing page hides its intro on the price page).
        window.dispatchEvent(new CustomEvent("gc-estimator-step", { detail: d.step || "" }));
      }
      if (d?.type === "gc-estimator-booked") {
        // The customer booked a verify visit or a phone call from their estimate.
        const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
        w.dataLayer = w.dataLayer || [];
        w.dataLayer.push({ event: "estimator_booking", booking_type: d.kind || "visit" });
      }
      if (d?.type === "gc-estimator-financing") {
        // The customer clicked "See my financing options" (opens Hearth in a new tab).
        const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
        w.dataLayer = w.dataLayer || [];
        w.dataLayer.push({ event: "financing_click", financing_source: "estimator" });
      }
      if (d?.type === "gc-estimator-top" && frame) {
        // New step: bring the top of the estimator back into view.
        const top = frame.getBoundingClientRect().top + window.scrollY - 96; // clear the sticky header
        if (window.scrollY > top) window.scrollTo({ top, behavior: "smooth" });
      }
    };
    window.addEventListener("message", onMessage);

    // The estimator posts its first height as soon as it loads, which can be before this
    // listener exists (the iframe often finishes loading before the page hydrates).
    // Measure once it has loaded so the first step is never cut off.
    const onLoad = () => measure();
    if (frame?.contentDocument?.readyState === "complete") measure();
    frame?.addEventListener("load", onLoad);

    return () => {
      window.removeEventListener("message", onMessage);
      frame?.removeEventListener("load", onLoad);
    };
  }, []);

  return (
    <iframe
      ref={ref}
      title="Green Core instant estimate"
      scrolling="no"
      style={{ width: "100%", height, border: 0, display: "block" }}
    />
  );
}
