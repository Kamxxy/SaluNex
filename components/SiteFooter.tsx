import Link from "next/link";
import InfoDialog from "./InfoDialog";
import Logo from "./Logo";

type FooterLink = {
  href: string;
  label: string;
};

const footerGroups: { title: string; links: FooterLink[] }[] = [
  {
    title: "Explore",
    links: [
      { href: "#services", label: "Services" },
      { href: "#how-it-works", label: "How it works" },
      { href: "#about", label: "About SaluNex" },
    ],
  },
  {
    title: "Accounts",
    links: [
      { href: "/patient/login", label: "Patient sign in" },
      { href: "/practitioner/login", label: "Practitioner sign in" },
      { href: "/practitioner/register", label: "Join as a practitioner" },
    ],
  },
];

const linkClass =
  "inline-flex min-h-8 items-center rounded-sm py-1 text-left text-[13px] leading-5 text-on-navy-muted no-underline transition-colors duration-200 ease-soft hover:text-white focus-visible:outline-white";

const infoDialogs = [
  {
    label: "Privacy",
    title: "Privacy notice",
    body: "This prototype does not collect or store personal or health information. Account screens are simulated, and anything entered into them is not saved.",
  },
  {
    label: "Terms of use",
    title: "Terms of use",
    body: "SaluNex is a frontend prototype for demonstration. Health information, facility listings, practitioner profiles, appointments and messaging are interface placeholders, not live services. Do not use this prototype for medical decisions or emergencies.",
  },
  {
    label: "Contact",
    title: "Contact",
    body: "Public contact channels have not been published yet. This prototype does not accept enquiries or store messages.",
  },
];

export default function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-navy-deep pb-8 pt-16 text-on-navy-muted">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(155,201,245,0.5),transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 h-72 w-72 rounded-full bg-accent/15 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-[1240px] px-6 md:px-8">
        <div className="flex flex-col gap-12 pb-12 lg:flex-row lg:justify-between lg:gap-20">
          <div className="max-w-xs">
            <Logo light />
            <p className="mt-5 text-sm leading-6 text-on-navy-muted">
              Connecting you to better health
            </p>
            <p className="mt-4 inline-flex rounded-full border border-white/12 bg-white/[0.06] px-3 py-1.5 text-[11px] font-medium leading-5 text-on-navy">
              Frontend prototype. Not a live clinical service.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 sm:gap-12 lg:gap-20">
            {footerGroups.map((group) => (
              <div key={group.title}>
                <p className="text-[11px] font-semibold uppercase leading-5 tracking-[0.14em] text-white/55">
                  {group.title}
                </p>
                <ul className="mt-3 flex flex-col items-start gap-0.5">
                  {group.links.map((link) =>
                    link.href.startsWith("/") ? (
                      <li key={link.label}>
                        <Link href={link.href} className={linkClass}>
                          {link.label}
                        </Link>
                      </li>
                    ) : (
                      <li key={link.label}>
                        <a href={link.href} className={linkClass}>
                          {link.label}
                        </a>
                      </li>
                    ),
                  )}
                </ul>
              </div>
            ))}

            <div>
              <p className="text-[11px] font-semibold uppercase leading-5 tracking-[0.14em] text-white/55">
                Information
              </p>
              <ul className="mt-3 flex flex-col items-start gap-0.5">
                {infoDialogs.map((item) => (
                  <li key={item.label}>
                    <InfoDialog label={item.label} title={item.title}>
                      <p>{item.body}</p>
                    </InfoDialog>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-navy-line pt-6 text-xs leading-5 text-on-navy-muted sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} SaluNex. All rights reserved.</span>
          <span>Built around people. Connected by care</span>
        </div>
      </div>
    </footer>
  );
}
