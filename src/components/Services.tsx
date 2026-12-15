"use client";

import { useState } from "react";
import { Check, Code2, Compass, Globe, Layers, Sparkles } from "lucide-react";
import { portfolioData, type ServiceRow } from "@/data/portfolio";
import {
  BracketEyebrow,
  Reveal,
  SemssyButton,
} from "@/components/SemssyPrimitives";

const iconMap = {
  globe: Globe,
  code: Code2,
  layers: Layers,
  sparkles: Sparkles,
  compass: Compass,
};

const serviceGradients = [
  "from-[#601E6E]/60 via-[#381343]/80 to-[#140E18]",
  "from-[#824391]/50 via-[#381343]/80 to-[#140E18]",
  "from-[#381343]/90 via-[#601E6E]/55 to-[#140E18]",
  "from-[#601E6E]/55 via-[#211A24]/90 to-[#140E18]",
  "from-[#824391]/45 via-[#381343]/85 to-[#140E18]",
];

export function Services() {
  const { services } = portfolioData;
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="servicios"
      className="relative scroll-mt-[76px] border-t border-[#B98AC4]/[0.12] py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        {/* Header Row */}
        <Reveal className="mb-14 grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <BracketEyebrow label={services.eyebrow} />
            <h2 className="mt-3.5 text-[34px] leading-[1.12] font-medium tracking-[-0.025em] text-[#FAF8FB] sm:text-[42px] lg:text-[46px]">
              {services.headingRegular}{" "}
              <span className="font-serif font-normal italic tracking-[-0.01em] text-[#B98AC4]">
                {services.headingItalic}
              </span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-5 lg:col-span-5 lg:items-end lg:text-right">
            <p className="max-w-[38ch] text-[15px] leading-relaxed text-[#F1E8F4]/65">
              {services.subcopy}
            </p>
            <SemssyButton
              href="#planes"
              label="Ver Planes y Valores"
              variant="secondary"
              size="sm"
            />
          </div>
        </Reveal>

        {/* 2-Column Interactive Split */}
        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left: 5 Stacked Hairline Rows */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#B98AC4]/[0.14] border-y border-[#B98AC4]/[0.14]">
              {services.items.map((item: ServiceRow, idx: number) => {
                const Icon = iconMap[item.icon];
                const isActive = activeIndex === idx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    className={`group flex w-full items-start gap-5 px-5 py-6 text-left transition-[background-color,transform] duration-200 active:scale-[0.99] sm:px-6 ${
                      isActive
                        ? "bg-[#381343]/40"
                        : "bg-transparent hover:bg-[#381343]/20"
                    }`}
                  >
                    <div
                      className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] border transition-[border-color,color,background-color] duration-200 ${
                        isActive
                          ? "border-[#B98AC4]/60 bg-[#601E6E]/40 text-[#FAF8FB]"
                          : "border-[#B98AC4]/20 text-[#B98AC4]/70 group-hover:text-[#F1E8F4]"
                      }`}
                    >
                      <Icon className="h-4.5 w-4.5 stroke-[1.6]" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full border border-[#B98AC4]/25 bg-[#601E6E]/30 px-2.5 py-0.5 text-[10px] font-medium tracking-[0.12em] text-[#F1E8F4]/90 uppercase">
                          {item.badge}
                        </span>
                        <span className="text-[11px] font-medium text-[#B98AC4]">
                          {item.priceHint}
                        </span>
                      </div>
                      <h3 className="mt-2 text-xl font-medium tracking-[-0.02em] text-[#FAF8FB] sm:text-[24px]">
                        {item.titleRegular}{" "}
                        <span className="font-serif font-normal italic tracking-[-0.01em] text-[#B98AC4]">
                          {item.titleItalic}
                        </span>
                      </h3>
                      <p className="mt-1.5 max-w-[52ch] text-sm leading-relaxed text-[#F1E8F4]/65">
                        {item.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Tall Dynamic Visual Preview Frame */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 h-[460px] w-full overflow-hidden rounded-[12px] border border-[#B98AC4]/20 bg-[#1D1423] lg:h-full lg:min-h-[520px]">
              {services.items.map((item: ServiceRow, idx: number) => {
                const isActive = activeIndex === idx;
                return (
                  <div
                    key={item.id}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 flex flex-col justify-between bg-gradient-to-br p-7 transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] sm:p-9 ${
                      serviceGradients[idx % serviceGradients.length]
                    } ${
                      isActive
                        ? "translate-y-0 opacity-100"
                        : "pointer-events-none translate-y-2 opacity-0"
                    }`}
                  >
                    <div className="flex items-center justify-between border-b border-[#B98AC4]/20 pb-3.5 text-[11px] uppercase tracking-[0.14em] text-[#B98AC4]">
                      <span>{item.previewLabel}</span>
                      <span>Yocis · por Yerko</span>
                    </div>

                    <div className="my-auto py-5">
                      <p className="font-serif text-[28px] leading-[1.18] italic text-[#FAF8FB] sm:text-[32px]">
                        {item.previewHeading}
                      </p>
                      <p className="mt-3.5 max-w-[42ch] text-[14.5px] leading-relaxed text-[#F1E8F4]/72">
                        {item.previewDetail}
                      </p>
                      <ul className="mt-5 space-y-2">
                        {item.previewHighlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-center gap-2 text-[13px] text-[#F1E8F4]/88"
                          >
                            <Check className="h-3.5 w-3.5 shrink-0 text-[#B98AC4]" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#B98AC4]/20 pt-5">
                      <span className="text-xs font-medium text-[#B98AC4]">
                        {item.priceHint}
                      </span>
                      <SemssyButton
                        href="#contacto"
                        label="Consultar este servicio"
                        variant="primary"
                        size="sm"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
