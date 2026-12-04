import { Globe, Layers, Lightbulb, Rocket } from "lucide-react";
import { portfolioData, type ProcessStep } from "@/data/portfolio";
import {
  BracketEyebrow,
  CrosshairBox,
  Reveal,
} from "@/components/SemssyPrimitives";

const iconMap = {
  globe: Globe,
  lightbulb: Lightbulb,
  layers: Layers,
  rocket: Rocket,
};

export function Process() {
  const { process } = portfolioData;

  return (
    <section
      id="proceso"
      className="relative border-t border-[#B98AC4]/[0.12] py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        {/* Centered Header */}
        <Reveal className="mx-auto mb-16 max-w-2xl text-center">
          <BracketEyebrow label={process.eyebrow} />
          <h2 className="mt-3.5 text-[34px] leading-[1.12] font-medium tracking-[-0.025em] text-[#FAF8FB] sm:text-[42px] lg:text-[46px]">
            {process.headingRegular}{" "}
            <span className="block font-serif font-normal italic tracking-[-0.01em] text-[#B98AC4]">
              {process.headingItalic}
            </span>
          </h2>
        </Reveal>

        {/* 2x2 Grid of Crosshair-Bordered Silky Plum Cards */}
        <div className="mx-auto grid max-w-[1000px] gap-7 md:grid-cols-2">
          {process.steps.map((step: ProcessStep, idx: number) => {
            const Icon = iconMap[step.icon];
            return (
              <Reveal key={step.number} delay={idx * 55}>
                <CrosshairBox className="process-silk group flex min-h-[260px] flex-col justify-between p-7 transition-transform duration-250 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-0.5 sm:p-8">
                  <div className="flex items-start justify-between">
                    <span className="tabular-nums flex h-10 w-10 items-center justify-center rounded-[4px] border border-[#B98AC4]/25 bg-[#601E6E]/35 font-serif text-xl italic text-[#FAF8FB]">
                      {step.number}
                    </span>
                    <Icon className="h-7 w-7 stroke-[1.35] text-[#B98AC4]/75 transition-colors duration-200 group-hover:text-[#FAF8FB]" />
                  </div>

                  <div className="mt-10">
                    <h3 className="font-serif text-2xl font-normal italic text-[#FAF8FB] sm:text-[28px]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 max-w-[46ch] text-sm leading-[1.68] text-[#F1E8F4]/70">
                      {step.description}
                    </p>
                  </div>
                </CrosshairBox>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
