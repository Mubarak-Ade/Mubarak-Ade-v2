import { useState } from "react";
import { Link } from "react-router";
import type { PortfolioProject, StackColor } from "../data/portfolio";
import { ExternalIcon, GithubIcon } from "../../../shared/ui/Icon";

const tagColorClasses: Record<StackColor, string> = {
  teal: "border-accent/15 bg-accent/8 text-accent",
  amber: "border-accent-2/15 bg-accent-2/8 text-accent-2",
  indigo: "border-accent-3/15 bg-accent-3/8 text-accent-3",
};

interface TagProps {
  label: string;
  color: StackColor;
}

function Tag({ label, color }: TagProps) {
  return (
    <span
      className={`rounded-[3px] border px-[9px] py-[3px] font-mono text-[10px] tracking-[0.05em] ${tagColorClasses[color]}`}
    >
      {label}
    </span>
  );
}

interface ProjectCardProps {
  project: PortfolioProject;
  delay: number | null;
}

export const ProjectCard = ({ project, delay }: ProjectCardProps) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={`reveal relative flex flex-col gap-4 overflow-hidden bg-card px-8 py-9 transition-colors hover:bg-card-2${delay ? ` reveal-delay-${delay}` : ""}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className={`absolute inset-x-0 top-0 h-0.5 bg-[linear-gradient(90deg,transparent,var(--color-accent),transparent)] transition-transform duration-300 ${
          hovered ? "scale-x-100" : "scale-x-0"
        }`}
      />
      <span className="font-mono text-[11px] tracking-[0.1em] text-muted">{project.num}</span>
      <h3 className="font-display text-xl leading-[1.2] font-bold text-white">{project.name}</h3>
      <p className="flex-1 text-sm leading-[1.65] text-muted-2">{project.desc}</p>
      <div className="mt-1 flex flex-wrap gap-1.5">
        {project.stack.map((t) => (
          <Tag key={t.label} {...t} />
        ))}
      </div>
      <div className="mt-2 flex gap-4">
        <Link
          className="flex items-center gap-[5px] font-mono text-[11px] tracking-[0.05em] text-accent no-underline transition-colors hover:text-white"
          to={`/projects/${project.slug}`}
        >
          View details
        </Link>
        {project.github && (
          <a
            className="flex items-center gap-[5px] font-mono text-[11px] tracking-[0.05em] text-muted-2 no-underline transition-colors hover:text-accent"
            href={project.github}
            target="_blank"
            rel="noreferrer"
          >
            <GithubIcon /> GitHub
          </a>
        )}
        {project.demo && (
          <a
            className="flex items-center gap-[5px] font-mono text-[11px] tracking-[0.05em] text-muted-2 no-underline transition-colors hover:text-accent"
            href={project.demo}
            target="_blank"
            rel="noreferrer"
          >
            <ExternalIcon /> Live demo
          </a>
        )}
      </div>
    </div>
  );
};
