import { Mail, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { companyEmail, companyName, contactPhones, primaryNavigation } from "@/lib/company";

const companyNavigation = [
  { label: "Our brands", href: "/#brands" },
  { label: "Our Industries", href: "/our-industries" },
  { label: "News & CSR", href: "/news-csr" },
];

const legalNavigation = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Use", href: "/terms-of-use" },
  { label: "Cookie Policy", href: "/cookie-policy" },
  { label: "Accessibility", href: "/accessibility" },
];

const footerLink = "focus-ring inline-flex min-h-8 items-center text-sm text-[#cdd9ce] transition-colors hover:text-white hover:underline hover:underline-offset-4";

export function SiteFooter() {
  return (
    <footer className="bg-evergreen-950 text-white">
      <div className="site-container grid grid-cols-2 gap-x-6 gap-y-8 py-10 sm:py-13 lg:grid-cols-[1.1fr_0.6fr_0.7fr_1fr] lg:gap-10">
        <div className="col-span-2 lg:col-span-1">
          <Link prefetch={false} href="/" aria-label={`${companyName} home`} className="focus-ring inline-block">
            <Image
              src="/images/home/evergreen-malaysia-logo.png"
              alt=""
              width={989}
              height={252}
              sizes="170px"
              quality={82}
              className="h-auto w-[10.6rem]"
            />
          </Link>
          <p className="mt-4 max-w-[19rem] text-sm leading-6 text-[#cdd9ce]">
            Delivering quality products worldwide since 2005.
          </p>
        </div>
        <nav aria-labelledby="footer-explore">
          <h2 id="footer-explore" className="mb-2 text-sm font-semibold">Explore</h2>
          <ul>
            {primaryNavigation.map(({ label, href }) => (
              <li key={href}>
                <Link href={href} prefetch={false} className={footerLink}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-labelledby="footer-company">
          <h2 id="footer-company" className="mb-2 text-sm font-semibold">Company</h2>
          <ul>
            {companyNavigation.map(({ label, href }) => (
              <li key={href}>
                <Link href={href} prefetch={false} className={footerLink}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="col-span-2 lg:col-span-1">
          <h2 className="mb-2 text-sm font-semibold">Contact Us</h2>
          <ul>
            {contactPhones.map(({ label, number }) => (
              <li key={number}>
                <a href={`tel:${number}`} className={`${footerLink} gap-2`}>
                  <Phone aria-hidden="true" className="size-4 shrink-0" />
                  {label}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${companyEmail}`} className={`${footerLink} gap-2`}>
                <Mail aria-hidden="true" className="size-4 shrink-0" />
                {companyEmail}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/14">
        <div className="site-container flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4">
          <p className="text-xs text-[#cdd9ce]">
            © {new Date().getFullYear()} {companyName}.
          </p>
          <nav aria-label="Legal information">
            <ul className="flex flex-wrap gap-x-5">
              {legalNavigation.map(({ label, href }) => (
                <li key={href}>
                  <Link href={href} prefetch={false} className={`${footerLink} !text-xs`}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
