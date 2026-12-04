"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { portfolioData, type Project } from "@/data/portfolio";
import { Eyebrow, Reveal, SectionDivider } from "@/components/UiPrimitives";

const tabs = [
  { id: "Todos", label: "TODOS LOS PROYECTOS" },
  { id: "Plataformas", label: "PLATAFORMAS WEB" },
  { id: "Herramientas", label: "HERRAMIENTAS" },
] as const;

export function Projects() {
  const { portfolio } = portfolioData;
  const [activeTab, setActiveTab] =
    useState<(typeof tabs)[number]["id"]>("Todos");

  const filteredProjects =
    activeTab === "Todos"
      ? portfolio.projects
      : portfolio.projects.filter((p) => p.category === activeTab);

  return (
    <>
      <section id="proyectos" className="relative py-24 lg:py-28">
        <div className="mx-auto max-w-[1329px] px-6 lg:px-12">
          {/* Header Row */}
          <Reveal className="mb-10 grid items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Eyebrow label={portfolio.eyebrow} />
              <h2 className="mt-4 font-serif text-4xl leading-[1.18] font-normal text-white sm:text-5xl">
                {portfolio.headingPrefix}{" "}
                <span className="text-[#c6ff2e]">
                  {portfolio.headingHighlight}
                </span>
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pl-8">
              <p className="text-base leading-relaxed text-zinc-400">
                {portfolio.subtitle}
              </p>
            </div>
          </Reveal>

          {/* Filter Tabs matching alex-baena.webflow.io */}
          <div className="mb-10 flex flex-wrap items-center gap-3">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-full px-5 py-2.5 font-display text-xs font-bold uppercase tracking-[0.08em] transition-all ${
                    isActive
                      ? "bg-[#c6ff2e] text-black"
                      : "text-zinc-300 hover:bg-white/[0.06] hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Project Cards Grid */}
          <div className="grid gap-7 md:grid-cols-2">
            {filteredProjects.map((project: Project, idx: number) => (
              <Reveal
                key={project.id}
                delay={idx * 80}
                className={
                  filteredProjects.length === 3 && idx === 2
                    ? "md:col-span-2"
                    : ""
                }
              >
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="brushed-card group block overflow-hidden rounded-3xl p-4 transition-all duration-300 hover:border-[#c6ff2e]/40 sm:p-5"
                >
                  {/* Large 16:10 Styled Visual Preview */}
                  <div
                    className={`relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${project.accent} bg-[#070707] p-6 sm:p-8 ${
                      filteredProjects.length === 3 && idx === 2
                        ? "md:aspect-[21/9]"
                        : ""
                    }`}
                  >
                    <div className="flex h-full flex-col justify-between rounded-xl border border-white/10 bg-black/75 p-5 transition-transform duration-500 ease-out group-hover:scale-[1.025] sm:p-7">
                      {/* Browser chrome bar */}
                      <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3.5">
                        <div className="flex items-center gap-2">
                          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                          <span className="h-2.5 w-2.5 rounded-full bg-[#c6ff2e]/80" />
                          <span className="ml-2 truncate font-sans text-xs text-zinc-400">
                            {project.domain}
                          </span>
                        </div>
                        <span className="shrink-0 rounded-full border border-[#c6ff2e]/30 bg-[#c6ff2e]/10 px-3 py-0.5 font-display text-[10px] font-bold uppercase tracking-wider text-[#c6ff2e]">
                          {project.previewBadge}
                        </span>
                      </div>

                      {/* Center editorial preview */}
                      <div className="my-auto py-4">
                        <p className="font-serif text-2xl leading-snug text-white sm:text-3xl">
                          {project.previewHeadline}
                        </p>
                        <p className="mt-2.5 line-clamp-2 max-w-2xl text-xs leading-relaxed text-zinc-400 sm:text-sm">
                          {project.description}
                        </p>
                      </div>

                      {/* Bottom metric chips */}
                      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3.5">
                        <div className="flex flex-wrap gap-2">
                          {project.previewMetrics.map((metric) => (
                            <span
                              key={metric}
                              className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-zinc-300"
                            >
                              {metric}
                            </span>
                          ))}
                        </div>
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#c6ff2e] text-black transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer matching Alex Baena */}
                  <div className="flex items-end justify-between gap-4 px-2 pt-5 pb-2">
                    <div>
                      <h3 className="font-serif text-2xl font-normal text-white transition-colors group-hover:text-[#c6ff2e]">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-sm text-zinc-400">
                        {project.tagline}
                      </p>
                    </div>
                    <span className="hidden shrink-0 font-display text-xs font-bold uppercase tracking-wider text-zinc-400 transition-colors group-hover:text-[#c6ff2e] sm:inline-flex sm:items-center sm:gap-1">
                      Ver sitio
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider align="left" />
    </>
  );
}
