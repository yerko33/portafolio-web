"use client";

import { useState } from "react";
import { Briefcase, GraduationCap } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

type Filter = "all" | "work" | "education";

export function Experience() {
  const [filter, setFilter] = useState<Filter>("all");

  const items =
    filter === "all"
      ? portfolioData.experience
      : portfolioData.experience.filter((item) => item.type === filter);

  return (
    <section
      id="experiencia"
      className="relative border-t border-white/[0.06] py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-400">
              03 · Trayectoria
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
              Experiencia y educación
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "all", label: "Todo" },
                { id: "work", label: "Experiencia" },
                { id: "education", label: "Educación" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
                  filter === tab.id
                    ? "bg-zinc-100 text-zinc-950"
                    : "border border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/20 hover:text-zinc-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="relative space-y-6 before:absolute before:top-2 before:bottom-2 before:left-[19px] before:w-px before:bg-white/[0.08]">
          {items.map((item) => {
            const isWork = item.type === "work";
            return (
              <div key={item.id} className="relative pl-14">
                <div
                  className={`absolute top-5 left-0 flex h-10 w-10 items-center justify-center rounded-xl border ${
                    isWork
                      ? "border-sky-400/25 bg-sky-400/10 text-sky-400"
                      : "border-indigo-400/25 bg-indigo-400/10 text-indigo-400"
                  }`}
                >
                  {isWork ? (
                    <Briefcase className="h-4 w-4" />
                  ) : (
                    <GraduationCap className="h-4 w-4" />
                  )}
                </div>

                <div className="rounded-2xl border border-white/[0.08] bg-zinc-900/40 p-6 transition-colors hover:border-white/[0.15]">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <div>
                      <h3 className="text-lg font-semibold text-zinc-100">
                        {item.role}
                      </h3>
                      <p className="text-sm text-sky-400">
                        {item.company}{" "}
                        <span className="text-zinc-500">· {item.location}</span>
                      </p>
                    </div>
                    <span className="w-fit rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-xs text-zinc-400">
                      {item.period}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                    {item.description}
                  </p>

                  {item.highlights.length > 0 && (
                    <ul className="mt-4 space-y-2 border-t border-white/[0.06] pt-4 text-sm text-zinc-300">
                      {item.highlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
