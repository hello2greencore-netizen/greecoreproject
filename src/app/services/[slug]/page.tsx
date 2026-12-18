import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTASection } from "@/components/sections/CTASection";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import Link from "next/link";
import { services, getServiceBySlug } from "@/data/services";
import { serviceDetails } from "@/data/serviceDetails";
import { serviceAreas } from "@/data/serviceAreas";
import { siteConfig } from "@/data/site";
import { ProjectShowcase } from "@/components/sections/ProjectShowcase";
import { LocalReviews } from "@/components/sections/LocalReviews";
import { serviceReviews } from "@/data/reviewPlacements";
import { AnswerBox, ComparisonTableSection, ContentSections, TownLinks } from "@/components/sections/ServiceDepth";
import { FinancingBanner } from "@/components/sections/FinancingBanner";
import { financingFaq } from "@/data/financing";
import { buildMetadata } from "@/lib/seo";

/** Service pages that link to a dedicated repair page. */
const repairLinks: Record<string, { text: string; label: string; href: string }> = {
  "air-conditioning": { text: "AC not cooling right now?", label: "See our AC repair page.", href: "/services/ac-repair" },
  furnaces: { text: "No heat right now?", label: "See our furnace and heating repair page.", href: "/services/furnace-repair" },
};

/** Service pages that link to the online estimate (the tool prices these systems). */
const onlineEstimateSlugs = new Set(["furnaces", "heat-pumps"]);

/** An "online estimate" question per service, so Google and AI answers see that Green Core offers one. */
const onlineEstimateFaqs: Record<string, { question: string; answer: string }> = {
  furnaces: {
    question: "Can I get a furnace estimate online?",
    answer:
      "Yes. Our free online estimate at greencorehvac.com/instant-estimate shows real Green Core prices for a new gas furnace in about two minutes. Your final price is confirmed in writing after a free visit or photo review.",
  },
  "heat-pumps": {
    question: "Can I get a heat pump estimate online?",
    answer:
      "Yes. Our free online estimate at greencorehvac.com/instant-estimate shows real Green Core prices for a heat pump system in about two minutes. Your final price is confirmed in writing after a free visit or photo review.",
  },
  "air-conditioning": {
    question: "Can I get an AC estimate online?",
    answer:
      "Our free online estimate at greencorehvac.com/instant-estimate prices heat pump systems, which heat and cool, and gas furnaces. Central AC and furnace-plus-AC systems are priced at a free in-home visit, with clear options in writing before any work starts.",
  },
  "water-heaters": {
    question: "Can I get a water heater price online?",
    answer:
      "Yes for standard tanks: gas and electric tank water heater replacement is often same day when our schedule allows. You can see real prices for tank, tankless and heat pump water heaters in our 2-minute online estimate.",
  },
};

/** Keyword-first meta titles per service; the layout template appends the brand name. */
const seoTitles: Record<string, string> = {
  "heat-pumps": "Heat Pump Installation in Sonoma, Marin, Napa & Solano",
  "air-conditioning": "AC Installation & Repair in Sonoma, Marin, Napa & Solano",
  furnaces: "Furnace Installation & Repair in Sonoma, Marin, Napa & Solano",
  "mini-splits": "Ductless Mini Split Installation, Sonoma, Marin, Napa & Solano",
  "duct-work": "Ductwork Repair & Replacement, Sonoma, Marin, Napa & Solano",
  "harvest-thermal": "Harvest Thermal Installer, Sonoma, Marin, Napa & Solano",
  "water-heaters": "Water Heater Installation & Replacement, Sonoma, Marin, Napa & Solano",
  "heat-pump-water-heaters": "Heat Pump Water Heater Installation, Sonoma, Marin, Napa & Solano",
  "tankless-water-heaters": "Tankless Water Heater Installation, Sonoma, Marin, Napa & Solano",
  "gas-water-heaters": "Gas Water Heater Replacement, Sonoma, Marin, Napa & Solano",
  "electric-water-heaters": "Electric Water Heater Replacement, Sonoma, Marin, Napa & Solano",
};

