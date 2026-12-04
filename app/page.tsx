import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { BrandSection } from "@/components/home/brand-section";
import { Hero } from "@/components/home/hero";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ProductGrid } from "@/components/pages/product-grid";
import { JsonLd } from "@/components/seo/json-ld";
import {
  companyAddress, companyDescription, companyEmail, companyName, contactPhones,
  operationalAddress, siteOrigin,
} from "@/lib/company";

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteOrigin}/#website`,
      name: companyName,
      url: `${siteOrigin}/`,
      description: companyDescription,
      publisher: { "@id": `${siteOrigin}/#organization` },
      inLanguage: "en-MY",
    },
    {
      "@type": "Organization",
      "@id": `${siteOrigin}/#organization`,
      name: companyName,
      url: `${siteOrigin}/`,
      logo: {
        "@type": "ImageObject",
        url: `${siteOrigin}/images/home/evergreen-malaysia-logo-dark.png`,
        width: 989,
        height: 252,
      },
      email: companyEmail,
      telephone: contactPhones.map(({ number }) => number),
      address: [companyAddress.schema, operationalAddress.schema],
      areaServed: "Worldwide",
      sameAs: ["https://evergreen.lk/"],
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={websiteJsonLd} />
      <SiteHeader />
      <main id="main-content">
        <Hero />
        <section id="solutions" aria-labelledby="solutions-heading" className="bg-[#fbfcfa] py-14 sm:py-20">
          <div className="site-container">
            <h2 id="solutions-heading" className="section-title mb-7 sm:mb-9">
              Our Solutions
            </h2>
            <ProductGrid />
          </div>
        </section>
        <BrandSection />
        <section className="site-container flex flex-wrap items-center justify-between gap-6 py-11 sm:py-14">
          <h2 className="text-2xl leading-tight font-semibold tracking-[-0.045em] text-evergreen-950 sm:text-3xl">
            Have a trade enquiry?
          </h2>
          <Link href="/contact-us#enquiry" prefetch={false} className="trade-button">
            Contact Us
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
