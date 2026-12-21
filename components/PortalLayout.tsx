"use client";

import {
  Bell,
  CalendarDays,
  ClipboardList,
  Clock,
  LayoutDashboard,
  LogOut,
  MapPin,
  Menu,
  MessageCircle,
  Settings,
  Stethoscope,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import Logo from "./Logo";

type PortalRole = "patient" | "practitioner";

type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
};

type PortalLayoutProps = {
  role: PortalRole;
  children: ReactNode;
};

const patientLinks: NavItem[] = [
  { href: "/patient/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "#assessment", label: "Symptom assessment", icon: ClipboardList },
  { href: "#hospitals", label: "Find hospitals", icon: MapPin },
  { href: "#practitioners", label: "Practitioners", icon: Stethoscope },
  { href: "#appointments", label: "Appointments", icon: CalendarDays },
  { href: "#messages", label: "Messages", icon: MessageCircle },
];

const practitionerLinks: NavItem[] = [
  { href: "/practitioner/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "#requests", label: "Consultation requests", icon: ClipboardList },
  { href: "#appointments", label: "Appointments", icon: CalendarDays },
  { href: "#patients", label: "Patients", icon: Users },
  { href: "#availability", label: "Availability", icon: Clock },
  { href: "#profile", label: "Professional profile", icon: UserRound },
];

const rowBase =
  "flex h-10 items-center gap-3 rounded-[10px] border px-3 text-sm font-medium transition-colors duration-150 ease-soft";
const rowInactive =
  "border-transparent text-secondary hover:bg-accent-soft/60 hover:text-accent";
const rowActive =
  "border-accent/20 bg-accent-soft text-accent";

export default function PortalLayout({ role, children }: PortalLayoutProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const practitioner = role === "practitioner";
  const links = practitioner ? practitionerLinks : patientLinks;
  const initials = practitioner ? "DO" : "KA";
  const userName = practitioner ? "Dr. Olivia" : "Kamal A.";
  const userRole = practitioner ? "Practitioner" : "Patient account";

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  const navLink = (item: NavItem) => {
    const Icon = item.icon;
    const isInternal = item.href.startsWith("/");
    const isActive = isInternal && pathname === item.href;
    const className = `${rowBase} ${isActive ? rowActive : rowInactive}`;

    if (isInternal) {
      return (
        <Link
          key={item.label}
          href={item.href}
          aria-current={isActive ? "page" : undefined}
          className={className}
          onClick={() => setOpen(false)}
        >
          <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
          {item.label}
        </Link>
      );
    }

    return (
      <a
        key={item.label}
        href={item.href}
        className={className}
        onClick={() => setOpen(false)}
      >
        <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
        {item.label}
      </a>
    );
  };

  return (
    <div className="min-h-dvh bg-page">
      <a
        href="#portal-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink focus:shadow-soft"
      >
        Skip to content
      </a>

      <aside
        id="portal-sidebar"
        className={`fixed inset-y-0 left-0 z-40 flex w-[260px] flex-col border-r border-line bg-surface px-4 py-6 transition-transform duration-200 ease-soft lg:translate-x-0 ${
          open
            ? "translate-x-0 shadow-[8px_0_24px_rgba(23,54,92,0.1)]"
            : "-translate-x-full"
        }`}
      >
        <div className="px-2 pb-9">
          <Logo />
        </div>

        <p className="px-3 pb-3 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-muted">
          Workspace
        </p>
        <nav aria-label="Workspace" className="flex flex-col gap-1">
          {links.map(navLink)}
        </nav>

        <div className="mt-auto">
          <div className="flex flex-col gap-1">
            <a href="#settings" className={`${rowBase} ${rowInactive}`}>
              <Settings size={18} strokeWidth={1.75} aria-hidden="true" />
              Settings
            </a>
            <Link href="/" className={`${rowBase} ${rowInactive}`}>
              <LogOut size={18} strokeWidth={1.75} aria-hidden="true" />
              Sign out
            </Link>
          </div>

          <div className="mt-4 flex items-center gap-3 border-t border-line px-2 pt-4">
            <span
              aria-hidden="true"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-soft text-xs font-semibold text-accent"
            >
              {initials}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-ink">
                {userName}
              </p>
              <p className="truncate text-xs text-muted">{userRole}</p>
            </div>
          </div>
        </div>
      </aside>

      {open && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-30 bg-navy/40 lg:hidden"
        />
      )}

      <div className="lg:pl-[260px]">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-line bg-surface/95 px-4 backdrop-blur sm:px-6 lg:px-8">
          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-secondary transition-colors duration-150 ease-soft hover:bg-accent-soft hover:text-accent lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open navigation"
            aria-controls="portal-sidebar"
            aria-expanded={open}
          >
            <Menu size={20} strokeWidth={1.75} aria-hidden="true" />
          </button>

          <p className="text-sm text-secondary">
            {practitioner ? "Practitioner workspace" : "Patient workspace"}
          </p>

          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              aria-label="Notifications"
              className="flex h-9 w-9 items-center justify-center rounded-lg text-secondary transition-colors duration-150 ease-soft hover:bg-accent-soft hover:text-accent"
            >
              <Bell size={18} strokeWidth={1.75} aria-hidden="true" />
            </button>
            <span
              aria-hidden="true"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-soft text-xs font-semibold text-accent"
            >
              {initials}
            </span>
          </div>
        </header>

        <main
          id="portal-content"
          className="mx-auto w-full max-w-[1200px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10"
        >
          {children}
        </main>
      </div>
    </div>
  );
}
