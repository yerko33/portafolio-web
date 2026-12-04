"use client";

import { useEffect, useRef, useState } from "react";
import { Cpu, Globe, Layout, Sparkles } from "lucide-react";
import { portfolioData, type ExpertiseSkill } from "@/data/portfolio";
import { Reveal, SectionDivider } from "@/components/UiPrimitives";

const iconMap = {
  globe: Globe,
  cpu: Cpu,
  layout: Layout,
  sparkles: Sparkles,
};

export function AboutSkills() {
  const { about } = portfolioData;
  const barRef = useRef<HTMLDivElement>(null);
  const [animateBars, setAnimateBars] = useState(false);

  useEffect(() => {
    const el = barRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimateBars(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section id="sobre-mi" className="relative py-24 lg:py-28">
        <div className="mx-auto max-w-[1329px] px-6 lg:px-12">
          <div className="grid items-stretch gap-8 lg:grid-cols-12">
            {/* Left Column: Serif H2 + Bio */}
            <Reveal className="flex flex-col justify-center lg:col-span-4">
              <h2 className="font-serif text-4xl leading-[1.2] font-normal text-white sm:text-[44px]">
                {about.headingStart}{" "}
                <span className="text-[#c6ff2e]">{about.headingHighlight}</span>{" "}
                {about.headingEnd}
              </h2>

              <div className="mt-7 space-y-4 text-base leading-[1.65] text-zinc-400">
                {about.paragraphs.map((text, idx) => (
                  <p key={idx}>{text}</p>
                ))}
              </div>
            </Reveal>

            {/* Center Column: Tall Editorial Studio Card */}
            <Reveal delay={100} className="lg:col-span-4">
              <div className="brushed-card relative flex h-full min-h-[420px] flex-col justify-between overflow-hidden rounded-3xl p-7">
                <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[#c6ff2e]/15 blur-[90px]" />

                <div className="relative">
                  <p className="font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
                    SOBRE MÍ —
                  </p>
                  <div className="mt-6 space-y-1 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
                    <p>Criterio</p>
                    <p>Marca</p>
                    <p className="text-[#c6ff2e]">Compromiso</p>
                  </div>
                  <p className="mt-5 max-w-[260px] text-sm leading-relaxed text-zinc-400">
                    Transformo objetivos de negocio en sitios web y sistemas
                    claros, rápidos y listos para crecer.
                  </p>
                </div>

                <div className="relative mt-8 rounded-2xl border border-white/[0.08] bg-black/60 p-5">
                  <p className="font-serif text-sm italic text-zinc-300">
                    &ldquo;La tecnología es el medio; una presencia digital
                    clara y coherente con tu marca es el objetivo.&rdquo;
                  </p>
                  <p className="mt-3 font-display text-xs font-bold uppercase tracking-wider text-[#c6ff2e]">
                    — Analista Programador
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Right Column: Expertise Progress Card + Capabilities Marquee */}
            <Reveal delay={180} className="flex flex-col gap-5 lg:col-span-4">
              <div
                ref={barRef}
                className="brushed-card flex-1 rounded-3xl p-7"
              >
                <h3 className="font-serif text-xl font-bold text-white">
                  {about.expertiseTitle}
                </h3>

                <div className="mt-7 space-y-6">
                  {about.expertise.map((skill: ExpertiseSkill) => {
                    const Icon = iconMap[skill.icon];
                    return (
                      <div key={skill.label} className="flex items-center gap-4">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#c6ff2e]">
                          <Icon className="h-5 w-5" />
                        </div>

                        <div className="flex-1">
                          <div className="flex items-center justify-between gap-2 text-sm font-medium text-white">
                            <span>{skill.label}</span>
                            <span className="font-display text-xs font-bold text-zinc-300">
                              {skill.percent}%
                            </span>
                          </div>

                          <div className="mt-2.5 h-[3px] w-full overflow-hidden rounded-full bg-white/10">
                            <div
                              className="h-full rounded-full bg-[#c6ff2e] transition-all duration-1000 ease-out"
                              style={{
                                width: animateBars ? `${skill.percent}%` : "0%",
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Capabilities Ticker Card */}
              <div className="brushed-card marquee-pause overflow-hidden rounded-2xl py-5">
                <div className="animate-marquee-slow items-center">
                  {[
                    ...about.capabilitiesTicker,
                    ...about.capabilitiesTicker,
                    ...about.capabilitiesTicker,
                  ].map((cap, idx) => (
                    <span
                      key={idx}
                      className="flex shrink-0 items-center gap-6 pr-6 font-display text-sm font-semibold tracking-wide text-zinc-500 transition-colors hover:text-zinc-200"
                    >
                      <span>{cap}</span>
                      <span className="h-1.5 w-1.5 rounded-full bg-[#c6ff2e]/50" />
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <SectionDivider align="left" />
    </>
  );
}
