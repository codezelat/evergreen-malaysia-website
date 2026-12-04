"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { aboutSections, primaryNavigation } from "@/lib/company";

const navigationLink =
  "focus-ring relative flex min-h-16 items-center text-xl font-semibold text-white aria-[current=page]:text-evergreen-500 md:min-h-11 md:text-[0.69rem] md:tracking-[0.025em] md:text-white/85 md:hover:text-white md:aria-[current=page]:text-white md:after:absolute md:after:inset-x-0 md:after:bottom-1 md:after:h-px md:after:scale-x-0 md:after:bg-evergreen-500 md:after:transition-transform md:hover:after:scale-x-100 md:aria-[current=page]:after:scale-x-100";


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

  useEffect(() => {
    const mobileViewport = window.matchMedia("(max-width: 767px)");
    if (!mobileOpen || !mobileViewport.matches) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    mobileViewport.addEventListener("change", closeMenus);

    return () => {
      document.body.style.overflow = originalOverflow;
      mobileViewport.removeEventListener("change", closeMenus);
    };
  }, [mobileOpen]);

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
        className={`absolute inset-x-0 top-full h-[calc(100svh-4.65rem)] overflow-y-auto bg-evergreen-950 px-[var(--page-gutter)] pt-4 md:static md:block md:h-auto md:overflow-visible md:bg-transparent md:p-0 ${mobileOpen ? "block" : "hidden"}`}
      >
        <ul className="divide-y divide-white/10 border-y border-white/10 md:flex md:items-center md:gap-6 md:divide-y-0 md:border-0 lg:gap-8">
          {primaryNavigation.map(({ label, href }) => (
            <li key={href} className="relative py-1 md:py-0">
              {href === "/contact-us" ? (
                <Link
                  href={href}
                  prefetch={false}
                  onClick={closeMenus}
                  aria-current={pathname === href ? "page" : undefined}
                  className="focus-ring flex min-h-16 items-center text-xl font-semibold text-evergreen-500 md:inline-flex md:min-h-9 md:bg-evergreen-800 md:px-4 md:text-[0.67rem] md:font-bold md:tracking-[0.06em] md:text-white md:uppercase md:transition-colors md:hover:bg-evergreen-900"
                >
                  {label}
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
                  className="mb-2 border-l border-white/20 pl-3 md:absolute md:top-full md:left-0 md:min-w-72 md:border md:bg-evergreen-950 md:p-2 md:shadow-lg"
                >
                  {aboutSections.map(({ id, title }) => (
                    <li key={id}>
                      <a
                        href={`/about-us#${id}`}
                        onClick={closeMenus}
                        className="focus-ring flex min-h-11 items-center px-3 py-2 text-sm font-medium text-white/90 hover:bg-evergreen-800 hover:text-white"
                      >
                        {title}
                      </a>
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
