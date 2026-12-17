import Link from "next/link";
import { Hero } from "@/components/sections/Hero";
import { AnswerBox } from "@/components/sections/ServiceDepth";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTASection } from "@/components/sections/CTASection";
import { LocalReviews } from "@/components/sections/LocalReviews";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { serviceAreas } from "@/data/serviceAreas";
import { serviceReviews } from "@/data/reviewPlacements";
import { siteConfig } from "@/data/site";
import { buildMetadata } from "@/lib/seo";
import { PlanSignupForm } from "./PlanSignupForm";

// Comfort Club plans page. Plans, prices and perks match the Comfort Club customer one-sheet (Dec 2026).

export const metadata = buildMetadata({
  title: "HVAC & Water Heater Maintenance Plans | Comfort Club",
  description:
    "Green Core's Comfort Club maintenance plans from $16.59/month for furnaces, AC, heat pumps, mini splits and tankless water heaters. Tune-ups, priority scheduling and repair savings in Sonoma, Marin, Napa and Solano.",
  path: "/hvac-maintenance-plans",
  image: "/images/services/mini-splits.jpg",
});

type Plan = {
  name: string;
  price: string;
  priceNote?: string;
  visits: string;
  forWhat: string;
  badge?: string;
  featured?: boolean;
  perks: string[];
};

const mainPlans: Plan[] = [
  {
    name: "Essential Care",
    price: "16.99",
    visits: "1 visit a year (fall)",
    forWhat: "Gas furnace or heat pump",
    badge: "Best fit for most homes",
    perks: [
      "Fall tune-up with a 21-point safety and performance inspection",
      "Filter check (you supply the filter)",
      "Refrigerant pressure and airflow check",
      "Diagnostic fee just $99 (normally $150)",
      "5% off repairs",
      "Priority scheduling",
    ],
  },
  {
    name: "Comfort Plus",
    price: "25.99",
    visits: "2 visits a year (spring & fall)",
    forWhat: "Furnace, AC or heat pump",
    badge: "Heating + cooling",
    perks: [
      "Everything in Essential Care",
      "Spring cooling visit and fall heating visit",
      "Standard filter installed at each visit",
      "Outdoor coil cleaned once a year",
      "No diagnostic fee ($150 value)",
      "10% off repairs",
      "72-hour scheduling guarantee on work days",
      "5% off a new system after 5 years on the plan",
    ],
  },
  {
    name: "Total Comfort",
    price: "38.99",
    visits: "2 tune-ups + 4 filter swaps",
    forWhat: "Furnace and AC, or heat pump",
    badge: "Our most complete plan",
    featured: true,
    perks: [
      "Full spring and fall tune-ups, inside and out",
      "Outdoor coil deep-cleaned at both visits",
      "We bring and swap your filter every quarter",
      "No diagnostic fee, ever, and 10% off repairs",
      "48-hour scheduling guarantee on work days",
      "Extra year of repair warranty, and the plan transfers if you sell",
      "$50 credit for every referral who joins",
      "5% off a new system after 4 years on the plan",
    ],
  },
];

const otherPlans: Plan[] = [
  {
    name: "Mini Split Comfort Plus",
    price: "24.92",
    visits: "2 visits a year",
    forWhat: "Ductless mini splits · 1 indoor head (+$60/yr per extra head)",
    perks: [
      "Filter cleaned and drain pan tabs installed each visit",
      "No diagnostic fee, 10% off repairs",
      "72-hour scheduling guarantee",
    ],
  },
  {
    name: "Mini Split Total Comfort",
    price: "37.42",
    visits: "2 tune-ups + 2 filter visits",
    forWhat: "Ductless mini splits",
    perks: [
      "Filters cleaned 4 times a year, blower fan cleaned",
      "No diagnostic fee, 15% off repairs",
      "48-hour scheduling guarantee",
      "Extra year of repair warranty, transfers if you sell",
    ],
  },
  {
    name: "Tankless Care",
    price: "16.59",
    visits: "1 visit a year",
    forWhat: "Gas or electric tankless water heaters",
    perks: [
      "Full descale and flush of the heat exchanger",
      "Filters, venting, relief valve and connections checked",
      "No diagnostic fee, 10% off repairs",
      "72-hour scheduling guarantee",
    ],
  },
];

const benefits = [
  { title: "Catch it early", text: "Fix small issues before they get costly." },
  { title: "Skip the line", text: "Priority or guaranteed scheduling." },
  { title: "Save on repairs", text: "Repair discounts, with a lower or waived diagnostic fee." },
  { title: "Stay safe", text: "Safety checks at every visit." },
];

