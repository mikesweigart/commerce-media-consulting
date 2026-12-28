"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/how-we-work", label: "How we work" },
  { href: "/results", label: "Results" },
  { href: "/about", label: "About Don" },
  { href: "/insights", label: "Insights" },
  { href: "/tools", label: "Free tools" },
];

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(href + "/");
}

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  // Close the menu when the page changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Escape closes the menu and puts focus back on the button.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    // A tap or click anywhere outside the header closes the menu.
    const onPointer = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <header ref={headerRef} className="sticky top-0 z-50 border-b border-rule bg-white">
      <nav aria-label="Main" className="mx-auto flex h-[72px] w-full max-w-[75rem] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        <Link href="/" className="flex items-center gap-3" aria-label="Commerce Media Consulting Group, home">
          <Image src="/brand/cmcg-mark-navy.png" alt="" width={86} height={26} priority className="h-[26px] w-auto" />
          <span className="hidden border-l border-rule pl-3 text-[0.8125rem] font-medium leading-tight text-ink sm:block">
            Commerce Media
            <br />
            Consulting Group
          </span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          <ul className="flex items-center gap-7">
            {navLinks.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`text-[0.9375rem] font-medium underline-offset-[6px] transition-colors hover:text-ink hover:underline ${
                      active ? "text-ink underline decoration-bronze decoration-2" : "text-body"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link href="/book-a-call" className="btn btn-small">
            Book a call
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <Link href="/book-a-call" className="btn btn-small min-h-11 px-3.5">
            Book a call
          </Link>
          <button
            ref={buttonRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex h-11 min-w-[4.5rem] items-center justify-center rounded-[3px] border border-rule px-3 text-[0.9375rem] font-medium text-ink"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-rule bg-white lg:hidden">
          <ul className="mx-auto w-full max-w-[75rem] px-5 py-2 sm:px-8">
            {navLinks.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <li key={link.href} className="border-b border-rule last:border-b-0">
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`block py-4 text-lg ${active ? "font-semibold text-ink" : "text-body"}`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
