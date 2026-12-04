import { Award, Briefcase, Heart, Rocket } from "lucide-react";
import { portfolioData, type FunFactItem } from "@/data/portfolio";
import { Eyebrow, Reveal, SectionDivider } from "@/components/UiPrimitives";

const iconMap = {
  heart: Heart,
  rocket: Rocket,
  briefcase: Briefcase,
  award: Award,
};

export function FunFacts() {
  const { funFacts } = portfolioData;

  return (
    <>
      <section className="relative py-24 lg:py-28">
        <div className="mx-auto max-w-[1329px] px-6 lg:px-12">
          <Reveal className="mb-16 text-center">
            <Eyebrow label={funFacts.eyebrow} centered />
            <h2 className="mx-auto mt-5 max-w-3xl font-serif text-4xl leading-[1.2] font-normal text-white sm:text-5xl">
              {funFacts.headingPrefix}{" "}
              <span className="text-[#c6ff2e]">
                {funFacts.headingHighlight}
              </span>{" "}
              {funFacts.headingSuffix}
            </h2>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {funFacts.items.map((item: FunFactItem, idx: number) => {
              const Icon = iconMap[item.icon];
              return (
                <Reveal key={item.label} delay={idx * 75}>
                  <div className="brushed-card group flex h-full flex-col items-center rounded-2xl px-7 py-10 text-center transition-colors duration-300 hover:border-[#c6ff2e]/35">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-300 transition-colors group-hover:border-[#c6ff2e]/40 group-hover:text-[#c6ff2e]">
                      <Icon className="h-6 w-6" />
                    </div>

                    <p className="mt-7 font-display text-5xl font-extrabold tracking-tight text-[#c6ff2e] sm:text-[54px]">
                      {item.value}
                    </p>

                    <span className="my-5 block h-[2px] w-7 bg-[#c6ff2e]/80" />

                    <h3 className="font-serif text-base font-bold uppercase tracking-wide text-white">
                      {item.label}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <SectionDivider align="right" />
    </>
  );
}
