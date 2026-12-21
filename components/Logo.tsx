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
      className="inline-flex items-center gap-2.5 rounded-lg"
    >
      <span
        className={`flex shrink-0 items-center justify-center rounded-xl ${
          compact ? "h-9 w-9" : "h-10 w-10"
        } ${
          light
            ? "bg-white/10 text-white ring-1 ring-white/20"
            : "bg-[linear-gradient(145deg,#2f86d6,#1d63ad)] text-white shadow-[0_5px_14px_rgba(33,111,186,0.28)]"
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
          className={`font-display text-[22px] font-extrabold leading-none tracking-[-0.035em] ${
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
