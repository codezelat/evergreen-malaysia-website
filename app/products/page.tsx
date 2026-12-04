import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { InnerPageHero } from "@/components/pages/inner-page-hero";
import { ProductGrid } from "@/components/pages/product-grid";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { ArrowLink } from "@/components/ui/arrow-link";
import { heroImage } from "@/lib/company";
import { createPageMetadata } from "@/lib/metadata";

const title = "Products";
const path = "/products";

export const metadata = createPageMetadata({
  title,
  description:
    "Explore Evergreen’s export categories, from lighting, electrical accessories and furniture to machinery, vehicle spare parts and solar products.",
  path,
  image: heroImage.src,
  imageAlt: heroImage.alt,
  imageWidth: heroImage.width,
  imageHeight: heroImage.height,
});

export default function ProductsPage() {
  return (
    <>
      <BreadcrumbJsonLd current={title} path={path} />
      <SiteHeader />
      <main id="main-content">
        <InnerPageHero eyebrow="Evergreen Malaysia Limited" title={title} image="/images/pages/industry-industrial.webp" imageAlt="A brightly lit industrial space" />
        <section aria-labelledby="categories-heading" className="bg-white py-16 sm:py-20">
          <div className="site-container">
            <h2 id="categories-heading" className="section-title mb-8">Product categories</h2>
            <ProductGrid catalogue />
            <ArrowLink href="/contact-us" className="mt-9">
              Contact us for availability
            </ArrowLink>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