/** Location-rich meta descriptions per service (≤155 chars). */
const seoDescriptions: Record<string, string> = {
  "heat-pumps":
    "Expert heat pump installation & repair in Sonoma, Marin, Napa & Solano counties. Energy-efficient, all-electric heating and cooling — properly sized for your home.",
  "air-conditioning":
    "Professional AC installation, repair & replacement in Sonoma, Marin, Napa & Solano. Properly sized systems for consistent cooling and lower energy bills.",
  furnaces:
    "Expert furnace installation, repair & replacement in Sonoma, Marin, Napa & Solano. Dependable heating, proper sizing, and honest recommendations.",
  "mini-splits":
    "Ductless mini split installation & repair in Sonoma, Marin, Napa & Solano. Flexible zoned comfort for additions, garages, and older homes — no ductwork needed.",
  "duct-work":
    "Ductwork installation, repair & replacement in Sonoma, Marin, Napa & Solano. Improve airflow, reduce energy bills, and fix uneven temperatures in your home.",
  "harvest-thermal":
    "Harvest Thermal installation in Sonoma, Marin, Napa & Solano. Smart heat pump water heating with energy management — lower operating costs and better efficiency.",
  "water-heaters":
    "Heat pump, tankless, gas & electric water heaters in Sonoma, Marin, Napa & Solano. See real prices online. Same-day replacement when our schedule allows.",
  "heat-pump-water-heaters":
    "SANCO2 & GE GeoSpring heat pump water heater installation in Sonoma, Marin, Napa & Solano. Lower bills, rebates handled for you. Call (707) 988-5858.",
  "tankless-water-heaters":
    "Navien tankless water heater installation, repair & maintenance in Sonoma, Marin, Napa & Solano. Endless hot water, sized right for your home.",
  "gas-water-heaters":
    "Gas water heater replacement & repair in Sonoma, Marin, Napa & Solano. Bradford White & American Standard. Same-day replacement when our schedule allows.",
  "electric-water-heaters":
    "Electric water heater replacement & repair in Sonoma, Marin, Napa & Solano, plus heat pump upgrades that cut water heating costs. See real prices online.",
};

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(
  props: PageProps<"/services/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const service = getServiceBySlug(slug);
  if (!service) return buildMetadata({ title: "Service", description: "" });
  return buildMetadata({
    title: seoTitles[slug] ?? service.shortName ?? service.name,
    description: seoDescriptions[slug] ?? service.summary,
    path: `/services/${service.slug}`,
    image: service.heroImage,
  });
}

