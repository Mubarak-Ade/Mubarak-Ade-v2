import { SkillGroup } from "../components/SkillGroup";
import { SKILLS } from "../data/portfolio";

export const Skill = () => {
  return (
    <section id="skills" className="relative z-[1] bg-surface px-[6%] py-[100px]">
      <div className="reveal mb-14">
        <div className="mb-3 flex items-center gap-2.5 font-mono text-[11px] tracking-[0.15em] text-accent uppercase before:block before:h-px before:w-6 before:bg-accent before:content-['']">
          Tech stack
        </div>
        <h2 className="font-display text-[clamp(28px,4vw,42px)] leading-[1.1] font-extrabold tracking-[-0.02em] text-white">
          Skills
        </h2>
        <p className="mt-3 max-w-[500px] text-base text-muted-2">
          The tools I reach for and trust in production.
        </p>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-6">
        {SKILLS.map((sg, i) => (
          <SkillGroup key={sg.group} group={sg.group} items={sg.items} delay={i > 0 ? i : null} />
        ))}
      </div>
    </section>
  );
};
