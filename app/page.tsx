import type { Metadata } from "next";
import Image from "next/image";
import { Container, ButtonLink, TextLink, DON_EMAIL } from "@/components/ui";
import ArchitectureDiagram from "@/components/ArchitectureDiagram";

export const metadata: Metadata = {
  title: {
    absolute: "B2B Go-to-Market Consulting for Predictable Revenue | CMCG",
  },
  description:
    "Don Knapp helps B2B CEOs and CROs at companies between $2M and $40M in revenue fix positioning, pipeline and forecasting with the Revenue Architecture. Book a free 30-minute call.",
  alternates: { canonical: "/" },
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Commerce Media Consulting Group",
  description:
    "B2B go-to-market advisory that helps CEOs and CROs build the Revenue Architecture, a five-part operating model for predictable growth.",
  url: "https://www.cmcgco.com",
  email: DON_EMAIL,
  founder: {
    "@type": "Person",
    name: "Don Knapp",
    jobTitle: "Managing Partner",
    sameAs: "https://www.linkedin.com/in/don-knapp-2037504/",
  },
  areaServed: "US",
  knowsAbout: [
    "B2B go-to-market strategy",
    "Strategic positioning",
    "Ideal customer profile",
    "Sales playbooks",
    "Pipeline management",
    "Revenue operations",
  ],
};

const stalls = [
  {
    title: "Your positioning sounds like everyone else's.",
    body: "Prospects can't tell you apart from the other three vendors in their inbox, so every demo starts with explaining why you're different.",
  },
  {
    title: "Your ICP is fuzzy, so reps chase anything with a pulse.",
    body: "Without a tight ideal customer profile, the team spends its time on low-fit deals that drain energy and distort the pipeline numbers.",
  },
  {
    title: "You have content, but it doesn't move deals.",
    body: "Marketing makes assets that never show up in a sales conversation, and the gap between the two teams is costing you pipeline.",
  },
  {
    title: "Pipeline calls feel like storytelling.",
    body: "The forecast is an educated guess dressed up as a plan. It moves 40% from one week to the next, and the board knows it.",
  },
  {
    title: "CAC keeps climbing while win rates stay flat.",
    body: "You spend more to win each customer and conversion doesn't improve, so the unit economics get harder to defend every quarter.",
  },
];

