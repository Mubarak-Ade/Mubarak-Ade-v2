import { GithubIcon, LinkedinIcon, TwitterIcon } from "../../../shared/ui/Icon";

export const Contact = () => {
  return (
    <section id="contact" className="relative z-[1] bg-surface px-[6%] py-[100px] text-center">
      <div className="mx-auto max-w-[560px]">
        <div className="reveal">
          <div className="mb-3 flex items-center justify-center gap-2.5 font-mono text-[11px] tracking-[0.15em] text-accent uppercase before:block before:h-px before:w-6 before:bg-accent before:content-['']">
            Let's work together
          </div>
          <h2 className="font-display text-[clamp(28px,4vw,42px)] leading-[1.1] font-extrabold tracking-[-0.02em] text-white">
            Get in touch
          </h2>
          <p className="mx-auto mt-3 max-w-[500px] text-center text-base text-muted-2">
            Remote roles, freelance projects, or just to talk code — my inbox is open.
          </p>
        </div>
        <div className="reveal reveal-delay-1">
          <a
            href="mailto:adeshinaibrahim571@gmail.com"
            className="my-8 inline-block border-b-2 border-accent pb-1 font-display text-[clamp(10px,4vw,16px)] font-extrabold text-white no-underline transition-colors hover:text-accent"
          >
            adeshinaibrahim571@gmail.com
          </a>
        </div>
        <div className="reveal reveal-delay-2 mt-10 flex justify-center gap-6 max-sm:flex-wrap">
          <a
            href="https://github.com/"
            className="flex items-center gap-1.5 font-mono text-xs tracking-[0.08em] text-muted-2 uppercase no-underline transition-colors hover:text-accent"
            target="_blank"
            rel="noreferrer"
          >
            <GithubIcon /> GitHub
          </a>
          <a
            href="https://linkedin.com/"
            className="flex items-center gap-1.5 font-mono text-xs tracking-[0.08em] text-muted-2 uppercase no-underline transition-colors hover:text-accent"
            target="_blank"
            rel="noreferrer"
          >
            <LinkedinIcon /> LinkedIn
          </a>
          <a
            href="https://twitter.com/"
            className="flex items-center gap-1.5 font-mono text-xs tracking-[0.08em] text-muted-2 uppercase no-underline transition-colors hover:text-accent"
            target="_blank"
            rel="noreferrer"
          >
            <TwitterIcon /> Twitter
          </a>
        </div>
      </div>
    </section>
  );
};
