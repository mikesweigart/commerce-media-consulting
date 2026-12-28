import { Metadata } from "next";
import Link from "next/link";
import GrowthAudit from "@/components/GrowthAudit";
import { Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Free 3-Minute B2B Growth Audit",
  description:
    "Take the free 3-minute B2B growth audit and see where your go-to-market stands across the five parts of the Revenue Architecture, with recommendations for your situation.",
  alternates: { canonical: "/growth-audit" },
};

export default function GrowthAuditPage() {
  return (
    <>
      <section className="pb-10 pt-10 sm:pt-14">
        <Container>
          <nav aria-label="Breadcrumb" className="t-small">
            <Link href="/tools" className="inline-block py-1 underline underline-offset-4 hover:text-ink">Free tools</Link>
            <span aria-hidden="true" className="px-2">/</span>
            <span>3-minute growth audit</span>
          </nav>
          <h1 className="t-display mt-8 max-w-[22ch]">Find where your go-to-market is leaking revenue</h1>
          <p className="t-lede measure mt-5">
            Most B2B companies lose deals in three to five predictable places. This audit takes about three minutes and
            shows where yours are, across positioning, pipeline, the sales motion and marketing alignment, with
            recommendations for your situation.
          </p>
        </Container>
      </section>

      <section className="border-t border-rule bg-tint py-10 lg:py-16">
        <Container>
          <GrowthAudit />
        </Container>
      </section>
    </>
  );
}
