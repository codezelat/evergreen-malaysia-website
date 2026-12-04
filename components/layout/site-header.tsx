import Image from "next/image";
import Link from "next/link";
import { SiteNavigation } from "@/components/layout/site-navigation";
import { companyName } from "@/lib/company";

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-50 border-b border-white/10 bg-evergreen-950/75 text-white backdrop-blur-md [--focus-color:#b7dca5]">
      <a
        href="#main-content"
        className="focus-ring sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-10 focus:bg-white focus:px-4 focus:py-3 focus:text-evergreen-950"
      >
        Skip to content
      </a>
      <div className="site-container flex h-[4.65rem] items-center justify-between gap-4">
        <Link
          href="/"
          prefetch={false}
          aria-label={`${companyName} home`}
          className="focus-ring block shrink-0"
        >
          <Image
            src="/images/home/evergreen-malaysia-logo.png"
            alt=""
            width={989}
            height={252}
            sizes="150px"
            quality={82}
            loading="eager"
            className="h-auto w-[9.4rem]"
          />
        </Link>
        <SiteNavigation />
      </div>
    </header>
  );
}
