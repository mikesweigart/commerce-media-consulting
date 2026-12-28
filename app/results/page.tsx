import { Metadata } from "next";
import Image from "next/image";
import { Container, ButtonLink, TextLink, Rule } from "@/components/ui";

export const metadata: Metadata = {
  title: "Results and Client Case Studies",
  description:
    "Go-to-market results from Commerce Media Consulting Group engagements: higher win rates, better customer retention, faster rep ramp and forecasts the board can trust.",
  alternates: { canonical: "/results" },
};

// The figures below are Don's, from his launch review (June 2026). Do not round or restate them.
const metrics = [
  { value: "+38%", label: "Increase in customer retention", timeframe: "Within 12 months of implementation" },
  { value: "-50%", label: "Fewer internal meetings", timeframe: "Through a tighter operating rhythm" },
  { value: "+34%", label: "Average win rate increase", timeframe: "Over 12 months" },
  { value: "-41%", label: "Shorter CAC payback", timeframe: "Compared with the baseline before the engagement" },
  { value: "90 days", label: "To first measurable results", timeframe: "From engagement kickoff" },
  { value: "$2.4B+", label: "Revenue influenced", timeframe: "Cumulative across all client engagements" },
];

const caseStudies = [
  {
    company: "Series B Retail Analytics Company",
    segment: "Retail analytics, Series B",
    situation: "A retail analytics platform had strong product-market fit in their founding customer segment but was struggling to grow beyond it. Win rates were 14%, ramp time for new reps was 11 months, and the forecast changed by 40%+ most quarters.",
    plan: "Started with a positioning sprint and ICP validation exercise, then rebuilt the commercial playbook based on win/loss interviews. Implemented a pipeline coverage model and weekly operating rhythm in month 3.",
    results: [
      { metric: "+28%", label: "Win rate improvement (14% to 36%)" },
      { metric: "-45%", label: "New rep ramp time (11 to 6 months)" },
      { metric: "+$2.1M", label: "ARR added in the 12 months following engagement" },
      { metric: "±11%", label: "Forecast accuracy (from ±42%)" },
    ],
    timeframe: "12-month engagement",
  },
  {
    company: "Behavioral Intelligence Firm",
    segment: "Behavioral intelligence, $4M revenue",
    situation: "A behavioral intelligence firm was growing through referrals but couldn't build a repeatable pipeline engine. They had no structured outbound motion, no defined ICP, and content that didn't generate meaningful inbound activity.",
    plan: "Built an ICP scoring model from a customer analysis, developed an outbound sequencing framework, and created a middle-funnel content program specifically designed for their core buyers. Implemented a weekly experiment rhythm.",
    results: [
      { metric: "+73%", label: "Qualified meetings from outbound (quarter over quarter)" },
      { metric: "+$3.1M", label: "Revenue added (from $4M to $7.1M)" },
      { metric: "-35%", label: "CAC payback period" },
      { metric: "4.2x", label: "Increase in content-influenced pipeline" },
    ],
    timeframe: "6-month engagement",
  },
  {
    company: "Consumer Insights & Marketing Measurement Company",
    segment: "Consumer insights and marketing measurement",
    situation: "A consumer insights and marketing measurement company had inconsistent messaging across segments and a sales team where top performers were outperforming mid-tier reps by 3x. Retention was declining as the company expanded into new segments without a clear ICP.",
    plan: "Rebuilt positioning for three distinct ICP segments, created persona-specific playbooks for each, and implemented a tiered ICP scoring model to ensure reps focused on high-fit accounts. Built a structured customer success playbook to stabilize retention.",
    results: [
      { metric: "+19%", label: "Average win rate improvement across all segments" },
      { metric: "+14%", label: "Customer retention improvement (from 91% to 105%)" },
      { metric: "-38%", label: "Reduction in low-fit deals in pipeline" },
      { metric: "+$6.4M", label: "Net new revenue" },
    ],
    timeframe: "6-month engagement",
  },
];

