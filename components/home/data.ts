export const EMAIL = "ziaul.islam14@gmail.com";
export const PHONE = "+91 9560377940";
export const LINKEDIN = "https://www.linkedin.com/in/ziaulislam14/";
export const CV_PDF = "/cv.pdf";
export const START_YEAR = 2019;

export type Stat = {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  source: string;
  href: string;
};

export const STATS: Stat[] = [
  { value: new Date().getFullYear() - START_YEAR, label: "years designing products", source: "since 2019", href: "#career" },
  { value: 30, prefix: "~", label: "shipped products, B2B + B2C", source: "across 4 companies", href: "#work" },
  { value: 12, label: "studios paying for 6labs.ai", source: "US · Japan · Korea", href: "/6labs-ai" },
  { value: 7, suffix: "K+", label: "game devs on nowStudio", source: "60+ studios live", href: "/nowstudio" },
];

export type WorkTile = {
  slug: string;
  title: string;
  line: string;
  metric: string;
  role: string;
  years: string;
  image: string;
  imageAlt: string;
  url: string;
  wide?: boolean;
  position?: string;
  /** Extra screenshots that cycle while the tile is hovered (desktop). */
  frames?: string[];
};

export const WORK: WorkTile[] = [
  {
    slug: "6labs-ai",
    title: "6labs.ai",
    line: "AI gameplay analytics, taken from a whiteboard sketch to a paid pilot.",
    metric: "12 studios paying",
    role: "Sole designer",
    years: "2025 → now",
    image: "/images/work/6labs-ai/agentSurface4up.jpg",
    imageAlt: "6labs.ai agent surfaces: Oracle, Radiologist, Barista",
    url: "6labs.ai",
    wide: true,
    position: "50% 20%",
    frames: ["/images/work/6labs-ai/oracleQueryFlow.jpg", "/images/work/6labs-ai/baristaSuggestionCard.jpg", "/images/work/6labs-ai/iter3Barista.jpg"],
  },
  {
    slug: "nowstudio",
    title: "nowStudio",
    line: "One upload, six app stores. The publishing platform behind now.gg.",
    metric: "7K+ devs · 60+ studios",
    role: "Lead designer",
    years: "2022 → now",
    image: "/images/work/nowstudio/v3Shipped.jpg",
    imageAlt: "nowStudio distribution channels dashboard",
    url: "studio.now.gg",
    position: "0% 0%",
    frames: ["/images/work/nowstudio/dashboard.jpg", "/images/work/nowstudio/analytics.jpg", "/images/work/nowstudio/rbac.jpg"],
  },
  {
    slug: "float",
    title: "Float design system",
    line: "One parent library, four product children, same DNA.",
    metric: "5 designers · 4 products",
    role: "DS lead",
    years: "2023 → now",
    image: "/images/work/float/Float.jpg",
    imageAlt: "Float design system tokens, radius and type scale",
    url: "figma · storybook",
    position: "50% 30%",
    frames: ["/images/work/float/buttonMatrix.jpg", "/images/work/float/themeSplit01.jpg", "/images/work/float/tokenSheet.jpg"],
  },
  {
    slug: "bluestacks",
    title: "BlueStacks",
    line: "Four years and ten surfaces on the world's most-used Android emulator.",
    metric: "500M+ users",
    role: "Product → Senior",
    years: "2021 → 2025",
    image: "/images/work/bluestacks/bsxHero.jpg",
    imageAlt: "BlueStacks X game store screens",
    url: "bluestacks.com",
    position: "50% 30%",
    frames: ["/images/work/bluestacks/paymentsDualTheme.jpg", "/images/work/bluestacks/consoleHero.png", "/images/work/bluestacks/mobileHero.jpg"],
  },
  {
    slug: "gamification",
    title: "Gamification",
    line: "Eight surfaces, one behaviour loop: quests, cashback, currency, rewards.",
    metric: "~$300K/mo player spend",
    role: "Product → Senior",
    years: "2021 → 2025",
    image: "/images/work/gamification/bsxQuests.jpg",
    imageAlt: "BlueStacks Quests reward surfaces",
    url: "bluestacks · now.gg",
    position: "50% 40%",
    frames: ["/images/work/gamification/paymentsCashback.jpg", "/images/work/gamification/nowggProfile.jpg", "/images/work/gamification/gameRoom.jpg"],
  },
  {
    slug: "ai-native-workflow",
    title: "AI-native workflow",
    line: "The Figma-to-code round trip my team actually uses every day.",
    metric: "4 skills · 3 plugins · 10 people",
    role: "Built solo",
    years: "2025 → now",
    image: "/images/work/ai-native-workflow/workshopArtifact.jpg",
    imageAlt: "Internal workshop deck: from Figma to code",
    url: "internal · 6labs",
    position: "0% 50%",
    frames: ["/images/work/ai-native-workflow/forgeScreenshot.jpg", "/images/work/ai-native-workflow/baristaFigmaToCode.jpg", "/images/work/ai-native-workflow/baristaCodeToFrontend.jpg"],
  },
];

export type CareerStop = {
  year: string;
  company: string;
  role: string;
  note: string;
  tags: string[];
};

export const CAREER: CareerStop[] = [
  {
    year: "2019",
    company: "Alpha Agency",
    role: "UI/UX Designer",
    note: "Started in brand identity, moved to redesigns across B2B and B2C, from SaaS products to interactive portfolio sites.",
    tags: ["Brand", "Web", "B2B + B2C"],
  },
  {
    year: "2020",
    company: "Ikokas Digital",
    role: "UI/UX Designer",
    note: "Client work across IT and fintech. Earned the HFI Certified Usability Analyst credential in December 2020.",
    tags: ["Fintech", "IT", "HFI CUA"],
  },
  {
    year: "2020–21",
    company: "Amway India",
    role: "Contract Product Designer",
    note: "Redesigned the app and website for sellers and buyers. Led the design system on a two-designer pod.",
    tags: ["App + Web", "Design system", "Commerce"],
  },
  {
    year: "2021",
    company: "BlueStacks / now.gg",
    role: "Product Designer",
    note: "Ten surfaces on the App Player. Payments SDK, Ads, Cloud, then Float, nowStudio and the gamification stack.",
    tags: ["500M+ users", "Payments", "Design systems"],
  },
  {
    year: "2024",
    company: "BlueStacks / now.gg",
    role: "Senior Product Designer",
    note: "Promoted March 2024. Design System Officer across four products. Moments work seeded what became 6labs.",
    tags: ["Senior", "DS officer", "Mentoring"],
  },
  {
    year: "2025",
    company: "6labs.ai",
    role: "Lead / sole designer",
    note: "AI gameplay analytics from idea to 12 paying studios. Built the AI-native design workflow the team runs on.",
    tags: ["AI product", "0 → 1", "Agents + plugins"],
  },
];

export const SKILLS = [
  "AI-native product design",
  "Design systems at scale",
  "B2B platforms",
  "Payments UX",
  "Gamification loops",
  "Prototyping in code",
  "Figma plugins",
  "Usability testing",
  "Storybook",
  "Claude Code",
];
