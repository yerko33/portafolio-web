import { portfolioData, type ServiceItem } from "@/data/portfolio";
import {
  PillButton,
  Reveal,
  SectionDivider,
  SparkleIcon,
} from "@/components/UiPrimitives";

export function Services() {
  const { services } = portfolioData;

  return (
    <>
      <section id="servicios" className="relative py-24 lg:py-28">
        <div className="mx-auto max-w-[1329px] px-6 lg:px-12">
          {/* Header Row */}
          <Reveal className="mb-14 grid items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-serif text-4xl leading-[1.18] font-normal text-white sm:text-5xl">
                {services.headingLine1}
                <br />
                {services.headingLine2Prefix}{" "}
                <span className="text-[#c6ff2e]">
                  {services.headingHighlight}
                </span>
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pl-8">
              <p className="text-base leading-relaxed text-zinc-400">
                {services.subtitle}
              </p>
            </div>
          </Reveal>

          {/* 4 Stacked Full-Width 3-Column Service Cards */}
          <div className="space-y-6">
            {services.items.map((service: ServiceItem, index: number) => (
              <Reveal key={service.number} delay={index * 70}>
                <article className="brushed-card group grid items-center gap-8 rounded-3xl p-7 transition-colors duration-300 hover:border-[#c6ff2e]/30 sm:p-9 lg:grid-cols-12 lg:gap-10">
                  {/* Left: Index + Title + 2x2 Sparkle Pills */}
                  <div className="flex flex-col justify-between gap-6 lg:col-span-4">
                    <div>
                      <span className="font-display text-2xl font-bold text-[#c6ff2e]">
                        {service.number}
                      </span>
                      <h3 className="mt-3 font-serif text-2xl leading-snug font-normal uppercase tracking-tight text-white sm:text-[28px]">
                        {service.title}
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-zinc-300"
                        >
                          <SparkleIcon className="h-3 w-3 text-[#c6ff2e]" />
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Center: Dark Mockup Visual Preview */}
                  <div className="lg:col-span-4">
                    <div
                      className={`relative h-[220px] w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${service.visualAccent} bg-[#080808] p-6`}
                    >
                      <div className="flex h-full flex-col justify-between rounded-xl border border-white/10 bg-black/70 p-5 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                        <div className="flex items-center justify-between">
                          <span className="font-display text-[10px] font-bold uppercase tracking-[0.18em] text-[#c6ff2e]">
                            {service.visualLabel}
                          </span>
                          <div className="flex gap-1.5">
                            <span className="h-2 w-2 rounded-full bg-white/20" />
                            <span className="h-2 w-2 rounded-full bg-[#c6ff2e]/70" />
                          </div>
                        </div>

                        <div>
                          <p className="font-serif text-lg leading-snug text-white">
                            {service.visualTitle}
                          </p>
                          <div className="mt-3 flex gap-2">
                            <span className="h-1.5 w-14 rounded-full bg-[#c6ff2e]/80" />
                            <span className="h-1.5 w-8 rounded-full bg-white/15" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right: Description + Outlined Pill CTA */}
                  <div className="flex h-full flex-col justify-between gap-8 lg:col-span-4">
                    <p className="text-sm leading-[1.7] text-zinc-400 sm:text-base">
                      {service.description}
                    </p>
                    <div>
                      <PillButton
                        href="#contacto"
                        label={service.ctaLabel}
                        variant="outline"
                        size="sm"
                      />
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider align="right" />
    </>
  );
}
