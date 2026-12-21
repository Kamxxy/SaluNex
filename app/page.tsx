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

      <main id="main-content">
        {/* Hero */}
        <section className="hero-surface relative overflow-hidden border-b border-line">
          <div className="mx-auto grid w-full max-w-[1200px] items-center gap-12 px-6 pb-14 pt-14 md:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10 lg:pb-20 lg:pt-20">
            <div className="relative z-10">
              <p className="eyebrow flex items-center gap-2.5 text-accent">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-positive ring-4 ring-positive/20"
                />
                Healthcare, more connected
              </p>
              <h1 className="mt-5 max-w-[620px] font-display text-[42px] font-extrabold leading-[1.06] tracking-[-0.05em] text-ink sm:text-[54px] lg:text-[62px]">
                Better health starts with{" "}
                <span className="text-accent">the right connection</span>
              </h1>
              <p className="mt-5 max-w-[520px] text-[16px] leading-7 text-secondary sm:text-[17px] sm:leading-8">
                Find helpful health information, explore nearby healthcare
                facilities, and connect with healthcare professionals, all in one
                place
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button
                  href="/patient/register"
                  className="h-12 w-full px-6 text-[15px] sm:w-auto"
                >
                  Explore SaluNex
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
              <p className="mt-7 flex items-center gap-2 text-[13px] text-muted">
                <ShieldCheck
                  size={17}
                  strokeWidth={2}
                  className="shrink-0 text-positive"
                  aria-hidden="true"
                />
                Designed around clarity, privacy and informed care
              </p>
            </div>

            <div className="relative flex items-center justify-center lg:justify-end">
              <HeroPreview />
            </div>
          </div>

          <div className="border-t border-line/80 bg-white/40">
            <div className="mx-auto flex w-full max-w-[1200px] flex-wrap items-center gap-x-4 gap-y-2 px-6 py-4 text-[10px] font-bold uppercase tracking-[0.14em] text-muted md:px-8">
              <span>Health information</span>
              <span
                aria-hidden="true"
                className="h-1 w-1 rounded-full bg-line-strong"
              />
              <span>Care discovery</span>
              <span
                aria-hidden="true"
                className="h-1 w-1 rounded-full bg-line-strong"
              />
              <span>Professional connections</span>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="scroll-mt-24 bg-surface py-20 md:py-28">
          <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
            <SectionHeading
              centered
              eyebrow="What you can do"
              title="A clearer path to healthcare"
              text="SaluNex brings useful health tools and care discovery together, so your next step feels easier to find"
            />

            <div className="mt-11 grid gap-5 md:grid-cols-3 md:gap-6">
              {features.map(({ icon: Icon, title, text, tone }) => (
                <article
                  key={title}
                  className="group flex flex-col rounded-2xl border border-line bg-surface p-6 transition-[border-color,box-shadow] duration-200 ease-soft hover:border-accent/25 hover:shadow-soft sm:p-7"
                >
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${tone}`}
                  >
                    <Icon size={23} strokeWidth={2} aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 font-display text-[19px] font-bold leading-7 tracking-[-0.025em] text-ink">
                    {title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-7 text-secondary">
                    {text}
                  </p>
                  <a
                    href="#how-it-works"
                    className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-accent transition-colors duration-150 ease-soft hover:text-accent-hover"
                  >
                    Learn more
                    <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section
          id="how-it-works"
          className="scroll-mt-24 border-y border-line bg-page py-20 md:py-28"
        >
          <div className="mx-auto grid w-full max-w-[1200px] gap-12 px-6 md:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
            <div>
              <p className="eyebrow text-accent">How SaluNex works</p>
              <h2 className="mt-3 font-display text-[36px] font-extrabold leading-[1.08] tracking-[-0.045em] text-ink sm:text-[44px]">
                Small steps.{" "}
                <span className="text-accent">Better direction</span>
              </h2>
              <p className="mt-4 max-w-[400px] text-[16px] leading-7 text-secondary">
                Whether you are looking for information or trying to find care,
                SaluNex helps you navigate the options with more confidence
              </p>
              <Button
                href="/patient/register"
                className="mt-7 h-12 px-6 text-[15px]"
              >
                Get started
                <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
              </Button>
            </div>

            <ol className="border-t border-line">
              {steps.map((step) => (
                <li
                  key={step.number}
                  className="flex gap-5 border-b border-line py-6 sm:gap-7 sm:py-7"
                >
                  <span className="pt-0.5 font-mono text-[13px] font-medium tabular-nums text-accent">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="font-display text-[18px] font-bold leading-6 tracking-[-0.02em] text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 max-w-md text-[15px] leading-6 text-secondary">
                      {step.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Audience */}
        <section id="about" className="scroll-mt-24 bg-surface py-20 md:py-28">
          <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
            <SectionHeading
              centered
              eyebrow="Built for both sides of care"
              title="One platform. Two connected experiences"
              text="A dedicated space for people seeking care and professionals supporting them"
            />

            <div className="mt-11 grid gap-5 lg:grid-cols-2 lg:gap-6">
              <article className="flex flex-col rounded-[20px] border border-line bg-[linear-gradient(180deg,#f9fcff,#f3f8fd)] p-7 sm:p-9">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <HeartPulse size={24} strokeWidth={2} aria-hidden="true" />
                </span>
                <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                  For patients
                </p>
                <h3 className="mt-2 font-display text-[26px] font-bold leading-8 tracking-[-0.035em] text-ink">
                  Your health journey, made easier
                </h3>
                <p className="mt-3 max-w-[440px] text-[15px] leading-7 text-secondary">
                  Explore health guidance, discover nearby facilities and find
                  healthcare professionals
                </p>
                <div className="mt-auto pt-7">
                  <Button href="/patient/register">
                    Create a patient account
                    <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
                  </Button>
                  <p className="mt-4 text-[13px] text-muted">
                    Already have an account?{" "}
                    <Link
                      href="/patient/login"
                      className="font-semibold text-accent underline-offset-4 transition-colors duration-150 ease-soft hover:text-accent-hover hover:underline"
                    >
                      Sign in
                    </Link>
                  </p>
                </div>
              </article>

              <article className="flex flex-col rounded-[20px] border border-line bg-[linear-gradient(180deg,#f2f7fc,#eaf2fa)] p-7 sm:p-9">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-white">
                  <Stethoscope size={24} strokeWidth={2} aria-hidden="true" />
                </span>
                <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                  For practitioners
                </p>
                <h3 className="mt-2 font-display text-[26px] font-bold leading-8 tracking-[-0.035em] text-ink">
                  Make your professional services easier to discover
                </h3>
                <p className="mt-3 max-w-[440px] text-[15px] leading-7 text-secondary">
                  Build a professional profile and, in future releases, manage
                  appointments and patient connections
                </p>
                <div className="mt-auto pt-7">
                  <Button href="/practitioner/register" variant="navy">
                    Join SaluNex
                    <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
                  </Button>
                  <p className="mt-4 text-[13px] text-muted">
                    Already registered?{" "}
                    <Link
                      href="/practitioner/login"
                      className="font-semibold text-accent underline-offset-4 transition-colors duration-150 ease-soft hover:text-accent-hover hover:underline"
                    >
                      Sign in
                    </Link>
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Resources */}
        <section id="resources" className="scroll-mt-24 bg-surface pb-20 md:pb-28">
          <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
            <div className="relative overflow-hidden rounded-[22px] bg-navy px-6 py-8 text-on-navy shadow-[0_24px_60px_rgba(23,54,92,0.18)] sm:px-10 sm:py-10 lg:flex lg:items-center lg:justify-between lg:gap-12">
              <div
                aria-hidden="true"
                className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-accent/25 blur-3xl"
              />
              <div className="relative max-w-xl">
                <p className="eyebrow text-accent-on-dark">Health knowledge</p>
                <h2 className="mt-3 font-display text-[30px] font-extrabold leading-[1.12] tracking-[-0.04em] text-on-navy sm:text-[34px]">
                  Good information is a good place to start
                </h2>
                <p className="mt-3 text-[15px] leading-7 text-on-navy-muted">
                  Explore clear, accessible health resources to help you make
                  informed decisions
                </p>
              </div>

              <div className="relative mt-8 w-full max-w-md lg:mt-0 lg:w-[390px] lg:shrink-0">
                <div className="relative">
                  <Search
                    size={19}
                    strokeWidth={2}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-accent"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    disabled
                    suppressHydrationWarning
                    aria-label="Search health resources, coming soon"
                    placeholder="Search health resources"
                    className="h-14 w-full cursor-not-allowed rounded-xl border border-white/25 bg-white pl-11 pr-28 text-sm text-muted placeholder:text-muted disabled:opacity-100"
                  />
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rounded-md border border-positive/20 bg-positive-soft px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-positive">
                    Coming soon
                  </span>
                </div>
                <p className="mt-2.5 text-xs leading-5 text-on-navy-muted">
                  Search will be available when resources are published
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
