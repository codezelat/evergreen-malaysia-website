import { Mail, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { companyLegalName, companyName, contactEmails, contactPhones, primaryNavigation } from "@/lib/company";

const footerNavigation = [
  ...primaryNavigation,
  { label: "Our Industries", href: "/our-industries" },
  { label: "News & CSR", href: "/news-csr" },
];

const legalNavigation = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Use", href: "/terms-of-use" },
  { label: "Cookie Policy", href: "/cookie-policy" },
  { label: "Accessibility", href: "/accessibility" },
];

export function SiteFooter() {
  return (
    <footer className="bg-[#151716] text-white [--focus-color:#b7dca5]">
      <div className="site-container grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.2fr_0.65fr_0.7fr_1fr] lg:py-16">
        <div className="max-w-md">
          <Image
            src="/images/home/evergreen-malaysia-logo.png"
            alt={companyLegalName}
            width={989}
            height={252}
            quality={82}
            sizes="160px"
            className="mb-6 h-auto w-40"
          />
          <p className="text-sm leading-7 text-white/72">
            Delivering quality products worldwide since 2005.
          </p>
        </div>

        <div>
          <h2 className="mb-5 text-xs font-bold uppercase tracking-[0.12em]">
            Information
          </h2>
          <ul className="space-y-3">
            {legalNavigation.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  prefetch={false}
                  className="focus-ring text-sm text-white/72 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-5 text-xs font-bold uppercase tracking-[0.12em]">
            Main Menu
          </h2>
          <ul className="space-y-3">
            {footerNavigation.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  prefetch={false}
                  className="focus-ring text-sm text-white/72 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-5 text-xs font-bold uppercase tracking-[0.12em]">
            Contact Us
          </h2>
          <ul className="space-y-4 text-sm text-white/72">
            {contactPhones.map(({ label, number }) => (
              <li key={number}>
                <a href={`tel:${number}`} className="focus-ring flex items-center gap-3 transition-colors hover:text-white">
                  <Phone aria-hidden="true" className="size-4 shrink-0" />
                  {label}
                </a>
              </li>
            ))}
            {contactEmails.map((email) => (
              <li key={email}>
                <a
                  href={`mailto:${email}`}
                  className="focus-ring flex items-center gap-3 transition-colors hover:text-white"
                >
                  <Mail aria-hidden="true" className="size-4 shrink-0" />
                  {email}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="site-container py-5 text-[0.68rem] text-white/60">
          <p>
            © {new Date().getFullYear()} {companyName}. All
            Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
