import { Building2, Mail, Phone } from "lucide-react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ResponsiveHeroImage } from "@/components/pages/responsive-hero-image";
import { InteractiveMap } from "@/components/pages/interactive-map";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import {
  companyAddress, companyLegalName, contactEmails, contactHeroImage, contactPhones,
  operationalAddress,
} from "@/lib/company";
import { createPageMetadata } from "@/lib/metadata";

const title = "Contact Us";
const path = "/contact-us";

export const metadata = createPageMetadata({
  title,
  description:
    "Contact Evergreen for export and sourcing enquiries. Find the Hong Kong address, directions to the Sri Lanka branch, and direct phone and email details.",
  path,
  image: contactHeroImage.src,
  imageAlt: contactHeroImage.alt,
  imageWidth: contactHeroImage.width,
  imageHeight: contactHeroImage.height,
});

const maps = [
  { title: "Hong Kong Address", query: companyAddress.mapQuery },
  { title: "Sri Lanka Branch Address", query: operationalAddress.mapQuery },
] as const;

const contactLink = "focus-ring flex min-h-12 items-center gap-3 border border-evergreen-900/15 bg-white px-4 py-2.5 text-sm font-semibold text-evergreen-800 transition-colors hover:border-evergreen-800/60 hover:bg-mist";

export default function ContactPage() {
  return (
    <>
      <BreadcrumbJsonLd current={title} path={path} />
      <SiteHeader />
      <main id="main-content">
        <section aria-labelledby="contact-heading" className="relative min-h-[24rem] overflow-hidden bg-evergreen-950 text-white sm:min-h-[31rem]">
          <ResponsiveHeroImage
            src={contactHeroImage.src}
            mobileSrc={contactHeroImage.mobileSrc}
            alt={contactHeroImage.alt}
          />
          <div aria-hidden="true" className="absolute inset-0 bg-evergreen-950/40" />
          <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-evergreen-950/45 via-transparent to-evergreen-950/25" />
          <div className="site-container relative flex min-h-[24rem] items-center justify-center pb-16 pt-28 text-center sm:min-h-[31rem]">
            <h1 id="contact-heading" className="text-[clamp(2rem,5.2vw,4.65rem)] font-bold leading-[1.02] tracking-[-0.055em]">
              {title}
            </h1>
          </div>
        </section>
        <div className="site-container grid items-start gap-10 py-14 sm:py-20 lg:grid-cols-[0.72fr_1fr] lg:gap-20">
          <section aria-labelledby="contact-options">
            <h2 id="contact-options" className="section-title">Contact options</h2>
            <ul className="mt-6 grid max-w-md gap-3">
              {contactPhones.map(({ label, number }) => (
                <li key={number}>
                  <a href={`tel:${number}`} className={contactLink}>
                    <Phone aria-hidden="true" className="size-5 shrink-0" strokeWidth={1.65} />
                    {label}
                  </a>
                </li>
              ))}
              {contactEmails.map((email) => (
                <li key={email}>
                  <a href={`mailto:${email}`} className={contactLink}>
                    <Mail aria-hidden="true" className="size-5 shrink-0" strokeWidth={1.65} />
                    {email}
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="address-heading">
            <h2 id="address-heading" className="section-title">Address</h2>
            <address className="mt-6 flex items-start gap-3 border-y border-evergreen-900/15 px-1 py-4 text-sm not-italic">
              <Building2 aria-hidden="true" className="size-5 shrink-0 text-evergreen-800" strokeWidth={1.65} />
              <div>
                <p className="font-semibold text-evergreen-950">{companyLegalName}</p>
                <p className="mt-1.5 leading-6 text-[var(--muted)]">{companyAddress.display}</p>
              </div>
            </address>
          </section>
        </div>

        <section aria-labelledby="maps-heading" className="bg-mist py-14 sm:py-20">
          <div className="site-container">
            <h2 id="maps-heading" className="section-title mb-8">Find us</h2>
            <div className="grid gap-5 md:grid-cols-2">
              {maps.map(({ title, query }) => (
                <InteractiveMap
                  key={title}
                  title={title}
                  query={query}
                  externalUrl={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`}
                />
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
