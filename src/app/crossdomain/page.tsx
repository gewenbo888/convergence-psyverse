"use client";

import { useC } from "@/lib/providers";

interface Pair {
  invariantEn: string;
  invariantZh: string;
  bio: { en: string; zh: string; descEn: string; descZh: string };
  eng: { en: string; zh: string; descEn: string; descZh: string };
}

const PAIRS: Pair[] = [
  {
    invariantEn: "Form a focused image of a scene by bending light through a graded medium onto a sensor.",
    invariantZh: "通过具有折射率的介质把光弯折，最终聚焦到一个感光元件上，从而成像。",
    bio: {
      en: "Camera-type eye",
      zh: "相机式眼睛",
      descEn: "Lens of variable refractive index. Iris regulates light entry. Retina sensor. Evolved 8+ times independently.",
      descZh: "折射率渐变的晶状体；虹膜调节进光量；视网膜作为感光元件。独立演化八次以上。",
    },
    eng: {
      en: "Photographic camera",
      zh: "相机",
      descEn: "Glass lens, mechanical iris (aperture), CCD/CMOS sensor. Same architecture, different medium.",
      descZh: "玻璃镜头、机械光圈、CCD / CMOS 传感器。同样的架构，不同的载体。",
    },
  },
  {
    invariantEn: "Map the surrounding environment in the absence of light by emitting a pulse and timing its echo.",
    invariantZh: "在没有光的情况下，靠发射脉冲并测量回声时间，来给周围环境作图。",
    bio: {
      en: "Echolocation",
      zh: "回声定位",
      descEn: "Bats emit ultrasonic chirps; whales emit clicks through a fatty melon; brain back-computes distance and shape.",
      descZh: "蝙蝠发出超声啁啾；齿鲸通过额隆发出咔哒声；大脑反向解出距离与形状。",
    },
    eng: {
      en: "Sonar / radar",
      zh: "声呐 / 雷达",
      descEn: "Ping out, receive echo, compute range and bearing. Discovered independently of any biology lecture in the 1900s.",
      descZh: "发出脉冲、接收回声、计算距离与方位。20 世纪初被独立地、与任何生物学课无关地发明出来。",
    },
  },
  {
    invariantEn: "A unit that integrates many weighted inputs and decides whether to fire a signal forward.",
    invariantZh: "一个把许多带权输入叠加起来、再决定是否向前发出信号的单元。",
    bio: {
      en: "Biological neuron",
      zh: "生物神经元",
      descEn: "Dendrites collect weighted synaptic inputs. Soma sums them. Above threshold, the axon fires.",
      descZh: "树突收集带权突触输入；胞体相加；超过阈值时，轴突发放冲动。",
    },
    eng: {
      en: "Artificial neuron",
      zh: "人工神经元",
      descEn: "Inputs ×ᵢ, weights wᵢ, sum, nonlinearity (ReLU/sigmoid), output. Designed in the 1940s without trying to copy biology.",
      descZh: "输入 xᵢ、权重 wᵢ、求和、非线性激活（ReLU/sigmoid），输出。1940 年代设计时并未刻意模仿生物。",
    },
  },
  {
    invariantEn: "Distinguish self from non-self at a population level. Eliminate the non-self, remember it.",
    invariantZh: "在群体层面区分「自我」与「非我」，清除非我，并把它记住。",
    bio: {
      en: "Adaptive immune system",
      zh: "适应性免疫系统",
      descEn: "Antibodies recognize foreign patterns. Memory cells persist after the first encounter. False-positive autoimmunity is the cost.",
      descZh: "抗体识别外源模式。初次接触后留下记忆细胞。误伤自身造成自体免疫，是其代价。",
    },
    eng: {
      en: "Cybersecurity / intrusion detection",
      zh: "网络安全 / 入侵检测",
      descEn: "Signature databases of known threats. Anomaly detection on traffic. Persistent logs as 'memory'. The same architecture in another medium.",
      descZh: "已知威胁的签名库；流量异常检测；持久化日志即「记忆」。同样的架构，另一种载体。",
    },
  },
  {
    invariantEn: "Many simple agents, no central plan, produce coherent group behaviour through local rules.",
    invariantZh: "许多简单个体，没有中央计划，仅靠局部规则便能产生连贯的群体行为。",
    bio: {
      en: "Swarm / colony intelligence",
      zh: "群体 / 巢群智能",
      descEn: "Ant colonies route food via pheromone reinforcement. Bee swarms decide on a new nest by quorum.",
      descZh: "蚁群通过信息素强化找到觅食路径。蜂群通过法定多数决定新巢址。",
    },
    eng: {
      en: "Swarm robotics / distributed systems",
      zh: "蜂群机器人 / 分布式系统",
      descEn: "Many simple bots, local communication only. Consensus protocols (Raft, Paxos) re-invented quorum sensing in code.",
      descZh: "许多简单机器人，仅局部通讯。共识协议（Raft、Paxos）实际上在代码里重新发明了「法定多数感知」。",
    },
  },
  {
    invariantEn: "Cultivate a productive species rather than hunt it. Stabilize calorie supply.",
    invariantZh: "栽培一个有产能的物种，而不是去打猎追捕。让卡路里供给变得稳定。",
    bio: {
      en: "Non-human agriculture",
      zh: "非人类的农业",
      descEn: "Leaf-cutter ants farm fungi (~60 MYA). Termites do too, independently. Damselfish farm algae lawns.",
      descZh: "切叶蚁约六千万年前开始栽培真菌。白蚁独立做了同样的事。雀鲷栽培藻类草坪。",
    },
    eng: {
      en: "Human agriculture",
      zh: "人类农业",
      descEn: "Domesticated wheat, rice, maize. Independently invented in 7+ regions by 12,000 years ago. Latecomer to the strategy.",
      descZh: "驯化的小麦、水稻、玉米。一万二千年前在七个以上地区各自独立发明出来。在这条策略上人类是迟到者。",
    },
  },
  {
    invariantEn: "A self-replicating instruction set encoded in a linear sequence, executed by a universal interpreter.",
    invariantZh: "一份能自我复制的指令集，编在一段线性序列里，由一个通用解释器执行。",
    bio: {
      en: "DNA / ribosome",
      zh: "DNA / 核糖体",
      descEn: "Four-letter sequence; ribosome reads triplets and assembles polymers. Single origin, copied across all life.",
      descZh: "四字母序列；核糖体读取三联码并合成聚合物。起源一次，被所有生命共享复制。",
    },
    eng: {
      en: "Source code / interpreter",
      zh: "源代码 / 解释器",
      descEn: "Symbol sequence; interpreter reads tokens and produces behaviour. Designed without biological inspiration. Same invariant.",
      descZh: "符号序列；解释器读取词元并产生行为。设计时与生物学无关。底层不变量却完全相同。",
    },
  },
  {
    invariantEn: "A shared belief, ritual, and identity binds large groups of unrelated individuals into cooperation.",
    invariantZh: "一套共享的信念、仪式与身份，把许多没有亲缘的个体绑成可合作的大群。",
    bio: {
      en: "Religion (across human cultures)",
      zh: "宗教（多个独立人类文化）",
      descEn: "Independently arose in every continent, every era. Common features: founding narrative, ritual practice, in/out group identity.",
      descZh: "在每一块大洲、每一个时代独立兴起。共同特征：起源叙事、仪式行为、内外群体身份。",
    },
    eng: {
      en: "Modern brand & ideology",
      zh: "现代品牌与意识形态",
      descEn: "Founding myth (the founders), ritual practice (annual keynote), in-group identity (Apple users vs. PC users). The same software runs on different hardware.",
      descZh: "起源神话（创始人）、仪式行为（一年一次的发布会）、内群体身份（苹果用户 vs. PC 用户）。同一套软件，跑在不同硬件上。",
    },
  },
];

