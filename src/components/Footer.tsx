"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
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
              <span>{personal.brand}</span>
            </a>

            <p className="mt-4 max-w-[44ch] text-sm leading-relaxed text-[#F1E8F4]/65">
              Analista Programador. Sitios web en WordPress y sistemas a medida
              diseñados para cuidar tu marca y fortalecer tu presencia en
              internet.
            </p>

            {/* Quick Copy Email Row */}
            <div className="mt-7 flex max-w-md flex-col gap-2.5 sm:flex-row">
              <div className="flex h-[48px] flex-1 items-center rounded-[4px] border border-[#B98AC4]/20 bg-[#1D1423]/80 px-4 text-sm text-[#F1E8F4]/85">
                <span className="truncate">{personal.email}</span>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex h-[48px] shrink-0 items-center justify-center gap-2 rounded-[4px] border border-[#B98AC4]/30 bg-[#381343]/40 px-5 text-sm font-semibold text-[#FAF8FB] transition-[border-color,background-color,transform] duration-200 hover:border-[#B98AC4]/65 hover:bg-[#601E6E]/55 active:scale-[0.97]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#B98AC4]" />
                    Copiado
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#B98AC4]" />
                    Copiar
                  </>
                )}
              </button>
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
                href={personal.socials.instagram || "#contacto"}
                {...(personal.socials.instagram
                  ? { target: "_blank", rel: "noreferrer" }
                  : {})}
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
              <a href="#sobre-mi" className="hover:text-[#FAF8FB]">
                Sobre mí
              </a>
              <a href="#proceso" className="hover:text-[#FAF8FB]">
                Proceso
              </a>
            </div>
          </CrosshairBox>

          <CrosshairBox className="bg-[#1D1423]/60 p-6">
            <h4 className="text-sm font-medium uppercase tracking-[0.12em] text-[#B98AC4]">
              Contacto
            </h4>
            <div className="mt-3.5 space-y-2 text-sm text-[#F1E8F4]/70">
              <a
                href={`mailto:${personal.email}`}
                className="block hover:text-[#FAF8FB]"
              >
                {personal.email}
              </a>
              <a
                href={personal.socials.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#FAF8FB]"
              >
                github.com/yerko33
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
              <p>Proyectos para clientes en Chile y Latinoamérica</p>
            </div>
          </CrosshairBox>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-[#B98AC4]/[0.12] pt-6 text-xs text-[#F1E8F4]/55 sm:flex-row">
          <p>
            © {year} <span className="text-[#FAF8FB]">{personal.name}</span> ·
            Analista Programador &amp; Desarrollo Web a Medida.
          </p>

          <div className="flex items-center gap-4">
            <a href="#inicio" className="hover:text-[#FAF8FB]">
              Inicio
            </a>
            <span aria-hidden="true">•</span>
            <a href="#proyectos" className="hover:text-[#FAF8FB]">
              Proyectos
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
