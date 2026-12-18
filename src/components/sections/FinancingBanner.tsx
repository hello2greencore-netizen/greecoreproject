import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { FinancingLink } from "@/components/sections/FinancingLink";

/** "0% financing available" banner with a button to the Hearth application. No specific term or rate. */
export function FinancingBanner({ source, className = "py-10" }: { source: string; className?: string }) {
  return (
    <section className={className}>
      <Container size="md">
        <div className="flex flex-col gap-4 rounded-2xl border border-brand-200 bg-brand-50 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-700">Pay over time</p>
            <p className="mt-2 font-display text-xl font-bold text-foreground">0% financing available</p>
            <p className="mt-1 text-sm text-muted">
              On approved credit through our partner Hearth. Ask us for details, or{" "}
              <Link href="/financing" className="font-semibold text-brand-700 hover:underline">see how financing works</Link>.
            </p>
          </div>
          <FinancingLink
            source={source}
            className="inline-flex min-h-11 shrink-0 items-center justify-center self-start rounded-xl bg-brand-900 px-5 text-sm font-semibold text-white hover:bg-brand-800 sm:self-center"
          >
            See my financing options
          </FinancingLink>
        </div>
      </Container>
    </section>
  );
}
