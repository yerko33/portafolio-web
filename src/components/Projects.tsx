"use client";

import { useState } from "react";
import { ArrowUpRight, Github, Sparkles } from "lucide-react";
import { portfolioData, type Project } from "@/data/portfolio";

const categories = ["Todos", "Plataformas", "Herramientas"] as const;

export function Projects() {
  const [activeCategory, setActiveCategory] =
    useState<(typeof categories)[number]>("Todos");

  const filteredProjects =
    activeCategory === "Todos"
      ? portfolioData.projects
      : portfolioData.projects.filter((p) => p.category === activeCategory);

  return (
    <section
      id="proyectos"
      className="relative border-t border-white/[0.06] py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-400">
              02 · Proyectos
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
              Soluciones en producción
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
                    isActive
                      ? "bg-zinc-100 text-zinc-950"
                      : "border border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/20 hover:text-zinc-200"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project: Project) => (
            <article
              key={project.id}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-zinc-900/40 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/[0.18]"
            >
              {/* Abstract Visual Preview */}
              <div
                className={`relative h-44 w-full overflow-hidden border-b border-white/[0.06] bg-gradient-to-br ${project.accent} p-6`}
              >
                <div className="bg-grid-pattern absolute inset-0 opacity-60" />
                <div className="relative flex items-center justify-between">
                  <span className="rounded-full border border-white/15 bg-zinc-950/70 px-3 py-1 font-mono text-[11px] text-zinc-300 backdrop-blur-md">
                    {project.category}
                  </span>
                  <span className="font-mono text-xs text-zinc-400">
                    {project.year}
                  </span>
                </div>

                {/* Stylized mini window mockup */}
                <div className="relative mt-6 rounded-xl border border-white/10 bg-zinc-950/75 p-4 backdrop-blur-md transition-transform duration-300 group-hover:translate-y-[-2px]">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-zinc-600" />
                    <span className="h-2 w-2 rounded-full bg-zinc-600" />
                    <span className="h-2 w-2 rounded-full bg-zinc-600" />
                    <span className="ml-2 truncate font-mono text-[10px] text-zinc-400">
                      {project.domain}
                    </span>
                  </div>
                  <div className="mt-3 space-y-2">
                    <div className="h-2 w-2/3 rounded bg-white/15" />
                    <div className="h-2 w-1/2 rounded bg-white/10" />
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xl font-semibold text-zinc-100 transition-colors group-hover:text-sky-300">
                      {project.title}
                    </h3>
                    {project.featured && (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-sky-400/25 bg-sky-400/10 px-2.5 py-0.5 text-[11px] font-medium text-sky-300">
                        <Sparkles className="h-3 w-3" />
                        En vivo
                      </span>
                    )}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/[0.06] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center gap-4 border-t border-white/[0.06] pt-4 text-xs font-medium">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-zinc-100 transition-colors hover:text-sky-400"
                    >
                      Visitar sitio
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-zinc-400 transition-colors hover:text-zinc-100"
                      >
                        <Github className="h-3.5 w-3.5" />
                        Código
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
