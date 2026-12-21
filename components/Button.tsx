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
};

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const base =
  "inline-flex h-11 items-center justify-center gap-2 rounded-[10px] px-5 text-sm font-semibold transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-soft active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-white shadow-[0_8px_18px_rgba(33,111,186,0.22)] hover:bg-accent-hover hover:shadow-[0_10px_24px_rgba(33,111,186,0.26)]",
  secondary:
    "border border-line-strong bg-surface text-navy hover:border-accent/50 hover:bg-accent-soft/50 hover:text-accent",
  navy: "bg-navy text-white shadow-[0_8px_18px_rgba(23,54,92,0.16)] hover:bg-navy-raised",
  "on-navy": "bg-white text-navy hover:bg-on-navy",
};

export default function Button({
  children,
  variant = "primary",
  className = "",
  href,
  ...props
}: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${className}`.trim();

  if (href !== undefined) {
    return (
      <Link href={href} className={classes}>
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
