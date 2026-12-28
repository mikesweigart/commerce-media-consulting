import Link from "next/link";
import type { ReactNode } from "react";

/** Page width and side padding. Every section uses this so edges line up down the page. */
export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[75rem] px-5 sm:px-8 lg:px-10 ${className}`}>{children}</div>;
}

/** The one primary action in a section. */
export function ButtonLink({
  href,
  children,
  light = false,
  small = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  light?: boolean;
  small?: boolean;
  className?: string;
}) {
  const cls = `btn ${light ? "btn-light" : ""} ${small ? "btn-small" : ""} ${className}`;
  if (href.startsWith("mailto:") || href.startsWith("http")) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

/** Secondary action: an underlined text link. */
export function TextLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  if (href.startsWith("mailto:") || href.startsWith("http")) {
    return (
      <a href={href} className={`text-link ${className}`}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={`text-link ${className}`}>
      {children}
    </Link>
  );
}

/** Short bronze rule. Used once per page at most, under a page title, to tie back to the logo. */
export function Rule({ className = "" }: { className?: string }) {
  return <span aria-hidden="true" className={`block h-[2px] w-12 bg-bronze ${className}`} />;
}

export const DON_EMAIL = "don.knapp.cmcg@gmail.com";
export const DON_LINKEDIN = "https://www.linkedin.com/in/don-knapp-2037504/";
export const DON_CALENDLY = "https://calendly.com/don-knapp-cmcg/30min";
