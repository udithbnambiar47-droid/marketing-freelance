import Link from "next/link";
import { Sparkles } from "lucide-react";
import { BRAND_FULL } from "@/lib/site";

export default function Logo() {
  return (
    <Link href="/" className="interactive title-4 flex items-center gap-2 rounded-lg text-white">
      <span className="flex size-8 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-400/10">
        <Sparkles aria-hidden className="size-4 text-cyan-400" />
      </span>
      {BRAND_FULL}
    </Link>
  );
}
