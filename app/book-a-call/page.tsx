import { Metadata } from "next";
import Image from "next/image";
import BookingFAQ from "@/components/BookingFAQ";
import CalendlyEmbed from "@/components/CalendlyEmbed";
import { Container, DON_EMAIL, DON_CALENDLY } from "@/components/ui";
import { bookingFaq } from "@/data/faq";

export const metadata: Metadata = {
  title: "Book a 30-Minute Call with Don Knapp",
  description:
    "Book a free 30-minute call with Don Knapp. An honest diagnosis of your go-to-market and the two or three things to fix first, with no pitch.",
  alternates: { canonical: "/book-a-call" },
};

const bring = [
  "Your current ARR and your two-year growth target",
  "Your biggest go-to-market problem right now",
  "The one metric you most need to move in the next 90 days",
];

const leaveWith = [
  "Where each part of your go-to-market system stands today",
  "The two or three priorities that matter most for the next 90 days",
  "A way to think about your go-to-market as one system",
  "A clear sense of whether working together makes sense, and what it would look like",
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: bookingFaq.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function BookACall() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="pb-16 pt-12 sm:pt-16 lg:pb-24 lg:pt-20">
        <Container>
          <h1 className="t-display max-w-3xl">Book a 30‑minute call with Don</h1>
          <p className="t-lede measure mt-6">
            You&apos;ll find out where your go-to-market is leaking revenue and what to fix first, across positioning,
            pipeline, the sales playbook and marketing. There&apos;s no pitch and no pressure.
          </p>

          <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)] lg:gap-16">
            <div className="space-y-10 lg:order-1">
              <dl className="grid grid-cols-[0.9fr_1.5fr_0.7fr] border-y border-rule">
                {[
                  ["Length", "30 minutes"],
                  ["Where", "Google Meet or Zoom"],
                  ["Cost", "Free"],
                ].map(([k, v], i) => (
                  <div key={k} className={`min-w-0 py-4 ${i > 0 ? "border-l border-rule pl-3 sm:pl-4" : "pr-3 sm:pr-4"}`}>
                    <dt className="t-meta">{k}</dt>
                    <dd className="mt-1 font-semibold text-ink">{v}</dd>
                  </div>
                ))}
              </dl>

              <div>
                <h2 className="t-h3">Bring to the call</h2>
                <ul className="mt-4 space-y-2">
                  {bring.map((b) => (
                    <li key={b} className="flex gap-3">
                      <span aria-hidden="true" className="mt-[0.7em] h-[2px] w-3 shrink-0 bg-bronze" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <p className="t-small mt-3">That&apos;s all. There&apos;s nothing to prepare.</p>
              </div>

              <div>
                <h2 className="t-h3">You&apos;ll leave with</h2>
                <ul className="mt-4 space-y-2">
                  {leaveWith.map((b) => (
                    <li key={b} className="flex gap-3">
                      <span aria-hidden="true" className="mt-[0.7em] h-[2px] w-3 shrink-0 bg-bronze" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center gap-4 border-t border-rule pt-8">
                <Image src="/knapppicture.png" alt="" width={64} height={57} className="h-16 w-16 rounded-full object-cover object-top" />
                <div>
                  <p className="font-semibold text-ink">Don Knapp</p>
                  <p className="t-small">Managing Partner. Works with no more than four clients at a time.</p>
                </div>
              </div>
            </div>

            <div className="lg:order-2">
              <div className="border border-rule">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule px-5 py-4">
                  <h2 className="t-h3">Pick a time</h2>
                  <a href={DON_CALENDLY} target="_blank" rel="noopener noreferrer" className="t-small inline-block py-1 underline underline-offset-4 hover:text-ink">
                    Open the calendar in a new tab
                  </a>
                </div>
                <CalendlyEmbed height={700} />
              </div>
              <p className="mt-5">
                Prefer email? Write to Don at{" "}
                <a href={`mailto:${DON_EMAIL}?subject=Strategy%20call`} className="text-link">
                  {DON_EMAIL}
                </a>
                . He replies within 24 hours.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-rule bg-tint py-16 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <h2 className="t-h2">Questions people ask before booking</h2>
            <BookingFAQ />
          </div>
        </Container>
      </section>
    </>
  );
}
