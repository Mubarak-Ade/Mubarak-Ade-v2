
interface HeroProps {
  typed: string;
}

export const Hero = ({ typed }: HeroProps) => {
  return (
    <section
      id="hero"
      className="relative z-[1] grid min-h-screen content-center px-[6%] pt-[100px] pb-20"
    >
      <div className="mb-5 flex items-center gap-2.5 font-mono text-xs tracking-[0.15em] text-accent uppercase before:block before:h-px before:w-8 before:bg-accent before:content-['']">
        Available for remote work
      </div>
      <h1 className="mb-3 font-display text-[clamp(48px,8vw,88px)] leading-none font-extrabold tracking-[-0.03em] text-white">
        Mubarak
        <br />
        Ibrahim
      </h1>
      <div className="mb-8 flex min-h-[1.3em] items-center font-display text-[clamp(22px,4vw,40px)] font-normal text-muted-2">
        <span className="text-accent">{typed}</span>
        <span className="ml-[3px] inline-block h-[0.85em] w-[3px] animate-[blink_1s_step-end_infinite] bg-accent align-middle" />
      </div>
      <p className="mb-12 max-w-[520px] text-[17px] leading-[1.7] text-muted-2">
        I build the <em className="not-italic text-copy">backend nobody sees</em> and the{" "}
        <em className="not-italic text-copy">frontend everybody uses.</em>
        <br />
        Full-stack MERN engineer with a bias for clean architecture and
        ship-ready code.
      </p>
      <div className="flex flex-wrap gap-4">
        <a
          href="#projects"
          className="inline-flex cursor-pointer items-center gap-2 rounded bg-accent px-7 py-3 font-mono text-[13px] font-medium tracking-[0.05em] text-bg no-underline transition-all hover:-translate-y-px hover:bg-[#00efbf]"
          onClick={(e) => {
            e.preventDefault();
            document
              .getElementById("projects")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          View Projects
        </a>
        <a
          href="#contact"
          className="inline-flex cursor-pointer items-center gap-2 rounded border border-line-accent bg-transparent px-7 py-3 font-mono text-[13px] tracking-[0.05em] text-copy no-underline transition-all hover:-translate-y-px hover:bg-accent/7"
          onClick={(e) => {
            e.preventDefault();
            document
              .getElementById("contact")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          Get in touch
        </a>
      </div>
      <div className="mt-20 flex gap-12 border-t border-line pt-10 max-md:gap-7 max-sm:flex-col">
        <div>
          <span className="block font-display text-[32px] font-extrabold text-white">4+</span>
          <span className="mt-1 block font-mono text-[11px] tracking-[0.1em] text-muted uppercase">
            Projects shipped
          </span>
        </div>
        <div>
          <span className="block font-display text-[32px] font-extrabold text-white">MERN</span>
          <span className="mt-1 block font-mono text-[11px] tracking-[0.1em] text-muted uppercase">
            Core stack
          </span>
        </div>
        <div>
          <span className="block font-display text-[32px] font-extrabold text-white">Open</span>
          <span className="mt-1 block font-mono text-[11px] tracking-[0.1em] text-muted uppercase">
            to remote roles
          </span>
        </div>
      </div>
    </section>
  );
};
