import { ArrowUpRight } from "lucide-react";
import { portfolioData, type ProjectItem } from "@/data/portfolio";
import {
  BracketEyebrow,
  CrosshairBox,
  Reveal,
  SemssyButton,
} from "@/components/SemssyPrimitives";

export function Projects() {
  const { portfolio } = portfolioData;

  return (
    <section
      id="proyectos"
      className="semssy-section-glow relative border-t border-[#FFF9F2]/[0.06] py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1296px] px-6 lg:px-10">
        {/* Header Row */}
        <Reveal className="mb-20 grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <BracketEyebrow label={portfolio.eyebrow} />
            <h2 className="mt-4 text-[42px] leading-[1.1] font-medium tracking-[-0.05em] text-[#FFF9F2] sm:text-[58px] lg:text-[68px]">
              {portfolio.headingRegular}{" "}
              <span className="font-serif font-normal italic tracking-[-0.015em]">
                {portfolio.headingItalic}
              </span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-6 lg:col-span-5 lg:items-end lg:text-right">
            <p className="max-w-sm text-base leading-relaxed text-[#FFF9F2]/60">
              {portfolio.subcopy}
            </p>
            <SemssyButton
              href="#por-que"
              label="Por qué elegirme"
              variant="secondary"
              size="sm"
            />
          </div>
        </Reveal>

        {/* 3 Large Horizontal 2-Column Project Rows matching Semssy */}
        <div className="space-y-20">
          {portfolio.projects.map((project: ProjectItem, idx: number) => (
            <Reveal key={project.id} delay={idx * 70}>
              <article className="group grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
                {/* Left: Large Framed Mockup with Crosshair Corner Ticks */}
                <div className="lg:col-span-7">
                  <CrosshairBox>
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={`relative block aspect-[16/11] w-full overflow-hidden bg-gradient-to-br ${project.accent} p-6 sm:p-10`}
                    >
                      <div className="flex h-full flex-col justify-between border border-[#FFF9F2]/[0.12] bg-[#15141A]/75 p-6 backdrop-blur-sm transition-transform duration-700 ease-out group-hover:scale-[1.02] sm:p-8">
                        {/* Top minimal browser bar */}
                        <div className="flex items-center justify-between gap-3 border-b border-[#FFF9F2]/10 pb-4">
                          <div className="flex items-center gap-2">
                            <span className="h-2 w-2 rounded-full bg-[#FFF9F2]/30" />
                            <span className="h-2 w-2 rounded-full bg-[#FFF9F2]/30" />
                            <span className="h-2 w-2 rounded-full bg-[#FFF9F2]/60" />
                            <span className="ml-2 truncate text-xs text-[#FFF9F2]/55">
                              {project.domain}
                            </span>
                          </div>
                          <span className="shrink-0 text-[11px] uppercase tracking-[0.12em] text-[#FFF9F2]/55">
                            0{idx + 1}
                          </span>
                        </div>

                        {/* Center Editorial Preview */}
                        <div className="my-auto py-4">
                          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#FFF9F2]/55">
                            [ {project.previewEyebrow} ]
                          </p>
                          <p className="mt-3 font-serif text-3xl leading-[1.15] italic text-[#FFF9F2] sm:text-4xl">
                            {project.previewTitle}
                          </p>
                        </div>

                        {/* Bottom Highlights + Arrow */}
                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#FFF9F2]/10 pt-4">
                          <div className="flex flex-wrap gap-2">
                            {project.previewHighlights.map((item) => (
                              <span
                                key={item}
                                className="border border-[#FFF9F2]/12 bg-[#FFF9F2]/[0.04] px-3 py-1 text-[11px] text-[#FFF9F2]/75"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                          <span className="inline-flex h-9 w-9 items-center justify-center border border-[#FFF9F2]/25 text-[#FFF9F2] transition-colors group-hover:bg-[#FFF9F2] group-hover:text-[#15141A]">
                            <ArrowUpRight className="h-4 w-4" />
                          </span>
                        </div>
                      </div>
                    </a>
                  </CrosshairBox>
                </div>

                {/* Right: Badges, Title, Description, Vertical Line */}
                <div className="relative flex flex-col justify-center lg:col-span-5 lg:border-r lg:border-[#FFF9F2]/[0.12] lg:py-10 lg:pr-10">
                  <div className="flex flex-wrap gap-2.5">
                    {project.badges.map((badge) => (
                      <span
                        key={badge}
                        className="rounded-[2px] border border-[#FFF9F2]/[0.12] bg-[#FFF9F2]/[0.04] px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.1em] text-[#FFF9F2]/65"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>

                  <h3 className="mt-6 text-3xl font-medium tracking-[-0.03em] text-[#FFF9F2] sm:text-[40px] sm:leading-[1.15]">
                    {project.title}
                  </h3>

                  <p className="mt-4 text-base leading-[1.65] text-[#FFF9F2]/60">
                    {project.description}
                  </p>

                  <div className="mt-8">
                    <SemssyButton
                      href={project.demoUrl}
                      label="Visitar proyecto"
                      variant="secondary"
                      size="sm"
                      external
                    />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
