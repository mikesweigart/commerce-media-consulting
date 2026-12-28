import { Metadata } from "next";
import Link from "next/link";
import RetailReadinessScorecard from "@/components/tools/RetailReadinessScorecard";
import { Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Retail Readiness Scorecard | Commerce Media Consulting Group",
  description: "Assess your CPG brand's readiness for retail expansion across four key dimensions: market proof, financial architecture, and sales infrastructure. Free, instant results.",
};

const whatYouGet = [
  "A retail readiness score out of 100",
  "A breakdown by dimension against benchmarks",
  "Priorities for your brand",
  "Results on the spot, to email or copy",
];

export default function Page() {
  return (
    <>
      <section className="pb-10 pt-10 sm:pt-14">
        <Container>
          <nav aria-label="Breadcrumb" className="t-small">
            <Link href="/tools" className="inline-block py-1 underline underline-offset-4 hover:text-ink">Free tools</Link>
            <span aria-hidden="true" className="px-2">/</span>
            <span>Retail readiness scorecard</span>
          </nav>
          <div className="mt-8 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
            <div>
              <h1 className="t-display max-w-[20ch]">Is your brand ready for the next category review?</h1>
              <p className="t-lede measure mt-5">Answer six questions and see where your brand stands and what to fix before your next category review.</p>
            </div>
            <div className="lg:pt-3">
              <h2 className="t-h4">What you get</h2>
              <p className="t-meta">For consumer brands. Free, with no sign-up.</p>
              <ul className="mt-4 space-y-2">
                {whatYouGet.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.7em] h-[2px] w-3 shrink-0 bg-bronze" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-rule bg-tint py-10 lg:py-16">
        <Container>
          <div className="mx-auto max-w-3xl border border-rule bg-white px-5 py-8 sm:px-10 sm:py-10">
            <RetailReadinessScorecard />
          </div>
        </Container>
      </section>
    </>
  );
}
