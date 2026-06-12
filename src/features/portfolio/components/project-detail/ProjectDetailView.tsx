import { Link } from "react-router";
import { ExternalIcon, GithubIcon } from "../../../../shared/ui/Icon";
import type { PortfolioProject, StackColor } from "../../data/portfolio";

interface ProjectDetailViewProps {
  project: PortfolioProject;
}

const tagColorClasses: Record<StackColor, string> = {
  teal: "border-accent/15 bg-accent/8 text-accent",
  amber: "border-accent-2/15 bg-accent-2/8 text-accent-2",
  indigo: "border-accent-3/15 bg-accent-3/8 text-accent-3",
};

export function ProjectDetailView({ project }: ProjectDetailViewProps) {
  return (
    <main className="min-h-screen bg-[#0b0f15] text-white">
      <DetailNav />
      <HeroSection project={project} />
      <OverviewSection project={project} />
      <ProblemSection project={project} />
      <ArchitectureSection />
      <FeatureSection project={project} />
      <LogicSection project={project} />
      <CtaSection project={project} />
      <DetailFooter project={project} />
    </main>
  );
}

function DetailNav() {
  return (
    <nav className="sticky top-0 z-[100] flex h-14 items-center justify-between border-b border-white/10 bg-[#0b0f15]/90 px-[6%] backdrop-blur-xl">
      <Link to="/" className="font-mono text-xs font-bold tracking-[0.04em] text-white no-underline">
        PORTFOLIO.SYS
      </Link>
      <div className="hidden items-center gap-6 font-mono text-[10px] sm:flex">
        <a href="/#projects" className="text-white underline underline-offset-4">
          Projects
        </a>
        <a href="/#skills" className="text-muted-2 no-underline hover:text-white">
          Skills
        </a>
        <a href="/#about" className="text-muted-2 no-underline hover:text-white">
          About
        </a>
      </div>
      <a
        href="/#contact"
        className="border border-blue-400 bg-blue-400 px-5 py-2 font-mono text-[10px] font-bold text-[#07101f] no-underline transition-colors hover:bg-blue-300"
      >
        Resume
      </a>
    </nav>
  );
}

function HeroSection({ project }: ProjectDetailViewProps) {
  return (
    <section className="grid min-h-[620px] grid-cols-[0.95fr_1.05fr] items-center gap-16 border-b border-white/10 px-[6%] py-24 max-lg:grid-cols-1 max-lg:gap-10">
      <div>
        <div className="mb-5 inline-flex items-center gap-2 rounded-sm border border-white/15 bg-white/5 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-white/70">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          {project.category} Ready
        </div>
        <h1 className="max-w-[680px] font-display text-[clamp(48px,8vw,94px)] font-extrabold leading-[0.9] tracking-[-0.03em]">
          {project.name}
        </h1>
        <p className="mt-7 max-w-[560px] text-sm leading-7 text-white/70">{project.desc}</p>
        <ProjectActions project={project} className="mt-8" />
      </div>
      <HeroVisual project={project} />
    </section>
  );
}

