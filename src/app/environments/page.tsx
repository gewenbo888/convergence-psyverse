"use client";

import { useC } from "@/lib/providers";

interface Env {
  id: string;
  en: string;
  zh: string;
  pressureEn: string;
  pressureZh: string;
  responses: { en: string; zh: string; lineagesEn: string; lineagesZh: string }[];
}

const ENVIRONMENTS: Env[] = [
  {
    id: "deep-sea",
    en: "Deep ocean (cold, dark, high-pressure)",
    zh: "深海（冷、暗、高压）",
    pressureEn: "Almost no light. Sparse, unpredictable food. Crushing pressure. The body must locate food with non-visual cues, conserve energy, and not collapse.",
    pressureZh: "几乎无光。食物稀疏且不可预期。压力惊人。身体必须在没有视觉的情况下定位食物、节省能量，并且不被压垮。",
    responses: [
      { en: "Bioluminescence", zh: "生物发光", lineagesEn: "Anglerfish · firefly squid · lanternfish · ostracods (independently)", lineagesZh: "鮟鱇 · 萤火乌贼 · 灯笼鱼 · 介形虫（皆独立）" },
      { en: "Outsized mouth + collapsible gut", zh: "巨口与可折叠的肠胃", lineagesEn: "Gulper eel · viperfish · dragonfish (multiple)", lineagesZh: "宽咽鱼 · 蝮蛇鱼 · 巨口鱼（多次出现）" },
      { en: "Slow metabolism, long lifespan", zh: "缓慢代谢与长寿", lineagesEn: "Greenland shark · orange roughy · giant tube worms", lineagesZh: "格陵兰鲨 · 红刺金线鱼 · 巨型管虫" },
      { en: "Loss of pigment & eyes", zh: "色素与眼睛退化", lineagesEn: "Many cave-fish parallel; some hadal isopods", lineagesZh: "许多与穴居鱼类平行；某些深渊端足类" },
    ],
  },
  {
    id: "desert",
    en: "Hot desert (water-scarce, high UV, hot/cold cycles)",
    zh: "热沙漠（缺水、强紫外、冷热剧变）",
    pressureEn: "Lose water and you die. Get too hot in the day, too cold at night. Food and shade are spotty. The body must hoard water, dump heat, and time activity.",
    pressureZh: "失水即死。白天过热，夜里过冷。食物与阴影都稀疏。身体必须储水、散热、并精确选择活动时段。",
    responses: [
      { en: "Succulent water-storing tissue", zh: "肉质储水组织", lineagesEn: "American cacti · African euphorbias (independent of cacti)", lineagesZh: "美洲仙人掌 · 非洲大戟（与仙人掌独立）" },
      { en: "Nocturnal foraging", zh: "夜行觅食", lineagesEn: "Kangaroo rats · jerboas · gerbils · fennec foxes", lineagesZh: "更格卢鼠 · 跳鼠 · 沙鼠 · 耳廓狐" },
      { en: "Concentrated urine / dry feces", zh: "浓缩尿液 / 干燥粪便", lineagesEn: "Multiple desert mammals; many reptiles", lineagesZh: "多种沙漠哺乳动物；多种爬行动物" },
      { en: "Light reflective surfaces", zh: "高反射性体表", lineagesEn: "Saharan silver ants (cuticular hairs) · pale desert reptiles", lineagesZh: "撒哈拉银蚁（角质层细毛） · 沙漠中浅色爬行动物" },
    ],
  },
  {
    id: "extreme-cold",
    en: "Polar / extreme cold",
    zh: "极地 / 极寒",
    pressureEn: "Lose heat slower than you generate it, or die. Liquid water is rare. Food is sparse for half the year. The body must insulate, antifreeze, and hibernate.",
    pressureZh: "散热若快于产热，便死。液态水稀缺。一年里有半年食物极少。身体必须保温、抗冻、并能休眠。",
    responses: [
      { en: "Antifreeze proteins in blood", zh: "血液中的抗冻蛋白", lineagesEn: "Antarctic icefish (Notothenioidei) · Arctic cod (independently)", lineagesZh: "南极冰鱼（南极鱼亚目） · 北极鳕鱼（独立）" },
      { en: "Counter-current limb circulation", zh: "肢体逆流式血液循环", lineagesEn: "Penguins · whales · seals · arctic mammals (multiple)", lineagesZh: "企鹅 · 鲸 · 海豹 · 北极哺乳动物（多次）" },
      { en: "Layered insulation (fat, fur, feathers)", zh: "多层保温（脂、毛、羽）", lineagesEn: "Polar bear · seal · penguin · musk ox", lineagesZh: "北极熊 · 海豹 · 企鹅 · 麝牛" },
      { en: "White cryptic coloration", zh: "白色隐蔽体色", lineagesEn: "Arctic fox · ermine · ptarmigan · snowshoe hare", lineagesZh: "北极狐 · 银鼬 · 雪松鸡 · 雪兔" },
    ],
  },
  {
    id: "caves",
    en: "Dark cave systems",
    zh: "黑暗洞穴系统",
    pressureEn: "No light. Stable temperature. Sparse food. Selection switches off the visual system and amplifies non-visual senses.",
    pressureZh: "无光。温度稳定。食物稀少。选择压力关掉视觉系统，放大其他感官。",
    responses: [
      { en: "Loss of eyes & pigment", zh: "眼睛与色素退化", lineagesEn: "Mexican cavefish · olm · cave crayfish · cave isopods (many independent origins)", lineagesZh: "墨西哥盲鱼 · 洞螈 · 洞穴小龙虾 · 穴居等足类（多次独立）" },
      { en: "Elongated tactile appendages", zh: "延长的触觉附肢", lineagesEn: "Cave crickets · whip spiders · cave fish barbels", lineagesZh: "穴居蟋蟀 · 鞭蛛 · 穴居鱼的须" },
      { en: "Reduced metabolism", zh: "降低代谢", lineagesEn: "Olm · most cave-adapted fish", lineagesZh: "洞螈 · 多数适应洞穴的鱼类" },
      { en: "Echolocation (in those that came in late)", zh: "回声定位（后入者）", lineagesEn: "Oilbird · cave swiftlets · some bats", lineagesZh: "油鸱 · 金丝燕 · 部分蝙蝠" },
    ],
  },
  {
    id: "high-altitude",
    en: "High altitude",
    zh: "高海拔",
    pressureEn: "Less oxygen per breath. More UV. Cold. The body must extract more O₂ per breath and tolerate hypoxia.",
    pressureZh: "每一次呼吸氧气更少。紫外线更强，气温更低。身体必须每一次呼吸都吸更多氧，且耐受低氧。",
    responses: [
      { en: "Modified hemoglobin with higher O₂ affinity", zh: "改造的血红蛋白，对氧亲和力更高", lineagesEn: "Andean condor · bar-headed goose · Tibetan humans · Ethiopian highlanders (independent)", lineagesZh: "安第斯神鹫 · 斑头雁 · 西藏人 · 埃塞俄比亚高原人（皆独立）" },
      { en: "Larger lungs / higher capillary density", zh: "更大肺容量 / 毛细血管密度更高", lineagesEn: "Llama · vicuña · yak · highland deer mice", lineagesZh: "美洲驼 · 小羊驼 · 牦牛 · 高原鹿鼠" },
      { en: "Thicker fur and dark UV pigmentation", zh: "更厚的毛发与抗紫外色素", lineagesEn: "Snow leopard · Himalayan tahr · Andean rodents", lineagesZh: "雪豹 · 喜马拉雅塔尔羊 · 安第斯啮齿动物" },
    ],
  },
  {
    id: "parasitic",
    en: "Parasitic life",
    zh: "寄生生活",
    pressureEn: "The host gives you everything. So selection strips away anything you don't need: legs, eyes, gut, brain. The shape collapses toward the simplest form that can find a host and reproduce.",
    pressureZh: "宿主什么都提供。于是选择把所有「你不需要」的器官都剥掉：腿、眼、肠、脑。最后体型坍缩到「能找到宿主、能繁殖」的最简形式。",
    responses: [
      { en: "Loss of locomotion, sense organs, digestive system", zh: "运动器官、感官、消化系统全部退化", lineagesEn: "Tapeworms · barnacle parasites of crabs (Sacculina) · root parasitic plants", lineagesZh: "绦虫 · 寄生于蟹类的蔓足类（蟹奴） · 根寄生植物" },
      { en: "Anchoring hooks / suckers", zh: "锚状钩 / 吸盘", lineagesEn: "Tapeworms · flukes · lamprey · leech", lineagesZh: "绦虫 · 吸虫 · 七鳃鳗 · 水蛭" },
      { en: "Massive fecundity (millions of eggs)", zh: "惊人多产（数百万枚卵）", lineagesEn: "Helminths broadly; Sacculina; brood parasitic birds", lineagesZh: "蠕虫类普遍如此；蟹奴；巢寄生鸟类" },
      { en: "Manipulation of host behaviour", zh: "操纵宿主行为", lineagesEn: "Toxoplasma · cordyceps fungi · parasitoid wasps · hairworms", lineagesZh: "弓形虫 · 冬虫夏草属真菌 · 寄生蜂 · 铁线虫" },
    ],
  },
  {
    id: "fast-aerial",
    en: "Fast aerial pursuit",
    zh: "高速空中追击",
    pressureEn: "Catch a moving target in three-dimensional air. The body must produce thrust, lift, and instant control corrections, all at the same time, against drag.",
    pressureZh: "在三维空气中追上一个会动的目标。身体必须同时产生推力、升力和即时控制修正，对抗空气阻力。",
    responses: [
      { en: "Pointed elongated wing for high-speed glide", zh: "尖而长的翼，适合高速滑翔", lineagesEn: "Falcons · swifts · dragonflies · pterosaurs", lineagesZh: "隼 · 雨燕 · 蜻蜓 · 翼龙" },
      { en: "High visual acuity / fovea", zh: "高视觉敏锐度 / 中央凹", lineagesEn: "Birds of prey · dragonflies (compound-eye equivalent)", lineagesZh: "猛禽 · 蜻蜓（复眼对应物）" },
      { en: "Instinctive interception trajectory (constant bearing)", zh: "本能式拦截轨迹（恒定方位角）", lineagesEn: "Dragonflies · falcons · bats hunting moths", lineagesZh: "蜻蜓 · 隼 · 捕食飞蛾的蝙蝠" },
    ],
  },
];

