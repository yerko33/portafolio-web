"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { portfolioData, type FaqItem } from "@/data/portfolio";
import {
  Eyebrow,
  PillButton,
  Reveal,
  SectionDivider,
} from "@/components/UiPrimitives";

export function MidCtaAndFaq() {
  const { midCta, faqs } = portfolioData;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      {/* Mid-Page Liquid-Wave CTA Banner */}
      <section className="relative py-24 lg:py-28">
        <div className="mx-auto max-w-[1329px] px-6 lg:px-12">
          <Reveal>
            <div className="bg-liquid-dark lime-top-bottom-glow relative overflow-hidden rounded-3xl border border-white/[0.1] px-6 py-20 text-center sm:px-12 sm:py-24">
              {/* Subtle organic wave highlights */}
              <div className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-white/[0.04] blur-[90px]" />
              <div className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-[#c6ff2e]/[0.07] blur-[100px]" />

              <div className="relative mx-auto max-w-3xl">
                <Eyebrow label={midCta.eyebrow} centered />

                <h2 className="mt-6 font-serif text-4xl leading-[1.18] font-normal text-white sm:text-5xl lg:text-[58px]">
                  {midCta.headingPrefix}{" "}
                  <span className="text-[#c6ff2e]">
                    {midCta.headingHighlight}
                  </span>
                </h2>

                <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-400">
                  {midCta.subtitle}
                </p>

                <div className="mt-9 flex justify-center">
                  <PillButton
                    href="#contacto"
                    label={midCta.ctaLabel}
                    variant="lime"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <SectionDivider align="right" />

      {/* FAQs Accordion Section */}
      <section id="preguntas" className="relative py-24 lg:py-28">
        <div className="mx-auto max-w-[1329px] px-6 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left Sticky Heading */}
            <Reveal className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <Eyebrow label={faqs.eyebrow} />
                <h2 className="mt-4 font-serif text-4xl leading-[1.18] font-normal text-white sm:text-5xl">
                  {faqs.headingPrefix}
                  <br />
                  <span className="text-[#c6ff2e]">
                    {faqs.headingHighlight}
                  </span>
                </h2>
                <p className="mt-5 max-w-md text-base leading-relaxed text-zinc-400">
                  {faqs.subtitle}
                </p>
              </div>
            </Reveal>

            {/* Right Accordion Items */}
            <div className="space-y-4 lg:col-span-7">
              {faqs.items.map((item: FaqItem, idx: number) => {
                const isOpen = openIndex === idx;
                return (
                  <Reveal key={item.question} delay={idx * 50}>
                    <div
                      className={`brushed-card overflow-hidden rounded-2xl transition-colors duration-300 ${
                        isOpen ? "border-[#c6ff2e]/35" : "hover:border-white/20"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenIndex(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 px-7 py-6 text-left"
                      >
                        <span className="font-serif text-lg font-normal text-white sm:text-xl">
                          {item.question}
                        </span>
                        <Plus
                          className={`h-5 w-5 shrink-0 text-[#c6ff2e] transition-transform duration-300 ${
                            isOpen ? "rotate-45" : "rotate-0"
                          }`}
                        />
                      </button>

                      <div
                        className={`grid transition-all duration-300 ease-out ${
                          isOpen
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="px-7 pb-6 text-base leading-[1.65] text-zinc-400">
                            {item.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <SectionDivider align="right" />
    </>
  );
}
