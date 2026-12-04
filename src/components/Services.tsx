"use client";

import { useState } from "react";
import { Code2, Compass, Globe, Layers, Sparkles } from "lucide-react";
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

export function Services() {
  const { services } = portfolioData;
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="servicios"
      className="semssy-section-glow relative border-t border-[#FFF9F2]/[0.06] py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1296px] px-6 lg:px-10">
        {/* Header Row */}
        <Reveal className="mb-16 grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <BracketEyebrow label={services.eyebrow} />
            <h2 className="mt-4 text-[42px] leading-[1.1] font-medium tracking-[-0.05em] text-[#FFF9F2] sm:text-[58px] lg:text-[68px]">
              {services.headingRegular}{" "}
              <span className="font-serif font-normal italic tracking-[-0.015em]">
                {services.headingItalic}
              </span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-6 lg:col-span-5 lg:items-end lg:text-right">
            <p className="max-w-sm text-base leading-relaxed text-[#FFF9F2]/60">
              {services.subcopy}
            </p>
            <SemssyButton
              href="#proyectos"
              label="Explorar Portafolio"
              variant="secondary"
              size="sm"
            />
          </div>
        </Reveal>

        {/* 2-Column Interactive Split */}
        <div className="grid items-stretch gap-10 lg:grid-cols-12">
          {/* Left: 5 Stacked Hairline Rows */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#FFF9F2]/[0.1] border-y border-[#FFF9F2]/[0.1]">
              {services.items.map((item: ServiceRow, idx: number) => {
                const Icon = iconMap[item.icon];
                const isActive = activeIndex === idx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    className={`group flex w-full items-start gap-6 px-6 py-8 text-left transition-colors duration-300 sm:px-8 ${
                      isActive
                        ? "bg-[#FFF9F2]/[0.04]"
                        : "bg-transparent hover:bg-[#FFF9F2]/[0.025]"
                    }`}
                  >
                    <div
                      className={`mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-[2px] border transition-colors ${
                        isActive
                          ? "border-[#FFF9F2]/30 text-[#FFF9F2]"
                          : "border-[#FFF9F2]/12 text-[#FFF9F2]/50 group-hover:text-[#FFF9F2]/80"
                      }`}
                    >
                      <Icon className="h-5 w-5 stroke-[1.5]" />
                    </div>

                    <div>
                      <h3 className="text-2xl font-medium tracking-[-0.025em] text-[#FFF9F2] sm:text-[32px]">
                        {item.titleRegular}{" "}
                        <span className="font-serif font-normal italic tracking-[-0.01em] text-[#FFF9F2]/85">
                          {item.titleItalic}
                        </span>
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#FFF9F2]/55 sm:text-[15px]">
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
            <div className="sticky top-28 h-[460px] w-full overflow-hidden border border-[#FFF9F2]/[0.1] bg-[#15141A] lg:h-full lg:min-h-[560px]">
              {services.items.map((item: ServiceRow, idx: number) => {
                const isActive = activeIndex === idx;
                return (
                  <div
                    key={item.id}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 flex flex-col justify-between bg-gradient-to-br p-8 transition-all duration-500 ease-out sm:p-10 ${
                      item.previewAccent
                    } ${
                      isActive
                        ? "translate-y-0 opacity-100"
                        : "pointer-events-none translate-y-4 opacity-0"
                    }`}
                  >
                    <div className="flex items-center justify-between border-b border-[#FFF9F2]/10 pb-4 text-xs uppercase tracking-[0.14em] text-[#FFF9F2]/60">
                      <span>{item.previewLabel}</span>
                      <span>yerko.dev</span>
                    </div>

                    <div className="my-auto py-8">
                      <p className="font-serif text-4xl leading-[1.15] italic text-[#FFF9F2] sm:text-[42px]">
                        {item.previewHeading}
                      </p>
                      <p className="mt-5 text-base leading-relaxed text-[#FFF9F2]/65">
                        {item.previewDetail}
                      </p>
                    </div>

                    <div className="border-t border-[#FFF9F2]/10 pt-5">
                      <SemssyButton
                        href="#contacto"
                        label="Consultar este servicio"
                        variant="secondary"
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
