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
      className="relative mx-auto flex w-full max-w-[520px] items-center justify-center py-6 sm:py-10 lg:justify-end"
      aria-label="Illustrative preview of the SaluNex patient experience, showing health guidance, nearby facilities and professional support"
    >
      <div className="relative isolate w-full max-w-[404px]">
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 -z-20 h-[86%] w-[86%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(33,111,186,0.22)_0%,rgba(33,111,186,0)_70%)] blur-2xl"
        />
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 -z-10 aspect-square w-[calc(100%+3.5rem)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#c9dbed] lg:w-[calc(100%+3.5rem)] xl:w-[calc(100%+5.5rem)]"
        />
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 -z-10 aspect-square w-[calc(100%+1rem)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#d8e6f3] xl:w-[calc(100%+2.5rem)]"
        />

        <div className="relative z-10 rounded-[30px] border border-white/80 bg-white/60 p-1.5 shadow-[0_34px_80px_-30px_rgba(23,54,92,0.34)] ring-1 ring-[#d5e3f0]">
          <div className="rounded-[24px] border border-line bg-surface p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-soft text-accent ring-1 ring-inset ring-accent/10">
                <HeartPulse size={22} strokeWidth={2} aria-hidden="true" />
              </span>
              <span className="rounded-full border border-positive/15 bg-positive-soft px-3 py-1.5 text-[11px] font-semibold leading-none text-positive">
                Your health journey
              </span>
            </div>

            <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              A more connected experience
            </p>
            <p className="mt-2 font-display text-[23px] font-bold leading-[1.22] tracking-[-0.035em] text-ink sm:text-[24px]">
              Care begins with knowing where to turn
            </p>

            <div className="my-5 h-px bg-line" />

            <ul className="space-y-1">
              {miniFeatures.map(({ icon: Icon, title, copy, tone }) => (
                <li key={title} className="flex items-center gap-3 px-2 py-2.5">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 ring-inset ring-black/[0.03] ${tone}`}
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
                    className="shrink-0 text-muted/80"
                    aria-hidden="true"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="absolute -top-7 right-2 z-20 hidden items-center gap-3 rounded-2xl border border-line/80 bg-white/95 p-3 pr-4 shadow-float ring-1 ring-white/70 sm:flex xl:-right-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-positive-soft text-positive">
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

        <div className="absolute -bottom-7 left-2 z-20 hidden items-center gap-3 rounded-2xl border border-line/80 bg-white/95 p-3 pr-4 shadow-float ring-1 ring-white/70 sm:flex xl:-left-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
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
