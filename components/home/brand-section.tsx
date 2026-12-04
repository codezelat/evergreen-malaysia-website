import { LampDesk, Lightbulb, WashingMachine, Zap, type LucideIcon } from "lucide-react";
import { brands } from "@/lib/company";

const icons = {
  lighting: Lightbulb,
  electric: Zap,
  appliance: WashingMachine,
  "ev-lighting": LampDesk,
} satisfies Record<(typeof brands)[number]["id"], LucideIcon>;

export function BrandSection() {
  return (
    <section id="brands" aria-labelledby="brands-heading" className="bg-mist py-14 sm:py-20">
      <div className="site-container">
        <h2 id="brands-heading" className="section-title mb-7 sm:mb-9">
          Our brands
        </h2>
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-evergreen-950/12 bg-evergreen-950/12 md:grid-cols-4">
          {brands.map(({ id, name }) => {
            const Icon = icons[id];
            return (
              <li key={id} className="flex min-w-0 flex-col items-start gap-4 bg-white/85 px-4 py-5 sm:px-6 sm:py-7">
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-evergreen-800/20 text-evergreen-800">
                  <Icon aria-hidden="true" className="size-5" strokeWidth={1.65} />
                </span>
                <span className="max-w-[17ch] text-sm leading-snug font-semibold sm:text-base">{name}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
