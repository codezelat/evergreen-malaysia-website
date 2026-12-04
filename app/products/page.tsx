import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ProductGrid } from "@/components/pages/product-grid";
import { TradePageHeading } from "@/components/pages/trade-page-heading";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { ArrowLink } from "@/components/ui/arrow-link";
import { tradeImage } from "@/lib/company";
import { createPageMetadata } from "@/lib/metadata";

const title = "Products";
const path = "/products";

export const metadata = createPageMetadata({
  title,
  description:
    "Explore Evergreen’s export categories, from lighting, electrical accessories and furniture to machinery, vehicle spare parts and solar products.",
  path,
  image: tradeImage.src,
  imageAlt: tradeImage.alt,
  imageWidth: tradeImage.width,
  imageHeight: tradeImage.height,
});

export default function ProductsPage() {
  return (
    <>
      <BreadcrumbJsonLd current={title} path={path} />
      <SiteHeader />
      <main id="main-content">
        <TradePageHeading title={title} description="Select a product category to start a trade enquiry." />
        <section aria-label="Product categories" className="bg-[#fbfcfa] py-10 sm:py-16">
          <div className="site-container">
            <ProductGrid catalogue />
            <ArrowLink href="/contact-us#enquiry" className="mt-9">
              General enquiry
            </ArrowLink>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
