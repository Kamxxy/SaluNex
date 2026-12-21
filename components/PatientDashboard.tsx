import {
  ArrowRight,
  CalendarDays,
  ClipboardList,
  Clock3,
  HeartPulse,
  Info,
  MapPin,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import Button from "./Button";
import PortalLayout from "./PortalLayout";

type Shortcut = {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
  tone: string;
};

const shortcuts: Shortcut[] = [
  {
    icon: ClipboardList,
    title: "Symptom assessment",
    description: "Explore possible next steps",
    href: "#assessment",
    tone: "bg-accent-soft text-accent",
  },
  {
    icon: MapPin,
    title: "Find hospitals",
    description: "Explore facilities near you",
    href: "#hospitals",
    tone: "bg-positive-soft text-positive",
  },
  {
    icon: Stethoscope,
    title: "Find a practitioner",
    description: "Discover healthcare professionals",
    href: "#practitioners",
    tone: "bg-sand-soft text-sand",
  },
  {
    icon: CalendarDays,
    title: "Appointments",
    description: "Manage your care visits",
    href: "#appointments",
    tone: "bg-raised text-navy",
  },
];

const panelClass = "rounded-2xl border p-5 sm:p-6";

export default function PatientDashboard(): ReactNode {
  return (
    <PortalLayout role="patient">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow text-accent">Patient overview</p>
          <h1 className="mt-2 font-display text-[28px] font-extrabold leading-9 tracking-[-0.04em] text-ink sm:text-[32px] sm:leading-10">
            Good morning, Kamal
          </h1>
          <p className="mt-1.5 text-[15px] text-secondary">
            What would you like help with today?
          </p>
        </div>
        <p className="rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-medium text-secondary">
          Sample patient account
        </p>
      </div>

      <div className={`mt-6 flex gap-3 border-accent/20 bg-accent-soft/60 ${panelClass}`}>
        <Info
          size={19}
          strokeWidth={2}
          className="mt-0.5 shrink-0 text-accent"
          aria-hidden="true"
        />
        <div>
          <p className="text-sm font-semibold text-ink">A helpful reminder</p>
          <p className="mt-1 text-sm leading-6 text-secondary">
            SaluNex provides general health information, not a medical diagnosis.
            If you think you may be experiencing an emergency, seek urgent
            medical care immediately.
          </p>
        </div>
      </div>

      <section className="mt-8" aria-labelledby="quick-actions">
        <h2
          id="quick-actions"
          className="font-display text-xl font-bold leading-7 tracking-[-0.02em] text-ink"
        >
          Quick actions
        </h2>
        <p className="mt-1 text-sm text-secondary">
          Choose where you would like to start
        </p>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {shortcuts.map(({ icon: Icon, title, description, href, tone }) => (
            <a
              key={title}
              href={href}
              className="group relative flex min-h-[160px] flex-col rounded-2xl border border-line bg-surface p-5 transition-[border-color,box-shadow] duration-200 ease-soft hover:border-accent/25 hover:shadow-soft"
            >
              <span
                className={`flex h-10 w-10 items-center justify-center rounded-[10px] ${tone}`}
              >
                <Icon size={20} strokeWidth={1.9} aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-[15px] font-bold leading-6 tracking-[-0.01em] text-ink">
                {title}
              </h3>
              <p className="mt-1 max-w-[190px] text-[13px] leading-5 text-secondary">
                {description}
              </p>
              <ArrowRight
                size={16}
                strokeWidth={2}
                className="absolute bottom-5 right-5 text-muted transition-colors duration-150 ease-soft group-hover:text-accent"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      </section>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        <section
          className={`border-line bg-surface ${panelClass}`}
          aria-labelledby="recent-activity"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2
                id="recent-activity"
                className="font-display text-lg font-bold leading-7 tracking-[-0.02em] text-ink"
              >
                Recent activity
              </h2>
              <p className="mt-1 text-sm text-secondary">
                Your recent SaluNex activity will appear here
              </p>
            </div>
            <Clock3
              size={19}
              strokeWidth={1.9}
              className="mt-1 shrink-0 text-muted"
              aria-hidden="true"
            />
          </div>

          <div className="flex min-h-[184px] flex-col items-center justify-center py-6 text-center">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent-soft text-accent">
              <HeartPulse size={22} strokeWidth={1.9} aria-hidden="true" />
            </span>
            <p className="mt-3 text-sm font-semibold text-ink">No activity yet</p>
            <p className="mt-1 max-w-[260px] text-[13px] leading-5 text-secondary">
              When you use SaluNex tools, your recent activity will be shown here
            </p>
          </div>
        </section>

        <section
          className={`flex flex-col border-accent/20 bg-[linear-gradient(180deg,#f3f9ff,#eaf3fc)] ${panelClass}`}
          aria-labelledby="guidance-title"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-white text-accent shadow-sm">
            <HeartPulse size={20} strokeWidth={1.9} aria-hidden="true" />
          </span>
          <h3
            id="guidance-title"
            className="mt-4 font-display text-base font-bold leading-6 tracking-[-0.02em] text-ink"
          >
            Need help finding care?
          </h3>
          <p className="mt-2 text-sm leading-6 text-secondary">
            Start by exploring healthcare facilities or learning more about the
            services available
          </p>
          <div className="mt-auto pt-5">
            <Button href="#hospitals" variant="secondary" className="h-10 px-4">
              Explore care options
              <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
            </Button>
          </div>
        </section>
      </div>
    </PortalLayout>
  );
}
