"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { StatCounter } from "@/components/ui/StatCounter";
import { content } from "@/lib/content";

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (headlineRef.current) {
        gsap.fromTo(
          headlineRef.current,
          { filter: "blur(10px)", opacity: 0, y: 24 },
          {
            filter: "blur(0px)",
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power2.out",
            clearProps: "transform,opacity,filter",
            scrollTrigger: {
              trigger: headlineRef.current,
              start: "top 90%",
              once: true,
            },
          }
        );
      }

      if (bodyRef.current) {
        gsap.fromTo(
          Array.from(bodyRef.current.children),
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.12,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: bodyRef.current,
              start: "top 92%",
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="scroll-mt-24 py-24 md:py-36 border-t border-[var(--line)]"
    >
      <div className="max-w-5xl mx-auto px-6">
        <SectionLabel number="01" label="About" />

        {/* Blur-to-sharp headline */}
        <h2
          ref={headlineRef}
          className="text-[clamp(30px,5vw,60px)] font-bold leading-[1.06] mb-12 text-[var(--text)] whitespace-pre-line"
          style={{ fontFamily: "var(--font-nohemi)", letterSpacing: "-0.03em" }}
        >
          {content.about.headline}
        </h2>

        {/* Narrative + childhood throwback photo */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start mb-16">
          <div ref={bodyRef} className="md:col-span-7 flex flex-col gap-5">
            {content.about.body.map((para, i) => (
              <p
                key={i}
                className="text-[var(--muted)] leading-[1.85] text-base sm:text-[17px]"
                style={{ fontFamily: "var(--font-body)" }}
              >
                {para}
              </p>
            ))}
          </div>

          <div className="md:col-span-5">
            <div className="border border-[var(--line)] rounded-2xl bg-[var(--panel)] p-3">
              <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden mb-3">
                <Image
                  src={content.portraits.throwback.src}
                  alt={content.portraits.throwback.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 380px"
                  className="object-cover"
                />
              </div>
              <p
                className="text-[11px] text-[var(--subtle)] px-1"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {content.portraits.throwback.caption}
              </p>
            </div>
          </div>
        </div>

        {/* Stat counters */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          {content.about.stats.map((stat) => (
            <StatCounter
              key={stat.label}
              value={stat.value}
              label={stat.label}
              suffix={stat.suffix}
              decimals={stat.decimals}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
