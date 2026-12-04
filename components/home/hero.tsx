import { ArrowUpRight, Box, BriefcaseBusiness, Clock3, Users } from "lucide-react";
import { ResponsiveHeroImage } from "@/components/pages/responsive-hero-image";
import { heroImage } from "@/lib/company";

const stats = [
  { value: "25+", label: "Years in manufacturing", icon: Clock3 },
  { value: "600+", label: "Products", icon: Box },
  { value: "1,000+", label: "Projects", icon: BriefcaseBusiness },
  { value: "5,500+", label: "Clients", icon: Users },
];

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative min-h-svh overflow-hidden bg-evergreen-950 text-white"
    >
      <ResponsiveHeroImage src={heroImage.src} mobileSrc={heroImage.mobileSrc} alt={heroImage.alt} />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,13,9,.86)_0%,rgba(6,13,9,.54)_43%,rgba(6,13,9,.08)_78%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(5,12,8,.64)_0%,transparent_45%)]" />

      <div className="site-container relative z-10 flex min-h-svh flex-col justify-end pb-14 pt-32 lg:pb-16">
        <div className="max-w-[38rem]">
          <h1
            id="hero-heading"
            className="max-w-[15ch] text-[clamp(2.55rem,6.6vw,4.85rem)] font-bold text-balance leading-[0.94] tracking-[-0.058em]"
          >
            Delivering quality products worldwide
          </h1>
          <p className="mt-6 max-w-[34rem] text-sm font-medium leading-7 text-white/78 sm:text-base">
            Your trade liaison in China and Hong Kong.
          </p>
          <a
            href="#solutions"
            className="focus-ring group mt-7 inline-flex items-center gap-3 text-[0.72rem] font-bold uppercase tracking-[0.08em]"
          >
            Explore Our Solutions
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>

        <ul
          aria-label="Evergreen at a glance"
          className="mt-12 grid max-w-[45rem] grid-cols-2 gap-x-5 gap-y-7 border-t border-white/20 pt-7 sm:grid-cols-4"
        >
          {stats.map(({ value, label, icon: Icon }) => (
            <li key={label} className="flex items-center gap-3">
              <Icon
                aria-hidden="true"
                className="size-6 shrink-0 text-evergreen-500"
                strokeWidth={1.5}
              />
              <div>
                <p className="text-[0.62rem] font-medium text-white/62">
                  {label}
                </p>
                <p className="text-lg font-bold tracking-tight">{value}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
