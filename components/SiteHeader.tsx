"use client";

import { ArrowRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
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
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink focus:shadow-soft"
      >
        Skip to content
      </a>

      <div className="relative mx-auto flex h-[72px] w-full max-w-[1200px] items-center justify-between gap-6 px-6 md:px-8">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-0.5 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-secondary transition-colors duration-150 ease-soft hover:bg-accent-soft/60 hover:text-accent"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <Link
            href="/patient/login"
            className="rounded-md text-sm font-medium text-secondary transition-colors duration-150 ease-soft hover:text-accent"
          >
            Sign in
          </Link>
          <Button href="/patient/register" className="h-10 px-4">
            Get started
            <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
          </Button>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-lg text-navy transition-colors duration-150 ease-soft hover:bg-accent-soft md:hidden"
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

        {menuOpen && (
          <div
            id="mobile-nav"
            className="absolute inset-x-0 top-full border-b border-line bg-surface px-6 pb-6 pt-2 shadow-soft md:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="border-b border-line py-3.5 text-[15px] font-medium text-ink"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-5 flex flex-col gap-3">
              <Button href="/patient/register" className="w-full">
                Get started
                <ArrowRight size={17} strokeWidth={2} aria-hidden="true" />
              </Button>
              <Link
                href="/patient/login"
                onClick={closeMenu}
                className="py-1 text-center text-sm font-semibold text-accent"
              >
                Patient sign in
              </Link>
              <Link
                href="/practitioner/login"
                onClick={closeMenu}
                className="py-1 text-center text-sm font-semibold text-accent"
              >
                Practitioner sign in
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
