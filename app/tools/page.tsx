import { Metadata } from "next";
import Link from "next/link";
import { Container, ButtonLink, Rule } from "@/components/ui";

export const metadata: Metadata = {
  title: "Free B2B and CPG Strategy Tools",
  description:
    "Free diagnostic tools for B2B and CPG leaders: check your go-to-market readiness, rank your channels and find your highest-leverage growth moves, with results on the spot.",
  alternates: { canonical: "/tools" },
};

type Tool = { href: string; title: string; description: string; time: string; outputs: string[]; cta: string };

const b2b: Tool[] = [
  {
    href: "/growth-audit",
    title: "3-minute growth audit",
    description:
      "A quick diagnostic that shows where your go-to-market is leaking revenue across positioning, the sales motion, pipeline health and marketing alignment.",
    time: "3 minutes",
    outputs: [
      "A gap analysis across the five parts of the Revenue Architecture",
      "Your highest-leverage fixes, ranked",
      "A clear next step for your situation",
      "The option to go through it with Don on a free 30-minute call",
    ],
    cta: "Start the growth audit",
  },
  {
    href: "/tools/gtm-predictability",
    title: "GTM predictability scorecard",
    description:
      "Fifteen questions that score how predictable your revenue engine really is, across positioning, ICP, the sales playbook, campaigns and pipeline rhythm.",
    time: "10 minutes",
    outputs: [
      "An overall predictability score out of 100",
      "Sub-scores for all five parts of the Revenue Architecture",
      "Your highest-leverage moves, ranked",
      "Results on the spot, with no sign-up, to email or copy",
    ],
    cta: "Take the predictability scorecard",
  },
  {
    href: "/tools/icp-fit-analyzer",
    title: "ICP and deal fit analyzer",
    description:
      "Enter your recent won and lost deals and see the patterns that sharpen your ICP beyond firmographics, drawn from your own data.",
    time: "5 minutes",
    outputs: [
      "Win rate by industry, company size, champion and trigger",
      "The patterns behind your wins and your losses",
      "An ICP statement built from your own deals",
      "Private results you can copy or email",
    ],
    cta: "Analyze your deals",
  },
];

const cpg: Tool[] = [
  {
    href: "/tools/retail-readiness",
    title: "Retail readiness scorecard",
    description:
      "Six questions that show where your brand stands before the next category review, scored across market proof, financial structure and sales infrastructure.",
    time: "4 minutes",
    outputs: [
      "A readiness score out of 100 with a tier rating",
      "A breakdown by dimension against benchmarks",
      "Three or four priorities for your brand",
      "A results report you can email or copy",
    ],
    cta: "Take the readiness scorecard",
  },
  {
    href: "/tools/channel-prioritization",
    title: "Channel prioritization matrix",
    description:
      "Eight questions that rank the eight main retail and direct-to-consumer channels by how well they fit your brand, your goals and what your team can handle.",
    time: "5 minutes",
    outputs: [
      "All eight channels ranked by fit",
      "Your top three channels, each with a 90-day plan",
      "Investment ranges and a readiness signal for each",
      "A channel map you can email or copy",
    ],
    cta: "Get your channel map",
  },
];

function ToolList({ tools }: { tools: Tool[] }) {
  return (
    <div className="divide-y divide-rule border-y border-rule">
      {tools.map((t) => (
        <article key={t.href} className="grid gap-6 py-8 md:grid-cols-[1.2fr_1fr] md:gap-12">
          <div>
            <h3 className="t-h3">
              <Link href={t.href} className="inline-block py-0.5 hover:underline hover:decoration-bronze hover:underline-offset-4">
                {t.title}
              </Link>
            </h3>
            <p className="t-meta mt-1">Takes about {t.time}</p>
            <p className="mt-3">{t.description}</p>
            <p className="mt-4">
              <Link href={t.href} className="text-link">
                {t.cta}
              </Link>
            </p>
          </div>
          <div>
            <h4 className="t-h4 text-[0.9375rem]">What you get</h4>
            <ul className="mt-2 space-y-1.5 text-[0.9375rem]">
              {t.outputs.map((o) => (
                <li key={o} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[0.7em] h-[2px] w-3 shrink-0 bg-bronze" />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function Tools() {
  return (
    <>
      <section className="pb-12 pt-12 sm:pt-16 lg:pt-20">
        <Container>
          <h1 className="t-display">Free tools</h1>
          <Rule className="mt-6" />
          <p className="t-lede measure mt-6">
            Five diagnostics for B2B and CPG leaders: where you stand, which deals to chase, which channels to put money into and what to fix
            first. CMCG advises B2B companies on go-to-market and consumer brands on retail strategy, so the tools are
            split the same way. Each takes a few minutes, needs no sign-up and shows results right away.
          </p>
        </Container>
      </section>

      <section className="pb-14 lg:pb-20">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1fr_3fr] lg:gap-16">
            <h2 className="t-h2">For B2B companies</h2>
            <ToolList tools={b2b} />
          </div>
        </Container>
      </section>

      <section className="bg-tint py-14 lg:py-20">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1fr_3fr] lg:gap-16">
            <h2 className="t-h2">For consumer brands selling into retail</h2>
            <ToolList tools={cpg} />
          </div>
        </Container>
      </section>

      <section className="py-14 lg:py-20">
        <Container>
          <div className="max-w-2xl">
            <h2 className="t-h2">Want help reading your results?</h2>
            <p className="t-lede mt-4">
              The tools give you the diagnosis. On a 30-minute call Don turns it into a specific 90-day plan for your
              company.
            </p>
            <div className="mt-8">
              <ButtonLink href="/book-a-call">Book a 30-minute call</ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
