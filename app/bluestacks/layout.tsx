import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "BlueStacks — four years, ten surfaces",
  description:
    "Case study: four years designing on the world’s most-used Android emulator (500M+ users): BlueStacks X, Console Mode, a dual-theme Payments SDK, ads, Moments, and a solo-designed mobile app with 1M+ installs.",
  alternates: { canonical: "/bluestacks" },
  openGraph: {
    title: "BlueStacks — four years, ten surfaces · Ziaul Islam",
    description:
      "Four years, ten surfaces on a 500M+ user Android emulator, from the Payments SDK to a solo-designed mobile app.",
    url: "/bluestacks",
    type: "article",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
