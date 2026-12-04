"use client";

import { Briefcase, Code2, Sparkles, Star, Zap } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { PillButton, SparkleIcon } from "@/components/UiPrimitives";

export function Hero() {
  const { personal, topMarquee } = portfolioData;

  return (
    <>
      <section
        id="inicio"
        className="bg-liquid-dark relative overflow-hidden pt-[110px] pb-16 lg:pt-[124px] lg:pb-20"
      >
        {/* Ambient organic dark liquid arcs */}
        <div className="pointer-events-none absolute -bottom-32 left-[-10%] h-[500px] w-[700px] rounded-full bg-white/[0.03] blur-[110px]" />
        <div className="pointer-events-none absolute top-16 right-[10%] h-[420px] w-[420px] rounded-full bg-[#c6ff2e]/[0.06] blur-[120px]" />

        <div className="relative mx-auto max-w-[1329px] px-6 lg:px-12">
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <p className="mb-3 font-sans text-xl font-semibold text-white sm:text-2xl">
                {personal.greeting}
              </p>

              <h1 className="font-serif text-6xl font-bold leading-[1.06] tracking-tight sm:text-7xl lg:text-[92px]">
                <span className="text-[#c6ff2e]">{personal.firstName}</span>{" "}
                <span className="relative inline-block font-normal text-white">
                  {personal.lastName}
                  {/* Hand-drawn lime squiggle underline matching alex-baena.webflow.io */}
                  <svg
                    viewBox="0 0 180 28"
                    fill="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-4 left-0 w-full max-w-[175px]"
                  >
                    <path
                      d="M4 9C46 5 118 4 172 8C128 13 62 15 44 17C84 18 122 18 148 21C118 23 86 24 72 25"
                      stroke="#c6ff2e"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </h1>

              <div className="mt-9 font-display text-2xl font-extrabold uppercase leading-[1.15] tracking-tight sm:text-4xl lg:text-[42px]">
                <span className="block text-white">
                  {personal.heroSubtitleLine1}
                </span>
                <span className="block text-[#c6ff2e]">
                  {personal.heroSubtitleHighlight}
                </span>
                <span className="block text-white">
                  {personal.heroSubtitleLine3}
                </span>
              </div>

              <p className="mt-6 max-w-xl text-base leading-[1.65] text-zinc-400">
                {personal.subheadline}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <PillButton
                  href="#proyectos"
                  label="VER PROYECTOS"
                  variant="lime"
                />
                <PillButton
                  href="#sobre-mi"
                  label="SOBRE MÍ"
                  variant="outline"
                />
              </div>
            </div>

            {/* Right Visual Card + 3 Floating Glass Badges */}
            <div className="relative mx-auto w-full max-w-[500px] lg:col-span-5 lg:ml-auto">
              <div className="brushed-card relative aspect-[5/6] w-full overflow-hidden rounded-3xl p-7 sm:p-9">
                {/* Ambient studio lighting inside visual frame */}
                <div className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full bg-[#c6ff2e]/20 blur-[90px]" />
                <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-emerald-500/15 blur-[90px]" />

                {/* Subtle vertical editorial poster inside the hero card */}
                <div className="relative flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-black/55 p-6 backdrop-blur-sm">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#c6ff2e]/25 bg-[#c6ff2e]/10 px-3 py-1 font-display text-[11px] font-bold uppercase tracking-wider text-[#c6ff2e]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#c6ff2e]" />
                      Disponible
                    </span>
                    <Code2 className="h-5 w-5 text-zinc-500" />
                  </div>

                  <div className="my-auto py-8">
                    <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
                      GOOD DESIGN · BETTER BUSINESS
                    </p>
                    <p className="mt-4 font-serif text-3xl leading-snug text-white sm:text-4xl">
                      Soluciones{" "}
                      <span className="text-[#c6ff2e]">a la medida</span> de tu
                      marca.
                    </p>
                    <div className="mt-6 h-[2px] w-16 bg-[#c6ff2e]" />
                    <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                      Sitios en WordPress, plataformas web interactivas y
                      presencia digital cuidada al detalle.
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs text-zinc-400">
                    <span>{personal.location}</span>
                    <span className="font-display font-semibold text-[#c6ff2e]">
                      yerko.dev
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating Badge 01 (Top Left) */}
              <div className="hero-glass-badge animate-float-1 absolute top-8 -left-3 z-20 hidden w-[162px] rounded-2xl p-4 sm:block lg:-left-10">
                <div className="flex items-center gap-1 text-[#c6ff2e]">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="h-3 w-3 fill-[#c6ff2e]" />
                  ))}
                </div>
                <p className="mt-2.5 font-display text-2xl font-bold text-white">
                  {personal.heroBadges.topLeft.value}
                </p>
                <p className="mt-0.5 text-xs leading-snug text-zinc-400">
                  {personal.heroBadges.topLeft.label}
                </p>
              </div>

              {/* Floating Badge 02 (Bottom Left) */}
              <div className="hero-glass-badge animate-float-2 absolute bottom-10 -left-3 z-20 hidden w-[162px] rounded-2xl p-4 sm:block lg:-left-10">
                <Briefcase className="h-4 w-4 text-[#c6ff2e]" />
                <p className="mt-2.5 font-display text-2xl font-bold text-white">
                  {personal.heroBadges.bottomLeft.value}
                </p>
                <p className="mt-0.5 text-xs leading-snug text-zinc-400">
                  {personal.heroBadges.bottomLeft.label}
                </p>
              </div>

              {/* Floating Badge 03 (Middle Right) */}
              <div className="hero-glass-badge animate-float-3 absolute top-1/2 -right-3 z-20 hidden w-[166px] -translate-y-1/2 rounded-2xl p-4 sm:block lg:-right-8">
                <Zap className="h-4 w-4 fill-[#c6ff2e] text-[#c6ff2e]" />
                <p className="mt-2.5 font-display text-sm font-bold leading-snug text-white">
                  {personal.heroBadges.right.title}
                </p>
                <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-zinc-400">
                  <Sparkles className="h-3 w-3 text-[#c6ff2e]" />
                  {personal.heroBadges.right.subtitle}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Top Full-Bleed Marquee Band */}
      <div className="marquee-pause overflow-hidden border-y border-white/[0.1] bg-[#050505] py-4">
        <div className="animate-marquee-left items-center">
          {[...topMarquee, ...topMarquee, ...topMarquee, ...topMarquee].map(
            (item, idx) => (
              <div
                key={idx}
                className="flex shrink-0 items-center gap-7 pr-7 font-display text-sm font-bold uppercase tracking-[0.14em] text-white"
              >
                <span>{item}</span>
                <SparkleIcon className="h-3.5 w-3.5 text-[#c6ff2e]" />
              </div>
            )
          )}
        </div>
      </div>
    </>
  );
}
