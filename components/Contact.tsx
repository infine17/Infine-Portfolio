"use client";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { content } from "@/lib/content";

interface ContactRowProps {
  label: string;
  value: string;
  href: string;
}

function ContactRow({ label, value, href }: ContactRowProps) {
  const isMail = href.startsWith("mailto:");
  return (
    <a
      href={href}
      target={isMail ? undefined : "_blank"}
      rel={isMail ? undefined : "noopener noreferrer"}
      className="group flex items-center justify-between py-4 border-t border-[var(--line)] first:border-t-0 hover:bg-[rgba(255,94,0,0.04)] transition-colors duration-200 px-3 -mx-3 rounded-lg"
    >
      <span
        className="text-[11px] uppercase tracking-widest text-[var(--subtle)] group-hover:text-[var(--accent)] transition-colors duration-200"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        {label}
      </span>
      <div className="flex items-center gap-2.5 min-w-0">
        <span
          className="text-sm text-[var(--muted)] group-hover:text-[var(--accent)] transition-colors duration-200 truncate"
          style={{ fontFamily: "var(--font-body)" }}
        >
          {value}
        </span>
        <span
          className="text-[var(--subtle)] group-hover:text-[var(--accent)] group-hover:translate-x-[2px] group-hover:-translate-y-[2px] transition-all duration-200"
          aria-hidden="true"
        >
          ↗
        </span>
      </div>
    </a>
  );
}

export function Contact() {
  return (
    <>
      <section
        id="contact"
        className="scroll-mt-24 py-24 md:py-36 border-t border-[var(--line)]"
      >
        <div className="max-w-5xl mx-auto px-6">
          <SectionLabel number="03" label="Contact" />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
            <div className="md:col-span-5">
              {/* Open for custom Discord bots pill */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[rgba(255,94,0,0.4)] bg-[rgba(255,94,0,0.08)] mb-5">
                <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse" />
                <span
                  className="text-[10px] uppercase tracking-widest text-[var(--accent)]"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {content.contact.botStatus}
                </span>
              </div>

              <h2
                className="text-[clamp(28px,4.5vw,52px)] font-bold mb-4 text-[var(--text)] leading-[1.08]"
                style={{
                  fontFamily: "var(--font-nohemi)",
                  letterSpacing: "-0.03em",
                }}
              >
                don&apos;t be a stranger.
              </h2>
              <p
                className="text-[var(--muted)] leading-relaxed max-w-sm"
                style={{ fontFamily: "var(--font-body)" }}
              >
                i&apos;m currently making{" "}
                <span className="text-[var(--text)] font-medium">
                  custom discord bots
                </span>{" "}
                right now — plus open to staff, management, or event ops. hit
                me up if you need something built or run properly.
              </p>
            </div>

            {/* Potato-style elevated contact panel (GitHub removed; Email + Discord + YouTube) */}
            <div className="md:col-span-7 border border-[var(--line)] rounded-2xl bg-[var(--panel)] p-6">
              <div
                className="text-[10px] uppercase tracking-widest text-[var(--subtle)] mb-4"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                reach out directly
              </div>
              <ContactRow
                label="Email"
                value={content.contact.email}
                href={`mailto:${content.contact.email}`}
              />
              <ContactRow
                label="Discord"
                value={content.contact.discordUsername}
                href={content.contact.discordUrl}
              />
              <ContactRow
                label="YouTube"
                value={content.contact.youtubeLabel}
                href={content.contact.youtubeUrl}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Full-bleed opraah orange footer strip */}
      <footer className="w-full bg-[var(--accent)] text-black pt-14 pb-10 px-6 overflow-hidden">
        <div className="max-w-5xl mx-auto flex flex-col gap-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] uppercase tracking-widest font-medium text-black/75">
            <span style={{ fontFamily: "var(--font-mono)" }}>
              © {content.year} {content.name} · also known as pipeline / infinity
            </span>
            <a
              href="#home"
              className="hover:text-black transition-colors"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              back to top ↑
            </a>
          </div>

          <div
            className="text-[clamp(64px,16vw,180px)] font-bold text-white leading-[0.82] select-none tracking-[-0.05em] text-center"
            style={{ fontFamily: "var(--font-nohemi)" }}
          >
            {content.name}
          </div>
        </div>
      </footer>
    </>
  );
}
