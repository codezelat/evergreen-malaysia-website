"use client";

import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { aboutSections, primaryNavigation } from "@/lib/company";

const navigationLink =
  "focus-ring inline-flex min-h-11 items-center px-3 text-sm font-semibold text-evergreen-950 transition-colors hover:text-evergreen-800 aria-[current=page]:text-evergreen-800 aria-[current=page]:underline aria-[current=page]:underline-offset-8";

export function SiteNavigation() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const navigationRef = useRef<HTMLDivElement>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  const aboutToggleRef = useRef<HTMLButtonElement>(null);

  function closeMenus() {
    setMobileOpen(false);
    setAboutOpen(false);
  }

  useEffect(() => {
    if (!mobileOpen && !aboutOpen) return;

    function handleOutside(event: PointerEvent) {
      if (event.target instanceof Node && !navigationRef.current?.contains(event.target)) {
        closeMenus();
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (aboutOpen) {
        setAboutOpen(false);
        aboutToggleRef.current?.focus();
      } else {
        setMobileOpen(false);
        mobileToggleRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("pointerdown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [aboutOpen, mobileOpen]);

  return (
    <div ref={navigationRef}>
      <button
        ref={mobileToggleRef}
        type="button"
        aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-controls="primary-navigation"
        aria-expanded={mobileOpen}
        onClick={() => {
          setMobileOpen(!mobileOpen);
          setAboutOpen(false);
        }}
        className="focus-ring grid size-11 place-items-center md:hidden"
      >
        {mobileOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      <nav
        id="primary-navigation"
        aria-label="Primary navigation"
        className={`absolute inset-x-0 top-full max-h-[calc(100svh-4.5rem)] overflow-y-auto border-b border-evergreen-950/12 bg-white px-[var(--page-gutter)] py-3 shadow-lg md:static md:block md:max-h-none md:overflow-visible md:border-0 md:p-0 md:shadow-none ${mobileOpen ? "block" : "hidden"}`}
      >
        <ul className="divide-y divide-evergreen-950/10 md:flex md:items-center md:gap-3 md:divide-y-0 lg:gap-6">
          {primaryNavigation.map(({ label, href }) => (
            <li key={href} className="relative py-1 md:py-0">
              {href === "/contact-us" ? (
                <Link
                  href={href}
                  prefetch={false}
                  onClick={closeMenus}
                  aria-current={pathname === href ? "page" : undefined}
                  className="trade-button my-2 md:my-0"
                >
                  {label}
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </Link>
              ) : (
                <div className="flex items-center justify-between md:justify-start">
                  <Link
                    href={href}
                    prefetch={false}
                    onClick={closeMenus}
                    aria-current={pathname === href ? "page" : undefined}
                    className={`${navigationLink} ${href === "/about-us" ? "md:pr-0" : ""}`}
                  >
                    {label}
                  </Link>
                  {href === "/about-us" && (
                    <button
                      ref={aboutToggleRef}
                      type="button"
                      aria-label="About submenu"
                      aria-controls="about-submenu"
                      aria-expanded={aboutOpen}
                      onClick={() => setAboutOpen(!aboutOpen)}
                      className="focus-ring grid size-11 place-items-center md:w-8"
                    >
                      <ChevronDown aria-hidden="true" className={`size-4 transition-transform ${aboutOpen ? "rotate-180" : ""}`} />
                    </button>
                  )}
                </div>
              )}
              {href === "/about-us" && (
                <ul
                  id="about-submenu"
                  hidden={!aboutOpen}
                  className="mb-2 border-l border-evergreen-950/15 pl-3 md:absolute md:top-full md:left-0 md:mt-2 md:min-w-72 md:rounded-md md:border md:bg-white md:p-2 md:shadow-lg"
                >
                  {aboutSections.map(({ id, title }) => (
                    <li key={id}>
                      <Link
                        href={`/about-us#${id}`}
                        prefetch={false}
                        onClick={closeMenus}
                        className="focus-ring flex min-h-11 items-center rounded-sm px-3 py-2 text-sm font-medium hover:bg-mist"
                      >
                        {title}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
