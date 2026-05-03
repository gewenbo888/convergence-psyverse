"use client";

import { useEffect, useState } from "react";
import { useC } from "@/lib/providers";
import { TRAITS } from "@/data/atlas";

export default function AtlasPage() {
  const { tr, lang } = useC();
  const [activeId, setActiveId] = useState<string>(TRAITS[0].id);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const t = p.get("t");
    if (t && TRAITS.find((tt) => tt.id === t)) setActiveId(t);
  }, []);
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    p.set("t", activeId);
    window.history.replaceState({}, "", `${window.location.pathname}?${p.toString()}`);
  }, [activeId]);

  const active = TRAITS.find((t) => t.id === activeId)!;

  return (
    <main className="container-c py-12 md:py-16">
      <header className="mb-12 max-w-3xl animate-slow-in">
        <div className="eyebrow mb-3">{tr("atlasEyebrow")}</div>
        <h1 className="display-1 mb-5">{tr("atlasTitle")}</h1>
        <p className="lede max-w-2xl">{tr("atlasSubtitle")}</p>
      </header>

      {/* Trait pill bar */}
      <div className="mb-10 flex flex-wrap gap-2">
        {TRAITS.map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveId(t.id)}
            className={`pill ${activeId === t.id ? "active" : ""}`}
          >
            {lang === "zh" ? t.zh : t.en}
            <span className="ml-2 font-mono text-[10px] text-amber">{t.lineages.length}</span>
          </button>
        ))}
      </div>

      {/* Active trait header */}
      <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
        <aside>
          <div className="card sticky top-20">
            <div className="eyebrow mb-2">trait</div>
            <h2 className="display-2 mb-4">{lang === "zh" ? active.zh : active.en}</h2>
            <div className="mt-2 flex items-baseline gap-2 font-mono text-sm">
              <span className="stat-num text-amber text-2xl">{active.lineages.length}</span>
              <span className="text-bone">{tr("atlasOriginsCount")}</span>
            </div>
            <div className="mt-6 hairline" />
            <div className="mt-6">
              <div className="eyebrow mb-2">{tr("atlasShared")}</div>
              <p className="prose-body text-[0.95rem]">{lang === "zh" ? active.sharedZh : active.sharedEn}</p>
            </div>
            <div className="mt-6">
              <div className="eyebrow mb-2">{tr("atlasMechanism")}</div>
              <p className="prose-body text-[0.95rem]">{lang === "zh" ? active.mechanismZh : active.mechanismEn}</p>
            </div>
          </div>
        </aside>

        <section>
          <div className="space-y-px bg-smoke/40">
            {active.lineages.map((l, i) => (
              <article key={i} className="bg-ink p-6 md:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-bone">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="display-3 text-lichen">
                      {lang === "zh" ? l.zh : l.en}
                    </h3>
                  </div>
                  <span className="mya-tag">{l.mya}</span>
                </div>
                {(l.sciNameEn || l.sciNameZh) && (
                  <div className="sciname mt-1 text-sm">
                    {lang === "zh" ? l.sciNameZh : l.sciNameEn}
                  </div>
                )}
                <div className="mt-4 grid gap-4 md:grid-cols-[160px_1fr]">
                  <div>
                    <div className="eyebrow mb-1">env</div>
                    <div className="text-sm text-bone">{lang === "zh" ? l.envZh : l.envEn}</div>
                  </div>
                  <div>
                    <div className="eyebrow mb-1">note</div>
                    <p className="prose-body text-[0.95rem]">{lang === "zh" ? l.noteZh : l.noteEn}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
