import { ArrowUpRight, Globe2, ShieldCheck, Target, UsersRound, type LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { aboutSections, companyBrief } from "@/lib/company";
import { createPageMetadata } from "@/lib/metadata";

const title = "About";
const path = "/about-us";
const image = "/images/pages/industry-designers.webp";
const imageAlt = "A sculptural pendant light in a modern interior";

export const metadata = createPageMetadata({
  title,
  description:
    "Learn about Evergreen’s vision, export and after-sales services, and message from the Board of Directors.",
  path,
  image,
  imageAlt,
  imageWidth: 2400,
  imageHeight: 1004,
});

const icons = {
  "vision-mission": Target,
  "our-scope": Globe2,
  "why-choose-us": ShieldCheck,
  "board-of-directors": UsersRound,
} satisfies Record<(typeof aboutSections)[number]["id"], LucideIcon>;

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd current={title} path={path} />
      <SiteHeader />
      <main id="main-content">
        <section aria-labelledby="about-heading" className="bg-evergreen-950 text-white">
          <div className="site-container grid items-stretch lg:grid-cols-[1fr_1.02fr]">
            <div className="self-center py-12 sm:py-16 lg:pr-12">
              <p className="eyebrow text-[#b7dca5]">Since 2005</p>
              <h1 id="about-heading" className="mt-4 text-[clamp(2.65rem,6vw,5.25rem)] font-semibold leading-none tracking-[-0.065em]">
                About Evergreen
              </h1>
              <p className="mt-5 max-w-lg text-sm leading-7 text-[#d3ded4] sm:text-base">{companyBrief}</p>
            </div>
            <div className="relative -mx-[var(--page-gutter)] min-h-52 overflow-hidden sm:min-h-64 lg:mx-0">
              <Image
                src={image}
                alt={imageAlt}
                fill
                loading="eager"
                fetchPriority="high"
                quality={78}
                sizes="(min-width: 88rem) 630px, (min-width: 64rem) 46vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>
        <div className="bg-[#fbfcfa] py-10 sm:py-16">
          <div className="site-container grid items-start gap-8 lg:grid-cols-[0.29fr_0.71fr] lg:gap-12">
            <nav aria-label="On this page" className="rounded-md border border-evergreen-950/15 bg-mist p-4 lg:sticky lg:top-5">
              <ul className="grid sm:grid-cols-2 lg:grid-cols-1">
                {aboutSections.map(({ id, title }) => (
                  <li key={id}>
                    <a href={`#${id}`} className="focus-ring flex min-h-11 items-center justify-between gap-3 rounded-sm px-2 py-2 text-sm font-semibold text-evergreen-950 hover:bg-white">
                      {title}
                      <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-evergreen-800" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="grid gap-4 sm:grid-cols-2">
              {aboutSections.map(({ id, title, copy }) => {
                const Icon = icons[id];
                return (
                  <section key={id} id={id} aria-labelledby={`${id}-heading`} className="trade-anchor rounded-md border border-evergreen-950/15 bg-white p-6 sm:p-7">
                    <span className="grid size-11 place-items-center rounded-md bg-mist text-evergreen-800">
                      <Icon aria-hidden="true" className="size-5" strokeWidth={1.65} />
                    </span>
                    <h2 id={`${id}-heading`} className="mt-5 text-xl font-semibold tracking-[-0.04em] text-evergreen-950">
                      {title}
                    </h2>
                    <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{copy}</p>
                  </section>
                );
              })}
              <Link href="/contact-us" prefetch={false} className="trade-button mt-2 justify-self-start">
                Contact Us
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
