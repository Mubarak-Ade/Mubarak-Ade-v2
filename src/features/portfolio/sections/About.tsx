import { CONTACT_METHODS } from "../data/portfolio";

export const About = () => {
  return (
    <section id="about" className="relative z-[1] px-[6%] py-[100px]">
      <div className="reveal mb-14">
        <div className="mb-3 flex items-center gap-2.5 font-mono text-[11px] tracking-[0.15em] text-accent uppercase before:block before:h-px before:w-6 before:bg-accent before:content-['']">
          Who I am
        </div>
        <h2 className="font-display text-[clamp(28px,4vw,42px)] leading-[1.1] font-extrabold tracking-[-0.02em] text-white">
          About
        </h2>
      </div>
      <div className="grid grid-cols-2 items-center gap-20 max-md:grid-cols-1 max-md:gap-10">
        <div className="reveal">
          <p className="mb-5 text-base text-muted-2">
            I'm a full-stack developer based in <em className="not-italic text-copy">Kano, Nigeria</em>,
            currently pursuing a BSc in Software Engineering at{" "}
            <em className="not-italic text-copy">Bayero University Kano</em>. I build MERN stack applications
            with TypeScript — end-to-end, from auth systems and database schemas
            to the React component that the user actually touches.
          </p>
          <p className="mb-5 text-base text-muted-2">
            I care deeply about{" "}
            <em className="not-italic text-copy">clean architecture and separation of concerns</em> — not because
            it's trendy, but because future-me is usually the one debugging it.
            Most of my backend work involves complex features: idempotency,
            token family invalidation, gamification engines, Redis caching
            patterns.
          </p>
          <p className="mb-5 text-base text-muted-2">
            I'm actively looking for <em className="not-italic text-copy">remote full-time roles</em> where I can
            contribute meaningfully, keep learning, and build things that
            matter.
          </p>
        </div>
        <div className="reveal reveal-delay-2 overflow-hidden rounded-lg border border-line bg-card">
          {CONTACT_METHODS.map((method) => (
            <div
              key={method.label}
              className="flex items-center justify-between border-b border-line px-6 py-4 text-sm last:border-b-0 max-sm:flex-col max-sm:items-start max-sm:gap-1"
            >
              <span className="font-mono text-[11px] tracking-[0.1em] text-muted uppercase">
                {method.label}
              </span>
              <span className={method.accent ? "text-sm text-accent" : "text-sm text-copy"}>
                {method.value}
              </span>
            </div>
          ))}
          <div className="flex items-center justify-between px-6 py-4 text-sm max-sm:flex-col max-sm:items-start max-sm:gap-1">
            <span className="font-mono text-[11px] tracking-[0.1em] text-muted uppercase">Availability</span>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-500">
              <span className="h-[7px] w-[7px] rounded-full bg-emerald-500 animate-[pulse-soft_2s_ease-in-out_infinite]" />
              Open to opportunities
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
