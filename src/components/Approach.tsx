"use client";

import { useState } from "react";
import { portfolioData, type ApproachStep } from "@/data/portfolio";
import {
  Eyebrow,
  Reveal,
  SparkleIcon,
} from "@/components/UiPrimitives";

export function Approach() {
  const { approach, dualMarquee } = portfolioData;
  const [activeStep, setActiveStep] = useState(0);

  return (
    <>
      <section id="proceso" className="relative py-24 lg:py-28">
        <div className="mx-auto max-w-[1329px] px-6 lg:px-12">
          <Reveal className="mb-16 text-center">
            <Eyebrow label={approach.eyebrow} centered />
            <h2 className="mx-auto mt-5 max-w-4xl font-serif text-4xl leading-[1.2] font-normal text-white sm:text-5xl">
              {approach.headingLine1}
              <br />
              {approach.headingLine2Prefix}{" "}
              <span className="text-[#c6ff2e]">
                {approach.headingHighlight}
              </span>
            </h2>
          </Reveal>

          {/* 4-Column Brushed Cards matching My Approach */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {approach.steps.map((step: ApproachStep, idx: number) => {
              const isActive = activeStep === idx;
              return (
                <Reveal key={step.number} delay={idx * 80}>
                  <div
                    onMouseEnter={() => setActiveStep(idx)}
                    className={`brushed-card group flex min-h-[320px] flex-col justify-between rounded-2xl p-7 transition-all duration-300 ${
                      isActive
                        ? "border-[#c6ff2e]/45 -translate-y-1"
                        : "hover:border-white/20"
                    }`}
                  >
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-full font-display text-sm font-bold transition-colors duration-300 ${
                        isActive
                          ? "bg-[#c6ff2e] text-black"
                          : "border border-white/10 bg-white/[0.05] text-[#c6ff2e]"
                      }`}
                    >
                      {step.number}
                    </div>

                    <div className="mt-16">
                      <h3 className="font-serif text-2xl font-normal text-white">
                        {step.title}
                      </h3>
                      <p className="mt-3 text-sm leading-[1.65] text-zinc-400">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dual Opposing-Direction Serif Marquee */}
      <div className="marquee-pause overflow-hidden border-y border-white/[0.1] bg-[#040404]">
        {/* Row 1: Left */}
        <div className="border-b border-white/[0.08] py-5">
          <div className="animate-marquee-left items-center">
            {[
              ...dualMarquee.row1,
              ...dualMarquee.row1,
              ...dualMarquee.row1,
              ...dualMarquee.row1,
            ].map((word, idx) => (
              <div
                key={idx}
                className="flex shrink-0 items-center gap-8 pr-8 font-serif text-2xl uppercase tracking-wide text-white sm:text-3xl"
              >
                <span>{word}</span>
                <SparkleIcon className="h-4 w-4 text-[#c6ff2e]" />
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: Right */}
        <div className="py-5">
          <div className="animate-marquee-right items-center">
            {[
              ...dualMarquee.row2,
              ...dualMarquee.row2,
              ...dualMarquee.row2,
              ...dualMarquee.row2,
            ].map((word, idx) => (
              <div
                key={idx}
                className="flex shrink-0 items-center gap-8 pr-8 font-serif text-2xl uppercase tracking-wide text-zinc-400 sm:text-3xl"
              >
                <span>{word}</span>
                <SparkleIcon className="h-4 w-4 text-[#c6ff2e]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