const Y = "✓";
const compareRows: [string, string, string, string][] = [
  ["Price", "$16.99/mo", "$25.99/mo", "$38.99/mo"],
  ["Tune-ups per year", "1 (fall)", "2 (spring & fall)", "2 (spring & fall)"],
  ["21-point safety inspection", Y, Y, Y],
  ["Air filter", "Checked", "Each visit", "Quarterly swap"],
  ["Outdoor coil cleaning", "—", "Once a year", "Deep clean 2x"],
  ["Diagnostic fee ($150 normally)", "$99", "Waived", "Waived"],
  ["Repair discount", "5%", "10%", "10%"],
  ["Scheduling (work days)", "Priority", "72-hour guarantee", "48-hour guarantee"],
  ["Extra year of repair warranty", "—", "—", Y],
  ["Transfers if you sell your home", "—", "—", Y],
  ["$50 referral credit", "—", "—", Y],
  ["5% off a new system", "—", "After 5 years", "After 4 years"],
];

const fits: [string, string][] = [
  ["You have a gas furnace and no AC, and want it checked before winter", "Essential Care"],
  ["You have a furnace with AC, or a heat pump that heats and cools", "Comfort Plus"],
  ["You have pets, allergies or dust, or never want to think about filters", "Total Comfort"],
  ["You have ductless mini splits", "Mini Split Comfort Plus or Total Comfort"],
  ["You have a tankless water heater", "Tankless Care (add it to any plan)"],
];

const steps = [
  { title: "Sign up", text: "Use the form above, call us, or ask your technician at your next visit. We'll help you choose." },
  { title: "We follow up", text: "Our office follows up to finalize the steps and schedule your services on a weekday that works for you." },
  { title: "Tune-up and a clear report", text: "Our tech services your system and walks you through what they found." },
  { title: "We handle the rest", text: "Your next seasonal visit goes on the calendar, so maintenance never slips." },
];

const faqs = [
  {
    question: "What is the Green Core Comfort Club?",
    answer:
      "The Comfort Club is Green Core Heating & Air's set of maintenance plans. Plans start at $16.59 a month and include scheduled tune-ups for your furnace, AC, heat pump, mini splits or tankless water heater, plus member perks like priority scheduling, a lower or waived diagnostic fee and repair discounts.",
  },
  {
    question: "How much does an HVAC maintenance plan cost?",
    answer:
      "Our furnace, AC and heat pump plans are $16.99 a month for Essential Care, $25.99 a month for Comfort Plus and $38.99 a month for Total Comfort. Mini split plans start at $24.92 a month and Tankless Care is $16.59 a month.",
  },
  {
    question: "Is an HVAC maintenance plan worth it?",
    answer:
      "For most homes, yes. A yearly tune-up catches small problems before they turn into breakdowns and keeps your system running efficiently, and many manufacturers require regular maintenance to keep warranties valid. A plan makes sure it happens every year, and the diagnostic fee savings and repair discounts add up if you ever need a repair.",
  },
  {
    question: "How often should my HVAC system be serviced?",
    answer:
      "At least once a year. Furnaces should be checked in the fall before heating season. Systems that cool, like AC and heat pumps, do best with a spring visit too, which is why Comfort Plus and Total Comfort include two visits.",
  },
  {
    question: "Do you service equipment Green Core didn't install?",
    answer: "Yes. We service most major brands of furnaces, air conditioners, heat pumps, mini splits and tankless water heaters.",
  },
  {
    question: "Where do you offer maintenance plans?",
    answer:
      "Across our service area in Sonoma, Marin, Napa and Solano counties, including Petaluma, Santa Rosa, Rohnert Park, Sonoma, Novato, San Rafael, Mill Valley, Napa and Vallejo.",
  },
];

function PlanCard({ p, size = "lg" }: { p: Plan; size?: "lg" | "sm" }) {
  return (
    <li
      className={`flex flex-col rounded-2xl p-6 ${
        p.featured ? "border-2 border-brand-900 bg-brand-50/50 shadow-md" : "border border-border bg-white"
      }`}
    >
      {p.badge && (
        <span
          className={`mb-3 self-start rounded-full px-3 py-1 text-xs font-bold ${
            p.featured ? "bg-brand-900 text-white" : "bg-brand-50 text-brand-800"
          }`}
        >
          {p.badge}
        </span>
      )}
      <h3 className={`font-display font-bold text-brand-900 ${size === "lg" ? "text-2xl" : "text-xl"}`}>{p.name}</h3>
      <p className="mt-1 text-sm text-muted">
        <strong className="text-foreground">{p.visits}</strong>
        <br />
        {p.forWhat}
      </p>
      <p className="mt-4 flex items-baseline gap-1.5 border-y border-border py-3">
        <span className={`font-display font-bold text-foreground ${size === "lg" ? "text-4xl" : "text-3xl"}`}>${p.price}</span>
        <span className="text-sm text-muted">/ month</span>
      </p>
      <ul className="mt-4 flex-1 space-y-2 text-sm">
        {p.perks.map((perk) => (
          <li key={perk} className="flex gap-2">
            <span aria-hidden className="mt-0.5 font-bold text-brand-600">✓</span>
            <span className={perk.startsWith("Everything in") ? "font-semibold" : undefined}>{perk}</span>
          </li>
        ))}
      </ul>
      <a
        href="#signup"
        data-plan={p.name}
        className={`mt-6 inline-flex min-h-11 items-center justify-center rounded-xl px-4 text-sm font-semibold ${
          p.featured ? "bg-brand-900 text-white hover:bg-brand-800" : "border border-brand-700 text-brand-800 hover:bg-brand-50"
        }`}
      >
        Join {p.name}
      </a>
    </li>
  );
}