const steps = [
  {
    term: "A 30-minute call",
    body: "You walk Don through where your go-to-market stands, what hurts and where you want to be in two years. He maps the gaps onto the Revenue Architecture as you talk. It's free, and you leave with two or three priorities whether or not you work together.",
  },
  {
    term: "The plan",
    body: "If it's a fit, the engagement opens with 90 minutes of deep diagnosis: your data, your team and your goals. That becomes a plan that shows where each part of your system stands and what to fix first.",
  },
  {
    term: "The work",
    body: "Don works alongside your team to build the playbooks, campaigns and operating rhythm, with first results inside 90 days. The aim is a system your people run without him.",
  },
  {
    term: "Terms",
    body: "Engagements usually run 6 or 12 months, contracted in half-day increments: a half day, a full day, or two to three days a week. Monthly fees range from $4,500 to $25,000. Don takes on no more than four clients at a time.",
  },
];

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />

      {/* Opening: who Don is and the one thing to do next */}
      <section className="pb-14 pt-12 sm:pt-16 lg:pb-20 lg:pt-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
            <div>
              <h1 className="t-display max-w-[15ch]">Your product is better than the way it&apos;s being sold.</h1>
              <p className="t-lede measure mt-6">
                Don Knapp spent 20 years as a VP of Sales, CMO and CRO. Now he works with CEOs and CROs at B2B companies
                between $2M and $40M in revenue to fix positioning, pipeline and the forecast, in that order, alongside
                the team that has to run them.
              </p>
              <div className="mt-8 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-7">
                <ButtonLink href="/book-a-call">Book a 30-minute call with Don</ButtonLink>
                <TextLink href="/growth-audit">Or take the 3-minute growth audit</TextLink>
              </div>
            </div>
            <figure className="w-full min-w-0 max-w-[30rem] lg:justify-self-end">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src="/dongreatpicture.png"
                  alt="Don Knapp, Managing Partner of Commerce Media Consulting Group"
                  fill
                  priority
                  sizes="(min-width: 1024px) 480px, 100vw"
                  className="object-cover object-[50%_30%]"
                />
              </div>
              <figcaption className="t-meta mt-3">Don Knapp, Managing Partner</figcaption>
            </figure>
          </div>

          <dl className="mt-14 grid gap-6 border-t border-rule pt-8 sm:grid-cols-3 sm:gap-0">
            {[
              ["20+ years", "as a VP of Sales, CMO and CRO before he started advising"],
              ["$2M to $40M", "in revenue: the size of company Don works with"],
              ["Four clients", "at most at any one time, so each gets real attention"],
            ].map(([k, v], i) => (
              <div key={k} className={`sm:px-6 ${i === 0 ? "sm:pl-0" : "sm:border-l sm:border-rule"}`}>
                <dt className="font-heading text-2xl text-ink">{k}</dt>
                <dd className="t-small mt-1">{v}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* The five problems */}
      <section className="border-t border-rule py-16 lg:py-24">
        <Container>
          <div className="max-w-3xl">
            <h2 className="t-h2">Where B2B growth usually stalls</h2>
            <p className="t-lede mt-5">
              Most companies between $2M and $40M run into the same five problems. Buying more leads fixes none of
              them. Every one is fixable once you know which one you have.
            </p>
          </div>
          <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {stalls.map((s) => (
              <div key={s.title} className="border-t border-rule pt-5">
                <h3 className="t-h4 text-[1.125rem]">{s.title}</h3>
                <p className="mt-2">{s.body}</p>
              </div>
            ))}
            <div className="border-t-2 border-ink pt-5">
              <h3 className="t-h4 text-[1.125rem]">Left alone, they compound.</h3>
              <p className="mt-2">
                Win rates stall, CAC climbs and the board stops believing the plan. Companies that don&apos;t build a
                system in years two to four tend to spend years five to seven defending ground they never fully won.
              </p>
              <p className="mt-4">
                <TextLink href="/growth-audit">Find out which one you have</TextLink>
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* The method, as a clickable sequence */}
      <section className="bg-tint py-16 lg:py-24">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <h2 className="t-h2">The Revenue Architecture: five parts, built in order</h2>
            <p className="lg:pt-2">
              Positioning comes before the ICP, the ICP before the playbook and the playbook before campaigns. The
              operating rhythm keeps all of it from drifting. Choose a part to see what gets built and how long it
              takes.
            </p>
          </div>
          <div className="mt-12">
            <ArchitectureDiagram />
          </div>
        </Container>
      </section>

      {/* Proof */}
      <section className="py-16 lg:py-24">
        <Container>
          <h2 className="t-h2">What changed for three clients</h2>
          <p className="t-small mt-3">Clients are described by type rather than by name.</p>

          <div className="mt-12 grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
            <article>
              <p className="t-meta">Series B retail analytics company, 12-month engagement</p>
              <blockquote className="mt-4 font-heading text-[1.5rem] leading-[1.4] text-ink sm:text-[1.75rem]">
                &ldquo;Don&apos;s Revenue Architecture gave us our first truly repeatable quarter. Win rates are up 28% and my
                forecast finally matches reality at the end of the quarter. I stopped dreading board meetings.&rdquo;
              </blockquote>
              <p className="mt-4 font-semibold text-ink">Chief Revenue Officer</p>
              <table className="mt-8 w-full border-collapse text-left">
                <caption className="sr-only">Results for the retail analytics company</caption>
                <tbody>
                  {[
                    ["Win rate", "14% to 36%"],
                    ["New rep ramp time", "11 months to 6"],
                    ["Forecast accuracy", "within 42% to within 11%"],
                    ["ARR added in the following 12 months", "$2.1M"],
                  ].map(([k, v]) => (
                    <tr key={k} className="border-t border-rule">
                      <th scope="row" className="py-3 pr-4 font-normal text-body">
                        {k}
                      </th>
                      <td className="py-3 text-right font-semibold text-ink">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </article>

            <div className="divide-y divide-rule border-t border-rule lg:border-t-0">
              <article className="pb-8 pt-8 lg:pt-0">
                <p className="t-meta">Behavioral intelligence firm, 6-month engagement</p>
                <p className="mt-3 font-heading text-[1.375rem] leading-snug text-ink">Revenue from $4M to $7.1M</p>
                <p className="mt-2">Qualified meetings from outbound up 73% quarter over quarter.</p>
                <blockquote className="mt-4 border-l-2 border-bronze pl-4">
                  &ldquo;I hired Don when we were at $4M and couldn&apos;t figure out why growth had stalled. Six months later we
                  have a real commercial engine.&rdquo;
                  <footer className="mt-2 font-semibold text-ink">Chief Executive Officer</footer>
                </blockquote>
              </article>
              <article className="pt-8">
                <p className="t-meta">Consumer insights and marketing measurement company, 6-month engagement</p>
                <p className="mt-3 font-heading text-[1.375rem] leading-snug text-ink">Customer retention from 91% to 105%</p>
                <p className="mt-2">$6.4M in net new revenue, with 38% fewer low-fit deals in the pipeline.</p>
                <blockquote className="mt-4 border-l-2 border-bronze pl-4">
                  &ldquo;The positioning work alone was worth the entire engagement.&rdquo;
                  <footer className="mt-2 font-semibold text-ink">Founder</footer>
                </blockquote>
              </article>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-5 border-t border-rule pt-8 lg:flex-row lg:items-baseline lg:justify-between lg:gap-12">
            <p className="max-w-3xl">
              Across client engagements: win rates up 34% on average, customer retention up 38%, internal meetings cut
              in half, and more than $2.4B in revenue influenced.
            </p>
            <TextLink href="/results" className="shrink-0">
              Read the three client stories
            </TextLink>
          </div>
        </Container>
      </section>

      {/* How an engagement runs */}
      <section className="border-t border-rule py-16 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <div>
              <h2 className="t-h2">How working with Don runs</h2>
              <p className="mt-4">
                <TextLink href="/how-we-work">See every part in detail</TextLink>
              </p>
            </div>
            <dl className="divide-y divide-rule border-y border-rule">
              {steps.map((s) => (
                <div key={s.term} className="grid gap-2 py-6 sm:grid-cols-[11rem_1fr] sm:gap-8">
                  <dt className="font-heading text-xl text-ink">{s.term}</dt>
                  <dd>{s.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      {/* Booking */}
      <section className="on-dark bg-ink-deep py-16 text-white/85 lg:py-20">
        <Container>
          <div className="grid items-center gap-10 md:grid-cols-[1.4fr_1fr] lg:gap-20">
            <div>
              <h2 className="t-h2 !text-white">Start with a 30‑minute call</h2>
              <p className="t-lede mt-5 max-w-xl !text-white/85">
                Bring your current numbers and your goals. There&apos;s nothing to prepare. It&apos;s a working session
                rather than a pitch, and you pick the time on Don&apos;s calendar.
              </p>
              <div className="mt-8 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-7">
                <ButtonLink href="/book-a-call" light>
                  Pick a time on Don&apos;s calendar
                </ButtonLink>
                <TextLink href={`mailto:${DON_EMAIL}?subject=Strategy%20session`}>Or email Don</TextLink>
              </div>
            </div>
            <figure className="max-w-[18rem] md:justify-self-end">
              <Image
                src="/knapppicture.png"
                alt="Don Knapp"
                width={640}
                height={565}
                sizes="288px"
                className="h-auto w-full"
              />
              <figcaption className="mt-3 text-sm text-white/65">Don Knapp, Managing Partner</figcaption>
            </figure>
          </div>
        </Container>
      </section>
    </>
  );
}
