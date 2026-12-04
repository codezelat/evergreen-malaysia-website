import Image from "next/image";
import { ArrowLink } from "@/components/ui/arrow-link";
import { companyBrief } from "@/lib/company";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="content-auto bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="site-container">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <p className="eyebrow">Company brief</p>
            <h2
              id="about-heading"
              className="section-title mt-3 text-[clamp(2rem,4vw,3.5rem)]"
            >
              Evergreen Malaysia
            </h2>
          </div>
          <div>
            <p className="body-copy">
              Delivering quality products worldwide since 2005. {companyBrief}
            </p>
            <ArrowLink href="/about-us" className="mt-8">
              Read More About Us
            </ArrowLink>
          </div>
        </div>

        <div className="mt-14 sm:mt-16">
          <div className="relative aspect-[16/6.2] min-h-64 overflow-hidden">
            <Image
              src="/images/home/about-evening.webp"
              alt="A warmly lit contemporary living space"
              fill
              quality={90}
              sizes="(max-width: 768px) 100vw, 1248px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
