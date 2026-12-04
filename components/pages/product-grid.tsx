import {
  Armchair, ArrowUpRight, CarFront, Cpu, Gift, Grid2X2, Lightbulb, PlugZap,
  Settings, SolarPanel, Wind, type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import { productCategories } from "@/lib/company";

const visuals = {
  lighting: { icon: Lightbulb, alt: "Opal-glass lamp with a brass base" },
  "electrical-accessories": { icon: PlugZap, alt: "Switch, wall socket and electrical cable" },
  electronic: { icon: Cpu, alt: "Circuit board and electronic modules" },
  furniture: { icon: Armchair, alt: "Olive upholstered lounge chair" },
  tile: { icon: Grid2X2, alt: "Ceramic tile samples in three finishes" },
  machinery: { icon: Settings, alt: "Industrial electric motor with cooling fins" },
  "vehicle-spare-parts": { icon: CarFront, alt: "Automotive brake disc and wheel bearing" },
  "solar-product": { icon: SolarPanel, alt: "Framed photovoltaic solar panel" },
  "gift-items": { icon: Gift, alt: "Paper gift boxes with a textile ribbon" },
  "pneumatic-items": { icon: Wind, alt: "Pneumatic cylinder, fittings and tubing" },
} satisfies Record<(typeof productCategories)[number]["id"], { icon: LucideIcon; alt: string }>;

const solutionCard =
  "focus-ring group flex h-full min-h-28 flex-col items-start justify-between gap-4 border border-evergreen-900/15 bg-mist px-4 py-4 text-evergreen-950 transition-colors hover:border-evergreen-800/65 hover:bg-white sm:min-h-32 sm:px-5";

export function ProductGrid({ catalogue = false }: { catalogue?: boolean }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
      {productCategories.map(({ id, name }) => {
        const { icon: Icon, alt } = visuals[id];

        if (catalogue) {
          return (
            <li key={id} id={id} className="trade-anchor min-w-0 border border-evergreen-900/15 bg-white text-evergreen-950">
              <figure>
                <div className="relative aspect-[4/3] overflow-hidden bg-mist">
                  <Image
                    src={`/images/pages/product-${id}.webp`}
                    alt={alt}
                    fill
                    sizes="(min-width: 86rem) 237px, (min-width: 64rem) 18vw, (min-width: 40rem) 30vw, 45vw"
                    quality={82}
                    className="object-cover"
                  />
                </div>
                <figcaption className="flex min-h-13 items-center px-3 py-3 text-sm leading-snug font-semibold sm:px-4">
                  {name}
                </figcaption>
              </figure>
            </li>
          );
        }

        return (
          <li key={id} className="min-w-0">
            <a href={`/products#${id}`} className={solutionCard}>
              <span className="flex w-full items-center justify-between gap-3">
                <Icon aria-hidden="true" className="size-6 text-evergreen-800" strokeWidth={1.65} />
                <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-evergreen-800 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
              <span className="text-sm font-semibold leading-snug">{name}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