export default function EnvironmentsPage() {
  const { tr, lang } = useC();

  return (
    <main className="container-c py-12 md:py-16">
      <header className="mb-16 max-w-3xl animate-slow-in">
        <div className="eyebrow mb-3">{tr("envEyebrow")}</div>
        <h1 className="display-1 mb-5">{tr("envTitle")}</h1>
        <p className="lede max-w-2xl">{tr("envSubtitle")}</p>
      </header>

      <div className="space-y-24">
        {ENVIRONMENTS.map((e, i) => (
          <section key={e.id}>
            <div className="mb-3 flex items-baseline gap-4">
              <span className="font-mono text-xs tracking-[0.2em] text-amber">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="display-2">{lang === "zh" ? e.zh : e.en}</h2>
            </div>
            <p className="lede mb-10 max-w-3xl text-bone">{lang === "zh" ? e.pressureZh : e.pressureEn}</p>

            <div className="space-y-px bg-smoke/40">
              {e.responses.map((r, j) => (
                <div key={j} className="bg-ink p-6 md:p-8 grid gap-4 md:grid-cols-[1fr_2fr]">
                  <div>
                    <div className="eyebrow mb-1">trait</div>
                    <div className="display-3 text-lichen">{lang === "zh" ? r.zh : r.en}</div>
                  </div>
                  <div>
                    <div className="eyebrow mb-1">independent in</div>
                    <p className="prose-body">{lang === "zh" ? r.lineagesZh : r.lineagesEn}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
