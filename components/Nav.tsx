"use client";
import { useEffect, useState } from "react";
import { content } from "@/lib/content";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[rgba(17,17,16,0.92)] backdrop-blur-[16px] border-b border-[var(--line)]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-5xl mx-auto px-6 h-[74px] flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            className="flex items-center text-xl font-bold tracking-tight"
            style={{ fontFamily: "var(--font-nohemi)" }}
          >
            <span className="text-[var(--text)]">{content.tagline}</span>
            <span className="text-[var(--accent)]">{content.taglineSuffix}</span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[11px] uppercase tracking-widest text-[var(--muted)] hover:text-[var(--text)] transition-colors duration-200"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA pill */}
          <div className="hidden md:flex items-center">
            <a
              href="#contact"
              className="text-xs px-5 py-2 rounded-full border border-[var(--accent)] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-black transition-all duration-200 font-semibold"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              Let&apos;s Talk
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="md:hidden flex flex-col justify-center gap-1.5 p-2 z-50"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <span
              className={`block w-6 h-0.5 bg-[var(--text)] transition-all duration-300 ${
                menuOpen ? "rotate-45 translate-y-2" : ""
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-[var(--text)] transition-all duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-[var(--text)] transition-all duration-300 ${
                menuOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <div
        className={`fixed inset-0 z-40 bg-[var(--bg)] flex flex-col items-center justify-center gap-8 transition-all duration-300 md:hidden ${
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        aria-hidden={!menuOpen}
      >
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            onClick={() => setMenuOpen(false)}
            className="text-3xl font-bold text-[var(--text)] hover:text-[var(--accent)] transition-colors"
            style={{ fontFamily: "var(--font-nohemi)" }}
          >
            {link.label}
          </a>
        ))}
        <a
          href="#contact"
          onClick={() => setMenuOpen(false)}
          className="mt-4 px-8 py-3 rounded-full bg-[var(--accent)] text-black font-bold text-sm"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          Let&apos;s Talk
        </a>
      </div>
    </>
  );
}
