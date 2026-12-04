import { Quote } from "lucide-react";
import Image from "next/image";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { InnerPageHero } from "@/components/pages/inner-page-hero";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { aboutSections, companyName } from "@/lib/company";
import { createPageMetadata } from "@/lib/metadata";

const title = "About";
const path = "/about-us";
const image = "/images/pages/about-hero-green.webp";
const imageAlt = "A naturally lit interior filled with greenery";
const [vision, scope, why, board] = aboutSections;

export const metadata = createPageMetadata({
  title,
  description:
    "Learn about Evergreen’s vision, export and after-sales services, and message from the Board of Directors.",
  path,
  image,
  imageAlt,
  imageWidth: 2400,
  imageHeight: 2400,
});

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd current={title} path={path} />
      <SiteHeader />
      <main id="main-content">
        <InnerPageHero eyebrow={companyName} title="About Evergreen" image={image} mobileImage="/images/pages/about-hero-mobile.webp" imageAlt={imageAlt} />

        <div className="site-container space-y-12 py-16 sm:py-20 lg:space-y-16">
          <section id={vision.id} aria-labelledby="vision-heading" className="trade-anchor grid items-center gap-8 bg-evergreen-800 p-6 text-white sm:p-10 lg:grid-cols-[0.68fr_1.32fr] lg:gap-14">
            <div className="relative aspect-[1.75/1] overflow-hidden">
              <Image
                src="/images/pages/vision-eye.webp"
                alt=""
                fill
                quality={82}
                sizes="(min-width: 1024px) 390px, 90vw"
                className="object-cover"
              />
            </div>
            <div>
              <h2 id="vision-heading" className="section-title">{vision.title}</h2>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-white/85 sm:text-base">{vision.copy}</p>
            </div>
          </section>

          <section id={scope.id} aria-labelledby="scope-heading" className="trade-anchor grid items-center gap-8 border-b border-evergreen-900/15 pb-12 lg:grid-cols-[1.32fr_0.68fr] lg:gap-14">
            <div>
              <h2 id="scope-heading" className="section-title">{scope.title}</h2>
              <p className="body-copy mt-5 max-w-2xl">{scope.copy}</p>
            </div>
            <div className="relative aspect-[1.75/1] overflow-hidden">
              <Image
                src="/images/pages/mission-technology.webp"
                alt=""
                fill
                quality={82}
                sizes="(min-width: 1024px) 410px, 90vw"
                className="object-cover"
              />
            </div>
          </section>
        </div>

        <section id={why.id} aria-labelledby="why-heading" className="trade-anchor bg-mist py-16 sm:py-20">
          <div className="site-container grid items-center gap-9 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 id="why-heading" className="section-title">{why.title}</h2>
              <p className="body-copy mt-5 max-w-xl">{why.copy}</p>
            </div>
            <div className="relative aspect-[1.7/1] overflow-hidden">
              <Image
                src="/images/pages/about-interior-project.webp"
                alt="A warmly lit modern interior"
                fill
                quality={82}
                sizes="(min-width: 1024px) 580px, 90vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        <section id={board.id} aria-labelledby="board-heading" className="trade-anchor bg-white py-16 sm:py-20 lg:py-24">
          <div className="site-container">
            <h2 id="board-heading" className="section-title max-w-[25ch]">{board.title}</h2>
            <blockquote className="mt-8 border-l-4 border-evergreen-600 bg-evergreen-900 p-6 text-white sm:p-10 lg:p-12">
              <Quote aria-hidden="true" className="mb-4 size-8 text-evergreen-500 sm:size-10" strokeWidth={1.5} />
              <p className="max-w-[45ch] text-[clamp(1.25rem,2.8vw,2rem)] leading-[1.55] font-medium tracking-[-0.025em] text-balance">
                {board.copy}
              </p>
            </blockquote>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
