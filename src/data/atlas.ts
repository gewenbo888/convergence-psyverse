// Convergence Atlas: 14 traits with independent origins.
// MYA = millions of years ago. Numbers are best-current-estimate.

export interface Lineage {
  en: string;
  zh: string;
  sciNameEn?: string;
  sciNameZh?: string;
  mya: string;
  envEn: string;
  envZh: string;
  noteEn: string;
  noteZh: string;
}

export interface Trait {
  id: string;
  en: string;
  zh: string;
  sharedEn: string;
  sharedZh: string;
  mechanismEn: string;
  mechanismZh: string;
  lineages: Lineage[];
}

export const TRAITS: Trait[] = [
  {
    id: "camera-eye",
    en: "Camera-type eye",
    zh: "相机式眼睛",
    sharedEn: "Form a focused image of a photic environment, in real time, with limited skull volume.",
    sharedZh: "在有光的环境里实时成像，且要塞进有限的颅腔体积里。",
    mechanismEn: "A spherical chamber with a transparent lens, an iris, and a sensor surface (retina). Selection arrives at a near-identical optical layout regardless of substrate.",
    mechanismZh: "球形腔体，加一只透明晶状体、一圈虹膜、一面感光内壁（视网膜）。无论是哪种身体载体，最终被选择推到的，是几乎一致的光学布局。",
    lineages: [
      { en: "Vertebrates", zh: "脊椎动物", sciNameEn: "Vertebrata", sciNameZh: "脊椎动物门", mya: "~530 MYA", envEn: "Open marine, then everywhere", envZh: "先是开阔海域，后来到处都是", noteEn: "Inverted retina; blind spot.", noteZh: "倒置视网膜；存在盲点。" },
      { en: "Cephalopod molluscs (octopus, squid)", zh: "头足类（章鱼、乌贼）", sciNameEn: "Cephalopoda", sciNameZh: "头足纲", mya: "~480 MYA", envEn: "Marine, mid-water predators", envZh: "海洋中层捕食者", noteEn: "Non-inverted retina; no blind spot. The same problem solved more cleanly.", noteZh: "正置视网膜；没有盲点。同一道题，解得更干净。" },
      { en: "Box jellyfish", zh: "立方水母", sciNameEn: "Cubozoa", sciNameZh: "立方水母纲", mya: "~500 MYA", envEn: "Tropical shallows", envZh: "热带浅海", noteEn: "24 eyes total. Some image-forming despite no central brain.", noteZh: "总共 24 只眼。在没有中枢脑的情况下，居然有几只能成像。" },
      { en: "Spiders (some)", zh: "部分蜘蛛", sciNameEn: "Salticidae and others", sciNameZh: "跳蛛科等", mya: "~150 MYA", envEn: "Diurnal hunters", envZh: "白昼捕食者", noteEn: "Jumping spider eyes form a true focused image with retinal scanning.", noteZh: "跳蛛的眼睛能成清晰像，并通过视网膜移动来扫描。" },
      { en: "Annelid worms (Nereididae)", zh: "环节动物（沙蚕等）", sciNameEn: "Polychaeta", sciNameZh: "多毛纲", mya: "~400 MYA", envEn: "Marine sediments", envZh: "海底沉积层", noteEn: "Independently evolved a small but image-forming chambered eye.", noteZh: "独立演化出虽小但能成像的腔室眼。" },
    ],
  },
  {
    id: "powered-flight",
    en: "Powered flight",
    zh: "动力飞行",
    sharedEn: "Generate enough lift, thrust, and control to remain aloft against gravity, using metabolic energy.",
    sharedZh: "用代谢能量产生足够的升力、推力和控制，从而抵抗重力悬于空中。",
    mechanismEn: "Lightweight structural elements + an airfoil that produces both lift and thrust. Each lineage built it from whatever skeletal substrate it had on hand.",
    mechanismZh: "轻质骨架，加一只能同时产生升力和推力的翼面。每一支系都是用手头现有的骨骼底子，把它造出来的。",
    lineages: [
      { en: "Insects", zh: "昆虫", sciNameEn: "Insecta (Pterygota)", sciNameZh: "有翅亚纲", mya: "~410 MYA", envEn: "Terrestrial, then everywhere", envZh: "陆地起家，扩散至各处", noteEn: "First. Wings from outgrowths of the dorsal cuticle.", noteZh: "最早一次。翅源自背侧角质层的延伸。" },
      { en: "Pterosaurs", zh: "翼龙", sciNameEn: "Pterosauria", sciNameZh: "翼龙目", mya: "~228 MYA", envEn: "Coastal and inland skies", envZh: "海岸与内陆上空", noteEn: "Membrane wing supported by a single elongated 4th finger.", noteZh: "翼膜由单根延长的第四指支撑。" },
      { en: "Birds", zh: "鸟类", sciNameEn: "Aves", sciNameZh: "鸟纲", mya: "~150 MYA", envEn: "Forest canopy origin", envZh: "起源于林冠层", noteEn: "Feather-based wing. Co-opted from theropod insulation.", noteZh: "以羽毛为底的翼。从兽脚类用作保温的羽毛改造而来。" },
      { en: "Bats", zh: "蝙蝠", sciNameEn: "Chiroptera", sciNameZh: "翼手目", mya: "~52 MYA", envEn: "Nocturnal forests", envZh: "夜间森林", noteEn: "Membrane wing supported by all four elongated fingers.", noteZh: "翼膜由四根延长的指骨共同支撑。" },
    ],
  },
  {
    id: "echolocation",
    en: "Echolocation",
    zh: "回声定位",
    sharedEn: "Build a spatial map of the immediate environment in the absence of visible light.",
    sharedZh: "在没有可见光的情况下，构建出周围环境的空间地图。",
    mechanismEn: "Emit a high-frequency pulse, time the echo, infer distance and shape. Independently invented in any lineage that hunts in the dark.",
    mechanismZh: "发出一束高频脉冲，记下回声时间，推测距离与形状。任何在黑暗中捕食的支系，几乎都会独立发明它。",
    lineages: [
      { en: "Microbats", zh: "小蝙蝠", sciNameEn: "Microchiroptera", sciNameZh: "小蝙蝠亚目", mya: "~50 MYA", envEn: "Nocturnal aerial", envZh: "夜空飞行", noteEn: "Up to 200 kHz. Some species jam each other's calls.", noteZh: "最高可达 200 千赫。有些物种之间会互相干扰彼此的回声。" },
      { en: "Toothed whales", zh: "齿鲸", sciNameEn: "Odontoceti", sciNameZh: "齿鲸亚目", mya: "~30 MYA", envEn: "Open and turbid water", envZh: "开阔与浑浊海域", noteEn: "Beam focused through a fatty 'melon' organ.", noteZh: "声束通过头部脂肪「额隆」聚焦发出。" },
      { en: "Oilbird", zh: "油鸱", sciNameEn: "Steatornis caripensis", sciNameZh: "油鸱", mya: "Recent", envEn: "Cave roosting, fruit foraging", envZh: "栖于洞穴，采食果实", noteEn: "Audible-range clicks for cave navigation only.", noteZh: "可闻范围的咔哒声，仅用于洞穴内导航。" },
      { en: "Cave swiftlets", zh: "金丝燕", sciNameEn: "Aerodramus spp.", sciNameZh: "金丝燕属", mya: "Recent", envEn: "Tropical caves", envZh: "热带洞穴", noteEn: "Independently from oilbirds. Crude but enough to nest.", noteZh: "与油鸱完全独立。粗糙但足以筑巢。" },
      { en: "Some shrews and tenrecs", zh: "部分鼩鼱与马岛猬", sciNameEn: "Soricidae, Tenrecidae", sciNameZh: "鼩鼱科、马岛猬科", mya: "Recent", envEn: "Leaf litter", envZh: "落叶层", noteEn: "Low-amplitude clicks for short-range obstacle sense.", noteZh: "弱声咔哒声，用于近距离避障。" },
    ],
  },
  {
    id: "venom",
    en: "Venom",
    zh: "毒液",
    sharedEn: "Subdue or deter prey/predators with a delivered chemical payload, without expending body mass.",
    sharedZh: "用一剂可投递的化学荷载制服或威慑猎物/天敌，且不用大量消耗自身体量。",
    mechanismEn: "A specialized gland + a delivery structure (fang, sting, spine, beak). The chemistries differ; the architecture recurs.",
    mechanismZh: "一个专门的腺体，加一套投递结构（毒牙、毒刺、毒棘、毒喙）。化学成分各异，但建筑结构反复出现。",
    lineages: [
      { en: "Snakes (advanced)", zh: "进化型蛇类", sciNameEn: "Caenophidia", sciNameZh: "新蛇下目", mya: "~60 MYA", envEn: "Terrestrial / aquatic", envZh: "陆地与水生", noteEn: "Front- and rear-fanged systems independent.", noteZh: "前位毒牙与后位毒牙系统亦各自独立演化。" },
      { en: "Cone snails", zh: "芋螺", sciNameEn: "Conidae", sciNameZh: "芋螺科", mya: "~55 MYA", envEn: "Coral reefs", envZh: "珊瑚礁", noteEn: "Harpoon-style hollow tooth firing peptide cocktail.", noteZh: "鱼叉式中空齿，发射多肽混合物。" },
      { en: "Cnidarians", zh: "刺胞动物", sciNameEn: "Cnidaria", sciNameZh: "刺胞动物门", mya: "~600 MYA", envEn: "Marine", envZh: "海洋", noteEn: "Nematocysts: subcellular harpoons.", noteZh: "刺细胞：亚细胞级的微型鱼叉。" },
      { en: "Spiders & scorpions", zh: "蜘蛛与蝎子", sciNameEn: "Arachnida", sciNameZh: "蛛形纲", mya: "~400 MYA", envEn: "Terrestrial", envZh: "陆地", noteEn: "Independent gland systems; chelicerate vs metasomal sting.", noteZh: "腺体系统各自独立；螯肢式与尾刺式不同。" },
      { en: "Platypus, slow loris (mammals)", zh: "鸭嘴兽、懒猴（哺乳动物）", sciNameEn: "Ornithorhynchus, Nycticebus", sciNameZh: "鸭嘴兽属、懒猴属", mya: "Recent", envEn: "Aquatic / arboreal", envZh: "水生 / 树栖", noteEn: "Rare in mammals; independent acquisitions.", noteZh: "哺乳动物中罕见；二者亦各自独立取得。" },
      { en: "Stinging hymenopterans", zh: "膜翅目（蜂蚁）", sciNameEn: "Hymenoptera", sciNameZh: "膜翅目", mya: "~150 MYA", envEn: "Terrestrial", envZh: "陆地", noteEn: "Modified ovipositor became a sting.", noteZh: "由产卵器改造而成的毒刺。" },
    ],
  },
  {
    id: "streamlined-aquatic",
    en: "Streamlined fast aquatic body plan",
    zh: "流线型快速水生体型",
    sharedEn: "Move fast through water against drag, while breathing air or extracting oxygen.",
    sharedZh: "在水中高速运动、对抗阻力，同时还要呼吸空气或从水中获取氧气。",
    mechanismEn: "A fusiform (torpedo) body, lateral compression, a fluked or finned tail, reduced limbs. Rebuilt from very different starting body plans.",
    mechanismZh: "纺锤形（鱼雷形）身体、侧扁、尾鳍带蹼或带鳍、四肢退化。从很不同的起点身体，被反复重建出来。",
    lineages: [
      { en: "Sharks", zh: "鲨鱼", sciNameEn: "Selachimorpha", sciNameZh: "板鳃亚纲", mya: "~400 MYA", envEn: "Marine", envZh: "海洋", noteEn: "Cartilage-based prototype. Vertical tail.", noteZh: "软骨支撑的原型。尾鳍纵向。" },
      { en: "Tuna and billfish", zh: "金枪鱼与旗鱼", sciNameEn: "Scombridae, Istiophoridae", sciNameZh: "鲭科、旗鱼科", mya: "~50 MYA", envEn: "Pelagic", envZh: "远洋", noteEn: "Bony version of the same shape. Endothermic muscle.", noteZh: "硬骨版本的同种体型。具内温性肌肉。" },
      { en: "Ichthyosaurs", zh: "鱼龙", sciNameEn: "Ichthyosauria", sciNameZh: "鱼龙目", mya: "~250–90 MYA", envEn: "Marine reptile, extinct", envZh: "海生爬行动物，已灭绝", noteEn: "Reptilian. Looked startlingly like a dolphin.", noteZh: "爬行动物起家，外形与海豚惊人地相似。" },
      { en: "Dolphins and porpoises", zh: "海豚与鼠海豚", sciNameEn: "Delphinidae, Phocoenidae", sciNameZh: "海豚科、鼠海豚科", mya: "~30 MYA", envEn: "Marine mammal", envZh: "海洋哺乳类", noteEn: "Mammalian. Tail flexes vertically — give-away of land ancestry.", noteZh: "哺乳类。尾鳍上下摆动，仍透露其陆地祖先的痕迹。" },
      { en: "Penguins", zh: "企鹅", sciNameEn: "Sphenisciformes", sciNameZh: "企鹅目", mya: "~60 MYA", envEn: "Cold marine", envZh: "寒冷海域", noteEn: "Re-purposed wings as flippers. Same hydrodynamic answer.", noteZh: "翅膀被改造为鳍状肢。同一份水动力答案。" },
    ],
  },
  {
    id: "eusociality",
    en: "Eusociality (caste-based superorganism)",
    zh: "真社会性（分工形成的超个体）",
    sharedEn: "Suppress individual reproduction to amplify the reproductive success of a single related queen, producing a colony that out-competes solitary peers.",
    sharedZh: "压抑个体生殖，把所有生育力集中到一只有亲缘关系的蜂王/蚁后身上，最终形成的群体能压倒同等条件下的单飞个体。",
    mechanismEn: "Reproductive division of labour, overlapping generations, cooperative brood care. Independently arrived at across very distant lineages.",
    mechanismZh: "生殖分工、世代重叠、合作哺育。在亲缘极远的支系中各自独立到达。",
    lineages: [
      { en: "Ants", zh: "蚂蚁", sciNameEn: "Formicidae", sciNameZh: "蚁科", mya: "~140 MYA", envEn: "Terrestrial, almost everywhere", envZh: "陆地，几乎无处不在", noteEn: "From wasp ancestor.", noteZh: "由黄蜂祖先演化而来。" },
      { en: "Honeybees", zh: "蜜蜂", sciNameEn: "Apini", sciNameZh: "蜜蜂族", mya: "~80 MYA", envEn: "Flowering ecosystems", envZh: "开花生态系统", noteEn: "Independent of ants, despite both being hymenopterans.", noteZh: "尽管同为膜翅目，与蚁仍是各自独立达到此状态。" },
      { en: "Termites", zh: "白蚁", sciNameEn: "Isoptera", sciNameZh: "等翅目", mya: "~150 MYA", envEn: "Wood, soil", envZh: "木材、土壤", noteEn: "From cockroach ancestor. Completely independent of hymenoptera.", noteZh: "由蜚蠊祖先演化而来。与膜翅目完全独立。" },
      { en: "Naked mole-rat (mammal)", zh: "裸鼹鼠（哺乳动物）", sciNameEn: "Heterocephalus glaber", sciNameZh: "裸鼹鼠", mya: "~30 MYA", envEn: "African desert burrows", envZh: "非洲沙漠地洞", noteEn: "Mammalian eusociality. Single breeding queen.", noteZh: "哺乳类的真社会性。每群只有一只生育雌性。" },
      { en: "Some shrimps", zh: "部分鼓虾", sciNameEn: "Synalpheus regalis", sciNameZh: "皇冠鼓虾", mya: "Recent", envEn: "Caribbean sponges", envZh: "加勒比海绵中", noteEn: "Eusocial colonies inside sea sponges.", noteZh: "在海绵内部形成真社会性群体。" },
    ],
  },
  {
    id: "viviparity",
    en: "Live birth (viviparity)",
    zh: "胎生",
    sharedEn: "Retain offspring inside the mother's body during development, raising survival in environments where eggs are exposed.",
    sharedZh: "把后代保留在母体内发育，从而在卵容易受害的环境里提高幼体存活率。",
    mechanismEn: "Internal gestation. Independently evolved in over a hundred separate vertebrate lineages.",
    mechanismZh: "体内孕育。在脊椎动物中独立演化过一百多次。",
    lineages: [
      { en: "Placental mammals", zh: "有胎盘哺乳动物", sciNameEn: "Eutheria", sciNameZh: "真兽下纲", mya: "~125 MYA", envEn: "Most terrestrial", envZh: "多数陆地环境", noteEn: "Most elaborate placenta.", noteZh: "胎盘结构最为精巧。" },
      { en: "Marsupials", zh: "有袋类", sciNameEn: "Marsupialia", sciNameZh: "有袋目", mya: "~125 MYA", envEn: "Terrestrial", envZh: "陆地", noteEn: "Brief in-utero phase, then pouch.", noteZh: "在子宫内发育时间短，之后转入育儿袋。" },
      { en: "Many sharks", zh: "许多鲨鱼", sciNameEn: "various Selachimorpha", sciNameZh: "多种板鳃类", mya: "~300 MYA", envEn: "Marine", envZh: "海洋", noteEn: "Some species evolved a placenta entirely independently.", noteZh: "部分物种完全独立地演化出胎盘。" },
      { en: "Some lizards", zh: "部分蜥蜴", sciNameEn: "various Squamata", sciNameZh: "多种有鳞目", mya: "Multiple, recent", envEn: "Cold montane environments", envZh: "高寒山地环境", noteEn: "Repeatedly evolved in cold-adapted populations.", noteZh: "在适应寒冷的种群里反复出现。" },
      { en: "Some fish (e.g. guppies, sea horses)", zh: "部分鱼类（孔雀鱼、海马等）", sciNameEn: "various", sciNameZh: "多类", mya: "Multiple", envEn: "Tropical waters", envZh: "热带水域", noteEn: "Sea horses: male brood pouch, an inverted convergence.", noteZh: "海马由雄鱼孵育，是一种「反向」的趋同。" },
    ],
  },
  {
    id: "carnivorous-plant",
    en: "Carnivorous plants",
    zh: "食虫植物",
    sharedEn: "Supplement nitrogen-poor soil by trapping and digesting animal protein.",
    sharedZh: "在贫氮土壤里，靠捕食并消化动物蛋白来补足养分。",
    mechanismEn: "A trap (snap, pitfall, flypaper, suction). Digestive enzymes. Independently invented at least nine times in flowering plants.",
    mechanismZh: "一个陷阱（捕夹、陷阱、粘黏、吸吮）。消化酶。被花植物独立发明过至少九次。",
    lineages: [
      { en: "Venus flytrap", zh: "捕蝇草", sciNameEn: "Dionaea muscipula", sciNameZh: "捕蝇草", mya: "Recent", envEn: "Bogs of the Carolinas", envZh: "卡罗来纳沼泽", noteEn: "Snap trap. ~100 ms closure.", noteZh: "捕夹陷阱。约 100 毫秒闭合。" },
      { en: "Pitcher plants (Old World)", zh: "猪笼草（旧世界）", sciNameEn: "Nepenthes", sciNameZh: "猪笼草属", mya: "Recent", envEn: "Tropical Asia", envZh: "热带亚洲", noteEn: "Pitfall.", noteZh: "陷阱式。" },
      { en: "Pitcher plants (New World)", zh: "瓶子草（新世界）", sciNameEn: "Sarracenia", sciNameZh: "瓶子草属", mya: "Recent", envEn: "North American bogs", envZh: "北美沼泽", noteEn: "Independent pitfall convergence.", noteZh: "与上者独立发生的陷阱式趋同。" },
      { en: "Sundews", zh: "茅膏菜", sciNameEn: "Drosera", sciNameZh: "茅膏菜属", mya: "Recent", envEn: "Boggy soils worldwide", envZh: "世界各地沼泽土", noteEn: "Sticky tentacles.", noteZh: "黏液触毛。" },
      { en: "Bladderworts", zh: "狸藻", sciNameEn: "Utricularia", sciNameZh: "狸藻属", mya: "Recent", envEn: "Freshwater & wet soils", envZh: "淡水与湿土", noteEn: "Suction trap. Fastest movement in plant kingdom.", noteZh: "吸吮式陷阱。是植物界速度最快的运动。" },
    ],
  },
  {
    id: "endothermy",
    en: "Endothermy (warm-blooded metabolism)",
    zh: "内温性（温血）",
    sharedEn: "Maintain a constant body temperature higher than ambient, regardless of environment, paying for it with high food intake.",
    sharedZh: "无论外界温度如何，都把体温恒定地维持在比环境更高的水平——代价是高食量。",
    mechanismEn: "High mitochondrial density + insulation + behavioural regulation. Independently in birds and mammals — and partially in some fish and insects.",
    mechanismZh: "高线粒体密度 + 保温层 + 行为调节。在鸟与哺乳动物中各自独立——在部分鱼类与昆虫中亦部分实现。",
    lineages: [
      { en: "Mammals", zh: "哺乳动物", sciNameEn: "Mammalia", sciNameZh: "哺乳纲", mya: "~250 MYA", envEn: "Multiple climates", envZh: "多种气候", noteEn: "Hair as insulation.", noteZh: "以毛发作为保温层。" },
      { en: "Birds", zh: "鸟类", sciNameEn: "Aves", sciNameZh: "鸟纲", mya: "~150 MYA", envEn: "Multiple climates", envZh: "多种气候", noteEn: "Feathers as insulation. Independent from mammals.", noteZh: "以羽毛作为保温层。与哺乳类独立达成。" },
      { en: "Tuna and billfish", zh: "金枪鱼与旗鱼", sciNameEn: "Scombridae", sciNameZh: "鲭科", mya: "Recent", envEn: "Pelagic predators", envZh: "远洋捕食者", noteEn: "Regional endothermy of swimming muscles only.", noteZh: "局部内温——仅游泳肌群保持高温。" },
      { en: "Bumblebees", zh: "熊蜂", sciNameEn: "Bombus", sciNameZh: "熊蜂属", mya: "Recent", envEn: "Cool montane meadows", envZh: "高寒草甸", noteEn: "Pre-flight muscle warming.", noteZh: "起飞前先振动加热飞行肌群。" },
      { en: "Mako and great white sharks", zh: "鲭鲨与大白鲨", sciNameEn: "Lamnidae", sciNameZh: "鼠鲨科", mya: "Recent", envEn: "Cold pelagic", envZh: "寒冷远洋", noteEn: "Counter-current heat exchanger in the body core.", noteZh: "体核内部装有逆流式热交换器。" },
    ],
  },
  {
    id: "agriculture-animal",
    en: "Agriculture (by non-humans)",
    zh: "农业（非人类的）",
    sharedEn: "Cultivate, feed, and harvest a domesticated species — without language, without intent, but with reliable inheritance of the practice.",
    sharedZh: "栽培、喂养并收获被驯化的物种——没有语言、没有显式意图，但能稳定地把这套行为传递下去。",
    mechanismEn: "A symbiosis where one species deliberately maintains a population of another for harvest. Looks human until you notice it predates us by 60 million years.",
    mechanismZh: "一种共生：一物种刻意维持另一物种的种群以备收获。看上去是人类专利，但其实在我们之前六千万年就已经存在。",
    lineages: [
      { en: "Leaf-cutter ants (fungus)", zh: "切叶蚁（栽培真菌）", sciNameEn: "Atta, Acromyrmex", sciNameZh: "美洲切叶蚁属等", mya: "~60 MYA", envEn: "Neotropical forests", envZh: "新热带森林", noteEn: "Cultivate a single fungus species. The ants and the fungus are now obligate partners.", noteZh: "只栽培单一真菌物种。蚁与菌如今互为不可或缺的伙伴。" },
      { en: "Termites (fungus)", zh: "白蚁（栽培真菌）", sciNameEn: "Macrotermitinae", sciNameZh: "大白蚁亚科", mya: "~30 MYA", envEn: "African / Asian savannas", envZh: "非洲与亚洲热带草原", noteEn: "Independent cultivation of fungus combs.", noteZh: "独立栽培菌圃。" },
      { en: "Ambrosia beetles (fungus)", zh: "食菌小蠹（栽培真菌）", sciNameEn: "Scolytinae", sciNameZh: "小蠹亚科", mya: "~50 MYA", envEn: "Wood interiors", envZh: "树木木质部", noteEn: "Carry fungus in specialized pouches.", noteZh: "在专门的孔囊中携带真菌。" },
      { en: "Damselfish (algae)", zh: "雀鲷（栽培藻类）", sciNameEn: "Stegastes", sciNameZh: "豆娘鱼属", mya: "Recent", envEn: "Coral reefs", envZh: "珊瑚礁", noteEn: "Defends a 'lawn' of preferred algae from grazers.", noteZh: "守护一片自己偏爱的藻类「草坪」，驱赶啃食者。" },
      { en: "Humans", zh: "人类", sciNameEn: "Homo sapiens", sciNameZh: "智人", mya: "~12 KYA", envEn: "Fertile crescent and others", envZh: "新月沃地等地", noteEn: "Latecomer to a strategy already discovered four times.", noteZh: "对一项已被独立发明四次的策略，人类是迟到者。" },
    ],
  },
  {
    id: "leaf-mimicry",
    en: "Leaf mimicry",
    zh: "拟叶",
    sharedEn: "Be visually indistinguishable from a leaf, both to predators and to image-classifying minds.",
    sharedZh: "从视觉上无法与一片叶子区分——无论对捕食者还是对会做图像分类的心智都成立。",
    mechanismEn: "Leaf-vein patterning, asymmetric brown patches resembling decay, pose-holding behaviour. Independently arrived at across very different body plans.",
    mechanismZh: "叶脉图案，仿腐烂的不对称褐斑，配合保持静止的姿势行为。在差别很大的身体构造上反复出现。",
    lineages: [
      { en: "Leaf insects", zh: "叶䗛", sciNameEn: "Phylliidae", sciNameZh: "叶䗛科", mya: "~50 MYA", envEn: "Tropical forests", envZh: "热带森林", noteEn: "Body itself shaped like a leaf.", noteZh: "身体本身就长成一片叶子。" },
      { en: "Dead-leaf butterflies", zh: "枯叶蛱蝶", sciNameEn: "Kallima", sciNameZh: "枯叶蛱蝶属", mya: "Recent", envEn: "Asian forests", envZh: "亚洲森林", noteEn: "Underwing only — flight side is brilliant.", noteZh: "仅翅腹拟态——飞行面则是艳丽的。" },
      { en: "Leaffish (fish)", zh: "叶形鱼", sciNameEn: "Monocirrhus polyacanthus", sciNameZh: "南美叶鱼", mya: "Recent", envEn: "Slow tropical rivers", envZh: "热带缓流", noteEn: "Drifts with current; rests on its side as a fallen leaf.", noteZh: "随水漂流，侧躺如同落叶。" },
      { en: "Leaf-tailed geckos", zh: "叶尾壁虎", sciNameEn: "Uroplatus", sciNameZh: "叶尾守宫属", mya: "Recent", envEn: "Madagascar forests", envZh: "马达加斯加森林", noteEn: "Tail and body fringes mimic decay.", noteZh: "尾部与体侧边缘都模拟枯腐叶片。" },
    ],
  },
  {
    id: "tool-use",
    en: "Tool use",
    zh: "使用工具",
    sharedEn: "Modify or wield an external object to extend the body's reach, force, or sensory range.",
    sharedZh: "修改或使用一件外物，以延伸身体的触及、力量或感知范围。",
    mechanismEn: "A causal model of the world good enough to predict that an object can be a means to an end. Recurs in any sufficiently flexible cognitive architecture.",
    mechanismZh: "对世界足够好的因果模型——能够预测「某个物体可以作为达成目的的手段」。在任何足够灵活的认知架构中都会反复出现。",
    lineages: [
      { en: "Humans", zh: "人类", sciNameEn: "Homo", sciNameZh: "人属", mya: "~3.3 MYA", envEn: "Africa, then global", envZh: "非洲起家，扩散全球", noteEn: "Stone tools predate genus Homo.", noteZh: "石器的出现甚至早于人属本身。" },
      { en: "Chimpanzees", zh: "黑猩猩", sciNameEn: "Pan troglodytes", sciNameZh: "黑猩猩", mya: "Recent", envEn: "African forests", envZh: "非洲森林", noteEn: "Termite-fishing sticks, hammer-stones, leaf sponges.", noteZh: "钓白蚁的细枝、敲坚果的石锤、叶子做的海绵。" },
      { en: "New Caledonian crows", zh: "新喀里多尼亚乌鸦", sciNameEn: "Corvus moneduloides", sciNameZh: "新喀鸦", mya: "Recent", envEn: "Pacific island", envZh: "太平洋岛屿", noteEn: "Manufactures hooked tools from twigs.", noteZh: "能从枝条上加工出带钩的工具。" },
      { en: "Dolphins", zh: "海豚", sciNameEn: "Tursiops", sciNameZh: "宽吻海豚属", mya: "Recent", envEn: "Australian shallows", envZh: "澳洲浅海", noteEn: "Sponging: wear a sponge over the rostrum to forage.", noteZh: "「海绵采食」——把海绵套在吻部用来翻找食物。" },
      { en: "Octopuses", zh: "章鱼", sciNameEn: "Amphioctopus marginatus", sciNameZh: "条纹蛸", mya: "Recent", envEn: "Indo-Pacific shallows", envZh: "印度-太平洋浅海", noteEn: "Carry coconut shell halves as portable shelters.", noteZh: "随身携带椰壳两半，作为可移动的庇护所。" },
    ],
  },
  {
    id: "photosynthesis",
    en: "Photosynthesis",
    zh: "光合作用",
    sharedEn: "Convert photons into chemical energy in a way that supports an entire biosphere.",
    sharedZh: "把光子转换成化学能，且这种转化能够支撑整个生物圈。",
    mechanismEn: "A single origin in cyanobacteria — then transferred sideways into all green life by endosymbiosis. The exception that proves the rule: hard convergence is the norm; this kind of one-shot lottery is rare.",
    mechanismZh: "在蓝细菌中只起源过一次——然后通过内共生横向传给了所有绿色生命。这是「证明规则的例外」：通常深度趋同才是常态，像这样一次中奖的事很少见。",
    lineages: [
      { en: "Cyanobacteria", zh: "蓝细菌", sciNameEn: "Cyanobacteria", sciNameZh: "蓝细菌门", mya: "~3500 MYA", envEn: "Shallow seas", envZh: "浅海", noteEn: "The original event. Created the oxygen atmosphere.", noteZh: "最初的那一次。它造出了氧气大气。" },
      { en: "All plants and algae", zh: "全部植物与藻类", sciNameEn: "Archaeplastida", sciNameZh: "原始色素体生物", mya: "~1500 MYA", envEn: "Aquatic, then terrestrial", envZh: "先水生后陆生", noteEn: "Acquired by endosymbiosis, not independent invention.", noteZh: "通过内共生获得，并非独立发明。" },
    ],
  },
  {
    id: "domesticated",
    en: "Self-domestication",
    zh: "自我驯化",
    sharedEn: "A species shifts toward reduced aggression, neoteny, and greater social tolerance — without an external domesticator.",
    sharedZh: "在没有外部驯化者的情况下，一个物种自发向「攻击性下降、幼态延续、社会容忍度上升」的方向漂移。",
    mechanismEn: "Selection against reactive aggression. Co-occurring traits: smaller faces, juvenile features into adulthood, larger tolerance windows.",
    mechanismZh: "对反应性攻击的选择压力下降。伴随出现：面部缩小、成年仍保有幼体特征、容忍区间变大。",
    lineages: [
      { en: "Bonobos vs chimps", zh: "倭黑猩猩 vs 黑猩猩", sciNameEn: "Pan paniscus", sciNameZh: "倭黑猩猩", mya: "~2 MYA", envEn: "Congo basin south of the river", envZh: "刚果河以南的盆地", noteEn: "Compared to chimps: smaller canines, juvenile face, less aggression.", noteZh: "与黑猩猩相比：犬齿更小、面部更幼态、攻击性更低。" },
      { en: "Modern humans", zh: "现代人", sciNameEn: "Homo sapiens", sciNameZh: "智人", mya: "~0.3 MYA", envEn: "Africa", envZh: "非洲", noteEn: "Compared to archaic Homo: smaller faces, brow ridges, jaws.", noteZh: "与古人类相比：面部更小、眉脊更弱、颌部更轻。" },
      { en: "Domesticated foxes (Belyaev)", zh: "驯化狐（贝利亚耶夫）", sciNameEn: "Vulpes vulpes", sciNameZh: "赤狐", mya: "60 yrs", envEn: "Russian fur farm", envZh: "苏联毛皮农场", noteEn: "Selected only for tameness; everything else came along.", noteZh: "实验只选「温顺」一项；其他全部副带出来。" },
    ],
  },
];
