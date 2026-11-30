import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI-native workflow — the Figma↔code round trip",
  description:
    "Case study: a design-to-code workflow built solo at 6labs — 4 Claude Code skills, 3 Figma plugins and 3 workshops, with Storybook as the source of truth. 10 people use it as the team default, and 6labs.ai was designed in it.",
  alternates: { canonical: "/ai-native-workflow" },
  openGraph: {
    title: "AI-native workflow — the Figma↔code round trip · Ziaul Islam",
    description:
      "4 Claude Code skills, 3 Figma plugins, 3 workshops. The team default, and the system 6labs.ai was designed in.",
    url: "/ai-native-workflow",
    type: "article",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