const testimonials = [
  {
    quote: "Don's Revenue Architecture gave us our first truly repeatable quarter. Win rates are up 28% and my forecast finally matches reality at the end of the quarter. I stopped dreading board meetings.",
    name: "Chief Revenue Officer",
    title: "Series B Retail Analytics Company",
    initials: "RA",
  },
  {
    quote: "I hired Don when we were at $4M and couldn't figure out why growth had stalled. Six months later we have a real commercial engine. The ROI is not close.",
    name: "Chief Executive Officer",
    title: "Behavioral Intelligence Firm",
    initials: "BI",
  },
  {
    quote: "The positioning work alone was worth the entire engagement. We went from 'we do X for companies' to a crystal-clear narrative my entire team delivers consistently. Deals close faster now because buyers understand us faster.",
    name: "Founder",
    title: "Consumer Insights & Marketing Measurement Company",
    initials: "CI",
  },
];

export default function Results() {
  return (
    <>
      <section className="pb-12 pt-12 sm:pt-16 lg:pt-20">
        <Container>
          <h1 className="t-display">Client results</h1>
          <Rule className="mt-6" />
          <p className="t-lede measure mt-6">
            Every number on this page comes from a client engagement, not an industry benchmark. Clients are
            described by type rather than by name.
          </p>

          <dl className="mt-12 grid grid-cols-2 border-t border-rule md:grid-cols-3">
            {metrics.map((m) => (
              <div
                key={m.label}
                className="border-b border-rule py-6 pr-4 max-md:[&:nth-child(2n)]:border-l max-md:[&:nth-child(2n)]:pl-4 md:[&:not(:nth-child(3n+1))]:border-l md:[&:not(:nth-child(3n+1))]:pl-6"
              >
                <dt className="t-small">{m.label}</dt>
                <dd className="mt-1 font-heading text-3xl text-ink sm:text-4xl">{m.value}</dd>
                <dd className="t-meta mt-1">{m.timeframe}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {caseStudies.map((cs, i) => {
        const quote = testimonials[i];
        return (
          <section key={cs.company} className={`py-14 lg:py-20 ${i % 2 === 0 ? "bg-tint" : "border-t border-rule"}`}>
            <Container>
              <p className="t-meta">
                {cs.segment}. {cs.timeframe}
              </p>
              <h2 className="t-h2 mt-2 max-w-3xl">{cs.company}</h2>

              <div className="mt-10 grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
                <div className="space-y-8">
                  <div>
                    <h3 className="t-h4">The situation</h3>
                    <p className="mt-2">{cs.situation}</p>
                  </div>
                  <div>
                    <h3 className="t-h4">What we did</h3>
                    <p className="mt-2">{cs.plan}</p>
                  </div>
                  {quote && (
                    <figure className="border-l-2 border-bronze pl-5">
                      <blockquote className="font-heading text-[1.375rem] leading-[1.45] text-ink">
                        &ldquo;{quote.quote}&rdquo;
                      </blockquote>
                      <figcaption className="mt-3 font-semibold text-ink">{quote.name}</figcaption>
                    </figure>
                  )}
                </div>
                <div>
                  <h3 className="t-h4">The results</h3>
                  <table className="mt-3 w-full border-collapse text-left">
                    <tbody>
                      {cs.results.map((r) => (
                        <tr key={r.label} className="border-t border-rule align-baseline">
                          <td className="w-[6.5rem] py-4 pr-4 font-heading text-2xl text-ink">{r.metric}</td>
                          <td className="py-4">{r.label}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </Container>
          </section>
        );
      })}

      <section className="on-dark bg-ink-deep py-14 text-white/85 lg:py-20">
        <Container>
          <div className="grid items-center gap-10 md:grid-cols-[1.5fr_1fr] lg:gap-20">
            <div>
              <h2 className="t-h2 !text-white">Want to know what this would look like for you?</h2>
              <p className="t-lede mt-4 max-w-xl !text-white/85">
                Book a 30-minute call and Don will show you how the Revenue Architecture applies to your go-to-market.
                It&apos;s free, with no obligation.
              </p>
              <div className="mt-8 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-7">
                <ButtonLink href="/book-a-call" light>
                  Book a 30-minute call
                </ButtonLink>
                <TextLink href="/how-we-work">Or see how the work is done</TextLink>
              </div>
            </div>
            <div className="relative aspect-[4/3] w-full max-w-sm overflow-hidden md:justify-self-end">
              <Image src="/donanotherimage.png" alt="Don Knapp, Managing Partner" fill sizes="384px" className="object-cover object-[50%_25%]" />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
