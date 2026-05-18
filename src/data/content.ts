/**
 * 网站内容集中在这里，后期替换图片、链接和联系方式会更方便。
 */

export const site = {
  name: "Hannah Zhang",
  tagline: "悉尼美业创业者｜品牌主理人｜媒体访谈",
  intro:
    "连接美业、教育、品牌与内容，专注真实落地的女性创业项目。",
  heroImage: "/images/fengmian.jpeg",
  aboutImage: "/images/fengmian.pic.jpg",
};

export const about = {
  title: "About Hannah",
  paragraphs: [
    "Hannah Zhang 常驻悉尼，专注于美业服务、美业教育、品牌运营、产品供应与商业内容访谈。",
    "她是 Brighter White Smiles 创始人，同时也是 Beauty Master Institute 联合创始人。",
    "除了美业项目外，她也参与 ACB News 澳华财经在线上市公司访谈与媒体内容制作。",
    "同时，她也持续关注 AI 与美业行业的结合，希望探索更多 AI 在品牌、内容与商业中的真实落地应用。",
  ],
};

export type BusinessCard = {
  id: string;
  role: string;
  brand: string;
  title: string;
  description: string;
  image: string;
  itemsLabel: string;
  items: string[];
  primaryButton: { label: string; href: string };
  secondaryButton?: { label: string; href: string };
  embedUrl?: string;
  videoUrl?: string;
  externalUrl?: string;
};

export const businesses: BusinessCard[] = [
  {
    id: "bws",
    role: "Founder",
    brand: "Brighter White Smiles",
    title: "悉尼牙齿美白服务｜培训｜产品批发",
    description:
      "Brighter White Smiles 提供专业牙齿美白服务，同时提供牙齿美白培训、产品、仪器与批发服务。",
    image: "/images/brighter-white-smiles-logo.png",
    itemsLabel: "服务内容",
    items: [
      "美容牙齿美白服务",
      "牙齿美白培训",
      "牙齿美白产品批发",
      "牙齿美白仪器（美国 Beyond International 代理）",
    ],
    primaryButton: {
      label: "了解更多",
      href: "https://brighterwhitesmiles.com.au/",
    },
    secondaryButton: {
      label: "预约咨询",
      href: "https://brighterwhitesmiles.com.au/appointments",
    },
  },
  {
    id: "everlink",
    role: "Founder",
    brand: "EverLink by Brighter White Smiles",
    title: "悉尼半永久饰品",
    description:
      "EverLink 提供半永久饰品定制服务，包括永久手链、脚链、腰链等。材质包含 14K Gold-filled 与 925 Sterling Silver，风格简约高级，适合日常佩戴与纪念意义。",
    image: "/images/everlink-logo.png",
    itemsLabel: "材质与风格",
    items: [
      "半永久手链",
      "半永久脚链",
      "半永久腰链",
      "14K Gold-filled",
      "925 Sterling Silver",
    ],
    primaryButton: {
      label: "探索 EverLink",
      href: "https://brighterwhitesmiles.com.au/permanent-jewellery",
    },
    secondaryButton: {
      label: "预约体验",
      href: "https://brighterwhitesmiles.com.au/appointments",
    },
  },
  {
    id: "bmi",
    role: "Co-founder",
    brand: "Beauty Master Institute",
    title: "悉尼美容培训+女性成长平台",
    description:
      "Beauty Master Institute 是位于悉尼的美容培训与女性成长平台，提供实用型美容课程与技能学习。",
    image: "/images/beauty-master-institute-logo-dark.png",
    itemsLabel: "课程包括",
    items: [
      "美容大专课程",
      "日式美睫课程",
      "新中式小颜术",
      "美容短期课程",
      "女性成长活动",
    ],
    primaryButton: {
      label: "了解课程",
      href: "https://beautymasterinstitute.com.au/",
    },
    secondaryButton: { label: "课程咨询", href: "/beauty-master-wechat.html" },
  },
  {
    id: "acb",
    role: "Interview Host",
    brand: "ACB News Interviews",
    title: "上市公司访谈｜商业媒体内容",
    description:
      "主持 ACB News 澳华财经在线上市公司访谈并参与媒体内容制作，涵盖 ASX 上市公司、高管访谈、企业发展、资源行业与商业故事等内容，专注以更真实、清晰的方式呈现企业与品牌价值。",
    image: "/images/acb-placeholder.svg",
    itemsLabel: "",
    items: [],
    primaryButton: {
      label: "观看访谈",
      href: "https://www.acbnews.com.au/executives_interview/",
    },
    embedUrl: "https://www.youtube.com/embed/L76blmiLgCQ?start=9",
    videoUrl: "https://www.youtube.com/watch?v=L76blmiLgCQ&t=9s",
  },
];

export type Interview = {
  id: string;
  title: string;
  company: string;
  description: string;
  thumbnail: string;
  /** YouTube/Vimeo embed URL, or leave empty to use videoUrl only */
  embedUrl?: string;
  videoUrl: string;
  externalUrl?: string;
};

export const interviews = {
  sectionTitle: "ACB News Interviews",
  role: "Interview Host",
  headline: "澳交所上市公司访谈｜商业媒体内容",
  description:
    "通过 ACB News 澳华财经在线参与上市公司访谈与商业媒体内容制作，关注企业发展、行业趋势与真实商业故事。",
  watchAllHref: "https://www.acbnews.com.au/executives_interview/",
  items: [
    {
      id: "interview-1",
      title: "CEO高管访谈示例 A",
      company: "Janus Electric",
      description:
        "通过 ACB News 澳华财经在线参与 Janus Electric 等企业访谈，关注新能源运输、电动重卡与可持续商业发展，以更清晰真实的方式呈现企业创新与行业趋势。",
      thumbnail: "/images/interview-placeholder-1.svg",
      embedUrl: "https://www.youtube.com/embed/L76blmiLgCQ?start=9",
      videoUrl: "https://www.youtube.com/watch?v=L76blmiLgCQ&t=9s",
    },
    {
      id: "interview-2",
      title: "CEO高管访谈示例 B",
      company: "TMK Energy",
      description:
        "参与 TMK Energy 等 ASX 上市公司商业访谈，围绕能源勘探、资源开发与国际项目进展，以更清晰真实的方式呈现企业与行业故事。",
      thumbnail: "https://img.youtube.com/vi/_4E-M81dRbM/hqdefault.jpg",
      embedUrl: "https://www.youtube.com/embed/_4E-M81dRbM?start=58",
      videoUrl: "https://www.youtube.com/watch?v=_4E-M81dRbM&t=58s",
    },
  ] satisfies Interview[],
};

export type ContactLink = {
  label: string;
  value: string;
  href: string;
  icon:
    | "instagram"
    | "tiktok"
    | "xiaohongshu"
    | "wechat"
    | "email"
    | "whatsapp"
    | "website";
};

export const contact = {
  title: "Let's Connect",
  description:
    "欢迎合作、咨询、预约、课程、品牌合作与媒体联系。",
  email: "hannahzhang5155@gmail.com",
  wechatQr: "/images/hannah-wechat-qr.png",
  links: [
    {
      label: "Email",
      value: "hannahzhang5155@gmail.com",
      href: "mailto:hannahzhang5155@gmail.com",
      icon: "email",
    },
  ] satisfies ContactLink[],
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Brands", href: "#work" },
  { label: "Interviews", href: "#interviews" },
  { label: "Contact", href: "#contact" },
];
