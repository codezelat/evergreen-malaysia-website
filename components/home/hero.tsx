import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { companyBrief, companyHeadline, tradeImage } from "@/lib/company";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="bg-evergreen-950 text-white"
    >
      <div className="site-container grid lg:min-h-[35rem] lg:grid-cols-[1fr_1.02fr]">
        <div className="relative self-center py-12 sm:py-16 lg:py-20 lg:pr-10 xl:pr-16">
          <p className="eyebrow flex items-center gap-3 text-[#b7dca5]">
            <span aria-hidden="true" className="h-px w-7 bg-current" />
            Since 2005
          </p>
          <h1
            id="hero-heading"
            className="mt-5 max-w-[12ch] text-[clamp(2.55rem,5.2vw,5rem)] font-semibold leading-[1.015] tracking-[-0.068em]"
          >
            {companyHeadline}
          </h1>
          <p className="mt-5 max-w-[30rem] text-sm leading-7 text-[#d3ded4] sm:text-base">
            {companyBrief}
          </p>
          <Link href="/products" prefetch={false} className="trade-button trade-button-light mt-7">
            Explore products
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <div className="relative isolate -mx-[var(--page-gutter)] min-h-56 overflow-hidden bg-evergreen-900 sm:min-h-80 lg:mx-0 lg:rounded-none">
          <Image
            src={tradeImage.src}
            alt={tradeImage.alt}
            fill
            fetchPriority="high"
            loading="eager"
            quality={78}
            sizes="(min-width: 88rem) 630px, (min-width: 64rem) 46vw, 100vw"
            className="object-cover object-center"
          />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-linear-to-t from-evergreen-950/24 via-transparent lg:bg-linear-to-r" />
        </div>
      </div>
    </section>
  );
}
