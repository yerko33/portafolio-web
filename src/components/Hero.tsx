"use client";

import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { portfolioData, type HeroSlide } from "@/data/portfolio";
import { BracketEyebrow, SemssyButton } from "@/components/SemssyPrimitives";

const slideGradients = [
  "from-[#601E6E]/65 via-[#381343]/80 to-[#140E18]",
  "from-[#824391]/55 via-[#381343]/80 to-[#140E18]",
  "from-[#381343]/90 via-[#601E6E]/55 to-[#140E18]",
];

export function Hero() {
  const { hero } = portfolioData;
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % hero.slides.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [hero.slides.length]);

  return (
    <section
      id="inicio"
      className="brand-hero-bg relative overflow-hidden pt-14 pb-12 lg:pt-20 lg:pb-16"
    >
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        {/* Main 2-Column Hero Grid */}
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy */}
          <div className="lg:col-span-7">
            <BracketEyebrow label="YOCIS · POR YERKO · ANALISTA PROGRAMADOR" />

            <h1 className="mt-5 text-[40px] leading-[1.08] font-medium tracking-[-0.03em] text-[#FAF8FB] sm:text-[52px] lg:text-[60px]">
              <span className="block">{hero.titleRegular}</span>
              <span className="block font-serif font-normal italic tracking-[-0.01em] text-[#B98AC4]">
                {hero.titleItalic}
              </span>
            </h1>

            <p className="mt-6 max-w-[54ch] text-[16px] leading-[1.65] text-[#F1E8F4]/70 sm:text-[17px]">
              {hero.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <SemssyButton
                href="#proyectos"
                label="Ver Proyectos"
                variant="primary"
              />
              <SemssyButton
                href="#contacto"
                label="Hablemos"
                variant="secondary"
              />
            </div>
          </div>

          {/* Right Interactive Tag Bar + Auto-Advancing Showcase Slider */}
          <div className="lg:col-span-5">
            <div className="mb-3.5 flex flex-wrap gap-2">
              {hero.slides.map((slide: HeroSlide, idx: number) => {
                const isActive = activeSlide === idx;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    className={`rounded-[4px] border px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] transition-[border-color,background-color,color,transform] duration-200 active:scale-[0.97] ${
                      isActive
                        ? "border-[#B98AC4]/70 bg-[#601E6E]/45 text-[#FAF8FB]"
                        : "border-[#B98AC4]/18 bg-transparent text-[#F1E8F4]/50 hover:border-[#B98AC4]/40 hover:text-[#FAF8FB]"
                    }`}
                  >
                    {slide.tag}
                  </button>
                );
              })}
            </div>

            {/* Editorial Slide Frame */}
            <div className="relative aspect-[4/3.4] w-full overflow-hidden rounded-[12px] border border-[#B98AC4]/20 bg-[#1D1423]">
              {hero.slides.map((slide: HeroSlide, idx: number) => {
                const isActive = activeSlide === idx;
                return (
                  <div
                    key={slide.id}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 flex flex-col justify-between bg-gradient-to-br p-7 transition-[opacity,transform] duration-250 ease-[cubic-bezier(0.23,1,0.32,1)] sm:p-8 ${
                      slideGradients[idx % slideGradients.length]
                    } ${
                      isActive
                        ? "translate-y-0 opacity-100"
                        : "pointer-events-none translate-y-2 opacity-0"
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-[#B98AC4]">
                      <span>[ {slide.eyebrow} ]</span>
                      <span className="tabular-nums">0{idx + 1} / 03</span>
                    </div>

                    <div className="my-auto py-3">
                      <p className="text-2xl leading-[1.18] font-medium tracking-[-0.025em] text-[#FAF8FB] sm:text-[28px]">
                        {slide.title}{" "}
                        <span className="block font-serif font-normal italic tracking-[-0.01em] text-[#F1E8F4]">
                          {slide.italicTitle}
                        </span>
                      </p>
                      <p className="mt-3.5 max-w-[42ch] text-sm leading-relaxed text-[#F1E8F4]/70">
                        {slide.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#B98AC4]/15 pt-3.5 text-xs text-[#F1E8F4]/60">
                      <span>{slide.meta}</span>
                      <span className="h-1.5 w-1.5 rounded-full bg-[#B98AC4]" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Hero Bottom Bar: Focus + Infinite Marquee Ticker */}
        <div className="mt-16 grid items-center gap-7 border-t border-[#B98AC4]/[0.14] pt-8 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="text-xl font-medium tracking-[-0.02em] text-[#FAF8FB]">
              {hero.bottomLabelRegular}{" "}
              <span className="font-serif font-normal italic text-[#B98AC4]">
                {hero.bottomLabelItalic}
              </span>
            </p>
            <div className="mt-2 flex items-center gap-1.5">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star
                  key={i}
                  className="h-3.5 w-3.5 fill-[#B98AC4] text-[#B98AC4]"
                />
              ))}
              <span className="ml-2 text-xs text-[#F1E8F4]/60">
                {hero.bottomSubtext}
              </span>
            </div>
          </div>

          <div className="marquee-hover-pause overflow-hidden lg:col-span-9">
            <div className="animate-brand-marquee items-center gap-3.5">
              {[
                ...hero.tickerItems,
                ...hero.tickerItems,
                ...hero.tickerItems,
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex h-[56px] min-w-[185px] shrink-0 items-center justify-center rounded-[4px] border border-[#B98AC4]/[0.15] bg-[#381343]/25 px-5 text-xs font-medium uppercase tracking-[0.08em] text-[#F1E8F4]/70 transition-[border-color,color] duration-200 hover:border-[#B98AC4]/40 hover:text-[#FAF8FB]"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
