import type { ReactNode } from "react";

type SectionHeadingProps = {
  id?: string;
  label?: string;
  title: ReactNode;
  text?: string;
  centered?: boolean;
  className?: string;
};

export default function SectionHeading({
  id,
  label,
  title,
  text,
  centered = false,
  className = "",
}: SectionHeadingProps) {
  return (
    <div
      className={`max-w-3xl ${centered ? "mx-auto text-center" : ""} ${className}`.trim()}
    >
      {label && (
        <p className="text-sm font-semibold leading-6 text-accent">{label}</p>
      )}
      <h2
        id={id}
        className="mt-3 font-display text-[38px] font-extrabold leading-[1.05] tracking-[-0.045em] text-ink sm:text-[46px] lg:text-[52px]"
      >
        {title}
      </h2>
      {text && (
        <p
          className={`mt-5 text-[17px] leading-8 text-secondary ${
            centered ? "mx-auto max-w-xl" : "max-w-xl"
          }`}
        >
          {text}
        </p>
      )}
    </div>
  );
}
