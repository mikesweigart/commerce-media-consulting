import { Metadata } from "next";
import Link from "next/link";
import ChannelPrioritizationTool from "@/components/tools/ChannelPrioritizationTool";
import { Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Channel Prioritization Matrix | Commerce Media Consulting Group",
  description: "Find out which retail and sales channels are the best fit for your CPG brand right now: ranked by compatibility with your brand profile, goals, and operational capacity.",
};

const whatYouGet = [
  "All eight channels ranked by fit with your brand",
  "Your top three channels, each with a 90-day plan",
  "Investment ranges per channel",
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
            <span>Channel prioritization matrix</span>
          </nav>
          <div className="mt-8 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
            <div>
              <h1 className="t-display max-w-[20ch]">Which channels should your brand put money into first?</h1>
              <p className="t-lede measure mt-5">Answer eight questions about your brand and get the eight main retail and direct-to-consumer channels ranked by fit, so you know which to prioritize now and which to build toward.</p>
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
            <ChannelPrioritizationTool />
          </div>
        </Container>
      </section>
    </>
  );
}
