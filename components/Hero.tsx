"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";
import { content } from "@/lib/content";

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const linesRef = useRef<(HTMLHeadingElement | null)[]>([]);
  const matrixRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const [typedAlias, setTypedAlias] = useState(content.aliases[0]);

  // Character-by-character typewriter loop for aliases
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let aliasIdx = 0;
    let charIdx = content.aliases[0].length;
    let isDeleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const currentWord = content.aliases[aliasIdx];

      if (!isDeleting) {
        if (charIdx < currentWord.length) {
          charIdx += 1;
          setTypedAlias(currentWord.slice(0, charIdx));
          timer = setTimeout(tick, 85);
        } else {
          isDeleting = true;
          timer = setTimeout(tick, 1400);
        }
      } else {
        if (charIdx > 0) {
          charIdx -= 1;
          setTypedAlias(currentWord.slice(0, charIdx));
          timer = setTimeout(tick, 45);
        } else {
          isDeleting = false;
          aliasIdx = (aliasIdx + 1) % content.aliases.length;
          timer = setTimeout(tick, 240);
        }
      }
    };

    timer = setTimeout(() => {
      isDeleting = true;
      tick();
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  // GSAP load animation — fast, overlapping reveal
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const headings = linesRef.current.filter(
        (el): el is HTMLHeadingElement => el !== null
      );
      const highlights = matrixRef.current
        ? Array.from(matrixRef.current.children)
        : [];

      if (headings.length) {
        gsap.fromTo(
          headings,
          { y: 44, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity",
          }
        );
      }

      if (subRef.current) {
        gsap.fromTo(
          subRef.current,
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            delay: 0.2,
            ease: "power2.out",
            clearProps: "transform,opacity",
          }
        );
      }

      if (photoRef.current) {
        gsap.fromTo(
          photoRef.current,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            delay: 0.25,
            ease: "power2.out",
            clearProps: "transform,opacity",
          }
        );
      }

      if (highlights.length) {
        gsap.fromTo(
          highlights,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            delay: 0.28,
            stagger: 0.05,
            ease: "power2.out",
            clearProps: "transform,opacity",
          }
        );
      }

      if (scrollRef.current) {
        gsap.to(scrollRef.current, {
          y: 7,
          repeat: -1,
          yoyo: true,
          duration: 0.9,
          ease: "sine.inOut",
          delay: 0.9,
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-24 pb-14"
    >
      {/* Subtle opraah-inspired perspective grid floor */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none select-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255, 94, 0, 0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 94, 0, 0.06) 1px, transparent 1px)
          `,
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 85% 65% at 50% 85%, black 30%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 65% at 50% 85%, black 30%, transparent 100%)",
        }}
      />

      {/* Ambient orange glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 94, 0, 0.09) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center mb-12">
          {/* Left column: headline + typewriter */}
          <div className="lg:col-span-8">
            <div className="flex items-center gap-2.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
              <span
                className="text-[11px] uppercase tracking-widest text-[var(--muted)]"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                communities, events, bots &amp; chaos
              </span>
            </div>

            <div className="mb-7">
              {content.heroLines.map((line, i) => (
                <div key={line} className="overflow-hidden">
                  <h1
                    ref={(el) => {
                      linesRef.current[i] = el;
                    }}
                    className={`text-[clamp(44px,7.5vw,92px)] font-bold leading-[0.95] ${
                      i === content.heroLines.length - 1
                        ? "text-[var(--accent)]"
                        : "text-[var(--text)]"
                    }`}
                    style={{
                      fontFamily: "var(--font-nohemi)",
                      letterSpacing: "-0.04em",
                    }}
                  >
                    {line}
                  </h1>
                </div>
              ))}
            </div>

            {/* Locked-height alias typewriter */}
            <div
              ref={subRef}
              className="text-[var(--muted)] text-base md:text-lg max-w-xl leading-relaxed"
              style={{ fontFamily: "var(--font-body)" }}
            >
              <p>
                i go by{" "}
                <span className="text-[var(--text)] font-semibold">
                  {content.name}
                </span>{" "}
                — mostly called infinity for some reason.
              </p>
              <p className="mt-1 h-7 flex items-center gap-1.5 whitespace-nowrap overflow-hidden">
                <span>sometimes</span>
                <span
                  className="inline-flex items-center text-[var(--accent)] font-medium"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {typedAlias}
                  <span
                    className="inline-block w-[2px] h-4 bg-[var(--accent)] ml-0.5 animate-caret"
                    aria-hidden="true"
                  />
                </span>
              </p>
            </div>
          </div>

          {/* Right column: INFINE present portrait */}
          <div ref={photoRef} className="lg:col-span-4 flex lg:justify-end">
            <div className="relative w-56 sm:w-64 lg:w-full max-w-[270px] rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-2.5 shadow-2xl">
              <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden bg-[#0a0a09]">
                <Image
                  src={content.portraits.main.src}
                  alt={content.portraits.main.alt}
                  fill
                  sizes="(max-width: 1024px) 256px, 270px"
                  className="object-cover object-top"
                  priority
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(17,17,16,0.75) 0%, transparent 45%)",
                  }}
                />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                  <span
                    className="text-[10px] uppercase tracking-widest text-[var(--text)]"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    INFINE
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-[var(--accent)] font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                    building
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4 real highlight jump cards (no generic Manager/Staff labels) */}
        <div
          ref={matrixRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-12"
        >
          {content.heroHighlights.map((item) => (
            <a
              key={item.label}
              href={item.target}
              className="group text-left border border-[var(--line)] bg-[rgba(26,26,24,0.55)] backdrop-blur-sm rounded-xl px-4 py-3.5 hover:border-[var(--accent)] hover:bg-[rgba(255,94,0,0.06)] transition-colors duration-300"
            >
              <div className="flex items-center justify-between mb-1">
                <span
                  className="text-sm sm:text-base font-bold text-[var(--text)] group-hover:text-[var(--accent)] transition-colors"
                  style={{
                    fontFamily: "var(--font-nohemi)",
                    letterSpacing: "-0.3px",
                  }}
                >
                  {item.label}
                </span>
                <span
                  className="text-xs text-[var(--subtle)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  aria-hidden="true"
                >
                  ↗
                </span>
              </div>
              <div
                className="text-[10px] text-[var(--subtle)] uppercase tracking-widest"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {item.meta}
              </div>
            </a>
          ))}
        </div>

        {/* Scroll cue */}
        <a href="#about" className="inline-flex items-center gap-3 group">
          <div
            ref={scrollRef}
            className="w-6 h-9 border border-[var(--line)] group-hover:border-[var(--accent)] rounded-full flex items-start justify-center pt-2 transition-colors"
          >
            <div className="w-1 h-2 bg-[var(--accent)] rounded-full" />
          </div>
          <span
            className="text-[11px] uppercase tracking-widest text-[var(--subtle)] group-hover:text-[var(--muted)] transition-colors"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            see the whole story
          </span>
        </a>
      </div>
    </section>
  );
}
