import Link from "next/link";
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
  {
    title: "Information",
    links: [
      { href: "#privacy", label: "Privacy" },
      { href: "#terms", label: "Terms of use" },
      { href: "#contact", label: "Contact" },
    ],
  },
];

const linkClass =
  "rounded-sm text-[13px] leading-5 text-on-navy-muted transition-colors duration-150 ease-soft hover:text-white";

export default function SiteFooter() {
  return (
    <footer className="bg-navy-deep pb-8 pt-14 text-on-navy-muted">
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <div className="flex flex-col gap-10 pb-10 lg:flex-row lg:justify-between lg:gap-16">
          <div className="max-w-xs">
            <Logo light />
            <p className="mt-4 text-sm leading-6 text-on-navy-muted">
              Connecting you to better health
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 sm:gap-14 lg:gap-20">
            {footerGroups.map((group) => (
              <div key={group.title}>
                <p className="text-xs font-semibold text-white">{group.title}</p>
                <ul className="mt-4 flex flex-col gap-3">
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
