"use client";

import { useEffect, useRef, useState } from "react";

const LINES = ["Know your customer sooner.", "Spend every dollar", "where it earns more."];
const WORDS = LINES.map((line) => line.split(" "));
const TOTAL = WORDS.flat().length;

export default function TaglineReveal() {
  const ref = useRef<HTMLParagraphElement>(null);
  const [lit, setLit] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLit(TOTAL);
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const vh = window.innerHeight;
      const progress = (vh * 0.85 - el.getBoundingClientRect().top) / (vh * 0.45);
      setLit(Math.round(Math.min(1, Math.max(0, progress)) * TOTAL));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  let index = 0;
  return (
    <section className="px-4 py-24">
      <p ref={ref} className="heading-4 sm:heading-3 mx-auto max-w-[680px] text-center text-white">
        {WORDS.map((words, line) => (
          <span key={line} className="block">
            {words.map((word) => {
              const on = index++ < lit;
              return (
                <span key={word} className={`transition-opacity duration-500 ease-base ${on ? "opacity-100" : "opacity-30"}`}>
                  {word}{" "}
                </span>
              );
            })}
          </span>
        ))}
      </p>
    </section>
  );
}
