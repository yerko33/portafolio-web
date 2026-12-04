"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { PillButton } from "@/components/UiPrimitives";

const navLinks = [
  { href: "#inicio", id: "inicio", label: "INICIO" },
  { href: "#sobre-mi", id: "sobre-mi", label: "SOBRE MÍ" },
  { href: "#servicios", id: "servicios", label: "SERVICIOS" },
  { href: "#proyectos", id: "proyectos", label: "PORTAFOLIO" },
  { href: "#preguntas", id: "preguntas", label: "FAQ" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState("inicio");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 24);
      const scrollPos = window.scrollY + 180;
      for (let i = navLinks.length - 1; i >= 0; i--) {
        const el = document.getElementById(navLinks[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(navLinks[i].id);
          break;
        }
      }
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 h-[74px] transition-all duration-300 ${
        scrolled
          ? "border-b border-white/[0.08] bg-black/80 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1329px] items-center justify-between px-6 lg:px-12">
        {/* Logo */}
        <a
          href="#inicio"
          className="inline-flex items-center gap-2 font-display text-lg tracking-wide text-white"
        >
          <span className="font-extrabold">{portfolioData.personal.brandFirst}</span>
          <span className="font-light text-zinc-200">
            {portfolioData.personal.brandSecond}
          </span>
          <span className="h-2 w-2 rounded-full bg-[#c6ff2e]" />
        </a>

        {/* Center Nav */}
        <nav className="hidden items-center gap-9 md:flex" aria-label="Navegación principal">
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`nav-roll font-display text-[12px] font-bold uppercase tracking-[0.08em] ${
                  isActive ? "text-[#c6ff2e]" : "text-white"
                }`}
              >
                <span className="nav-roll-inner">{link.label}</span>
                <span className="nav-roll-clone" aria-hidden="true">
                  {link.label}
                </span>
              </a>
            );
          })}
        </nav>

        {/* Right CTA + Mobile Trigger */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <PillButton href="#contacto" label="HABLEMOS" variant="lime" size="sm" />
          </div>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#c6ff2e] text-black transition-transform active:scale-95 md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="border-b border-white/10 bg-black/95 px-6 py-6 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`font-display text-sm font-bold uppercase tracking-[0.08em] ${
                  activeId === link.id ? "text-[#c6ff2e]" : "text-zinc-200"
                }`}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2">
              <PillButton
                href="#contacto"
                label="HABLEMOS"
                variant="lime"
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
