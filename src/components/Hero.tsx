import { ArrowDownRight, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function Hero() {
  const { personal } = portfolioData;

  return (
    <section
      id="inicio"
      className="relative flex min-h-[92vh] items-center overflow-hidden pt-24 pb-20"
    >
      {/* Background architectural grid & subtle radial glow */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_75%_60%_at_50%_20%,#000_40%,transparent_100%)]" />
      <div className="pointer-events-none absolute top-[-10%] left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-sky-500/15 blur-[120px]" />
      <div className="pointer-events-none absolute top-[18%] right-[8%] h-[260px] w-[260px] rounded-full bg-indigo-500/10 blur-[100px]" />

      <div className="relative mx-auto w-full max-w-6xl px-6">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {personal.availability}
          </div>

          <p className="mb-3 font-mono text-sm text-sky-400">
            Hola, soy {personal.name} · {personal.role}
          </p>

          <h1 className="text-4xl font-bold tracking-tight text-zinc-50 sm:text-6xl sm:leading-[1.08]">
            {personal.headline
              .split(personal.highlightPhrase)
              .map((part, index, arr) =>
                index < arr.length - 1 ? (
                  <span key={index}>
                    {part}
                    <span className="bg-gradient-to-r from-sky-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
                      {personal.highlightPhrase}
                    </span>
                  </span>
                ) : (
                  <span key={index}>{part}</span>
                )
              )}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            {personal.subheadline}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#proyectos"
              className="group inline-flex items-center gap-2 rounded-full bg-zinc-100 px-6 py-3 text-sm font-semibold text-zinc-950 transition-all hover:bg-sky-400"
            >
              Ver proyectos
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href="#contacto"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-medium text-zinc-200 transition-all hover:border-white/30 hover:bg-white/[0.07]"
            >
              Contactar
            </a>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-6 border-t border-white/[0.07] pt-8 text-sm text-zinc-400">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-zinc-500" />
              <span>{personal.location}</span>
            </div>

            <div className="hidden h-4 w-px bg-white/10 sm:block" />

            <div className="flex items-center gap-3">
              <a
                href={personal.socials.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-white/[0.02] px-3 py-1.5 text-xs text-zinc-300 transition-colors hover:border-sky-400/40 hover:text-white"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>
              <a
                href={personal.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-white/[0.02] px-3 py-1.5 text-xs text-zinc-300 transition-colors hover:border-sky-400/40 hover:text-white"
              >
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn
              </a>
              <a
                href={`mailto:${personal.email}`}
                aria-label="Enviar correo"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-white/[0.02] px-3 py-1.5 text-xs text-zinc-300 transition-colors hover:border-sky-400/40 hover:text-white"
              >
                <Mail className="h-3.5 w-3.5" />
                Email
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
