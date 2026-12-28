import { Metadata } from "next";
import Image from "next/image";
import { Container, ButtonLink, DON_EMAIL, DON_LINKEDIN } from "@/components/ui";

export const metadata: Metadata = {
  title: "About Don Knapp, Managing Partner",
  description:
    "Don Knapp is the Managing Partner of Commerce Media Consulting Group, a B2B go-to-market advisory practice for CEOs and CROs. More than 20 years as a VP of Sales, CMO and CRO.",
  alternates: { canonical: "/about" },
};

const credentials = [
  "More than 20 years in B2B go-to-market leadership",
  "VP of Sales and CMO roles at venture-backed and PE-backed B2B companies",
  "Go-to-market systems built across SaaS, services and technology companies",
  "Experience across SaaS, B2B services, healthcare technology and financial services",
  "Works with companies from $2M to $40M in revenue",
  "More than $2.4B in revenue influenced across client engagements",
];

const principles = [
  {
    title: "Evidence over opinion",
    desc: "Every recommendation comes from your own data: your win and loss patterns, how your customers behave and how your pipeline moves. The evidence is specific to your business, not borrowed from someone else's.",
  },
  {
    title: "Execution over insight",
    desc: "The most valuable thing I can deliver is a system your team can actually run, so every engagement produces working tools rather than decks and recommendations.",
  },
  {
    title: "Sequence over simultaneity",
    desc: "Go-to-market systems are built in order. Positioning before ICP, ICP before playbook, playbook before campaigns. I've watched companies skip steps, and it always costs more than doing it in order the first time.",
  },
  {
    title: "Speed over perfection",
    desc: "A good plan carried out in 90 days is worth more than a perfect plan carried out in 18 months. I build momentum early, show results quickly and refine the system as we learn.",
  },
];

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Don Knapp",
  jobTitle: "Managing Partner",
  url: "https://www.cmcgco.com/about",
  email: "don.knapp.cmcg@gmail.com",
  sameAs: ["https://www.linkedin.com/in/don-knapp-2037504/"],
  worksFor: {
    "@type": "Organization",
    name: "Commerce Media Consulting Group",
    url: "https://www.cmcgco.com",
  },
  knowsAbout: [
    "B2B go-to-market strategy",
    "Strategic positioning",
    "Ideal customer profile",
    "Sales playbooks",
    "Pipeline management and forecasting",
    "Revenue operations",
  ],
  description:
    "Don Knapp is the Managing Partner of Commerce Media Consulting Group. He spent more than 20 years in B2B go-to-market leadership as a VP of Sales, CMO and CRO before building this advisory practice.",
};

export default function About() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />

      <section className="pb-14 pt-12 sm:pt-16 lg:pb-20 lg:pt-20">
        <Container>
          <div className="grid items-end gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <div className="relative aspect-[4/3] w-full overflow-hidden lg:order-2">
              <Image
                src="/donanotherimage.png"
                alt="Don Knapp, Managing Partner of Commerce Media Consulting Group"
                fill
                priority
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover object-[50%_25%]"
              />
            </div>
            <div className="lg:order-1 lg:pb-2">
              <h1 className="t-display">Don Knapp</h1>
              <p className="mt-3 text-lg font-medium text-ink">Managing Partner, Commerce Media Consulting Group</p>
              <p className="t-lede measure mt-6">
                B2B companies hit the same go-to-market wall: positioning that won&apos;t stick, a pipeline that won&apos;t
                hold and a forecast the board won&apos;t trust. Don has spent his career fixing all three, for 20 years as
                a commercial operator and since then as an advisor.
              </p>
              <p className="measure mt-4">
                He starts with your data, your customers and what your team can really do, and builds from there. He
                isn&apos;t selling a methodology. He&apos;s there to fix your go-to-market.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-rule py-16 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <h2 className="t-h2">Why I built this practice</h2>
            <div className="measure space-y-5 text-[1.125rem] leading-[1.7]">
              <p>
                I spent the first twenty years of my career as an operator: running sales teams, building marketing
                functions and serving as a commercial leader at several venture-backed and PE-backed B2B companies. I
                saw what worked and what didn&apos;t, and I noticed a pattern. The companies that struggled didn&apos;t
                have bad products or bad people. Their go-to-market was disconnected: positioning that didn&apos;t stick,
                an ICP that was too broad, a sales process that changed from rep to rep, and marketing that didn&apos;t
                move pipeline.
              </p>
              <p>
                When I started advising, I found I could solve those problems in a fraction of the time it had taken me
                as an operator, because I&apos;d seen the same patterns play out across dozens of companies. The Revenue
                Architecture I use today is 20 years of pattern recognition compressed into a structured system.
              </p>
              <p>
                The reason I do this work is simple. Nothing is more satisfying than watching a commercial team that was
                stuck start winning consistently: reps closing deals they used to lose, forecasts matching reality, and a
                board that trusts the plan. That&apos;s what we build together.
              </p>
              <figure className="!mt-10 border-l-2 border-bronze pl-5">
                <blockquote className="font-heading text-[1.5rem] leading-[1.4] text-ink">
                  &ldquo;You shouldn&apos;t have to guess your way to growth. A system exists. Most companies just
                  haven&apos;t built it yet.&rdquo;
                </blockquote>
                <figcaption className="mt-3 font-semibold text-ink">Don Knapp</figcaption>
              </figure>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-tint py-16 lg:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="t-h2">Experience</h2>
              <ul className="mt-8 divide-y divide-rule border-y border-rule">
                {credentials.map((c) => (
                  <li key={c} className="py-4">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="t-h2">How I work with you</h2>
              <div className="mt-8 space-y-5">
                <p>
                  Every engagement starts with 90 minutes of deep diagnosis: your current go-to-market, your data, your
                  team&apos;s capabilities and your two-year goals. I don&apos;t arrive with a pre-built answer. I arrive
                  with a structured way of finding the right one for your situation.
                </p>
                <p>
                  The work is intensive and done with your team, not around them, because the system only lasts if your
                  people understand it and own it. My goal is to make myself unnecessary as quickly as possible.
                </p>
                <p>
                  I work with no more than four clients at a time. That limit is what lets me give every engagement the
                  depth of attention it needs.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 lg:py-24">
        <Container>
          <h2 className="t-h2">Working principles</h2>
          <div className="mt-10 grid gap-x-16 gap-y-10 md:grid-cols-2">
            {principles.map((p) => (
              <div key={p.title} className="border-t border-rule pt-5">
                <h3 className="t-h3">{p.title}</h3>
                <p className="mt-3">{p.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="on-dark bg-ink-deep py-14 text-white/85 lg:py-20">
        <Container>
          <h2 className="t-h2 !text-white">Want to work together?</h2>
          <p className="t-lede mt-4 max-w-2xl !text-white/85">
            Book a 30-minute call and we&apos;ll see whether we&apos;re a fit. You can also reach Don at{" "}
            <a href={`mailto:${DON_EMAIL}`} className="text-link">
              {DON_EMAIL}
            </a>{" "}
            or on{" "}
            <a href={DON_LINKEDIN} target="_blank" rel="noopener noreferrer" className="text-link">
              LinkedIn
            </a>
            .
          </p>
          <div className="mt-8">
            <ButtonLink href="/book-a-call" light>
              Book a 30-minute call
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
