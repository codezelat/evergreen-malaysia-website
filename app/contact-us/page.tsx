import { Building2, Mail, MapPin, Phone, Warehouse } from "lucide-react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { InnerPageHero } from "@/components/pages/inner-page-hero";
import { InteractiveMap } from "@/components/pages/interactive-map";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { companyAddress, companyEmail, contactPhones, operationalAddress, warehouseAddress } from "@/lib/company";
import { createPageMetadata } from "@/lib/metadata";

const title = "Contact Us";
const path = "/contact-us";
const photo = "/images/pages/contact-consultation.webp";
const photoAlt = "A person on the phone next to a table lamp";

export const metadata = createPageMetadata({
  title,
  description:
    "Contact Evergreen for export and sourcing enquiries. Find the Hong Kong address and warehouse, Sri Lanka operations, and direct contact numbers.",
  path,
  image: photo,
  imageAlt: photoAlt,
  imageWidth: 2048,
  imageHeight: 1368,
});

const addresses = [
  { label: "Address", address: companyAddress, icon: Building2 },
  { label: "Operational Address", address: operationalAddress, icon: MapPin },
  { label: "Warehouse Address", address: warehouseAddress, icon: Warehouse },
] as const;

const maps = [
  { title: "Hong Kong address and warehouse", query: companyAddress.mapQuery },
  { title: "Sri Lanka operations", query: operationalAddress.mapQuery },
] as const;

const contactLink = "focus-ring group flex min-h-12 items-center gap-3 border border-evergreen-900/15 bg-white px-4 py-2.5 text-sm font-semibold text-evergreen-800 transition-colors hover:border-evergreen-800/60 hover:bg-mist";

export default function ContactPage() {
  return (
    <>
      <BreadcrumbJsonLd current={title} path={path} />
      <SiteHeader />
      <main id="main-content">
        <InnerPageHero eyebrow="Evergreen Malaysia Limited" title={title} image={photo} imageAlt={photoAlt} />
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
              <li>
                <a href={`mailto:${companyEmail}`} className={contactLink}>
                  <Mail aria-hidden="true" className="size-5 shrink-0" strokeWidth={1.65} />
                  {companyEmail}
                </a>
              </li>
            </ul>
          </section>

          <section aria-labelledby="addresses-heading">
            <h2 id="addresses-heading" className="section-title">Addresses</h2>
            <dl className="mt-6 divide-y divide-evergreen-900/15 border-y border-evergreen-900/15">
              {addresses.map(({ label, address, icon: Icon }) => (
                <div key={label} className="px-1 py-4">
                  <dt className="flex items-center gap-3 text-sm font-semibold text-evergreen-950">
                    <Icon aria-hidden="true" className="size-5 shrink-0 text-evergreen-800" strokeWidth={1.65} />
                    {label}
                  </dt>
                  <dd className="mt-1.5 pl-8 text-sm leading-6 text-[var(--muted)]">{address.display}</dd>
                </div>
              ))}
            </dl>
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
