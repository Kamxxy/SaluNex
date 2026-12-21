import { HeartPulse } from "lucide-react";
import Link from "next/link";

type LogoProps = {
  light?: boolean;
  compact?: boolean;
};

export default function Logo({ light = false, compact = false }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="SaluNex home"
      className={`group inline-flex items-center gap-2.5 rounded-xl ${
        light ? "focus-visible:outline-white" : ""
      }`.trim()}
    >
      <span
        className={`flex shrink-0 items-center justify-center rounded-[13px] transition-transform duration-300 ease-soft group-hover:-translate-y-0.5 ${
          compact ? "h-9 w-9" : "h-10 w-10"
        } ${
          light
            ? "bg-white/10 text-white ring-1 ring-white/20"
            : "bg-[linear-gradient(145deg,#2f84d3_0%,#1c5fa5_100%)] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_8px_18px_-8px_rgba(33,111,186,0.65)]"
        }`}
      >
        <HeartPulse
          aria-hidden="true"
          size={compact ? 20 : 22}
          strokeWidth={2}
        />
      </span>
      {!compact && (
        <span
          className={`font-display text-[22px] font-extrabold leading-none tracking-[-0.04em] ${
            light ? "text-on-navy" : "text-ink"
          }`}
        >
          Salu
          <span className={light ? "text-accent-on-dark" : "text-accent"}>
            Nex
          </span>
        </span>
      )}
    </Link>
  );
}
