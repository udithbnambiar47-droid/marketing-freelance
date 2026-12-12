import Link from "next/link";
import Logo from "./Logo";

export default function SimplePage({ title, text }: { title: string; text: string }) {
  return (
    <main id="main" className="mx-auto flex min-h-dvh max-w-[680px] flex-col items-start gap-6 px-4 py-12">
      <Logo />
      <h1 className="heading-3 mt-12 text-white">{title}</h1>
      <p className="body-3 text-slate-400">{text}</p>
      <Link href="/" className="interactive button-md rounded-lg bg-slate-100 px-3 py-2 text-slate-950 hover:bg-cyan-400">Back to home</Link>
    </main>
  );
}
