import { Metadata } from "next";
import Link from "next/link";
import GtmPredictabilityScorecard from "@/components/tools/GtmPredictabilityScorecard";
import { Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "GTM Predictability Scorecard | Commerce Media Consulting Group",
  description:
    "How predictable is your revenue engine? Answer 15 questions and get a GTM Predictability Score (0 to 100), sub-scores across the 5 parts of the Revenue Architecture, and 3 concrete improvement moves: free, instant, no signup.",
  alternates: { canonical: "/tools/gtm-predictability" },
};

const whatYouGet = [
  "An overall predictability score out of 100",
  "Sub-scores for all five parts of the Revenue Architecture",
  "Your highest-leverage improvement moves, ranked",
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
            <span>GTM predictability scorecard</span>
          </nav>
          <div className="mt-8 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
            <div>
              <h1 className="t-display max-w-[20ch]">How predictable is your revenue engine?</h1>
              <p className="t-lede measure mt-5">Answer fifteen questions in about ten minutes and get a predictability score across the five parts of the Revenue Architecture, plus the three moves that will tighten it fastest.</p>
            </div>
            <div className="lg:pt-3">
              <h2 className="t-h4">What you get</h2>
              <p className="t-meta">For B2B companies. Free, with no sign-up.</p>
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
            <GtmPredictabilityScorecard />
          </div>
        </Container>
      </section>
    </>
  );
}
