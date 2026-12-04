"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

export function SparkleIcon({ className = "h-3.5 w-3.5 text-[#c6ff2e]" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
    </svg>
  );
}

export function SectionDivider({ align = "left" }: { align?: "left" | "right" | "center" }) {
  const posClass =
    align === "left"
      ? "left-[12%]"
      : align === "right"
        ? "right-[12%]"
        : "left-1/2 -translate-x-1/2";

  return (
    <div className="relative mx-auto w-full border-t border-white/[0.1]">
      <svg
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className={`pointer-events-none absolute -top-6 h-12 w-12 text-white/20 ${posClass}`}
      >
        <path
          d="M24 2L26.2 21.8L46 24L26.2 26.2L24 46L21.8 26.2L2 24L21.8 21.8L24 2Z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
}

export function Eyebrow({
  label,
  centered = false,
}: {
  label: string;
  centered?: boolean;
}) {
  return (
    <div
      className={`inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-200 ${
        centered ? "justify-center" : ""
      }`}
    >
      {centered && <span className="h-[2px] w-6 bg-[#c6ff2e]" />}
      <span>{label}</span>
      <span className="h-[2px] w-6 bg-[#c6ff2e]" />
    </div>
  );
}

interface PillButtonProps {
  href: string;
  label: string;
  variant?: "lime" | "outline";
  size?: "sm" | "md";
  external?: boolean;
  onClick?: () => void;
}

export function PillButton({
  href,
  label,
  variant = "lime",
  size = "md",
  external = false,
  onClick,
}: PillButtonProps) {
  const isLime = variant === "lime";
  const isSm = size === "sm";

  return (
    <a
      href={href}
      onClick={onClick}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className={`pill-btn group inline-flex items-center gap-3 rounded-full font-display font-bold uppercase tracking-[0.06em] transition-colors ${
        isSm ? "h-[42px] pl-5 pr-1.5 text-[11px]" : "h-[48px] pl-6 pr-2 text-xs"
      } ${
        isLime
          ? "bg-[#c6ff2e] text-black hover:bg-[#d8ff63]"
          : "border border-white/25 bg-black/40 text-white hover:border-[#c6ff2e]"
      }`}
    >
      <span className="relative inline-block overflow-hidden leading-tight">
        <span className="pill-text-primary">{label}</span>
        <span className="pill-text-hover" aria-hidden="true">
          {label}
        </span>
      </span>

      <span
        className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-full ${
          isSm ? "h-8 w-8" : "h-9 w-9"
        } ${
          isLime
            ? "bg-black text-[#c6ff2e]"
            : "border border-white/20 bg-white/[0.04] text-white group-hover:border-[#c6ff2e] group-hover:text-[#c6ff2e]"
        }`}
      >
        <ArrowUpRight className="pill-arrow-primary h-4 w-4" />
        <ArrowUpRight className="pill-arrow-hover h-4 w-4" aria-hidden="true" />
      </span>
    </a>
  );
}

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
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? "translate-y-0 opacity-100" : "translate-y-7 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}
