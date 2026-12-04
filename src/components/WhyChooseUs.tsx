"use client";

import { useState } from "react";
import { Code2, ShieldCheck, Sparkles, Target } from "lucide-react";
import { portfolioData, type WhyTab } from "@/data/portfolio";
import {
  BracketEyebrow,
  CrosshairBox,
  Reveal,
} from "@/components/SemssyPrimitives";

const iconMap = {
  sparkles: Sparkles,
  code: Code2,
  shield: ShieldCheck,
  target: Target,
};

export function WhyChooseUs() {
  const { why } = portfolioData;
  const [activeIndex, setActiveIndex] = useState(0);
  const currentTab = why.tabs[activeIndex];

  return (
    <section
      id="por-que"
      className="relative border-t border-[#FFF9F2]/[0.06] py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1296px] px-6 lg:px-10">
        {/* Centered Header */}
        <Reveal className="mx-auto mb-20 max-w-3xl text-center">
          <BracketEyebrow label={why.eyebrow} />
          <h2 className="mt-4 text-[42px] leading-[1.1] font-medium tracking-[-0.05em] text-[#FFF9F2] sm:text-[58px] lg:text-[68px]">
            {why.headingRegular}{" "}
            <span className="block font-serif font-normal italic tracking-[-0.015em]">
              {why.headingItalic}
            </span>
          </h2>
        </Reveal>

        {/* 3-Column Interactive Tabs Layout */}
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left: 4 Vertical Tab Triggers */}
          <div className="space-y-6 lg:col-span-4">
            {why.tabs.map((tab: WhyTab, idx: number) => {
              const Icon = iconMap[tab.icon];
              const isActive = activeIndex === idx;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`group flex w-full items-center gap-5 py-2 text-left transition-opacity duration-300 ${
                    isActive
                      ? "opacity-100"
                      : "opacity-45 hover:opacity-80"
                  }`}
                >
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      isActive
                        ? "border-[#FFF9F2]/40 text-[#FFF9F2]"
                        : "border-[#FFF9F2]/15 text-[#FFF9F2]/60"
                    }`}
                  >
                    <Icon className="h-5 w-5 stroke-[1.5]" />
                  </span>
                  <span className="text-2xl font-medium tracking-[-0.025em] text-[#FFF9F2] sm:text-[28px]">
                    {tab.titleRegular}{" "}
                    <span className="font-serif font-normal italic tracking-[-0.01em]">
                      {tab.titleItalic}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Center: Moody Visual Frame updating per tab */}
          <div className="lg:col-span-4">
            <div className="relative aspect-[4/4.6] w-full overflow-hidden border border-[#FFF9F2]/[0.1] bg-[#15141A]">
              {why.tabs.map((tab: WhyTab, idx: number) => {
                const isActive = activeIndex === idx;
                return (
                  <div
                    key={tab.id}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 flex flex-col justify-between bg-gradient-to-br p-8 transition-all duration-500 ease-out ${
                      tab.visualAccent
                    } ${
                      isActive
                        ? "scale-100 opacity-100"
                        : "pointer-events-none scale-[1.03] opacity-0"
                    }`}
                  >
                    <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#FFF9F2]/55">
                      {tab.visualCaption}
                    </span>
                    <p className="font-serif text-3xl leading-[1.2] italic text-[#FFF9F2]">
                      &ldquo;{tab.visualQuote}&rdquo;
                    </p>
                    <div className="h-px w-12 bg-[#FFF9F2]/35" />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Crosshair-Bordered Description Card */}
          <div className="lg:col-span-4">
            <CrosshairBox className="flex min-h-[320px] flex-col justify-center bg-[#15141A]/50 p-8 sm:p-10">
              <h3 className="text-2xl font-medium tracking-[-0.02em] text-[#FFF9F2]/90">
                {currentTab.heading}
              </h3>
              <p className="mt-4 text-base leading-[1.7] text-[#FFF9F2]/60">
                {currentTab.description}
              </p>
            </CrosshairBox>
          </div>
        </div>
      </div>
    </section>
  );
}
