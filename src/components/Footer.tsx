import { ArrowUp, Github } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function Footer() {
  const { personal } = portfolioData;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-black pt-14 pb-10">
      <div className="mx-auto max-w-[1329px] px-6 lg:px-12">
        {/* Giant Gradient Wordmark + Lime Circular Social Button */}
        <div className="flex flex-col items-center justify-center gap-6 pb-12 sm:flex-row">
          <p className="footer-wordmark select-none text-center font-display text-6xl leading-none tracking-tight sm:text-8xl lg:text-[132px]">
            <span className="font-extrabold">{personal.brandFirst}</span>{" "}
            <span className="font-light">{personal.brandSecond}</span>
          </p>

          <a
            href={personal.socials.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#c6ff2e] text-black transition-transform hover:scale-105 hover:bg-[#d8ff63] sm:h-16 sm:w-16"
          >
            <Github className="h-6 w-6" />
          </a>
        </div>

        {/* Bottom Legal & Nav Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-7 text-xs text-zinc-400 sm:flex-row">
          <p>
            © {year} <strong className="text-white">{personal.name}</strong> ·
            Analista Programador &amp; Soluciones Web a Medida.
          </p>

          <div className="flex flex-wrap items-center gap-6 font-display text-[11px] font-bold uppercase tracking-[0.08em] text-zinc-300">
            <a href="#sobre-mi" className="transition-colors hover:text-[#c6ff2e]">
              Sobre mí
            </a>
            <a href="#servicios" className="transition-colors hover:text-[#c6ff2e]">
              Servicios
            </a>
            <a href="#proyectos" className="transition-colors hover:text-[#c6ff2e]">
              Portafolio
            </a>
            <a
              href="#inicio"
              className="inline-flex items-center gap-1 text-[#c6ff2e] transition-opacity hover:opacity-80"
            >
              Arriba
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
