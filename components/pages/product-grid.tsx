import {
  Armchair, ArrowUpRight, CarFront, Cpu, Gift, Grid2X2, Lightbulb, PlugZap,
  Settings, SolarPanel, Wind, type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { productCategories } from "@/lib/company";

const icons = {
  lighting: Lightbulb,
  "electrical-accessories": PlugZap,
  electronic: Cpu,
  furniture: Armchair,
  tile: Grid2X2,
  machinery: Settings,
  "vehicle-spare-parts": CarFront,
  "solar-product": SolarPanel,
  "gift-items": Gift,
  "pneumatic-items": Wind,
} satisfies Record<(typeof productCategories)[number]["id"], LucideIcon>;

export function ProductGrid({ catalogue = false }: { catalogue?: boolean }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
      {productCategories.map(({ id, name }) => {
        const Icon = icons[id];

        return (
          <li key={id} id={catalogue ? id : undefined} className="trade-anchor min-w-0 rounded-md">
            <Link
              href={catalogue ? `/contact-us?product=${id}#enquiry` : `/products#${id}`}
              prefetch={false}
              aria-label={catalogue ? `Enquire about ${name}` : undefined}
              className="focus-ring group flex h-full min-h-29 flex-col justify-between gap-4 rounded-md border border-evergreen-950/15 bg-white p-3.5 text-evergreen-950 transition-colors hover:border-evergreen-800/60 hover:bg-[#f4f8f0] sm:min-h-32 sm:p-5"
            >
              <span className="flex items-start justify-between gap-2">
                <span className="grid size-10 place-items-center rounded-md bg-mist text-evergreen-800">
                  <Icon aria-hidden="true" className="size-5" strokeWidth={1.65} />
                </span>
                <ArrowUpRight aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-evergreen-800 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
              <span className="text-sm font-semibold leading-snug">{name}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
