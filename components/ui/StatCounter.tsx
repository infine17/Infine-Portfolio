"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

interface StatCounterProps {
  value: number;
  label: string;
  suffix?: string;
  decimals?: number;
}

export function StatCounter({
  value,
  label,
  suffix = "+",
  decimals = 0,
}: StatCounterProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);

  const formatNum = (val: number) =>
    decimals > 0 ? val.toFixed(decimals) : Math.round(val).toString();

  useEffect(() => {
    if (!numRef.current || !wrapRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      numRef.current.textContent = formatNum(value);
      return;
    }

    const ctx = gsap.context(() => {
      const obj = { val: 0 };
      gsap.to(obj, {
        val: value,
        duration: 1.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: wrapRef.current,
          start: "top 90%",
          once: true,
        },
        onUpdate: () => {
          if (numRef.current) {
            numRef.current.textContent =
              decimals > 0
                ? obj.val.toFixed(decimals)
                : Math.round(obj.val).toString();
          }
        },
      });
    }, wrapRef);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, decimals]);

  return (
    <div
      ref={wrapRef}
      className="flex flex-col gap-1.5 border-t border-[var(--line)] pt-5"
    >
      <div
        className="text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--text)] flex items-baseline gap-0.5"
        style={{ fontFamily: "var(--font-nohemi)", letterSpacing: "-2px" }}
      >
        <span ref={numRef}>{decimals > 0 ? (0).toFixed(decimals) : "0"}</span>
        <span className="text-[var(--accent)]">{suffix}</span>
      </div>
      <span
        className="text-[11px] uppercase tracking-widest text-[var(--muted)] leading-snug"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        {label}
      </span>
    </div>
  );
}
