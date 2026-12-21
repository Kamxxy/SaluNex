import {
  ArrowRight,
  CalendarDays,
  ClipboardList,
  Clock3,
  Info,
  ShieldCheck,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import Button from "./Button";
import PortalLayout from "./PortalLayout";

type Stat = {
  label: string;
  value: string;
  note: string;
  icon: LucideIcon;
  tone: string;
};

type ChecklistItem = {
  title: string;
  detail: string;
  status: string;
};

const stats: Stat[] = [
  {
    label: "Patient connections",
    value: "0",
    note: "Not available in demo",
    icon: Users,
    tone: "bg-accent-soft text-accent",
  },
  {
    label: "Appointments",
    value: "0",
    note: "Feature coming later",
    icon: CalendarDays,
    tone: "bg-positive-soft text-positive",
  },
  {
    label: "Consultation requests",
    value: "0",
    note: "Feature coming later",
    icon: ClipboardList,
    tone: "bg-sand-soft text-sand",
  },
];

const checklist: ChecklistItem[] = [
  {
    title: "Add professional details",
    detail: "Enter your speciality and professional bio",
    status: "To do",
  },
  {
    title: "Submit credentials",
    detail: "Provide documents for verification",
    status: "To do",
  },
  {
    title: "Set availability",
    detail: "Share when you may be available",
    status: "Later",
  },
];

const panelClass = "rounded-2xl border p-5 sm:p-6";

export default function PractitionerDashboard(): ReactNode {
  return (
    <PortalLayout role="practitioner">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow text-accent">Practitioner overview</p>
          <h1 className="mt-2 font-display text-[28px] font-extrabold leading-9 tracking-[-0.04em] text-ink sm:text-[32px] sm:leading-10">
            Welcome, Dr. Olivia
          </h1>
          <p className="mt-1.5 text-[15px] text-secondary">
            Here is an overview of your professional workspace
          </p>
        </div>
        <p className="inline-flex items-center gap-1.5 rounded-full border border-warning/20 bg-warning-soft px-3 py-1.5 text-xs font-semibold text-warning">
          <Clock3 size={14} strokeWidth={2} aria-hidden="true" />
          Verification pending
        </p>
      </div>

      <div className={`mt-6 flex gap-3 border-warning/20 bg-warning-soft/60 ${panelClass}`}>
        <Info
          size={19}
          strokeWidth={2}
          className="mt-0.5 shrink-0 text-warning"
          aria-hidden="true"
        />
        <div>
          <p className="text-sm font-semibold text-ink">
            Demo practitioner account
          </p>
          <p className="mt-1 text-sm leading-6 text-secondary">
            This prototype does not verify professional credentials or enable real
            patient consultations. Practitioner profiles must be reviewed before
            being presented as verified.
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {stats.map(({ icon: Icon, label, value, note, tone }) => (
          <div
            key={label}
            className="rounded-2xl border border-line bg-surface p-5 sm:p-6"
          >
            <span
              className={`flex h-10 w-10 items-center justify-center rounded-[10px] ${tone}`}
            >
              <Icon size={20} strokeWidth={1.9} aria-hidden="true" />
            </span>
            <p className="mt-4 text-sm text-secondary">{label}</p>
            <p className="mt-2 font-display text-[30px] font-extrabold leading-none tracking-[-0.03em] tabular-nums text-ink">
              {value}
            </p>
            <p className="mt-3 text-[13px] leading-5 text-muted">{note}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        <section
          id="profile"
          className={`scroll-mt-24 border-line bg-surface ${panelClass}`}
          aria-labelledby="profile-ready"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2
                id="profile-ready"
                className="font-display text-lg font-bold leading-7 tracking-[-0.02em] text-ink"
              >
                Get your profile ready
              </h2>
              <p className="mt-1 text-sm text-secondary">
                Complete these steps before your profile can be published
              </p>
            </div>
            <UserRound
              size={19}
              strokeWidth={1.9}
              className="mt-1 shrink-0 text-muted"
              aria-hidden="true"
            />
          </div>

          <ol className="mt-4">
            {checklist.map((item, index) => (
              <li
                key={item.title}
                className="flex items-center gap-4 border-t border-line py-4"
              >
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-accent-soft font-mono text-xs tabular-nums text-accent"
                >
                  {index + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold leading-5 text-ink">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-[13px] leading-5 text-secondary">
                    {item.detail}
                  </p>
                </div>
                <span className="shrink-0 font-mono text-xs text-muted">
                  {item.status}
                </span>
              </li>
            ))}
          </ol>
        </section>

        <section
          className={`flex flex-col border-accent/20 bg-[linear-gradient(180deg,#f3f9ff,#eaf3fc)] ${panelClass}`}
          aria-labelledby="trust-title"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-white text-accent shadow-sm">
            <ShieldCheck size={20} strokeWidth={1.9} aria-hidden="true" />
          </span>
          <h3
            id="trust-title"
            className="mt-4 font-display text-base font-bold leading-6 tracking-[-0.02em] text-ink"
          >
            Professional trust matters
          </h3>
          <p className="mt-2 text-sm leading-6 text-secondary">
            Only appropriately reviewed and verified practitioners should be
            listed as verified on SaluNex
          </p>
          <div className="mt-auto pt-5">
            <Button href="#profile" variant="secondary" className="h-10 px-4">
              Profile setup
              <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
            </Button>
          </div>
        </section>
      </div>
    </PortalLayout>
  );
}