function OverviewSection({ project }: ProjectDetailViewProps) {
  return (
    <section className="grid grid-cols-[1.3fr_0.6fr_0.9fr] gap-12 border-b border-white/10 px-[6%] py-20 max-lg:grid-cols-1">
      <div>
        <h2 className="font-display text-3xl font-extrabold">Project Overview</h2>
        <p className="mt-5 max-w-3xl text-sm leading-7 text-white/70">{project.overview}</p>
      </div>
      <div className="space-y-5 font-mono text-[11px] uppercase tracking-[0.1em] text-white/45">
        <MetaItem label="Role" value={project.role} />
        <MetaItem label="Timeline" value={project.timeline} />
      </div>
      <div>
        <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.1em] text-white/45">Stack</p>
        <div className="flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <ProjectTag key={item.label} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProblemSection({ project }: ProjectDetailViewProps) {
  return (
    <section className="grid grid-cols-[0.95fr_1.05fr] gap-16 bg-[#111720] px-[6%] py-20 max-lg:grid-cols-1">
      <div>
        <h2 className="font-display text-3xl font-extrabold">The Problem</h2>
        <div className="mt-8 space-y-6">
          {project.problemPoints.map((point, index) => (
            <div key={point} className="flex gap-4">
              <span className="mt-1 font-mono text-sm text-accent">0{index + 1}</span>
              <p className="max-w-xl text-sm leading-7 text-white/75">{point}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="space-y-4">
        {project.challenges.map((challenge) => (
          <article key={challenge.title} className="border border-white/15 bg-white/[0.03] p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/40">{challenge.label}</p>
            <h3 className="mt-3 font-display text-2xl font-bold">{challenge.title}</h3>
            <p className="mt-3 text-sm leading-6 text-white/65">{challenge.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function ArchitectureSection() {
  return (
    <section className="bg-[#1a2028] px-[6%] py-20 text-center">
      <h2 className="font-display text-3xl font-extrabold">System Architecture</h2>
      <p className="mx-auto mt-3 max-w-xl text-sm text-white/65">
        A bird's eye view of the data flow and infrastructure behind the project.
      </p>
      <div className="mt-12">
        <ArchitectureDiagram />
      </div>
    </section>
  );
}

function FeatureSection({ project }: ProjectDetailViewProps) {
  return (
    <section className="grid grid-cols-3 gap-6 bg-[#0b0f15] px-[6%] py-20 max-lg:grid-cols-2 max-sm:grid-cols-1">
      {project.features.map((feature, index) => (
        <article
          key={feature.title}
          className={`${index === 0 ? "lg:col-span-2" : ""} rounded-lg border border-white/15 bg-white/[0.04] p-7`}
        >
          <h3 className="font-display text-2xl font-bold">{feature.title}</h3>
          <p className="mt-3 text-sm leading-6 text-white/65">{feature.desc}</p>
        </article>
      ))}
    </section>
  );
}

function LogicSection({ project }: ProjectDetailViewProps) {
  return (
    <section className="grid grid-cols-[0.75fr_1.25fr] gap-16 bg-[#151b23] px-[6%] py-20 max-lg:grid-cols-1">
      <div>
        <h2 className="font-display text-3xl font-extrabold">The Logic</h2>
        <p className="mt-5 max-w-md text-sm leading-7 text-white/70">
          Clean, modular code sits behind the system. This detail view highlights the validation,
          service boundaries, and server-side control used to keep the project maintainable.
        </p>
      </div>
      <CodePanel project={project} />
    </section>
  );
}

function CtaSection({ project }: ProjectDetailViewProps) {
  return (
    <section className="bg-[#0b0f15] px-[6%] py-20">
      <div className="flex items-center justify-between gap-8 rounded-lg border border-white/15 bg-blue-100 px-10 py-12 text-[#0b0f15] max-md:flex-col max-md:items-start">
        <div>
          <h2 className="font-display text-3xl font-extrabold">Ready to build something exceptional?</h2>
          <p className="mt-3 text-sm text-[#334155]">Explore the source code or get in touch for collaborations.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#0b0f15] px-5 py-3 font-mono text-[11px] font-bold text-white no-underline"
            >
              <GithubIcon /> View on GitHub
            </a>
          )}
          <a
            href="/#contact"
            className="inline-flex items-center gap-2 border border-[#0b0f15]/30 px-5 py-3 font-mono text-[11px] font-bold text-[#0b0f15] no-underline"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}

function DetailFooter({ project }: ProjectDetailViewProps) {
  return (
    <footer className="flex items-center justify-between border-t border-white/10 px-[6%] py-8 font-mono text-[10px] text-white/55 max-sm:flex-col max-sm:gap-3">
      <Link to="/" className="font-bold text-white no-underline">
        PORTFOLIO.SYS
      </Link>
      <span>© 2026 DEV.SYSTEM. ALL RIGHTS RESERVED.</span>
      <div className="flex gap-4">
        <a href={project.github ?? "/#projects"} className="text-white/60 no-underline hover:text-white">
          GitHub
        </a>
        <a href="/#contact" className="text-white/60 no-underline hover:text-white">
          LinkedIn
        </a>
        <a href="/#contact" className="text-white/60 no-underline hover:text-white">
          Twitter
        </a>
      </div>
    </footer>
  );
}

function ProjectActions({ project, className = "" }: ProjectDetailViewProps & { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 border border-white bg-white px-5 py-3 font-mono text-[11px] font-bold text-[#0b0f15] no-underline transition-colors hover:bg-blue-100"
        >
          <GithubIcon /> View on GitHub
        </a>
      )}
      {project.demo && (
        <a
          href={project.demo}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 border border-white/40 px-5 py-3 font-mono text-[11px] font-bold text-white no-underline transition-colors hover:bg-white/10"
        >
          <ExternalIcon /> Live Demo
        </a>
      )}
    </div>
  );
}

function MetaItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p>{label}</p>
      <p className="mt-1 normal-case tracking-normal text-white">{value}</p>
    </div>
  );
}

function ProjectTag({ label, color }: PortfolioProject["stack"][number]) {
  return (
    <span className={`rounded-[3px] border px-2 py-1 font-mono text-[10px] ${tagColorClasses[color]}`}>
      {label}
    </span>
  );
}

function HeroVisual({ project }: ProjectDetailViewProps) {
  return (
    <div className="rounded-lg border border-white/15 bg-[#0b0f15] p-3 shadow-2xl shadow-black/30">
      <div className="relative aspect-[16/9] overflow-hidden rounded bg-[radial-gradient(circle_at_72%_18%,rgba(96,165,250,0.22),transparent_28%),linear-gradient(135deg,#171b22,#07090d)]">
        <div className="absolute left-[8%] top-[17%] h-[58%] w-[58%] rounded border border-white/15 bg-black/40 p-3 shadow-xl">
          <div className="mb-3 flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-red-400" />
            <span className="h-2 w-2 rounded-full bg-amber-300" />
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
          </div>
          {project.stack.slice(0, 7).map((item, index) => (
            <div
              key={item.label}
              className="mb-2 h-1.5 rounded bg-white/15"
              style={{ width: `${88 - index * 8}%` }}
            />
          ))}
        </div>
        <div className="absolute bottom-[15%] right-[7%] h-[48%] w-[43%] rounded border border-accent/30 bg-[#101820]/85 p-4">
          <div className="mb-4 h-2 w-20 rounded bg-accent/60" />
          <div className="flex h-24 items-end gap-2">
            {[42, 70, 50, 82, 64, 92, 76].map((height, index) => (
              <span key={index} className="flex-1 rounded-t bg-accent/35" style={{ height: `${height}%` }} />
            ))}
          </div>
        </div>
        <div className="absolute bottom-4 left-4 rounded border border-white/10 bg-black/50 px-3 py-2 font-mono text-[10px] text-white/70">
          {project.category.toUpperCase()} SYSTEM
        </div>
      </div>
    </div>
  );
}

function ArchitectureDiagram() {
  return (
    <div className="relative mx-auto aspect-[16/9] w-full overflow-hidden rounded-lg border border-white/10 bg-white text-[#111827]">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 900 500" aria-hidden="true">
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path d="M225 270 H390" stroke="#7af7c4" strokeWidth="5" filter="url(#glow)" />
        <path d="M510 250 H650 V140 H710" stroke="#7af7c4" strokeWidth="5" fill="none" filter="url(#glow)" />
        <path d="M510 250 H650 V270 H710" stroke="#7af7c4" strokeWidth="5" fill="none" filter="url(#glow)" />
        <path d="M510 250 H650 V390 H710" stroke="#7af7c4" strokeWidth="5" fill="none" filter="url(#glow)" />
        <path d="M450 190 V105" stroke="#7af7c4" strokeWidth="5" filter="url(#glow)" />
      </svg>

      <DiagramNode className="left-[8%] top-[43%]" icon="▣" label="Client App" />
      <DiagramNode className="left-1/2 top-[42%] -translate-x-1/2" icon="▦" label="REST API" sublabel="Node.js/Express" />
      <DiagramNode className="left-1/2 top-[8%] -translate-x-1/2" icon="◈" label="JWT Auth" />
      <DiagramNode className="right-[9%] top-[16%]" icon="▤" label="MongoDB" sublabel="Database" />
      <DiagramNode className="right-[9%] bottom-[13%]" icon="▧" label="API Cache" />

      <div className="absolute bottom-8 left-8 border border-white/20 bg-[#111827] p-3 font-mono text-[10px] text-white">
        <p>■ Frontend State</p>
        <p>■ API Resource Layer</p>
        <p>■ Auth + Validation</p>
      </div>
    </div>
  );
}

function DiagramNode({
  className,
  icon,
  label,
  sublabel,
}: {
  className: string;
  icon: string;
  label: string;
  sublabel?: string;
}) {
  return (
    <div
      className={`absolute flex h-24 w-28 flex-col items-center justify-center rounded-xl border border-emerald-300 bg-white shadow-[0_0_24px_rgba(16,185,129,0.35)] ${className}`}
    >
      <span className="text-4xl">{icon}</span>
      <span className="mt-2 text-center text-sm font-semibold">
        {label}
        {sublabel && (
          <>
            <br />
            {sublabel}
          </>
        )}
      </span>
    </div>
  );
}

function CodePanel({ project }: ProjectDetailViewProps) {
  return (
    <div className="overflow-hidden rounded border border-emerald-400/40 bg-[#02120d] shadow-2xl shadow-black/40">
      <div className="flex items-center justify-between border-b border-emerald-400/10 bg-black/30 px-4 py-3">
        <div className="flex gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </div>
        <span className="font-mono text-[10px] text-white/50">{project.codeTitle}.js</span>
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-[11px] leading-6 text-emerald-50">
        <code>{project.codeSnippet}</code>
      </pre>
    </div>
  );
}
