import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Container, ButtonLink } from "@/components/ui";
import { articles, getArticleBySlug, getRelatedArticles } from "@/data/insights";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: article.title,
    description: article.excerpt,
    keywords: article.tags,
    alternates: { canonical: `/insights/${slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      url: `/insights/${slug}`,
      publishedTime: article.publishedAt,
      authors: ["Don Knapp"],
      tags: article.tags,
    },
  };
}

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const related = getRelatedArticles(slug, 3);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    articleSection: article.category,
    keywords: article.tags.join(", "),
    wordCount: article.content.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length,
    author: {
      "@type": "Person",
      name: "Don Knapp",
      jobTitle: "Managing Partner",
      url: "https://www.cmcgco.com/about",
    },
    publisher: {
      "@type": "Organization",
      name: "Commerce Media Consulting Group",
      url: "https://www.cmcgco.com",
    },
    mainEntityOfPage: `https://www.cmcgco.com/insights/${slug}`,
  };

  const faqSchema =
    article.faqs && article.faqs.length
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: article.faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }
      : null;

  const published = new Date(article.publishedAt + "T12:00:00Z").toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}

      <section className="pb-10 pt-10 sm:pt-14">
        <Container>
          <nav aria-label="Breadcrumb" className="t-small">
            <Link href="/insights" className="inline-block py-1 underline underline-offset-4 hover:text-ink">
              Insights
            </Link>
            <span aria-hidden="true" className="px-2">/</span>
            <span>{article.category}</span>
          </nav>
          <div className="mt-8 max-w-[46rem]">
            <h1 className="font-heading text-[2rem] leading-[1.12] text-ink sm:text-[2.625rem]" style={{ fontVariationSettings: '"opsz" 60' }}>
              {article.title}
            </h1>
            <p className="t-lede mt-5">{article.excerpt}</p>
            <div className="mt-7 flex items-center gap-3 border-t border-rule pt-5">
              <Image src="/knapppicture.png" alt="" width={44} height={39} className="h-11 w-11 rounded-full object-cover object-top" />
              <p className="t-small">
                By <Link href="/about" className="font-semibold text-ink hover:underline">Don Knapp</Link>, Managing Partner
                <br />
                {published}. {article.readTime} min read
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-16 lg:pb-24">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[minmax(0,46rem)_1fr] lg:gap-20">
            <div>
              <article
                className="prose prose-lg max-w-none prose-headings:text-ink prose-p:leading-[1.7] prose-li:my-1"
                dangerouslySetInnerHTML={{ __html: article.content }}
              />

              {article.faqs && article.faqs.length > 0 && (
                <div className="mt-14 border-t border-rule pt-10">
                  <h2 className="t-h2">Questions this article answers</h2>
                  <dl className="mt-6 divide-y divide-rule">
                    {article.faqs.map((faq) => (
                      <div key={faq.q} className="py-5">
                        <dt className="t-h4 text-[1.125rem]">{faq.q}</dt>
                        <dd className="mt-2">{faq.a}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              <div className="mt-14 bg-tint px-6 py-8 sm:px-8">
                <h2 className="t-h3">Want to apply this to your business?</h2>
                <p className="mt-3">
                  On a 30-minute call Don will map your go-to-market onto the Revenue Architecture and tell you what to
                  fix first. It&apos;s free.
                </p>
                <div className="mt-6">
                  <ButtonLink href="/book-a-call">Book a 30-minute call</ButtonLink>
                </div>
              </div>
            </div>

            <aside className="hidden lg:block">
              <div className="sticky top-28 space-y-8 border-t border-rule pt-6">
                <div>
                  <p className="font-semibold text-ink">About the author</p>
                  <p className="t-small mt-2">
                    Don Knapp spent more than 20 years as a VP of Sales, CMO and CRO. He now advises CEOs and CROs at
                    B2B companies between $2M and $40M in revenue.
                  </p>
                  <p className="mt-3 text-[0.9375rem]">
                    <Link href="/about" className="text-link">More about Don</Link>
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-ink">Topics</p>
                  <p className="t-small mt-2">{article.tags.join(", ")}</p>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {related.length > 0 && (
        <section className="border-t border-rule bg-tint py-12 lg:py-16">
          <Container>
            <h2 className="t-h2">Related reading</h2>
            <ul className="mt-8 grid gap-x-12 gap-y-8 md:grid-cols-3">
              {related.map((a) => (
                <li key={a.slug} className="border-t border-rule pt-4">
                  <p className="t-meta">{a.category}, {a.readTime} min read</p>
                  <h3 className="t-h4 mt-2 text-[1.125rem]">
                    <Link href={`/insights/${a.slug}`} className="hover:underline hover:decoration-bronze hover:underline-offset-4">
                      {a.title}
                    </Link>
                  </h3>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}
    </>
  );
}
