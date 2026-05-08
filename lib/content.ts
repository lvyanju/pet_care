export type NavLink = {
  href: string;
  label: string;
  isCta?: boolean;
};

export type Metric = {
  value: string;
  description: string;
};

export type Service = {
  icon: string;
  title: string;
  description: string;
  delayClass?: string;
};

export type PricePlan = {
  badge: string;
  title: string;
  description: string;
  price: string;
  unit: string;
  features: string[];
  note: string;
  featured?: boolean;
};

export type Feature = {
  title: string;
  description: string;
};

export type TimelineStep = {
  step: string;
  title: string;
  description: string;
};

export type GalleryItem = {
  src: string;
  alt: string;
  title: string;
  description: string;
  delayClass?: string;
};

export type Review = {
  quote: string;
  author: string;
};

export type ContactItem = {
  label: string;
  value: string;
};

export const navLinks: NavLink[] = [
  { href: "#services", label: "服务项目" },
  { href: "#pricing", label: "套餐价格" },
  { href: "#story", label: "门店亮点" },
  { href: "#reviews", label: "顾客评价" },
  { href: "#contact", label: "立即预约", isCta: true }
];

export const heroMetrics: Metric[] = [
  { value: "6000+", description: "累计服务猫狗家庭，回头客稳定增长" },
  { value: "1 对 1", description: "独立护理流程，减少等待和应激" },
  { value: "98%", description: "顾客好评率，细节清洁和温柔手法是重点" }
];

export const services: Service[] = [
  {
    icon: "🛁",
    title: "基础净护",
    description: "洗澡、吹干、耳部清洁、肛周修整、脚底毛清理，适合日常清洁维护。"
  },
  {
    icon: "🌿",
    title: "草本舒敏",
    description: "针对敏感皮肤和轻微掉屑问题，采用低刺激配方，减轻干痒和异味。",
    delayClass: "delay-1"
  },
  {
    icon: "✨",
    title: "精致造型",
    description: "面部修圆、腿线修整、尾巴层次修饰，拍照更出片，轮廓更精神。",
    delayClass: "delay-2"
  },
  {
    icon: "🐱",
    title: "猫咪安抚洗护",
    description: "轻柔操作、缩短流程、减少环境刺激，让猫咪在更安静的节奏里完成清洁。",
    delayClass: "delay-3"
  }
];

export const pricePlans: PricePlan[] = [
  {
    badge: "轻松净护",
    title: "小型犬 / 短毛猫",
    description: "适合体型较小、日常维护频率较高的毛孩子。",
    price: "¥88",
    unit: "起 / 次",
    features: ["温和清洁与蓬松吹干", "修爪、清耳、脚底护理", "基础香氛留香"],
    note: "推荐周期：2-4 周一次"
  },
  {
    badge: "门店热门",
    title: "中型犬精洗套餐",
    description: "适合大多数家庭犬，兼顾清洁、护理和整体状态提升。",
    price: "¥168",
    unit: "起 / 次",
    features: ["深层洗净与护毛精华", "局部修型与掉毛梳理", "香波分层护理与除味"],
    note: "推荐周期：3-5 周一次",
    featured: true
  },
  {
    badge: "高阶护理",
    title: "长毛犬造型洗护",
    description: "适合需要梳结处理、蓬松感和精修轮廓的长毛宝贝。",
    price: "¥238",
    unit: "起 / 次",
    features: ["梳结拆结与顺毛护理", "精修造型与面部细剪", "高保湿护毛膜"],
    note: "推荐周期：4-6 周一次"
  }
];

export const storyFeatures: Feature[] = [
  {
    title: "犬猫分区",
    description: "降低互相惊扰，猫咪护理区更安静，减少陌生环境带来的紧张感。"
  },
  {
    title: "可视化流程",
    description: "每一步都能沟通确认，必要时会提前说明毛结处理和加项护理原因。"
  },
  {
    title: "护理建档",
    description: "记录肤况、情绪反应、香波偏好和修剪习惯，下次到店更顺手。"
  },
  {
    title: "轻香无压",
    description: "不过度留香，不追求刺鼻“洗衣液感”，以自然清爽和蓬松触感为主。"
  }
];

export const timelineSteps: TimelineStep[] = [
  {
    step: "1",
    title: "到店观察",
    description: "先看毛发、皮肤和情绪，确认今天更适合温和净护还是加强护理。"
  },
  {
    step: "2",
    title: "分步清洁",
    description: "梳理打结部位，再进行两遍洗护和低温吹干，减少拉扯感。"
  },
  {
    step: "3",
    title: "造型收尾",
    description: "修爪、面部清爽线条、脚底和臀部整洁处理，成品更利落耐看。"
  }
];

export const galleryItems: GalleryItem[] = [
  {
    src: "/pets/samoyed-dog.png",
    alt: "洗护后的萨摩耶犬写真",
    title: "萨摩耶犬",
    description: "白毛蓬松、神情放松，适合强调洗后顺毛和门店的温柔护理感。"
  },
  {
    src: "/pets/ragdoll-cat.png",
    alt: "洗护后的布偶猫写真",
    title: "布偶猫",
    description: "长毛质感和蓝眼细节都更能传达精细洗护能力，也照顾到猫咪用户的代入感。",
    delayClass: "delay-1"
  },
  {
    src: "/pets/lop-rabbit.png",
    alt: "护理后的垂耳兔写真",
    title: "垂耳兔",
    description: "补足小宠维度，让页面不只停留在猫狗，也更显得门店服务范围丰富。",
    delayClass: "delay-2"
  }
];

export const reviews: Review[] = [
  {
    quote:
      "“我家比熊以前洗澡总紧张，这家会先陪它熟悉环境，再慢慢开始。洗完毛特别蓬，脸也修得很圆。”",
    author: "豆包妈妈"
  },
  {
    quote:
      "“最喜欢他们会提前说清楚哪里有毛结、为什么要加护理，过程很透明。不是盲目推销，服务也细。”",
    author: "Lucky 主人"
  },
  {
    quote:
      "“猫咪居然没有应激到炸毛，出来还是软软香香的。接走时店员也会提醒回家后怎么照顾，体验很好。”",
    author: "奶芙家长"
  }
];

export const contactItems: ContactItem[] = [
  { label: "营业时间", value: "周一至周日 10:00 - 20:30" },
  { label: "门店地址", value: "城市中心宠物友好街区 18 号" },
  { label: "预约电话", value: "400-888-2026" },
  { label: "到店提示", value: "建议提前预约，高峰期周末名额较紧张" }
];
