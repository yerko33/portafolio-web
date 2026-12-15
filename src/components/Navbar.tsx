"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SemssyButton, StarburstLogo } from "@/components/SemssyPrimitives";

const navLinks = [
  { href: "#proyectos", label: "Proyectos" },
  { href: "#servicios", label: "Servicios" },
  { href: "#planes", label: "Planes" },
  { href: "#sobre-mi", label: "Sobre mí" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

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
