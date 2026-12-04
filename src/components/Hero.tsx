"use client";

import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { portfolioData, type HeroSlide } from "@/data/portfolio";
import { SemssyButton } from "@/components/SemssyPrimitives";

export function Hero() {
  const { hero } = portfolioData;
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % hero.slides.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [hero.slides.length]);

  return (
    <section
      id="inicio"
      className="semssy-hero-bg relative overflow-hidden pt-16 pb-14 lg:pt-24 lg:pb-20"
    >
      <div className="mx-auto max-w-[1296px] px-6 lg:px-10">
        {/* Main 2-Column Hero Grid */}
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Copy */}
          <div className="lg:col-span-7">
            <h1 className="text-[52px] leading-[1.06] font-medium tracking-[-0.05em] text-[#FFF9F2] sm:text-[72px] lg:text-[88px]">
              <span className="block">{hero.titleRegular}</span>
              <span className="block font-serif font-normal italic tracking-[-0.02em] text-[#FFF9F2]/92">
                {hero.titleItalic}
              </span>
            </h1>

            <p className="mt-7 max-w-[540px] text-[17px] leading-[1.6] tracking-[-0.015em] text-[#FFF9F2]/60 sm:text-[18px]">
              {hero.subheadline}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <SemssyButton
                href="#servicios"
                label="Servicios"
                variant="primary"
              />
              <SemssyButton
                href="#proyectos"
                label="Ver Portafolio"
                variant="secondary"
              />
            </div>
          </div>

          {/* Right Interactive Tag Bar + Auto-Advancing Showcase Slider */}
          <div className="lg:col-span-5">
            {/* 3 Boxed Tags synced with slides */}
            <div className="mb-4 flex flex-wrap gap-2.5">
              {hero.slides.map((slide: HeroSlide, idx: number) => {
                const isActive = activeSlide === idx;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    className={`rounded-[2px] border px-4 py-2 text-[11px] font-medium uppercase tracking-[0.12em] transition-all duration-300 ${
                      isActive
                        ? "border-[#82878E] bg-[#FFF9F2]/[0.07] text-[#FFF9F2]"
                        : "border-[#FFF9F2]/[0.1] bg-transparent text-[#FFF9F2]/45 hover:border-[#FFF9F2]/25 hover:text-[#FFF9F2]/80"
                    }`}
                  >
                    {slide.tag}
                  </button>
                );
              })}
            </div>

            {/* Square / 4:3 Editorial Slide Frame */}
            <div className="relative aspect-[4/3.6] w-full overflow-hidden border border-[#FFF9F2]/[0.1] bg-[#15141A]">
              {hero.slides.map((slide: HeroSlide, idx: number) => {
                const isActive = activeSlide === idx;
                return (
                  <div
                    key={slide.id}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 flex flex-col justify-between bg-gradient-to-br p-7 transition-all duration-700 ease-out sm:p-9 ${
                      slide.accent
                    } ${
                      isActive
                        ? "translate-y-0 scale-100 opacity-100"
                        : "pointer-events-none translate-y-3 scale-[1.02] opacity-0"
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs uppercase tracking-[0.14em] text-[#FFF9F2]/60">
                      <span>[ {slide.eyebrow} ]</span>
                      <span>0{idx + 1} / 03</span>
                    </div>

                    <div className="my-auto py-4">
                      <p className="text-3xl leading-[1.15] font-medium tracking-[-0.03em] text-[#FFF9F2] sm:text-4xl">
                        {slide.title}{" "}
                        <span className="block font-serif font-normal italic tracking-[-0.01em] text-[#FFF9F2]/90">
                          {slide.italicTitle}
                        </span>
                      </p>
                      <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#FFF9F2]/65">
                        {slide.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#FFF9F2]/10 pt-4 text-xs text-[#FFF9F2]/55">
                      <span>{slide.meta}</span>
                      <span className="h-1.5 w-1.5 rounded-full bg-[#FFF9F2]/70" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Hero Bottom Bar: Rating/Focus + Infinite Marquee Ticker */}
        <div className="mt-20 grid items-center gap-8 border-t border-[#FFF9F2]/[0.08] pt-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="text-2xl font-medium tracking-[-0.03em] text-[#FFF9F2]/85">
              {hero.bottomLabelRegular}{" "}
              <span className="font-serif font-normal italic text-[#FFF9F2]">
                {hero.bottomLabelItalic}
              </span>
            </p>
            <div className="mt-2.5 flex items-center gap-1.5">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star
                  key={i}
                  className="h-3.5 w-3.5 fill-[#FFF9F2]/75 text-[#FFF9F2]/75"
                />
              ))}
              <span className="ml-2 text-xs text-[#FFF9F2]/55">
                {hero.bottomSubtext}
              </span>
            </div>
          </div>

          {/* Infinite Bordered Ticker */}
          <div className="marquee-hover-pause overflow-hidden lg:col-span-9">
            <div className="animate-semssy-marquee items-center gap-4">
              {[
                ...hero.tickerItems,
                ...hero.tickerItems,
                ...hero.tickerItems,
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex h-[68px] min-w-[200px] shrink-0 items-center justify-center border border-[#FFF9F2]/[0.08] bg-[#FFF9F2]/[0.02] px-6 text-sm font-medium tracking-[-0.01em] text-[#FFF9F2]/60 transition-colors hover:border-[#FFF9F2]/20 hover:text-[#FFF9F2]"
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
