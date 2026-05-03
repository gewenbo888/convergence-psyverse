export type Lang = "en" | "zh";
type T = { en: string; zh: string };
type Dict = Record<string, T>;

export const t: Dict = {
  brand: { en: "Convergence Atlas", zh: "趋同图谱" },
  brandShort: { en: "Convergence", zh: "趋同" },
  langToggle: { en: "中文", zh: "EN" },

  navManifesto: { en: "Premise", zh: "前提" },
  navAtlas: { en: "Atlas", zh: "图谱" },
  navEnvironments: { en: "Environments", zh: "环境" },
  navCrossdomain: { en: "Cross-domain", zh: "跨领域" },
  navTimeline: { en: "Timeline", zh: "时间轴" },

  // ── Landing
  heroEyebrow: { en: "An atlas of convergent evolution across life, systems, and intelligence", zh: "一份关于趋同演化的图谱——横跨生命、系统与智能" },
  heroTitle: { en: "Same problem.\nSame solution.\nIndependently.", zh: "同样的问题，同样的解，各自独立得出。" },
  heroSubtitle: {
    en: "When environments squeeze hard enough, evolution stops being random. The dolphin and the ichthyosaur and the shark are not relatives — they are three answers to the same question: how do you move fast through water?",
    zh: "当环境的压迫足够大，演化就不再随机。海豚、鱼龙、鲨鱼，三者亲缘相去甚远——它们只是同一道题的三个答案：在水中怎么游得快？",
  },
  heroCta: { en: "Open the atlas", zh: "翻开图谱" },
  heroSecondary: { en: "Read the premise", zh: "阅读前提" },

  premiseEyebrow: { en: "Three premises", zh: "三个前提" },

  premise1Title: { en: "Constraint, not creativity, is the author.", zh: "执笔的是约束，不是创造力。" },
  premise1Body: {
    en: "An eye is not a clever idea. It is what happens to a transparent layer of cells in a photic environment, given thirty million years of selection. Camera-eyes evolved at least eight times — in vertebrates, in cephalopods, in cubozoan jellyfish, in some annelids. Each lineage was hammered into the same approximate shape by the same physics of light.",
    zh: "眼睛不是一个聪明主意。它只是——在有光的环境里，给一层透明细胞三千万年的选择压力——必然会出现的东西。相机式眼睛至少独立演化了八次：脊椎动物、头足类、立方水母、某些环节动物。每一支系都被同一套光的物理，敲打成了大致相同的形状。",
  },
  premise2Title: { en: "Solutions are sparse in the design space.", zh: "在设计空间里，能用的解很少。" },
  premise2Body: {
    en: "There are not many ways to make a fast underwater swimmer. The fluid dynamics tolerate one rough body plan: long axis, lateral compression, fluked tail. So the answer recurs — in fish, in marine reptiles long extinct, in mammals that re-entered the sea. Selection is brute search through a small number of viable shapes.",
    zh: "做一只快速游泳的水生动物，可走的路并不多。流体力学只容许一种大致体型：长轴、侧扁、尾鳍带蹼。于是答案不停地重现——在鱼里，在早已灭绝的海生爬行动物里，在重新下海的哺乳动物里。所谓选择，就是在一小批可行的形状中暴力搜索。",
  },
  premise3Title: { en: "The pattern leaves biology.", zh: "这种模式不止存在于生物学。" },
  premise3Body: {
    en: "What is true of fins is true of cameras, of neural networks, of agriculture. When constraint is uniform, intelligent design and blind selection produce the same answer. The atlas extends past the tree of life — into the things humans have made, and the things minds, biological or artificial, have repeatedly arrived at.",
    zh: "鳍的道理，对相机也成立，对神经网络也成立，对农业也成立。当约束足够一致，智能设计和盲目选择会给出同一个答案。本图谱因而越出生命之树之外——延伸到人类造的东西，以及无论生物还是人工的心智反复抵达的那些地方。",
  },

  // Module index
  modIndexEyebrow: { en: "Four chambers of the atlas", zh: "图谱的四个分卷" },
  modIndexTitle: { en: "Walk the atlas slowly.", zh: "慢慢走过这本图谱。" },

  atlasCardTitle: { en: "The Atlas", zh: "图谱" },
  atlasCardDesc: { en: "Fourteen traits. Seventy-plus independent origins. Each one is a separate column saying: we got here on our own.", zh: "十四种性状。七十多次独立起源。每一栏都在说：这条路，我自己走过来的。" },
  envCardTitle: { en: "Environments", zh: "环境" },
  envCardDesc: { en: "Group the same lineages by where they live, not who they are. Same environments, same answers.", zh: "把同一批支系按它们生活的地方分组，而不是按亲缘。同样的环境，同样的答案。" },
  crossCardTitle: { en: "Cross-domain", zh: "跨领域" },
  crossCardDesc: { en: "Eyes built cameras. Ears built sonar. Neurons built artificial neurons. Where the underlying physics is shared, the structure is shared.", zh: "眼睛造出相机，耳朵造出声呐，神经元造出人工神经元。底层物理一致的地方，结构也一致。" },
  timelineCardTitle: { en: "Timeline", zh: "时间轴" },
  timelineCardDesc: { en: "Eyes evolved 40+ times. Wings 4 times. Photosynthesis once. Plotted across 600 million years.", zh: "眼睛演化了 40 多次，翅膀 4 次，光合作用 1 次。把它们画在六亿年的时间轴上。" },

  // Atlas page
  atlasEyebrow: { en: "Module · 1", zh: "模块·一" },
  atlasTitle: { en: "Independent origins, organized by trait.", zh: "按性状分类的独立起源。" },
  atlasSubtitle: {
    en: "Pick a trait. The lineages that arrived at it — separately, without inheriting it — are listed below. The MYA tag marks roughly when, in millions of years ago.",
    zh: "选一个性状。下方列出的，是独立抵达它的支系——没有谁继承自谁。MYA 标签标的是它大致出现于多少百万年前。",
  },
  atlasFilterAll: { en: "All traits", zh: "全部性状" },
  atlasOriginsCount: { en: "independent origins", zh: "独立起源" },
  atlasShared: { en: "Shared problem", zh: "共同的题" },
  atlasMechanism: { en: "Shared mechanism", zh: "共同的机理" },

  // Environments page
  envEyebrow: { en: "Module · 2", zh: "模块·二" },
  envTitle: { en: "Same constraint, same solution.", zh: "同样的约束，同样的解。" },
  envSubtitle: {
    en: "Each environment selects a small set of viable forms. Anyone who arrives is shaped into one of them. The list under each environment is what got shaped, and how.",
    zh: "每一种环境都筛出一小组可行的形态。任何到达的支系都会被塑成其中之一。每一类环境下面列出的，是被塑造过的那些——以及它们各自怎样被塑成的。",
  },

  // Cross-domain page
  crossEyebrow: { en: "Module · 3", zh: "模块·三" },
  crossTitle: { en: "What we built. What evolution already had.", zh: "我们造出的东西，演化早就有了。" },
  crossSubtitle: {
    en: "When humans solve a problem with technology, the solution often turns out to have been pre-discovered by selection — millions of years earlier, in another medium. The pairs below are not metaphors. They share underlying invariants.",
    zh: "人类用技术解决一个问题时，常常发现：选择早就以另一种载体把这个问题解过了，几百万年前。下面这些配对不是比喻——它们共享底层不变量。",
  },
  crossInvariant: { en: "The invariant", zh: "底层不变量" },
  crossBio: { en: "Biological", zh: "生物" },
  crossEng: { en: "Engineered", zh: "人造" },

  // Timeline page
  timeEyebrow: { en: "Module · 4", zh: "模块·四" },
  timeTitle: { en: "Forty-plus independent eyes.", zh: "四十多双独立的眼睛。" },
  timeSubtitle: {
    en: "Each dot below is a known independent origin of a major trait, plotted on a 600-million-year axis. The clusters tell you which problems are easy to find, and which ones — like photosynthesis — happened only once.",
    zh: "下方每一个点，都是某一项重要性状已知的一次独立起源，画在六亿年的时间轴上。聚集的地方告诉你哪些题「容易被找到」，而像光合作用这样——只发生过一次。",
  },
  timeUnit: { en: "MYA", zh: "百万年前" },

  // Footer
  footerLine: { en: "Constraint is the architect. The atlas is its blueprint.", zh: "约束才是真正的设计师。图谱是它的蓝图。" },
  footerPart: { en: "Part of", zh: "属于" },
  footerPsyverse: { en: "the Psyverse", zh: "Psyverse 宇宙" },
};

export const tr = (k: keyof typeof t, lang: Lang) => t[k][lang];
