import { Metadata } from "next";
import Link from "next/link";
import IcpFitAnalyzer from "@/components/tools/IcpFitAnalyzer";
import { Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "ICP & Deal Fit Analyzer | Commerce Media Consulting Group",
  description:
    "Are you chasing the right deals? Enter your recent closed-won and closed-lost deals and instantly see the win/loss patterns that refine your ICP beyond firmographics. Free, private, no signup.",
  alternates: { canonical: "/tools/icp-fit-analyzer" },
};

const whatYouGet = [
  "Win rate by industry, company size, champion and trigger",
  "The patterns behind your wins and your losses",
  "A data-backed ICP statement drawn from your own deals",
  "Private results you can copy or email",
];

export default function Page() {
  return (
    <>
      <section className="pb-10 pt-10 sm:pt-14">
        <Container>
          <nav aria-label="Breadcrumb" className="t-small">
            <Link href="/tools" className="inline-block py-1 underline underline-offset-4 hover:text-ink">Free tools</Link>
            <span aria-hidden="true" className="px-2">/</span>
            <span>ICP and deal fit analyzer</span>
          </nav>
          <div className="mt-8 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
            <div>
              <h1 className="t-display max-w-[20ch]">Are you chasing the right deals?</h1>
              <p className="t-lede measure mt-5">Enter your recent closed-won and closed-lost deals. In a couple of minutes you&apos;ll see the patterns in your pipeline and the ideal customer profile your own data points to.</p>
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
            <IcpFitAnalyzer />
          </div>
        </Container>
      </section>
    </>
  );
}
