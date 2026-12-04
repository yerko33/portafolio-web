import { Code2, Layers, Wrench } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const categoryIcons = [Code2, Layers, Wrench];

export function AboutSkills() {
  const { about, skills } = portfolioData;

  return (
    <section
      id="sobre-mi"
      className="relative border-t border-white/[0.06] py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-400">
            01 · Sobre mí y enfoque
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
            Criterio técnico al servicio de tu marca
          </h2>
        </div>

        <div className="grid gap-12 lg:grid-cols-12">
          {/* Bio & Stats */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div className="space-y-4 text-base leading-relaxed text-zinc-400">
              {about.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-4 border-t border-white/[0.07] pt-8">
              {about.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-mono text-2xl font-bold text-zinc-50 sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-zinc-500">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Skills Grid */}
          <div className="grid gap-5 sm:grid-cols-3 lg:col-span-7">
            {skills.map((group, idx) => {
              const Icon = categoryIcons[idx % categoryIcons.length];
              return (
                <div
                  key={group.category}
                  className="rounded-2xl border border-white/[0.08] bg-zinc-900/40 p-6 transition-colors hover:border-white/[0.16]"
                >
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/20 bg-sky-400/10 text-sky-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold text-zinc-100">
                    {group.category}
                  </h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-zinc-300 transition-colors hover:border-sky-400/30 hover:text-sky-200"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
