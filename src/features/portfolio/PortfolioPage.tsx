import { ROLES } from "./data/portfolio";
import { useReveal, useTyping } from "./hooks/usePortfolioEffects";
import { About, Contact, Hero, Project, Skill } from "./sections";

export function PortfolioPage() {
  const typed = useTyping(ROLES);
  useReveal();

  return (
    <>
      <div className="fixed inset-0 z-0 pointer-events-none bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:60px_60px]" />
      <div className="fixed -top-[100px] -left-[150px] z-0 h-[500px] w-[500px] rounded-full bg-accent/5 blur-[120px] pointer-events-none" />
      <div className="fixed right-[-100px] bottom-[10%] z-0 h-[400px] w-[400px] rounded-full bg-accent-3/[0.06] blur-[120px] pointer-events-none" />

      <nav className="fixed inset-x-0 top-0 z-[100] flex h-16 items-center justify-between border-b border-line bg-bg/75 px-[6%] backdrop-blur-2xl">
        <div className="font-mono text-sm tracking-[0.05em] text-accent">
          aim<span className="text-muted-2">.dev</span>
        </div>
        <ul className="hidden list-none gap-8 sm:flex">
          {["projects", "skills", "about", "contact"].map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="cursor-pointer font-mono text-xs tracking-[0.08em] text-muted-2 uppercase no-underline transition-colors hover:text-accent"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                {id}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <Hero typed={typed} />
      <Project />
      <Skill />
      <About />
      <Contact />

      <footer className="relative z-[1] flex items-center justify-between border-t border-line px-[6%] py-6 font-mono text-[11px] tracking-[0.05em] text-muted max-sm:flex-col max-sm:gap-2">
        <span>© 2025 Mubarak Ibrahim</span>
        <span>Built with care · Open to remote</span>
      </footer>
    </>
  );
}
