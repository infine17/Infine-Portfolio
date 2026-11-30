"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import { gsap } from "@/lib/gsap";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { content, type ExpStatus } from "@/lib/content";

const filters = ["All", "Live", "Completed"] as const;
type Filter = (typeof filters)[number];

const statusColors: Record<ExpStatus, string> = {
  Live: "#ff5e00",
  Completed: "#727168",
};

export function Experience() {
  const [active, setActive] = useState<Filter>("All");
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const hasInteracted = useRef(false);

  const filtered = content.experiences.filter(
    (item) => active === "All" || item.status === active
  );

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !listRef.current) return;

    const ctx = gsap.context(() => {
      if (!listRef.current) return;
      const cards = Array.from(listRef.current.children);
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: card,
              start: "top 95%",
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!hasInteracted.current) return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !listRef.current) return;

    const ctx = gsap.context(() => {
      if (!listRef.current) return;
      gsap.fromTo(
        Array.from(listRef.current.children),
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.35,
          stagger: 0.06,
          ease: "power2.out",
          clearProps: "transform,opacity",
        }
      );
    }, listRef);

    return () => ctx.revert();
  }, [active]);

  const handleFilter = (filter: Filter) => {
    hasInteracted.current = true;
    setActive(filter);
  };

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="scroll-mt-24 py-24 md:py-36 border-t border-[var(--line)]"
    >
      <div className="max-w-5xl mx-auto px-6">
        <SectionLabel number="02" label="Experience & Projects" />

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <h2
            className="text-[clamp(28px,4.5vw,52px)] font-bold text-[var(--text)] leading-[1.08]"
            style={{
              fontFamily: "var(--font-nohemi)",
              letterSpacing: "-0.03em",
            }}
          >
            where i&apos;ve actually been.
          </h2>
          <p
            className="text-xs text-[var(--subtle)]"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            live right now vs wrapped up.
          </p>
        </div>

        {/* Status Filter Tabs */}
        <div
          className="flex flex-wrap gap-2 mb-10"
          role="tablist"
          aria-label="Filter experience by status"
        >
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={f === active}
              onClick={() => handleFilter(f)}
              className={clsx(
                "text-[11px] uppercase tracking-wider px-4 py-1.5 rounded-full border transition-colors duration-200",
                f === active
                  ? "border-[var(--accent)] bg-[var(--accent)] text-black font-bold"
                  : "border-[var(--line)] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
              )}
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Dedicated Experience Sections */}
        <div ref={listRef} className="flex flex-col gap-6">
          {filtered.map((item) => {
            const hasImages = item.images && item.images.length > 0;
            return (
              <article
                id={item.id}
                key={item.id}
                className={`scroll-mt-28 rounded-2xl border transition-colors duration-300 overflow-hidden p-6 sm:p-8 ${
                  item.status === "Live"
                    ? "border-[rgba(255,94,0,0.35)] bg-[#160e09] hover:border-[var(--accent)]"
                    : "border-[var(--line)] bg-[var(--panel)] hover:border-[var(--accent)]"
                }`}
              >
                <div
                  className={
                    hasImages
                      ? "grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
                      : "flex flex-col"
                  }
                >
                  {/* Text column */}
                  <div className={hasImages ? "lg:col-span-7" : ""}>
                    {/* Meta row */}
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3">
                        <span
                          className="text-xs text-[var(--subtle)]"
                          style={{ fontFamily: "var(--font-mono)" }}
                        >
                          {item.number}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-full border border-[var(--line)] bg-[rgba(17,17,16,0.65)] text-[var(--text)] font-mono">
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              item.status === "Live" ? "animate-pulse" : ""
                            }`}
                            style={{
                              backgroundColor: statusColors[item.status],
                            }}
                          />
                          {item.status}
                        </span>
                      </div>

                      <span
                        className="text-[11px] uppercase tracking-widest text-[var(--accent)]"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        {item.metric}
                      </span>
                    </div>

                    {/* Title & role subtitle */}
                    <h3
                      className="text-2xl sm:text-3xl font-bold text-[var(--text)] mb-1"
                      style={{
                        fontFamily: "var(--font-nohemi)",
                        letterSpacing: "-0.8px",
                      }}
                    >
                      {item.href ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 hover:text-[var(--accent)] transition-colors"
                        >
                          <span>{item.title}</span>
                          <span className="text-lg text-[var(--accent)]">↗</span>
                        </a>
                      ) : (
                        item.title
                      )}
                    </h3>
                    <p
                      className="text-xs uppercase tracking-widest text-[var(--subtle)] mb-4"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {item.subtitle}
                    </p>

                    {/* Description */}
                    <p
                      className="text-sm sm:text-base text-[var(--muted)] leading-relaxed mb-6 max-w-2xl"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      {item.description}
                    </p>

                    {/* Sub-role status tags */}
                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag.label}
                          className={`inline-flex items-center gap-1.5 text-[11px] px-3 py-1 rounded-full border ${
                            tag.status === "Live"
                              ? "border-[rgba(255,94,0,0.45)] bg-[rgba(255,94,0,0.08)] text-[var(--accent)]"
                              : "border-[var(--line)] bg-[rgba(17,17,16,0.5)] text-[var(--muted)]"
                          }`}
                          style={{ fontFamily: "var(--font-mono)" }}
                        >
                          <span
                            className="w-1.5 h-1.5 rounded-full"
                            style={{
                              backgroundColor: statusColors[tag.status],
                            }}
                          />
                          {tag.label}
                        </span>
                      ))}

                      {item.href && (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[11px] px-3 py-1 rounded-full bg-[#e8e7df] text-[#111110] font-medium hover:bg-[var(--accent)] transition-colors"
                          style={{ fontFamily: "var(--font-mono)" }}
                        >
                          visit channel ↗
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Images column */}
                  {hasImages && item.images && (
                    <div
                      className={`lg:col-span-5 grid gap-3 ${
                        item.images.length > 1 ? "grid-cols-2" : "grid-cols-1"
                      }`}
                    >
                      {item.images.map((img) => {
                        const isContain = img.fit === "contain";
                        const box = (
                          <div
                            className="relative aspect-square rounded-xl overflow-hidden border border-[var(--line)]"
                            style={{ backgroundColor: img.bg ?? "#0a0a09" }}
                          >
                            <Image
                              src={img.src}
                              alt={img.alt}
                              fill
                              sizes="(max-width: 1024px) 50vw, 240px"
                              className={
                                isContain ? "object-contain p-5" : "object-cover"
                              }
                            />
                          </div>
                        );
                        return item.href ? (
                          <a
                            key={img.src}
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block hover:opacity-90 transition-opacity"
                          >
                            {box}
                          </a>
                        ) : (
                          <div key={img.src}>{box}</div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
