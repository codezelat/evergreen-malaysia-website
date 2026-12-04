import { AboutSection } from "@/components/home/about-section";
import { BrandSection } from "@/components/home/brand-section";
import { CertificationSection } from "@/components/home/certification-section";
import { ClientCta } from "@/components/home/client-cta";
import { EcoSection } from "@/components/home/eco-section";
import { ExperienceSection } from "@/components/home/experience-section";
import { Hero } from "@/components/home/hero";
import { NewsSection } from "@/components/home/news-section";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ProductGrid } from "@/components/pages/product-grid";
import { JsonLd } from "@/components/seo/json-ld";
import {
  companyAddress, companyDescription, companyLegalName, companyName,
  contactEmails, contactPhones, operationalAddress, siteOrigin,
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
      legalName: companyLegalName,
      url: `${siteOrigin}/`,
      logo: {
        "@type": "ImageObject",
        url: `${siteOrigin}/images/home/evergreen-malaysia-logo-dark.png`,
        width: 989,
        height: 252,
      },
      email: contactEmails,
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
        <AboutSection />
        <section id="solutions" aria-labelledby="solutions-heading" className="bg-white py-20 sm:py-24 lg:py-28">
          <div className="site-container">
            <h2 id="solutions-heading" className="section-title mb-10">
              Our Solutions
            </h2>
            <ProductGrid />
          </div>
        </section>
        <BrandSection />
        <CertificationSection />
        <ExperienceSection />
        <EcoSection />
        <NewsSection />
        <ClientCta />
      </main>
      <SiteFooter />
    </>
  );
}
