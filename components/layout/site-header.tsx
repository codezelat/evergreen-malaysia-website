import Image from "next/image";
import Link from "next/link";
import { SiteNavigation } from "@/components/layout/site-navigation";
import { companyName } from "@/lib/company";

export function SiteHeader() {
  return (
    <header className="relative z-50 border-b border-evergreen-950/10 bg-white text-evergreen-950">
      <a
        href="#main-content"
        className="focus-ring sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-10 focus:bg-white focus:px-4 focus:py-3 focus:text-evergreen-950"
      >
        Skip to content
      </a>
      <div className="site-container flex h-[4.5rem] items-center justify-between gap-4 sm:h-[4.75rem]">
        <Link
          href="/"
          prefetch={false}
          aria-label={`${companyName} home`}
          className="focus-ring block shrink-0"
        >
          <Image
            src="/images/home/evergreen-malaysia-logo-dark.png"
            alt=""
            width={989}
            height={252}
            sizes="(min-width: 640px) 175px, 145px"
            quality={82}
            loading="eager"
            className="h-auto w-[9rem] sm:w-[10.9rem]"
          />
        </Link>
        <SiteNavigation />
      </div>
    </header>
  );
}
