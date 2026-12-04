import { portfolioData } from "@/data/portfolio";
import {
  BracketEyebrow,
  CrosshairBox,
  Reveal,
} from "@/components/SemssyPrimitives";

export function AboutSkills() {
  const { about } = portfolioData;

  return (
    <section
      id="sobre-mi"
      className="relative border-t border-[#FFF9F2]/[0.06] py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1296px] px-6 lg:px-10">
        {/* Centered Editorial Statement */}
        <Reveal className="mx-auto mb-20 max-w-[980px] text-center">
          <BracketEyebrow label={about.eyebrow} />
          <h2 className="mt-6 text-3xl leading-[1.2] font-medium tracking-[-0.035em] text-[#FFF9F2] sm:text-[44px] lg:text-[50px]">
            {about.statementRegular}{" "}
            <span className="font-serif font-normal italic tracking-[-0.01em] text-[#FFF9F2]/92">
              {about.statementItalic}
            </span>
          </h2>
        </Reveal>

        {/* 3-Column Bento Grid: 2 Left Stats | Center Bio Card | 2 Right Stats */}
        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left Stats */}
          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
            {about.leftStats.map((stat, idx) => (
              <Reveal key={stat.label} delay={idx * 80}>
                <CrosshairBox className="flex h-full min-h-[196px] flex-col items-center justify-center bg-[#15141A]/60 px-6 py-10 text-center">
                  <p className="text-5xl font-medium tracking-[-0.04em] text-[#FFF9F2] sm:text-[54px]">
                    {stat.value}
                  </p>
                  <p className="mt-3 text-sm text-[#FFF9F2]/60">{stat.label}</p>
                </CrosshairBox>
              </Reveal>
            ))}
          </div>

          {/* Center Square Editorial Bio Card */}
          <Reveal delay={100} className="lg:col-span-4">
            <div className="flex h-full min-h-[400px] flex-col justify-between border border-[#FFF9F2]/[0.1] bg-gradient-to-b from-[#252236]/75 via-[#1a1824]/85 to-[#15141A] p-8 sm:p-9">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#FFF9F2]/55">
                [ {about.centerEyebrow} ]
              </p>

              <div className="my-auto space-y-5 py-6 text-[15px] leading-[1.7] text-[#FFF9F2]/75">
                <p>{about.centerParagraph1}</p>
                <p>{about.centerParagraph2}</p>
              </div>

              <div className="flex items-center justify-between border-t border-[#FFF9F2]/10 pt-4 text-xs text-[#FFF9F2]/55">
                <span>Analista Programador</span>
                <span className="font-serif text-sm italic text-[#FFF9F2]/85">
                  Chile · Remoto
                </span>
              </div>
            </div>
          </Reveal>

          {/* Right Stats */}
          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
            {about.rightStats.map((stat, idx) => (
              <Reveal key={stat.label} delay={160 + idx * 80}>
                <CrosshairBox className="flex h-full min-h-[196px] flex-col items-center justify-center bg-[#15141A]/60 px-6 py-10 text-center">
                  <p className="text-5xl font-medium tracking-[-0.04em] text-[#FFF9F2] sm:text-[54px]">
                    {stat.value}
                  </p>
                  <p className="mt-3 text-sm text-[#FFF9F2]/60">{stat.label}</p>
                </CrosshairBox>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
