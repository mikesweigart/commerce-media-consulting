import type { Metadata } from "next";
import { Container, ButtonLink, TextLink, Rule } from "@/components/ui";
import { architecture } from "@/data/architecture";

export const metadata: Metadata = {
  title: "How We Work: The Revenue Architecture",
  description:
    "The Revenue Architecture is a five-part go-to-market operating model (positioning, ICP, sales playbook, campaigns and pipeline rhythm) built in order for your business and put in place with your team.",
  alternates: { canonical: "/how-we-work" },
  openGraph: {
    title: "How We Work: The Revenue Architecture",
    description:
      "A five-part go-to-market operating model, built in order for your business and put in place with your team.",
    url: "/how-we-work",
  },
};

export default function HowWeWork() {
  return (
    <>
      <section className="pb-12 pt-12 sm:pt-16 lg:pt-20">
        <Container>
          <h1 className="t-display">How we work</h1>
          <Rule className="mt-6" />
          <p className="t-lede measure mt-6">
            Don puts the Revenue Architecture in place with your team: five parts, built in order, each one grounded in
            your own data before the next one starts. Below is what each part involves, what you get and how long it
            takes.
          </p>

          {/* A map of the sequence. Each stop jumps to its part. */}
          <nav aria-label="The five parts" className="relative mt-12">
            <div aria-hidden="true" className="absolute left-[10%] right-[10%] top-[21px] h-[2px] bg-ink" />
            <ol className="relative grid grid-cols-5">
              {architecture.map((p, i) => (
                <li key={p.id}>
                  <a href={`#${p.id}`} className="group flex flex-col items-center gap-3 text-center">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink bg-white font-heading text-lg text-ink transition-colors group-hover:bg-ink group-hover:text-white">
                      {i + 1}
                    </span>
                    <span className="hidden text-[0.9375rem] leading-snug text-body group-hover:text-ink group-hover:underline sm:block">
                      {p.short}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </Container>
      </section>

      {architecture.map((p, i) => (
        <section key={p.id} id={p.id} className={`py-14 lg:py-20 ${i % 2 === 0 ? "bg-tint" : "border-t border-rule"}`}>
          <Container>
            <div className="grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
              <div className="lg:sticky lg:top-28 lg:self-start">
                <p className="t-meta">Part {i + 1} of 5</p>
                <h2 className="t-h2 mt-2">{p.title}</h2>
                <p className="t-lede mt-4">{p.tagline}</p>
              </div>
              <div className="space-y-8">
                <div>
                  <h3 className="t-h4">What we do</h3>
                  <p className="mt-2">{p.what}</p>
                </div>
                <div>
                  <h3 className="t-h4">Why it matters</h3>
                  <p className="mt-2">{p.why}</p>
                </div>
                <div>
                  <h3 className="t-h4">What your team gets</h3>
                  <ul className="mt-3 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                    {p.deliverables.map((d) => (
                      <li key={d} className="flex gap-3">
                        <span aria-hidden="true" className="mt-[0.7em] h-[2px] w-3 shrink-0 bg-bronze" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="grid gap-8 border-t border-rule pt-6 sm:grid-cols-2">
                  <div>
                    <h3 className="t-h4">How long it takes</h3>
                    <p className="mt-2">{p.cadence}</p>
                  </div>
                  <div>
                    <h3 className="t-h4">What changes</h3>
                    <p className="mt-2">{p.outcome}</p>
                  </div>
                </div>
                {i < architecture.length - 1 && (
                  <p>
                    <a href={`#${architecture[i + 1].id}`} className="t-small underline underline-offset-4 hover:text-ink">
                      Next, part {i + 2}: {architecture[i + 1].short}
                    </a>
                  </p>
                )}
              </div>
            </div>
          </Container>
        </section>
      ))}

      <section className="border-t border-rule py-14 lg:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
            <h2 className="t-h2">How an engagement is set up</h2>
            <div className="space-y-4">
              <p>
                Don works alongside your leadership team as an embedded partner and helps put each part in place
                himself. Every engagement opens with 90 minutes of diagnosis covering your current go-to-market, your
                data, your team and your two-year goals.
              </p>
              <p>
                Engagements usually run 6 or 12 months and are contracted in half-day increments: a half day, a full
                day, or two to three days a week, depending on scope. Monthly fees range from $4,500 to $25,000. Don
                works with companies between $2M and $40M in revenue and takes on no more than four clients at a time.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="on-dark bg-ink-deep py-14 text-white/85 lg:py-20">
        <Container>
          <h2 className="t-h2 !text-white max-w-2xl">See how this applies to your business</h2>
          <p className="t-lede mt-4 max-w-2xl !text-white/85">
            In 30 minutes Don will map your go-to-market onto these five parts and tell you which one to fix first.
          </p>
          <div className="mt-8 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-7">
            <ButtonLink href="/book-a-call" light>
              Book a 30-minute call
            </ButtonLink>
            <TextLink href="/growth-audit">Or take the 3-minute growth audit first</TextLink>
          </div>
        </Container>
      </section>
    </>
  );
}
