"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Radial starburst logo mark matching Semssy header & footer */
export function StarburstLogo({ className = "h-7 w-7" }: { className?: string }) {
  const rays = Array.from({ length: 18 }, (_, i) => i * 20);
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {rays.map((deg) => (
        <line
          key={deg}
          x1="18"
          y1="3.5"
          x2="18"
          y2="11.5"
          stroke="#FFF9F2"
          strokeWidth="1.7"
          strokeLinecap="round"
          transform={`rotate(${deg} 18 18)`}
        />
      ))}
    </svg>
  );
}

/** Architectural extended crosshair-corner container matching Semssy .border-wrap */
export function CrosshairBox({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      {/* Extended horizontal hairlines */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 -right-2.5 -left-2.5 h-px bg-[#FFF9F2]/[0.12]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-2.5 bottom-0 -left-2.5 h-px bg-[#FFF9F2]/[0.12]"
      />
      {/* Extended vertical hairlines */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-2.5 -bottom-2.5 left-0 w-px bg-[#FFF9F2]/[0.12]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-2.5 right-0 -bottom-2.5 w-px bg-[#FFF9F2]/[0.12]"
      />
      {children}
    </div>
  );
}

/** Bracketed section eyebrow: [ SERVICIOS ] */
export function BracketEyebrow({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  return (
    <p
      className={`text-xs font-medium uppercase tracking-[0.14em] text-[#FFF9F2]/65 ${className}`}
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

/** Sharp 2px-radius Semssy button with rolling text and signature dot */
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

  const baseClasses = `semssy-btn inline-flex items-center justify-center gap-3 rounded-[2px] font-semibold tracking-[-0.02em] transition-colors duration-200 ${
    isSm ? "h-[46px] px-5 text-[14px]" : "h-[54px] px-7 text-[15px]"
  } ${
    isPrimary
      ? "bg-[#FFF9F2] text-[#15141A] hover:bg-[#FFF9F2]/90"
      : "border border-[#FFF9F2]/25 bg-[#15141A]/50 text-[#FFF9F2] hover:border-[#FFF9F2]/55 hover:bg-[#FFF9F2]/[0.06]"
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
          isPrimary ? "bg-[#15141A]" : "bg-[#FFF9F2]"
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

/** Smooth scroll reveal wrapper matching Semssy IX2 fade-up */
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
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}
