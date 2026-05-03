"use client";

import Link from "next/link";
import { useC } from "@/lib/providers";

export function Nav() {
  const { tr, lang, setLang } = useC();
  return (
    <header className="sticky top-0 z-30 border-b border-smoke/40 bg-ink/85 backdrop-blur">
      <div className="container-c flex h-16 items-center justify-between">
        <Link href="/" className="flex items-baseline gap-3">
          <span className="font-display text-xl tracking-tight">{tr("brand")}</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-lichen">◊</span>
        </Link>
        <nav className="hidden items-center gap-7 md:flex">
          {[
            { href: "/atlas", k: "navAtlas" as const },
            { href: "/environments", k: "navEnvironments" as const },
            { href: "/crossdomain", k: "navCrossdomain" as const },
            { href: "/timeline", k: "navTimeline" as const },
          ].map((it) => (
            <Link
              key={it.href}
              href={it.href}
              className="font-mono text-[11px] uppercase tracking-[0.16em] text-bone transition-colors hover:text-lichen"
            >
              {tr(it.k)}
            </Link>
          ))}
        </nav>
        <button
          onClick={() => setLang(lang === "en" ? "zh" : "en")}
          className="font-mono text-[11px] uppercase tracking-[0.18em] text-bone transition-colors hover:text-lichen"
          aria-label="Toggle language"
        >
          {tr("langToggle")}
        </button>
      </div>
    </header>
  );
}
