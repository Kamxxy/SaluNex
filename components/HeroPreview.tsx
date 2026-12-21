import {
  ChevronRight,
  ClipboardCheck,
  HeartPulse,
  MapPin,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";

type MiniFeature = {
  icon: LucideIcon;
  title: string;
  copy: string;
  tone: string;
};

const miniFeatures: MiniFeature[] = [
  {
    icon: ClipboardCheck,
    title: "Health guidance",
    copy: "Understand possible next steps",
    tone: "bg-accent-soft text-accent",
  },
  {
    icon: MapPin,
    title: "Nearby facilities",
    copy: "Explore care in your area",
    tone: "bg-positive-soft text-positive",
  },
  {
    icon: Users,
    title: "Professional support",
    copy: "Discover healthcare practitioners",
    tone: "bg-sand-soft text-sand",
  },
];

export default function HeroPreview() {
  return (
    <div
      role="img"
      className="relative flex w-full max-w-[480px] items-center justify-center py-12 lg:justify-end"
      aria-label="Illustrative preview of the SaluNex patient experience, showing health guidance, nearby facilities and professional support"
    >
      <div className="relative isolate w-full max-w-[390px]">
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 -z-10 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/12 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 -z-10 aspect-square w-[calc(100%+3rem)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#dbe7f3]"
        />
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 -z-10 aspect-square w-[calc(100%+7rem)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#d2e2f1]"
        />

        <div className="relative z-10 rounded-[20px] border border-line bg-surface p-5 shadow-card sm:p-7">
          <div className="flex items-center justify-between gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent">
              <HeartPulse size={22} strokeWidth={2} aria-hidden="true" />
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-positive-soft px-2.5 py-1.5 text-[11px] font-semibold text-positive">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-positive"
              />
              Your health journey
            </span>
          </div>

          <p className="mt-6 font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted">
            A more connected experience
          </p>
          <p className="mt-2 font-display text-[23px] font-bold leading-[1.25] tracking-[-0.03em] text-ink sm:text-[24px]">
            Care begins with knowing where to turn
          </p>

          <div className="my-5 h-px bg-line" />

          <ul className="space-y-1">
            {miniFeatures.map(({ icon: Icon, title, copy, tone }) => (
              <li key={title} className="flex items-center gap-3 px-2 py-2.5">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] ${tone}`}
                >
                  <Icon size={18} strokeWidth={2} aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-semibold leading-5 text-ink">
                    {title}
                  </p>
                  <p className="mt-0.5 text-[11.5px] leading-5 text-muted">
                    {copy}
                  </p>
                </div>
                <ChevronRight
                  size={16}
                  strokeWidth={2}
                  className="shrink-0 text-muted/70"
                  aria-hidden="true"
                />
              </li>
            ))}
          </ul>
        </div>

        <div className="absolute -top-9 right-0 z-20 hidden items-center gap-3 rounded-2xl border border-line bg-surface/95 p-3 shadow-float backdrop-blur sm:flex">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-positive-soft text-positive">
            <ShieldCheck size={18} strokeWidth={2} aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-semibold leading-5 text-ink">
              People-first care
            </p>
            <p className="mt-0.5 text-[10.5px] leading-4 text-muted">
              Clear. Considerate. Connected.
            </p>
          </div>
        </div>

        <div className="absolute -bottom-8 left-0 z-20 hidden items-center gap-3 rounded-2xl border border-line bg-surface/95 p-3 shadow-float backdrop-blur sm:flex">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-accent-soft text-accent">
            <MapPin size={18} strokeWidth={2} aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-semibold leading-5 text-ink">
              Find care around you
            </p>
            <p className="mt-0.5 text-[10.5px] leading-4 text-muted">
              Explore local facilities
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