export default async function ServicePage(
  props: PageProps<"/services/[slug]">,
) {
  const { slug } = await props.params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();
  const details = serviceDetails[service.slug];
  const label = service.shortName ?? service.name;
  const baseFaqs = details?.faqs ?? service.faqs;
  const estimateFaq = onlineEstimateFaqs[service.slug];
  const withEstimate =
    estimateFaq && !baseFaqs.some((f) => /online/i.test(f.question))
      ? [...baseFaqs, estimateFaq]
      : baseFaqs;
  const faqs = withEstimate.some((f) => /financ/i.test(f.question)) ? withEstimate : [...withEstimate, financingFaq];
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    serviceType: label,
    description: details?.answer ?? service.summary,
    url: `${siteConfig.url}/services/${service.slug}`,
    image: `${siteConfig.url}${service.heroImage}`,
    provider: { "@type": "HVACBusiness", "@id": `${siteConfig.url}/#business`, name: siteConfig.name, url: siteConfig.url, telephone: siteConfig.phoneE164 },
    areaServed: [
      { "@type": "AdministrativeArea", name: "Sonoma County" },
      { "@type": "AdministrativeArea", name: "Marin County" },
      { "@type": "AdministrativeArea", name: "Napa County" },
      { "@type": "AdministrativeArea", name: "Solano County" },
      ...serviceAreas.map((a) => ({ "@type": "City", name: a.city })),
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.shortName ?? service.name },
        ]}
      />

      <Hero
        eyebrow={service.shortName ?? "Service"}
        title={service.name}
        description={service.tagline}
        image={service.heroImage}
        imageAlt={service.name}
        size="compact"
        secondaryCta={
          onlineEstimateSlugs.has(service.slug)
            ? { label: "Get an Online Estimate", href: "/instant-estimate" }
            : undefined
        }
      />

      {details && <AnswerBox answer={details.answer} />}

      <section className="py-16 sm:py-20 lg:py-24">
        <Container size="md">
          <Reveal>
            <SectionHeading eyebrow="Overview" title={`${label} in Sonoma, Marin, Napa, and Solano`} />
          </Reveal>
          <RevealGroup
            className="mt-8 space-y-5 text-base leading-relaxed text-muted sm:text-lg"
            stagger={0.06}
          >
            {service.overview.map((p, i) => (
              <RevealItem key={i}>
                <p>{p}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </section>

      {service.benefits && service.benefits.length > 0 && (
        <section className="bg-subtle py-16 sm:py-20 lg:py-24">
          <Container size="xl">
            <Reveal>
              <SectionHeading
                eyebrow="Benefits"
                title="Why homeowners choose this."
                align="center"
                className="mx-auto"
              />
            </Reveal>
            <RevealGroup
              as="ul"
              className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
            >
              {service.benefits.map((b) => (
                <RevealItem as="li" key={b.title}>
                  <Card>
                    <h3 className="font-display text-lg font-bold">{b.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {b.description}
                    </p>
                  </Card>
                </RevealItem>
              ))}
            </RevealGroup>
          </Container>
        </section>
      )}

      {details && <ContentSections sections={details.sections} />}

      {details?.table && <ComparisonTableSection table={details.table} />}

      {details?.projects && details.projects.length > 0 && (
        <ProjectShowcase
          city="Sonoma and Marin"
          projects={details.projects}
        />
      )}

      <LocalReviews
        ids={serviceReviews[`services/${service.slug}`]}
        title={`${label}: what North Bay homeowners say`}
      />

      {repairLinks[service.slug] && (
        <section className="py-10 sm:py-12">
          <Container size="xl">
            <p className="text-base text-muted">
              {repairLinks[service.slug].text}{" "}
              <Link href={repairLinks[service.slug].href} className="font-semibold text-brand-700 hover:underline">
                {repairLinks[service.slug].label}
              </Link>
            </p>
          </Container>
        </section>
      )}

      {details && (
        <TownLinks
          heading="Towns we serve"
          className="border-t border-border py-14 sm:py-16"
        />
      )}

      {service.related && service.related.length > 0 && (
        <section className="bg-subtle py-16 sm:py-20 lg:py-24">
          <Container size="xl">
            <Reveal>
              <SectionHeading eyebrow="Related services" title="You might also be looking for." />
            </Reveal>
            <RevealGroup as="ul" className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {service.related
                .map((s) => getServiceBySlug(s))
                .filter((s): s is NonNullable<typeof s> => Boolean(s))
                .map((s) => (
                  <RevealItem as="li" key={s.slug}>
                    <Card>
                      <h3 className="font-display text-lg font-bold">
                        {s.shortName ?? s.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{s.summary}</p>
                      <Link
                        href={`/services/${s.slug}`}
                        className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:underline"
                      >
                        Learn more
                      </Link>
                    </Card>
                  </RevealItem>
                ))}
            </RevealGroup>
          </Container>
        </section>
      )}

      <FinancingBanner source={`service_${service.slug}`} />

      <FAQSection faqs={faqs} title={`${label} questions, answered`} />

      <CTASection
        title={`Ready to talk ${service.slug === "harvest-thermal" ? "Harvest Thermal" : service.shortName?.toLowerCase() ?? "comfort"}?`}
        description="Share a few details about your home and we'll reach out with clear, honest options."
      />
    </>
  );
}
