"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Radial starburst logo mark in official lavender/light palette */
export function StarburstLogo({ className = "h-7 w-7" }: { className?: string }) {
  const rays = Array.from({ length: 18 }, (_, i) => i * 20);
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {rays.map((deg, idx) => (
        <line
          key={deg}
          x1="18"
          y1="3.5"
          x2="18"
          y2="11.5"
          stroke={idx % 3 === 0 ? "#B98AC4" : "#FAF8FB"}
          strokeWidth="1.7"
          strokeLinecap="round"
          transform={`rotate(${deg} 18 18)`}
        />
      ))}
    </svg>
  );
}

/** Architectural extended crosshair-corner container in subtle lavender */
export function CrosshairBox({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 -right-2 -left-2 h-px bg-[#B98AC4]/[0.18]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-2 bottom-0 -left-2 h-px bg-[#B98AC4]/[0.18]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 -bottom-2 left-0 w-px bg-[#B98AC4]/[0.18]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 right-0 -bottom-2 w-px bg-[#B98AC4]/[0.18]"
      />
      {children}
    </div>
  );
}

/** Bracketed section eyebrow in Lavanda (#B98AC4) */
export function BracketEyebrow({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  return (
    <p
      className={`text-[11px] font-medium uppercase tracking-[0.16em] text-[#B98AC4] ${className}`}
    >
      [ {label} ]
    </p>
  );
}

interface SemssyButtonProps {
  href?: string;
  label: string;
  variant?: "primary" | "secondary";
  size?: "sm" | "md";
  external?: boolean;
  type?: "button" | "submit";
  onClick?: () => void;
  className?: string;
}

/** Tactile button with official #601E6E primary fill, active:scale-[0.97], explicit transitions */
export function SemssyButton({
  href,
  label,
  variant = "primary",
  size = "md",
  external = false,
  type = "button",
  onClick,
  className = "",
}: SemssyButtonProps) {
  const isPrimary = variant === "primary";
  const isSm = size === "sm";

  const baseClasses = `brand-btn inline-flex items-center justify-center gap-3 rounded-[4px] font-semibold tracking-[-0.015em] transition-[background-color,border-color,color,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] ${
    isSm ? "h-[42px] px-5 text-[13.5px]" : "h-[48px] px-6 text-[14.5px]"
  } ${
    isPrimary
      ? "bg-[#601E6E] text-[#FAF8FB] hover:bg-[#824391]"
      : "border border-[#B98AC4]/30 bg-[#211A24]/60 text-[#FAF8FB] hover:border-[#B98AC4]/65 hover:bg-[#381343]/50"
  } ${className}`;

  const content = (
    <>
      <span className="relative inline-block overflow-hidden leading-snug">
        <span className="btn-text-top">{label}</span>
        <span className="btn-text-bottom" aria-hidden="true">
          {label}
        </span>
      </span>
      <span
        aria-hidden="true"
        className={`btn-dot h-1.5 w-1.5 rounded-full ${
          isPrimary ? "bg-[#F1E8F4]" : "bg-[#B98AC4]"
        }`}
      />
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
        className={baseClasses}
      >
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={baseClasses}>
      {content}
    </button>
  );
}

/** Crisp scroll reveal (12px travel, 300ms ease-out, explicit opacity+transform) */
export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
        visible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}
