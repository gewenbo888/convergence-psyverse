"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { useC } from "@/lib/providers";

export default function Home() {
  const { tr } = useC();
  const heroCanvas = useRef<HTMLCanvasElement>(null);

  // Animated decorative: three streamlined silhouettes drifting at different rates
  useEffect(() => {
    const c = heroCanvas.current;
    if (!c) return;
    const ctx = c.getContext("2d")!;
    let raf = 0;
    let t = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = c.getBoundingClientRect();
      c.width = r.width * dpr;
      c.height = r.height * dpr;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
    };
    resize();
    window.addEventListener("resize", resize);

    // Three fusiform silhouettes, drawn as ellipses with a tail.
    const drawSilhouette = (cx: number, cy: number, scale: number, alpha: number) => {
      ctx.fillStyle = `rgba(168, 185, 104, ${alpha})`;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 90 * scale, 22 * scale, 0, 0, Math.PI * 2);
      ctx.fill();
      // Tail
      ctx.beginPath();
      ctx.moveTo(cx + 88 * scale, cy);
      ctx.lineTo(cx + 130 * scale, cy - 18 * scale);
      ctx.lineTo(cx + 130 * scale, cy + 18 * scale);
      ctx.closePath();
      ctx.fill();
    };

    const draw = () => {
      const r = c.getBoundingClientRect();
      ctx.clearRect(0, 0, r.width, r.height);
      t += 0.004;
      // Three independent silhouettes drifting at different speeds
      const baseX = r.width * 0.45;
      drawSilhouette(baseX + Math.sin(t * 0.7) * 80, r.height * 0.28, 0.9, 0.18);
      drawSilhouette(baseX + Math.sin(t * 1.0 + 1.5) * 100, r.height * 0.5, 1.0, 0.13);
      drawSilhouette(baseX + Math.sin(t * 0.5 + 3.0) * 60, r.height * 0.72, 0.85, 0.10);
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <main>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <canvas ref={heroCanvas} className="absolute inset-0 h-full w-full" aria-hidden="true" />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 40% at 30% 30%, rgba(15,17,23,0) 0%, rgba(15,17,23,0.7) 70%, rgba(15,17,23,1) 100%)",
          }}
          aria-hidden="true"
        />
        <div className="container-c relative py-24 md:py-40">
          <div className="max-w-4xl animate-slow-in">
            <div className="eyebrow mb-6">{tr("heroEyebrow")}</div>
            <h1 className="display-1 mb-8 whitespace-pre-line">{tr("heroTitle")}</h1>
            <p className="lede max-w-3xl">{tr("heroSubtitle")}</p>
            <div className="mt-12 flex flex-wrap gap-3">
              <Link href="/atlas" className="btn-primary">{tr("heroCta")} →</Link>
              <a href="#premise" className="btn-ghost">{tr("heroSecondary")}</a>
            </div>
          </div>
        </div>
      </section>

      {/* PREMISES */}
      <section id="premise" className="border-t border-smoke/40 py-24 md:py-32">
        <div className="container-c">
          <div className="eyebrow mb-3">{tr("premiseEyebrow")}</div>
          <div className="grid gap-x-10 gap-y-16 md:grid-cols-3">
            <Premise n="I" titleK="premise1Title" bodyK="premise1Body" />
            <Premise n="II" titleK="premise2Title" bodyK="premise2Body" />
            <Premise n="III" titleK="premise3Title" bodyK="premise3Body" />
          </div>
        </div>
      </section>

      {/* MODULE INDEX */}
      <section className="border-t border-smoke/40 py-24 md:py-32">
        <div className="container-c">
          <div className="eyebrow mb-3">{tr("modIndexEyebrow")}</div>
          <h2 className="display-2 mb-12 max-w-3xl">{tr("modIndexTitle")}</h2>

          <div className="grid gap-px bg-smoke/40 md:grid-cols-2">
            <Mod href="/atlas" n="I" titleK="atlasCardTitle" descK="atlasCardDesc" />
            <Mod href="/environments" n="II" titleK="envCardTitle" descK="envCardDesc" />
            <Mod href="/crossdomain" n="III" titleK="crossCardTitle" descK="crossCardDesc" amber />
            <Mod href="/timeline" n="IV" titleK="timelineCardTitle" descK="timelineCardDesc" />
          </div>
        </div>
      </section>
    </main>
  );
}

function Premise({
  n,
  titleK,
  bodyK,
}: {
  n: string;
  titleK: any;
  bodyK: any;
}) {
  const { tr } = useC();
  return (
    <div>
      <div className="font-mono text-sm tracking-[0.2em] text-lichen">{n}</div>
      <h3 className="display-3 mt-4 mb-5">{tr(titleK)}</h3>
      <p className="prose-body">{tr(bodyK)}</p>
    </div>
  );
}

function Mod({
  href,
  n,
  titleK,
  descK,
  amber,
}: {
  href: string;
  n: string;
  titleK: any;
  descK: any;
  amber?: boolean;
}) {
  const { tr } = useC();
  return (
    <Link href={href} className="group bg-ink p-10 transition-colors hover:bg-ink2 md:p-12">
      <div className="flex items-baseline justify-between">
        <span className={`font-mono text-xs tracking-[0.2em] ${amber ? "text-amber" : "text-lichen"}`}>{n}</span>
        <span className="font-mono text-xs tracking-[0.18em] text-bone transition-colors group-hover:text-paper">→</span>
      </div>
      <h3 className={`display-2 mt-4 transition-colors ${amber ? "group-hover:text-amber" : "group-hover:text-lichen"}`}>{tr(titleK)}</h3>
      <p className="prose-body mt-4 max-w-md">{tr(descK)}</p>
    </Link>
  );
}
