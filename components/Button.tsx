import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "primary" | "secondary" | "navy" | "on-navy";

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  className?: string;
};

type ButtonAsButton = CommonProps &
  Omit<ComponentPropsWithoutRef<"button">, "className" | "children"> & {
    href?: undefined;
  };

type ButtonAsLink = CommonProps & {
  href: string;
  onClick?: () => void;
};

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const base =
  "group inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold tracking-[-0.005em] transition-[background-color,border-color,color,box-shadow,transform] duration-300 ease-soft hover:-translate-y-px active:translate-y-0 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 [&>svg:last-child]:shrink-0 [&>svg:last-child]:transition-transform [&>svg:last-child]:duration-300 [&>svg:last-child]:ease-soft hover:[&>svg:last-child]:translate-x-0.5";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_10px_24px_-8px_rgba(33,111,186,0.55)] hover:bg-accent-hover hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_14px_30px_-10px_rgba(33,111,186,0.6)]",
  secondary:
    "border border-line-strong bg-surface/80 text-navy shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] hover:border-accent/40 hover:bg-accent-soft/60 hover:text-accent",
  navy: "bg-navy text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_10px_24px_-10px_rgba(23,54,92,0.5)] hover:bg-navy-raised",
  "on-navy":
    "bg-white text-navy shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_10px_24px_-10px_rgba(0,0,0,0.4)] hover:bg-on-navy",
};

export default function Button({
  children,
  variant = "primary",
  className = "",
  href,
  onClick,
  ...props
}: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${className}`.trim();

  if (href !== undefined) {
    return (
      <Link href={href} onClick={onClick} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
