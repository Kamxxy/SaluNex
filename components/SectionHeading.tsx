import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  text?: string;
  centered?: boolean;
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  text,
  centered = false,
  className = "",
}: SectionHeadingProps) {
  return (
    <div
      className={`max-w-2xl ${centered ? "mx-auto text-center" : ""} ${className}`.trim()}
    >
      {eyebrow && (
        <p className={`eyebrow text-accent ${centered ? "" : "text-left"}`}>
          {eyebrow}
        </p>
      )}
      <h2 className="mt-3 font-display text-[34px] font-extrabold leading-[1.1] tracking-[-0.04em] text-ink sm:text-[40px]">
        {title}
      </h2>
      {text && (
        <p
          className={`mt-4 text-[16px] leading-7 text-secondary ${
            centered ? "mx-auto max-w-xl" : "max-w-xl"
          }`}
        >
          {text}
        </p>
      )}
    </div>
  );
}