export default function MaintenancePlansPage() {
  const all = [...mainPlans, ...otherPlans];
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Comfort Club HVAC and water heater maintenance plans",
    serviceType: "HVAC maintenance plan",
    url: `${siteConfig.url}/hvac-maintenance-plans`,
    provider: { "@type": "HVACBusiness", "@id": `${siteConfig.url}/#business`, name: siteConfig.name },
    areaServed: ["Sonoma County", "Marin County", "Napa County", "Solano County"].map((n) => ({ "@type": "AdministrativeArea", name: n })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Comfort Club plans",
      itemListElement: all.map((p) => ({
        "@type": "Offer",
        price: p.price,
        priceCurrency: "USD",
        priceSpecification: { "@type": "UnitPriceSpecification", price: p.price, priceCurrency: "USD", unitText: "MONTH" },
        itemOffered: { "@type": "Service", name: p.name, description: `${p.visits}. ${p.forWhat}.` },
      })),
    },
  };

  return (
    <>
      <BreadcrumbSchema items={[{ name: "Home", path: "/" }, { name: "Maintenance", path: "/hvac-maintenance" }, { name: "Maintenance Plans" }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

      {/* 1. Hero (matches the one-sheet's green header) */}
      <Hero
        eyebrow="The Green Core Comfort Club"
        title="HVAC & Water Heater Maintenance Plans"
        description="We'll keep your system tuned, safe and ready for every season, so you can stop thinking about it. Plans from $16.59 a month across Sonoma, Marin, Napa and Solano."
        image="/images/services/mini-splits.jpg"
        imageAlt="Green Core technician servicing a home comfort system"
        size="compact"
        primaryCta={{ label: "Compare plans", href: "#plans" }}
        secondaryCta={{ label: `Call ${siteConfig.phone}`, href: siteConfig.phoneHref }}
      />

      {/* 2. Short answer: what Google and AI tools quote */}
      <AnswerBox answer="Green Core's Comfort Club maintenance plans start at $16.59 a month. Furnace, AC and heat pump plans are $16.99, $25.99 or $38.99 a month and include one or two tune-ups a year, a lower or waived diagnostic fee, 5% to 10% off repairs and priority or guaranteed scheduling. We also offer plans for ductless mini splits and tankless water heaters across Sonoma, Marin, Napa and Solano counties." />

      {/* 3. Four benefit tiles (from the one-sheet) */}
      <section className="pt-12">
        <Container size="xl">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b) => (
              <li key={b.title} className="rounded-xl bg-brand-50 p-5">
                <p className="font-display text-lg font-bold text-brand-900">{b.title}</p>
                <p className="mt-1 text-sm text-muted">{b.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 4. Main plans */}
      <section id="plans" className="scroll-mt-24 py-16 sm:py-20">
        <Container size="xl">
          <SectionHeading eyebrow="Furnace, AC and heat pump" title="Pick the plan that fits your home" />
          <ul className="mt-10 grid gap-5 lg:grid-cols-3">
            {mainPlans.map((p) => (
              <PlanCard key={p.name} p={p} />
            ))}
          </ul>
        </Container>
      </section>

      {/* 5. Comparison table */}
      <section className="bg-subtle py-16 sm:py-20">
        <Container size="lg">
          <SectionHeading eyebrow="Side by side" title="Compare the plans" />
          <div className="mt-8 overflow-x-auto rounded-2xl border border-border bg-white">
            <table className="w-full min-w-[640px] text-sm">
              <thead>
                <tr className="bg-brand-900 text-white">
                  <th scope="col" className="p-4 text-left font-semibold">What&apos;s included</th>
                  <th scope="col" className="p-4 text-center font-semibold">Essential Care</th>
                  <th scope="col" className="p-4 text-center font-semibold">Comfort Plus</th>
                  <th scope="col" className="bg-[#0c2c19] p-4 text-center font-bold">Total Comfort</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r, i) => (
                  <tr key={r[0]} className="border-t border-border">
                    <th scope="row" className={`p-4 text-left ${i === 0 ? "font-bold" : "font-medium"}`}>{r[0]}</th>
                    {r.slice(1).map((v, j) => (
                      <td
                        key={j}
                        className={`p-4 text-center ${j === 2 ? "bg-brand-50/60 font-semibold" : ""} ${i === 0 ? "font-bold" : ""} ${
                          v === "✓" ? "font-bold text-brand-700" : v === "—" ? "text-muted" : ""
                        }`}
                      >
                        {v === "✓" ? <span aria-label="Included">✓</span> : v === "—" ? <span aria-label="Not included">—</span> : v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      {/* 6. Mini split + tankless plans */}
      <section className="py-16 sm:py-20">
        <Container size="xl">
          <SectionHeading eyebrow="More plans" title="Plans for mini splits and tankless water heaters" />
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {otherPlans.map((p) => (
              <PlanCard key={p.name} p={p} size="sm" />
            ))}
          </ul>
        </Container>
      </section>

      {/* 7. Which plan fits */}
      <section className="bg-brand-900 py-16 text-white sm:py-20">
        <Container size="lg">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-200">Not sure?</p>
          <h2 className="mt-2 font-display text-3xl font-bold">Which plan fits your home</h2>
          <ul className="mt-8 divide-y divide-white/15 rounded-2xl border border-white/15">
            {fits.map(([situation, plan]) => (
              <li key={situation} className="flex flex-col gap-1 p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                <span className="text-brand-100">If {situation.charAt(0).toLowerCase() + situation.slice(1)}</span>
                <span className="shrink-0 font-display font-bold">→ {plan}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 8. Online sign-up */}
      <section id="signup" className="scroll-mt-24 bg-subtle py-16 sm:py-20">
        <Container size="lg">
          <SectionHeading eyebrow="Sign up online" title="Join the Comfort Club" />
          <p className="mt-3 max-w-2xl text-muted">
            Takes about a minute. Pick your plan, tell us where you are, and we&apos;ll take it from there.
          </p>
          <div className="mt-8">
            <PlanSignupForm
              plans={[
                ...mainPlans.map((p) => ({ name: p.name, price: p.price, group: "Furnace, AC and heat pump" })),
                ...otherPlans.map((p) => ({
                  name: p.name,
                  price: p.price,
                  group: p.name.startsWith("Mini Split") ? "Ductless mini splits" : "Water heaters",
                })),
              ]}
              phone={siteConfig.phone}
              phoneHref={siteConfig.phoneHref}
            />
          </div>
        </Container>
      </section>

      {/* 9. How joining works */}
      <section className="py-16 sm:py-20">
        <Container size="xl">
          <SectionHeading eyebrow="How it works" title="What happens after you sign up" />
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-border bg-white p-6">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-50 text-sm font-bold text-brand-700 ring-1 ring-brand-100">
                  {i + 1}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-muted">
            See what a tune-up covers in our{" "}
            <Link href="/guides/furnace-maintenance-checklist" className="font-semibold text-brand-700 hover:underline">furnace</Link>,{" "}
            <Link href="/guides/ac-maintenance-checklist" className="font-semibold text-brand-700 hover:underline">AC</Link>,{" "}
            <Link href="/guides/heat-pump-maintenance-checklist" className="font-semibold text-brand-700 hover:underline">heat pump</Link> and{" "}
            <Link href="/guides/water-heater-maintenance-checklist" className="font-semibold text-brand-700 hover:underline">water heater</Link> checklists.
          </p>
        </Container>
      </section>

      {/* 9. Reviews */}
      <LocalReviews ids={serviceReviews["hvac-maintenance"]} title="What North Bay homeowners say about our maintenance" />

      {/* 10. Towns (local SEO) */}
      <section className="bg-subtle py-14 sm:py-16">
        <Container size="xl">
          <h2 className="font-display text-xl font-bold text-foreground sm:text-2xl">Maintenance plans across Sonoma, Marin, Napa and Solano</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {serviceAreas.map((a) => (
              <li key={a.slug}>
                <Link
                  href={`/service-areas/${a.slug}`}
                  className="inline-flex rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-foreground hover:border-brand-400 hover:text-brand-700"
                >
                  {a.city}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted">
            Need a one-time tune-up instead?{" "}
            <Link href="/hvac-maintenance" className="font-semibold text-brand-700 hover:underline">Maintenance &amp; tune-ups</Link>
          </p>
        </Container>
      </section>

      {/* 11. FAQ + CTA */}
      <FAQSection faqs={faqs} />
      <CTASection
        title="Join the Comfort Club"
        description="Sign up online in about a minute, or call us and we'll set up the plan that fits your home."
        primaryCta={{ label: "Sign up online", href: "#signup" }}
      />
    </>
  );
}
