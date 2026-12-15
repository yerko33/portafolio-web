"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SemssyButton, StarburstLogo } from "@/components/SemssyPrimitives";

const projectSubLinks = [
  { href: "#sitios-demo", label: "Sitios demo" },
  { href: "#paneles-demo", label: "Paneles administrativos" },
  { href: "#proyectos", label: "Personales" },
];

const navLinks = [
  { href: "#servicios", label: "Servicios" },
  { href: "#planes", label: "Planes" },
  { href: "#proceso", label: "Proceso" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(false);
  const [mobileProjectsOpen, setMobileProjectsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setProjectsOpen(false);
      }
    }

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setProjectsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 h-[76px] border-b border-[#B98AC4]/[0.14] bg-[#140E18]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-full max-w-[1240px] items-center justify-between px-6 lg:px-10">
        {/* Brand */}
        <a
          href="#inicio"
          className="inline-flex items-center gap-2.5 text-[18px] font-medium tracking-[-0.025em] text-[#FAF8FB]"
        >
          <StarburstLogo className="h-6 w-6" />
          <span>
            {portfolioData.personal.brand}{" "}
            <span className="font-serif text-[16px] font-normal italic text-[#B98AC4]">
              · {portfolioData.personal.brandSub}
            </span>
          </span>
        </a>

        {/* Center dot-separated nav */}
        <nav
          className="hidden items-center gap-5 md:flex"
          aria-label="Navegación principal"
        >
          {/* Proyectos with Submenu */}
          <div
            ref={dropdownRef}
            className="relative flex items-center gap-5"
            onMouseEnter={() => setProjectsOpen(true)}
            onMouseLeave={() => setProjectsOpen(false)}
          >
            <button
              type="button"
              aria-expanded={projectsOpen}
              aria-haspopup="menu"
              onClick={() => setProjectsOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 py-2 text-[14px] font-medium tracking-[-0.01em] text-[#F1E8F4]/70 transition-colors duration-200 hover:text-[#FAF8FB]"
            >
              <span>Proyectos</span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-[#B98AC4] transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                  projectsOpen ? "rotate-180" : "rotate-0"
                }`}
              />
            </button>

            {/* Dropdown Panel */}
            <div
              role="menu"
              className={`absolute top-full left-0 w-56 origin-top pt-2 transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                projectsOpen
                  ? "pointer-events-auto scale-100 opacity-100"
                  : "pointer-events-none scale-[0.97] opacity-0"
              }`}
            >
              <div className="rounded-[8px] border border-[#B98AC4]/25 bg-[#1A1121]/95 p-1.5 shadow-2xl shadow-black/60 backdrop-blur-xl">
                {projectSubLinks.map((sub) => (
                  <a
                    key={sub.href}
                    href={sub.href}
                    role="menuitem"
                    onClick={() => setProjectsOpen(false)}
                    className="block rounded-[5px] px-3.5 py-2 text-[13.5px] font-medium text-[#F1E8F4]/80 transition-[background-color,color] duration-150 hover:bg-[#601E6E]/45 hover:text-[#FAF8FB]"
                  >
                    {sub.label}
                  </a>
                ))}
              </div>
            </div>

            <span
              aria-hidden="true"
              className="h-1 w-1 rounded-full bg-[#B98AC4]/45"
            />
          </div>

          {navLinks.map((link, idx) => (
            <div key={link.href} className="flex items-center gap-5">
              <a
                href={link.href}
                className="nav-roll text-[14px] font-medium tracking-[-0.01em] text-[#F1E8F4]/70"
              >
                <span className="nav-roll-inner">{link.label}</span>
                <span className="nav-roll-clone" aria-hidden="true">
                  {link.label}
                </span>
              </a>
              {idx < navLinks.length - 1 && (
                <span
                  aria-hidden="true"
                  className="h-1 w-1 rounded-full bg-[#B98AC4]/45"
                />
              )}
            </div>
          ))}
        </nav>

        {/* Right CTA + Mobile Menu */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <SemssyButton
              href="#contacto"
              label="Hablemos"
              variant="secondary"
              size="sm"
            />
          </div>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-[#B98AC4]/25 text-[#FAF8FB] transition-transform duration-150 active:scale-[0.95] md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="border-b border-[#B98AC4]/15 bg-[#140E18]/98 px-6 py-6 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-4">
            {/* Mobile Proyectos Accordion */}
            <div>
              <button
                type="button"
                aria-expanded={mobileProjectsOpen}
                onClick={() => setMobileProjectsOpen((prev) => !prev)}
                className="flex w-full items-center justify-between text-base font-medium text-[#F1E8F4]/85 transition-colors hover:text-[#FAF8FB]"
              >
                <span>Proyectos</span>
                <ChevronDown
                  className={`h-4 w-4 text-[#B98AC4] transition-transform duration-200 ${
                    mobileProjectsOpen ? "rotate-180" : "rotate-0"
                  }`}
                />
              </button>

              {mobileProjectsOpen && (
                <div className="mt-2.5 flex flex-col gap-2.5 border-l border-[#B98AC4]/25 pl-4">
                  {projectSubLinks.map((sub) => (
                    <a
                      key={sub.href}
                      href={sub.href}
                      onClick={() => {
                        setOpen(false);
                        setMobileProjectsOpen(false);
                      }}
                      className="text-sm font-medium text-[#F1E8F4]/70 transition-colors hover:text-[#FAF8FB]"
                    >
                      {sub.label}
                    </a>
                  ))}
                </div>
              )}
            </div>

            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-base font-medium text-[#F1E8F4]/85 transition-colors hover:text-[#FAF8FB]"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2">
              <SemssyButton
                href="#contacto"
                label="Hablemos"
                variant="primary"
                size="sm"
                onClick={() => setOpen(false)}
              />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
