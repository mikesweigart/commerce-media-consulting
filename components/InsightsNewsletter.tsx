import { DON_EMAIL } from "@/components/ui";

/**
 * There is no mailing list service behind the site, so this asks the reader to email Don,
 * which is what actually happens. (The old form said "it's on its way, check your inbox"
 * while only opening the visitor's own mail app.)
 */
export default function InsightsNewsletter() {
  const href = `mailto:${DON_EMAIL}?subject=${encodeURIComponent("Please add me to the Insights list")}&body=${encodeURIComponent(
    "Hi Don,\n\nPlease send me new Insights articles when they go up.\n\nThanks,",
  )}`;
  return (
    <section className="on-dark bg-ink-deep py-14 text-white/85 lg:py-16">
      <div className="mx-auto grid w-full max-w-[75rem] gap-8 px-5 sm:px-8 md:grid-cols-[1.5fr_1fr] md:items-center lg:px-10">
        <div>
          <h2 className="t-h2 !text-white">Get new articles by email</h2>
          <p className="mt-3 max-w-xl text-white/80">
            Send Don a note and he&apos;ll add you to the list for new articles. One email, no sign-up form, and you can
            ask to come off it any time.
          </p>
        </div>
        <div className="md:justify-self-end">
          <a href={href} className="btn btn-light">
            Email Don to join the list
          </a>
        </div>
      </div>
    </section>
  );
}
