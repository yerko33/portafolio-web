import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { portfolioData, type ProjectItem } from "@/data/portfolio";
import { BracketEyebrow, Reveal } from "@/components/SemssyPrimitives";

const collageBackgrounds: Record<string, string> = {
  "pulso-inversor": "#381343",
  "regala-cl": "#601E6E",
  "calculador-viajes-chile": "#211A24",
};

/** Full-bleed tilted multi-screen layout collage revealed on hover (Webify signature, 250ms ease-out) */
function ProjectHoverCollage({
  project,
  collageBg,
}: {
  project: ProjectItem;
  collageBg: string;
}) {
  return (
    <div
      style={{ backgroundColor: collageBg }}
      className="work-collage pointer-events-none absolute inset-0 overflow-hidden opacity-0 transition-opacity duration-250 ease-[cubic-bezier(0.23,1,0.32,1)]"
    >
      <div className="grid h-[126%] w-[126%] -translate-x-[10%] -translate-y-[8%] -rotate-12 grid-cols-2 gap-4 p-4">
        <div className="flex flex-col justify-between rounded-2xl bg-[#140E18] p-5 text-[#FAF8FB] shadow-xl">
          <span className="text-[10px] font-semibold uppercase tracking-widest text-[#B98AC4]">
            {project.badges[0]}
          </span>
          <div>
            <p className="font-serif text-2xl italic leading-tight">
              {project.title}
            </p>
            <p className="mt-1.5 text-[11px] leading-snug text-[#F1E8F4]/70">
              {project.previewEyebrow}
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl bg-[#211A24] p-5 text-[#FAF8FB] shadow-xl">
          <span className="text-[10px] font-semibold uppercase tracking-widest text-[#B98AC4]">
            En Producción
          </span>
          <div className="space-y-1.5">
            {project.previewHighlights.map((h) => (
              <div
                key={h}
                className="rounded-lg border border-[#B98AC4]/20 bg-[#381343]/40 px-2.5 py-1.5 text-[11px] font-medium text-[#F1E8F4]"
              >
                {h}
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl bg-[#FAF8FB] p-5 text-[#211A24] shadow-xl">
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#746B78]">
            {project.domain}
          </span>
          <p className="text-sm font-bold leading-snug text-[#211A24]">
            {project.previewTitle}
          </p>
          <span className="inline-flex w-fit items-center gap-1 rounded-full bg-[#601E6E] px-3 py-1 text-[10px] font-semibold text-[#FAF8FB]">
            Abrir sitio <ArrowUpRight className="h-3 w-3" />
          </span>
        </div>

        <div className="flex flex-col justify-between rounded-2xl bg-[#1C1223] p-5 text-[#FAF8FB] shadow-xl">
          <span className="text-[10px] font-semibold uppercase tracking-widest text-[#B98AC4]">
            {project.badges[1]}
          </span>
          <p className="line-clamp-4 text-xs leading-relaxed text-[#F1E8F4]/75">
            {project.description}
          </p>
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  const { portfolio } = portfolioData;

  return (
    <section
      id="proyectos"
      className="brand-section-glow relative border-t border-[#B98AC4]/[0.12] py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        {/* Refined Split Header */}
        <Reveal className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end lg:mb-16">
          <div>
            <BracketEyebrow label={portfolio.eyebrow} />
            <h2 className="mt-3.5 text-[34px] leading-[1.1] font-medium tracking-[-0.025em] sm:text-[42px] lg:text-[46px]">
              <span className="block text-[#FAF8FB]">Proyectos</span>
              <span className="block font-serif font-normal italic tracking-[-0.01em] text-[#B98AC4]">
                Destacados
              </span>
            </h2>
          </div>

          <p className="max-w-[340px] text-[15px] leading-[1.6] text-[#F1E8F4]/65">
            {portfolio.subcopy}
          </p>
        </Reveal>

        {/* Webify 2-Column Card Grid with Custom Editorial Cover Images */}
        <div className="grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2">
          {portfolio.projects.map((project: ProjectItem, idx: number) => {
            const collageBg = collageBackgrounds[project.id] ?? "#381343";

            return (
              <Reveal key={project.id} delay={idx * 60}>
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="work-card group block transition-transform duration-150 active:scale-[0.99]"
                >
                  {/* Custom 3:4 Editorial Cover Container */}
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[20px] border border-[#B98AC4]/25 bg-[#1D1423]">
                    <Image
                      src={project.coverImage}
                      alt={`Portada del proyecto ${project.title}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      priority={idx < 2}
                      className="work-mockup object-cover transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]"
                    />

                    <ProjectHoverCollage
                      project={project}
                      collageBg={collageBg}
                    />
                  </div>

                  {/* Minimal Footer Row */}
                  <div className="mt-4 flex items-center justify-between gap-4 px-1">
                    <div>
                      <h3 className="text-lg font-medium tracking-[-0.015em] text-[#FAF8FB] sm:text-xl">
                        {project.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#F1E8F4]/55">
                        {project.previewEyebrow}
                      </p>
                    </div>

                    <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-[#B98AC4] transition-colors duration-200 group-hover:text-[#F1E8F4]">
                      Ver Proyecto
                      <ArrowUpRight className="work-arrow h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]" />
                    </span>
                  </div>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