export default function CrossdomainPage() {
  const { tr, lang } = useC();

  return (
    <main className="container-c py-12 md:py-16">
      <header className="mb-16 max-w-3xl animate-slow-in">
        <div className="eyebrow mb-3">{tr("crossEyebrow")}</div>
        <h1 className="display-1 mb-5">{tr("crossTitle")}</h1>
        <p className="lede max-w-2xl">{tr("crossSubtitle")}</p>
      </header>

      <div className="space-y-20">
        {PAIRS.map((p, i) => (
          <article key={i}>
            <div className="mb-6 flex items-baseline gap-4">
              <span className="font-mono text-xs tracking-[0.2em] text-amber">{String(i + 1).padStart(2, "0")}</span>
              <div className="eyebrow text-amber">{tr("crossInvariant")}</div>
            </div>
            <p className="lede mb-10 max-w-3xl">{lang === "zh" ? p.invariantZh : p.invariantEn}</p>

            <div className="grid gap-px bg-smoke/40 md:grid-cols-2">
              <div className="bg-ink p-8">
                <div className="eyebrow mb-2 text-lichen">{tr("crossBio")}</div>
                <h3 className="display-3 mb-3">{lang === "zh" ? p.bio.zh : p.bio.en}</h3>
                <p className="prose-body">{lang === "zh" ? p.bio.descZh : p.bio.descEn}</p>
              </div>
              <div className="bg-ink p-8">
                <div className="eyebrow mb-2 text-amber">{tr("crossEng")}</div>
                <h3 className="display-3 mb-3">{lang === "zh" ? p.eng.zh : p.eng.en}</h3>
                <p className="prose-body">{lang === "zh" ? p.eng.descZh : p.eng.descEn}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
