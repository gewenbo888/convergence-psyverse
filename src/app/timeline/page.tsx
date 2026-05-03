"use client";

import { useC } from "@/lib/providers";

interface Origin {
  trait: { en: string; zh: string };
  mya: number;          // millions of years ago
  myaLabel: { en: string; zh: string };
  lineage: { en: string; zh: string };
  color: string;        // tailwind/hex
}

const ORIGINS: Origin[] = [
  // Photosynthesis - one shot
  { trait: { en: "Photosynthesis", zh: "光合作用" }, mya: 3500, myaLabel: { en: "~3500 MYA", zh: "约 35 亿年前" }, lineage: { en: "Cyanobacteria", zh: "蓝细菌" }, color: "#A8B968" },
  // Camera eye 8+ origins
  { trait: { en: "Camera eye", zh: "相机式眼" }, mya: 530, myaLabel: { en: "~530 MYA", zh: "约 5.3 亿年前" }, lineage: { en: "Vertebrates", zh: "脊椎动物" }, color: "#C9A86A" },
  { trait: { en: "Camera eye", zh: "相机式眼" }, mya: 500, myaLabel: { en: "~500 MYA", zh: "约 5 亿年前" }, lineage: { en: "Box jellyfish", zh: "立方水母" }, color: "#C9A86A" },
  { trait: { en: "Camera eye", zh: "相机式眼" }, mya: 480, myaLabel: { en: "~480 MYA", zh: "约 4.8 亿年前" }, lineage: { en: "Cephalopods", zh: "头足类" }, color: "#C9A86A" },
  { trait: { en: "Camera eye", zh: "相机式眼" }, mya: 400, myaLabel: { en: "~400 MYA", zh: "约 4 亿年前" }, lineage: { en: "Annelid worms", zh: "环节动物" }, color: "#C9A86A" },
  { trait: { en: "Camera eye", zh: "相机式眼" }, mya: 150, myaLabel: { en: "~150 MYA", zh: "约 1.5 亿年前" }, lineage: { en: "Spiders", zh: "蜘蛛" }, color: "#C9A86A" },
  // Powered flight 4 origins
  { trait: { en: "Powered flight", zh: "动力飞行" }, mya: 410, myaLabel: { en: "~410 MYA", zh: "约 4.1 亿年前" }, lineage: { en: "Insects", zh: "昆虫" }, color: "#A8B968" },
  { trait: { en: "Powered flight", zh: "动力飞行" }, mya: 228, myaLabel: { en: "~228 MYA", zh: "约 2.28 亿年前" }, lineage: { en: "Pterosaurs", zh: "翼龙" }, color: "#A8B968" },
  { trait: { en: "Powered flight", zh: "动力飞行" }, mya: 150, myaLabel: { en: "~150 MYA", zh: "约 1.5 亿年前" }, lineage: { en: "Birds", zh: "鸟类" }, color: "#A8B968" },
  { trait: { en: "Powered flight", zh: "动力飞行" }, mya: 52, myaLabel: { en: "~52 MYA", zh: "约 5200 万年前" }, lineage: { en: "Bats", zh: "蝙蝠" }, color: "#A8B968" },
  // Echolocation
  { trait: { en: "Echolocation", zh: "回声定位" }, mya: 50, myaLabel: { en: "~50 MYA", zh: "约 5000 万年前" }, lineage: { en: "Microbats", zh: "小蝙蝠" }, color: "#5EEAD4" },
  { trait: { en: "Echolocation", zh: "回声定位" }, mya: 30, myaLabel: { en: "~30 MYA", zh: "约 3000 万年前" }, lineage: { en: "Toothed whales", zh: "齿鲸" }, color: "#5EEAD4" },
  { trait: { en: "Echolocation", zh: "回声定位" }, mya: 20, myaLabel: { en: "~20 MYA", zh: "约 2000 万年前" }, lineage: { en: "Oilbird & swiftlets", zh: "油鸱与金丝燕" }, color: "#5EEAD4" },
  // Streamlined aquatic body
  { trait: { en: "Streamlined aquatic body", zh: "流线型水生体型" }, mya: 400, myaLabel: { en: "~400 MYA", zh: "约 4 亿年前" }, lineage: { en: "Sharks", zh: "鲨鱼" }, color: "#C9A86A" },
  { trait: { en: "Streamlined aquatic body", zh: "流线型水生体型" }, mya: 250, myaLabel: { en: "~250 MYA", zh: "约 2.5 亿年前" }, lineage: { en: "Ichthyosaurs", zh: "鱼龙" }, color: "#C9A86A" },
  { trait: { en: "Streamlined aquatic body", zh: "流线型水生体型" }, mya: 60, myaLabel: { en: "~60 MYA", zh: "约 6000 万年前" }, lineage: { en: "Penguins", zh: "企鹅" }, color: "#C9A86A" },
  { trait: { en: "Streamlined aquatic body", zh: "流线型水生体型" }, mya: 50, myaLabel: { en: "~50 MYA", zh: "约 5000 万年前" }, lineage: { en: "Tuna", zh: "金枪鱼" }, color: "#C9A86A" },
  { trait: { en: "Streamlined aquatic body", zh: "流线型水生体型" }, mya: 30, myaLabel: { en: "~30 MYA", zh: "约 3000 万年前" }, lineage: { en: "Dolphins", zh: "海豚" }, color: "#C9A86A" },
  // Eusociality
  { trait: { en: "Eusociality", zh: "真社会性" }, mya: 150, myaLabel: { en: "~150 MYA", zh: "约 1.5 亿年前" }, lineage: { en: "Termites", zh: "白蚁" }, color: "#A8B968" },
  { trait: { en: "Eusociality", zh: "真社会性" }, mya: 140, myaLabel: { en: "~140 MYA", zh: "约 1.4 亿年前" }, lineage: { en: "Ants", zh: "蚂蚁" }, color: "#A8B968" },
  { trait: { en: "Eusociality", zh: "真社会性" }, mya: 80, myaLabel: { en: "~80 MYA", zh: "约 8000 万年前" }, lineage: { en: "Honeybees", zh: "蜜蜂" }, color: "#A8B968" },
  { trait: { en: "Eusociality", zh: "真社会性" }, mya: 30, myaLabel: { en: "~30 MYA", zh: "约 3000 万年前" }, lineage: { en: "Naked mole-rats", zh: "裸鼹鼠" }, color: "#A8B968" },
  // Endothermy
  { trait: { en: "Endothermy", zh: "内温性" }, mya: 250, myaLabel: { en: "~250 MYA", zh: "约 2.5 亿年前" }, lineage: { en: "Mammals", zh: "哺乳动物" }, color: "#A34A4A" },
  { trait: { en: "Endothermy", zh: "内温性" }, mya: 150, myaLabel: { en: "~150 MYA", zh: "约 1.5 亿年前" }, lineage: { en: "Birds", zh: "鸟类" }, color: "#A34A4A" },
  // Venom
  { trait: { en: "Venom", zh: "毒液" }, mya: 600, myaLabel: { en: "~600 MYA", zh: "约 6 亿年前" }, lineage: { en: "Cnidarians", zh: "刺胞动物" }, color: "#A34A4A" },
  { trait: { en: "Venom", zh: "毒液" }, mya: 400, myaLabel: { en: "~400 MYA", zh: "约 4 亿年前" }, lineage: { en: "Spiders & scorpions", zh: "蜘蛛与蝎" }, color: "#A34A4A" },
  { trait: { en: "Venom", zh: "毒液" }, mya: 150, myaLabel: { en: "~150 MYA", zh: "约 1.5 亿年前" }, lineage: { en: "Stinging hymenopterans", zh: "膜翅目" }, color: "#A34A4A" },
  { trait: { en: "Venom", zh: "毒液" }, mya: 60, myaLabel: { en: "~60 MYA", zh: "约 6000 万年前" }, lineage: { en: "Advanced snakes", zh: "进化型蛇" }, color: "#A34A4A" },
  { trait: { en: "Venom", zh: "毒液" }, mya: 55, myaLabel: { en: "~55 MYA", zh: "约 5500 万年前" }, lineage: { en: "Cone snails", zh: "芋螺" }, color: "#A34A4A" },
  // Agriculture
  { trait: { en: "Agriculture", zh: "农业" }, mya: 60, myaLabel: { en: "~60 MYA", zh: "约 6000 万年前" }, lineage: { en: "Leaf-cutter ants", zh: "切叶蚁" }, color: "#C9A86A" },
  { trait: { en: "Agriculture", zh: "农业" }, mya: 50, myaLabel: { en: "~50 MYA", zh: "约 5000 万年前" }, lineage: { en: "Ambrosia beetles", zh: "食菌小蠹" }, color: "#C9A86A" },
  { trait: { en: "Agriculture", zh: "农业" }, mya: 30, myaLabel: { en: "~30 MYA", zh: "约 3000 万年前" }, lineage: { en: "Termites", zh: "白蚁" }, color: "#C9A86A" },
  { trait: { en: "Agriculture", zh: "农业" }, mya: 0.012, myaLabel: { en: "~12 KYA", zh: "约 1.2 万年前" }, lineage: { en: "Humans", zh: "人类" }, color: "#C9A86A" },
  // Tool use
  { trait: { en: "Tool use", zh: "使用工具" }, mya: 3.3, myaLabel: { en: "~3.3 MYA", zh: "约 330 万年前" }, lineage: { en: "Genus Homo (and earlier)", zh: "人属（及更早）" }, color: "#5EEAD4" },
  { trait: { en: "Tool use", zh: "使用工具" }, mya: 2, myaLabel: { en: "~2 MYA", zh: "约 200 万年前" }, lineage: { en: "Chimpanzees", zh: "黑猩猩" }, color: "#5EEAD4" },
  { trait: { en: "Tool use", zh: "使用工具" }, mya: 1, myaLabel: { en: "~1 MYA", zh: "约 100 万年前" }, lineage: { en: "Corvids", zh: "鸦科" }, color: "#5EEAD4" },
  { trait: { en: "Tool use", zh: "使用工具" }, mya: 0.5, myaLabel: { en: "~recent", zh: "近代" }, lineage: { en: "Octopus, dolphin", zh: "章鱼、海豚" }, color: "#5EEAD4" },
];

