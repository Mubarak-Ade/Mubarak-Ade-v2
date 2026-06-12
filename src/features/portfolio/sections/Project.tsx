import { ProjectCard } from "../components/ProjectCard";
import { PROJECTS } from "../data/portfolio";

export const Project = () => {
  return (
    <section id="projects" className="relative z-[1] px-[6%] py-[100px]">
      <div className="reveal mb-14">
        <div className="mb-3 flex items-center gap-2.5 font-mono text-[11px] tracking-[0.15em] text-accent uppercase before:block before:h-px before:w-6 before:bg-accent before:content-['']">
          Selected work
        </div>
        <h2 className="font-display text-[clamp(28px,4vw,42px)] leading-[1.1] font-extrabold tracking-[-0.02em] text-white">
          Projects
        </h2>
        <p className="mt-3 max-w-[500px] text-base text-muted-2">
          Full-stack systems built with care for both DX and UX.
        </p>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] overflow-hidden rounded-lg border border-line bg-line gap-px max-[600px]:grid-cols-1">
        {PROJECTS.map((p, i) => (
          <ProjectCard key={p.num} project={p} delay={i > 0 ? i : null} />
        ))}
      </div>
    </section>
  );
};
