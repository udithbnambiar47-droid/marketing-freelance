import Link from "next/link";
import { BRAND_FULL, NAV_LINKS } from "@/lib/site";
import Logo from "./Logo";

export default function Footer() {
  const links = [
    ...NAV_LINKS.map((l) => ({ href: `/#${l.id}`, label: l.label })),
    { href: "/privacy", label: "Privacy" },
    { href: "/terms", label: "Terms" },
  ];
  return (
    <footer className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-12 md:flex-row md:justify-between">
      <Logo />
      <ul className="flex flex-wrap justify-center gap-2">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="interactive body-6 block rounded-lg px-2 py-1 text-slate-400 hover:text-white">{l.label}</Link>
          </li>
        ))}
      </ul>
      <p className="caption-5 text-slate-500">© {new Date().getFullYear()} {BRAND_FULL}. All rights reserved.</p>
    </footer>
  );
}
