"use client";

import { useEffect, useRef, useState } from "react";

type Status = "idle" | "submitting" | "success" | "error";

export type SignupPlan = { name: string; price: string; group: string };

const inputClass =
  "w-full rounded-xl border border-border bg-white px-4 py-3 text-base text-foreground placeholder:text-muted/70 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30";
const labelClass = "mb-1.5 block text-sm font-semibold text-foreground";

export function PlanSignupForm({ plans, phone, phoneHref }: { plans: SignupPlan[]; phone: string; phoneHref: string }) {
  const [selected, setSelected] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  // "Join <plan>" buttons elsewhere on the page carry data-plan; clicking one pre-checks that plan here.
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[data-plan]");
      if (!a?.dataset.plan) return;
      const plan = a.dataset.plan;
      setSelected((cur) => (cur.includes(plan) ? cur : [...cur, plan]));
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  function toggle(name: string) {
    setSelected((cur) => (cur.includes(name) ? cur.filter((p) => p !== name) : [...cur, name]));
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setError("");
    if (selected.length === 0) {
      setError("Please pick at least one plan.");
      return;
    }
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    setStatus("submitting");
    const fd = new FormData(form);
    try {
      const res = await fetch("/api/plan-signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plans: selected,
          name: fd.get("name"),
          phone: fd.get("phone"),
          email: fd.get("email"),
          address: fd.get("address"),
          city: fd.get("city"),
          zip: fd.get("zip"),
          equipment: fd.get("equipment"),
          bestTime: fd.get("best-time"),
          website: fd.get("website"),
        }),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(body.error || "failed");
      }
      setStatus("success");
      const dataLayer = (window.dataLayer = window.dataLayer || []);
      dataLayer.push({ event: "plan_signup_submit", form_name: "comfort_club_signup", plans: selected.join(", ") });
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error && err.message !== "failed" ? err.message : "");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-brand-200 bg-brand-50 p-8 text-center" role="status">
        <p className="font-display text-2xl font-bold text-brand-900">Thanks for signing up for the Comfort Club!</p>
        <p className="mx-auto mt-3 max-w-xl text-muted">
          Our office will follow up to finalize the steps and schedule your services. Questions? Call <a href={phoneHref} className="font-semibold text-brand-700">{phone}</a>.
        </p>
      </div>
    );
  }

  const groups = Array.from(new Set(plans.map((p) => p.group)));

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-8">
      <fieldset>
        <legend className="font-display text-lg font-bold text-foreground">1. Pick your plan</legend>
        <p className="mt-1 text-sm text-muted">Have more than one system? Pick a plan for each.</p>
        <div className="mt-4 space-y-5">
          {groups.map((g) => (
            <div key={g}>
              <p className="text-xs font-bold uppercase tracking-[0.1em] text-brand-700">{g}</p>
              <div className="mt-2 grid gap-2 sm:grid-cols-3">
                {plans
                  .filter((p) => p.group === g)
                  .map((p) => {
                    const on = selected.includes(p.name);
                    return (
                      <label
                        key={p.name}
                        className={`flex min-h-14 cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm ${
                          on ? "border-brand-600 bg-brand-50 ring-1 ring-brand-600" : "border-border hover:border-brand-400"
                        }`}
                      >
                        <input
                          type="checkbox"
                          name="plans"
                          value={p.name}
                          checked={on}
                          onChange={() => toggle(p.name)}
                          className="h-4 w-4 accent-[#1f7c40]"
                        />
                        <span className="flex flex-col">
                          <span className="font-semibold text-foreground">{p.name}</span>
                          <span className="text-muted">${p.price}/month</span>
                        </span>
                      </label>
                    );
                  })}
              </div>
            </div>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-8">
        <legend className="font-display text-lg font-bold text-foreground">2. Your info</legend>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="ps-name" className={labelClass}>Full name</label>
            <input id="ps-name" name="name" required autoComplete="name" className={inputClass} />
          </div>
          <div>
            <label htmlFor="ps-phone" className={labelClass}>Mobile phone</label>
            <input id="ps-phone" name="phone" type="tel" required autoComplete="tel" className={inputClass} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="ps-email" className={labelClass}>Email</label>
            <input id="ps-email" name="email" type="email" required autoComplete="email" className={inputClass} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="ps-address" className={labelClass}>Service address</label>
            <input id="ps-address" name="address" required autoComplete="street-address" className={inputClass} />
          </div>
          <div>
            <label htmlFor="ps-city" className={labelClass}>City</label>
            <input id="ps-city" name="city" required autoComplete="address-level2" className={inputClass} />
          </div>
          <div>
            <label htmlFor="ps-zip" className={labelClass}>ZIP <span className="font-normal text-muted">(optional)</span></label>
            <input id="ps-zip" name="zip" inputMode="numeric" autoComplete="postal-code" className={inputClass} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="ps-equipment" className={labelClass}>
              What equipment do you have? <span className="font-normal text-muted">(optional)</span>
            </label>
            <textarea
              id="ps-equipment"
              name="equipment"
              rows={3}
              placeholder="For example: gas furnace and AC in the garage, about 10 years old"
              className={inputClass}
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="ps-time" className={labelClass}>Best time to reach you</label>
            <select id="ps-time" name="best-time" defaultValue="Any time" className={inputClass}>
              <option>Any time</option>
              <option>Morning</option>
              <option>Midday</option>
              <option>Afternoon</option>
            </select>
          </div>
          {/* Honeypot for spam bots: hidden from people and screen readers */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label htmlFor="ps-website">Website</label>
            <input id="ps-website" name="website" tabIndex={-1} autoComplete="off" />
          </div>
        </div>
      </fieldset>

      {error && (
        <p className="mt-6 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-800" role="alert">
          {error}
        </p>
      )}
      {status === "error" && !error && (
        <p className="mt-6 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-800" role="alert">
          Something went wrong sending your sign-up. Please call us at {phone}.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-brand-900 px-6 text-base font-semibold text-white hover:bg-brand-800 disabled:opacity-60 sm:w-auto"
      >
        {status === "submitting" ? "Sending..." : "Sign me up"}
      </button>
      <p className="mt-3 text-sm text-muted">
        No payment today. Our office will follow up to finalize the steps and schedule your services.
      </p>
    </form>
  );
}
