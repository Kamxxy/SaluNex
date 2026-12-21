import {
  ArrowRight,
  ClipboardCheck,
  HeartPulse,
  MapPin,
  Search,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import Link from "next/link";
import Button from "@/components/Button";
import HeroPreview from "@/components/HeroPreview";
import SectionHeading from "@/components/SectionHeading";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

const features = [
  {
    icon: ClipboardCheck,
    title: "Understand your symptoms",
    text: "Use a guided symptom assessment to learn what steps may be appropriate. It is not a medical diagnosis.",
    tone: "bg-accent-soft text-accent",
  },
  {
    icon: MapPin,
    title: "Find nearby care",
    text: "Explore healthcare facilities and discover care options in your area",
    tone: "bg-positive-soft text-positive",
  },
  {
    icon: Stethoscope,
    title: "Connect with practitioners",
    text: "Find healthcare professionals and learn how to access their services",
    tone: "bg-sand-soft text-sand",
  },
];

const steps = [
  {
    number: "01",
    title: "Tell us what you need",
    text: "Start with a symptom assessment or search for a healthcare facility",
  },
  {
    number: "02",
    title: "Explore your options",
    text: "Review helpful information and relevant care options",
  },
  {
    number: "03",
    title: "Take your next step",
    text: "Use the information to decide how to seek appropriate care",
  },
];

export default function HomePage() {
  return (
    <div className="bg-surface">
      <SiteHeader />

      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        {/* Hero */}
        <section className="hero-surface relative isolate overflow-hidden border-b border-line/80">
          <div
            aria-hidden="true"
            className="hero-grid pointer-events-none absolute inset-0"
          />

          <div className="relative mx-auto grid w-full max-w-[1240px] items-center gap-10 px-6 pb-14 pt-12 sm:px-8 md:pt-16 lg:grid-cols-12 lg:gap-6 lg:pb-20 lg:pt-20">
            <div className="relative z-10 lg:col-span-7">
              <p className="hero-enter eyebrow inline-flex items-center gap-2.5 text-accent">
                <span aria-hidden="true" className="h-px w-6 bg-accent/45" />
                Healthcare, more connected
              </p>
              <h1 className="hero-enter mt-5 max-w-[680px] font-display text-[42px] font-extrabold leading-[1.04] tracking-[-0.045em] text-ink [animation-delay:80ms] sm:text-[48px] md:text-[54px] lg:text-[48px] xl:text-[58px]">
                Better health starts with{" "}
                <span className="block text-accent">
                  the right connection
                </span>
              </h1>
              <p className="hero-enter mt-6 max-w-[500px] text-[16px] leading-7 text-secondary [animation-delay:160ms] sm:text-[17px] sm:leading-8">
                Find helpful health information, explore nearby healthcare
                facilities, and connect with healthcare professionals, all in
                one place
              </p>
              <div className="hero-enter mt-8 flex flex-col gap-3 [animation-delay:240ms] sm:flex-row sm:items-center">
                <Button
                  href="/patient/register"
                  className="h-12 w-full px-6 text-[15px] sm:w-auto"
                >
                  Get started
                  <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
                </Button>
                <Button
                  href="/practitioner/register"
                  variant="secondary"
                  className="h-12 w-full px-6 text-[15px] sm:w-auto"
                >
                  Join as a practitioner
                </Button>
              </div>
            </div>

            <div className="hero-enter relative z-0 flex items-center justify-center [animation-delay:180ms] lg:col-span-5 lg:justify-end">
              <HeroPreview />
            </div>
          </div>

          <div className="relative border-t border-line/80 bg-white/55">
            <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-3 px-6 py-4 sm:px-8 md:flex-row md:items-center md:justify-between">
              <p className="flex items-center gap-2.5 text-[13px] leading-5 text-muted">
                <ShieldCheck
                  size={17}
                  strokeWidth={2}
                  className="shrink-0 text-positive"
                  aria-hidden="true"
                />
                Designed around clarity, privacy and informed care
              </p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                <span>Health information</span>
                <span
                  aria-hidden="true"
                  className="h-3 w-px bg-line-strong"
                />
                <span>Care discovery</span>
                <span
                  aria-hidden="true"
                  className="h-3 w-px bg-line-strong"
                />
                <span>Professional connections</span>
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section
          id="services"
          aria-labelledby="services-title"
          className="bg-surface py-24 md:py-32 lg:py-36"
        >
          <div className="mx-auto w-full max-w-[1240px] px-6 md:px-8">
            <SectionHeading
              id="services-title"
              className="reveal-up"
              label="What you can do"
              title={
                <>
                  A clearer path to{" "}
                  <span className="text-accent">healthcare</span>
                </>
              }
              text="SaluNex brings useful health tools and care discovery together, so your next step feels easier to find"
            />

            <div className="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-3 lg:gap-x-12">
              {features.map(
                ({ icon: Icon, title, text, tone }, index) => (
                  <article
                    key={title}
                    className="reveal-up group relative flex flex-col border-t border-line-strong pt-6"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-[-1px] h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-500 ease-soft group-hover:scale-x-100"
                    />
                    <div className="flex items-start justify-between gap-4">
                      <span
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl ring-1 ring-inset ring-black/[0.03] transition-transform duration-300 ease-soft group-hover:-translate-y-0.5 ${tone}`}
                      >
                        <Icon size={23} strokeWidth={2} aria-hidden="true" />
                      </span>
                      <span
                        aria-hidden="true"
                        className="font-mono text-[11px] font-medium leading-5 tracking-[0.16em] text-muted"
                      >
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-7 font-display text-[22px] font-bold leading-[1.25] tracking-[-0.03em] text-ink">
                      {title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-7 text-secondary">
                      {text}
                    </p>
                    <div className="mt-auto pt-8">
                      <a
                        href="#how-it-works"
                        aria-label={`Learn more about ${title.toLowerCase()}`}
                        className="inline-flex w-fit items-center gap-2.5 rounded-full text-sm font-semibold text-accent transition-colors duration-200 ease-soft hover:text-accent-hover"
                      >
                        Learn more
                        <span
                          aria-hidden="true"
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-accent/15 bg-accent-soft transition-[background-color,color,transform] duration-300 ease-soft group-hover:translate-x-0.5 group-hover:bg-accent group-hover:text-white"
                        >
                          <ArrowRight size={15} strokeWidth={2.1} />
                        </span>
                      </a>
                    </div>
                  </article>
                ),
              )}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section
          id="how-it-works"
          aria-labelledby="how-title"
          className="relative overflow-hidden border-y border-line bg-page py-24 md:py-32 lg:py-36"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-accent/[0.06] blur-3xl"
          />

          <div className="relative mx-auto grid w-full max-w-[1240px] gap-12 px-6 md:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16 xl:gap-20">
            <div className="reveal-up">
              <p className="text-sm font-semibold leading-6 text-accent">
                How SaluNex works
              </p>
              <h2
                id="how-title"
                className="mt-3 font-display text-[38px] font-extrabold leading-[1.05] tracking-[-0.045em] text-ink sm:text-[46px] lg:text-[48px] xl:text-[52px]"
              >
                Small steps.{" "}
                <span className="block text-accent">Better direction</span>
              </h2>
              <p className="mt-5 max-w-[420px] text-[16px] leading-8 text-secondary sm:text-[17px]">
                Whether you are looking for information or trying to find care,
                SaluNex helps you navigate the options with more confidence
              </p>
              <Button
                href="/patient/register"
                className="mt-8 h-12 px-6 text-[15px]"
              >
                Get started
                <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
              </Button>
            </div>

            <div className="reveal-up rounded-[30px] border border-white/80 bg-white/65 p-2 shadow-[0_28px_70px_-34px_rgba(23,54,92,0.28)] ring-1 ring-line">
              <ol className="divide-y divide-line overflow-hidden rounded-[22px] border border-line bg-surface px-2 sm:px-3">
                {steps.map((step) => (
                  <li
                    key={step.number}
                    className="group flex gap-5 px-4 py-6 sm:gap-6 sm:px-6 sm:py-7"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-accent/15 bg-accent-soft font-mono text-[11px] font-semibold tracking-[0.04em] text-accent shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] transition-colors duration-300 ease-soft group-hover:bg-accent group-hover:text-white">
                      {step.number}
                    </span>
                    <div className="min-w-0 pt-0.5">
                      <h3 className="font-display text-[19px] font-bold leading-7 tracking-[-0.025em] text-ink">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 max-w-md text-[15px] leading-7 text-secondary">
                        {step.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Audience */}
        <section
          id="about"
          aria-labelledby="about-title"
          className="bg-surface py-24 md:py-32 lg:py-36"
        >
          <div className="mx-auto w-full max-w-[1240px] px-6 md:px-8">
            <SectionHeading
              id="about-title"
              className="reveal-up"
              label="Built for both sides of care"
              title={
                <>
                  One platform.{" "}
                  <span className="text-accent">
                    Two connected experiences
                  </span>
                </>
              }
              text="A dedicated space for people seeking care and professionals supporting them"
            />

            <div className="mt-14 grid gap-5 lg:grid-cols-12 lg:gap-6">
              <article className="reveal-up flex flex-col overflow-hidden rounded-[30px] bg-[#e8f1fa] p-2 ring-1 ring-[#d7e4f1] lg:col-span-5">
                <div className="relative flex flex-1 flex-col overflow-hidden rounded-[22px] bg-[linear-gradient(165deg,#ffffff_0%,#f5faff_100%)] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] sm:p-8">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-20 -top-24 h-60 w-60 rounded-full border border-accent/10"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-8 -top-12 h-36 w-36 rounded-full border border-accent/10"
                  />

                  <div className="relative flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-soft text-accent ring-1 ring-inset ring-accent/10">
                      <HeartPulse size={24} strokeWidth={2} aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-line bg-white/80 px-3 py-1.5 font-mono text-[10px] uppercase leading-none tracking-[0.14em] text-muted">
                      For patients
                    </span>
                  </div>

                  <h3 className="relative mt-8 max-w-[420px] font-display text-[26px] font-bold leading-[1.18] tracking-[-0.035em] text-ink sm:text-[30px]">
                    Your health journey, made easier
                  </h3>
                  <p className="relative mt-3 max-w-[440px] text-[15px] leading-7 text-secondary">
                    Explore health guidance, discover nearby facilities and find
                    healthcare professionals
                  </p>

                  <div className="relative mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-9">
                    <Button href="/patient/register">
                      Get started
                      <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
                    </Button>
                    <p className="text-[13px] leading-6 text-muted">
                      Already have an account?{" "}
                      <Link
                        href="/patient/login"
                        className="rounded-sm font-semibold text-accent underline-offset-4 transition-colors duration-200 ease-soft hover:text-accent-hover hover:underline"
                      >
                        Sign in
                      </Link>
                    </p>
                  </div>
                </div>
              </article>

              <article className="reveal-up flex flex-col overflow-hidden rounded-[30px] bg-[#dde9f5] p-2 ring-1 ring-[#cdddeb] lg:col-span-7">
                <div className="relative flex flex-1 flex-col overflow-hidden rounded-[22px] bg-[linear-gradient(165deg,#fbfdff_0%,#edf5fc_100%)] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] sm:p-8">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-24 -top-28 h-64 w-64 rounded-full border border-white/70"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-14 h-36 w-36 rounded-full border border-white/70"
                  />

                  <div className="relative flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.15)]">
                      <Stethoscope
                        size={24}
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </span>
                    <span className="rounded-full border border-white/70 bg-white/70 px-3 py-1.5 font-mono text-[10px] uppercase leading-none tracking-[0.14em] text-muted">
                      For practitioners
                    </span>
                  </div>

                  <h3 className="relative mt-8 max-w-[540px] font-display text-[26px] font-bold leading-[1.18] tracking-[-0.035em] text-ink sm:text-[30px]">
                    Make your professional services easier to discover
                  </h3>
                  <p className="relative mt-3 max-w-[500px] text-[15px] leading-7 text-secondary">
                    Build a professional profile and, in future releases, manage
                    appointments and patient connections
                  </p>

                  <div className="relative mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-9">
                    <Button href="/practitioner/register" variant="navy">
                      Join as a practitioner
                      <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
                    </Button>
                    <p className="text-[13px] leading-6 text-muted">
                      Already registered?{" "}
                      <Link
                        href="/practitioner/login"
                        className="rounded-sm font-semibold text-accent underline-offset-4 transition-colors duration-200 ease-soft hover:text-accent-hover hover:underline"
                      >
                        Sign in
                      </Link>
                    </p>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Resources */}
        <section
          id="resources"
          aria-labelledby="resources-title"
          className="bg-surface pb-24 md:pb-32 lg:pb-36"
        >
          <div className="mx-auto w-full max-w-[1240px] px-6 md:px-8">
            <div className="reveal-up relative isolate overflow-hidden rounded-[32px] bg-navy-deep px-6 py-10 text-on-navy shadow-[0_36px_80px_-32px_rgba(16,42,73,0.55)] sm:px-10 sm:py-12 lg:px-14 lg:py-14">
              <div
                aria-hidden="true"
                className="banner-grid pointer-events-none absolute inset-0"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-accent/35 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.3),transparent)]"
              />

              <div className="relative grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(340px,410px)] lg:items-center lg:gap-16">
                <div>
                  <p className="eyebrow text-accent-on-dark">
                    Health knowledge
                  </p>
                  <h2
                    id="resources-title"
                    className="mt-4 max-w-[560px] font-display text-[32px] font-extrabold leading-[1.08] tracking-[-0.04em] text-on-navy sm:text-[40px] lg:text-[44px]"
                  >
                    Good information is a good place to start
                  </h2>
                  <p className="mt-4 max-w-lg text-[15px] leading-7 text-on-navy-muted sm:text-[16px] sm:leading-8">
                    Explore clear, accessible health resources to help you make
                    informed decisions
                  </p>
                </div>

                <div className="rounded-[24px] border border-white/10 bg-white/[0.06] p-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
                  <div className="rounded-[18px] border border-white/[0.08] bg-navy/50 p-5">
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <label
                        htmlFor="resource-search"
                        className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-on-navy-muted"
                      >
                        Resource search
                      </label>
                      <span className="rounded-full border border-positive/20 bg-positive-soft px-2.5 py-1 font-mono text-[10px] font-semibold uppercase leading-none tracking-[0.08em] text-positive">
                        Coming soon
                      </span>
                    </div>
                    <div className="relative">
                      <Search
                        size={19}
                        strokeWidth={2}
                        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-accent"
                        aria-hidden="true"
                      />
                      <input
                        id="resource-search"
                        type="search"
                        disabled
                        suppressHydrationWarning
                        aria-describedby="resource-search-note"
                        placeholder="Search health resources"
                        className="h-14 w-full cursor-not-allowed rounded-[14px] border border-white/70 bg-white pl-11 pr-4 text-sm text-ink shadow-[inset_0_1px_2px_rgba(23,54,92,0.06)] placeholder:text-muted disabled:opacity-100"
                      />
                    </div>
                    <p
                      id="resource-search-note"
                      className="mt-3 text-xs leading-5 text-on-navy-muted"
                    >
                      Search will be available when resources are published
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
