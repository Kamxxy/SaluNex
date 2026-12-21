"use client";

import { ArrowRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Button from "./Button";
import Logo from "./Logo";

const navItems = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About us" },
  { href: "#resources", label: "Health resources" },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const main = document.getElementById("main-content");
    const footer = document.querySelector("footer");

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
        return;
      }

      if (event.key !== "Tab") return;

      const panelFocusables = Array.from(
        panelRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])',
        ) ?? [],
      );
      const focusables = toggleRef.current
        ? [toggleRef.current, ...panelFocusables]
        : panelFocusables;
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    }

    function handleBreakpointChange(event: MediaQueryListEvent) {
      if (event.matches) setMenuOpen(false);
    }

    document.body.style.overflow = "hidden";
    main?.setAttribute("inert", "");
    footer?.setAttribute("inert", "");
    window.addEventListener("keydown", handleKeyDown);
    desktopQuery.addEventListener("change", handleBreakpointChange);

    const firstLink = panelRef.current?.querySelector<HTMLElement>("a, button");
    firstLink?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
      window.removeEventListener("keydown", handleKeyDown);
      desktopQuery.removeEventListener("change", handleBreakpointChange);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line/80 bg-surface/85 backdrop-blur-xl">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-surface focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-ink focus:shadow-card"
        >
          Skip to content
        </a>

        <div className="mx-auto flex h-[72px] w-full max-w-[1240px] items-center justify-between gap-6 px-6 md:px-8">
          <Logo />

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative inline-flex h-10 items-center rounded-full px-3.5 text-sm font-medium text-secondary transition-colors duration-200 ease-soft hover:text-accent focus-visible:text-accent"
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-3.5 bottom-1.5 h-px origin-left scale-x-0 bg-accent transition-transform duration-300 ease-soft group-hover:scale-x-100"
                />
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <Link
              href="/patient/login"
              className="inline-flex h-10 items-center rounded-full px-3 text-sm font-medium text-secondary transition-colors duration-200 ease-soft hover:text-accent"
            >
              Sign in
            </Link>
            <Button href="/patient/register" className="h-10 px-5">
              Get started
              <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
            </Button>
          </div>

          <button
            ref={toggleRef}
            type="button"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-line bg-surface/80 text-navy transition-[background-color,border-color,color] duration-200 ease-soft hover:border-accent/30 hover:bg-accent-soft hover:text-accent lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
          >
            {menuOpen ? (
              <X size={21} strokeWidth={2} aria-hidden="true" />
            ) : (
              <Menu size={21} strokeWidth={2} aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {menuOpen && (
        <div
          id="mobile-nav"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="menu-enter fixed inset-x-0 bottom-0 top-[72px] z-30 overflow-y-auto bg-surface px-6 pb-8 pt-3 md:px-8 lg:hidden"
        >
          <nav
            aria-label="Mobile"
            className="mx-auto flex max-w-[1240px] flex-col"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="group flex items-center justify-between border-b border-line py-4 font-display text-[22px] font-bold tracking-[-0.03em] text-ink transition-colors duration-200 ease-soft hover:text-accent"
              >
                {item.label}
                <ArrowRight
                  size={18}
                  strokeWidth={2}
                  aria-hidden="true"
                  className="text-muted transition-[color,transform] duration-300 ease-soft group-hover:translate-x-1 group-hover:text-accent"
                />
              </a>
            ))}
          </nav>

          <div className="mx-auto mt-7 flex max-w-[1240px] flex-col gap-3">
            <Button
              href="/patient/register"
              onClick={closeMenu}
              className="h-12 w-full text-[15px]"
            >
              Get started
              <ArrowRight size={17} strokeWidth={2} aria-hidden="true" />
            </Button>
            <div className="mt-1 flex flex-col">
              <Link
                href="/patient/login"
                onClick={closeMenu}
                className="inline-flex h-12 items-center justify-center rounded-full text-sm font-semibold text-accent transition-colors duration-200 ease-soft hover:text-accent-hover"
              >
                Patient sign in
              </Link>
              <Link
                href="/practitioner/login"
                onClick={closeMenu}
                className="inline-flex h-12 items-center justify-center rounded-full text-sm font-semibold text-accent transition-colors duration-200 ease-soft hover:text-accent-hover"
              >
                Practitioner sign in
              </Link>
            </div>
            <p className="mt-2 text-center text-xs leading-5 text-muted">
              Prototype preview: accounts are simulated.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
