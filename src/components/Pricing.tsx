import { Check, Clock, Sparkles } from "lucide-react";
import { portfolioData, type PricingTier } from "@/data/portfolio";
import {
  BracketEyebrow,
  CrosshairBox,
  Reveal,
  SemssyButton,
} from "@/components/SemssyPrimitives";

export function Pricing() {
  const { pricing } = portfolioData;

  return (
    <section
      id="planes"
      className="brand-section-glow relative scroll-mt-[76px] border-t border-[#B98AC4]/[0.12] py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        {/* Split Header */}
        <Reveal className="mb-14 grid items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <BracketEyebrow label={pricing.eyebrow} />
            <h2 className="mt-3.5 text-[34px] leading-[1.12] font-medium tracking-[-0.025em] text-[#FAF8FB] sm:text-[42px] lg:text-[46px]">
              {pricing.headingRegular}{" "}
              <span className="font-serif font-normal italic tracking-[-0.01em] text-[#B98AC4]">
                {pricing.headingItalic}
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:text-right">
            <p className="ml-auto max-w-[40ch] text-[15px] leading-relaxed text-[#F1E8F4]/65">
              {pricing.subcopy}
            </p>
          </div>
        </Reveal>

        {/* 3-Column Plans Grid */}
        <div className="grid items-stretch gap-7 lg:grid-cols-3">
          {pricing.plans.map((plan: PricingTier, idx: number) => (
            <Reveal key={plan.id} delay={idx * 60}>
              <CrosshairBox
                className={`flex h-full flex-col justify-between p-7 sm:p-8 ${
                  plan.featured
                    ? "bg-gradient-to-b from-[#601E6E]/45 via-[#381343]/75 to-[#1D1423]/95 ring-1 ring-[#B98AC4]/40"
                    : "bg-[#1D1423]/70"
                }`}
              >
                <div>
                  {/* Top Row */}
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-medium tracking-[-0.02em] text-[#FAF8FB]">
                        {plan.name}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#F1E8F4]/65">
                        {plan.subtitle}
                      </p>
                    </div>
                    {plan.featured && (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-[4px] border border-[#B98AC4]/45 bg-[#601E6E]/70 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#FAF8FB]">
                        <Sparkles className="h-3 w-3 text-[#F1E8F4]" />
                        Popular
                      </span>
                    )}
                  </div>

                  {/* Price Block */}
                  <div className="mt-6 border-y border-[#B98AC4]/18 py-5">
                    <p className="tabular-nums text-3xl font-medium tracking-[-0.03em] text-[#FAF8FB] sm:text-[34px]">
                      {plan.priceLabel}
                    </p>
                    <p className="mt-1 text-xs font-medium uppercase tracking-[0.12em] text-[#B98AC4]">
                      {plan.priceNote}
                    </p>
                    <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs text-[#F1E8F4]/70">
                      <Clock className="h-3.5 w-3.5 text-[#B98AC4]" />
                      {plan.delivery}
                    </p>
                    {plan.tiersSummary && (
                      <p className="mt-2 tabular-nums text-[11.5px] text-[#F1E8F4]/55">
                        {plan.tiersSummary}
                      </p>
                    )}
                  </div>

                  {/* Features List */}
                  <ul className="mt-6 space-y-3">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#F1E8F4]/80"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B98AC4]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Add-on + CTA */}
                <div className="mt-8 pt-4">
                  {plan.addonNote && (
                    <p className="mb-5 rounded-[4px] border border-[#B98AC4]/18 bg-[#140E18]/65 px-3.5 py-2.5 text-xs leading-relaxed text-[#F1E8F4]/75">
                      {plan.addonNote}
                    </p>
                  )}

                  <SemssyButton
                    href="#contacto"
                    label={plan.ctaLabel}
                    variant={plan.featured ? "primary" : "secondary"}
                    size="sm"
                    className="w-full"
                  />
                </div>
              </CrosshairBox>
            </Reveal>
          ))}
        </div>

        {/* Commercial Footnote */}
        <Reveal delay={160}>
          <p className="mt-10 text-center text-xs leading-relaxed text-[#F1E8F4]/55 sm:text-[13px]">
            {pricing.footnote}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