// Sort by mya descending (oldest first when reading left to right)
const SORTED = [...ORIGINS].sort((a, b) => b.mya - a.mya);

export default function TimelinePage() {
  const { tr, lang } = useC();

  // Logarithmic mapping so events from 0.01 MYA to 3500 MYA all fit visually
  const logMin = Math.log10(0.005);  // ~5,000 years ago
  const logMax = Math.log10(4000);   // 4 billion years ago
  const span = logMax - logMin;
  const xOf = (mya: number) => {
    const lm = Math.log10(Math.max(mya, 0.005));
    return ((logMax - lm) / span) * 100; // % from left (oldest left, newest right)
  };

  // Group by trait for legend
  const traits = Array.from(new Set(SORTED.map((o) => o.trait.en)));

  return (
    <main className="container-c py-12 md:py-16">
      <header className="mb-16 max-w-3xl animate-slow-in">
        <div className="eyebrow mb-3">{tr("timeEyebrow")}</div>
        <h1 className="display-1 mb-5">{tr("timeTitle")}</h1>
        <p className="lede max-w-2xl">{tr("timeSubtitle")}</p>
      </header>

      {/* Axis */}
      <div className="card !p-6 md:!p-10">
        <div className="relative">
          <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-bone mb-2">
            {tr("timeUnit")} · log scale
          </div>
          <div className="relative h-1 bg-smoke">
            {[3500, 1000, 500, 250, 100, 50, 10, 1, 0.01].map((tick) => (
              <div
                key={tick}
                className="absolute top-0 h-full"
                style={{ left: `${xOf(tick)}%`, width: 1, background: "#6E7184" }}
              >
                <div
                  className="absolute -bottom-6 -translate-x-1/2 font-mono text-[10px] text-bone"
                  style={{ whiteSpace: "nowrap" }}
                >
                  {tick >= 1 ? `${tick}` : tick * 1000 + "k"}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Rows by trait */}
        <div className="mt-12 space-y-3">
          {traits.map((traitName) => {
            const dots = SORTED.filter((o) => o.trait.en === traitName);
            const traitDisplay = lang === "zh" ? dots[0].trait.zh : dots[0].trait.en;
            return (
              <div key={traitName} className="grid grid-cols-[180px_1fr] items-center gap-4">
                <div className="text-right text-sm text-paper">
                  {traitDisplay}
                  <span className="ml-2 font-mono text-[10px] text-amber">×{dots.length}</span>
                </div>
                <div className="relative h-6">
                  <div className="absolute inset-y-1/2 left-0 right-0 h-px bg-smoke/40" />
                  {dots.map((d, i) => (
                    <div
                      key={i}
                      className="group absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
                      style={{ left: `${xOf(d.mya)}%` }}
                    >
                      <div
                        className="h-3 w-3 rounded-full border-2 border-ink"
                        style={{ background: d.color }}
                      />
                      <div
                        className="pointer-events-none absolute left-1/2 top-full z-10 mt-2 -translate-x-1/2 whitespace-nowrap rounded border border-smoke bg-graphite px-2 py-1 font-mono text-[10px] text-paper opacity-0 shadow transition-opacity group-hover:opacity-100"
                      >
                        {lang === "zh" ? d.lineage.zh : d.lineage.en}
                        <span className="ml-2 text-amber">{lang === "zh" ? d.myaLabel.zh : d.myaLabel.en}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Legend / commentary */}
      <section className="mt-20 grid gap-10 md:grid-cols-2">
        <div>
          <div className="eyebrow mb-3">{lang === "en" ? "Read it like this" : "这样读它" }</div>
          <p className="prose-body">
            {lang === "en"
              ? "Each row is one trait. Each dot is one independent origin of that trait. When dots cluster on a row, the trait is convergent — easy for selection to find. When a row has just one dot, the trait is rare or required a specific accident."
              : "每一行是一种性状。每一个点是该性状的一次独立起源。点在一行里聚集，说明该性状容易被选择反复找到——是趋同的。只有一个点的那一行，则说明这种性状稀少，或需要某种特殊的偶然条件。"}
          </p>
        </div>
        <div>
          <div className="eyebrow mb-3">{lang === "en" ? "The exception" : "唯一的例外"}</div>
          <p className="prose-body">
            {lang === "en"
              ? "Photosynthesis. One dot, 3.5 billion years ago, in cyanobacteria. Every other green thing on Earth got it sideways, by swallowing one of those bacteria and keeping it. Convergence is the rule; this is what its absence looks like."
              : "光合作用。35 亿年前在蓝细菌身上只有一个点。地球上其他所有绿色生命，都是通过把那种细菌吞下、留在体内，从侧面继承到的。趋同是常态；这一行就是「不发生趋同」长什么样。"}
          </p>
        </div>
      </section>
    </main>
  );
}
