import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Amway India — direct-selling app & web",
  description:
    "Case study: contract product designer at Amway India, leading the design system and sharing the app and web redesign on a two-designer pod. Shipped in part; the long-form research lives on Behance.",
  alternates: { canonical: "/amway-india" },
  openGraph: {
    title: "Amway India — direct-selling app & web · Ziaul Islam",
    description:
      "Led the design system and shared the app and web redesign on a two-designer pod. Shipped in part.",
    url: "/amway-india",
    type: "article",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
