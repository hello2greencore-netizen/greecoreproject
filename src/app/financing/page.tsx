import Link from "next/link";
import { Hero } from "@/components/sections/Hero";
import { AnswerBox } from "@/components/sections/ServiceDepth";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTASection } from "@/components/sections/CTASection";
import { FinancingLink } from "@/components/sections/FinancingLink";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { siteConfig } from "@/data/site";
import { financingDisclaimer, financingFaq } from "@/data/financing";
import { buildMetadata } from "@/lib/seo";

// Financing page. Never state a specific 0% term or rate here: Hearth's terms change with lender availability.

export const metadata = buildMetadata({
  title: "HVAC & Water Heater Financing, 0% Options Available",
  description:
    "Finance a new furnace, AC, heat pump, mini split or water heater with Green Core. 0% financing options available on approved credit through Hearth. Sonoma, Marin, Napa & Solano.",
  path: "/financing",
  image: "/images/hero/services.jpg",
});

const covers = [
  { title: "Heating", text: "Gas furnaces, heat pumps and Harvest Thermal systems.", href: "/services/furnaces" },
  { title: "Cooling", text: "Central air conditioners, heat pumps and ductless mini splits.", href: "/services/air-conditioning" },
  { title: "Water heaters", text: "Tank, tankless and heat pump water heaters.", href: "/services/water-heaters" },
  { title: "Ductwork and upgrades", text: "New ducts, zoning, thermostats and air quality add-ons.", href: "/services/duct-work" },
];

const steps = [
  { title: "Check your options", text: "Tap \"See my financing options\" and answer a few questions. It takes about 2 minutes and doesn't affect your credit score." },
  { title: "Compare your offers", text: "Hearth shows you offers from its lending partners, including 0% APR options when they're available." },
  { title: "Pick what works", text: "Choose the monthly payment that fits your budget, then we schedule your install." },
];

const faqs = [
  financingFaq,
  {
    question: "Do you offer 0% financing?",
    answer:
      "Yes, 0% APR options are available on approved credit. The length of the 0% term depends on the lender and what's available when you apply, so check your options or ask us for current details.",
  },
  {
    question: "Does checking my financing options affect my credit score?",
    answer: "No. Seeing your payment options through Hearth doesn't affect your credit score.",
  },
  {
    question: "What can I finance with Green Core?",
    answer:
      "New furnaces, air conditioners, heat pumps, ductless mini splits, Harvest Thermal systems, water heaters (tank, tankless and heat pump), ductwork and other upgrades.",
  },
  {
    question: "Can I see my price before I apply?",
    answer:
      "Yes. Our free online estimate shows real Green Core prices for many systems in about two minutes, with sample monthly payments. You can check your financing options right from your estimate.",
  },
  {
    question: "Who is your financing partner?",
    answer: "We work with Hearth, which connects you with offers from several lending partners so you can compare.",
  },
];

export default function FinancingPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Home", path: "/" }, { name: "Financing" }]} />

      <Hero
        eyebrow="Financing · Sonoma, Marin, Napa & Solano"
        title="HVAC & Water Heater Financing"
        description="0% financing options available on approved credit. See your monthly payment options in about 2 minutes, with no effect on your credit score."
        image="/images/hero/services.jpg"
        imageAlt="Comfortable North Bay home"
        size="compact"
        secondaryCta={{ label: `Call ${siteConfig.phone}`, href: siteConfig.phoneHref }}
      />

      <AnswerBox answer="Green Core Heating & Air offers financing for new furnaces, air conditioners, heat pumps, mini splits and water heaters through our partner Hearth. 0% APR options are available on approved credit, and terms depend on what the lender offers when you apply. Checking your options takes about 2 minutes and doesn't affect your credit score." />

      <section className="py-12">
        <Container size="md">
          <div className="flex flex-col items-start gap-3 rounded-2xl border-2 border-brand-600 bg-white p-6 sm:p-8">
            <p className="font-display text-2xl font-bold text-foreground">0% financing available</p>
            <p className="text-muted">Ask for details, or check your options now. It opens our financing partner, Hearth, in a new tab.</p>
            <FinancingLink
              source="financing_page"
              className="mt-2 inline-flex min-h-12 items-center justify-center rounded-xl bg-brand-900 px-6 text-base font-semibold text-white hover:bg-brand-800"
            >
              See my financing options
            </FinancingLink>
          </div>
        </Container>
      </section>

      <section className="bg-subtle py-16 sm:py-20">
        <Container size="xl">
          <SectionHeading eyebrow="How it works" title="Three steps, about two minutes." />
          <ol className="mt-10 grid gap-4 md:grid-cols-3">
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
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container size="xl">
          <SectionHeading eyebrow="What you can finance" title="Heating, cooling and water heating." />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {covers.map((c) => (
              <li key={c.title} className="rounded-2xl border border-border bg-white p-6">
                <h3 className="font-display text-lg font-bold">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{c.text}</p>
                <Link href={c.href} className="mt-3 inline-flex text-sm font-semibold text-brand-700 hover:underline">
                  Learn more
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-muted">
            Want to see your price first?{" "}
            <Link href="/instant-estimate" className="font-semibold text-brand-700 hover:underline">Get a free online estimate</Link>{" "}
            with sample monthly payments.
          </p>
          <p className="mt-4 max-w-3xl text-xs text-muted">{financingDisclaimer}</p>
        </Container>
      </section>

      <FAQSection faqs={faqs} title="Financing questions, answered" />
      <CTASection
        title="Questions about financing?"
        description="Call us and we'll walk you through your options, or check them online in about 2 minutes."
      />
    </>
  );
}
