"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { useC } from "@/lib/providers";

export default function Home() {
  const { tr, lang } = useC();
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

      {/* SOVEREIGN INFRASTRUCTURE FUNNEL */}
      <section id="psyverse-sovereign-funnel" className="border-t border-smoke/40 py-20 md:py-28">
        <div className="container-c">
          <div className="eyebrow mb-3">
            {lang === "zh" ? "现实主权基础设施 · 零中介抽成" : "SOVEREIGN INFRASTRUCTURE · 0% PLATFORM FEE"}
          </div>
          <h2 className="display-2 mb-4 max-w-3xl">
            {lang === "zh"
              ? "别再让 12% 平台抽成每月吞掉 $400+ 现金流"
              : "Stop Losing $400+/mo on 12% Platform Fees"}
          </h2>
          <p className="prose-body mb-10 max-w-3xl">
            {lang === "zh"
              ? "散买各类 SaaS 与 AI API 每月烧掉 $2,632 和每周 20+ 小时，但是闭源套壳平台依然锁死你的利润率。耗时 30 天实测 130 款在线工具后，第 1 步是直接把 128 套自托管 Node/CLI 源码包（$59 对比单买 $2,632 立省 $2,573）与 18 万字《现实主权》数字 OS（¥99 / $29）打包交付，支持 5 链 USDC/USDT、PayPal 与微信支付宝 0 抽成秒发。"
              : "Renting fragmented SaaS & AI APIs drains $2,632 and 20+ hours every week, however closed wrappers lock you out of your own margins. After 30 days auditing 130 live tools, step 1 is bundling all 128 self-hosted Node/CLI kits ($59 vs $2,632 — save $2,573) plus the 180k-word Reality Sovereignty Digital OS ($29) with 0%-fee 5-chain USDC/USDT, PayPal & WeChat/Alipay checkout."}
          </p>
          <div className="grid gap-px bg-smoke/40 md:grid-cols-2">
            <a
              href="https://psyverse.fun/pay?src=convergence-psyverse&sku=master"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-ink p-8 transition-colors hover:bg-ink2 md:p-10"
            >
              <div className="font-mono text-xs tracking-[0.2em] text-lichen">
                {lang === "zh" ? "旗舰著作 · ¥99 / ¥199 · $29 / $49" : "DIGITAL OS · $29 / $49 · ¥99 / ¥199"}
              </div>
              <h3 className="display-3 mt-3 transition-colors group-hover:text-lichen">
                {lang === "zh" ? "《现实主权》五卷本数字自贩机 →" : "Reality Sovereignty Digital Edition →"}
              </h3>
              <p className="prose-body mt-3">
                {lang === "zh"
                  ? "94 页精排矢量 PDF + 离线交互 Web-Book + Obsidian 双链知识库，直连 0% 抽成主权收银台。"
                  : "94-page vector PDF + offline Web-Book + Obsidian vault covering sovereign systems and direct checkout."}
              </p>
            </a>
            <a
              href="https://psyverse.fun/pay?src=convergence-psyverse&sku=sovereign-ai#arsenal"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-ink p-8 transition-colors hover:bg-ink2 md:p-10"
            >
              <div className="font-mono text-xs tracking-[0.2em] text-amber">
                {lang === "zh" ? "生产源码合辑 · $59 对比 $2,632（省 $2,573）" : "PRODUCTION BUNDLE · $59 VS $2,632 (SAVE $2,573)"}
              </div>
              <h3 className="display-3 mt-3 transition-colors group-hover:text-amber">
                {lang === "zh" ? "Sovereign AI 128 件套源码包（130 工具）→" : "Sovereign AI All-128-Kit Bundle (130 Tools) →"}
              </h3>
              <p className="prose-body mt-3">
                {lang === "zh"
                  ? "130 款在线 Base USDC x402 API & MCP 端点 + 128 套 MIT 自托管源码包，支持 5 链 USDC/USDT 秒验解锁。"
                  : "130 live Base USDC x402 APIs & MCP endpoints plus 128 MIT self-hosted kits with 5-chain USDC/USDT verification."}
              </p>
            </a>
          </div>
          <div className="mt-6 flex flex-wrap gap-6 font-mono text-[11px] uppercase tracking-[0.16em] text-bone">
            <a href="https://sovereign-ai.psyverse.fun/sample?src=convergence-psyverse" target="_blank" rel="noopener noreferrer" className="quiet-link">
              {lang === "zh" ? "免费试用包 ↗" : "Free Sample Kit ↗"}
            </a>
            <a href="https://sovereign-ai.psyverse.fun/?src=convergence-psyverse&tier=starter#bundle-checkout" target="_blank" rel="noopener noreferrer" className="quiet-link">
              {lang === "zh" ? "$9 核心 5 件套体验包 ↗" : "$9 Top-5 Starter Pack ↗"}
            </a>
            <a href="https://sovereign-ai.psyverse.fun/?src=convergence-psyverse" target="_blank" rel="noopener noreferrer" className="quiet-link">
              {lang === "zh" ? "Sovereign AI Hub 工具总站 ↗" : "Sovereign AI Hub ↗"}
            </a>
            <a href="https://ai-for-money.psyverse.fun/?src=convergence-psyverse" target="_blank" rel="noopener noreferrer" className="quiet-link">
              {lang === "zh" ? "AI 搞钱实战配方库 ↗" : "AI for Money Playbooks ↗"}
            </a>
            <a href="https://bluefruit.psyverse.fun/?src=convergence-psyverse" target="_blank" rel="noopener noreferrer" className="quiet-link">
              {lang === "zh" ? "蓝果短剧 · 12 节点 GPU ↗" : "BlueFruit Studio ↗"}
            </a>
            <a href="https://psyverse.fun/payment?src=convergence-psyverse" target="_blank" rel="noopener noreferrer" className="quiet-link">
              {lang === "zh" ? "微信 · 支付宝 · USDC · PayPal ↗" : "WeChat · Alipay · USDC · PayPal ↗"}
            </a>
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
