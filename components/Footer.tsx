import Link from "next/link";
import Image from "next/image";
import { DON_EMAIL, DON_LINKEDIN } from "@/components/ui";

const columns = [
  {
    title: "The work",
    links: [
      { label: "How we work", href: "/how-we-work" },
      { label: "Client results", href: "/results" },
      { label: "Free tools", href: "/tools" },
      { label: "Growth audit", href: "/growth-audit" },
    ],
  },
  {
    title: "Don",
    links: [
      { label: "About Don", href: "/about" },
      { label: "Insights", href: "/insights" },
      { label: "Book a call", href: "/book-a-call" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="on-dark bg-ink-deep text-white/80">
      <div className="mx-auto w-full max-w-[75rem] px-5 pb-10 pt-14 sm:px-8 lg:px-10">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Link href="/" aria-label="Commerce Media Consulting Group, home" className="inline-block">
              <Image src="/brand/cmcg-mark-white.png" alt="" width={99} height={30} className="h-[30px] w-auto" />
            </Link>
            <p className="mt-5 max-w-xs text-[0.9375rem] leading-relaxed text-white/75">
              Commerce Media Consulting Group. Go-to-market advisory for B2B CEOs and CROs, run by Don Knapp.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h2 className="font-sans text-[0.9375rem] font-semibold text-white">{col.title}</h2>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-[0.9375rem] text-white/75 transition-colors hover:text-white hover:underline">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h2 className="font-sans text-[0.9375rem] font-semibold text-white">Contact</h2>
            <ul className="mt-4 space-y-3 text-[0.9375rem]">
              <li>
                <a href={`mailto:${DON_EMAIL}`} className="break-all text-white/75 hover:text-white hover:underline">
                  {DON_EMAIL}
                </a>
              </li>
              <li>
                <a href={DON_LINKEDIN} target="_blank" rel="noopener noreferrer" className="text-white/75 hover:text-white hover:underline">
                  Don on LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-white/15 pt-6 text-sm text-white/55 sm:flex-row sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Commerce Media Consulting Group</p>
          <p>Don Knapp, Managing Partner</p>
        </div>
      </div>
    </footer>
  );
}
