import { Metadata } from "next";
import Link from "next/link";
import InsightsNewsletter from "@/components/InsightsNewsletter";
import { Container, Rule } from "@/components/ui";
import { articles, type Article } from "@/data/insights";

export const metadata: Metadata = {
  title: "Insights: B2B Go-to-Market Strategy",
  description:
    "Go-to-market articles from Don Knapp on positioning, ICP, sales playbooks, pipeline management, pricing and retail strategy for consumer brands.",
  alternates: { canonical: "/insights" },
};

// Articles written for consumer brands selling into retail. Everything else is B2B go-to-market.
const RETAIL = new Set([
  "retail-deductions-chargebacks",
  "winning-new-item-launches-retail",
  "category-review-playbook",
  "velocity-before-distribution",
  "trade-spend-that-works",
  "broker-network-playbook",
  "amazon-cpg-brand-building",
  "sku-rationalization-framework",
  "dtc-as-data-engine",
  "pricing-power-cpg",
  "challenger-brand-playbook",
  "regional-to-national-cpg",
]);

const fmt = (d: string) =>
  new Date(d + "T12:00:00Z").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

const byDate = (a: Article, b: Article) => b.publishedAt.localeCompare(a.publishedAt);

function ArticleList({ items }: { items: Article[] }) {
  return (
    <ol className="divide-y divide-rule border-y border-rule">
      {items.map((a) => (
        <li key={a.slug} className="grid gap-2 py-7 md:grid-cols-[11rem_1fr] md:gap-10">
          <p className="t-meta md:pt-1">
            {a.category}
            <br className="hidden md:block" />
            <span className="md:hidden">, </span>
            {a.readTime} min read
          </p>
          <div>
            <h3 className="t-h3">
              <Link href={`/insights/${a.slug}`} className="hover:underline hover:decoration-bronze hover:underline-offset-4">
                {a.title}
              </Link>
            </h3>
            <p className="measure mt-2">{a.excerpt}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function Insights() {
  const sorted = [...articles].sort(byDate);
  const featured = sorted[0];
  const b2b = sorted.filter((a) => a !== featured && !RETAIL.has(a.slug));
  const retail = sorted.filter((a) => a !== featured && RETAIL.has(a.slug));

  return (
    <>
      <section className="pb-12 pt-12 sm:pt-16 lg:pt-20">
        <Container>
          <h1 className="t-display">Insights</h1>
          <Rule className="mt-6" />
          <p className="t-lede measure mt-6">
            Practical frameworks from Don Knapp&apos;s 20 years of building go-to-market systems: positioning, ICP, sales
            playbooks, pipeline, pricing, and retail strategy for consumer brands.
          </p>

          <article className="mt-12 grid gap-6 border-t-2 border-ink pt-8 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
            <div>
              <p className="t-meta">
                Latest, {fmt(featured.publishedAt)}. {featured.readTime} min read
              </p>
              <h2 className="t-h2 mt-3">
                <Link href={`/insights/${featured.slug}`} className="hover:underline hover:decoration-bronze hover:underline-offset-[6px]">
                  {featured.title}
                </Link>
              </h2>
            </div>
            <div>
              <p className="t-lede">{featured.excerpt}</p>
              <p className="mt-5">
                <Link href={`/insights/${featured.slug}`} className="text-link">
                  Read the article
                </Link>
              </p>
            </div>
          </article>
        </Container>
      </section>

      <section className="py-12 lg:py-16">
        <Container>
          <h2 className="t-h2">B2B go-to-market</h2>
          <div className="mt-8">
            <ArticleList items={b2b} />
          </div>
        </Container>
      </section>

      <section className="bg-tint py-12 lg:py-16">
        <Container>
          <h2 className="t-h2">Consumer brands and retail</h2>
          <div className="mt-8">
            <ArticleList items={retail} />
          </div>
        </Container>
      </section>

      <InsightsNewsletter />
    </>
  );
}
