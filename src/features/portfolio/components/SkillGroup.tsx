interface SkillGroupProps {
  group: string;
  items: string[];
  delay: number | null;
}

export const SkillGroup = ({ group, items, delay }: SkillGroupProps) => {
  return (
    <div
      className={`reveal rounded-lg border border-line bg-card px-6 py-7 transition-colors hover:border-accent/20${delay ? ` reveal-delay-${delay}` : ""}`}
    >
      <div className="mb-4 border-b border-line pb-3 font-mono text-[11px] tracking-[0.12em] text-accent uppercase">
        {group}
      </div>
      <div className="flex flex-wrap gap-2">
        {items.map((s) => (
          <span
            key={s}
            className="cursor-default rounded border border-line bg-white/[0.03] px-3 py-[5px] font-mono text-xs text-copy transition-all hover:border-accent/25 hover:bg-accent/7 hover:text-accent"
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  );
};
