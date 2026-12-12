"use client";

import { useEffect, useState } from "react";
import { BOOKING_URL, NAV_LINKS } from "@/lib/site";
import Logo from "./Logo";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  // Highlight the section currently in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
          else setActive((current) => (current === e.target.id ? "" : current));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    NAV_LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Lock scroll and allow Escape while the mobile menu is open
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const desktop = window.matchMedia("(min-width: 768px)");
    const onResize = () => desktop.matches && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  const bar = "absolute left-0 h-0.5 w-4 rounded-full bg-current transition-transform duration-500 ease-base";

  return (
    <header className="sticky top-4 z-50 px-4">
      <nav
        aria-label="Main"
        className="relative z-10 mx-auto flex max-w-4xl items-center justify-between gap-2 rounded-2xl border border-white/10 bg-slate-900/50 p-2 backdrop-blur-xl"
      >
        <Logo />
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                aria-current={active === link.id ? "location" : undefined}
                className="interactive title-4 block rounded-lg px-3 py-2 text-slate-400 hover:bg-white/5 hover:text-white aria-[current]:bg-white/5 aria-[current]:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a
            href={BOOKING_URL}
            onClick={() => setOpen(false)}
            className="interactive button-xsm sm:button-sm hidden whitespace-nowrap rounded-lg bg-slate-100 px-2 py-2 sm:px-3 text-slate-950 hover:bg-cyan-400 min-[375px]:block"
          >
            Book Strategy Call
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="interactive flex size-10 items-center justify-center rounded-lg text-white hover:bg-white/5 md:hidden"
          >
            <span aria-hidden className="relative block h-3 w-4">
              <span className={`${bar} top-0 ${open ? "translate-y-[5px] rotate-45" : ""}`} />
              <span className={`${bar} bottom-0 ${open ? "-translate-y-[5px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        inert={!open}
        className={`fixed inset-0 h-dvh bg-slate-950/95 px-6 pt-24 backdrop-blur-2xl transition-opacity duration-500 ease-base md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-2">
          {[...NAV_LINKS.map((l) => ({ href: `#${l.id}`, label: l.label })), { href: BOOKING_URL, label: "Book Strategy Call" }].map(
            (link, i) => (
              <li
                key={link.label}
                style={{ transitionDelay: open ? `${i * 60}ms` : "0ms" }}
                className={`transition duration-500 ease-base motion-reduce:translate-y-0 ${
                  open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                }`}
              >
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="interactive heading-5 block rounded-lg py-3 text-white"
                >
                  {link.label}
                </a>
              </li>
            ),
          )}
        </ul>
      </div>
    </header>
  );
}
