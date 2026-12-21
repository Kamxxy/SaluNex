import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import Logo from "@/components/Logo";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-page px-6 text-center">
      <Logo />
      <p className="mt-8 font-mono text-xs text-muted">404</p>
      <h1 className="mt-2 font-display text-[30px] font-extrabold tracking-[-0.04em] text-ink">
        Page not found
      </h1>
      <p className="mt-2 max-w-sm text-[15px] leading-6 text-secondary">
        The page you are looking for does not exist
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex h-10 items-center gap-2 rounded-[10px] border border-line-strong bg-surface px-4 text-sm font-semibold text-navy transition-colors duration-150 ease-soft hover:border-accent/50 hover:bg-accent-soft/50 hover:text-accent"
      >
        <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
        Back to home
      </Link>
    </main>
  );
}
