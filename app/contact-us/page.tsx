import { Building2, Mail, MapPin, Phone, Warehouse } from "lucide-react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ContactForm } from "@/components/pages/contact-form";
import { InteractiveMap } from "@/components/pages/interactive-map";
import { TradePageHeading } from "@/components/pages/trade-page-heading";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { companyAddress, companyEmail, contactPhones, operationalAddress, warehouseAddress } from "@/lib/company";
import { createPageMetadata } from "@/lib/metadata";

const title = "Contact Us";
const path = "/contact-us";

export const metadata = createPageMetadata({
  title,
  description:
    "Contact Evergreen for export and sourcing enquiries. Find the Hong Kong address and warehouse, Sri Lanka operations, and direct contact numbers.",
  path,
  image: "/images/pages/contact-consultation.webp",
  imageAlt: "A person on the phone next to a table lamp",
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

export default function ContactPage() {
  return (
    <>
      <BreadcrumbJsonLd current={title} path={path} />
      <SiteHeader />
      <main id="main-content">
        <TradePageHeading title={title} />
        <div className="site-container grid items-start gap-10 py-10 sm:py-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <section aria-labelledby="contact-details">
            <h2 id="contact-details" className="text-2xl font-semibold tracking-[-0.045em] text-evergreen-950 sm:text-3xl">
              Contact details
            </h2>
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1 sm:gap-x-6">
              {contactPhones.map(({ label, number }) => (
                <li key={number}>
                  <a href={`tel:${number}`} className="focus-ring inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-evergreen-800 hover:underline">
                    <Phone aria-hidden="true" className="size-4 shrink-0" />
                    {label}
                  </a>
                </li>
              ))}
              <li className="basis-full">
                <a href={`mailto:${companyEmail}`} className="focus-ring inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-evergreen-800 hover:underline">
                  <Mail aria-hidden="true" className="size-4 shrink-0" />
                  {companyEmail}
                </a>
              </li>
            </ul>
            <dl className="mt-5 divide-y divide-evergreen-950/12 border-y border-evergreen-950/12">
              {addresses.map(({ label, address, icon: Icon }) => (
                <div key={label} className="grid grid-cols-[auto_1fr] gap-x-4 py-4">
                  <span className="row-span-2 grid size-10 place-items-center rounded-md bg-mist text-evergreen-800">
                    <Icon aria-hidden="true" className="size-5" strokeWidth={1.65} />
                  </span>
                  <dt className="self-center text-sm font-semibold text-evergreen-950">{label}</dt>
                  <dd className="mt-1.5 text-sm leading-6 text-[var(--muted)]">{address.display}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="enquiry" aria-labelledby="enquiry-heading" className="trade-anchor rounded-lg border border-evergreen-950/12 bg-mist p-5 sm:p-8">
            <h2 id="enquiry-heading" className="mb-5 text-2xl font-semibold tracking-[-0.045em] text-evergreen-950 sm:text-3xl">
              Trade enquiry
            </h2>
            <ContactForm />
          </section>
        </div>

        <section aria-labelledby="maps-heading" className="bg-[#fbfcfa] py-10 sm:py-14">
          <div className="site-container">
            <h2 id="maps-heading" className="mb-6 text-2xl font-semibold tracking-[-0.045em] text-evergreen-950 sm:text-3xl">
              Find us
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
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
