interface SectionLabelProps {
  number: string;
  label: string;
}

export function SectionLabel({ number, label }: SectionLabelProps) {
  return (
    <div className="flex items-center gap-3 mb-10">
      <span
        className="text-[11px] tracking-widest uppercase text-[var(--accent)]"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        {number} /
      </span>
      <span
        className="text-[11px] tracking-widest uppercase text-[var(--subtle)]"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        {label}
      </span>
    </div>
  );
}
