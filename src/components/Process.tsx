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
      className="semssy-section-glow relative border-t border-[#FFF9F2]/[0.06] py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1296px] px-6 lg:px-10">
        {/* Centered Header */}
        <Reveal className="mx-auto mb-20 max-w-3xl text-center">
          <BracketEyebrow label={process.eyebrow} />
          <h2 className="mt-4 text-[42px] leading-[1.1] font-medium tracking-[-0.05em] text-[#FFF9F2] sm:text-[58px] lg:text-[68px]">
            {process.headingRegular}{" "}
            <span className="block font-serif font-normal italic tracking-[-0.015em]">
              {process.headingItalic}
            </span>
          </h2>
        </Reveal>

        {/* 2x2 Grid of Crosshair-Bordered Silky Cards */}
        <div className="mx-auto grid max-w-[1040px] gap-8 md:grid-cols-2">
          {process.steps.map((step: ProcessStep, idx: number) => {
            const Icon = iconMap[step.icon];
            return (
              <Reveal key={step.number} delay={idx * 80}>
                <CrosshairBox className="process-silk group flex min-h-[300px] flex-col justify-between p-8 transition-transform duration-500 ease-out hover:-translate-y-1 sm:p-10">
                  {/* Top Row: Square Italic Number Badge + Outline Icon */}
                  <div className="flex items-start justify-between">
                    <span className="flex h-11 w-11 items-center justify-center border border-[#FFF9F2]/12 bg-[#FFF9F2]/[0.05] font-serif text-2xl italic text-[#FFF9F2]">
                      {step.number}
                    </span>
                    <Icon className="h-9 w-9 stroke-[1.25] text-[#FFF9F2]/60 transition-colors group-hover:text-[#FFF9F2]" />
                  </div>

                  {/* Bottom Copy */}
                  <div className="mt-14">
                    <h3 className="font-serif text-3xl font-normal italic text-[#FFF9F2] sm:text-[36px]">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-[1.7] text-[#FFF9F2]/60 sm:text-base">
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
