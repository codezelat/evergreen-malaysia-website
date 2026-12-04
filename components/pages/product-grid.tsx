import {
  Armchair, ArrowUpRight, CarFront, Cpu, Gift, Grid2X2, Lightbulb, PlugZap,
  Settings, SolarPanel, Wind, type LucideIcon,
} from "lucide-react";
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

const card = "flex min-h-28 flex-col items-start justify-between gap-4 border border-evergreen-900/15 bg-mist px-4 py-4 text-evergreen-950 sm:min-h-32 sm:px-5";

export function ProductGrid({ catalogue = false }: { catalogue?: boolean }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
      {productCategories.map(({ id, name }) => {
        const Icon = icons[id];
        const label = <span className="text-sm font-semibold leading-snug">{name}</span>;

        return (
          <li key={id} id={catalogue ? id : undefined} className="trade-anchor min-w-0">
            {catalogue ? (
              <div className={`${card} h-full`}>
                <Icon aria-hidden="true" className="size-6 text-evergreen-800" strokeWidth={1.65} />
                {label}
              </div>
            ) : (
              <a
                href={`/products#${id}`}
                className={`${card} focus-ring group h-full transition-colors hover:border-evergreen-800/65 hover:bg-white`}
              >
                <span className="flex w-full items-center justify-between gap-3">
                  <Icon aria-hidden="true" className="size-6 text-evergreen-800" strokeWidth={1.65} />
                  <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-evergreen-800 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
                {label}
              </a>
            )}
          </li>
        );
      })}
    </ul>
  );
}
