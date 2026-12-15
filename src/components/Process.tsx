import Image from "next/image";
import { Check, Globe, Layers, Lightbulb, Rocket } from "lucide-react";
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
      className="relative scroll-mt-[76px] border-t border-[#B98AC4]/[0.12] py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        {/* Centered Header */}
        <Reveal className="mx-auto mb-16 max-w-2xl text-center lg:mb-20">
          <BracketEyebrow label={process.eyebrow} />
          <h2 className="mt-3.5 text-[34px] leading-[1.12] font-medium tracking-[-0.025em] text-[#FAF8FB] sm:text-[42px] lg:text-[46px]">
            {process.headingRegular}{" "}
            <span className="block font-serif font-normal italic tracking-[-0.01em] text-[#B98AC4]">
              {process.headingItalic}
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-[56ch] text-[15px] leading-[1.68] text-[#F1E8F4]/70">
            {process.subcopy}
          </p>
        </Reveal>

        {/* Vertical Illustrated Timeline */}
        <div className="relative mx-auto max-w-[1080px]">
          {/* Vertical glowing spine */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-4 bottom-4 left-[19px] w-[2px] bg-gradient-to-b from-[#B98AC4]/15 via-[#B98AC4]/55 to-[#601E6E]/20 sm:left-[23px] lg:left-1/2 lg:-translate-x-1/2"
          />

          <div className="space-y-12 lg:space-y-20">
            {process.steps.map((step: ProcessStep, idx: number) => {
              const Icon = iconMap[step.icon];
              const isEven = idx % 2 === 0;

              return (
                <Reveal key={step.number} delay={idx * 65}>
                  <div className="relative grid grid-cols-1 items-center gap-6 pl-12 sm:pl-16 lg:grid-cols-2 lg:gap-16 lg:pl-0">
                    {/* Milestone Node on Timeline Spine */}
                    <div
                      aria-hidden="true"
                      className="absolute top-1 left-0 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#B98AC4]/50 bg-[#1D1423] shadow-[0_0_24px_rgba(185,138,196,0.32)] sm:h-12 sm:w-12 lg:top-1/2 lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2"
                    >
                      <span className="tabular-nums font-serif text-lg italic text-[#FAF8FB] sm:text-xl">
                        {step.number}
                      </span>
                    </div>

                    {/* Visual Stage Card */}
                    <div
                      className={
                        isEven
                          ? "order-1 lg:order-1"
                          : "order-1 lg:order-2"
                      }
                    >
                      <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-[16px] border border-[#B98AC4]/25 bg-[#140E18] shadow-[0_20px_44px_-20px_rgba(96,30,110,0.5)]">
                        <Image
                          src={step.image}
                          alt={`Etapa ${step.number}: ${step.title}`}
                          fill
                          sizes="(max-width: 1024px) 100vw, 480px"
                          className="object-cover transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.03]"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#140E18]/70 via-transparent to-[#140E18]/25"
                        />
                        <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                          <span className="rounded-full border border-[#B98AC4]/35 bg-[#140E18]/80 px-3 py-1 text-[11px] font-medium tracking-[0.14em] text-[#F1E8F4] uppercase backdrop-blur-md">
                            Etapa {step.number}
                          </span>
                        </div>
                        <div className="absolute right-3.5 bottom-3.5">
                          <span className="rounded-full border border-[#B98AC4]/30 bg-[#381343]/85 px-3 py-1 text-[11px] font-medium text-[#F1E8F4] backdrop-blur-md">
                            {step.duration}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Stage Details Card */}
                    <div
                      className={
                        isEven
                          ? "order-2 lg:order-2"
                          : "order-2 lg:order-1"
                      }
                    >
                      <CrosshairBox className="process-silk group flex flex-col justify-between p-6 transition-transform duration-250 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5 sm:p-8">
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-[11px] font-medium tracking-[0.18em] text-[#B98AC4] uppercase">
                            Etapa {step.number} · {step.duration}
                          </span>
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] border border-[#B98AC4]/25 bg-[#601E6E]/35 text-[#B98AC4] transition-colors duration-200 group-hover:text-[#FAF8FB]">
                            <Icon className="h-5 w-5 stroke-[1.5]" />
                          </span>
                        </div>

                        <div className="mt-5">
                          <h3 className="font-serif text-2xl font-normal italic text-[#FAF8FB] sm:text-[30px]">
                            {step.title}
                          </h3>
                          <p className="mt-3 max-w-[48ch] text-[15px] leading-[1.68] text-[#F1E8F4]/72">
                            {step.description}
                          </p>
                        </div>

                        <ul className="mt-6 flex flex-wrap gap-2 border-t border-[#B98AC4]/15 pt-5">
                          {step.deliverables.map((item) => (
                            <li
                              key={item}
                              className="inline-flex items-center gap-1.5 rounded-full border border-[#B98AC4]/20 bg-[#601E6E]/25 px-3 py-1 text-xs font-medium text-[#F1E8F4]/90"
                            >
                              <Check className="h-3.5 w-3.5 shrink-0 text-[#B98AC4]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </CrosshairBox>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
