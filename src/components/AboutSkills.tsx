import { Code2, ShieldCheck, Sparkles, Target } from "lucide-react";
import { portfolioData, type WhyTab } from "@/data/portfolio";
import {
  BracketEyebrow,
  CrosshairBox,
  Reveal,
} from "@/components/SemssyPrimitives";

const pillarIcons = {
  sparkles: Sparkles,
  code: Code2,
  shield: ShieldCheck,
  target: Target,
};

export function AboutSkills() {
  const { about, why } = portfolioData;

  return (
    <section
      id="sobre-mi"
      className="brand-section-glow relative border-t border-[#B98AC4]/[0.12] py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        {/* Centered Editorial Statement (refined scale for Spanish) */}
        <Reveal className="mx-auto mb-16 max-w-[820px] text-center">
          <BracketEyebrow label={about.eyebrow} />
          <h2 className="mt-4 text-2xl leading-[1.24] font-medium tracking-[-0.025em] text-[#FAF8FB] sm:text-[34px] lg:text-[38px]">
            {about.statementRegular}{" "}
            <span className="font-serif font-normal italic tracking-[-0.01em] text-[#B98AC4]">
              {about.statementItalic}
            </span>
          </h2>
        </Reveal>

        {/* 3-Column Bento Grid: Left Stats | Center Bio | Right Stats */}
        <div className="grid items-stretch gap-6 lg:grid-cols-12">
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
            {about.leftStats.map((stat, idx) => (
              <Reveal key={stat.label} delay={idx * 50}>
                <CrosshairBox className="flex h-full min-h-[168px] flex-col items-center justify-center bg-[#1D1423]/70 px-6 py-8 text-center">
                  <p className="tabular-nums text-4xl font-medium tracking-[-0.03em] text-[#FAF8FB] sm:text-[42px]">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-sm text-[#B98AC4]">{stat.label}</p>
                </CrosshairBox>
              </Reveal>
            ))}
          </div>

          {/* Center Editorial Bio Card */}
          <Reveal delay={70} className="lg:col-span-4">
            <div className="flex h-full min-h-[340px] flex-col justify-between rounded-[12px] border border-[#B98AC4]/25 bg-gradient-to-b from-[#381343]/75 via-[#211A24]/90 to-[#140E18] p-7 sm:p-8">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#B98AC4]">
                [ {about.centerEyebrow} ]
              </p>

              <div className="my-auto space-y-4 py-5 text-[15px] leading-[1.68] text-[#F1E8F4]/80">
                <p>{about.centerParagraph1}</p>
                <p>{about.centerParagraph2}</p>
              </div>

              <div className="flex items-center justify-between border-t border-[#B98AC4]/20 pt-4 text-xs text-[#F1E8F4]/65">
                <span>Analista Programador</span>
                <span className="font-serif text-sm italic text-[#B98AC4]">
                  Chile · Remoto
                </span>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
            {about.rightStats.map((stat, idx) => (
              <Reveal key={stat.label} delay={110 + idx * 50}>
                <CrosshairBox className="flex h-full min-h-[168px] flex-col items-center justify-center bg-[#1D1423]/70 px-6 py-8 text-center">
                  <p className="tabular-nums text-4xl font-medium tracking-[-0.03em] text-[#FAF8FB] sm:text-[42px]">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-sm text-[#B98AC4]">{stat.label}</p>
                </CrosshairBox>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Concise 4-Pillar Value Strip (replaces separate repetitive Why section) */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {why.tabs.map((pillar: WhyTab, idx: number) => {
            const Icon = pillarIcons[pillar.icon];
            return (
              <Reveal key={pillar.id} delay={idx * 45}>
                <div className="h-full rounded-[10px] border border-[#B98AC4]/15 bg-[#1D1423]/55 p-6 transition-[border-color,background-color] duration-200 hover:border-[#B98AC4]/35 hover:bg-[#381343]/30">
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-[#B98AC4]/25 bg-[#601E6E]/30 text-[#F1E8F4]">
                    <Icon className="h-4 w-4 stroke-[1.6]" />
                  </div>
                  <h3 className="mt-4 text-lg font-medium tracking-[-0.015em] text-[#FAF8FB]">
                    {pillar.titleRegular}{" "}
                    <span className="font-serif font-normal italic text-[#B98AC4]">
                      {pillar.titleItalic}
                    </span>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#F1E8F4]/65">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
