"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Github, Globe, Linkedin, Mail } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { CrosshairBox, StarburstLogo } from "@/components/SemssyPrimitives";

export function Footer() {
  const { personal } = portfolioData;
  const year = new Date().getFullYear();
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback silencioso
    }
  }

  return (
    <footer className="semssy-section-glow border-t border-[#FFF9F2]/[0.08] pt-20 pb-12">
      <div className="mx-auto max-w-[1296px] px-6 lg:px-10">
        {/* Top Split Row */}
        <div className="grid gap-12 pb-16 lg:grid-cols-12 lg:gap-0">
          {/* Left: Brand + Tagline + Quick Email Copy Bar */}
          <div className="lg:col-span-6 lg:border-r lg:border-[#FFF9F2]/[0.1] lg:pr-14">
            <a
              href="#inicio"
              className="inline-flex items-center gap-3 text-2xl font-medium tracking-[-0.03em] text-[#FFF9F2]"
            >
              <StarburstLogo className="h-8 w-8" />
              <span>{personal.brand}</span>
            </a>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#FFF9F2]/60">
              Analista Programador. Sitios web en WordPress y sistemas a medida
              diseñados para cuidar tu marca y fortalecer tu presencia en
              internet.
            </p>

            {/* Quick Copy Email Row matching Semssy inline subscribe bar */}
            <div className="mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
              <div className="flex h-[56px] flex-1 items-center border border-[#FFF9F2]/[0.12] bg-[#FFF9F2]/[0.04] px-4 text-sm text-[#FFF9F2]/80">
                <span className="truncate">{personal.email}</span>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex h-[56px] shrink-0 items-center justify-center gap-2.5 rounded-[2px] border border-[#FFF9F2]/25 bg-[#15141A]/60 px-6 text-sm font-semibold text-[#FFF9F2] transition-colors hover:border-[#FFF9F2]/55 hover:bg-[#FFF9F2]/[0.06]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" />
                    Copiado
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copiar
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right: Follow / Links 2x2 Italic Serif Grid */}
          <div className="lg:col-span-6 lg:pl-14">
            <h3 className="text-3xl font-medium tracking-[-0.03em] text-[#FFF9F2]/85">
              Encuéntrame en ...
            </h3>

            <div className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              <a
                href={personal.socials.github}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between border-b border-[#FFF9F2]/[0.12] pb-3.5 text-[#FFF9F2]/80 transition-colors hover:border-[#FFF9F2]/45 hover:text-[#FFF9F2]"
              >
                <span className="font-serif text-2xl italic">GitHub</span>
                <Github className="h-4 w-4 text-[#FFF9F2]/60 transition-transform group-hover:translate-x-0.5 group-hover:text-[#FFF9F2]" />
              </a>

              <a
                href={personal.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between border-b border-[#FFF9F2]/[0.12] pb-3.5 text-[#FFF9F2]/80 transition-colors hover:border-[#FFF9F2]/45 hover:text-[#FFF9F2]"
              >
                <span className="font-serif text-2xl italic">LinkedIn</span>
                <Linkedin className="h-4 w-4 text-[#FFF9F2]/60 transition-transform group-hover:translate-x-0.5 group-hover:text-[#FFF9F2]" />
              </a>

              <a
                href={`mailto:${personal.email}`}
                className="group flex items-center justify-between border-b border-[#FFF9F2]/[0.12] pb-3.5 text-[#FFF9F2]/80 transition-colors hover:border-[#FFF9F2]/45 hover:text-[#FFF9F2]"
              >
                <span className="font-serif text-2xl italic">Correo</span>
                <Mail className="h-4 w-4 text-[#FFF9F2]/60 transition-transform group-hover:translate-x-0.5 group-hover:text-[#FFF9F2]" />
              </a>

              <a
                href="#proyectos"
                className="group flex items-center justify-between border-b border-[#FFF9F2]/[0.12] pb-3.5 text-[#FFF9F2]/80 transition-colors hover:border-[#FFF9F2]/45 hover:text-[#FFF9F2]"
              >
                <span className="font-serif text-2xl italic">Portafolio</span>
                <Globe className="h-4 w-4 text-[#FFF9F2]/60 transition-transform group-hover:translate-x-0.5 group-hover:text-[#FFF9F2]" />
              </a>
            </div>
          </div>
        </div>

        {/* Middle Row: 3 Crosshair-Bordered Info Boxes */}
        <div className="grid gap-8 py-8 md:grid-cols-3">
          <CrosshairBox className="bg-[#15141A]/50 p-7">
            <h4 className="text-base font-medium text-[#FFF9F2]/90">
              Secciones
            </h4>
            <div className="mt-4 grid grid-cols-2 gap-y-2.5 text-sm text-[#FFF9F2]/60">
              <a href="#sobre-mi" className="hover:text-[#FFF9F2]">
                Sobre mí
              </a>
              <a href="#servicios" className="hover:text-[#FFF9F2]">
                Servicios
              </a>
              <a href="#proyectos" className="hover:text-[#FFF9F2]">
                Portafolio
              </a>
              <a href="#proceso" className="hover:text-[#FFF9F2]">
                Proceso
              </a>
            </div>
          </CrosshairBox>

          <CrosshairBox className="bg-[#15141A]/50 p-7">
            <h4 className="text-base font-medium text-[#FFF9F2]/90">
              Contacto
            </h4>
            <div className="mt-4 space-y-2 text-sm text-[#FFF9F2]/60">
              <a
                href={`mailto:${personal.email}`}
                className="block hover:text-[#FFF9F2]"
              >
                {personal.email}
              </a>
              <a
                href={personal.socials.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#FFF9F2]"
              >
                github.com/yerko33
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </CrosshairBox>

          <CrosshairBox className="bg-[#15141A]/50 p-7">
            <h4 className="text-base font-medium text-[#FFF9F2]/90">
              Ubicación
            </h4>
            <div className="mt-4 space-y-1.5 text-sm text-[#FFF9F2]/60">
              <p>{personal.location}</p>
              <p>Proyectos para clientes en todo Chile y Latinoamérica</p>
            </div>
          </CrosshairBox>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#FFF9F2]/[0.08] pt-7 text-xs text-[#FFF9F2]/55 sm:flex-row">
          <p>
            © {year} <span className="text-[#FFF9F2]">{personal.name}</span> ·
            Analista Programador &amp; Desarrollo Web a Medida.
          </p>

          <div className="flex items-center gap-4">
            <a href="#inicio" className="hover:text-[#FFF9F2]">
              Inicio
            </a>
            <span aria-hidden="true">•</span>
            <a href="#proyectos" className="hover:text-[#FFF9F2]">
              Proyectos
            </a>
            <span aria-hidden="true">•</span>
            <a href="#contacto" className="hover:text-[#FFF9F2]">
              Contacto
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
