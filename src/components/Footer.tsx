"use client";

import {
  ArrowUpRight,
  Github,
  Instagram,
  Linkedin,
  MessageCircle,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { CrosshairBox, StarburstLogo } from "@/components/SemssyPrimitives";

export function Footer() {
  const { personal } = portfolioData;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#B98AC4]/[0.14] bg-[#140E18] pt-16 pb-10">
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        {/* Top Split Row */}
        <div className="grid gap-12 pb-14 lg:grid-cols-12 lg:gap-0">
          <div className="lg:col-span-6 lg:border-r lg:border-[#B98AC4]/[0.14] lg:pr-14">
            <a
              href="#inicio"
              className="inline-flex items-center gap-2.5 text-xl font-medium tracking-[-0.025em] text-[#FAF8FB]"
            >
              <StarburstLogo className="h-7 w-7" />
              <span>
                {personal.brand}{" "}
                <span className="font-serif text-lg font-normal italic text-[#B98AC4]">
                  · {personal.brandSub}
                </span>
              </span>
            </a>

            <p className="mt-4 max-w-[44ch] text-sm leading-relaxed text-[#F1E8F4]/65">
              Analista Programador. Aplicaciones web modernas en la nube,
              sistemas a medida, paneles administrativos y sitios en WordPress
              desde Chiloé para todo Chile.
            </p>

            {/* Direct WhatsApp CTA Bar (replaces hola@yerko.dev) */}
            <div className="mt-7 flex max-w-md flex-col gap-2.5 sm:flex-row">
              <div className="flex h-[48px] flex-1 items-center gap-2 rounded-[4px] border border-[#B98AC4]/20 bg-[#1D1423]/80 px-4 text-sm text-[#F1E8F4]/85">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#B98AC4]" />
                <span className="truncate tabular-nums">
                  {personal.whatsappDisplay}
                </span>
              </div>
              <a
                href={personal.socials.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-[48px] shrink-0 items-center justify-center gap-2 rounded-[4px] border border-[#B98AC4]/30 bg-[#601E6E] px-5 text-sm font-semibold text-[#FAF8FB] transition-[border-color,background-color,transform] duration-200 hover:bg-[#824391] active:scale-[0.97]"
              >
                Escribir por WhatsApp
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right: 2x2 Italic Serif Social Links */}
          <div className="lg:col-span-6 lg:pl-14">
            <h3 className="text-2xl font-medium tracking-[-0.02em] text-[#FAF8FB]">
              Encuéntrame en ...
            </h3>

            <div className="mt-7 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              <a
                href={personal.socials.github}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between border-b border-[#B98AC4]/20 pb-3 text-[#F1E8F4]/80 transition-colors duration-200 hover:border-[#B98AC4]/60 hover:text-[#FAF8FB]"
              >
                <span className="font-serif text-2xl italic">GitHub</span>
                <Github className="h-4 w-4 text-[#B98AC4] transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>

              <a
                href={personal.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between border-b border-[#B98AC4]/20 pb-3 text-[#F1E8F4]/80 transition-colors duration-200 hover:border-[#B98AC4]/60 hover:text-[#FAF8FB]"
              >
                <span className="font-serif text-2xl italic">LinkedIn</span>
                <Linkedin className="h-4 w-4 text-[#B98AC4] transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>

              <a
                href={personal.socials.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between border-b border-[#B98AC4]/20 pb-3 text-[#F1E8F4]/80 transition-colors duration-200 hover:border-[#B98AC4]/60 hover:text-[#FAF8FB]"
              >
                <span className="font-serif text-2xl italic">
                  Mensaje a WhatsApp
                </span>
                <MessageCircle className="h-4 w-4 text-[#B98AC4] transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>

              <a
                href={personal.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between border-b border-[#B98AC4]/20 pb-3 text-[#F1E8F4]/80 transition-colors duration-200 hover:border-[#B98AC4]/60 hover:text-[#FAF8FB]"
              >
                <span className="font-serif text-2xl italic">Instagram</span>
                <Instagram className="h-4 w-4 text-[#B98AC4] transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Middle Row: 3 Crosshair-Bordered Info Boxes */}
        <div className="grid gap-6 py-6 md:grid-cols-3">
          <CrosshairBox className="bg-[#1D1423]/60 p-6">
            <h4 className="text-sm font-medium uppercase tracking-[0.12em] text-[#B98AC4]">
              Secciones
            </h4>
            <div className="mt-3.5 grid grid-cols-2 gap-y-2 text-sm text-[#F1E8F4]/70">
              <a href="#proyectos" className="hover:text-[#FAF8FB]">
                Proyectos
              </a>
              <a href="#servicios" className="hover:text-[#FAF8FB]">
                Servicios
              </a>
              <a href="#planes" className="hover:text-[#FAF8FB]">
                Planes
              </a>
              <a href="#sobre-mi" className="hover:text-[#FAF8FB]">
                Sobre mí
              </a>
            </div>
          </CrosshairBox>

          <CrosshairBox className="bg-[#1D1423]/60 p-6">
            <h4 className="text-sm font-medium uppercase tracking-[0.12em] text-[#B98AC4]">
              Canales Directos
            </h4>
            <div className="mt-3.5 space-y-2 text-sm text-[#F1E8F4]/70">
              <a
                href={personal.socials.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#FAF8FB]"
              >
                WhatsApp · {personal.whatsappDisplay}
                <ArrowUpRight className="h-3.5 w-3.5 text-[#B98AC4]" />
              </a>
              <a
                href={personal.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 hover:text-[#FAF8FB]"
              >
                Instagram · @yocis.2026
                <ArrowUpRight className="h-3.5 w-3.5 text-[#B98AC4]" />
              </a>
            </div>
          </CrosshairBox>

          <CrosshairBox className="bg-[#1D1423]/60 p-6">
            <h4 className="text-sm font-medium uppercase tracking-[0.12em] text-[#B98AC4]">
              Ubicación
            </h4>
            <div className="mt-3.5 space-y-1.5 text-sm text-[#F1E8F4]/70">
              <p>{personal.location}</p>
              <p>Proyectos para negocios en todo Chile y Latinoamérica</p>
            </div>
          </CrosshairBox>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-[#B98AC4]/[0.12] pt-6 text-xs text-[#F1E8F4]/55 sm:flex-row">
          <p>
            © {year}{" "}
            <span className="text-[#FAF8FB]">{personal.name}</span> · Analista
            Programador &amp; Desarrollo Web a Medida.
          </p>

          <div className="flex items-center gap-4">
            <a href="#inicio" className="hover:text-[#FAF8FB]">
              Inicio
            </a>
            <span aria-hidden="true">•</span>
            <a href="#planes" className="hover:text-[#FAF8FB]">
              Planes
            </a>
            <span aria-hidden="true">•</span>
            <a href="#contacto" className="hover:text-[#FAF8FB]">
              Contacto
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
