import { useEffect, useRef, useState } from "react";

interface TypingOptions {
  typeSpeed?: number;
  deleteSpeed?: number;
  pauseMs?: number;
}

export const useTyping = (
  words: readonly string[],
  { typeSpeed = 70, deleteSpeed = 40, pauseMs = 1800 }: TypingOptions = {},
) => {
  const [display, setDisplay] = useState("");
  const state = useRef({ wi: 0, ci: 0, deleting: false });

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;

    function tick() {
      const { wi, ci, deleting } = state.current;
      const word = words[wi];
      if (!deleting) {
        const next = ci + 1;
        setDisplay(word.slice(0, next));
        if (next === word.length) {
          state.current = { wi, ci: next, deleting: true };
          timer = setTimeout(tick, pauseMs);
        } else {
          state.current = { wi, ci: next, deleting: false };
          timer = setTimeout(tick, typeSpeed);
        }
      } else {
        const next = ci - 1;
        setDisplay(word.slice(0, next));
        if (next === 0) {
          state.current = { wi: (wi + 1) % words.length, ci: 0, deleting: false };
          timer = setTimeout(tick, typeSpeed);
        } else {
          state.current = { wi, ci: next, deleting: true };
          timer = setTimeout(tick, deleteSpeed);
        }
      }
    }
    timer = setTimeout(tick, 600);
    return () => clearTimeout(timer);
  }, [deleteSpeed, pauseMs, typeSpeed, words]);

  return display;
};

export const useReveal = () => {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.12 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
};
